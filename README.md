# Lec_FastAPI_React

一個以 FastAPI 為後端、React (Vite) 為前端的現代全端專案範例</br>
結構清晰、易於擴展，適合學習與實戰

> _for **buddy Padi** ~_</br>
> 夥伴的交易明細

## 專案結構

```
Lec_FastAPI_React/
├── backend_FastAPI/           # FastAPI 後端服務
│   ├── main.py                # FastAPI 主程式
│   ├── models.py              # 資料庫 ORM 模型
│   ├── database.py            # 資料庫連線設定
│   ├── requirements.txt       # 後端依賴套件
│   └── ...                    # 其他後端檔案
│
├── frontend_React/            # React 前端專案
│   └── finance-app/           # Vite 建立的 React 專案
│       ├── src/               # React 原始碼
│       ├── public/            # 靜態資源（favicon、圖片等）
│       ├── package.json       # 前端依賴套件
│       └── ...
│
├── .gitignore                 # Git 忽略規則
└── README.md                  # 專案說明文件
```

---

## 如何啟動專案

### 1. 啟動後端 FastAPI

```bash
cd backend_FastAPI
python -m venv env           # (如未建立虛擬環境)
source env/bin/activate      # 啟動虛擬環境
pip install -r requirements.txt
uvicorn main:app --reload    # 啟動 FastAPI 伺服器
```

- 預設後端 API 服務於 `http://localhost:8000`

### 2. 啟動前端 React (Vite)

```bash
cd frontend_React/finance-app
npm install                  # 安裝前端依賴
npm run dev                  # 啟動前端開發伺服器
```

- 預設前端服務於 `http://localhost:5173`

---

## 專案運作說明

- 前端 React 以 Vite 建立，UI 現代、響應式</br>
  並導入 Bootstrap 與 Google Fonts，確保美觀與一致性
- 後端 FastAPI 提供 RESTful API，支援 CORS，與前端無縫串接
- 交易資料（Transaction）可新增、查詢，資料自動驗證與序列化
- 前後端分離，開發、部署、維護皆簡單。

---

## 使用者 UI/UX

- 首頁顯示歡迎訊息與本日資訊
- 交易表單簡潔直覺，支援金額、分類、描述、收入/支出、日期等欄位
- 交易列表即時更新，新增後自動顯示
- 採用 Google Fonts 與 Bootstrap</br>
  介面現代、易讀、適合桌機與行動裝置。
- 錯誤提示明確，操作流程順暢

---

---

## 資料庫 &nbsp;&nbsp;finance.db

### 相關套件

- `sqlalchemy`：ORM，負責資料表定義、資料操作
- `sqlite3`：Python 內建，作為 SQLite 資料庫驅動
- `pydantic`：資料驗證與序列化

如需更換資料庫（如 PostgreSQL、MySQL）</br>
請修改 `database.py` 的連線字串與安裝對應驅動

- 本專案預設使用 SQLite 資料庫，資料檔案為 `backend_FastAPI/finance.db`
- 由 SQLAlchemy 自動建立與管理，無需手動安裝額外資料庫伺服器
- 主要功能：
  - 儲存所有交易資料（Transaction），包含金額、分類、描述、收入/支出、日期等欄位
  - 支援資料的新增、查詢、批次新增。
  - 可直接用 SQLite 工具（如 DB Browser for SQLite）檢視與編輯
- 相關設定與模型請見 `backend_FastAPI/database.py` 及 `models.py`

### 測試資料 &nbsp;&nbsp; muckTransaction.json

`muckTransaction.json` 為前端測試用的交易資料範例 for Padi</br>
欄位 schema 與意義如下：</br>

| 欄位        | 型別    | 說明                                |
| ----------- | ------- | ----------------------------------- |
| amount      | number  | 金額                                |
| category    | string  | 分類（如餐飲、薪資等）              |
| description | string  | 交易描述                            |
| is_income   | boolean | 是否為收入（true=收入，false=支出） |
| date        | string  | 交易日期（YYYY-MM-DD）              |

每一筆資料代表一筆交易，方便前端測試批次上傳與顯示。

---

## Screenshots 畫面預覽

> ![screenshot](/frontend_React/finance-app/public/display2.png)

---

## NOTE

- 請將 `.env`、`__pycache__`、`node_modules`</br>
  等檔案夾加入 `.gitignore`，避免污染版本庫。
- 如需自訂資料庫或 API</br>
  可修改 `backend_FastAPI/database.py` 與 `models.py`。
- 前端如需自訂樣式</br>
  請編輯 `frontend_React/finance-app/src/App.css`。

---

---

歡迎 fork 與 star，或提出 issue 交流！
