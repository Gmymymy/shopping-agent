# streaming-chat

## Overview
流式输出 Agent 推荐结果，提升交互体验。

## Requirements
- 使用 SSE 实现服务端流式推送
- 前端实时渲染流式文本
- 支持 Markdown 格式渲染（加粗、列表、表格）
- 流式输出时显示加载动画
- 支持中断生成

## Acceptance Criteria
- 发送消息后 < 500ms 开始看到响应内容
- 文字逐字出现，不是整段突然出现
- Markdown 表格正确渲染
