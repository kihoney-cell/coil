import io
import json
import numpy as np
import openpyxl

LOADED_SHEETS = {}
WORKBOOK_META = {
    "file_name": "data/io-2023.xlsx",
    "sheet_names": [],
    "info_rows": []
}


def _to_float(val, default=0.0):
    if val is None or val == "":
        return default
    try:
        return float(val)
    except (ValueError, TypeError):
        return default


def parse_excel_bytes(excel_bytes, file_name="data/io-2023.xlsx"):
    """
    Reads an Input-Output table Excel workbook (.xlsx), validates row/column balance
    and Hawkins-Simon stability for every I-O sheet (대분류, 중분류, 소분류, 기본부문),
    computes Leontief inverse L = (I - A)^(-1) and inducement/linkage coefficients,
    and returns a JSON-serializable summary payload for the frontend.
    """
    global LOADED_SHEETS, WORKBOOK_META
    LOADED_SHEETS = {}

    raw_bytes = bytes(excel_bytes)
    wb = openpyxl.load_workbook(io.BytesIO(raw_bytes), data_only=True)

    info_rows = []
    if "개요_단위안내" in wb.sheetnames:
        ws_info = wb["개요_단위안내"]
        for row in ws_info.iter_rows(min_row=3, values_only=True):
            if any(cell is not None for cell in row):
                info_rows.append([str(c) if c is not None else "" for c in row[:4]])

    sheets_payload = {}
    valid_sheet_names = []

    for sheet_name in wb.sheetnames:
        if sheet_name == "개요_단위안내":
            continue

        ws = wb[sheet_name]
        # Row 3 contains column headers: [산업코드, 대분류군, 산업명, ...n sectors..., 최종소비, 총투자, 수출, 최종수요합계, 총산출액, 취업자수]
        header_row = [ws.cell(row=3, column=c).value for c in range(1, ws.max_column + 1)]
        if not header_row or len(header_row) < 10:
            continue

        # Identify industry rows (rows starting at row 4 until code is IMP01 / VA01 / VATOT / XTOT)
        industries = []
        z_rows = []
        y_cons_list = []
        y_inv_list = []
        y_exp_list = []
        y_tot_list = []
        x_row_list = []
        emp_list = []

        imp_row = None
        va_tot_row = None
        x_col_row = None
        va_components = {}

        row_idx = 4
        while row_idx <= ws.max_row:
            code_val = ws.cell(row=row_idx, column=1).value
            if code_val is None:
                row_idx += 1
                continue
            code_str = str(code_val).strip()
            if code_str in ("IMP01", "VA01", "VA02", "VA03", "VA04", "VATOT", "XTOT"):
                break

            sector_group = str(ws.cell(row=row_idx, column=2).value or "").strip()
            ind_name = str(ws.cell(row=row_idx, column=3).value or "").strip()
            industries.append({
                "id": code_str,
                "sector": sector_group,
                "name": ind_name
            })
            row_idx += 1

        n = len(industries)
        if n == 0:
            continue

        # Now extract exact numeric matrices and vectors
        for i in range(n):
            r = 4 + i
            z_r = [_to_float(ws.cell(row=r, column=4 + j).value) for j in range(n)]
            z_rows.append(z_r)
            y_cons_list.append(_to_float(ws.cell(row=r, column=4 + n).value))
            y_inv_list.append(_to_float(ws.cell(row=r, column=5 + n).value))
            y_exp_list.append(_to_float(ws.cell(row=r, column=6 + n).value))
            y_tot_list.append(_to_float(ws.cell(row=r, column=7 + n).value))
            x_row_list.append(_to_float(ws.cell(row=r, column=8 + n).value))
            emp_list.append(_to_float(ws.cell(row=r, column=9 + n).value))

        # Parse bottom primary input rows
        for r in range(4 + n, ws.max_row + 1):
            code_str = str(ws.cell(row=r, column=1).value or "").strip()
            vals = np.array([_to_float(ws.cell(row=r, column=4 + j).value) for j in range(n)], dtype=float)
            if code_str == "IMP01":
                imp_row = vals
            elif code_str == "VATOT":
                va_tot_row = vals
            elif code_str == "XTOT":
                x_col_row = vals
            elif code_str in ("VA01", "VA02", "VA03", "VA04"):
                va_components[code_str] = vals

        Z = np.array(z_rows, dtype=float)
        Y = np.array(y_tot_list, dtype=float)
        X = np.array(x_row_list, dtype=float)
        L_persons = np.array(emp_list, dtype=float)

        if imp_row is None:
            imp_row = np.zeros(n, dtype=float)
        if va_tot_row is None:
            va_tot_row = np.maximum(0.0, X - Z.sum(axis=0) - imp_row)
        if x_col_row is None:
            x_col_row = Z.sum(axis=0) + imp_row + va_tot_row

        # Validation checks
        row_balance_err = float(np.max(np.abs(X - (Z.sum(axis=1) + Y))))
        col_balance_err = float(np.max(np.abs(x_col_row - (Z.sum(axis=0) + imp_row + va_tot_row))))

        safe_X = np.where(X > 0, X, 1.0)
        A = Z / safe_X[np.newaxis, :]
        I_mat = np.eye(n)
        L_inv = np.linalg.inv(I_mat - A)
        hawkins_simon_ok = bool(np.all(L_inv >= -1e-9))

        v_vec = va_tot_row / safe_X
        m_vec = imp_row / safe_X
        l_vec = L_persons / (safe_X / 10.0)  # persons per 10eok (1 billion KRW)

        prod_ind = L_inv.sum(axis=0)
        val_ind = v_vec @ L_inv
        imp_ind = m_vec @ L_inv
        emp_ind = l_vec @ L_inv

        mean_L = float(L_inv.mean())
        back_link = L_inv.mean(axis=0) / mean_L
        forw_link = L_inv.mean(axis=1) / mean_L

        LOADED_SHEETS[sheet_name] = {
            "industries": industries,
            "Z": Z,
            "A": A,
            "L_inv": L_inv,
            "Y": Y,
            "y_cons": np.array(y_cons_list, dtype=float),
            "y_inv": np.array(y_inv_list, dtype=float),
            "y_exp": np.array(y_exp_list, dtype=float),
            "M": imp_row,
            "V": va_tot_row,
            "X": X,
            "L_persons": L_persons,
            "v_vec": v_vec,
            "m_vec": m_vec,
            "l_vec": l_vec,
            "prod_ind": prod_ind,
            "val_ind": val_ind,
            "imp_ind": imp_ind,
            "emp_ind": emp_ind,
            "back_link": back_link,
            "forw_link": forw_link
        }

        enriched_industries = []
        for idx, meta in enumerate(industries):
            enriched_industries.append({
                "id": meta["id"],
                "sector": meta["sector"],
                "name": meta["name"],
                "prod": round(float(prod_ind[idx]), 4),
                "val": round(float(val_ind[idx]), 4),
                "imp": round(float(imp_ind[idx]), 4),
                "emp": round(float(emp_ind[idx]), 2),
                "back": round(float(back_link[idx]), 4),
                "forw": round(float(forw_link[idx]), 4),
                "totalOutput": round(float(X[idx]), 1),
                "finalDemand": round(float(Y[idx]), 1),
                "valueAdded": round(float(va_tot_row[idx]), 1),
                "importedInput": round(float(imp_row[idx]), 1),
                "employment": int(round(float(L_persons[idx])))
            })

        valid_sheet_names.append(sheet_name)
        sheets_payload[sheet_name] = {
            "sheetName": sheet_name,
            "count": n,
            "totalOutputSum": round(float(X.sum()), 1),
            "totalValueAddedSum": round(float(va_tot_row.sum()), 1),
            "totalEmploymentSum": int(round(float(L_persons.sum()))),
            "validation": {
                "rowBalanceError": round(row_balance_err, 4),
                "colBalanceError": round(col_balance_err, 4),
                "hawkinsSimonValid": hawkins_simon_ok,
                "isValid": bool(row_balance_err < 1.0 and col_balance_err < 1.0 and hawkins_simon_ok)
            },
            "industries": enriched_industries
        }

    WORKBOOK_META = {
        "file_name": file_name,
        "sheet_names": valid_sheet_names,
        "info_rows": info_rows
    }

    return json.dumps({
        "status": "ok",
        "fileName": file_name,
        "sheetNames": valid_sheet_names,
        "infoRows": info_rows,
        "sheets": sheets_payload
    }, ensure_ascii=False)


