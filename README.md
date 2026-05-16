# 智能导购助手

基于 RAG + 多模态的电商智能导购 Agent，支持图片识别找同款、语义检索商品、跨平台比价。

## 功能特性

- **多模态输入**：支持文字描述和图片上传，图片通过视觉模型识别商品信息
- **RAG 语义检索**：基于 Chroma 向量数据库，语义匹配商品库
- **意图理解**：自动识别找同款、比价、推荐、筛选等购物意图
- **跨平台比价**：聚合多平台价格数据，展示历史价格趋势
- **自然语言筛选**：通过对话过滤商品条件（价格、品牌、场景等）
- **流式对话**：实时输出推荐结果，支持 Markdown 渲染

## 技术栈

| 层 | 技术 |
|---|---|
| 前端 | React 19 + TypeScript + Next.js + Tailwind CSS |
| 后端 | FastAPI + LangChain |
| 向量库 | Chroma（本地持久化） |
| AI 模型 | 通义千问（qwen-plus / qwen-vl-plus） |
| 部署 | Docker Compose |

## 快速开始

### 环境要求

- Python 3.11+
- Node.js 18+
- 阿里云 DashScope API Key（[申请地址](https://dashscope.aliyun.com)）

### 1. 克隆项目

```bash
git clone https://github.com/Gmymymy/shopping-agent.git
cd shopping-agent
```

### 2. 配置环境变量

```bash
echo "DASHSCOPE_API_KEY=your_api_key" > .env
```

### 3. 启动后端

```bash
cd backend
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate
pip install -r requirements.txt
DASHSCOPE_API_KEY=your_api_key uvicorn main:app --port 8000 --reload
```

### 4. 启动前端

```bash
cd frontend
npm install
npm run dev
```

### 5. 访问

打开浏览器访问 [http://localhost:3000](http://localhost:3000)

### Docker 一键启动（需配置 .env）

```bash
docker compose up --build
```

## 项目结构

```
shopping-agent/
├── backend/
│   ├── main.py              # FastAPI 入口
│   ├── services/
│   │   ├── rag.py           # RAG 检索服务
│   │   ├── vision.py        # 图片识别服务
│   │   ├── intent.py        # 意图理解 + 流式回复
│   │   └── price.py         # 比价服务
│   ├── data/
│   │   └── products.json    # 商品 mock 数据（20条）
│   └── requirements.txt
├── frontend/
│   ├── app/
│   │   └── page.tsx         # 主页面
│   ├── components/
│   │   ├── MessageBubble.tsx
│   │   ├── ProductCard.tsx
│   │   ├── PriceChart.tsx
│   │   └── FilterTags.tsx
│   └── lib/
│       ├── api.ts
│       └── types.ts
└── docker-compose.yml
```

## 使用示例

- `推荐500以内的蓝牙耳机` → 意图识别为"推荐"，RAG 检索 + 筛选
- `帮我找这个包的同款`（上传图片）→ 图片识别 + 语义检索
- `京东和淘宝哪个便宜` → 意图识别为"比价"，展示多平台价格对比

## 注意

- 比价数据为 mock 数据，仅供演示
- 商品库内置 20 条数据，覆盖数码、服装、家居、美妆等品类
