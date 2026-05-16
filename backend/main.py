from fastapi import FastAPI, UploadFile, File, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import StreamingResponse
from pydantic import BaseModel
import json
import asyncio
from typing import AsyncGenerator

from services.rag import RAGService
from services.vision import VisionService
from services.intent import IntentService
from services.price import PriceService

app = FastAPI(title="Shopping Agent API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

rag_service = RAGService()
vision_service = VisionService()
intent_service = IntentService()
price_service = PriceService()


class ChatRequest(BaseModel):
    message: str
    history: list[dict] = []
    filters: dict = {}


class SearchRequest(BaseModel):
    query: str
    filters: dict = {}
    top_k: int = 5


@app.on_event("startup")
async def startup():
    await rag_service.initialize()


@app.post("/api/upload-image")
async def upload_image(file: UploadFile = File(...)):
    if file.content_type not in ["image/jpeg", "image/png", "image/webp"]:
        raise HTTPException(400, "只支持 JPG/PNG/WEBP 格式")
    if file.size > 5 * 1024 * 1024:
        raise HTTPException(400, "图片大小不能超过 5MB")

    content = await file.read()
    result = await vision_service.recognize(content, file.content_type)
    return {"success": True, "recognition": result}


@app.post("/api/search")
async def search_products(req: SearchRequest):
    results = await rag_service.search(req.query, req.filters, req.top_k)
    return {"products": results}


@app.get("/api/compare-price/{product_name}")
async def compare_price(product_name: str):
    data = price_service.get_comparison(product_name)
    return data


@app.post("/api/chat")
async def chat(req: ChatRequest):
    intent = await intent_service.analyze(req.message, req.history)
    products = []

    if intent["type"] in ["找同款", "推荐", "筛选"]:
        products = await rag_service.search(
            intent.get("query", req.message),
            {**req.filters, **intent.get("filters", {})},
            top_k=5
        )

    text = ""
    async for chunk in intent_service.generate_response(
        req.message, req.history, intent, products
    ):
        text += chunk

    price_comparison = None
    if intent["type"] == "比价" and products:
        price_comparison = price_service.get_comparison(products[0]["name"])

    return {
        "text": text,
        "products": products if products else None,
        "price_comparison": price_comparison
    }


@app.get("/health")
async def health():
    return {"status": "ok"}
