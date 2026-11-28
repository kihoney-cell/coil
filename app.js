// app.js - Frontend Controller for COIL Input-Output Simulator (Pyodide Python + D3 + Chart.js)

// ==========================================
// 1. STATE & FALLBACK DATASET (FOR OFFLINE file:// PREVIEW)
// ==========================================
const fallbackDatabase = {
    "대분류": {
        sheetName: "대분류",
        count: 7,
        totalOutputSum: 5258000.0,
        totalValueAddedSum: 2566740.0,
        totalEmploymentSum: 3475016,
        validation: { rowBalanceError: 0.0, colBalanceError: 0.0, hawkinsSimonValid: true, isValid: true },
        industries: [
            { id: "C01", sector: "1차 산업군", name: "농림어업", prod: 1.54, val: 0.85, imp: 0.15, emp: 13.1, back: 0.99, forw: 0.72, totalOutput: 68000, finalDemand: 32000, valueAdded: 38080, importedInput: 6800, employment: 54000 },
            { id: "C02", sector: "1차 산업군", name: "광업", prod: 1.30, val: 0.83, imp: 0.17, emp: 4.1, back: 0.84, forw: 1.38, totalOutput: 12000, finalDemand: 3100, valueAdded: 7440, importedInput: 1440, employment: 2800 },
            { id: "C03", sector: "2차 제조·건설", name: "제조업 (종합)", prod: 1.76, val: 0.63, imp: 0.37, emp: 7.4, back: 1.13, forw: 1.45, totalOutput: 2150000, finalDemand: 1090000, valueAdded: 666500, importedInput: 516000, employment: 820000 },
            { id: "C04", sector: "인프라·유틸리티", name: "전기, 가스 공급업", prod: 1.49, val: 0.63, imp: 0.37, emp: 4.5, back: 0.96, forw: 1.24, totalOutput: 145000, finalDemand: 48000, valueAdded: 49300, importedInput: 46400, employment: 22000 },
            { id: "C05", sector: "인프라·유틸리티", name: "수도, 폐기물 처리업", prod: 1.59, val: 0.81, imp: 0.19, emp: 9.2, back: 1.02, forw: 0.85, totalOutput: 38000, finalDemand: 18000, valueAdded: 19760, importedInput: 4180, employment: 19500 },
            { id: "C06", sector: "2차 제조·건설", name: "건설업", prod: 1.74, val: 0.72, imp: 0.28, emp: 10.6, back: 1.12, forw: 0.78, totalOutput: 365000, finalDemand: 312000, valueAdded: 138700, importedInput: 40150, employment: 235000 },
            { id: "C07", sector: "3차 서비스", name: "서비스업 (종합)", prod: 1.48, val: 0.86, imp: 0.14, emp: 10.8, back: 0.95, forw: 1.58, totalOutput: 2480000, finalDemand: 1520000, valueAdded: 1512800, importedInput: 198400, employment: 2321716 }
        ]
    },
    "중분류": {
        sheetName: "중분류",
        count: 30,
        totalOutputSum: 5572000.0,
        totalValueAddedSum: 2746150.0,
        totalEmploymentSum: 3400117,
        validation: { rowBalanceError: 0.0, colBalanceError: 0.0, hawkinsSimonValid: true, isValid: true },
        industries: [
            { id: "M01", sector: "농림·광업·기초", name: "농림수산품", prod: 1.54, val: 0.84, imp: 0.16, emp: 12.8, back: 0.99, forw: 0.76, totalOutput: 68000, finalDemand: 31000, valueAdded: 38080, importedInput: 6800, employment: 54000 },
            { id: "M02", sector: "농림·광업·기초", name: "광산품", prod: 1.32, val: 0.82, imp: 0.18, emp: 4.2, back: 0.85, forw: 1.35, totalOutput: 12000, finalDemand: 2800, valueAdded: 7440, importedInput: 1680, employment: 2800 },
            { id: "M03", sector: "유통·물류·소비", name: "식료품 및 음료", prod: 1.78, val: 0.71, imp: 0.29, emp: 9.4, back: 1.15, forw: 0.84, totalOutput: 165000, finalDemand: 98000, valueAdded: 52800, importedInput: 34650, employment: 84000 },
            { id: "M04", sector: "유통·물류·소비", name: "섬유 및 가죽제품", prod: 1.69, val: 0.68, imp: 0.32, emp: 9.8, back: 1.09, forw: 0.74, totalOutput: 78000, finalDemand: 46000, valueAdded: 26520, importedInput: 17940, employment: 43000 },
            { id: "M05", sector: "화학·금속소재", name: "목재 및 종이인쇄", prod: 1.71, val: 0.71, imp: 0.29, emp: 8.4, back: 1.10, forw: 1.08, totalOutput: 64000, finalDemand: 24000, valueAdded: 23040, importedInput: 12800, employment: 29000 },
            { id: "M06", sector: "화학·금속소재", name: "석유 및 석탄제품", prod: 1.28, val: 0.40, imp: 0.60, emp: 2.2, back: 0.82, forw: 1.68, totalOutput: 185000, finalDemand: 82000, valueAdded: 44400, importedInput: 103600, employment: 17500 },
            { id: "M07", sector: "화학·금속소재", name: "화학제품", prod: 1.64, val: 0.61, imp: 0.39, emp: 5.8, back: 1.06, forw: 1.78, totalOutput: 310000, finalDemand: 124000, valueAdded: 102300, importedInput: 89900, employment: 89000 },
            { id: "M08", sector: "화학·금속소재", name: "비금속광물제품", prod: 1.74, val: 0.75, imp: 0.25, emp: 7.5, back: 1.12, forw: 1.14, totalOutput: 58000, finalDemand: 18000, valueAdded: 21460, importedInput: 9280, employment: 23000 },
            { id: "M09", sector: "화학·금속소재", name: "1차 금속제품", prod: 1.66, val: 0.54, imp: 0.46, emp: 5.1, back: 1.07, forw: 1.92, totalOutput: 235000, finalDemand: 78000, valueAdded: 63450, importedInput: 79900, employment: 56000 },
            { id: "M10", sector: "기계·수송장비", name: "금속가공제품", prod: 1.81, val: 0.71, imp: 0.29, emp: 8.9, back: 1.17, forw: 1.21, totalOutput: 142000, finalDemand: 52000, valueAdded: 49700, importedInput: 22720, employment: 72000 },
            { id: "M11", sector: "첨단·전기전자", name: "반도체 및 전자부품", prod: 1.52, val: 0.71, imp: 0.29, emp: 5.2, back: 0.98, forw: 1.54, totalOutput: 340000, finalDemand: 215000, valueAdded: 153000, importedInput: 71400, employment: 86000 },
            { id: "M12", sector: "첨단·전기전자", name: "디스플레이 및 광학기기", prod: 1.61, val: 0.65, imp: 0.35, emp: 5.8, back: 1.04, forw: 1.12, totalOutput: 118000, finalDemand: 76000, valueAdded: 42480, importedInput: 29500, employment: 34000 },
            { id: "M13", sector: "첨단·전기전자", name: "전기장비 및 이차전지", prod: 1.73, val: 0.62, imp: 0.38, emp: 6.7, back: 1.11, forw: 1.28, totalOutput: 195000, finalDemand: 118000, valueAdded: 60450, importedInput: 50700, employment: 68000 },
            { id: "M14", sector: "기계·수송장비", name: "기계 및 장비", prod: 1.75, val: 0.71, imp: 0.29, emp: 7.6, back: 1.13, forw: 1.06, totalOutput: 178000, finalDemand: 112000, valueAdded: 64080, importedInput: 32040, employment: 73000 },
            { id: "M15", sector: "기계·수송장비", name: "자동차 및 수송장비", prod: 1.86, val: 0.61, imp: 0.39, emp: 8.2, back: 1.20, forw: 1.09, totalOutput: 325000, finalDemand: 218000, valueAdded: 94250, importedInput: 61750, employment: 138000 },
            { id: "M16", sector: "첨단·전기전자", name: "정밀기기 및 의료기기", prod: 1.62, val: 0.74, imp: 0.26, emp: 8.0, back: 1.04, forw: 0.88, totalOutput: 52000, finalDemand: 34000, valueAdded: 21840, importedInput: 9360, employment: 23000 },
            { id: "M17", sector: "건설·에너지", name: "전력, 가스 및 증기", prod: 1.48, val: 0.56, imp: 0.44, emp: 3.6, back: 0.95, forw: 1.85, totalOutput: 145000, finalDemand: 44000, valueAdded: 49300, importedInput: 50750, employment: 23000 },
            { id: "M18", sector: "건설·에너지", name: "수도 및 폐기물처리", prod: 1.59, val: 0.81, imp: 0.19, emp: 9.2, back: 1.02, forw: 0.98, totalOutput: 38000, finalDemand: 17000, valueAdded: 19000, importedInput: 4180, employment: 19500 },
            { id: "M19", sector: "건설·에너지", name: "건설업", prod: 1.82, val: 0.77, imp: 0.23, emp: 11.4, back: 1.17, forw: 0.79, totalOutput: 365000, finalDemand: 312000, valueAdded: 138700, importedInput: 40150, employment: 235000 },
            { id: "M20", sector: "유통·물류·소비", name: "도소매 및 상품중개", prod: 1.46, val: 0.88, imp: 0.12, emp: 12.6, back: 0.94, forw: 1.42, totalOutput: 340000, finalDemand: 195000, valueAdded: 210800, importedInput: 20400, employment: 265000 },
            { id: "M21", sector: "유통·물류·소비", name: "운송 및 물류서비스", prod: 1.58, val: 0.73, imp: 0.27, emp: 9.8, back: 1.02, forw: 1.48, totalOutput: 215000, finalDemand: 96000, valueAdded: 98900, importedInput: 34400, employment: 124000 },
            { id: "M22", sector: "유통·물류·소비", name: "숙박 및 음식점업", prod: 1.68, val: 0.76, imp: 0.24, emp: 15.7, back: 1.08, forw: 0.71, totalOutput: 198000, finalDemand: 142000, valueAdded: 87120, importedInput: 27720, employment: 198000 },
            { id: "M23", sector: "금융·IT·지식서비스", name: "정보통신 및 소프트웨어", prod: 1.54, val: 0.83, imp: 0.17, emp: 9.1, back: 0.99, forw: 1.32, totalOutput: 245000, finalDemand: 148000, valueAdded: 137200, importedInput: 22050, employment: 126000 },
            { id: "M24", sector: "금융·IT·지식서비스", name: "금융 및 보험업", prod: 1.45, val: 0.89, imp: 0.11, emp: 7.2, back: 0.93, forw: 1.52, totalOutput: 265000, finalDemand: 132000, valueAdded: 174900, importedInput: 13250, employment: 102000 },
            { id: "M25", sector: "금융·IT·지식서비스", name: "부동산 및 임대업", prod: 1.29, val: 0.93, imp: 0.07, emp: 5.6, back: 0.83, forw: 1.15, totalOutput: 285000, finalDemand: 198000, valueAdded: 216600, importedInput: 8550, employment: 86000 },
            { id: "M26", sector: "금융·IT·지식서비스", name: "전문, 과학 및 기술서비스", prod: 1.56, val: 0.84, imp: 0.16, emp: 10.6, back: 1.00, forw: 1.36, totalOutput: 210000, finalDemand: 88000, valueAdded: 115500, importedInput: 16800, employment: 128000 },
            { id: "M27", sector: "금융·IT·지식서비스", name: "사업지원 및 임대서비스", prod: 1.55, val: 0.85, imp: 0.15, emp: 14.2, back: 1.00, forw: 1.22, totalOutput: 148000, finalDemand: 48000, valueAdded: 82880, importedInput: 10360, employment: 129000 },
            { id: "M28", sector: "농림·광업·기초", name: "공공행정 및 국방", prod: 1.38, val: 0.88, imp: 0.12, emp: 10.8, back: 0.89, forw: 0.56, totalOutput: 192000, finalDemand: 184000, valueAdded: 130560, importedInput: 11520, employment: 124000 },
            { id: "M29", sector: "농림·광업·기초", name: "교육, 보건 및 복지", prod: 1.42, val: 0.86, imp: 0.14, emp: 13.4, back: 0.91, forw: 0.62, totalOutput: 315000, finalDemand: 286000, valueAdded: 207900, importedInput: 22050, employment: 268000 },
            { id: "M30", sector: "유통·물류·소비", name: "문화, 예술 및 여가서비스", prod: 1.62, val: 0.81, imp: 0.19, emp: 12.1, back: 1.04, forw: 0.69, totalOutput: 86000, finalDemand: 68000, valueAdded: 43000, importedInput: 8600, employment: 61000 }
        ]
    },
    "소분류": {
        sheetName: "소분류",
        count: 12,
        totalOutputSum: 1151000.0,
        totalValueAddedSum: 461480.0,
        totalEmploymentSum: 515635,
        validation: { rowBalanceError: 0.0, colBalanceError: 0.0, hawkinsSimonValid: true, isValid: true },
        industries: [
            { id: "S01", sector: "차세대 반도체", name: "메모리 반도체", prod: 1.54, val: 0.72, imp: 0.28, emp: 5.1, back: 0.91, forw: 1.42, totalOutput: 185000, finalDemand: 132000, valueAdded: 88800, importedInput: 37000, employment: 42000 },
            { id: "S02", sector: "차세대 반도체", name: "시스템 반도체/파운드리", prod: 1.58, val: 0.69, imp: 0.31, emp: 5.8, back: 0.93, forw: 1.34, totalOutput: 92000, finalDemand: 61000, valueAdded: 40480, importedInput: 20240, employment: 25000 },
            { id: "S03", sector: "차세대 반도체", name: "반도체 소재·부품·장비", prod: 1.69, val: 0.68, imp: 0.32, emp: 7.1, back: 1.00, forw: 1.48, totalOutput: 78000, finalDemand: 34000, valueAdded: 29640, importedInput: 16380, employment: 28000 },
            { id: "S04", sector: "미래 모빌리티·배터리", name: "EV용 이차전지(배터리)", prod: 1.76, val: 0.58, imp: 0.42, emp: 6.8, back: 1.04, forw: 1.38, totalOutput: 115000, finalDemand: 68000, valueAdded: 34500, importedInput: 32200, employment: 38000 },
            { id: "S05", sector: "미래 모빌리티·배터리", name: "전기자동차 제조", prod: 1.88, val: 0.62, imp: 0.38, emp: 8.2, back: 1.11, forw: 1.02, totalOutput: 165000, finalDemand: 124000, valueAdded: 44550, importedInput: 34650, employment: 69000 },
            { id: "S06", sector: "미래 모빌리티·배터리", name: "자율주행·전장부품", prod: 1.72, val: 0.69, imp: 0.31, emp: 7.4, back: 1.02, forw: 1.18, totalOutput: 68000, finalDemand: 38000, valueAdded: 24480, importedInput: 12920, employment: 26000 },
            { id: "S07", sector: "AI·디지털플랫폼", name: "생성형 AI & 클라우드", prod: 1.56, val: 0.85, imp: 0.15, emp: 9.8, back: 0.92, forw: 1.28, totalOutput: 84000, finalDemand: 52000, valueAdded: 48720, importedInput: 6720, employment: 48000 },
            { id: "S08", sector: "AI·디지털플랫폼", name: "데이터센터·통신인프라", prod: 1.62, val: 0.78, imp: 0.22, emp: 7.5, back: 0.96, forw: 1.36, totalOutput: 96000, finalDemand: 48000, valueAdded: 48000, importedInput: 12480, employment: 37000 },
            { id: "S09", sector: "AI·디지털플랫폼", name: "디지털 콘텐츠·플랫폼", prod: 1.52, val: 0.87, imp: 0.13, emp: 10.9, back: 0.90, forw: 1.08, totalOutput: 74000, finalDemand: 58000, valueAdded: 41440, importedInput: 5180, employment: 46000 },
            { id: "S10", sector: "바이오·방산·그린", name: "바이오 의약품", prod: 1.64, val: 0.73, imp: 0.27, emp: 8.4, back: 0.97, forw: 0.82, totalOutput: 58000, finalDemand: 42000, valueAdded: 24360, importedInput: 10440, employment: 27000 },
            { id: "S11", sector: "바이오·방산·그린", name: "방위산업 (K-방산)", prod: 1.81, val: 0.69, imp: 0.31, emp: 8.6, back: 1.07, forw: 0.74, totalOutput: 64000, finalDemand: 54000, valueAdded: 21120, importedInput: 11520, employment: 29000 },
            { id: "S12", sector: "바이오·방산·그린", name: "신재생에너지·원전설비", prod: 1.71, val: 0.70, imp: 0.30, emp: 8.1, back: 1.01, forw: 1.15, totalOutput: 72000, finalDemand: 44000, valueAdded: 26640, importedInput: 12960, employment: 31000 }
        ]
    },
    "기본부문": {
        sheetName: "기본부문",
        count: 15,
        totalOutputSum: 2450000.0,
        totalValueAddedSum: 1120000.0,
        totalEmploymentSum: 1420000,
        validation: { rowBalanceError: 0.0, colBalanceError: 0.0, hawkinsSimonValid: true, isValid: true },
        industries: [
            { id: "B01", sector: "농림수산업", name: "곡물 및 식량작물", prod: 1.52, val: 0.85, imp: 0.15, emp: 14.2, back: 0.96, forw: 0.78, totalOutput: 24000, finalDemand: 11000, valueAdded: 13920, importedInput: 2160, employment: 21000 },
            { id: "B07", sector: "음식료·섬유", name: "육류·수산물 가공품", prod: 1.81, val: 0.70, imp: 0.30, emp: 9.2, back: 1.14, forw: 0.81, totalOutput: 48000, finalDemand: 31000, valueAdded: 13920, importedInput: 10560, employment: 23000 },
            { id: "B12", sector: "석유·화학·의약", name: "기초유기·무기화학물질", prod: 1.65, val: 0.56, imp: 0.44, emp: 4.9, back: 1.04, forw: 1.82, totalOutput: 145000, finalDemand: 48000, valueAdded: 40600, importedInput: 47850, employment: 34000 },
            { id: "B14", sector: "석유·화학·의약", name: "석유정제 및 석탄제품", prod: 1.26, val: 0.39, imp: 0.61, emp: 2.2, back: 0.79, forw: 1.65, totalOutput: 185000, finalDemand: 82000, valueAdded: 42550, importedInput: 103600, employment: 17500 },
            { id: "B15", sector: "석유·화학·의약", name: "의약품 및 바이오제제", prod: 1.61, val: 0.74, imp: 0.26, emp: 7.8, back: 1.01, forw: 0.88, totalOutput: 50000, finalDemand: 34000, valueAdded: 21500, importedInput: 9000, employment: 21000 },
            { id: "B17", sector: "비금속·금속소재", name: "철강 1차제품", prod: 1.68, val: 0.54, imp: 0.46, emp: 4.8, back: 1.06, forw: 1.94, totalOutput: 165000, finalDemand: 52000, valueAdded: 42900, importedInput: 56100, employment: 38000 },
            { id: "B20", sector: "전기·전자·정밀", name: "반도체 및 집적회로", prod: 1.50, val: 0.72, imp: 0.28, emp: 4.9, back: 0.94, forw: 1.52, totalOutput: 255000, finalDemand: 168000, valueAdded: 117300, importedInput: 51000, employment: 61000 },
            { id: "B22", sector: "전기·전자·정밀", name: "이차전지 및 축전지", prod: 1.75, val: 0.61, imp: 0.39, emp: 6.5, back: 1.10, forw: 1.24, totalOutput: 112000, finalDemand: 68000, valueAdded: 33600, importedInput: 30240, employment: 38000 },
            { id: "B26", sector: "기계·수송장비", name: "완성차 및 내연·전기차", prod: 1.88, val: 0.60, imp: 0.40, emp: 7.9, back: 1.18, forw: 0.98, totalOutput: 185000, finalDemand: 142000, valueAdded: 49950, importedInput: 35150, employment: 76000 },
            { id: "B27", sector: "기계·수송장비", name: "자동차 부품 및 전장", prod: 1.82, val: 0.66, imp: 0.34, emp: 8.6, back: 1.14, forw: 1.36, totalOutput: 140000, finalDemand: 62000, valueAdded: 43400, importedInput: 25200, employment: 64000 },
            { id: "B28", sector: "기계·수송장비", name: "선박·철도 및 항공우주", prod: 1.79, val: 0.65, imp: 0.35, emp: 7.8, back: 1.13, forw: 0.84, totalOutput: 92000, finalDemand: 76000, valueAdded: 29440, importedInput: 18400, employment: 39000 },
            { id: "B31", sector: "에너지·수도·건설", name: "건물건설 및 토목시설", prod: 1.82, val: 0.77, imp: 0.23, emp: 11.4, back: 1.14, forw: 0.79, totalOutput: 365000, finalDemand: 312000, valueAdded: 138700, importedInput: 40150, employment: 235000 },
            { id: "B37", sector: "정보통신·금융·부동산", name: "소프트웨어·AI 및 데이터", prod: 1.55, val: 0.84, imp: 0.16, emp: 10.2, back: 0.97, forw: 1.38, totalOutput: 150000, finalDemand: 92000, valueAdded: 85500, importedInput: 12000, employment: 86000 },
            { id: "B40", sector: "전문·사업·공공서비스", name: "연구개발 및 엔지니어링", prod: 1.56, val: 0.84, imp: 0.16, emp: 10.6, back: 0.98, forw: 1.36, totalOutput: 210000, finalDemand: 88000, valueAdded: 115500, importedInput: 16800, employment: 128000 },
            { id: "B44", sector: "전문·사업·공공서비스", name: "보건 및 사회복지서비스", prod: 1.46, val: 0.84, imp: 0.16, emp: 14.1, back: 0.92, forw: 0.64, totalOutput: 170000, finalDemand: 154000, valueAdded: 103700, importedInput: 15300, employment: 148000 }
        ]
    }
};

