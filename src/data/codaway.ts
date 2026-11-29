export type DriverKey =
  | "CODEX"
  | "CLAUDE_CODE"
  | "OPENCODE"
  | "DEEPSEEK_TUI"
  | "ANTIGRAVITY"
  | "CURSOR"
  | "GROK_BUILD"
  | "SHELL";

export interface DriverSpec {
  id: DriverKey;
  displayName: string;
  shortTitle: string;
  protocol: string;
  badgeColor: string;
  availability: "shipped" | "preview";
  statusLabel: string;
  thinkingLevels: string[];
  highlights: string[];
  sampleCommand: string;
}

export const DRIVERS: DriverSpec[] = [
  {
    id: "CODEX",
    displayName: "OpenAI Codex CLI",
    shortTitle: "Codex",
    protocol: "JSON-RPC App Server · /steer + /quota",
    badgeColor: "#29b5f5",
    availability: "shipped",
    statusLabel: "已上线 · 深度集成",
    thinkingLevels: ["minimal", "low", "medium", "high", "xhigh"],
    highlights: [
      "原生 app-server 双向流式、turn/steer 轮次中即时引导与 /quota 实时额度采集",
      "持久跟进队列（TASK_QUEUE_OP）+ 细粒度审批（exec_command / apply_patch）",
      "自动装配跨驱动 Shift MCP（13 个工程工具）与 /shift 上下文无缝接力",
    ],
    sampleCommand: "codex app-server --listen stdio:// --model gpt-5.3-codex",
  },
  {
    id: "CLAUDE_CODE",
    displayName: "Anthropic Claude Code",
    shortTitle: "Claude",
    protocol: "NDJSON Stream + ACP",
    badgeColor: "#d97757",
    availability: "shipped",
    statusLabel: "已上线 · 生产可用",
    thinkingLevels: ["default", "low", "medium", "high", "max"],
    highlights: [
      "支持 /goal 自主目标契约与 PermissionRequest / Face ID 危险操作拦截",
      "支持轮次中打断重steer 与 /shift 将架构上下文接力给 Codex 或 Antigravity",
      "Work Logs 自动归因 Claude Code 贡献的规约修改、Commit 与重构记录",
    ],
    sampleCommand: "claude -p --output-format stream-json --verbose",
  },
  {
    id: "OPENCODE",
    displayName: "OpenCode CLI",
    shortTitle: "OpenCode",
    protocol: "ACP / JSONL",
    badgeColor: "#10b981",
    availability: "shipped",
    statusLabel: "已上线 · 全量支持",
    thinkingLevels: ["low", "medium", "high", "xhigh"],
    highlights: [
      "多模型供应商统一接入，完整呈现思考链与工具调用结构化步骤",
      "兼容持久队列与轮次中引导策略，执行结果实时归因至 Project Work Logs",
      "工作区 Git 变更（分支 / Stash / Hunk / Commit）手机端一键审查与提交",
    ],
    sampleCommand: "opencode acp --workspace ~/codecho",
  },
  {
    id: "DEEPSEEK_TUI",
    displayName: "DeepSeek TUI (Codewhale)",
    shortTitle: "Codewhale",
    protocol: "Native ACP Adapter",
    badgeColor: "#6366f1",
    availability: "shipped",
    statusLabel: "已上线 · 国产模型优选",
    thinkingLevels: ["low", "medium", "high", "xhigh"],
    highlights: [
      "专为 DeepSeek Reasoner 深度推理模型适配的 ACP 与思考步骤追踪协议",
      "支持长推理流断线环形重连（4 MiB ring buffer）与完整原始轨迹按需拉取",
      "Worker 与 harness-shim 解耦保活，本机重启或切换网络不断会",
    ],
    sampleCommand: "codewhale acp --model deepseek-reasoner",
  },
  {
    id: "ANTIGRAVITY",
    displayName: "Google Antigravity (agy)",
    shortTitle: "Antigravity",
    protocol: "ACP Native + PTY /usage Probe",
    badgeColor: "#4285f4",
    availability: "shipped",
    statusLabel: "已上线 · 协议驱动 + 额度探针",
    thinkingLevels: ["flash", "pro", "high", "xhigh"],
    highlights: [
      "原生接入 agy 编码执行流，通过 PTY 自动探测 Gemini 系列实时模型配额",
      "共享 Daemon 13 工具 Shift MCP（sync-gui 一键为本地 GUI/IDE 同步绑定上下文）",
      "与 Codex / Cursor 在同一 Shift 项目内共用规约开关、ADR 决策与流水线",
    ],
    sampleCommand: "agy acp --model gemini-3-pro --shift-project shf_3ef3301f",
  },
  {
    id: "CURSOR",
    displayName: "Cursor Agent",
    shortTitle: "Cursor",
    protocol: "ACP Bridge + Keychain Connect RPC",
    badgeColor: "#a855f7",
    availability: "shipped",
    statusLabel: "已上线 · ACP + 额度探针",
    thinkingLevels: ["auto", "low", "medium", "high", "xhigh"],
    highlights: [
      "直接读取 macOS Keychain 授权并调用 Connect RPC 获取真实 Cursor 用量与续订周期",
      "支持持久排队跟进、@ 文件标签上下文注入与项目级规约自动注射",
      "可在 Codecho 移动端随时 /shift 从 Cursor 平滑移交至 Codex 或终端 Shell",
    ],
    sampleCommand: "cursor-agent acp --workspace ~/codecho",
  },
  {
    id: "GROK_BUILD",
    displayName: "Grok Build",
    shortTitle: "Grok Build",
    protocol: "ACP Native (`grok agent stdio`)",
    badgeColor: "#f8fafc",
    availability: "shipped",
    statusLabel: "已上线 · ACP 全双工",
    thinkingLevels: ["low", "medium", "high", "xhigh"],
    highlights: [
      "通过 `grok agent stdio` 原生 ACP 接入 Grok 4.7 / 4.7 Fast，实时切换 reasoning_effort",
      "支持 default / acceptEdits / auto / plan / bypassPermissions 权限模式与远程确认",
      "自动装配 `~/.grok/config.toml` Shift MCP 并支持 session/resume 与 4 MiB 断线续传",
    ],
    sampleCommand: "grok --permission-mode auto agent stdio",
  },
  {
    id: "SHELL",
    displayName: "Interactive Shell / zsh",
    shortTitle: "Shell",
    protocol: "PTY Stream + harness-shim",
    badgeColor: "#94a3b8",
    availability: "shipped",
    statusLabel: "已上线 · 自由终端",
    thinkingLevels: ["pty"],
    highlights: [
      "完整 PTY 伪终端交互与 4 MiB 断线重放，SSH 级手机端工程操作体验",
      "通过 .codaway/shift_info.yaml 自动加载项目环境变量与 AES-GCM 解密凭据",
      "可从任意 Project Detail 流水线（Pipeline）或 Shift 服务器一键唤起",
    ],
    sampleCommand: "/bin/zsh -i -l",
  },
];

