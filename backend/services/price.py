import random
from datetime import datetime, timedelta


class PriceService:
    def get_comparison(self, product_name: str) -> dict:
        base_price = random.randint(200, 5000)

        platforms = [
            {
                "platform": "京东",
                "price": base_price,
                "coupon": random.choice([0, 50, 100, 200]),
                "shipping": "免运费",
                "delivery": "次日达",
                "url": f"https://jd.com/search?keyword={product_name}"
            },
            {
                "platform": "淘宝",
                "price": round(base_price * random.uniform(0.85, 1.05)),
                "coupon": random.choice([0, 30, 80, 150]),
                "shipping": "包邮",
                "delivery": "2-3天",
                "url": f"https://taobao.com/search?q={product_name}"
            },
            {
                "platform": "拼多多",
                "price": round(base_price * random.uniform(0.7, 0.95)),
                "coupon": random.choice([0, 20, 50]),
                "shipping": "包邮",
                "delivery": "3-5天",
                "url": f"https://pinduoduo.com/search?q={product_name}"
            }
        ]

        # 生成近30天历史价格
        history = []
        price = base_price
        for i in range(30, 0, -1):
            date = (datetime.now() - timedelta(days=i)).strftime("%m-%d")
            price = round(price * random.uniform(0.97, 1.03))
            history.append({"date": date, "price": price})

        min_price = min(p["price"] - p["coupon"] for p in platforms)

        return {
            "product_name": product_name,
            "platforms": sorted(platforms, key=lambda x: x["price"] - x["coupon"]),
            "history": history,
            "lowest_price": min_price,
            "note": "⚠️ 以上价格为演示数据，仅供参考"
        }