// Active Workbook Data Store (populated by Pyodide Python from data/io-2023.xlsx or user upload)
let activeWorkbook = {
    fileName: "내장 초기 데이터 (Pyodide 연결 중)",
    sheetNames: ["대분류", "중분류", "소분류", "기본부문"],
    sheets: JSON.parse(JSON.stringify(fallbackDatabase)),
    isPythonBacked: false
};

// Worker & Pyodide RPC Management
let pyWorker = null;
let workerReady = false;
let reqSeq = 0;
const pendingRequests = new Map();

// Chart instances
let chartUpstream = null;
let chartQuadrant = null;
let chartWaterfall = null;
let chartPortfolioCompare = null;

// UI & Simulation State
let currentCategory = "중분류";
let currentIndustryObj = null;
let currentUpstreamViewMode = "treemap";
let currentTreemapMetric = "prod";
let lastTargetIndustryId = null;
let kpiAnimState = { prod: 0, val: 0, emp: 0 };
let lastCalcState = {
    ind: null,
    demand: 1000,
    prodSum: 0,
    valueSum: 0,
    empSum: 0,
    rounds: null,
    spillover: null
};
let waterfallTimer = null;
let currentWaterfallStep = 5;
let explorerMatrixType = "Z";

let portfolioSortState = { key: 'demand', dir: 'desc' };
let totalMaxBudget = 5000;
let portfolioDemandInputs = {
    "대분류": { C03: 2000, C06: 1500 },
    "중분류": { M11: 1200, M13: 800, M15: 1500 },
    "소분류": { S01: 1200, S04: 1000, S05: 1300 },
    "기본부문": { B20: 1200, B22: 1000, B26: 1300 }
};

const PORTFOLIO_PALETTE = ['#2563eb', '#4f46e5', '#059669', '#d97706', '#e11d48', '#0891b2', '#7c3aed', '#0d9488'];

// ==========================================
// 2. PYODIDE WEB WORKER & EXCEL LOADING
// ==========================================
function setEngineStatus(state, badgeText, detailHtml) {
    const badge = document.getElementById('engine-status-badge');
    const dot = document.getElementById('engine-status-dot');
    const label = document.getElementById('engine-status-label');
    const text = document.getElementById('engine-status-text');
    if (!badge || !label || !text) return;

    label.innerText = badgeText;
    text.innerHTML = detailHtml;

    if (state === 'ready') {
        badge.className = 'inline-flex items-center gap-1.5 text-[11px] font-extrabold px-2.5 py-1 rounded-md bg-emerald-50 text-emerald-700 border border-emerald-200 shrink-0';
        dot.className = 'w-2 h-2 rounded-full bg-emerald-500';
    } else if (state === 'loading') {
        badge.className = 'inline-flex items-center gap-1.5 text-[11px] font-extrabold px-2.5 py-1 rounded-md bg-blue-50 text-brand-700 border border-blue-200 shrink-0';
        dot.className = 'w-2 h-2 rounded-full bg-brand-600 animate-pulse';
    } else {
        badge.className = 'inline-flex items-center gap-1.5 text-[11px] font-extrabold px-2.5 py-1 rounded-md bg-amber-50 text-amber-800 border border-amber-200 shrink-0';
        dot.className = 'w-2 h-2 rounded-full bg-amber-500';
    }
}

function callWorker(type, payload = {}) {
    return new Promise((resolve, reject) => {
        if (!pyWorker) {
            reject(new Error("Web Worker가 초기화되지 않았습니다."));
            return;
        }
        const requestId = ++reqSeq;
        pendingRequests.set(requestId, { resolve, reject });
        pyWorker.postMessage({ type, requestId, ...payload });
    });
}

function initWorkerAndExcel() {
    if (window.location.protocol === 'file:') {
        setEngineStatus(
            'fallback',
            '로컬 미리보기 모드',
            '현재 <code>file://</code> 로컬 파일로 열렸습니다. GitHub Pages 게시 또는 로컬 웹서버 실행 시 <strong>Pyodide Python + data/io-2023.xlsx</strong>가 자동 연동됩니다.'
        );
        return;
    }

    try {
        pyWorker = new Worker('./worker.js?v=' + Date.now());
        pyWorker.onmessage = (e) => {
            const msg = e.data || {};
            if (msg.type === 'STATUS') {
                setEngineStatus('loading', 'Python 엔진 실행 중', msg.message);
                return;
            }
            const req = pendingRequests.get(msg.requestId);
            if (!req) return;
            pendingRequests.delete(msg.requestId);

            if (msg.type === 'ERROR') {
                req.reject(new Error(msg.message));
            } else {
                req.resolve(msg);
            }
        };

        pyWorker.onerror = (err) => {
            console.warn("Worker error:", err);
            setEngineStatus(
                'fallback',
                '백업 연산 모드',
                '브라우저 보안 정책으로 Web Worker 연결이 제한되어 내장 연산 엔진으로 동작합니다.'
            );
        };

        loadDefaultExcel(false);
    } catch (err) {
        console.warn("Worker creation failed:", err);
        setEngineStatus(
            'fallback',
            '백업 연산 모드',
            '내장 연산 엔진으로 동작합니다. (GitHub Pages 환경에서 Pyodide Python 자동 활성화)'
        );
    }
}

async function loadDefaultExcel(isManualClick = false) {
    if (window.location.protocol === 'file:') {
        alert("현재 로컬 파일(file://)로 직접 열려 있어 브라우저 보안상 상대경로 Excel 자동 fetch가 차단됩니다.\n\n[사용자 Excel 업로드 (.xlsx)] 버튼을 이용해 data/io-2023.xlsx를 직접 선택하거나, GitHub Pages에 업로드하여 접속해 주세요!");
        return;
    }

    const btn = document.getElementById('btn-load-default-excel');
    if (btn && isManualClick) {
        btn.disabled = true;
        btn.innerHTML = '<span>⏳ Excel 불러오는 중...</span>';
    }

    try {
        setEngineStatus('loading', 'Excel 로딩 중', '<code>data/io-2023.xlsx</code> 파일을 읽고 Python 레온티에프 역행렬을 계산하는 중입니다...');
        const res = await callWorker('LOAD_EXCEL_URL', { url: './data/io-2023.xlsx' });
        applyLoadedWorkbook(res.payload, isManualClick);
    } catch (err) {
        console.error(err);
        setEngineStatus(
            'fallback',
            '백업 데이터 사용 중',
            `Excel 로딩 알림: ${err.message} (내장 벤치마크 데이터로 계속 분석 가능합니다)`
        );
    } finally {
        if (btn && isManualClick) {
            btn.disabled = false;
            btn.innerHTML = '<span>📥 기본 투입산출표 불러오기 (data/io-2023.xlsx)</span>';
        }
    }
}

async function handleExcelFileUpload(event) {
    const file = event.target.files && event.target.files[0];
    if (!file) return;

    try {
        setEngineStatus('loading', '업로드 파일 분석 중', `<code>${file.name}</code> 시트 구조와 레온티에프 행렬을 Python으로 검증 중입니다...`);
        const buffer = await file.arrayBuffer();

        if (!pyWorker) {
            pyWorker = new Worker('./worker.js?v=' + Date.now());
            pyWorker.onmessage = (e) => {
                const msg = e.data || {};
                if (msg.type === 'STATUS') {
                    setEngineStatus('loading', 'Python 엔진 실행 중', msg.message);
                    return;
                }
                const req = pendingRequests.get(msg.requestId);
                if (!req) return;
                pendingRequests.delete(msg.requestId);
                if (msg.type === 'ERROR') req.reject(new Error(msg.message));
                else req.resolve(msg);
            };
        }

        const res = await callWorker('LOAD_EXCEL_BYTES', { buffer, fileName: file.name });
        applyLoadedWorkbook(res.payload, true);
    } catch (err) {
        alert("Excel 파일 분석 중 오류가 발생했습니다:\n" + err.message);
        setEngineStatus('fallback', '로딩 오류', `파일 분석 실패: ${err.message}`);
    } finally {
        event.target.value = '';
    }
}