export interface WorkerCommandCard {
  id: string;
  cmd: string;
  title: string;
  desc: string;
  outputLines: string[];
}

export const WORKER_COMMANDS: WorkerCommandCard[] = [
  {
    id: "doctor",
    cmd: "codaway doctor",
    title: "环境自检 · Shift MCP 热挂载与 8 驱动探测",
    desc: "一键验证 wss://pipe.codecho.com.cn 连通性、X25519/Ed25519 私钥权限、enabled_drivers 热配置、Daemon UDS 13 工具 MCP 挂载及多仓库拓扑。",
    outputLines: [
      "Codaway Worker v1.3.0 (Shift schemaVersion=13)",
      "[ok] relay=wss://pipe.codecho.com.cn/v1/ws (CPS-v1.3 E2EE)",
      "[ok] daemon shift-mcp uds=~/.codaway/shift-mcp.sock tools=13",
      "[ok] enabled_drivers: codex, claude_code, antigravity, cursor, grok_build, opencode, codewhale, shell",
      "[ok] shift project bound: codecho (shf_3ef3301f9984493a55fdb2a0, 7 repos, 14 decisions)",
    ],
  },
  {
    id: "start-pair",
    cmd: "codaway shift bind --workdir ~/codecho && codaway worker start --pair",
    title: "绑定 Shift 工程并生成 8 位短码配对 Codecho",
    desc: "为本地工程写入 .codaway/shift_info.yaml 身份锚点与嵌套子仓忽略规则，随后发起反向出站配对，手机端 Codecho 扫码或输入 XXXX-XXXX 即刻完成公钥验签。",
    outputLines: [
      "[shift] bound shf_3ef3301f -> ~/codecho (5 sub-repos excluded cleanly)",
      "[pair] code: X7K2-9M4P  (expires in 09:42)",
      "[pair] waiting for Codecho mobile confirmation...",
      "[e2ee] verified Ed25519 identity + X25519 session key (relay blind)",
      "[ok] synced 3 Shift projects & active sessions to Codecho",
    ],
  },
  {
    id: "shift-quota",
    cmd: "codaway shift decision list && codaway quota && codaway shift sync-gui",
    title: "Shift 工程中枢 CLI · 跨驱动配额与 GUI MCP 同步",
    desc: "所有编码工具通过同一 Shift CLI / 13 工具 UDS MCP 共享项目规约、ADR 决策、AES-GCM 凭据与流水线，支持一键把配置写入本地 Antigravity / Cursor / Claude / Codex。",
    outputLines: [
      "[shift] 14 accepted decisions · 7 active engineering rules · 3 pipelines",
      "[quota] Codex 5h=91% (14m) | Cursor 68% ($41/$60) | Gemini 3 Pro 95%",
      "[sync] wrote daemon UDS MCP bridge to Codex, Claude Code, Antigravity & Cursor",
    ],
  },
  {
    id: "service",
    cmd: "codaway service install && codaway service status",
    title: "launchd / systemd 常驻守护 + harness-shim 保活",
    desc: "将 Worker 与 Shift UDS MCP 注册为系统级常驻后台；即使 Worker 重启升级，运行中的 Agent 仍由独立的 harness-shim + 4 MiB 环形缓冲保护不断会。",
    outputLines: [
      "[service] launchd com.codaway.worker: running (pid 48210)",
      "[shim] 2 active harness-shim daemons attached (ring_buf=4MiB)",
      "[push] APNs offline wakeup + Live Activity state sync enabled",
    ],
  },
];

