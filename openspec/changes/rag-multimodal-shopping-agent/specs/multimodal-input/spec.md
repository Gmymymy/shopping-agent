# multimodal-input

## Overview
支持用户通过文字描述或上传图片两种方式输入购物需求。

## Requirements
- 支持 JPG/PNG/WEBP 图片上传，最大 5MB
- 图片通过 vision API 提取商品名称、颜色、品牌、类别等关键信息
- 文字输入支持中英文
- 输入框支持拖拽上传图片
- 图片上传后显示预览缩略图

## Acceptance Criteria
- 上传一张商品图片，系统能识别出商品类别和主要特征
- 识别结果自动填充到对话上下文，用于后续检索
- 不支持的文件格式给出明确提示