function applyLoadedWorkbook(payload, showToast = false) {
    if (!payload || payload.status !== 'ok') return;

    activeWorkbook = {
        fileName: payload.fileName || 'data/io-2023.xlsx',
        sheetNames: payload.sheetNames || [],
        sheets: payload.sheets || {},
        isPythonBacked: true
    };
    workerReady = true;

    const totalIndustries = activeWorkbook.sheetNames.reduce((sum, s) => sum + (activeWorkbook.sheets[s]?.count || 0), 0);
    const sheetSummaryText = activeWorkbook.sheetNames.map(s => `${s}(${activeWorkbook.sheets[s]?.count || 0})`).join(' · ');

    setEngineStatus(
        'ready',
        'Pyodide Python 연산 완료',
        `로드 완료: <strong>${activeWorkbook.fileName}</strong> · 시트 ${activeWorkbook.sheetNames.length}개 [${sheetSummaryText}, 총 ${totalIndustries}개 산업] 검증 통과`
    );

    syncCategoryDropdownOptions();
    initIndustryDropdowns();
    runSimulation();
    renderPortfolioView();
    renderExplorerView();

    if (showToast) {
        const badge = document.getElementById('explorer-file-badge');
        if (badge) {
            badge.innerText = `파일: ${activeWorkbook.fileName} (${activeWorkbook.sheetNames.length}개 시트 · ${totalIndustries}개 산업 검증 완료)`;
        }
    }
}

function syncCategoryDropdownOptions() {
    const names = activeWorkbook.sheetNames;
    if (!names || names.length === 0) return;

    if (!names.includes(currentCategory)) {
        currentCategory = names.includes('중분류') ? '중분류' : names[0];
    }

    const selectors = ['select-category', 'wf-select-category', 'portfolio-category-select'];
    selectors.forEach(selId => {
        const el = document.getElementById(selId);
        if (!el) return;
        el.innerHTML = names.map(s => {
            const cnt = activeWorkbook.sheets[s]?.count || 0;
            return `<option value="${s}" ${s === currentCategory ? 'selected' : ''}>${s} (${cnt}개 산업)</option>`;
        }).join('');
    });

    const expFilter = document.getElementById('explorer-filter-sheet');
    if (expFilter) {
        const totalCnt = names.reduce((acc, s) => acc + (activeWorkbook.sheets[s]?.count || 0), 0);
        expFilter.innerHTML = `<option value="ALL">전체 시트 (${totalCnt}개 산업)</option>` +
            names.map(s => `<option value="${s}">${s} (${activeWorkbook.sheets[s]?.count || 0}개)</option>`).join('');
    }

    const matSheetSel = document.getElementById('matrix-viewer-sheet');
    if (matSheetSel) {
        const prev = matSheetSel.value;
        matSheetSel.innerHTML = names.map(s => {
            const cnt = activeWorkbook.sheets[s]?.count || 0;
            return `<option value="${s}">${s} (${cnt}×${cnt} 행렬)</option>`;
        }).join('');
        matSheetSel.value = names.includes(prev) ? prev : names[0];
    }
}

// ==========================================
// 3. NAVIGATION & INPUT SYNCHRONIZATION
// ==========================================
function switchTab(tabName) {
    const tabs = ['single', 'waterfall', 'portfolio', 'explorer'];
    tabs.forEach(t => {
        const btn = document.getElementById(`tab-${t}`);
        const view = document.getElementById(`view-${t}`);
        if (!btn || !view) return;

        if (t === tabName) {
            btn.className = 'px-2.5 py-1.5 rounded-md text-white font-semibold bg-brand-600 shadow-sm transition whitespace-nowrap';
            view.classList.remove('hidden');
        } else {
            btn.className = 'px-2.5 py-1.5 rounded-md text-slate-600 hover:text-slate-900 transition whitespace-nowrap';
            view.classList.add('hidden');
        }
    });

    if (tabName === 'single') {
        runSimulation();
    } else if (tabName === 'waterfall') {
        if (chartWaterfall) chartWaterfall.resize();
        if (lastCalcState.ind) {
            const { ind, demand, prodSum, rounds } = lastCalcState;
            renderWaterfallStatic(ind, demand, prodSum, rounds);
        }
    } else if (tabName === 'portfolio') {
        const portCatSelect = document.getElementById('portfolio-category-select');
        if (portCatSelect) portCatSelect.value = currentCategory;
        renderPortfolioView();
    } else if (tabName === 'explorer') {
        renderExplorerView();
    }
}

function formatKrwText(billionAmount) {
    const eok = Math.round((Number(billionAmount) || 0) * 10);
    const jo = Math.floor(eok / 10000);
    const rem = eok % 10000;
    if (jo > 0) {
        return `= ${jo.toLocaleString()}조 ${rem.toLocaleString()}억원`;
    }
    return `= ${rem.toLocaleString()}억원`;
}

function getSheetIndustries(sheetName) {
    const sheet = activeWorkbook.sheets[sheetName];
    if (sheet && Array.isArray(sheet.industries)) return sheet.industries;
    const firstKey = Object.keys(activeWorkbook.sheets)[0];
    return activeWorkbook.sheets[firstKey]?.industries || [];
}

function initIndustryDropdowns(filterKeyword = '') {
    const list = getSheetIndustries(currentCategory);
    const selectInd = document.getElementById('select-industry');
    const wfSelectInd = document.getElementById('wf-select-industry');
    if (!selectInd) return;

    const kw = filterKeyword.trim().toLowerCase();
    const filteredList = kw
        ? list.filter(item =>
            item.id.toLowerCase().includes(kw) ||
            item.name.toLowerCase().includes(kw) ||
            item.sector.toLowerCase().includes(kw)
        )
        : list;

    const displayList = filteredList.length > 0 ? filteredList : list;
    const prevVal = selectInd.value;

    const optionsHtml = displayList.map(item =>
        `<option value="${item.id}">[${item.id}] ${item.name} (${item.sector})</option>`
    ).join('');

    selectInd.innerHTML = optionsHtml;
    if (wfSelectInd) wfSelectInd.innerHTML = optionsHtml;

    let targetVal = displayList[0]?.id || '';
    if (displayList.some(x => x.id === prevVal)) {
        targetVal = prevVal;
    } else if (!kw && currentCategory === '중분류' && displayList.some(x => x.id === 'M15')) {
        targetVal = 'M15';
    } else if (!kw && currentCategory === '기본부문' && displayList.some(x => x.id === 'B20')) {
        targetVal = 'B20';
    }

    selectInd.value = targetVal;
    if (wfSelectInd) wfSelectInd.value = targetVal;
}

function filterIndustryDropdown(source, keyword) {
    initIndustryDropdowns(keyword);
    runSimulation();
}

function onCategoryChange(source = 'single') {
    const catEl = document.getElementById(source === 'waterfall' ? 'wf-select-category' : 'select-category');
    currentCategory = catEl ? catEl.value : '중분류';

    ['select-category', 'wf-select-category', 'portfolio-category-select'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.value = currentCategory;
    });

    lastTargetIndustryId = null;
    initIndustryDropdowns();
    runSimulation();
    renderPortfolioView();
}

function onIndustryChange(source = 'single') {
    const srcEl = document.getElementById(source === 'waterfall' ? 'wf-select-industry' : 'select-industry');
    const val = srcEl ? srcEl.value : '';
    const singleInd = document.getElementById('select-industry');
    const wfInd = document.getElementById('wf-select-industry');
    if (singleInd) singleInd.value = val;
    if (wfInd) wfInd.value = val;
    runSimulation();
}

function syncDemandInput(source, originTab = 'single') {
    const rangeEl = document.getElementById(originTab === 'waterfall' ? 'wf-range-demand' : 'range-demand');
    const inputEl = document.getElementById(originTab === 'waterfall' ? 'wf-input-demand' : 'input-demand');
    if (!rangeEl || !inputEl) return;

    let val = source === 'range' ? Number(rangeEl.value) : Number(inputEl.value);
    if (isNaN(val) || val < 10) val = 10;

    const clampedRange = Math.min(10000, Math.max(100, val));
    const krwText = formatKrwText(val);

    ['range-demand', 'wf-range-demand'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.value = clampedRange;
    });
    ['input-demand', 'wf-input-demand'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.value = val;
    });
    ['demand-krw-label', 'wf-demand-krw-label'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.innerText = krwText;
    });

    runSimulation();
}

function getIndustryClassification(ind) {
    const b = ind.back;
    const f = ind.forw;
    if (b >= 1.0 && f >= 1.0) {
        return {
            label: '핵심 주도형 산업',
            badgeClass: 'bg-indigo-50 text-indigo-700 border-indigo-200',
            desc: '영향력계수와 감응도계수가 모두 전 산업 평균(1.00)을 상회하는 중추 산업입니다. 전방 공급과 후방 조달 양방향으로 경제 전반에 강력한 승수 효과를 발휘합니다.',
            gov: 'R&D·세제·인프라 패키지를 집중 배분할 경우 국가 총산출 성장 기여도가 가장 극대화됩니다.',
            corp: '원자재 조달부터 완제품 공급까지 밸류체인 전반의 가동률과 설비투자 연쇄 확장이 기대됩니다.',
            labor: '직접 고용뿐 아니라 1·2차 협력사 및 B2B 서비스 부문에서 간접 일자리 창출이 동반됩니다.'
        };
    }
    if (b >= 1.0 && f < 1.0) {
        return {
            label: '후방 견인형 산업',
            badgeClass: 'bg-emerald-50 text-emerald-700 border-emerald-200',
            desc: '영향력계수가 1.00 이상인 최종수요적 제조·건설 성격의 산업으로, 타 산업으로부터 중간재를 대량 구매해 후방 공급망 생산을 강하게 견인합니다.',
            gov: '단기 경기 부양 및 내수·수출 진작 재정 투입 시 연관 제조업 가동률을 빠르게 끌어올릴 수 있습니다.',
            corp: '부품·소재·장비 협력사의 수주 물량이 확대되므로 공급망 납기 및 단가 안정성 확보가 핵심입니다.',
            labor: '생산직·기능인력 및 물류·현장 인력 중심으로 단기 고용 흡수 효과가 뚜렷하게 나타납니다.'
        };
    }
    if (b < 1.0 && f >= 1.0) {
        return {
            label: '공급 기반형 산업',
            badgeClass: 'bg-amber-50 text-amber-700 border-amber-200',
            desc: '감응도계수가 1.00 이상인 기초 원자재·에너지·핵심 인프라 산업으로, 타 산업의 성장 과정에서 필수 투입재로 소비되며 민감하게 반응합니다.',
            gov: '공급 병목이나 가격 급등 시 전 산업 원가 상승으로 전이되므로 안정적 수급과 요금·규제 관리가 중요합니다.',
            corp: '전방 수요처의 설비 증설 및 생산 확대에 연동되어 B2B 매출과 장기 공급계약 비중이 높아집니다.',
            labor: '장치·인프라 운영 비중이 높아 단위 투자당 직접 고용은 완만하나 고숙련 전문직 비중이 높습니다.'
        };
    }
    return {
        label: '독립 방어형 산업',
        badgeClass: 'bg-slate-100 text-slate-700 border-slate-200',
        desc: '영향력계수와 감응도계수가 모두 평균(1.00) 미만인 최종소비·공공·대면 서비스 중심 산업으로, 외부 공급망 충격에 독립적이며 자체 부가가치율이 높습니다.',
        gov: '타 산업으로의 수입 누수가 적고 국내 부가가치 및 고용 귀착률이 높아 민생·복지 정책에 유리합니다.',
        corp: '원자재 글로벌 공급망 교란에 대한 민감도가 낮아 내수 수요와 서비스 품질 경쟁력이 실적을 좌우합니다.',
        labor: '고용유발계수가 상대적으로 높아 투입 예산 대비 직접적인 일자리 창출 및 가계소득 보전 효과가 큽니다.'
    };
}

// ==========================================
// 4. SINGLE INDUSTRY SIMULATION & KPI ENGINE
// ==========================================
function animateKpiNumber(elId, fromVal, toVal, duration = 400) {
    const el = document.getElementById(elId);
    if (!el) return;
    const start = performance.now();
    function frame(now) {
        const t = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - t, 3);
        const curr = Math.round(fromVal + (toVal - fromVal) * eased);
        el.innerText = curr.toLocaleString();
        if (t < 1) requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
}

async function runSimulation() {
    const list = getSheetIndustries(currentCategory);
    const selectInd = document.getElementById('select-industry');
    const demandInput = document.getElementById('input-demand');
    if (!selectInd || !demandInput) return;

    const ind = list.find(x => x.id === selectInd.value) || list[0];
    if (!ind) return;
    currentIndustryObj = ind;

    const demand = Math.max(10, Number(demandInput.value) || 1000);
    let prodSum = Math.round(demand * ind.prod);
    let valueSum = Math.round(demand * ind.val);
    let empSum = Math.round((demand / 10) * ind.emp);
    let pyRounds = null;
    let pySpillover = null;

    // Query exact Python Leontief Inverse matrix calculations if Pyodide worker is ready
    if (workerReady && pyWorker) {
        try {
            const res = await callWorker('ANALYZE_SINGLE', {
                sheetName: currentCategory,
                industryId: ind.id,
                demand
            });
            if (res && res.payload && res.payload.status === 'ok') {
                prodSum = Math.round(res.payload.totals.prodSum);
                valueSum = Math.round(res.payload.totals.valueSum);
                empSum = Math.round(res.payload.totals.empSum);
                pyRounds = res.payload.rounds;
                pySpillover = res.payload.spillover;
            }
        } catch (err) {
            console.warn("Python single shock fallback:", err);
        }
    }

    lastCalcState = { ind, demand, prodSum, valueSum, empSum, rounds: pyRounds, spillover: pySpillover };

    document.getElementById('kpi-prod-coeff').innerText = `계수 ${ind.prod.toFixed(2)}배`;
    document.getElementById('kpi-val-coeff').innerText = `계수 ${ind.val.toFixed(2)}배`;
    document.getElementById('kpi-emp-coeff').innerText = `${ind.emp.toFixed(1)}명 / 10억원`;
    document.getElementById('kpi-type-coeffs').innerText = `영향 ${ind.back.toFixed(2)} | 감응 ${ind.forw.toFixed(2)}`;

    const sheetBadge = document.getElementById('single-sheet-badge');
    if (sheetBadge) {
        sheetBadge.innerText = `시트 기준: ${currentCategory} (${list.length}개 산업)`;
    }

    animateKpiNumber('kpi-prod-val', kpiAnimState.prod, prodSum);
    animateKpiNumber('kpi-val-val', kpiAnimState.val, valueSum);
    animateKpiNumber('kpi-emp-val', kpiAnimState.emp, empSum);
    kpiAnimState = { prod: prodSum, val: valueSum, emp: empSum };

    const cls = getIndustryClassification(ind);
    const badgeEl = document.getElementById('kpi-type-badge');
    badgeEl.innerText = cls.label;
    badgeEl.className = `inline-block text-xs font-extrabold px-2.5 py-1 rounded-md border ${cls.badgeClass}`;

    const directPct = Math.min(100, Math.max(15, (demand / Math.max(1, prodSum)) * 100));
    const indirectPct = 100 - directPct;
    document.getElementById('ratio-direct-label').innerText = `진원지(${ind.name}) 직접 투입 비중: ${directPct.toFixed(1)}%`;
    document.getElementById('ratio-indirect-label').innerText = `연관 산업(전·후방 공급망) 확산 비중: ${indirectPct.toFixed(1)}%`;
    document.getElementById('ratio-direct-bar').style.width = `${directPct.toFixed(1)}%`;
    document.getElementById('ratio-indirect-bar').style.width = `${indirectPct.toFixed(1)}%`;

    document.getElementById('ai-insight-summary').innerHTML =
        `<strong>[${currentCategory} · ${ind.name}]</strong> 부문에 최종수요 <strong>${demand.toLocaleString()}십억원</strong>(${formatKrwText(demand).replace('= ', '')})이 투입되면 국내 전 산업에 총 <strong>${prodSum.toLocaleString()}십억원</strong>의 생산과 <strong>${valueSum.toLocaleString()}십억원</strong>의 부가가치, <strong>${empSum.toLocaleString()}명</strong>의 고용이 유발됩니다.<br><span class="text-slate-600 mt-1 block">${cls.desc}</span>`;
    document.getElementById('stakeholder-gov').innerText = cls.gov;
    document.getElementById('stakeholder-corp').innerText = cls.corp;
    document.getElementById('stakeholder-labor').innerText = cls.labor;

    renderWaterfallStatic(ind, demand, prodSum, pyRounds);
    renderTreemap(ind, demand, prodSum, valueSum, empSum, pySpillover);
    updateCharts(ind, demand, prodSum, pySpillover);
    lastTargetIndustryId = ind.id;
}