export interface StewardFeatureCard {
  tag: string;
  title: string;
  desc: string;
  highlights: string[];
}

export const STEWARD_SHOWCASE_FEATURES: StewardFeatureCard[] = [
  {
    tag: "Shift 范式转型 · 从对话插件到工程中枢",
    title: "以项目（Shift）为核心的七维度工程控制台",
    desc: "彻底告别“只能看着一个聊天框”的局限：仓库、开关式工程规约（.switch）、ADR 技术决策、SSH 服务器、AES-GCM 加密凭据、CI/CD 流水线与多 Agent 归因日志全部收敛在项目维度。",
    highlights: ["底栏相机质感 7 栏滑轮切换", "规约开关直连系统提示词注射", "自动扫描嵌套子仓并写 .git/info/exclude"],
  },
  {
    tag: "排队与轮次引导 · Queue + /steer",
    title: "运行中发送键秒变「引导 + 排队」双控",
    desc: "Agent 繁忙时无需干等或强杀：底部发送键自动演化为「⚡ 引导（当前轮次注入）」与「📥 排队（跟进队列）」，上方可折叠托盘集中管理待发送与未执行引导，已注入步骤实时呈现在运行监视器中。",
    highlights: ["可折叠待发送与未执行引导托盘", "队列条目一键「转为引导」/清空", "CPS-v1.3 TASK_QUEUE_OP 跨端持久化同步"],
  },
  {
    tag: "Daemon UDS MCP · /shift 跨驱动接力",
    title: "13 工具共享工程记忆 · 任意驱动无缝接力",
    desc: "Codex、Claude Code、Antigravity、Cursor 等多工具通过 Daemon 内置 UDS Unix Socket 共享同一份 Shift SQLite 真相源，同会话带上 /shift 图标即可热切驱动并延续全部决策上下文。",
    highlights: ["零外部大模型 Token 开销的工程图谱", "codaway shift sync-gui 一键注入本地 GUI", "Work Logs 按驱动签名归因每次变更"],
  },
  {
    tag: "Codecho iOS · 6 大主题与原生语义设计",
    title: "默认「原生 iOS」零特效设计 · 新增无印与初号机",
    desc: "App 正式更名为 Codecho：主导航精简为「会话 / 项目 / 设置」三栏加独立圆形「🔍 搜索」浮层，默认采用零贴图、零发光、纯 iOS 语义色板的「原生 iOS」皮肤，并内置无印 (MUJI)、EVA-01 等 6 套深浅自适应主题。",
    highlights: ["原生 iOS 默认无特效轻量视觉", "独立搜索蒙版跨会话/项目/设置秒查", "CodawayWidgets 灵动岛 Real-Time 监视"],
  },
];