def analyze_single_shock(sheet_name, industry_id, demand):
    """
    Computes exact Leontief inverse column propagation and round-by-round power-series
    decomposition for a single sector final demand shock (delta_Y_j in 십억원).
    """
    if sheet_name not in LOADED_SHEETS:
        return json.dumps({"status": "error", "message": f"Sheet {sheet_name} not loaded"}, ensure_ascii=False)

    data = LOADED_SHEETS[sheet_name]
    industries = data["industries"]
    ids = [item["id"] for item in industries]
    if industry_id not in ids:
        idx = 0
    else:
        idx = ids.index(industry_id)

    n = len(industries)
    shock_val = float(demand)
    delta_y = np.zeros(n, dtype=float)
    delta_y[idx] = shock_val

    A = data["A"]
    L_inv = data["L_inv"]

    # Exact spillover vectors across all n industries
    delta_x_vec = L_inv[:, idx] * shock_val
    delta_v_vec = data["v_vec"] * delta_x_vec
    delta_l_vec = data["l_vec"] * delta_x_vec
    delta_m_vec = data["m_vec"] * delta_x_vec

    # Round-by-round Leontief series: I + A + A^2 + A^3 + ...
    r0_vec = delta_y
    r1_vec = A @ r0_vec
    r2_vec = A @ r1_vec
    r3_vec = A @ r2_vec

    r0 = float(r0_vec.sum())
    r1 = float(r1_vec.sum())
    r2 = float(r2_vec.sum())
    r3 = float(r3_vec.sum())
    prod_sum = float(delta_x_vec.sum())
    r4_plus = max(0.0, prod_sum - (r0 + r1 + r2 + r3))

    spillover_items = []
    for i, meta in enumerate(industries):
        spillover_items.append({
            "id": meta["id"],
            "sector": meta["sector"],
            "name": meta["name"],
            "isTarget": bool(i == idx),
            "prodVal": round(float(delta_x_vec[i]), 2),
            "valVal": round(float(delta_v_vec[i]), 2),
            "empVal": round(float(delta_l_vec[i]), 2),
            "impVal": round(float(delta_m_vec[i]), 2),
            "prodCoeff": round(float(data["prod_ind"][i]), 4),
            "back": round(float(data["back_link"][i]), 4),
            "forw": round(float(data["forw_link"][i]), 4)
        })

    return json.dumps({
        "status": "ok",
        "sheetName": sheet_name,
        "industryId": industries[idx]["id"],
        "demand": shock_val,
        "totals": {
            "prodSum": round(prod_sum, 2),
            "valueSum": round(float(delta_v_vec.sum()), 2),
            "importSum": round(float(delta_m_vec.sum()), 2),
            "empSum": round(float(delta_l_vec.sum()), 1)
        },
        "rounds": {
            "r0": round(r0, 2),
            "r1": round(r1, 2),
            "r2": round(r2, 2),
            "r3": round(r3, 2),
            "r4Plus": round(r4_plus, 2)
        },
        "spillover": spillover_items
    }, ensure_ascii=False)


