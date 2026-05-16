import base64
import os
from openai import AsyncOpenAI


class VisionService:
    def __init__(self):
        self.client = AsyncOpenAI(
            api_key=os.getenv("DASHSCOPE_API_KEY"),
            base_url="https://dashscope.aliyuncs.com/compatible-mode/v1"
        )

    async def recognize(self, image_bytes: bytes, content_type: str) -> dict:
        b64 = base64.b64encode(image_bytes).decode()
        data_url = f"data:{content_type};base64,{b64}"

        response = await self.client.chat.completions.create(
            model="qwen-vl-plus",
            messages=[{
                "role": "user",
                "content": [
                    {"type": "image_url", "image_url": {"url": data_url}},
                    {"type": "text", "text": (
                        "请识别图片中的商品，返回JSON格式：\n"
                        "{"
                        '"name": "商品名称",'
                        '"brand": "品牌（不确定填空）",'
                        '"category": "类别",'
                        '"features": ["特征1", "特征2"],'
                        '"search_query": "用于搜索的关键词"'
                        "}"
                    )}
                ]
            }],
            max_tokens=300
        )

        import json
        return json.loads(response.choices[0].message.content)
