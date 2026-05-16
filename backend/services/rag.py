import json
import os
from pathlib import Path
import chromadb
from chromadb.utils import embedding_functions


class RAGService:
    def __init__(self):
        self.client = None
        self.collection = None

    async def initialize(self):
        # 使用本地持久化模式，不需要单独的 Chroma 服务
        db_path = Path(__file__).parent.parent / "data" / "chroma_db"
        db_path.mkdir(parents=True, exist_ok=True)
        self.client = chromadb.PersistentClient(path=str(db_path))

        ef = embedding_functions.OpenAIEmbeddingFunction(
            api_key=os.getenv("DASHSCOPE_API_KEY"),
            api_base="https://dashscope.aliyuncs.com/compatible-mode/v1",
            model_name="text-embedding-v3"
        )

        self.collection = self.client.get_or_create_collection(
            name="products",
            embedding_function=ef
        )

        if self.collection.count() == 0:
            await self._load_products()

    async def _load_products(self):
        data_path = Path(__file__).parent.parent / "data" / "products.json"
        with open(data_path) as f:
            products = json.load(f)

        docs, ids, metadatas = [], [], []
        for p in products:
            text = f"{p['name']} {p['brand']} {p['description']} {' '.join(p['tags'])}"
            docs.append(text)
            ids.append(p["id"])
            metadatas.append({
                "name": p["name"],
                "brand": p["brand"],
                "category": p["category"],
                "price": p["price"],
                "tags": ",".join(p["tags"]),
                "image_url": p.get("image_url", "")
            })

        # 阿里云 embedding API 每批最多10条
        batch_size = 10
        for i in range(0, len(docs), batch_size):
            self.collection.add(
                documents=docs[i:i+batch_size],
                ids=ids[i:i+batch_size],
                metadatas=metadatas[i:i+batch_size]
            )
        print(f"Loaded {len(products)} products into Chroma")

    async def search(self, query: str, filters: dict = {}, top_k: int = 5) -> list:
        where = {}
        if filters.get("max_price"):
            where["price"] = {"$lte": filters["max_price"]}
        if filters.get("min_price"):
            where["price"] = {**where.get("price", {}), "$gte": filters["min_price"]}
        if filters.get("brand"):
            where["brand"] = filters["brand"]
        if filters.get("category"):
            where["category"] = filters["category"]

        kwargs = {"query_texts": [query], "n_results": top_k}
        if where:
            kwargs["where"] = where

        results = self.collection.query(**kwargs)

        products = []
        for i, meta in enumerate(results["metadatas"][0]):
            products.append({
                **meta,
                "score": 1 - results["distances"][0][i],
                "tags": meta["tags"].split(",")
            })

        return products