def analyze_portfolio_shocks(sheet_name, shocks_json):
    """
    Computes simultaneous multi-sector budget allocation impact:
    delta_X = (I - A)^(-1) @ delta_Y
    """
    if sheet_name not in LOADED_SHEETS:
        return json.dumps({"status": "error", "message": f"Sheet {sheet_name} not loaded"}, ensure_ascii=False)

    shocks = json.loads(shocks_json) if isinstance(shocks_json, str) else shocks_json
    data = LOADED_SHEETS[sheet_name]
    industries = data["industries"]
    n = len(industries)

    delta_y = np.zeros(n, dtype=float)
    for i, meta in enumerate(industries):
        delta_y[i] = float(shocks.get(meta["id"], 0.0))

    L_inv = data["L_inv"]
    delta_x = L_inv @ delta_y
    delta_v = data["v_vec"] * delta_x
    delta_l = data["l_vec"] * delta_x
    delta_m = data["m_vec"] * delta_x

    sector_results = []
    for i, meta in enumerate(industries):
        sector_results.append({
            "id": meta["id"],
            "name": meta["name"],
            "sector": meta["sector"],
            "shock": round(float(delta_y[i]), 2),
            "inducedOutput": round(float(delta_x[i]), 2),
            "inducedValueAdded": round(float(delta_v[i]), 2),
            "inducedEmployment": round(float(delta_l[i]), 1)
        })

    return json.dumps({
        "status": "ok",
        "sheetName": sheet_name,
        "totals": {
            "demandSum": round(float(delta_y.sum()), 2),
            "prodSum": round(float(delta_x.sum()), 2),
            "valueSum": round(float(delta_v.sum()), 2),
            "importSum": round(float(delta_m.sum()), 2),
            "empSum": round(float(delta_l.sum()), 1)
        },
        "sectors": sector_results
    }, ensure_ascii=False)


def get_sheet_matrix_preview(sheet_name, matrix_type="Z"):
    """
    Returns transaction table (Z), technical coefficients (A), or Leontief inverse (L)
    for inspection in the web app's Sheet & Matrix Explorer.
    """
    if sheet_name not in LOADED_SHEETS:
        return json.dumps({"status": "error", "message": f"Sheet {sheet_name} not loaded"}, ensure_ascii=False)

    data = LOADED_SHEETS[sheet_name]
    industries = data["industries"]
    if matrix_type == "A":
        mat = np.round(data["A"], 4)
    elif matrix_type == "L":
        mat = np.round(data["L_inv"], 4)
    else:
        mat = np.round(data["Z"], 1)

    return json.dumps({
        "status": "ok",
        "sheetName": sheet_name,
        "matrixType": matrix_type,
        "industries": industries,
        "matrix": mat.tolist(),
        "Y": np.round(data["Y"], 1).tolist(),
        "V": np.round(data["V"], 1).tolist(),
        "M": np.round(data["M"], 1).tolist(),
        "X": np.round(data["X"], 1).tolist(),
        "L_persons": [int(round(x)) for x in data["L_persons"].tolist()]
    }, ensure_ascii=False)
