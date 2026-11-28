// worker.js - Web Worker running Pyodide (WebAssembly Python) for Input-Output Analysis
importScripts("https://cdn.jsdelivr.net/pyodide/v0.26.4/full/pyodide.js");

let pyodideReadyPromise = null;
let pyodide = null;

async function initPyodideEngine() {
    if (pyodideReadyPromise) return pyodideReadyPromise;

    pyodideReadyPromise = (async () => {
        self.postMessage({ type: "STATUS", stage: "loading_pyodide", message: "Pyodide Python 런타임 초기화 중..." });
        pyodide = await loadPyodide({
            indexURL: "https://cdn.jsdelivr.net/pyodide/v0.26.4/full/"
        });

        self.postMessage({ type: "STATUS", stage: "loading_packages", message: "수치연산 및 Excel 패키지(numpy, openpyxl) 로드 중..." });
        await pyodide.loadPackage(["numpy", "openpyxl"]);

        self.postMessage({ type: "STATUS", stage: "loading_model", message: "경제분석 엔진(model.py) 로드 중..." });
        const modelResp = await fetch("./model.py?v=" + Date.now());
        if (!modelResp.ok) {
            throw new Error("model.py 파일을 불러오지 못했습니다. (HTTP " + modelResp.status + ")");
        }
        const modelCode = await modelResp.text();
        await pyodide.runPythonAsync(modelCode);

        return pyodide;
    })();

    return pyodideReadyPromise;
}

self.onmessage = async (event) => {
    const msg = event.data || {};
    const { type, requestId } = msg;

    try {
        await initPyodideEngine();

        if (type === "INIT") {
            self.postMessage({ type: "READY", requestId });
            return;
        }

        if (type === "LOAD_EXCEL_URL") {
            const url = msg.url || "./data/io-2023.xlsx";
            self.postMessage({ type: "STATUS", stage: "fetching_excel", message: `투입산출표(${url}) 다운로드 및 Python 검증 중...` });
            const resp = await fetch(url + "?v=" + Date.now());
            if (!resp.ok) {
                throw new Error(`Excel 파일(${url})을 불러올 수 없습니다. (HTTP ${resp.status})`);
            }
            const arrayBuffer = await resp.arrayBuffer();
            const uint8View = new Uint8Array(arrayBuffer);

            pyodide.globals.set("_excel_bytes_input", uint8View);
            pyodide.globals.set("_excel_file_name", url.replace("./", ""));
            const jsonStr = await pyodide.runPythonAsync("parse_excel_bytes(_excel_bytes_input, _excel_file_name)");
            const parsed = JSON.parse(jsonStr);

            self.postMessage({ type: "EXCEL_LOADED", requestId, payload: parsed });
            return;
        }

        if (type === "LOAD_EXCEL_BYTES") {
            const fileName = msg.fileName || "uploaded_io_table.xlsx";
            self.postMessage({ type: "STATUS", stage: "parsing_excel", message: `업로드된 파일(${fileName}) Python 분석 중...` });
            const uint8View = new Uint8Array(msg.buffer);

            pyodide.globals.set("_excel_bytes_input", uint8View);
            pyodide.globals.set("_excel_file_name", fileName);
            const jsonStr = await pyodide.runPythonAsync("parse_excel_bytes(_excel_bytes_input, _excel_file_name)");
            const parsed = JSON.parse(jsonStr);

            self.postMessage({ type: "EXCEL_LOADED", requestId, payload: parsed });
            return;
        }

        if (type === "ANALYZE_SINGLE") {
            pyodide.globals.set("_q_sheet", msg.sheetName);
            pyodide.globals.set("_q_ind", msg.industryId);
            pyodide.globals.set("_q_demand", Number(msg.demand));
            const jsonStr = await pyodide.runPythonAsync("analyze_single_shock(_q_sheet, _q_ind, _q_demand)");
            self.postMessage({ type: "SINGLE_RESULT", requestId, payload: JSON.parse(jsonStr) });
            return;
        }

        if (type === "ANALYZE_PORTFOLIO") {
            pyodide.globals.set("_q_sheet", msg.sheetName);
            pyodide.globals.set("_q_shocks", JSON.stringify(msg.shocks || {}));
            const jsonStr = await pyodide.runPythonAsync("analyze_portfolio_shocks(_q_sheet, _q_shocks)");
            self.postMessage({ type: "PORTFOLIO_RESULT", requestId, payload: JSON.parse(jsonStr) });
            return;
        }

        if (type === "GET_MATRIX") {
            pyodide.globals.set("_q_sheet", msg.sheetName);
            pyodide.globals.set("_q_mtype", msg.matrixType || "Z");
            const jsonStr = await pyodide.runPythonAsync("get_sheet_matrix_preview(_q_sheet, _q_mtype)");
            self.postMessage({ type: "MATRIX_RESULT", requestId, payload: JSON.parse(jsonStr) });
            return;
        }
    } catch (err) {
        self.postMessage({
            type: "ERROR",
            requestId,
            message: err && err.message ? err.message : String(err)
        });
    }
};