// ==========================================
// 5. LEONTIEF MULTIPLIER WATERFALL ANIMATION
// ==========================================
function computeWaterfallRounds(ind, demand, prodSum, pyRounds = null) {
    let r0, r1, r2, r3, r4Plus;
    if (pyRounds) {
        r0 = Math.round(pyRounds.r0);
        r1 = Math.round(pyRounds.r1);
        r2 = Math.round(pyRounds.r2);
        r3 = Math.round(pyRounds.r3);
        r4Plus = Math.max(0, prodSum - (r0 + r1 + r2 + r3));
    } else {
        const r = Math.min(0.75, Math.max(0.15, (ind.prod - 1) / Math.max(1.01, ind.prod)));
        r0 = Math.round(demand);
        r1 = Math.round(demand * r);
        r2 = Math.round(demand * Math.pow(r, 2));
        r3 = Math.round(demand * Math.pow(r, 3));
        r4Plus = Math.max(0, prodSum - (r0 + r1 + r2 + r3));
    }

    const c0 = r0;
    const c1 = c0 + r1;
    const c2 = c1 + r2;
    const c3 = c2 + r3;
    const c4 = prodSum;

    return [
        {
            key: 'R0',
            label: '0라운드 (I·ΔY)',
            shortTitle: '최초 투자 (I)',
            delta: r0,
            range: [0, c0],
            cum: c0,
            color: '#2563eb',
            badgeBg: 'bg-blue-50 text-brand-700 border-blue-200',
            desc: `0라운드(I·ΔY): [${ind.name}] 부문에 최초 최종수요 ${r0.toLocaleString()}십억원이 직접 투입됩니다.`
        },
        {
            key: 'R1',
            label: '1라운드 (A·ΔY)',
            shortTitle: '1차 협력사 (A)',
            delta: r1,
            range: [c0, c1],
            cum: c1,
            color: '#0ea5e9',
            badgeBg: 'bg-sky-50 text-sky-700 border-sky-200',
            desc: `1라운드(A·ΔY): 1차 협력사·부품사에 +${r1.toLocaleString()}십억원의 중간재 발주가 발생합니다.`
        },
        {
            key: 'R2',
            label: '2라운드 (A²·ΔY)',
            shortTitle: '원자재·물류 (A²)',
            delta: r2,
            range: [c1, c2],
            cum: c2,
            color: '#10b981',
            badgeBg: 'bg-emerald-50 text-emerald-700 border-emerald-200',
            desc: `2라운드(A²·ΔY): 1차 협력사가 기초 원자재·전력·물류를 구매하며 +${r2.toLocaleString()}십억원이 추가 파급됩니다.`
        },
        {
            key: 'R3',
            label: '3라운드 (A³·ΔY)',
            shortTitle: '3차 연관파급 (A³)',
            delta: r3,
            range: [c2, c3],
            cum: c3,
            color: '#14b8a6',
            badgeBg: 'bg-teal-50 text-teal-700 border-teal-200',
            desc: `3라운드(A³·ΔY): 3차 하위 공급망과 연관 B2B 서비스로 +${r3.toLocaleString()}십억원이 연쇄 확산됩니다.`
        },
        {
            key: 'R4',
            label: '4라운드+ (A⁴…ΔY)',
            shortTitle: '잔여 수렴 (A⁴~)',
            delta: r4Plus,
            range: [c3, c4],
            cum: c4,
            color: '#6366f1',
            badgeBg: 'bg-indigo-50 text-indigo-700 border-indigo-200',
            desc: `4라운드 이후(A⁴…ΔY): 무한 등비급수 잔여 파급효과 +${r4Plus.toLocaleString()}십억원이 더해지며 수렴합니다.`
        },
        {
            key: 'TOTAL',
            label: '최종 총합 (I-A)⁻¹ΔY',
            shortTitle: '총 생산유발 수렴',
            delta: prodSum,
            range: [0, prodSum],
            cum: prodSum,
            color: '#0f172a',
            badgeBg: 'bg-slate-900 text-white border-slate-800',
            desc: `수렴 완료: 최초 ${r0.toLocaleString()}십억원 투입이 생산승수 ${ind.prod.toFixed(2)}배를 거쳐 총 ${prodSum.toLocaleString()}십억원의 경제효과를 창출했습니다!`
        }
    ];
}

function updateWaterfallSupportingCards(ind, demand, prodSum, stages) {
    const r0 = stages[0].delta;
    const r1 = stages[1].delta;
    const r2Plus = stages[2].delta + stages[3].delta + stages[4].delta;
    const netGain = Math.max(0, prodSum - r0);

    const elR0 = document.getElementById('wf-kpi-r0');
    if (elR0) {
        elR0.innerText = r0.toLocaleString();
        document.getElementById('wf-kpi-r0-pct').innerText = `전체의 ${((r0 / Math.max(1, prodSum)) * 100).toFixed(1)}%`;
        document.getElementById('wf-kpi-r1').innerText = `+${r1.toLocaleString()}`;
        document.getElementById('wf-kpi-r1-pct').innerText = `투입 대비 +${((r1 / Math.max(1, r0)) * 100).toFixed(1)}%`;
        document.getElementById('wf-kpi-r2plus').innerText = `+${r2Plus.toLocaleString()}`;
        document.getElementById('wf-kpi-r2plus-pct').innerText = `투입 대비 +${((r2Plus / Math.max(1, r0)) * 100).toFixed(1)}%`;
        document.getElementById('wf-kpi-mult').innerText = `${ind.prod.toFixed(2)}배`;
        document.getElementById('wf-kpi-total-sub').innerText = `(총 ${prodSum.toLocaleString()}십억원)`;
        document.getElementById('wf-kpi-net-gain').innerText = `순증 +${netGain.toLocaleString()}십억원`;
    }

    const analogyBox = document.getElementById('wf-analogy-box');
    if (analogyBox) {
        analogyBox.innerHTML = `
            <div class="font-extrabold text-brand-900">📌 쉽게 보는 [${ind.name}] 승수 예시</div>
            <p>
                정부나 해외 바이어가 <strong>[${ind.name}]</strong>에 <strong>${r0.toLocaleString()}십억원</strong>을 주문하면,
                ① 완성품을 만들기 위해 1차 부품·협력사에 <strong>${r1.toLocaleString()}십억원</strong>을 발주하고,
                ② 그 협력사들이 다시 기초소재·전력·물류를 구매하며 <strong>${r2Plus.toLocaleString()}십억원</strong>의 연쇄 주문이 이어져
                최종적으로 <strong>총 ${prodSum.toLocaleString()}십억원(${ind.prod.toFixed(2)}배)</strong>의 국내 생산이 유발됩니다.
            </p>
        `;
    }

    const chainList = document.getElementById('wf-chain-list');
    if (chainList) {
        const topLinked = computeSpilloverDistribution(ind, demand, prodSum, demand * ind.val, (demand / 10) * ind.emp, lastCalcState.spillover)
            .filter(x => !x.isTarget)
            .sort((a, b) => b.metricVal - a.metricVal)
            .slice(0, 3);

        chainList.innerHTML = topLinked.map((item, i) => `
            <div class="flex items-center justify-between px-2.5 py-1.5 rounded bg-slate-50 border border-slate-200">
                <span class="font-bold text-slate-700">${i + 1}순위 연관산업: <strong class="text-slate-900">${item.name}</strong></span>
                <span class="font-mono font-extrabold text-brand-700">+${Math.round(item.metricVal).toLocaleString()}십억원</span>
            </div>
        `).join('');
    }
}

function renderWaterfallStageCards(stages, activeIdx) {
    const grid = document.getElementById('waterfall-stages-grid');
    if (!grid) return;

    grid.innerHTML = stages.map((st, idx) => {
        const isVisible = idx <= activeIdx;
        const isCurrent = idx === activeIdx;
        const prefix = idx === 0 || idx === 5 ? '' : '+';
        return `
            <div onclick="jumpToWaterfallStage(${idx})" class="cursor-pointer p-2.5 rounded-lg border transition-all duration-300 ${isCurrent ? 'ring-2 ring-brand-500 bg-blue-50/40 border-brand-300 scale-[1.02]' : (isVisible ? 'bg-slate-50 border-slate-200 hover:border-brand-300' : 'bg-slate-50/40 border-slate-100 opacity-45 hover:opacity-80')}">
                <div class="flex items-center justify-between gap-1">
                    <span class="text-[10px] font-extrabold px-1.5 py-0.5 rounded border ${st.badgeBg}">${st.label}</span>
                    <span class="text-[10px] font-semibold text-slate-400">${idx < 5 ? `${Math.round((st.delta / Math.max(1, stages[5].delta)) * 100)}%` : '100%'}</span>
                </div>
                <div class="text-[11px] font-bold text-slate-700 mt-1.5 truncate">${st.shortTitle}</div>
                <div class="text-xs font-extrabold font-mono text-slate-900 mt-0.5">${prefix}${st.delta.toLocaleString()}십억원</div>
            </div>
        `;
    }).join('');
}

function jumpToWaterfallStage(targetIdx) {
    const { ind, demand, prodSum, rounds } = lastCalcState;
    if (!ind || !chartWaterfall) return;
    if (waterfallTimer) {
        clearInterval(waterfallTimer);
        waterfallTimer = null;
    }
    const btn = document.getElementById('btn-play-waterfall');
    if (btn) btn.innerHTML = '<span>▶ 시뮬레이션 재생</span>';

    const stages = computeWaterfallRounds(ind, demand, prodSum, rounds);
    currentWaterfallStep = targetIdx;

    chartWaterfall.options.scales.y.max = Math.ceil(prodSum * 1.14);
    chartWaterfall.data.labels = stages.map(s => s.label);
    chartWaterfall.data.datasets[0].data = stages.map((s, idx) => (idx <= targetIdx ? s.range : null));
    chartWaterfall.data.datasets[0].backgroundColor = stages.map(s => s.color);
    chartWaterfall._waterfallStages = stages;
    chartWaterfall.update();

    const st = stages[targetIdx];
    renderWaterfallStageCards(stages, targetIdx);
    document.getElementById('waterfall-live-total').innerText = `누적 ${st.cum.toLocaleString()}십억원`;
    document.getElementById('waterfall-step-text').innerText = `🌊 ${st.desc}`;
    document.getElementById('waterfall-step-badge').innerText = targetIdx < 5 ? `단계: ${targetIdx + 1} / 6` : '🎉 최종 수렴 완료';
}

function stepWaterfallNext() {
    const nextIdx = currentWaterfallStep >= 5 ? 0 : currentWaterfallStep + 1;
    jumpToWaterfallStage(nextIdx);
}

function renderWaterfallStatic(ind, demand, prodSum, pyRounds = null) {
    if (waterfallTimer) {
        clearInterval(waterfallTimer);
        waterfallTimer = null;
    }
    currentWaterfallStep = 5;
    const stages = computeWaterfallRounds(ind, demand, prodSum, pyRounds);
    updateWaterfallSupportingCards(ind, demand, prodSum, stages);
    renderWaterfallStageCards(stages, 5);

    document.getElementById('waterfall-live-total').innerText = `누적 ${prodSum.toLocaleString()}십억원`;
    document.getElementById('waterfall-step-text').innerText =
        `💡 최초 ${demand.toLocaleString()}십억원 투입 → 1차(+${stages[1].delta.toLocaleString()}) → 2차(+${stages[2].delta.toLocaleString()}) → 총 ${prodSum.toLocaleString()}십억원 (${ind.prod.toFixed(2)}배) 수렴 완료!`;
    document.getElementById('waterfall-step-badge').innerText = '전체 완료';

    if (chartWaterfall) {
        chartWaterfall.options.scales.y.max = Math.ceil(prodSum * 1.14);
        chartWaterfall.data.labels = stages.map(s => s.label);
        chartWaterfall.data.datasets[0].data = stages.map(s => s.range);
        chartWaterfall.data.datasets[0].backgroundColor = stages.map(s => s.color);
        chartWaterfall._waterfallStages = stages;
        chartWaterfall.update();
    }
}

function playWaterfallAnimation() {
    const { ind, demand, prodSum, rounds } = lastCalcState;
    if (!ind || !chartWaterfall) return;

    if (waterfallTimer) {
        clearInterval(waterfallTimer);
        waterfallTimer = null;
    }

    const btn = document.getElementById('btn-play-waterfall');
    if (btn) btn.innerHTML = '<span>⏳ 승수 확산 중...</span>';

    const stages = computeWaterfallRounds(ind, demand, prodSum, rounds);
    chartWaterfall.options.scales.y.max = Math.ceil(prodSum * 1.14);
    chartWaterfall.data.labels = stages.map(s => s.label);
    chartWaterfall.data.datasets[0].data = stages.map(() => null);
    chartWaterfall.data.datasets[0].backgroundColor = stages.map(s => s.color);
    chartWaterfall._waterfallStages = stages;
    chartWaterfall.update('none');

    let step = 0;
    function revealStep(idx) {
        currentWaterfallStep = idx;
        const st = stages[idx];
        chartWaterfall.data.datasets[0].data[idx] = st.range;
        chartWaterfall.update();

        renderWaterfallStageCards(stages, idx);
        document.getElementById('waterfall-live-total').innerText = `누적 ${st.cum.toLocaleString()}십억원`;
        document.getElementById('waterfall-step-text').innerText = `🌊 ${st.desc}`;
        document.getElementById('waterfall-step-badge').innerText = idx < 5 ? `진행 단계: ${idx + 1} / 6` : '🎉 최종 수렴 완료';
    }

    revealStep(0);
    waterfallTimer = setInterval(() => {
        step++;
        if (step < stages.length) {
            revealStep(step);
        } else {
            clearInterval(waterfallTimer);
            waterfallTimer = null;
            if (btn) btn.innerHTML = '<span>▶ 시뮬레이션 재생</span>';
        }
    }, 560);
}

// ==========================================
// 6. HIERARCHICAL MARKETMAP TREEMAP & CHARTS
// ==========================================
function setTreemapMetric(metric) {
    currentTreemapMetric = metric;
    ['prod', 'val', 'emp'].forEach(m => {
        const btn = document.getElementById(`btn-metric-${m}`);
        if (!btn) return;
        btn.className = m === metric
            ? 'px-2.5 py-1 rounded-md bg-white text-slate-900 shadow-sm transition'
            : 'px-2.5 py-1 rounded-md text-slate-600 hover:text-slate-900 transition';
    });
    if (lastCalcState.ind) {
        const { ind, demand, prodSum, valueSum, empSum, spillover } = lastCalcState;
        renderTreemap(ind, demand, prodSum, valueSum, empSum, spillover);
    }
}