export const ARCHITECTURE_PILLARS = [
  {
    tag: "零入站端口 · Reverse WebSocket",
    title: "Worker 主动出站连 Pipe，NAT 与防火墙零改造",
    detail: "无论是 Mac Studio、公司内网工作站还是远程 Linux，只要出站连接 wss://pipe.codecho.com.cn/v1/ws 即可上线，无需内网穿透、公网 IP 或 VPN。",
    spec: "Outbound TLS WebSocket · XXXX-XXXX 8-Char Pair · Nat-Free",
  },
  {
    tag: "零知识端到端加密 · X25519 + XChaCha20",
    title: "所有代码、Shift 决策与 AES-GCM 凭据只在端侧解密",
    detail: "使用 8 位配对码 XXXX-XXXX 与 Ed25519 签名完成信任建立，Pipe 仅转发外层密文信封。AES-GCM 项目凭据仅在 Worker 本地注入子进程环境（shift_run_with_env），永不明文出域。",
    spec: "X25519 ECDH · XChaCha20-Poly1305 · Ed25519 Identity · chunked_v1 R2",
  },
  {
    tag: "CPS-v1.3 · 项目控制面 + Queue/Steer 协议",
    title: "单信道承载工程治理、排队引导与 R2 分片密传",
    detail: "WireVersion=1 / SpecVersion=1.3.0 新增 SHIFT_* 项目同步、TASK_QUEUE_OP / SESSION_QUEUE_SYNC、AGENT_QUOTA_* 探针以及 chunked_v1 分块 R2 传输（blobs/<file_id>.bin）。",
    spec: "WireVersion 1 · SpecVersion 1.3.0 · SHIFT_* + TASK_QUEUE_OP + AGENT_QUOTA_REQ",
  },
  {
    tag: "进程解耦保活 · harness-shim + 4 MiB Ring",
    title: "Worker 重启不断会，手机断网恢复无缝补齐",
    detail: "7 大驱动均运行在独立守护 harness-shim 之下并维护 4 MiB 环形日志缓冲。结合 CodawayWidgets 灵动岛与 APNs 退避推送 Worker（自动清理 410 失效令牌），全天候在线响应。",
    spec: "harness-shim UDS · 4 MiB Ring Buffer · APNs 410 Auto-Revoke · -admin-listen :9090",
  },
];

export interface RoadmapSection {
  status: "shipped" | "in-progress" | "planned";
  badge: string;
  title: string;
  subtitle: string;
  items: {
    scope: string;
    name: string;
    detail: string;
  }[];
}

