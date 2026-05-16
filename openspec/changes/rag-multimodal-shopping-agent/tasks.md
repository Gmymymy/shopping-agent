# Implementation Tasks

## Phase 1：项目初始化（Day 1）
- [ ] 创建 Next.js 前端项目
- [ ] 创建 FastAPI 后端项目
- [ ] 配置 Docker Compose（前端、后端、Chroma）
- [ ] 配置环境变量（API Keys）
- [ ] 准备100条商品 mock 数据（JSON格式）

## Phase 2：后端核心（Day 2-3）
- [ ] 实现商品数据导入 Chroma 向量库
- [ ] 实现 RAG 检索接口（`POST /api/search`）
- [ ] 实现多模态输入接口（`POST /api/upload-image`）
- [ ] 实现意图理解 LangChain Chain
- [ ] 实现比价 mock 数据接口（`GET /api/compare-price`）
- [ ] 实现 SSE 流式输出接口（`GET /api/chat/stream`）

## Phase 3：前端实现（Day 3-4）
- [ ] 实现聊天界面基础布局
- [ ] 实现图片上传组件（拖拽 + 点击）
- [ ] 实现流式消息渲染（SSE 接收 + Markdown 渲染）
- [ ] 实现商品卡片组件（图片、名称、价格、标签）
- [ ] 实现比价表格组件
- [ ] 实现价格趋势图（ECharts/Recharts）
- [ ] 实现过滤标签组件

## Phase 4：集成与调试（Day 5）
- [ ] 前后端联调
- [ ] 端到端测试3个核心场景
- [ ] 优化响应速度
- [ ] 准备演示数据

## 核心场景测试
1. 上传图片找同款 → RAG 检索 → 展示结果 + 比价
2. 文字描述需求 → 意图理解 → 过滤筛选 → 流式推荐
3. 指定商品比价 → 多平台价格对比 → 历史趋势图