function setUpstreamView(mode) {
    currentUpstreamViewMode = mode;
    const treeWrap = document.getElementById('treemap-wrapper');
    const barWrap = document.getElementById('barchart-wrapper');
    const btnTree = document.getElementById('btn-view-treemap');
    const btnBar = document.getElementById('btn-view-bar');

    if (mode === 'treemap') {
        treeWrap.classList.remove('hidden');
        barWrap.classList.add('hidden');
        btnTree.className = 'px-2.5 py-1 rounded-md bg-brand-600 text-white shadow-sm transition';
        btnBar.className = 'px-2.5 py-1 rounded-md text-slate-600 hover:text-slate-900 transition';
        if (lastCalcState.ind) {
            const { ind, demand, prodSum, valueSum, empSum, spillover } = lastCalcState;
            renderTreemap(ind, demand, prodSum, valueSum, empSum, spillover);
        }
    } else {
        treeWrap.classList.add('hidden');
        barWrap.classList.remove('hidden');
        btnTree.className = 'px-2.5 py-1 rounded-md text-slate-600 hover:text-slate-900 transition';
        btnBar.className = 'px-2.5 py-1 rounded-md bg-brand-600 text-white shadow-sm transition';
        if (chartUpstream) chartUpstream.resize();
    }
}

function computeSpilloverDistribution(targetInd, demand, prodSum, valueSum, empSum, pySpillover = null) {
    // Use exact Python Leontief Inverse column vector L[:, j] * demand when available!
    if (Array.isArray(pySpillover) && pySpillover.length > 0) {
        const totalMetric = pySpillover.reduce((sum, item) => {
            const v = currentTreemapMetric === 'prod'
                ? item.prodVal
                : (currentTreemapMetric === 'val' ? item.valVal : item.empVal);
            return sum + Math.max(0, v);
        }, 0);

        return pySpillover.map(item => {
            const v = currentTreemapMetric === 'prod'
                ? item.prodVal
                : (currentTreemapMetric === 'val' ? item.valVal : item.empVal);
            return {
                id: item.id,
                sector: item.sector,
                name: item.name,
                prod: item.prodCoeff,
                back: item.back,
                forw: item.forw,
                isTarget: item.isTarget,
                metricVal: Math.max(0, v),
                sharePct: totalMetric > 0 ? (Math.max(0, v) / totalMetric) * 100 : 0
            };
        });
    }

    // Fallback proportional distribution if offline file://
    const list = getSheetIndustries(currentCategory);
    const totalMetricVal = currentTreemapMetric === 'prod'
        ? prodSum
        : (currentTreemapMetric === 'val' ? valueSum : empSum);

    const directBase = currentTreemapMetric === 'prod'
        ? demand * 1.05
        : (currentTreemapMetric === 'val' ? demand * targetInd.val * 0.72 : (demand / 10) * targetInd.emp * 0.68);
    const directShare = Math.min(0.62, Math.max(0.26, directBase / Math.max(1, totalMetricVal)));
    const indirectPool = totalMetricVal * (1 - directShare);

    const others = list.filter(x => x.id !== targetInd.id);
    let weightSum = 0;
    const rawWeights = others.map(item => {
        let w = (item.forw * 0.65 + item.back * 0.35);
        if (item.sector === targetInd.sector) w *= 1.45;
        if (currentTreemapMetric === 'val') w *= (0.6 + item.val);
        if (currentTreemapMetric === 'emp') w *= (0.4 + item.emp / 8);
        weightSum += w;
        return { item, w };
    });

    const results = [{
        ...targetInd,
        isTarget: true,
        metricVal: totalMetricVal * directShare,
        sharePct: directShare * 100
    }];

    rawWeights.forEach(({ item, w }) => {
        const val = weightSum > 0 ? (indirectPool * (w / weightSum)) : 0;
        results.push({
            ...item,
            isTarget: false,
            metricVal: val,
            sharePct: totalMetricVal > 0 ? (val / totalMetricVal) * 100 : 0
        });
    });

    return results;
}

function getTileColor(nodeData, maxIndirectShare) {
    if (nodeData.isTarget) return '#1d4ed8';
    const ratio = maxIndirectShare > 0 ? nodeData.sharePct / maxIndirectShare : 0;
    if (ratio >= 0.72) return '#b91c1c';
    if (ratio >= 0.45) return '#dc2626';
    if (ratio >= 0.25) return '#64748b';
    if (ratio >= 0.14) return '#334155';
    return '#1e293b';
}

function renderTreemap(ind, demand, prodSum, valueSum, empSum, pySpillover = null) {
    const container = document.getElementById('treemap-container');
    const tooltip = document.getElementById('treemap-tooltip');
    if (!container || currentUpstreamViewMode !== 'treemap') return;

    const width = container.clientWidth || 900;
    const height = container.clientHeight || 440;
    const items = computeSpilloverDistribution(ind, demand, prodSum, valueSum, empSum, pySpillover);

    const maxIndirectShare = Math.max(
        0.01,
        ...items.filter(x => !x.isTarget).map(x => x.sharePct)
    );

    const sectorMap = new Map();
    items.forEach(it => {
        if (!sectorMap.has(it.sector)) sectorMap.set(it.sector, []);
        sectorMap.get(it.sector).push(it);
    });

    const hierarchyData = {
        name: 'root',
        children: Array.from(sectorMap.entries()).map(([sectorName, children]) => ({
            name: sectorName,
            children
        }))
    };

    const root = d3.hierarchy(hierarchyData)
        .sum(d => Math.max(0.05, d.metricVal || 0))
        .sort((a, b) => b.value - a.value);

    d3.treemap()
        .size([width, height])
        .paddingOuter(3)
        .paddingTop(19)
        .paddingInner(2)
        .round(true)(root);

    const unitLabel = currentTreemapMetric === 'emp' ? '명' : '십억원';
    const isNewTarget = lastTargetIndustryId !== ind.id;

    const existingSectors = new Map();
    container.querySelectorAll('.treemap-sector').forEach(el => {
        existingSectors.set(el.getAttribute('data-sector'), el);
    });

    const activeSectorNames = new Set();
    (root.children || []).forEach(secNode => {
        const sName = secNode.data.name;
        activeSectorNames.add(sName);
        let secEl = existingSectors.get(sName);
        if (!secEl) {
            secEl = document.createElement('div');
            secEl.className = 'treemap-sector absolute bg-slate-950/90 border border-slate-700/80 rounded-md overflow-hidden';
            secEl.setAttribute('data-sector', sName);
            secEl.innerHTML = `<div class="px-1.5 py-0.5 text-[10px] font-bold text-slate-300 truncate bg-slate-900/95 border-b border-slate-800">${sName}</div>`;
            container.appendChild(secEl);
        }
        secEl.style.left = `${secNode.x0}px`;
        secEl.style.top = `${secNode.y0}px`;
        secEl.style.width = `${Math.max(0, secNode.x1 - secNode.x0)}px`;
        secEl.style.height = `${Math.max(0, secNode.y1 - secNode.y0)}px`;
    });

    existingSectors.forEach((el, key) => {
        if (!activeSectorNames.has(key)) el.remove();
    });

    const existingNodes = new Map();
    container.querySelectorAll('.treemap-node').forEach(el => {
        existingNodes.set(el.getAttribute('data-id'), el);
    });

    const activeNodeIds = new Set();
    root.leaves().forEach(leaf => {
        const d = leaf.data;
        activeNodeIds.add(d.id);

        const w = Math.max(0, leaf.x1 - leaf.x0);
        const h = Math.max(0, leaf.y1 - leaf.y0);
        let nodeEl = existingNodes.get(d.id);

        if (!nodeEl) {
            nodeEl = document.createElement('div');
            nodeEl.setAttribute('data-id', d.id);
            container.appendChild(nodeEl);
        }

        const bg = getTileColor(d, maxIndirectShare);
        nodeEl.className = `treemap-node absolute rounded-sm cursor-pointer flex flex-col items-center justify-center text-center px-1.5 overflow-hidden border border-slate-950/40 text-white ${d.isTarget && isNewTarget ? 'treemap-target-pulse' : ''}`;
        nodeEl.style.left = `${leaf.x0}px`;
        nodeEl.style.top = `${leaf.y0}px`;
        nodeEl.style.width = `${w}px`;
        nodeEl.style.height = `${h}px`;
        nodeEl.style.backgroundColor = bg;

        const charCount = Math.max(3, d.name.length);
        const maxByWidth = (w * 0.84) / (charCount * 0.78);
        const maxByHeight = h * 0.27;
        const titleFontPx = Math.max(9, Math.min(30, Math.floor(Math.min(maxByWidth, maxByHeight))));
        const pctFontPx = Math.max(8, Math.min(21, Math.floor(titleFontPx * 0.78)));
        const subFontPx = Math.max(9, Math.min(13, Math.floor(titleFontPx * 0.52)));

        if (w >= 135 && h >= 86) {
            nodeEl.innerHTML = `
                <div style="font-size:${titleFontPx}px" class="font-extrabold leading-tight truncate w-full drop-shadow-xs">${d.name}</div>
                <div style="font-size:${pctFontPx}px" class="font-mono font-extrabold text-white/95 leading-tight mt-0.5">${d.sharePct.toFixed(1)}%</div>
                <div style="font-size:${subFontPx}px" class="font-mono text-white/75 mt-0.5 truncate w-full">${Math.round(d.metricVal).toLocaleString()} ${unitLabel}</div>
            `;
        } else if (w >= 64 && h >= 40) {
            nodeEl.innerHTML = `
                <div style="font-size:${titleFontPx}px" class="font-extrabold leading-tight truncate w-full drop-shadow-xs">${d.name}</div>
                <div style="font-size:${pctFontPx}px" class="font-mono font-bold text-white/90 leading-tight mt-0.5">${d.sharePct.toFixed(1)}%</div>
            `;
        } else if (w >= 38 && h >= 22) {
            nodeEl.innerHTML = `
                <div style="font-size:${Math.max(8, titleFontPx)}px" class="font-bold leading-none truncate w-full">${d.name}</div>
                <div style="font-size:${Math.max(7, pctFontPx)}px" class="font-mono text-white/85 leading-none mt-0.5">${d.sharePct.toFixed(1)}%</div>
            `;
        } else {
            nodeEl.innerHTML = '';
        }

        nodeEl.onclick = () => {
            const sel = document.getElementById('select-industry');
            const wfSel = document.getElementById('wf-select-industry');
            if (sel && sel.value !== d.id) {
                sel.value = d.id;
                if (wfSel) wfSel.value = d.id;
                runSimulation();
            }
        };

        nodeEl.onmousemove = (e) => {
            if (!tooltip) return;
            tooltip.classList.remove('hidden');
            tooltip.innerHTML = `
                <div class="flex items-center justify-between gap-2 border-b border-slate-700 pb-1">
                    <span class="font-extrabold text-white">[${d.id}] ${d.name}</span>
                    <span class="text-[10px] px-1.5 py-0.5 rounded ${d.isTarget ? 'bg-blue-600 text-white' : 'bg-slate-800 text-slate-300'}">${d.isTarget ? '진원지' : d.sector}</span>
                </div>
                <div class="text-slate-300">파급 규모: <strong class="text-white font-mono">${Math.round(d.metricVal).toLocaleString()} ${unitLabel}</strong></div>
                <div class="text-slate-300">전체 비중: <strong class="text-amber-300 font-mono">${d.sharePct.toFixed(2)}%</strong></div>
                <div class="text-[10px] text-slate-400 pt-0.5">생산계수 ${d.prod.toFixed(2)}배 | 영향 ${d.back.toFixed(2)} | 감응 ${d.forw.toFixed(2)}</div>
            `;
            const x = Math.min(window.innerWidth - 230, e.clientX + 14);
            const y = Math.min(window.innerHeight - 135, e.clientY + 14);
            tooltip.style.left = `${x}px`;
            tooltip.style.top = `${y}px`;
        };

        nodeEl.onmouseleave = () => {
            if (tooltip) tooltip.classList.add('hidden');
        };
    });

    existingNodes.forEach((el, id) => {
        if (!activeNodeIds.has(id)) el.remove();
    });
}

