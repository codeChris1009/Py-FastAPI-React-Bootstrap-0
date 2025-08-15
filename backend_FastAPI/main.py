from fastapi import FastAPI, HTTPException, Depends
from typing import Annotated, List
from sqlalchemy.orm import Session
from pydantic import BaseModel
from database import SessionLocal, engine
import models
from fastapi.middleware.cors import CORSMiddleware

from datetime import date

app = FastAPI()

origins = [
    "http://localhost:5173",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class TransactionBase(BaseModel):
    amount: float
    category: str
    description: str
    is_income: bool
    date: str

class TransactionModel(TransactionBase):
    id: int

    class Config:
        orm_mode = True
        from_attributes = True


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


db_dependency = Annotated[Session, Depends(get_db)]
models.Base.metadata.create_all(bind=engine)


# Welcome Message
@app.get("/")
def welcome_message():
    today = date.today()
    week = today.strftime("%A")
    return {"welcomeMessage": f"{week}, Happy Book, Code, Apple With Padi Pom ~"}



# POST Create Transaction

@app.post("/transaction/", response_model=TransactionModel)
async def create_transaction(transaction: TransactionBase, db: db_dependency):
    try:
        db_transaction = models.Transaction(**transaction.model_dump())
        db.add(db_transaction)
        db.commit()
        db.refresh(db_transaction)
        return db_transaction
    except Exception as e:
        raise HTTPException(status_code=404, detail=f"Create failed: {str(e)}")

@app.post("/transactionList/", response_model=List[TransactionModel])
async def create_transaction_list(transactions: List[TransactionBase], db: db_dependency):
    try:
        db_transactions = [models.Transaction(**tx.model_dump()) for tx in transactions]
        db.add_all(db_transactions)
        db.commit()
        for obj in db_transactions:
            db.refresh(obj)
        return db_transactions
    except Exception as e:
        raise HTTPException(status_code=404, detail=f"Batch create failed: {str(e)}")

# ============================================================================================================

# GET Read Transaction

@app.get("/transactions/", response_model=List[TransactionModel])
async def read_transactions(db: db_dependency, skip: int = 0, limit: int = 100):
    transactions = db.query(models.Transaction).offset(skip).limit(limit).all()
    return transactions

# ============================================================================================================

# ============================================================================================================

# ============================================================================================================

# ============================================================================================================