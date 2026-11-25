# codaway-home

Codaway / Codecho 官网宣传、实机交互模拟器、用户注册/重置密码与演进路线图展示独立前端应用（Homepage of Codaway & Codecho）。

## 核心特性

- **项目为核心（Shift）架构叙事**：完整展示 Codaway 从单一对话代理插件演进为以项目（`Shift`, `schemaVersion = 13`）为中心的工程级别控制平面，覆盖 7 大原生/ACP Agent 驱动、Daemon UDS 13 工具 MCP（`sync-gui`）与多 Agent 归因工作日志。
- **Codecho（原 Pocket iOS）1:1 实机模拟器**：
  - **默认「原生 iOS」零特效皮肤**：完全遵从 Apple 系统语义色板，禁用额外纹理、发光投影与花哨字体，另内置「无印 (MUJI)」、「Space」、「Terminal」、「Cyberpunk」、「EVA-01」共 6 套深/浅自适应皮肤。
  - **项目详情 7 栏底部滑轮**：交互预览 `仓库 / 规约(.switch 开关) / 技术决策(ADR) / 服务器 / AES-GCM 加密凭据 / 流水线 / 归因日志`。
  - **Queue + `/steer` 运行双控**：体验运行中发送键切换为 `⚡ 引导 + 📥 排队` 双按钮、上方可折叠「待发送与未执行引导」托盘、灵动岛 Live Activity 与独立 `🔍` 搜索蒙版。
- **账户与中继联动**：支持 `/register` 邮箱 6 位验证码注册与重置密码，直接对接 Pipe `/v1/auth/*` 接口；静态产物彻底解耦，可由 Nginx 独立托管并反代 API。

## 部署规范

- **Nginx 反向代理模板**：详见 [`deploy/nginx/codaway-users.conf`](./deploy/nginx/codaway-users.conf)。
- **构建与检查**：

```bash
cd source_code/codaway-home
./scripts/check
```

`./scripts/check` 会依次执行 `npx tsc --noEmit`、SSR 单元测试（`node --test tests/app.test.mjs`）、生产打包（`node scripts/build.mjs`）、路由与 `<title>` 产物验证，以及 `git diff --check`。
