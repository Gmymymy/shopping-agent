import os
import json
from openai import AsyncOpenAI
from typing import AsyncGenerator


class IntentService:
    def __init__(self):
        self.client = AsyncOpenAI(
            api_key=os.getenv("DASHSCOPE_API_KEY"),
            base_url="https://dashscope.aliyuncs.com/compatible-mode/v1"
        )

    async def analyze(self, message: str, history: list) -> dict:
        response = await self.client.chat.completions.create(
            model="qwen-turbo",
            messages=[
                {"role": "system", "content": (
                    "你是一个电商导购意图分析器。分析用户消息，返回JSON：\n"
                    '{"type": "找同款|比价|推荐|筛选|咨询", '
                    '"query": "优化后的搜索词", '
                    '"filters": {"max_price": null, "min_price": null, "brand": null, "category": null}, '
                    '"keywords": ["关键词"]}'
                )},
                *history[-4:],
                {"role": "user", "content": message}
            ],
            response_format={"type": "json_object"},
            max_tokens=200
        )
        return json.loads(response.choices[0].message.content)

    async def generate_response(
        self, message: str, history: list, intent: dict, products: list
    ) -> AsyncGenerator[str, None]:
        products_context = ""
        if products:
            products_context = "\n\n找到以下商品：\n" + "\n".join([
                f"- {p['name']}（{p['brand']}）¥{p['price']} {','.join(p.get('tags', []))}"
                for p in products[:5]
            ])

        stream = await self.client.chat.completions.create(
            model="qwen-plus",
            messages=[
                {"role": "system", "content": (
                    "你是一个专业的电商导购助手，熟悉各类商品，能给出客观中立的购买建议。"
                    "回答要简洁专业，使用 Markdown 格式，重点突出。"
                )},
                *history[-6:],
                {"role": "user", "content": f"{message}{products_context}"}
            ],
            stream=True,
            max_tokens=800
        )

        async for chunk in stream:
            delta = chunk.choices[0].delta
            if delta.content:
                yield delta.content
