## Context

这是一个全新的电商导购 Agent 系统，面向字节跳动 AI 全栈挑战赛课题4。系统需要在有限时间内完成，技术栈选择以成熟开源框架为主，快速落地 demo 为优先目标。

## Goals / Non-Goals

**Goals:**
- 支持文字和图片两种输入识别商品
- 基于 RAG 实现商品语义检索
- 跨平台比价（至少支持2个平台）
- 流式输出推荐结果
- 自然语言过滤商品条件
- 完整的前后端交互 demo

**Non-Goals:**
- 真实接入各大电商平台 API（使用 mock 数据或爬虫模拟）
- 生产级高并发性能优化
- 用户账号体系和订单系统
- 移动端 APP

## Decisions

**决策1：RAG 框架选 LangChain**
- 选择 LangChain 而不是 LlamaIndex
- 原因：LangChain 的 Agent 和 Chain 抽象更适合多步骤导购对话流程，社区生态更大，示例更多
- 备选：LlamaIndex 更适合纯文档检索场景

**决策2：向量数据库选 Chroma**
- 选择 Chroma 而不是 Weaviate/Pinecone
- 原因：Chroma 本地部署无需额外服务，开发调试方便，比赛场景不需要云端向量库
- 备选：Pinecone 易用但需要付费，Weaviate 功能强但配置复杂

**决策3：多模态模型选 GPT-4o 或 Claude 3.5**
- 图片识别直接调用 vision API，不自建图像识别模型
- 原因：比赛时间有限，API 调用最快落地，效果有保障
- 备选：开源 LLaVA 模型，但部署成本高

**决策4：前端选 Next.js + TailwindCSS**
- 流式输出用 SSE（Server-Sent Events）而不是 WebSocket
- 原因：SSE 单向推送足够满足流式响应需求，实现比 WebSocket 简单
- 备选：WebSocket 更复杂但支持双向通信，导购场景不需要

**决策5：比价数据用 mock + 可扩展接口**
- 先用 mock 数据展示比价效果，预留真实数据接入接口
- 原因：各平台 API 申请周期长，mock 数据可快速演示核心功能

## Risks / Trade-offs

- [API 费用风险] 多模态模型调用成本较高 → 演示时控制图片大小和调用频率，本地缓存结果
- [RAG 效果风险] 商品库数据量少时检索效果差 → 预置100+条高质量商品数据，覆盖主要品类
- [流式输出兼容性] 部分浏览器 SSE 支持有限 → 降级为普通请求响应
- [比价数据时效性] mock 数据与真实价格不符 → 演示时明确说明是 demo 数据

## Migration Plan

1. 本地开发环境：Docker Compose 启动所有服务
2. 演示部署：单机部署，Nginx 反向代理
3. 无需数据迁移（全新系统）
4. 回滚：Git 版本回退即可

## Open Questions

- 商品库数据来源：手动整理还是爬取公开商品数据？
- 比价平台选哪2个：京东+淘宝，还是其他？
- 图片识别后是直接检索还是先提取关键词再检索？