function initCharts() {
    const ctxUp = document.getElementById('chart-upstream');
    if (ctxUp) {
        chartUpstream = new Chart(ctxUp, {
            type: 'bar',
            data: {
                labels: [],
                datasets: [{
                    label: '연관 산업 파급액 (십억원)',
                    data: [],
                    backgroundColor: '#2563eb',
                    borderRadius: 6
                }]
            },
            options: {
                indexAxis: 'y',
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { display: false } },
                scales: {
                    x: { grid: { color: '#f1f5f9' }, ticks: { font: { size: 11 } }, title: { display: true, text: '파급액 (십억원)', font: { size: 10 } } },
                    y: { grid: { display: false }, ticks: { font: { size: 11, weight: 'bold' } } }
                }
            }
        });
    }

    const ctxQuad = document.getElementById('chart-quadrant');
    if (ctxQuad) {
        chartQuadrant = new Chart(ctxQuad, {
            type: 'scatter',
            data: {
                datasets: [
                    {
                        label: '선택 산업',
                        data: [],
                        backgroundColor: '#2563eb',
                        borderColor: '#ffffff',
                        borderWidth: 2,
                        pointRadius: 9,
                        pointHoverRadius: 11
                    },
                    {
                        label: '타 산업군',
                        data: [],
                        backgroundColor: 'rgba(148, 163, 184, 0.55)',
                        pointRadius: 4.5
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: { position: 'bottom', labels: { boxWidth: 10, font: { size: 10 } } },
                    tooltip: {
                        callbacks: {
                            label: (ctx) => `${ctx.raw.name}: 영향 ${ctx.raw.x.toFixed(2)}, 감응 ${ctx.raw.y.toFixed(2)} (지수)`
                        }
                    }
                },
                scales: {
                    x: {
                        min: 0.5,
                        max: 1.5,
                        title: { display: true, text: '영향력계수 (후방연쇄 지수, 평균=1.00)', font: { size: 10, weight: 'bold' } },
                        grid: {
                            color: (c) => c.tick.value === 1 ? '#64748b' : '#f1f5f9',
                            lineWidth: (c) => c.tick.value === 1 ? 1.5 : 1
                        }
                    },
                    y: {
                        min: 0.4,
                        max: 2.2,
                        title: { display: true, text: '감응도계수 (전방연쇄 지수, 평균=1.00)', font: { size: 10, weight: 'bold' } },
                        grid: {
                            color: (c) => c.tick.value === 1 ? '#64748b' : '#f1f5f9',
                            lineWidth: (c) => c.tick.value === 1 ? 1.5 : 1
                        }
                    }
                }
            }
        });
    }

    const ctxWf = document.getElementById('chart-waterfall');
    if (ctxWf) {
        const connectorPlugin = {
            id: 'waterfallConnector',
            afterDatasetsDraw(chart) {
                const meta = chart.getDatasetMeta(0);
                const data = chart.data.datasets[0].data;
                if (!meta || !meta.data) return;

                const { ctx } = chart;
                ctx.save();
                ctx.strokeStyle = '#94a3b8';
                ctx.lineWidth = 1.25;
                ctx.setLineDash([4, 3]);

                for (let i = 0; i < meta.data.length - 1; i++) {
                    const currBar = meta.data[i];
                    const nextBar = meta.data[i + 1];
                    if (!currBar || !nextBar || !data[i] || !data[i + 1]) continue;

                    const yTop = currBar.y;
                    const xStart = currBar.x + currBar.width / 2;
                    const xEnd = nextBar.x - nextBar.width / 2;

                    ctx.beginPath();
                    ctx.moveTo(xStart, yTop);
                    ctx.lineTo(xEnd, yTop);
                    ctx.stroke();
                }
                ctx.restore();
            }
        };

        chartWaterfall = new Chart(ctxWf, {
            type: 'bar',
            data: {
                labels: [],
                datasets: [{
                    label: '라운드별 파급액 (십억원)',
                    data: [],
                    backgroundColor: [],
                    borderRadius: 6,
                    borderSkipped: false,
                    barPercentage: 0.58
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                animation: { duration: 420 },
                plugins: {
                    legend: { display: false },
                    tooltip: {
                        callbacks: {
                            label: (ctx) => {
                                const stages = ctx.chart._waterfallStages || [];
                                const st = stages[ctx.dataIndex];
                                if (!st) return '';
                                const prefix = ctx.dataIndex === 0 || ctx.dataIndex === 5 ? '' : '+';
                                return [
                                    `단계 기여분: ${prefix}${st.delta.toLocaleString()} 십억원`,
                                    `누적 파급총액: ${st.cum.toLocaleString()} 십억원`
                                ];
                            }
                        }
                    }
                },
                scales: {
                    x: {
                        grid: { display: false },
                        ticks: { font: { size: 11, weight: 'bold' }, color: '#334155' }
                    },
                    y: {
                        beginAtZero: true,
                        grid: { color: '#f1f5f9' },
                        title: { display: true, text: '누적 생산유발액 (단위: 십억원)', font: { size: 10, weight: 'bold' } },
                        ticks: {
                            font: { size: 10 },
                            callback: (v) => `${Number(v).toLocaleString()}`
                        }
                    }
                }
            },
            plugins: [connectorPlugin]
        });
    }

    const ctxPort = document.getElementById('chart-portfolio-compare');
    if (ctxPort) {
        chartPortfolioCompare = new Chart(ctxPort, {
            type: 'bar',
            data: {
                labels: [],
                datasets: [
                    {
                        label: '생산유발액 (십억원)',
                        data: [],
                        backgroundColor: '#2563eb',
                        borderRadius: 4,
                        yAxisID: 'y'
                    },
                    {
                        label: '부가가치유발 (십억원)',
                        data: [],
                        backgroundColor: '#10b981',
                        borderRadius: 4,
                        yAxisID: 'y'
                    },
                    {
                        label: '고용유발인원 (명)',
                        data: [],
                        backgroundColor: '#f59e0b',
                        borderRadius: 4,
                        yAxisID: 'y1'
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: { position: 'bottom', labels: { boxWidth: 10, font: { size: 10 } } }
                },
                scales: {
                    y: {
                        type: 'linear',
                        position: 'left',
                        beginAtZero: true,
                        title: { display: true, text: '금액 (십억원)', font: { size: 10 } },
                        ticks: { font: { size: 10 } }
                    },
                    y1: {
                        type: 'linear',
                        position: 'right',
                        beginAtZero: true,
                        title: { display: true, text: '고용 (명)', font: { size: 10 } },
                        grid: { drawOnChartArea: false },
                        ticks: { font: { size: 10 } }
                    }
                }
            }
        });
    }
}

function updateCharts(ind, demand, prodSum, pySpillover = null) {
    const list = getSheetIndustries(currentCategory);

    if (chartUpstream) {
        const dist = computeSpilloverDistribution(ind, demand, prodSum, demand * ind.val, (demand / 10) * ind.emp, pySpillover)
            .filter(x => !x.isTarget)
            .sort((a, b) => b.metricVal - a.metricVal)
            .slice(0, 5);

        chartUpstream.data.labels = dist.map(d => d.name);
        chartUpstream.data.datasets[0].data = dist.map(d => Math.round(d.metricVal));
        chartUpstream.update();
    }

    if (chartQuadrant) {
        const others = list.filter(x => x.id !== ind.id).map(x => ({ x: x.back, y: x.forw, name: x.name }));
        chartQuadrant.data.datasets[0].data = [{ x: ind.back, y: ind.forw, name: ind.name }];
        chartQuadrant.data.datasets[1].data = others;
        chartQuadrant.update();
    }
}

// ==========================================
// 7. UNIFIED MULTI-INDUSTRY PORTFOLIO & MATRIX ENGINE
// ==========================================
function onPortfolioCategoryChange(cat) {
    currentCategory = cat;
    ['select-category', 'wf-select-category', 'portfolio-category-select'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.value = cat;
    });

    initIndustryDropdowns();
    runSimulation();
    renderPortfolioView();
}

function updateMaxBudget(rawVal) {
    const val = Math.max(100, Number(rawVal) || 100);
    totalMaxBudget = val;
    const krwLabel = document.getElementById('max-budget-krw-label');
    if (krwLabel) krwLabel.innerText = formatKrwText(val);
    renderPortfolioView();
}

function setMaxBudgetPreset(val) {
    const input = document.getElementById('input-max-budget');
    if (input) input.value = val;
    updateMaxBudget(val);
}

function onPortfolioRowInput(indId, mode, rawVal) {
    if (!portfolioDemandInputs[currentCategory]) {
        portfolioDemandInputs[currentCategory] = {};
    }
    const map = portfolioDemandInputs[currentCategory];

    if (mode === 'pct') {
        const pct = Math.max(0, Math.min(100, Number(rawVal) || 0));
        const amt = Math.round((totalMaxBudget * pct) / 100);
        if (amt > 0) map[indId] = amt;
        else delete map[indId];
    } else {
        const amt = Math.max(0, Number(rawVal) || 0);
        if (amt > 0) map[indId] = amt;
        else delete map[indId];
    }
    renderPortfolioView();
}

function distributePortfolioEqually() {
    const list = getSheetIndustries(currentCategory);
    const map = portfolioDemandInputs[currentCategory] || {};
    let activeIds = list.filter(x => (map[x.id] || 0) > 0).map(x => x.id);

    if (activeIds.length === 0) {
        activeIds = list.slice(0, Math.min(4, list.length)).map(x => x.id);
    }

    const n = activeIds.length;
    const base = Math.floor(totalMaxBudget / n);
    let rem = totalMaxBudget - base * n;
    const nextMap = {};
    activeIds.forEach((id, idx) => {
        nextMap[id] = base + (idx < rem ? 1 : 0);
    });
    portfolioDemandInputs[currentCategory] = nextMap;
    renderPortfolioView();
}

function fillPortfolioRemaining() {
    const list = getSheetIndustries(currentCategory);
    if (!portfolioDemandInputs[currentCategory]) portfolioDemandInputs[currentCategory] = {};
    const map = portfolioDemandInputs[currentCategory];

    const allocated = list.reduce((sum, item) => sum + (map[item.id] || 0), 0);
    const diff = totalMaxBudget - allocated;
    if (diff === 0) return;

    const activeItems = list.filter(x => (map[x.id] || 0) > 0);
    const targetItem = activeItems.length > 0 ? activeItems[activeItems.length - 1] : list[0];
    if (!targetItem) return;

    const nextVal = Math.max(0, (map[targetItem.id] || 0) + diff);
    if (nextVal > 0) map[targetItem.id] = nextVal;
    else delete map[targetItem.id];

    renderPortfolioView();
}

function applyPortfolioPreset(presetType) {
    const list = getSheetIndustries(currentCategory);
    let targets = [];
    if (presetType === 'tech') {
        targets = list.filter(x => ['M11', 'M13', 'M14', 'M15', 'C03', 'S01', 'S04', 'S05', 'B20', 'B22', 'B26'].includes(x.id));
    } else {
        targets = list.filter(x => ['M08', 'M19', 'M20', 'M22', 'C06', 'C07', 'S08', 'S12', 'B16', 'B31', 'B32', 'B35'].includes(x.id));
    }
    if (targets.length === 0) targets = list.slice(0, Math.min(3, list.length));

    const n = targets.length;
    const base = Math.floor(totalMaxBudget / n);
    let rem = totalMaxBudget - base * n;
    const nextMap = {};
    targets.forEach((item, idx) => {
        nextMap[item.id] = base + (idx < rem ? 1 : 0);
    });
    portfolioDemandInputs[currentCategory] = nextMap;
    renderPortfolioView();
}

function clearAllPortfolioInputs() {
    portfolioDemandInputs[currentCategory] = {};
    renderPortfolioView();
}

function sortPortfolioBy(key) {
    if (portfolioSortState.key === key) {
        portfolioSortState.dir = portfolioSortState.dir === 'desc' ? 'asc' : 'desc';
    } else {
        portfolioSortState.key = key;
        portfolioSortState.dir = (key === 'id' || key === 'name' || key === 'tag') ? 'asc' : 'desc';
    }
    renderPortfolioView();
}

function resetPortfolioSort() {
    portfolioSortState = { key: 'demand', dir: 'desc' };
    renderPortfolioView();
}

function renderPortfolioView() {
    const list = getSheetIndustries(currentCategory);
    const map = portfolioDemandInputs[currentCategory] || {};

    const enriched = list.map(item => {
        const demand = Number(map[item.id]) || 0;
        const sharePct = totalMaxBudget > 0 ? (demand / totalMaxBudget) * 100 : 0;
        const prodTotal = Math.round(demand * item.prod);
        const valTotal = Math.round(demand * item.val);
        const empTotal = Math.round((demand / 10) * item.emp);
        const cls = getIndustryClassification(item);
        return {
            ...item,
            demand,
            sharePct,
            prodTotal,
            valTotal,
            empTotal,
            tag: cls.label,
            badgeClass: cls.badgeClass
        };
    });

    const activeItems = enriched.filter(x => x.demand > 0).sort((a, b) => b.demand - a.demand);
    const totalAllocated = activeItems.reduce((s, x) => s + x.demand, 0);
    const totalPct = totalMaxBudget > 0 ? (totalAllocated / totalMaxBudget) * 100 : 0;
    const diff = totalMaxBudget - totalAllocated;

    const totalProd = activeItems.reduce((s, x) => s + x.prodTotal, 0);
    const totalVal = activeItems.reduce((s, x) => s + x.valTotal, 0);
    const totalEmp = activeItems.reduce((s, x) => s + x.empTotal, 0);

    const activeBadge = document.getElementById('portfolio-active-badge');
    if (activeBadge) activeBadge.innerText = `투입 ${activeItems.length} / ${list.length}개 산업 (${currentCategory})`;

    const allocSummary = document.getElementById('budget-allocated-summary');
    if (allocSummary) {
        allocSummary.innerText = `현재 배정 합계: ${totalAllocated.toLocaleString()} / ${totalMaxBudget.toLocaleString()} 십억원 (${totalPct.toFixed(1)}%)`;
    }

    const barEl = document.getElementById('budget-allocation-bar');
    if (barEl) {
        const denom = Math.max(totalMaxBudget, totalAllocated, 1);
        let segHtml = activeItems.map((item, idx) => {
            const w = (item.demand / denom) * 100;
            const color = PORTFOLIO_PALETTE[idx % PORTFOLIO_PALETTE.length];
            return `<div style="width:${w.toFixed(2)}%; background-color:${color}" title="${item.name}: ${item.demand.toLocaleString()}십억원 (${item.sharePct.toFixed(1)}%)" class="h-full rounded-xs transition-all duration-300 flex items-center justify-center text-[10px] font-extrabold text-white overflow-hidden px-1">${w >= 9 ? `${item.name.slice(0, 4)} ${item.sharePct.toFixed(0)}%` : ''}</div>`;
        }).join('');

        if (diff > 0) {
            const remW = (diff / denom) * 100;
            segHtml += `<div style="width:${remW.toFixed(2)}%" class="h-full bg-slate-300/70 rounded-xs flex items-center justify-center text-[10px] font-bold text-slate-600 overflow-hidden">${remW >= 10 ? `미배정 ${(100 - totalPct).toFixed(0)}%` : ''}</div>`;
        }
        barEl.innerHTML = segHtml;
    }

    const bannerEl = document.getElementById('budget-status-banner');
    const fillBtn = document.getElementById('btn-fill-remaining');
    if (bannerEl) {
        if (diff > 0) {
            bannerEl.className = 'px-3.5 py-2.5 rounded-lg text-xs font-bold border bg-amber-50 border-amber-200 text-amber-800';
            bannerEl.innerText = `⚠️ 최대 예산(100%) 대비 ${diff.toLocaleString()}십억원 (${(100 - totalPct).toFixed(1)}%)이 부족합니다. 하단 표에서 산업별 비중(%)이나 투입액(십억원)을 추가하거나 [부족분 자동 채우기]를 누르세요.`;
            if (fillBtn) fillBtn.disabled = false;
        } else if (diff === 0) {
            bannerEl.className = 'px-3.5 py-2.5 rounded-lg text-xs font-bold border bg-emerald-50 border-emerald-200 text-emerald-800';
            bannerEl.innerText = `✅ 최대 총 예산 ${totalMaxBudget.toLocaleString()}십억원 (100.0%)이 오차 없이 정확히 배분되었습니다.`;
            if (fillBtn) fillBtn.disabled = true;
        } else {
            bannerEl.className = 'px-3.5 py-2.5 rounded-lg text-xs font-bold border bg-rose-50 border-rose-200 text-rose-800';
            bannerEl.innerText = `🚨 최대 총 예산을 ${Math.abs(diff).toLocaleString()}십억원 (${(totalPct - 100).toFixed(1)}%) 초과했습니다. 투입 금액을 조정해 주세요.`;
            if (fillBtn) fillBtn.disabled = false;
        }
    }

    const elDemand = document.getElementById('port-kpi-demand');
    if (elDemand) {
        elDemand.innerText = totalAllocated.toLocaleString();
        document.getElementById('port-kpi-pct').innerText = `예산의 ${totalPct.toFixed(1)}%`;
        document.getElementById('port-kpi-prod').innerText = totalProd.toLocaleString();
        document.getElementById('port-kpi-prod-mult').innerText = `평균 ${totalAllocated > 0 ? (totalProd / totalAllocated).toFixed(2) : '0.00'}배`;
        document.getElementById('port-kpi-val').innerText = totalVal.toLocaleString();
        document.getElementById('port-kpi-val-rate').innerText = `유발률 ${totalAllocated > 0 ? ((totalVal / totalAllocated) * 100).toFixed(1) : '0.0'}%`;
        document.getElementById('port-kpi-emp').innerText = totalEmp.toLocaleString();
        document.getElementById('port-kpi-emp-avg').innerText = `${totalAllocated > 0 ? ((totalEmp / totalAllocated) * 10).toFixed(1) : '0.0'}명 / 10억원`;
    }

    const areaBarsEl = document.getElementById('portfolio-area-bars');
    const verdictEl = document.getElementById('portfolio-verdict');

    if (activeItems.length > 0) {
        const byProd = [...activeItems].sort((a, b) => b.prodTotal - a.prodTotal);
        const byVal = [...activeItems].sort((a, b) => b.valTotal - a.valTotal);
        const byEmp = [...activeItems].sort((a, b) => b.empTotal - a.empTotal);

        document.getElementById('winner-prod-val').innerText = byProd[0].name;
        document.getElementById('winner-prod-sub').innerText = `${byProd[0].prodTotal.toLocaleString()}십억원`;
        document.getElementById('winner-value-val').innerText = byVal[0].name;
        document.getElementById('winner-value-sub').innerText = `${byVal[0].valTotal.toLocaleString()}십억원`;
        document.getElementById('winner-emp-val').innerText = byEmp[0].name;
        document.getElementById('winner-emp-sub').innerText = `${byEmp[0].empTotal.toLocaleString()}명`;

        const maxProd = Math.max(1, ...activeItems.map(x => x.prodTotal));
        if (areaBarsEl) {
            areaBarsEl.innerHTML = activeItems.map((item, idx) => {
                const color = PORTFOLIO_PALETTE[idx % PORTFOLIO_PALETTE.length];
                const totalW = (item.prodTotal / maxProd) * 100;
                const directW = item.prodTotal > 0 ? (item.demand / item.prodTotal) * 100 : 0;
                const spillW = Math.max(0, 100 - directW);
                return `
                    <div class="space-y-1">
                        <div class="flex items-center justify-between text-[11px]">
                            <span class="font-bold text-slate-800 truncate">${item.name} <span class="text-slate-400 font-normal">(${item.sharePct.toFixed(1)}%)</span></span>
                            <span class="font-mono font-bold text-slate-700">${item.prodTotal.toLocaleString()}십억원</span>
                        </div>
                        <div class="w-full h-2.5 bg-slate-100 rounded overflow-hidden">
                            <div style="width:${totalW.toFixed(1)}%" class="h-full flex">
                                <div style="width:${directW.toFixed(1)}%" class="bg-slate-800 h-full"></div>
                                <div style="width:${spillW.toFixed(1)}%; background-color:${color}" class="h-full"></div>
                            </div>
                        </div>
                    </div>
                `;
            }).join('');
        }

        if (verdictEl) {
            verdictEl.innerHTML = `<strong>📌 포트폴리오 진단 (${currentCategory}):</strong> 총 <strong>${activeItems.length}개</strong> 산업에 <strong>${totalAllocated.toLocaleString()}십억원</strong> 배정 시 생산유발 1위는 <strong>${byProd[0].name}</strong>(${byProd[0].prodTotal.toLocaleString()}십억원), 고용창출 1위는 <strong>${byEmp[0].name}</strong>(${byEmp[0].empTotal.toLocaleString()}명)입니다.`;
        }

        if (chartPortfolioCompare) {
            const topChartItems = activeItems.slice(0, 8);
            chartPortfolioCompare.data.labels = topChartItems.map(x => x.name.slice(0, 7));
            chartPortfolioCompare.data.datasets[0].data = topChartItems.map(x => x.prodTotal);
            chartPortfolioCompare.data.datasets[1].data = topChartItems.map(x => x.valTotal);
            chartPortfolioCompare.data.datasets[2].data = topChartItems.map(x => x.empTotal);
            chartPortfolioCompare.update();
        }
    } else {
        document.getElementById('winner-prod-val').innerText = '-';
        document.getElementById('winner-prod-sub').innerText = '투입 없음';
        document.getElementById('winner-value-val').innerText = '-';
        document.getElementById('winner-value-sub').innerText = '투입 없음';
        document.getElementById('winner-emp-val').innerText = '-';
        document.getElementById('winner-emp-sub').innerText = '투입 없음';
        if (areaBarsEl) areaBarsEl.innerHTML = '<div class="text-xs text-slate-400 text-center py-6">하단 표에서 1개 이상의 산업에 예산 비중(%) 또는 투입액(십억원)을 입력해 주세요.</div>';
        if (verdictEl) verdictEl.innerHTML = '<strong>📌 안내:</strong> 현재 배정된 예산이 없습니다. 상단 패키지 버튼이나 하단 표 입력란을 이용해 보세요.';
        if (chartPortfolioCompare) {
            chartPortfolioCompare.data.labels = [];
            chartPortfolioCompare.data.datasets.forEach(ds => ds.data = []);
            chartPortfolioCompare.update();
        }
    }

    const onlyActive = document.getElementById('filter-active-only')?.checked || false;
    const keyword = (document.getElementById('table-search')?.value || '').trim().toLowerCase();

    let filtered = enriched.filter(item => {
        if (onlyActive && item.demand <= 0) return false;
        if (keyword) {
            return item.name.toLowerCase().includes(keyword) ||
                   item.id.toLowerCase().includes(keyword) ||
                   item.tag.toLowerCase().includes(keyword);
        }
        return true;
    });

    const { key, dir } = portfolioSortState;
    const mult = dir === 'asc' ? 1 : -1;
    filtered.sort((a, b) => {
        const va = a[key];
        const vb = b[key];
        if (typeof va === 'string') return va.localeCompare(vb, 'ko') * mult;
        return (va - vb) * mult;
    });

    const colLabels = {
        id: '코드', name: '산업명', sharePct: '예산 비중', demand: '투입액',
        prodTotal: '생산유발액', valTotal: '부가가치유발', empTotal: '고용유발',
        prod: '생산계수', val: '부가계수', emp: '고용계수', back: '영향력계수', tag: '산업 유형'
    };
    const sortBadge = document.getElementById('matrix-sort-badge');
    if (sortBadge) {
        sortBadge.innerText = `정렬: ${colLabels[key] || key} ${dir === 'asc' ? '오름차순 ▲' : '내림차순 ▼'}`;
    }

    Object.keys(colLabels).forEach(k => {
        const iconEl = document.getElementById(`sort-icon-${k}`);
        if (!iconEl) return;
        if (k === key) {
            iconEl.innerText = dir === 'asc' ? '▲' : '▼';
            iconEl.className = 'text-brand-600 ml-0.5 text-[10px] font-extrabold';
        } else {
            iconEl.innerText = '⇅';
            iconEl.className = 'text-slate-400 ml-0.5 text-[10px]';
        }
    });

    const tbody = document.getElementById('portfolio-table-body');
    if (tbody) {
        tbody.innerHTML = filtered.map(item => {
            const isActive = item.demand > 0;
            return `
                <tr class="${isActive ? 'bg-blue-50/40 font-semibold' : 'hover:bg-slate-50'} transition">
                    <td class="py-2 px-2.5 font-mono text-[11px] text-slate-500">${item.id}</td>
                    <td class="py-2 px-2.5 font-bold text-slate-900 whitespace-nowrap">${item.name}</td>
                    <td class="py-1.5 px-2.5 text-right bg-indigo-50/30">
                        <input type="number" min="0" max="100" step="1" value="${item.sharePct > 0 ? Number(item.sharePct.toFixed(1)) : ''}" placeholder="0"
                            onchange="onPortfolioRowInput('${item.id}', 'pct', this.value)"
                            class="w-16 bg-white border ${isActive ? 'border-indigo-400 text-indigo-800' : 'border-slate-200 text-slate-600'} rounded px-1.5 py-1 text-right font-mono text-xs font-bold focus:outline-none focus:ring-1 focus:ring-indigo-500">
                    </td>
                    <td class="py-1.5 px-2.5 text-right bg-blue-50/30">
                        <input type="number" min="0" step="100" value="${item.demand > 0 ? item.demand : ''}" placeholder="0"
                            onchange="onPortfolioRowInput('${item.id}', 'amount', this.value)"
                            class="w-24 bg-white border ${isActive ? 'border-brand-400 text-brand-800' : 'border-slate-200 text-slate-600'} rounded px-2 py-1 text-right font-mono text-xs font-extrabold focus:outline-none focus:ring-1 focus:ring-brand-500">
                    </td>
                    <td class="py-2 px-2.5 text-right font-mono ${isActive ? 'font-extrabold text-brand-700' : 'text-slate-400'}">${item.prodTotal.toLocaleString()}</td>
                    <td class="py-2 px-2.5 text-right font-mono ${isActive ? 'font-bold text-emerald-700' : 'text-slate-400'}">${item.valTotal.toLocaleString()}</td>
                    <td class="py-2 px-2.5 text-right font-mono ${isActive ? 'font-bold text-amber-700' : 'text-slate-400'}">${item.empTotal.toLocaleString()}</td>
                    <td class="py-2 px-2.5 text-right font-mono text-slate-700">${item.prod.toFixed(2)}</td>
                    <td class="py-2 px-2.5 text-right font-mono text-slate-700">${item.val.toFixed(2)}</td>
                    <td class="py-2 px-2.5 text-right font-mono text-slate-700">${item.emp.toFixed(1)}</td>
                    <td class="py-2 px-2.5 text-right font-mono text-slate-600">${item.back.toFixed(2)} / ${item.forw.toFixed(2)}</td>
                    <td class="py-2 px-2.5 text-center whitespace-nowrap">
                        <span class="text-[10px] font-bold px-2 py-0.5 rounded border ${item.badgeClass}">${item.tag}</span>
                    </td>
                </tr>
            `;
        }).join('');
    }
}

function exportPortfolioCSV() {
    const list = getSheetIndustries(currentCategory);
    const map = portfolioDemandInputs[currentCategory] || {};
    const headers = [
        '시트분류', '산업코드', '대분류섹터', '산업명',
        '예산비중(%)', '투입액(십억원)', '생산유발액(십억원)', '부가가치유발액(십억원)', '고용유발인원(명)',
        '생산유발계수(배)', '부가가치유발계수(배)', '고용유발계수(명/10억원)', '영향력계수(지수)', '감응도계수(지수)'
    ];

    const rows = list.map(item => {
        const demand = Number(map[item.id]) || 0;
        const sharePct = totalMaxBudget > 0 ? ((demand / totalMaxBudget) * 100).toFixed(2) : '0.00';
        const prodTotal = Math.round(demand * item.prod);
        const valTotal = Math.round(demand * item.val);
        const empTotal = Math.round((demand / 10) * item.emp);
        return [
            currentCategory, item.id, item.sector, `"${item.name}"`,
            sharePct, demand, prodTotal, valTotal, empTotal,
            item.prod, item.val, item.emp, item.back, item.forw
        ].join(',');
    });

    const csvContent = '\uFEFF' + [headers.join(','), ...rows].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `COIL_IO_Portfolio_${currentCategory}.csv`;
    a.click();
    URL.revokeObjectURL(url);
}

// ==========================================
// 8. TAB 4: EXCEL SHEET & INDUSTRY EXPLORER / MATRIX VERIFICATION
// ==========================================
function renderExplorerView() {
    renderExplorerSheetCards();
    renderExplorerIndustryTable();
    loadExplorerMatrix();
}

function renderExplorerSheetCards() {
    const container = document.getElementById('explorer-sheet-cards');
    if (!container) return;

    const names = activeWorkbook.sheetNames || [];
    container.innerHTML = names.map(sName => {
        const sh = activeWorkbook.sheets[sName];
        if (!sh) return '';
        const isValid = sh.validation?.isValid !== false;
        return `
            <div class="p-3 rounded-xl border ${sName === currentCategory ? 'border-brand-400 bg-blue-50/40' : 'border-slate-200 bg-slate-50/60'} space-y-1.5">
                <div class="flex items-center justify-between">
                    <span class="text-xs font-extrabold text-slate-900">📄 ${sName} 시트</span>
                    <span class="text-[10px] font-bold px-2 py-0.5 rounded ${isValid ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'}">
                        ${isValid ? '✓ 균형·안정 검증' : '점검 필요'}
                    </span>
                </div>
                <div class="text-[11px] text-slate-600 space-y-0.5 font-mono">
                    <div>산업 수: <strong class="text-slate-900">${sh.count}개</strong></div>
                    <div>총산출 합계: <strong class="text-slate-900">${Math.round(sh.totalOutputSum).toLocaleString()}</strong> 십억원</div>
                    <div>총취업자수: <strong class="text-slate-900">${Math.round(sh.totalEmploymentSum).toLocaleString()}</strong> 명</div>
                </div>
            </div>
        `;
    }).join('');
}

function renderExplorerIndustryTable() {
    const tbody = document.getElementById('explorer-industry-tbody');
    if (!tbody) return;

    const sheetFilter = document.getElementById('explorer-filter-sheet')?.value || 'ALL';
    const kw = (document.getElementById('explorer-search-input')?.value || '').trim().toLowerCase();

    const targetSheets = sheetFilter === 'ALL' ? activeWorkbook.sheetNames : [sheetFilter];
    let rows = [];

    targetSheets.forEach(sName => {
        const list = getSheetIndustries(sName);
        list.forEach(item => {
            if (kw) {
                const hit = item.id.toLowerCase().includes(kw) ||
                            item.name.toLowerCase().includes(kw) ||
                            item.sector.toLowerCase().includes(kw) ||
                            sName.toLowerCase().includes(kw);
                if (!hit) return;
            }
            rows.push({ sheetName: sName, ...item });
        });
    });

    tbody.innerHTML = rows.map(r => `
        <tr class="hover:bg-blue-50/40 transition">
            <td class="py-2 px-2.5 whitespace-nowrap">
                <span class="text-[10px] font-bold px-2 py-0.5 rounded bg-slate-100 text-slate-700 border border-slate-200">${r.sheetName}</span>
            </td>
            <td class="py-2 px-2.5 font-mono text-[11px] text-slate-500">${r.id}</td>
            <td class="py-2 px-2.5 text-slate-600 whitespace-nowrap">${r.sector}</td>
            <td class="py-2 px-2.5 font-bold text-slate-900 whitespace-nowrap">${r.name}</td>
            <td class="py-2 px-2.5 text-right font-mono">${Number(r.totalOutput || 0).toLocaleString()}</td>
            <td class="py-2 px-2.5 text-right font-mono text-emerald-700">${Number(r.valueAdded || 0).toLocaleString()}</td>
            <td class="py-2 px-2.5 text-right font-mono">${Number(r.employment || 0).toLocaleString()}</td>
            <td class="py-2 px-2.5 text-right font-mono font-bold text-brand-700">${r.prod.toFixed(2)}</td>
            <td class="py-2 px-2.5 text-right font-mono text-emerald-700">${r.val.toFixed(2)}</td>
            <td class="py-2 px-2.5 text-right font-mono text-amber-700">${r.emp.toFixed(1)}</td>
            <td class="py-2 px-2.5 text-right font-mono text-slate-600">${r.back.toFixed(2)} / ${r.forw.toFixed(2)}</td>
            <td class="py-2 px-2.5 text-center whitespace-nowrap">
                <button onclick="applyExplorerSelection('${r.sheetName}', '${r.id}')" class="px-2.5 py-1 bg-brand-600 hover:bg-brand-700 text-white text-[11px] font-bold rounded transition">
                    분석 적용 →
                </button>
            </td>
        </tr>
    `).join('');
}

function applyExplorerSelection(sheetName, industryId) {
    currentCategory = sheetName;
    ['select-category', 'wf-select-category', 'portfolio-category-select'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.value = sheetName;
    });
    initIndustryDropdowns();

    const singleInd = document.getElementById('select-industry');
    const wfInd = document.getElementById('wf-select-industry');
    if (singleInd) singleInd.value = industryId;
    if (wfInd) wfInd.value = industryId;

    switchTab('single');
}

function setExplorerMatrixType(mType) {
    explorerMatrixType = mType;
    ['Z', 'A', 'L'].forEach(t => {
        const btn = document.getElementById(`btn-mat-${t}`);
        if (!btn) return;
        btn.className = t === mType
            ? 'px-2.5 py-1 rounded-md bg-brand-600 text-white shadow-sm transition'
            : 'px-2.5 py-1 rounded-md text-slate-600 hover:text-slate-900 transition';
    });

    const cap = document.getElementById('matrix-unit-caption');
    if (cap) {
        if (mType === 'Z') {
            cap.innerText = '국산 중간투입 거래표 Z_ij (단위: 십억원) 및 최종수요(Y_i)·총산출(X_i) 행렬입니다.';
        } else if (mType === 'A') {
            cap.innerText = '국산 투입계수 행렬 A_ij = Z_ij / X_j (단위: 무차원 비율, 원/원) 입니다.';
        } else {
            cap.innerText = '국산 레온티에프 역행렬 L_ij = (I - A)^(-1) (단위: 배, 최종수요 1단위당 생산유발 계수) 입니다.';
        }
    }
    loadExplorerMatrix();
}

async function loadExplorerMatrix() {
    const tableEl = document.getElementById('explorer-matrix-table');
    const sheetSel = document.getElementById('matrix-viewer-sheet');
    if (!tableEl || !sheetSel) return;

    const sheetName = sheetSel.value || '대분류';
    if (!workerReady || !pyWorker) {
        const list = getSheetIndustries(sheetName);
        tableEl.innerHTML = `
            <thead class="bg-slate-100 text-slate-700 border-b border-slate-200">
                <tr>
                    <th class="py-2 px-2.5">코드</th>
                    <th class="py-2 px-2.5">산업명</th>
                    <th class="py-2 px-2.5 text-right">최종수요 Y (십억원)</th>
                    <th class="py-2 px-2.5 text-right">부가가치 V (십억원)</th>
                    <th class="py-2 px-2.5 text-right">수입투입 M (십억원)</th>
                    <th class="py-2 px-2.5 text-right">총산출 X (십억원)</th>
                    <th class="py-2 px-2.5 text-right">취업자수 L (명)</th>
                </tr>
            </thead>
            <tbody class="divide-y divide-slate-100">
                ${list.map(it => `
                    <tr>
                        <td class="py-1.5 px-2.5">${it.id}</td>
                        <td class="py-1.5 px-2.5 font-sans font-bold">${it.name}</td>
                        <td class="py-1.5 px-2.5 text-right">${Number(it.finalDemand || 0).toLocaleString()}</td>
                        <td class="py-1.5 px-2.5 text-right">${Number(it.valueAdded || 0).toLocaleString()}</td>
                        <td class="py-1.5 px-2.5 text-right">${Number(it.importedInput || 0).toLocaleString()}</td>
                        <td class="py-1.5 px-2.5 text-right font-bold">${Number(it.totalOutput || 0).toLocaleString()}</td>
                        <td class="py-1.5 px-2.5 text-right">${Number(it.employment || 0).toLocaleString()}</td>
                    </tr>
                `).join('')}
            </tbody>
        `;
        return;
    }

    try {
        const res = await callWorker('GET_MATRIX', { sheetName, matrixType: explorerMatrixType });
        const d = res.payload;
        if (!d || d.status !== 'ok') return;

        const inds = d.industries;
        const mat = d.matrix;
        const decimals = explorerMatrixType === 'Z' ? 1 : 4;

        let theadHtml = `
            <thead class="bg-slate-100 text-slate-700 sticky top-0 border-b border-slate-200 z-10">
                <tr>
                    <th class="py-2 px-2 whitespace-nowrap bg-slate-100 sticky left-0 z-20">투입 \ 수요</th>
                    ${inds.map(col => `<th class="py-2 px-2 text-right whitespace-nowrap" title="${col.name}">${col.id}</th>`).join('')}
                    ${explorerMatrixType === 'Z' ? '<th class="py-2 px-2 text-right bg-emerald-50 text-emerald-800 whitespace-nowrap">최종수요 Y</th><th class="py-2 px-2 text-right bg-blue-50 text-brand-800 whitespace-nowrap">총산출 X</th>' : '<th class="py-2 px-2 text-right bg-blue-50 text-brand-800 whitespace-nowrap">행 합계</th>'}
                </tr>
            </thead>
        `;

        let tbodyHtml = `<tbody class="divide-y divide-slate-100">`;
        mat.forEach((rowArr, i) => {
            const rowSum = rowArr.reduce((s, v) => s + v, 0);
            tbodyHtml += `
                <tr class="hover:bg-slate-50">
                    <td class="py-1.5 px-2 font-sans font-bold text-slate-800 whitespace-nowrap bg-white sticky left-0 border-r border-slate-200">${inds[i].id} ${inds[i].name}</td>
                    ${rowArr.map(val => `<td class="py-1.5 px-2 text-right matrix-cell-highlight whitespace-nowrap">${Number(val).toLocaleString(undefined, { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}</td>`).join('')}
                    ${explorerMatrixType === 'Z'
                        ? `<td class="py-1.5 px-2 text-right font-bold text-emerald-700 bg-emerald-50/30 whitespace-nowrap">${Number(d.Y[i]).toLocaleString(undefined, { minimumFractionDigits: 1, maximumFractionDigits: 1 })}</td><td class="py-1.5 px-2 text-right font-extrabold text-brand-700 bg-blue-50/30 whitespace-nowrap">${Number(d.X[i]).toLocaleString(undefined, { minimumFractionDigits: 1, maximumFractionDigits: 1 })}</td>`
                        : `<td class="py-1.5 px-2 text-right font-bold text-brand-700 bg-blue-50/30 whitespace-nowrap">${rowSum.toFixed(decimals)}</td>`
                    }
                </tr>
            `;
        });

        if (explorerMatrixType === 'Z') {
            tbodyHtml += `
                <tr class="bg-amber-50/60 font-bold border-t-2 border-slate-300">
                    <td class="py-1.5 px-2 font-sans text-amber-900 whitespace-nowrap bg-amber-50 sticky left-0 border-r border-slate-200">수입중간투입 M (십억원)</td>
                    ${d.M.map(v => `<td class="py-1.5 px-2 text-right whitespace-nowrap">${Number(v).toLocaleString(undefined, { minimumFractionDigits: 1, maximumFractionDigits: 1 })}</td>`).join('')}
                    <td class="py-1.5 px-2 text-right">-</td>
                    <td class="py-1.5 px-2 text-right">${d.M.reduce((a, b) => a + b, 0).toLocaleString(undefined, { minimumFractionDigits: 1, maximumFractionDigits: 1 })}</td>
                </tr>
                <tr class="bg-emerald-50/60 font-bold">
                    <td class="py-1.5 px-2 font-sans text-emerald-900 whitespace-nowrap bg-emerald-50 sticky left-0 border-r border-slate-200">부가가치합계 V (십억원)</td>
                    ${d.V.map(v => `<td class="py-1.5 px-2 text-right whitespace-nowrap">${Number(v).toLocaleString(undefined, { minimumFractionDigits: 1, maximumFractionDigits: 1 })}</td>`).join('')}
                    <td class="py-1.5 px-2 text-right">-</td>
                    <td class="py-1.5 px-2 text-right">${d.V.reduce((a, b) => a + b, 0).toLocaleString(undefined, { minimumFractionDigits: 1, maximumFractionDigits: 1 })}</td>
                </tr>
                <tr class="bg-blue-50/80 font-extrabold text-brand-900">
                    <td class="py-1.5 px-2 font-sans whitespace-nowrap bg-blue-100 sticky left-0 border-r border-slate-200">총투입액 X (십억원)</td>
                    ${d.X.map(v => `<td class="py-1.5 px-2 text-right whitespace-nowrap">${Number(v).toLocaleString(undefined, { minimumFractionDigits: 1, maximumFractionDigits: 1 })}</td>`).join('')}
                    <td class="py-1.5 px-2 text-right">-</td>
                    <td class="py-1.5 px-2 text-right">${d.X.reduce((a, b) => a + b, 0).toLocaleString(undefined, { minimumFractionDigits: 1, maximumFractionDigits: 1 })}</td>
                </tr>
            `;
        }
        tbodyHtml += `</tbody>`;
        tableEl.innerHTML = theadHtml + tbodyHtml;
    } catch (err) {
        console.warn("Matrix preview error:", err);
    }
}

// ==========================================
// 9. DEEP POLICY REPORT MODAL
// ==========================================
function getConcreteIndustryExample(ind, demand, prodSum, valueSum, empSum, topPartners) {
    const p1 = topPartners[0]?.name || '기초소재·부품';
    const p2 = topPartners[1]?.name || '전력·물류서비스';
    const indirectAmt = Math.max(0, prodSum - demand);
    const krwLabel = formatKrwText(demand).replace('= ', '');

    return `예를 들어 정부·기업·해외 바이어가 <strong>[${currentCategory}] ${ind.name}</strong> 부문에 <strong>${demand.toLocaleString()}십억원(${krwLabel})</strong> 규모의 신규 주문이나 예산을 투입했다고 가정해 봅시다. 해당 산업의 직접 매출(${demand.toLocaleString()}십억원)뿐만 아니라, 생산 과정에서 <strong>${p1}</strong>과 <strong>${p2}</strong> 등 연관 협력사에 <strong>+${indirectAmt.toLocaleString()}십억원</strong>의 연쇄 중간재 발주가 일어나 국가 전체적으로는 총 <strong>${prodSum.toLocaleString()}십억원(${ind.prod.toFixed(2)}배)</strong>의 생산과 <strong>${valueSum.toLocaleString()}십억원</strong>의 국내 부가가치, <strong>${empSum.toLocaleString()}명</strong>의 고용이 함께 창출됩니다.`;
}

function triggerGeminiDeepAnalysis() {
    const modal = document.getElementById('gemini-modal');
    const content = document.getElementById('gemini-modal-content');
    const { ind, demand, prodSum, valueSum, empSum, spillover } = lastCalcState;
    if (!ind) return;

    const cls = getIndustryClassification(ind);
    const topPartners = computeSpilloverDistribution(ind, demand, prodSum, valueSum, empSum, spillover)
        .filter(x => !x.isTarget)
        .sort((a, b) => b.metricVal - a.metricVal)
        .slice(0, 3);
    const exampleHtml = getConcreteIndustryExample(ind, demand, prodSum, valueSum, empSum, topPartners);
    const indirectShare = 100 - Math.round((demand / Math.max(1, prodSum)) * 100);

    modal.classList.remove('hidden');

    content.innerHTML = `
        <div class="p-3 bg-blue-50/80 border border-blue-200 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
                <div class="flex items-center gap-1.5">
                    <span class="font-extrabold text-brand-900 text-sm">[${currentCategory}] ${ind.name} (${ind.id})</span>
                    <span class="text-[10px] font-bold px-2 py-0.5 rounded border ${cls.badgeClass}">${cls.label}</span>
                </div>
                <div class="text-[11px] text-brand-800 mt-0.5">투입 <strong>${demand.toLocaleString()}십억원</strong> → 총 생산 <strong>${prodSum.toLocaleString()}십억원</strong> · 부가가치 <strong>${valueSum.toLocaleString()}십억원</strong> · 고용 <strong>${empSum.toLocaleString()}명</strong></div>
            </div>
            <div class="text-left sm:text-right shrink-0">
                <span class="text-[10px] font-bold text-slate-500 block">생산유발계수 (배)</span>
                <span class="text-base font-extrabold font-mono text-brand-700">${ind.prod.toFixed(2)}배</span>
            </div>
        </div>

        <div class="p-3 bg-amber-50/70 border border-amber-200 rounded-xl space-y-1">
            <div class="text-[11px] font-extrabold text-amber-900">💡 처음 보는 분도 10초 만에 이해하는 실생활 예시</div>
            <p class="text-slate-700 leading-relaxed">${exampleHtml}</p>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-3 gap-2">
            <div class="p-2.5 bg-slate-50 border border-slate-200 rounded-lg space-y-1">
                <div class="flex items-center justify-between">
                    <span class="text-[10px] font-bold text-slate-500">영향력계수 (지수)</span>
                    <span class="font-mono font-extrabold text-slate-900">${ind.back.toFixed(2)}</span>
                </div>
                <p class="text-[11px] text-slate-600 leading-snug">${ind.back >= 1 ? '전산업 평균(1.00) 이상으로 협력사·부품 주문을 강하게 끌어당기는 후방 견인차 역할입니다.' : '평균(1.00) 미만으로 외부 원자재 구매보다 자체 서비스·가공 비중이 높습니다.'}</p>
            </div>
            <div class="p-2.5 bg-slate-50 border border-slate-200 rounded-lg space-y-1">
                <div class="flex items-center justify-between">
                    <span class="text-[10px] font-bold text-slate-500">감응도계수 (지수)</span>
                    <span class="font-mono font-extrabold text-slate-900">${ind.forw.toFixed(2)}</span>
                </div>
                <p class="text-[11px] text-slate-600 leading-snug">${ind.forw >= 1 ? '전산업 평균(1.00) 이상으로 타 산업이 성장할 때 필수 중간재로 함께 쓰이는 공급 기반 산업입니다.' : '평균(1.00) 미만으로 다른 산업의 중간재보다는 최종 소비자에게 직접 판매되는 비중이 큽니다.'}</p>
            </div>
            <div class="p-2.5 bg-slate-50 border border-slate-200 rounded-lg space-y-1">
                <div class="flex items-center justify-between">
                    <span class="text-[10px] font-bold text-slate-500">부가가치유발계수 (배)</span>
                    <span class="font-mono font-extrabold text-emerald-700">${ind.val.toFixed(2)}배 (${Math.round(ind.val * 100)}%)</span>
                </div>
                <p class="text-[11px] text-slate-600 leading-snug">최종수요 100원당 약 ${Math.round(ind.val * 100)}원이 국내 근로자 임금과 기업 이윤으로 귀착됩니다.</p>
            </div>
        </div>

        <div class="p-3 bg-slate-900 text-white rounded-xl space-y-1.5">
            <div class="text-[11px] font-extrabold text-blue-300">📌 정책 활용 및 공급망 리스크 관리 포인트</div>
            <ul class="text-[11px] text-slate-200 space-y-1 list-disc pl-4">
                <li><strong>핵심 수혜 공급망 집중 관리:</strong> 전체 생산파급효과의 약 <strong>${indirectShare}%</strong>가 연관 산업에서 발생하며, 특히 <strong>${topPartners.map(p => p.name).join(', ')}</strong> 부문의 수급 안정성이 중요합니다.</li>
                <li><strong>정책 조합 제언:</strong> ${cls.gov}</li>
            </ul>
        </div>
    `;
}

function closeGeminiModal() {
    document.getElementById('gemini-modal').classList.add('hidden');
}

// ==========================================
// 10. INITIALIZATION ON LOAD
// ==========================================
window.addEventListener('DOMContentLoaded', () => {
    syncCategoryDropdownOptions();
    initIndustryDropdowns();
    initCharts();
    runSimulation();
    renderPortfolioView();
    renderExplorerView();
    initWorkerAndExcel();

    let resizeTimer = null;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => {
            if (lastCalcState.ind && currentUpstreamViewMode === 'treemap') {
                const { ind, demand, prodSum, valueSum, empSum, spillover } = lastCalcState;
                renderTreemap(ind, demand, prodSum, valueSum, empSum, spillover);
            }
        }, 120);
    });
});
