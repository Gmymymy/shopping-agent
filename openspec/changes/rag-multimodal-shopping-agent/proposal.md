## Why

电商用户在购物决策时面临信息过载问题：商品繁多、比价困难、无法通过图片快速找到同款商品。传统搜索框无法理解用户的真实意图，需要一个能理解多模态输入、主动推荐、智能比价的导购 Agent。

## What Changes

- 新增多模态输入能力：支持用户上传图片识别商品
- 新增意图理解模块：通过对话理解用户购物需求
- 新增 RAG 商品检索：基于向量数据库检索商品库
- 新增跨平台比价：聚合多平台价格数据
- 新增流式交互：实时流式输出推荐结果
- 新增自然语言筛选：支持通过对话过滤商品条件

## Capabilities

### New Capabilities

- `multimodal-input`: 支持文字和图片两种输入方式，图片通过视觉模型识别商品信息
- `intent-understanding`: 理解用户购物意图，区分"找同款"、"比价"、"推荐"等不同场景
- `rag-product-search`: 基于向量数据库的商品语义检索，支持相似度排序
- `price-comparison`: 跨平台价格聚合与历史价格趋势展示
- `streaming-chat`: 流式输出推荐结果，提升交互体验
- `natural-language-filter`: 通过自然语言描述过滤商品（如"红色、500元以内、适合送礼"）

### Modified Capabilities

（无已有能力需要修改，这是全新系统）

## Impact

- 前端：React/Next.js 聊天界面，支持图片上传和流式消息渲染
- 后端：FastAPI 服务，集成 LangChain/LlamaIndex 做 RAG
- 数据库：向量数据库（Chroma/Weaviate）存储商品 embedding
- 外部依赖：OpenAI/Claude API（多模态 + 文本），各电商平台比价 API
- 部署：Docker 容器化，支持本地和云端部署