export const ROADMAP_SECTIONS: RoadmapSection[] = [
  {
    status: "shipped",
    badge: "已上线 · 核心架构转型",
    title: "Project-Centric Shift 工程中枢 · Codecho 独立品牌与交互重构",
    subtitle: "Codaway 正式从对话插件升级为以项目（Shift schemaVersion=13）为中心的工程级别控制平面",
    items: [
      {
        scope: "Shift + MCP",
        name: "7 维度项目详情（仓库/规约/决策/服务器/凭据/流水线/归因日志）",
        detail: "采用底栏相机质感 7 栏滑轮（ProjectDetailBottomRail）平滑切换，规约配备原生 iOS Toggle 开关，支持 .git/info/exclude 嵌套子仓自动隔离与 Daemon 13 工具 UDS MCP（sync-gui 一键同步至各大 GUI 工具）。",
      },
      {
        scope: "Codecho iOS",
        name: "持久化排队 & 运行中「引导 / 排队」双控按钮（/steer）",
        detail: "Agent 运行时发送键动态分裂为「⚡ 引导（当前轮次注入）」与「📥 排队（跟进队列）」；上方可折叠队列托盘支持一键转为引导，已注入的引导指令作为独立步骤呈现在 AgentMonitor 运行监视器中。",
      },
      {
        scope: "Codecho iOS",
        name: "三栏导航 + 🔍 全局蒙版搜索 · 6 大皮肤（「原生 iOS」默认 + 无印）",
        detail: "主控制台收敛为会话 / 项目 / 设置与独立搜索蒙版；正式启用「原生 iOS」零特效系统语义皮肤作为默认外观，并新增「无印 (MUJI)」与「初号机 (EVA-01)」，全套适配深色/浅色模式。",
      },
      {
        scope: "Worker + Pipe",
        name: "/shift 跨驱动热接力 · 多 Agent /quota 实时额度采集",
        detail: "同会话支持跨 7 驱动携带工程规约与决策上下文热移交；同步采集 Codex JSON-RPC、Cursor Keychain Connect RPC 与 Antigravity PTY 真实额度，在端内 UsageMeter 原生可视化。",
      },
    ],
  },
  {
    status: "shipped",
    badge: "已上线 · 基础设施与协议",
    title: "CPS-v1.3 加密中继 · harness-shim 保活 · Git 进阶流与运维台",
    subtitle: "稳定支撑日常远程编程的生产级三端底座",
    items: [
      {
        scope: "Worker + Shim",
        name: "Codex / Claude / Antigravity / Cursor / OpenCode / Codewhale / Shell",
        detail: "7 大驱动统一运行于独立 harness-shim 守护 + 4 MiB 环形缓冲之上，支持 /goal 目标契约、Face ID 危险命令审批、@ 文件标签注入与 ./.codecho/attachments 加密双向传档。",
      },
      {
        scope: "Pipe + Admin",
        name: "物理隔离 Admin Console（:9090）· APNs Worker · TOTP",
        detail: "公开中继（:8787）与嵌入式 React Admin SPA + /metrics（:9090）物理分端口隔离；支持 R2 chunked_v1 分块传输、离线公告通知与 APNs 410 自动吊销清理。",
      },
      {
        scope: "Pocket iOS",
        name: "分支 / Stash / Hunk 级 Git Inspector & 灵动岛 WidgetKit",
        detail: "手机端直接查看 Diff、创建/切换分支、管理 Stash 栈并逐 Hunk 暂存提交；CodawayWidgetsExtension 灵动岛与锁屏 Live Activity 组件已内置完成，实时显示当前步骤进度与状态。",
      },
    ],
  },
  {
    status: "in-progress",
    badge: "推进中 In Progress",
    title: "Shift Skill / Scheduled Todo · NSE 锁屏推送封装",
    subtitle: "进一步扩展项目级自动化与 Apple 生态打包能力",
    items: [
      {
        scope: "Shift + Worker",
        name: "项目级 Skill CRUD 与定时 Todo 任务流（docs/todo.md）",
        detail: "在 Shift 内纳入项目专属可复用 Skill 绑定（codaway shift skill）与自动化触发式周期工程 Todo（定时巡检 / 测试归因 / 自动汇总），并通过手机端实时追踪执行状态。",
      },
      {
        scope: "Codecho iOS",
        name: "APNs NSE 离线解密扩展 & 开发者证书打包上架",
        detail: "Pipe 后台退避推送、410 清理与 WidgetKit UI 均已完备，当前正在配合 Apple Developer 开发者账号 App Group 签名启用 Notification Service Extension 离线解包直达提醒。",
      },
    ],
  },
  {
    status: "planned",
    badge: "路线规划 Planned",
    title: "Pipe 多实例水平扩展 · P2P 局域网加速与多平台客户端",
    subtitle: "面向大规模集群并发与跨桌面/移动端团队协作的长期演进",
    items: [
      {
        scope: "Pipe Infra",
        name: "Redis Streams / NATS 横向集群总线 · R2 过期清道夫 & Geo-Edge",
        detail: "实现多 Pipe 节点间分布式信封路由、超出 7 天授权期的 R2 密文碎片定时 GC 回收、Passkeys 无密码登录及就近地域边缘接入。",
      },
      {
        scope: "CPS-v1.4 + Clients",
        name: "WebRTC 局域网直连加速 · Homebrew & TestFlight 公开分发",
        detail: "同 Wi-Fi 下建立低延迟端到端数据通道用于高频 PTY 日志流传输；提供 brew install codecho-worker、TestFlight 公测以及团队级 Shift 多人协同审批工作流。",
      },
    ],
  },
];
