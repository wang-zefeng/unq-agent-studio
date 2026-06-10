# 公司 Agent 中台原型

这是一个从 Google AI Studio 导出的公司集成类 Agent 应用原型，当前技术栈为 React + Vite + Express + Gemini。

当前版本适合继续做 MVP 和内部演示，不建议直接作为正式企业生产系统上线。

## 当前能力

- 全渠道运营看板
- Agent 工作流调度
- 中台经营诊断助手
- 表格导入、映射和 AI 审计
- 通用表格画像：自动识别金额、比例、日期、文本维度、业务类型，并生成多维可视化
- 供应链库存分析
- 财务 P&L 看板
- 客服和综合人事看板
- 服务端 Gemini API 代理，避免前端直接暴露 API Key
- 本地 JSON 状态持久化，用于原型阶段保存修改和日志

## 本地运行

先安装 Node.js LTS。安装后确认命令可用：

```bash
node --version
npm --version
```

安装依赖：

```bash
npm install
```

复制环境变量示例：

```bash
cp .env.example .env.local
```

编辑 `.env.local`，至少填写：

```bash
GEMINI_API_KEY="你的 Gemini API Key"
```

启动开发服务：

```bash
npm run dev
```

默认访问：

```text
http://localhost:3000
```

健康检查：

```text
http://localhost:3000/api/health
```

## 环境变量

| 变量 | 说明 |
| --- | --- |
| `GEMINI_API_KEY` | Gemini API Key，只放服务端环境变量，不要写进前端代码 |
| `GEMINI_MODEL` | 主模型名称，默认 `gemini-3.5-flash` |
| `GEMINI_FALLBACK_MODEL` | 备用模型名称，默认 `gemini-flash-latest` |
| `PORT` | 服务端端口，默认 `3000` |
| `APP_DATA_DIR` | 原型阶段本地状态目录，默认 `.data` |
| `ADMIN_API_TOKEN` | 可选管理口令；配置后，敏感写接口需要 `x-admin-token` 或 Bearer Token |
| `JSON_BODY_LIMIT` | JSON 请求体大小，表格分析需要高于 Express 默认值 |
| `MAX_WORKFLOW_LOGS` | 本地保留的工作流日志数量 |

如果配置了 `ADMIN_API_TOKEN`，前端临时调试可在浏览器控制台设置：

```js
localStorage.setItem("ADMIN_API_TOKEN", "你的管理口令")
```

正式版本应替换为登录、角色权限和服务端会话，不建议长期依赖本地存储口令。

## 当前架构判断

这份代码已经不是纯页面壳子，但仍处于原型阶段：

- `server.ts` 里仍有较多模拟业务数据。
- 数据持久化目前是本地 JSON 文件，不是正式数据库。
- 还没有完整登录、角色权限、审计日志和组织架构权限。
- 平台同步、供应链、财务、HR 数据还没有接真实业务系统。
- 代码文件较大，后续应拆分为 routes、services、data、ai、auth 等模块。

## 部署建议

现阶段不用买传统服务器。

推荐顺序：

1. 本地跑通并完成 1 个真实 MVP。
2. 部署到 Google Cloud Run 进行内部试用。
3. 使用托管 Postgres 替换 `.data/app-state.json`。
4. 接入登录和权限。
5. 再逐步接 ERP、CRM、库存、财务、飞书或企业微信。

只有在需要访问公司内网系统、私有数据库、强合规或专有云部署时，再考虑买服务器或云主机。

## 下一步优先级

建议先做一个能产生真实价值的 MVP：

1. 表格上传和经营诊断 Agent
2. 报告保存和历史任务列表
3. 用户登录和部门权限
4. Postgres 数据库
5. 真实运营、供应链或财务数据接入
