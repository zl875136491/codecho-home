import { useState } from "react";
import {
  Activity,
  ArrowRight,
  ChevronDown,
  ChevronRight,
  ChevronUp,
  ClipboardCopy,
  CornerDownLeft,
  Cpu,
  Eye,
  EyeOff,
  FileCode2,
  FolderGit2,
  FolderKanban,
  GitBranch,
  History,
  Image as ImageIcon,
  KeyRound,
  Lock,
  Monitor,
  Paperclip,
  Play,
  Plus,
  RefreshCw,
  Search,
  Server,
  ShieldCheck,
  Slash,
  Smartphone,
  Sparkles,
  Terminal,
  Trash2,
  X,
  Zap,
} from "lucide-react";
import type { DriverKey } from "../../data/codaway";
import { DRIVERS } from "../../data/codaway";
import type { PocketColorScheme, PocketThemeId, PocketThemePalette } from "../../theme/pocketTheme";
import { POCKET_THEMES } from "../../theme/pocketTheme";
import { DriverIcon } from "../DriverIcon";

export function CodechoLogoMark({ size = 20 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      aria-label="Codecho"
      className="shrink-0"
    >
      <rect x="2" y="2" width="60" height="60" rx="15" fill="#181b1f" stroke="rgba(124,246,183,0.22)" strokeWidth="1.5" />
      <path
        d="M20 17C16.8 17 15.5 18.6 15.5 21.8V26.5C15.5 29.1 13.7 31 11.2 31.8V32.2C13.7 33 15.5 34.9 15.5 37.5V42.2C15.5 45.4 16.8 47 20 47"
        stroke="#7CF6B7"
        strokeWidth="4.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M44 17C47.2 17 48.5 18.6 48.5 21.8V26.5C48.5 29.1 50.3 31 52.8 31.8V32.2C50.3 33 48.5 34.9 48.5 37.5V42.2C48.5 45.4 47.2 47 44 47"
        stroke="#7CF6B7"
        strokeWidth="4.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M24.5 25.5C22.2 29.4 22.2 34.6 24.5 38.5" stroke="#53c78e" strokeWidth="2.8" strokeLinecap="round" />
      <path d="M39.5 25.5C41.8 29.4 41.8 34.6 39.5 38.5" stroke="#53c78e" strokeWidth="2.8" strokeLinecap="round" />
      <circle cx="32" cy="32" r="4.4" fill="#7CF6B7" />
    </svg>
  );
}

export interface PocketQuickFile {
  id: string;
  name: string;
  path: string;
  size: string;
}

export interface PocketSessionItem {
  id: string;
  title: string;
  projectId: string;
  projectName: string;
  driver: DriverKey;
  shiftChain?: DriverKey[];
  status: "running" | "idle" | "approval";
  model: string;
  summary: string;
  timeAgo: string;
  unreadCount?: number;
  attachedFiles: number;
  attachmentLabel?: string;
}

export const POCKET_QUICK_FILES: PocketQuickFile[] = [
  { id: "f1", name: "ThemeCatalog.swift", path: "Sources/PocketCore/ThemeCatalog.swift", size: "38 KB" },
  { id: "f2", name: "QueuedInputsTrayView.swift", path: "App/Pocket/QueuedInputsTrayView.swift", size: "7.2 KB" },
  { id: "f3", name: "ProjectDetailView.swift", path: "App/Pocket/ProjectDetailView.swift", size: "61 KB" },
  { id: "f4", name: "message.go", path: "pkg/cps/message.go", size: "5.4 KB" },
  { id: "f5", name: "daemon_mcp.go", path: "internal/shiftmcp/daemon_mcp.go", size: "22 KB" },
];

export const POCKET_SESSIONS: PocketSessionItem[] = [
  {
    id: "sess-theme-queue",
    title: "Shift 中枢 · Queue / Steer",
    projectId: "proj-codecho",
    projectName: "codecho",
    driver: "CODEX",
    shiftChain: ["ANTIGRAVITY", "CODEX"],
    status: "running",
    model: "gpt-5.3-codex · xhigh",
    summary: "已接入原生 iOS 零特效色板、无印 MUJI 与运行中 ⚡引导 / 📥排队 双发送按钮。",
    timeAgo: "刚刚",
    unreadCount: 2,
    attachedFiles: 2,
    attachmentLabel: "ThemeCatalog.swift · QueueSteer",
  },
  {
    id: "sess-shift-mcp",
    title: "Daemon UDS 13 工具 Shift MCP 同步",
    projectId: "proj-codecho",
    projectName: "codecho",
    driver: "ANTIGRAVITY",
    shiftChain: ["CLAUDE_CODE", "ANTIGRAVITY"],
    status: "approval",
    model: "gemini-3-pro · high",
    summary: "待审批：sync-gui 自动写入 Codex / Cursor / Antigravity 本地 MCP 配置",
    timeAgo: "3 分钟前",
    attachedFiles: 1,
    attachmentLabel: "shift-mcp.sock",
  },
  {
    id: "sess-pipe-admin",
    title: "Pipe :9090 Admin Console & APNs 退避",
    projectId: "proj-pipe",
    projectName: "codecho-pipe",
    driver: "CLAUDE_CODE",
    shiftChain: ["CODEX", "CLAUDE_CODE"],
    status: "idle",
    model: "claude-sonnet-4-5 · high",
    summary: "已验证 Admin 运维鉴权、410 失效 Push Token 清理及 Prometheus 端口隔离。",
    timeAgo: "19 分钟前",
    attachedFiles: 1,
  },
  {
    id: "sess-quota-probe",
    title: "Cursor Keychain + Antigravity PTY 额度",
    projectId: "proj-worker",
    projectName: "codecho-worker",
    driver: "CURSOR",
    status: "idle",
    model: "cursor-agent · auto",
    summary: "完成 /quota 并发采集与 UsageMeter 原生组件 1% 进度映射。",
    timeAgo: "1 小时前",
    attachedFiles: 0,
  },
];

export const POCKET_WORKSTATIONS = [
  {
    id: "ws-mac",
    name: "CodeCube · Mac Studio",
    os: "macOS 15.4 arm64",
    host: "bogon.local",
    pipeUrl: "wss://pipe.codecho.com.cn/v1/ws",
    status: "online" as const,
    latency: "21 ms",
    activeSessions: 2,
    drivers: ["CODEX", "CLAUDE_CODE", "ANTIGRAVITY", "CURSOR", "GROK_BUILD", "SHELL"] as DriverKey[],
    dotMatrix: [
      [1, 2, 1, 3, 2, 1, 2, 3],
      [0, 1, 3, 2, 3, 2, 1, 2],
      [1, 0, 2, 1, 2, 3, 2, 1],
    ],
  },
  {
    id: "ws-linux",
    name: "linux-gpu-01",
    os: "Ubuntu 24.04 x86_64",
    host: "10.24.8.14",
    pipeUrl: "wss://pipe.codecho.com.cn/v1/ws",
    status: "online" as const,
    latency: "44 ms",
    activeSessions: 1,
    drivers: ["CODEX", "OPENCODE", "DEEPSEEK_TUI", "SHELL"] as DriverKey[],
    dotMatrix: [
      [0, 1, 1, 2, 1, 0, 2, 1],
      [1, 0, 2, 1, 2, 1, 1, 0],
      [0, 0, 1, 1, 0, 2, 1, 1],
    ],
  },
];

export const GIT_INSPECTOR_FILES = [
  { path: "Sources/PocketCore/ThemeCatalog.swift", status: "M", added: 184, removed: 24, summary: "新增 native_ios（默认）与 muji 六套皮肤" },
  { path: "App/Pocket/ProjectDetailView.swift", status: "M", added: 142, removed: 38, summary: "7 栏滑轮归因分栏 + 规约 UISwitch" },
  { path: "App/Pocket/QueuedInputsTrayView.swift", status: "A", added: 202, removed: 0, summary: "可折叠待发送与未执行引导托盘" },
  { path: "internal/shiftmcp/daemon_mcp.go", status: "M", added: 96, removed: 12, summary: "Daemon UDS 13 工具 MCP 与 sync-gui" },
];

export type ProjectDetailTabId = "repos" | "rules" | "decisions" | "servers" | "credentials" | "pipelines" | "logs";

export const PROJECT_DETAIL_TABS: { id: ProjectDetailTabId; title: string; badge?: string }[] = [
  { id: "repos", title: "仓库" },
  { id: "rules", title: "规约" },
  { id: "decisions", title: "技术决策" },
  { id: "servers", title: "服务器" },
  { id: "credentials", title: "加密凭据" },
  { id: "pipelines", title: "流水线" },
  { id: "logs", title: "归因日志" },
];

export interface ShiftProjectSim {
  id: string;
  shiftId: string;
  name: string;
  summary: string;
  primaryBranch: string;
  dirtyFiles: number;
  runningCount: number;
  techStack: string[];
  repos: { name: string; branch: string; dirty: number; isPrimary: boolean; excludeIsolated?: boolean }[];
  rules: { id: string; title: string; content: string; enabled: boolean }[];
  decisions: { id: string; date: string; title: string; decision: string; status: "accepted" | "superseded"; actor: string }[];
  servers: { id: string; name: string; user: string; host: string; port: number; env: string }[];
  credentials: { id: string; key: string; scope: string; masked: string; revealed: string }[];
  pipelines: { id: string; name: string; command: string; lastDuration: string; status: "passed" | "ready"; sampleOutput: string }[];
  workLogs: { id: string; time: string; driver: DriverKey; action: string; detail: string }[];
}

export const INITIAL_SHIFT_PROJECTS: ShiftProjectSim[] = [
  {
    id: "proj-codecho",
    shiftId: "shf_3ef3301f",
    name: "codecho",
    summary: "跨驱动 AI 工程控制中枢与 Codecho iOS 移动端（Project-Centric Shift 架构）",
    primaryBranch: "main",
    dirtyFiles: 4,
    runningCount: 2,
    techStack: ["Go", "SwiftUI", "TypeScript", "MongoDB"],
    repos: [
      { name: "codecho (root)", branch: "main", dirty: 2, isPrimary: true },
      { name: "source_code/codecho-worker", branch: "main", dirty: 0, isPrimary: false, excludeIsolated: true },
      { name: "source_code/codecho-pipe", branch: "main", dirty: 0, isPrimary: false, excludeIsolated: true },
      { name: "source_code/codecho-pocket", branch: "main", dirty: 1, isPrimary: false, excludeIsolated: true },
      { name: "source_code/codecho-home", branch: "main", dirty: 3, isPrimary: false, excludeIsolated: true },
    ],
    rules: [
      { id: "r1", title: "原生 iOS 默认无特效约束", content: "默认皮肤禁用纹理、投影发光与自定义花哨字体，严格遵守 Apple UI 语义。", enabled: true },
      { id: "r2", title: "保持文档与注释完整性", content: "修改代码时保留与本次改动无关的既有注释与 docstring，同步维护 README。", enabled: true },
      { id: "r3", title: "嵌套子仓库自动局部隔离", content: "绑定根工程时扫描子仓库并写入 .git/info/exclude，严禁破坏外部 Git 边界。", enabled: true },
      { id: "r4", title: "严禁绕过鉴权与沙盒边界", content: "所有凭据与操作走标准签名及 Face ID 审批流程。", enabled: false },
    ],
    decisions: [
      {
        id: "dec-1",
        date: "2026-11-23",
        title: "持久化跟进队列 + 运行中 /steer 双按钮交互",
        decision: "运行中取消静态切换条，发送键自动变为 ⚡ 引导 + 📥 排队；上方队列托盘支持折叠与一键转为引导。",
        status: "accepted",
        actor: "Codex + Antigravity",
      },
      {
        id: "dec-2",
        date: "2026-11-21",
        title: "核心范式转型：从对话插件改为以项目（Shift）为核心",
        decision: "SQLite v13 + Daemon UDS 13 工具 MCP 作为所有 Agent 唯一真实工程底座，实现 7 维度详情治理。",
        status: "accepted",
        actor: "Claude Code",
      },
      {
        id: "dec-3",
        date: "2026-11-12",
        title: "harness-shim 守护解耦与 4 MiB 环形缓冲",
        decision: "Agent 子进程由独立 shim 托管，Worker 重启不断会。",
        status: "accepted",
        actor: "Codex",
      },
      {
        id: "dec-4",
        date: "2026-11-08",
        title: "旧版四栏静态顶部工程视图（已被底栏 7 栏滑轮替代）",
        decision: "合并规约/流水线/归因日志至底部 Liquid Glass 7 栏滑轮。",
        status: "superseded",
        actor: "Antigravity",
      },
    ],
    servers: [
      { id: "s1", name: "CodeCube Studio", user: "zzzl", host: "192.168.31.18", port: 22, env: "dev-macOS" },
      { id: "s2", name: "Pipe Prod HK", user: "deploy", host: "pipe.codecho.com.cn", port: 2222, env: "prod-relay" },
    ],
    credentials: [
      { id: "c1", key: "ADMIN_TOKEN", scope: "Pipe :9090 Admin", masked: "adm_••••••••••••9c2E", revealed: "adm_live_891f0a7d9c2E" },
      { id: "c2", key: "R2_SECRET_ACCESS_KEY", scope: "Cloudflare R2", masked: "r2_••••••••••••7x1P", revealed: "r2_sec_48e1a9d0b7x1P" },
    ],
    pipelines: [
      {
        id: "p1",
        name: "PocketCore Swift 测试全集",
        command: "swift test --package-path source_code/codecho-pocket",
        lastDuration: "6.4s",
        status: "passed",
        sampleOutput: "Test Suite 'PocketCoreTests' passed (148 tests, 0 failures) — ThemeCatalog + QueueSteer verified.",
      },
      {
        id: "p2",
        name: "Worker & Pipe Go 回归测试",
        command: "go test ./... (worker & pipe)",
        lastDuration: "4.1s",
        status: "passed",
        sampleOutput: "ok github.com/zl875136491/codecho-pipe/internal/relay (CPS-v1.3 verified)",
      },
      {
        id: "p3",
        name: "官网构建与 DOM 自检",
        command: "cd source_code/codecho-home && ./scripts/check",
        lastDuration: "3.2s",
        status: "ready",
        sampleOutput: "tsc --noEmit · 6 tests passed · dist/index.html & dist/roadmap.html verified.",
      },
    ],
    workLogs: [
      { id: "l1", time: "今天 16:40", driver: "ANTIGRAVITY", action: "ThemeCatalog", detail: "新增 原生 iOS 默认零特效皮肤并完成 6 套主题 Deep/Light 适配" },
      { id: "l2", time: "昨天 21:18", driver: "CODEX", action: "Queue / Steer", detail: "实机实现可折叠待发送与未执行引导托盘、⚡引导/📥排队双发送按钮" },
      { id: "l3", time: "11-21 19:05", driver: "CLAUDE_CODE", action: "Shift v13", detail: "完成 Daemon UDS 13 工具 Shift MCP 与 7 栏 ProjectDetailView" },
    ],
  },
  {
    id: "proj-pipe",
    shiftId: "shf_89a1c02b",
    name: "codecho-pipe",
    summary: "CPS-v1.3 零知识盲中继 · Admin Console :9090 · APNs Worker",
    primaryBranch: "main",
    dirtyFiles: 0,
    runningCount: 0,
    techStack: ["Go", "MongoDB 7", "APNs", "R2"],
    repos: [{ name: "source_code/codecho-pipe", branch: "main", dirty: 0, isPrimary: true }],
    rules: [
      { id: "pr1", title: "Admin :9090 端口物理隔离", content: "禁止将 /metrics 与 /api/admin/* 挂载到公开 :8787 路由器。", enabled: true },
    ],
    decisions: [
      {
        id: "pd1",
        date: "2026-11-17",
        title: "APNs 410 自动失效令牌吊销",
        decision: "当 APNs 返回 410 Unregistered 时立即吊销失效 Device Token 并指数退避重试。",
        status: "accepted" as const,
        actor: "Codex",
      },
    ],
    servers: [{ id: "ps1", name: "Pipe Prod HK", user: "deploy", host: "pipe.codecho.com.cn", port: 2222, env: "prod" }],
    credentials: [{ id: "pc1", key: "APNS_KEY_ID", scope: "Push Worker", masked: "APNS•••••9K2", revealed: "APNS_AUTH_9K2" }],
    pipelines: [
      { id: "pp1", name: "Relay & Admin 集成测试", command: "go test ./internal/...", lastDuration: "3.9s", status: "passed", sampleOutput: "PASS all relay/admin/apns tests." },
    ],
    workLogs: [
      { id: "pl1", time: "昨天 18:10", driver: "CODEX", action: "README_EN", detail: "同步 CPS-v1.3 / :9090 Admin / R2 blobs 文档说明" },
    ],
  },
];

/* -------------------------------------------------------------------------- */
/* Console Tab: ProjectsListScreen                                            */
/* -------------------------------------------------------------------------- */
export function ProjectsTabScreen({
  palette,
  projects,
  onSelectProject,
  onStartProjectChat,
  onOpenWorkstations,
}: {
  palette: PocketThemePalette;
  projects: ShiftProjectSim[];
  onSelectProject: (id: string) => void;
  onStartProjectChat: (projectName: string) => void;
  onOpenWorkstations: () => void;
}) {
  return (
    <div className="space-y-2.5 p-3">
      {/* Top Status Strip linking to workstation */}
      <button
        type="button"
        onClick={onOpenWorkstations}
        className="flex w-full items-center justify-between rounded-[11px] px-3 py-2 text-left transition-opacity active:opacity-75"
        style={{ backgroundColor: palette.card, border: `1px solid ${palette.line}` }}
      >
        <div className="flex min-w-0 items-center gap-2">
          <span className="h-2 w-2 shrink-0 rounded-full" style={{ backgroundColor: palette.green }} />
          <span className="truncate text-[11.5px] font-medium" style={{ color: palette.strong }}>
            CodeCube · macOS
          </span>
          <span className="font-mono text-[10px]" style={{ color: palette.muted }}>
            Shift v13 · 13 MCP Tools
          </span>
        </div>
        <span className="flex shrink-0 items-center gap-0.5 text-[10.5px] font-medium" style={{ color: palette.accent }}>
          工作站 <ChevronRight size={12} />
        </span>
      </button>

      {projects.map((proj) => (
        <div
          key={proj.id}
          onClick={() => onSelectProject(proj.id)}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") onSelectProject(proj.id);
          }}
          className="cursor-pointer rounded-[14px] p-3 transition-transform active:scale-[0.99]"
          style={{ backgroundColor: palette.card, border: `1px solid ${palette.line}` }}
        >
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-1.5">
                {proj.runningCount > 0 ? (
                  <span
                    className="h-2 w-2 shrink-0 rounded-full animate-pulse"
                    style={{ backgroundColor: palette.green }}
                  />
                ) : (
                  <FolderKanban size={13} style={{ color: palette.accent }} />
                )}
                <span className="truncate text-[13.5px] font-semibold" style={{ color: palette.strong }}>
                  {proj.name}
                </span>
                <span
                  className="shrink-0 rounded px-1.5 py-0.5 font-mono text-[9.5px]"
                  style={{ backgroundColor: palette.well, color: palette.muted }}
                >
                  {proj.shiftId}
                </span>
              </div>
              <p className="mt-1 line-clamp-2 text-[11px] leading-snug" style={{ color: palette.bodyMuted }}>
                {proj.summary}
              </p>
            </div>
            <ChevronRight size={14} className="mt-0.5 shrink-0 opacity-60" style={{ color: palette.muted }} />
          </div>

          <div className="mt-2 flex flex-wrap items-center gap-1">
            <span
              className="inline-flex items-center gap-1 rounded px-1.5 py-0.5 font-mono text-[9.5px]"
              style={{ backgroundColor: palette.accentBg, color: palette.accent }}
            >
              <GitBranch size={9} /> {proj.primaryBranch}
              {proj.dirtyFiles > 0 ? ` · ${proj.dirtyFiles}M` : ""}
            </span>
            {proj.techStack.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="rounded px-1.5 py-0.5 text-[9.5px]"
                style={{ backgroundColor: palette.well, color: palette.ink }}
              >
                {tag}
              </span>
            ))}
          </div>

          <div
            className="mt-2 flex items-center justify-between pt-2 text-[10px]"
            style={{ borderTop: `1px solid ${palette.line}`, color: palette.muted }}
          >
            <span>
              {proj.repos.length} 仓库 · {proj.rules.length} 规约 · {proj.decisions.length} 决策 · {proj.pipelines.length} 流水线
            </span>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onStartProjectChat(proj.name);
              }}
              className="inline-flex items-center gap-0.5 font-semibold"
              style={{ color: palette.accent }}
            >
              会话 <ArrowRight size={10} />
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Project Detail View + Liquid Glass 7-Tab Bottom Wheel Rail                 */
/* -------------------------------------------------------------------------- */
export function ProjectDetailScreen({
  palette,
  project,
  activeTab,
  onSelectTab,
  onToggleRule,
  onOpenGit,
  onStartSession,
  onNotify,
}: {
  palette: PocketThemePalette;
  project: ShiftProjectSim;
  activeTab: ProjectDetailTabId;
  onSelectTab: (tab: ProjectDetailTabId) => void;
  onToggleRule: (ruleId: string) => void;
  onOpenGit: () => void;
  onStartSession: () => void;
  onNotify: (title: string, msg: string) => void;
}) {
  const [decisionFilter, setDecisionFilter] = useState<"all" | "accepted" | "superseded">("all");
  const [revealedCredIds, setRevealedCredIds] = useState<string[]>([]);
  const [runningPipelineId, setRunningPipelineId] = useState<string | null>(null);
  const [pipelineOutputMap, setPipelineOutputMap] = useState<Record<string, string>>({});

  const countFor = (tab: ProjectDetailTabId): number => {
    switch (tab) {
      case "repos":
        return project.repos.length;
      case "rules":
        return project.rules.length;
      case "decisions":
        return project.decisions.length;
      case "servers":
        return project.servers.length;
      case "credentials":
        return project.credentials.length;
      case "pipelines":
        return project.pipelines.length;
      case "logs":
        return project.workLogs.length;
    }
  };

  const tabIcon = (tab: ProjectDetailTabId) => {
    switch (tab) {
      case "repos":
        return <FolderGit2 size={11} />;
      case "rules":
        return <ShieldCheck size={11} />;
      case "decisions":
        return <Sparkles size={11} />;
      case "servers":
        return <Server size={11} />;
      case "credentials":
        return <KeyRound size={11} />;
      case "pipelines":
        return <Play size={11} />;
      case "logs":
        return <History size={11} />;
    }
  };

  const filteredDecisions = project.decisions.filter((d) =>
    decisionFilter === "all" ? true : d.status === decisionFilter,
  );

  const handleRunPipeline = (p: ShiftProjectSim["pipelines"][number]) => {
    setRunningPipelineId(p.id);
    setTimeout(() => {
      setRunningPipelineId((curr) => (curr === p.id ? null : curr));
      setPipelineOutputMap((prev) => ({ ...prev, [p.id]: p.sampleOutput }));
      onNotify("流水线执行完成", `${p.name} (${p.lastDuration})`);
    }, 650);
  };

  const activeIdx = PROJECT_DETAIL_TABS.findIndex((t) => t.id === activeTab);

  return (
    <div className="relative flex h-full flex-col">
      {/* Scrollable body */}
      <div className="phone-scroll min-h-0 flex-1 space-y-2.5 overflow-y-auto px-3 pt-2.5 pb-18">
        {/* Project Hero Summary Card */}
        <div
          className="rounded-[13px] p-3"
          style={{ backgroundColor: palette.card, border: `1px solid ${palette.line}` }}
        >
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <div className="flex items-center gap-1.5">
                <span className="text-[14px] font-bold" style={{ color: palette.strong }}>
                  {project.name}
                </span>
                <span
                  className="rounded px-1.5 py-0.5 font-mono text-[9.5px]"
                  style={{ backgroundColor: palette.accentBg, color: palette.accent }}
                >
                  {project.shiftId}
                </span>
              </div>
              <p className="mt-0.5 text-[11px] leading-snug" style={{ color: palette.bodyMuted }}>
                {project.summary}
              </p>
            </div>
            <div className="flex shrink-0 items-center gap-1">
              <button
                type="button"
                onClick={onOpenGit}
                className="flex h-7 items-center gap-1 rounded-[8px] px-2 text-[10.5px] font-medium"
                style={{ backgroundColor: palette.well, color: palette.ink }}
              >
                <GitBranch size={11} style={{ color: palette.accent }} />
                Git
              </button>
              <button
                type="button"
                onClick={onStartSession}
                className="flex h-7 items-center gap-1 rounded-[8px] px-2 text-[10.5px] font-semibold"
                style={{ backgroundColor: palette.accent, color: "#ffffff" }}
              >
                <Plus size={11} />
                会话
              </button>
            </div>
          </div>
        </div>

        {/* Active 1 of 7 Tab Section Content */}
        {activeTab === "repos" && (
          <div className="space-y-2">
            <div className="px-0.5 text-[11px] font-semibold" style={{ color: palette.muted }}>
              工作区仓库拓扑（.git/info/exclude 防重叠隔离）
            </div>
            {project.repos.map((r) => (
              <div
                key={r.name}
                className="flex items-center justify-between gap-2 rounded-[12px] px-3 py-2.5"
                style={{ backgroundColor: palette.card, border: `1px solid ${palette.line}` }}
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <FolderGit2 size={13} style={{ color: palette.accent }} />
                    <span className="truncate font-mono text-[11.5px] font-semibold" style={{ color: palette.strong }}>
                      {r.name}
                    </span>
                  </div>
                  <div className="mt-1 flex items-center gap-1.5 text-[10px]">
                    <span className="rounded px-1.5 py-0.5 font-mono" style={{ backgroundColor: palette.well, color: palette.ink }}>
                      {r.branch}
                    </span>
                    {r.isPrimary && (
                      <span className="rounded px-1.5 py-0.5 font-medium" style={{ backgroundColor: palette.accentBg, color: palette.accent }}>
                        主仓
                      </span>
                    )}
                    {r.excludeIsolated && (
                      <span className="rounded px-1.5 py-0.5 font-medium" style={{ backgroundColor: palette.greenBg, color: palette.green }}>
                        exclude 隔离
                      </span>
                    )}
                  </div>
                </div>
                <span
                  className="shrink-0 font-mono text-[10.5px]"
                  style={{ color: r.dirty > 0 ? palette.amber : palette.green }}
                >
                  {r.dirty > 0 ? `${r.dirty} modified` : "clean"}
                </span>
              </div>
            ))}
          </div>
        )}

        {activeTab === "rules" && (
          <div className="space-y-2">
            <div className="px-0.5 text-[11px] font-semibold" style={{ color: palette.muted }}>
              工程规约（开启后自动注入所有 Agent 系统提示词）
            </div>
            {project.rules.map((rule) => (
              <div
                key={rule.id}
                className="flex items-center justify-between gap-3 rounded-[12px] px-3 py-2.5"
                style={{ backgroundColor: palette.card, border: `1px solid ${palette.line}` }}
              >
                <div className="min-w-0 flex-1">
                  <div className="text-[12px] font-semibold" style={{ color: palette.strong }}>
                    {rule.title}
                  </div>
                  <p className="mt-0.5 text-[10.5px] leading-snug" style={{ color: palette.bodyMuted }}>
                    {rule.content}
                  </p>
                </div>
                {/* Authentic iOS UISwitch */}
                <button
                  type="button"
                  role="switch"
                  aria-checked={rule.enabled}
                  aria-label={rule.title}
                  onClick={() => onToggleRule(rule.id)}
                  className="relative h-[24px] w-[42px] shrink-0 rounded-full transition-colors duration-200"
                  style={{
                    backgroundColor: rule.enabled ? "#34C759" : palette.well,
                  }}
                >
                  <span
                    className={`block h-[20px] w-[20px] rounded-full bg-white shadow transition-transform duration-200 ${
                      rule.enabled ? "translate-x-[20px]" : "translate-x-[2px]"
                    }`}
                  />
                </button>
              </div>
            ))}
          </div>
        )}

        {activeTab === "decisions" && (
          <div className="space-y-2">
            <div className="flex items-center justify-between gap-2 px-0.5">
              <span className="text-[11px] font-semibold" style={{ color: palette.muted }}>
                架构技术决策 (ADR)
              </span>
              <div className="flex gap-1">
                {(["all", "accepted", "superseded"] as const).map((f) => (
                  <button
                    key={f}
                    type="button"
                    onClick={() => setDecisionFilter(f)}
                    className="rounded-full px-2 py-0.5 text-[10px] font-medium"
                    style={{
                      backgroundColor: decisionFilter === f ? palette.accent : palette.well,
                      color: decisionFilter === f ? "#ffffff" : palette.bodyMuted,
                    }}
                  >
                    {f === "all" ? "全部" : f === "accepted" ? "已采纳" : "已替代"}
                  </button>
                ))}
              </div>
            </div>
            {filteredDecisions.map((dec) => (
              <div
                key={dec.id}
                className="rounded-[12px] p-3"
                style={{ backgroundColor: palette.card, border: `1px solid ${palette.line}` }}
              >
                <div className="flex items-center justify-between gap-2 text-[10px]">
                  <span className="font-mono" style={{ color: palette.muted }}>
                    {dec.date} · {dec.actor}
                  </span>
                  <span
                    className="rounded-full px-1.5 py-0.5 font-semibold"
                    style={{
                      backgroundColor: dec.status === "accepted" ? palette.greenBg : palette.well,
                      color: dec.status === "accepted" ? palette.green : palette.muted,
                    }}
                  >
                    {dec.status === "accepted" ? "已采纳" : "已替代"}
                  </span>
                </div>
                <div className="mt-1 text-[12px] font-semibold" style={{ color: palette.strong }}>
                  {dec.title}
                </div>
                <div
                  className="mt-1.5 rounded-[8px] px-2.5 py-1.5 text-[10.5px] leading-snug"
                  style={{
                    backgroundColor: palette.well,
                    borderLeft: `2.5px solid ${palette.accent}`,
                    color: palette.ink,
                  }}
                >
                  <span className="font-semibold" style={{ color: palette.accent }}>
                    结论：
                  </span>
                  {dec.decision}
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === "servers" && (
          <div className="space-y-2">
            <div className="px-0.5 text-[11px] font-semibold" style={{ color: palette.muted }}>
              关联主机与构建节点
            </div>
            {project.servers.map((srv) => (
              <div
                key={srv.id}
                className="flex items-center justify-between gap-2 rounded-[12px] px-3 py-2.5"
                style={{ backgroundColor: palette.card, border: `1px solid ${palette.line}` }}
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <Server size={13} style={{ color: palette.accent }} />
                    <span className="text-[12.5px] font-semibold" style={{ color: palette.strong }}>
                      {srv.name}
                    </span>
                    <span className="rounded px-1.5 py-0.5 text-[9.5px]" style={{ backgroundColor: palette.well, color: palette.muted }}>
                      {srv.env}
                    </span>
                  </div>
                  <div className="mt-0.5 font-mono text-[10.5px]" style={{ color: palette.bodyMuted }}>
                    ssh {srv.user}@{srv.host} -p {srv.port}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => onNotify("已复制 SSH 命令", `ssh ${srv.user}@${srv.host} -p ${srv.port}`)}
                  className="flex h-7 w-7 items-center justify-center rounded-[8px]"
                  style={{ backgroundColor: palette.well, color: palette.accent }}
                  title="复制 SSH"
                >
                  <ClipboardCopy size={12} />
                </button>
              </div>
            ))}
          </div>
        )}

        {activeTab === "credentials" && (
          <div className="space-y-2">
            <div
              className="flex items-center gap-2 rounded-[10px] px-3 py-2 text-[10.5px]"
              style={{ backgroundColor: palette.greenBg, color: palette.green }}
            >
              <Lock size={12} />
              <span>AES-256-GCM 本地密钥落盘，仅在 shift_run_with_env 注入子进程</span>
            </div>
            {project.credentials.map((cred) => {
              const isRevealed = revealedCredIds.includes(cred.id);
              return (
                <div
                  key={cred.id}
                  className="flex items-center justify-between gap-2 rounded-[12px] px-3 py-2.5"
                  style={{ backgroundColor: palette.card, border: `1px solid ${palette.line}` }}
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5">
                      <KeyRound size={12} style={{ color: palette.accent }} />
                      <span className="font-mono text-[11.5px] font-semibold" style={{ color: palette.strong }}>
                        {cred.key}
                      </span>
                      <span className="text-[9.5px]" style={{ color: palette.muted }}>
                        · {cred.scope}
                      </span>
                    </div>
                    <div className="mt-0.5 font-mono text-[11px]" style={{ color: isRevealed ? palette.amber : palette.bodyMuted }}>
                      {isRevealed ? cred.revealed : cred.masked}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      setRevealedCredIds((prev) =>
                        prev.includes(cred.id) ? prev.filter((id) => id !== cred.id) : [...prev, cred.id],
                      )
                    }
                    className="flex h-7 w-7 items-center justify-center rounded-[8px]"
                    style={{ backgroundColor: palette.well, color: palette.bodyMuted }}
                    title={isRevealed ? "隐藏凭据" : "临时查看"}
                  >
                    {isRevealed ? <EyeOff size={13} /> : <Eye size={13} />}
                  </button>
                </div>
              );
            })}
          </div>
        )}

        {activeTab === "pipelines" && (
          <div className="space-y-2">
            <div className="px-0.5 text-[11px] font-semibold" style={{ color: palette.muted }}>
              项目流水线（手机端一键调度工作站运行）
            </div>
            {project.pipelines.map((pip) => {
              const isRunning = runningPipelineId === pip.id;
              const liveOut = pipelineOutputMap[pip.id];
              return (
                <div
                  key={pip.id}
                  className="rounded-[12px] p-3"
                  style={{ backgroundColor: palette.card, border: `1px solid ${palette.line}` }}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="min-w-0">
                      <div className="text-[12px] font-semibold" style={{ color: palette.strong }}>
                        {pip.name}
                      </div>
                      <div className="mt-0.5 truncate font-mono text-[10px]" style={{ color: palette.muted }}>
                        $ {pip.command}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleRunPipeline(pip)}
                      className="inline-flex shrink-0 items-center gap-1 rounded-[8px] px-2.5 py-1 text-[10.5px] font-semibold"
                      style={{
                        backgroundColor: isRunning ? palette.amberBg : palette.accentBg,
                        color: isRunning ? palette.amber : palette.accent,
                      }}
                    >
                      {isRunning ? <RefreshCw size={10} className="animate-spin" /> : <Play size={10} />}
                      {isRunning ? "运行中" : "运行"}
                    </button>
                  </div>
                  {(liveOut || pip.status === "passed") && (
                    <div
                      className="mt-2 rounded-[8px] px-2.5 py-1.5 font-mono text-[10px]"
                      style={{ backgroundColor: palette.well, color: palette.green }}
                    >
                      {liveOut ?? pip.sampleOutput}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {activeTab === "logs" && (
          <div className="space-y-2">
            <div className="px-0.5 text-[11px] font-semibold" style={{ color: palette.muted }}>
              多 Agent 协作归因工作日志 (Work Logs)
            </div>
            {project.workLogs.map((log) => (
              <div
                key={log.id}
                className="flex items-start gap-2.5 rounded-[12px] px-3 py-2.5"
                style={{ backgroundColor: palette.card, border: `1px solid ${palette.line}` }}
              >
                <div
                  className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full"
                  style={{ backgroundColor: palette.well }}
                >
                  <DriverIcon driver={log.driver} size={13} />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-1 text-[10px]">
                    <span className="font-semibold" style={{ color: palette.accent }}>
                      {DRIVERS.find((d) => d.id === log.driver)?.shortTitle} · {log.action}
                    </span>
                    <span style={{ color: palette.muted }}>{log.time}</span>
                  </div>
                  <p className="mt-0.5 text-[11px] leading-snug" style={{ color: palette.ink }}>
                    {log.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Liquid Glass Camera-Wheel 7-Tab Bottom Rail */}
      <div className="pointer-events-none absolute inset-x-3 bottom-2 z-20">
        <div
          className="pointer-events-auto relative flex h-[44px] items-center overflow-x-auto no-scrollbar rounded-full px-1.5 backdrop-blur-xl"
          style={{
            backgroundColor: palette.navBg,
            border: `1px solid ${palette.line}`,
          }}
        >
          <div className="mx-auto flex items-center gap-1">
            {PROJECT_DETAIL_TABS.map((tab, idx) => {
              const selected = tab.id === activeTab;
              const dist = Math.abs(idx - activeIdx);
              const opacity = selected ? 1 : dist === 1 ? 0.85 : 0.65;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => onSelectTab(tab.id)}
                  className="relative flex h-[36px] shrink-0 items-center gap-1 rounded-full px-2.5 text-[10.5px] transition-all"
                  style={{
                    backgroundColor: selected ? palette.accentBg : "transparent",
                    border: selected ? `1px solid ${palette.accent}55` : "1px solid transparent",
                    color: selected ? palette.accent : palette.ink,
                    fontWeight: selected ? 600 : 500,
                    opacity,
                  }}
                >
                  {tabIcon(tab.id)}
                  <span>{tab.title}</span>
                  <span className="font-mono text-[9.5px] opacity-80">{countFor(tab.id)}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Console Tab: SessionListScreen                                             */
/* -------------------------------------------------------------------------- */
export function SessionListScreen({
  palette,
  activeSessionId,
  onSelectSession,
  onNewSession,
}: {
  palette: PocketThemePalette;
  activeSessionId: string;
  onSelectSession: (id: string) => void;
  onNewSession: () => void;
}) {
  const [projectFilter, setProjectFilter] = useState<string>("all");
  const projectTabs = ["all", "codecho", "codecho-pipe", "codecho-worker"];

  const filtered = POCKET_SESSIONS.filter((s) =>
    projectFilter === "all" ? true : s.projectName === projectFilter,
  );

  return (
    <div className="flex h-full flex-col">
      {/* Horizontal Project Filter Bar matching SessionListView */}
      <div className="flex gap-1.5 overflow-x-auto no-scrollbar px-3 pt-2.5 pb-1">
        {projectTabs.map((p) => {
          const active = projectFilter === p;
          return (
            <button
              key={p}
              type="button"
              onClick={() => setProjectFilter(p)}
              className="shrink-0 rounded-full px-2.5 py-1 text-[10.5px] font-medium transition-colors"
              style={{
                backgroundColor: active ? palette.accent : palette.card,
                color: active ? "#ffffff" : palette.bodyMuted,
                border: `1px solid ${active ? palette.accent : palette.line}`,
              }}
            >
              {p === "all" ? "全部项目" : p}
            </button>
          );
        })}
      </div>

      <div className="phone-scroll min-h-0 flex-1 space-y-2 overflow-y-auto px-3 py-2">
        {filtered.map((sess) => {
          const active = sess.id === activeSessionId;
          const driverSpec = DRIVERS.find((d) => d.id === sess.driver);
          const statusLabel =
            sess.status === "approval" ? "待审批" : sess.status === "running" ? "运行中" : "空闲";
          const statusColor =
            sess.status === "approval"
              ? palette.red
              : sess.status === "running"
                ? palette.green
                : palette.accent;
          const statusBg =
            sess.status === "approval"
              ? palette.redBg
              : sess.status === "running"
                ? palette.greenBg
                : palette.accentBg;

          return (
            <button
              key={sess.id}
              type="button"
              onClick={() => onSelectSession(sess.id)}
              className="flex w-full items-start gap-2.5 rounded-[13px] p-3 text-left transition-all"
              style={{
                backgroundColor: palette.card,
                border: `1px solid ${active ? palette.accent : palette.line}`,
              }}
            >
              <div className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full" style={{ backgroundColor: palette.well }}>
                <DriverIcon driver={sess.driver} size={18} />
                {sess.status === "running" && (
                  <span
                    className="absolute -right-0.5 -bottom-0.5 h-3 w-3 rounded-full border-2"
                    style={{ backgroundColor: palette.green, borderColor: palette.card }}
                  />
                )}
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-1.5">
                  <span className="truncate text-[12.5px] font-semibold" style={{ color: palette.strong }}>
                    {sess.title}
                  </span>
                  <span className="shrink-0 text-[10px]" style={{ color: palette.muted }}>
                    {sess.timeAgo}
                  </span>
                </div>

                <div className="mt-0.5 flex flex-wrap items-center gap-1 text-[10px]" style={{ color: palette.muted }}>
                  <span className="rounded px-1.5 py-0.5 font-mono" style={{ backgroundColor: palette.well, color: palette.ink }}>
                    {sess.projectName}
                  </span>
                  {sess.shiftChain && sess.shiftChain.length > 1 ? (
                    <span className="inline-flex items-center gap-0.5" style={{ color: palette.accent }}>
                      <Zap size={9} />
                      {sess.shiftChain.map((d) => DRIVERS.find((x) => x.id === d)?.shortTitle).join(" → ")}
                    </span>
                  ) : (
                    <span>{driverSpec?.shortTitle}</span>
                  )}
                </div>

                <p className="mt-1 line-clamp-2 text-[11px] leading-snug" style={{ color: palette.bodyMuted }}>
                  {sess.summary}
                </p>

                <div className="mt-1.5 flex items-center justify-between gap-2">
                  <span
                    className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[9.5px] font-semibold"
                    style={{ backgroundColor: statusBg, color: statusColor }}
                  >
                    {sess.status === "running" && <span className="h-1.5 w-1.5 rounded-full animate-pulse" style={{ backgroundColor: statusColor }} />}
                    {statusLabel}
                  </span>
                  {sess.unreadCount ? (
                    <span
                      className="flex h-4 min-w-4 items-center justify-center rounded-full px-1 text-[9.5px] font-bold text-white"
                      style={{ backgroundColor: palette.accent }}
                    >
                      {sess.unreadCount}
                    </span>
                  ) : null}
                </div>
              </div>
            </button>
          );
        })}

        <button
          type="button"
          onClick={onNewSession}
          className="flex w-full items-center justify-center gap-1.5 rounded-[12px] py-2.5 text-[12px] font-semibold"
          style={{
            backgroundColor: palette.accent,
            color: "#ffffff",
          }}
        >
          <Plus size={14} /> 从项目发起新会话
        </button>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Console Tab: SettingsHierarchyScreen (Genuine Apple .insetGrouped)         */
/* -------------------------------------------------------------------------- */
export function SettingsHierarchyScreen({
  palette,
  themeId,
  scheme,
  onSelectTheme,
  onToggleScheme,
  onOpenWorkstations,
  onShowQuota,
}: {
  palette: PocketThemePalette;
  themeId: PocketThemeId;
  scheme: PocketColorScheme;
  onSelectTheme: (id: PocketThemeId) => void;
  onToggleScheme: () => void;
  onOpenWorkstations: () => void;
  onShowQuota: () => void;
}) {
  const [faceIdApproval, setFaceIdApproval] = useState(true);
  const currentSpec = POCKET_THEMES[themeId];

  const rows = [
    { id: "ws", label: "工作站与同步", value: "2 台在线", icon: <Monitor size={12} color="#fff" />, badge: "#14b8a6", onClick: onOpenWorkstations },
    { id: "quota", label: "模型额度 (/quota)", value: "Codex · Cursor · agy", icon: <Cpu size={12} color="#fff" />, badge: "#8b5cf6", onClick: onShowQuota },
    { id: "dl", label: "下载与附件存储", value: "Wi-Fi 自动解密", icon: <Paperclip size={12} color="#fff" />, badge: "#22c55e", onClick: () => {} },
  ];

  return (
    <div className="phone-scroll h-full space-y-3 overflow-y-auto px-3 py-2.5 pb-16">
      {/* Apple Account Grouped Profile Card */}
      <div
        className="flex items-center justify-between gap-2.5 rounded-[12px] p-3"
        style={{ backgroundColor: palette.card, border: `1px solid ${palette.line}` }}
      >
        <div className="flex items-center gap-2.5">
          <div
            className="flex h-10 w-10 items-center justify-center rounded-full text-[14px] font-bold text-white"
            style={{ backgroundColor: palette.accent }}
          >
            Z
          </div>
          <div>
            <div className="text-[13px] font-semibold" style={{ color: palette.strong }}>
              zhangle@codecho.dev
            </div>
            <div className="flex items-center gap-1.5 text-[10.5px]" style={{ color: palette.muted }}>
              <span>E2EE 盲中继已配对</span>
              <span className="rounded px-1 py-0.5 text-[9px] font-semibold" style={{ backgroundColor: palette.greenBg, color: palette.green }}>
                TOTP 已启用
              </span>
            </div>
          </div>
        </div>
        <ChevronRight size={14} style={{ color: palette.muted }} />
      </div>

      {/* Appearance Section: Theme & Light/Dark */}
      <div className="space-y-1.5">
        <div className="px-1 text-[10.5px] font-semibold uppercase tracking-wide" style={{ color: palette.muted }}>
          外观设置 · {currentSpec.name} ({scheme === "light" ? "浅色" : "深色"})
        </div>
        <div
          className="rounded-[12px] p-2.5"
          style={{ backgroundColor: palette.card, border: `1px solid ${palette.line}` }}
        >
          <div className="flex items-center justify-between pb-2 mb-2" style={{ borderBottom: `1px solid ${palette.line}` }}>
            <span className="text-[12px] font-medium" style={{ color: palette.strong }}>
              浅色 / 深色模式
            </span>
            <button
              type="button"
              onClick={onToggleScheme}
              className="rounded-full px-2.5 py-1 text-[10.5px] font-semibold"
              style={{ backgroundColor: palette.well, color: palette.accent }}
            >
              当前：{scheme === "light" ? "☀️ 浅色" : "🌙 深色"} · 点击切换
            </button>
          </div>
          <div className="grid grid-cols-3 gap-1.5">
            {(Object.keys(POCKET_THEMES) as PocketThemeId[]).map((id) => {
              const t = POCKET_THEMES[id];
              const active = id === themeId;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => onSelectTheme(id)}
                  className="rounded-[9px] px-2 py-1.5 text-center text-[10.5px] font-medium transition-all"
                  style={{
                    backgroundColor: active ? palette.accentBg : palette.well,
                    color: active ? palette.accent : palette.ink,
                    border: `1px solid ${active ? palette.accent : "transparent"}`,
                  }}
                >
                  {t.shortName}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Standard .insetGrouped navigation rows */}
      <div
        className="overflow-hidden rounded-[12px]"
        style={{ backgroundColor: palette.card, border: `1px solid ${palette.line}` }}
      >
        {rows.map((row, idx) => (
          <button
            key={row.id}
            type="button"
            onClick={row.onClick}
            className="flex w-full items-center justify-between px-3 py-2.5 text-left transition-colors"
            style={{
              borderBottom: idx < rows.length - 1 ? `1px solid ${palette.line}` : undefined,
            }}
          >
            <div className="flex items-center gap-2.5">
              <span
                className="flex h-6 w-6 items-center justify-center rounded-[6px]"
                style={{ backgroundColor: row.badge }}
              >
                {row.icon}
              </span>
              <span className="text-[12px] font-medium" style={{ color: palette.strong }}>
                {row.label}
              </span>
            </div>
            <div className="flex items-center gap-1 text-[11px]" style={{ color: palette.muted }}>
              <span>{row.value}</span>
              <ChevronRight size={13} />
            </div>
          </button>
        ))}
        {/* Face ID Approval Switch row */}
        <div
          className="flex items-center justify-between px-3 py-2.5"
          style={{ borderTop: `1px solid ${palette.line}` }}
        >
          <div className="flex items-center gap-2.5">
            <span className="flex h-6 w-6 items-center justify-center rounded-[6px] bg-orange-500">
              <ShieldCheck size={12} color="#fff" />
            </span>
            <span className="text-[12px] font-medium" style={{ color: palette.strong }}>
              高危命令 Face ID 二次审批
            </span>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={faceIdApproval}
            onClick={() => setFaceIdApproval((v) => !v)}
            className="relative h-[22px] w-[38px] shrink-0 rounded-full transition-colors duration-200"
            style={{ backgroundColor: faceIdApproval ? "#34C759" : palette.well }}
          >
            <span
              className={`block h-[18px] w-[18px] rounded-full bg-white shadow transition-transform duration-200 ${
                faceIdApproval ? "translate-x-[18px]" : "translate-x-[2px]"
              }`}
            />
          </button>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Console Search Overlay (Frosted glass modal over current tab)              */
/* -------------------------------------------------------------------------- */
export function ConsoleSearchOverlay({
  palette,
  projects,
  onSelectSession,
  onSelectProject,
  onDismiss,
}: {
  palette: PocketThemePalette;
  projects: ShiftProjectSim[];
  onSelectSession: (id: string) => void;
  onSelectProject: (id: string) => void;
  onDismiss: () => void;
}) {
  const [query, setQuery] = useState("");
  const q = query.trim().toLowerCase();

  const matchedProjects = projects.filter(
    (p) => !q || p.name.toLowerCase().includes(q) || p.summary.toLowerCase().includes(q),
  );
  const matchedSessions = POCKET_SESSIONS.filter(
    (s) => !q || s.title.toLowerCase().includes(q) || s.projectName.toLowerCase().includes(q),
  );

  return (
    <div
      className="absolute inset-0 z-40 flex flex-col p-3 backdrop-blur-2xl"
      style={{ backgroundColor: palette.navBg }}
    >
      <div className="flex items-center gap-2 pt-1">
        <div
          className="flex flex-1 items-center gap-2 rounded-full px-3 py-1.5"
          style={{ backgroundColor: palette.card, border: `1px solid ${palette.line}` }}
        >
          <Search size={13} style={{ color: palette.muted }} />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="搜索会话、Shift 项目或设置..."
            className="w-full bg-transparent text-[12px] outline-none"
            style={{ color: palette.strong }}
            autoFocus
          />
          {query && (
            <button type="button" onClick={() => setQuery("")} style={{ color: palette.muted }}>
              <X size={12} />
            </button>
          )}
        </div>
        <button
          type="button"
          onClick={onDismiss}
          className="px-1.5 text-[12px] font-medium"
          style={{ color: palette.accent }}
        >
          取消
        </button>
      </div>

      <div className="phone-scroll mt-3 min-h-0 flex-1 space-y-3 overflow-y-auto">
        {matchedProjects.length > 0 && (
          <div>
            <div className="mb-1 px-1 text-[10px] font-semibold uppercase" style={{ color: palette.muted }}>
              Shift 项目 ({matchedProjects.length})
            </div>
            <div className="space-y-1.5">
              {matchedProjects.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => onSelectProject(p.id)}
                  className="flex w-full items-center justify-between rounded-[11px] px-3 py-2 text-left"
                  style={{ backgroundColor: palette.card, border: `1px solid ${palette.line}` }}
                >
                  <div>
                    <div className="text-[12px] font-semibold" style={{ color: palette.strong }}>
                      {p.name}
                    </div>
                    <div className="text-[10px]" style={{ color: palette.muted }}>
                      {p.shiftId} · {p.repos.length} 仓库
                    </div>
                  </div>
                  <ChevronRight size={13} style={{ color: palette.muted }} />
                </button>
              ))}
            </div>
          </div>
        )}

        {matchedSessions.length > 0 && (
          <div>
            <div className="mb-1 px-1 text-[10px] font-semibold uppercase" style={{ color: palette.muted }}>
              会话 ({matchedSessions.length})
            </div>
            <div className="space-y-1.5">
              {matchedSessions.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => onSelectSession(s.id)}
                  className="flex w-full items-center justify-between rounded-[11px] px-3 py-2 text-left"
                  style={{ backgroundColor: palette.card, border: `1px solid ${palette.line}` }}
                >
                  <div className="min-w-0">
                    <div className="truncate text-[12px] font-medium" style={{ color: palette.strong }}>
                      {s.title}
                    </div>
                    <div className="text-[10px]" style={{ color: palette.muted }}>
                      {s.projectName} · {s.timeAgo}
                    </div>
                  </div>
                  <ChevronRight size={13} style={{ color: palette.muted }} />
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Queued Inputs & Unexecuted Steer Collapsible Tray                           */
/* -------------------------------------------------------------------------- */
export interface QueuedInputSimItem {
  id: string;
  text: string;
  mode: "steer" | "queue";
}

export function QueuedInputsTrayView({
  items,
  palette,
  onPromoteToSteer,
  onRemove,
  onClear,
}: {
  items: QueuedInputSimItem[];
  palette: PocketThemePalette;
  onPromoteToSteer: (id: string) => void;
  onRemove: (id: string) => void;
  onClear: () => void;
}) {
  const [collapsed, setCollapsed] = useState(false);

  if (items.length === 0) return null;

  const steeringCount = items.filter((i) => i.mode === "steer").length;
  const waitingCount = items.length - steeringCount;

  return (
    <div
      className="mb-1.5 rounded-[12px] px-2.5 py-2"
      style={{
        backgroundColor: palette.card,
        border: `1px solid ${palette.line}`,
      }}
    >
      <div className="flex items-center justify-between gap-1.5">
        <button
          type="button"
          onClick={() => setCollapsed((v) => !v)}
          className="flex min-w-0 flex-1 items-center gap-1.5 text-left"
        >
          <Zap
            size={12}
            style={{ color: steeringCount > 0 ? palette.amber : palette.accent }}
          />
          <span className="truncate text-[11px] font-semibold" style={{ color: palette.strong }}>
            待发送与未执行引导 ({items.length})
          </span>
          {steeringCount > 0 && (
            <span
              className="shrink-0 rounded-full px-1.5 py-0.5 text-[9px] font-semibold"
              style={{ backgroundColor: palette.amberBg, color: palette.amber }}
            >
              {steeringCount} 待注入
            </span>
          )}
          {waitingCount > 0 && (
            <span
              className="shrink-0 rounded-full px-1.5 py-0.5 text-[9px] font-semibold"
              style={{ backgroundColor: palette.accentBg, color: palette.accent }}
            >
              {waitingCount} 排队
            </span>
          )}
        </button>

        <div className="flex shrink-0 items-center gap-1">
          {!collapsed && (
            <button
              type="button"
              onClick={onClear}
              className="text-[10px] font-medium px-1"
              style={{ color: palette.bodyMuted }}
            >
              清空
            </button>
          )}
          <button
            type="button"
            onClick={() => setCollapsed((v) => !v)}
            aria-label={collapsed ? "展开待发送与未执行引导" : "收起待发送与未执行引导"}
            className="flex h-5 w-5 items-center justify-center rounded-full"
            style={{ backgroundColor: palette.well, color: palette.bodyMuted }}
          >
            {collapsed ? <ChevronUp size={11} /> : <ChevronDown size={11} />}
          </button>
        </div>
      </div>

      {!collapsed && (
        <div className="mt-1.5 space-y-1">
          {items.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between gap-2 rounded-[8px] px-2 py-1.5"
              style={{ backgroundColor: palette.well }}
            >
              <div className="min-w-0 flex-1 flex items-center gap-1.5">
                <span
                  className="shrink-0 rounded px-1 py-0.5 text-[9px] font-semibold"
                  style={{
                    backgroundColor: item.mode === "steer" ? palette.amberBg : palette.accentBg,
                    color: item.mode === "steer" ? palette.amber : palette.accent,
                  }}
                >
                  {item.mode === "steer" ? "⚡ 引导" : "排队"}
                </span>
                <span className="truncate text-[10.5px]" style={{ color: palette.ink }}>
                  {item.text}
                </span>
              </div>
              <div className="flex shrink-0 items-center gap-1">
                {item.mode === "queue" && (
                  <button
                    type="button"
                    onClick={() => onPromoteToSteer(item.id)}
                    className="rounded px-1.5 py-0.5 text-[9.5px] font-medium"
                    style={{ backgroundColor: palette.amberBg, color: palette.amber }}
                    title="转为即时引导"
                  >
                    转为引导
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => onRemove(item.id)}
                  className="flex h-4 w-4 items-center justify-center rounded"
                  style={{ color: palette.muted }}
                  title="移除"
                >
                  <Trash2 size={10} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Console Subview: WorkstationListScreen                                     */
/* -------------------------------------------------------------------------- */
export function WorkstationListScreen({
  palette,
  onPairClick,
  onEnterSessions,
}: {
  palette: PocketThemePalette;
  onPairClick: () => void;
  onEnterSessions: () => void;
}) {
  return (
    <div className="phone-scroll h-full space-y-2.5 overflow-y-auto p-3 pb-16">
      {POCKET_WORKSTATIONS.map((ws) => (
        <div
          key={ws.id}
          onClick={onEnterSessions}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") onEnterSessions();
          }}
          className="cursor-pointer rounded-[14px] p-3"
          style={{
            backgroundColor: palette.card,
            border: `1px solid ${palette.line}`,
          }}
        >
          <div className="flex items-start justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <div
                className="flex h-9 w-9 items-center justify-center rounded-[10px]"
                style={{ backgroundColor: palette.greenBg, color: palette.green }}
              >
                <Monitor size={17} />
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="text-[13px] font-semibold" style={{ color: palette.strong }}>
                    {ws.name}
                  </span>
                  <ShieldCheck size={12} style={{ color: palette.accent }} />
                </div>
                <div className="font-mono text-[10px]" style={{ color: palette.muted }}>
                  {ws.os} · {ws.latency}
                </div>
              </div>
            </div>
            <span
              className="rounded-full px-2 py-0.5 text-[9.5px] font-semibold"
              style={{ backgroundColor: palette.greenBg, color: palette.green }}
            >
              在线
            </span>
          </div>

          {/* 8-column Live Activity dot matrix */}
          <div className="mt-2.5 flex items-center justify-between gap-2 rounded-[9px] px-2.5 py-2" style={{ backgroundColor: palette.well }}>
            <div className="space-y-1">
              {ws.dotMatrix.map((row, ri) => (
                <div key={ri} className="flex gap-1">
                  {row.map((val, ci) => (
                    <span
                      key={ci}
                      className="h-1.5 w-1.5 rounded-[2px]"
                      style={{
                        backgroundColor:
                          val === 0 ? palette.line : val === 1 ? palette.accentBg : val === 2 ? palette.accent : palette.green,
                      }}
                    />
                  ))}
                </div>
              ))}
            </div>
            <div className="text-right font-mono text-[9.5px]" style={{ color: palette.bodyMuted }}>
              <div>{ws.activeSessions} 活跃会话</div>
              <div style={{ color: palette.muted }}>CPS-v1.3 E2EE</div>
            </div>
          </div>

          <div className="mt-2 flex flex-wrap items-center gap-1">
            {ws.drivers.map((dk) => (
              <span
                key={dk}
                className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[9.5px]"
                style={{ backgroundColor: palette.well, color: palette.ink }}
              >
                <DriverIcon driver={dk} size={10} />
                {DRIVERS.find((d) => d.id === dk)?.shortTitle ?? dk}
              </span>
            ))}
          </div>
        </div>
      ))}

      <button
        type="button"
        onClick={onPairClick}
        className="flex w-full items-center justify-center gap-1.5 rounded-[12px] py-2.5 text-[12px] font-semibold"
        style={{
          backgroundColor: palette.accent,
          color: "#ffffff",
        }}
      >
        <Smartphone size={14} /> 配对新工作站（XXXX-XXXX）
      </button>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Floating Slash-Command Sheet, Attachment Sheet, @ File Picker              */
/* -------------------------------------------------------------------------- */
export function FloatingCommandSheet({
  palette,
  driver,
  onSelectCommand,
  onClose,
}: {
  palette: PocketThemePalette;
  driver: DriverKey;
  onSelectCommand: (cmd: string) => void;
  onClose: () => void;
}) {
  const driverSpec = DRIVERS.find((d) => d.id === driver);
  const commands = [
    { cmd: "/steer", desc: "向当前正在运行的 Agent 轮次即时注入纠偏引导" },
    { cmd: "/shift", desc: "携带当前 Shift 工程与规约摘要热切换到另一驱动" },
    { cmd: "/quota", desc: "实时拉取 Codex / Cursor / Antigravity 剩余配额" },
    { cmd: "/goal", desc: "启用持续验证契约直到目标全部验收通过" },
    { cmd: "/git", desc: "检查工作区分支、Stash 与 Hunk 级 diff" },
    { cmd: "/model", desc: `切换 ${driverSpec?.shortTitle ?? "Agent"} 模型与推理档位` },
  ];

  return (
    <div
      className="mb-1.5 rounded-[14px] p-2.5 shadow-xl"
      style={{
        backgroundColor: palette.popover,
        border: `1px solid ${palette.line}`,
      }}
    >
      <div className="mb-1.5 flex items-center justify-between px-1">
        <div className="flex items-center gap-1.5 text-[11.5px] font-semibold" style={{ color: palette.strong }}>
          <Slash size={12} style={{ color: palette.accent }} />
          <span>快捷指令 ({driverSpec?.shortTitle})</span>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="flex h-5 w-5 items-center justify-center rounded-full"
          style={{ backgroundColor: palette.well, color: palette.muted }}
        >
          <X size={11} />
        </button>
      </div>
      <div className="max-h-[168px] space-y-1 overflow-y-auto phone-scroll">
        {commands.map((item) => (
          <button
            key={item.cmd}
            type="button"
            onClick={() => onSelectCommand(item.cmd)}
            className="flex w-full items-center justify-between gap-2 rounded-[9px] px-2.5 py-1.5 text-left transition-colors"
            style={{ backgroundColor: palette.soft }}
          >
            <div className="min-w-0">
              <div className="font-mono text-[11px] font-semibold" style={{ color: palette.accent }}>
                {item.cmd}
              </div>
              <div className="truncate text-[10px]" style={{ color: palette.muted }}>
                {item.desc}
              </div>
            </div>
            <ChevronRight size={12} style={{ color: palette.muted }} />
          </button>
        ))}
      </div>
    </div>
  );
}

export function FloatingAttachmentSheet({
  palette,
  onPickFile,
  onOpenGit,
  onClose,
}: {
  palette: PocketThemePalette;
  onPickFile: (name: string) => void;
  onOpenGit: () => void;
  onClose: () => void;
}) {
  const actions = [
    {
      icon: <ImageIcon size={14} />,
      title: "上传照片 / 截图 (R2 E2EE)",
      sub: "端侧 XChaCha20 分片加密上传至 ./.codecho/attachments",
      onClick: () => onPickFile("simulator-check.png"),
    },
    {
      icon: <FileCode2 size={14} />,
      title: "引用仓库源码文件 (@ Tag)",
      sub: "插入内联文件名胶囊，Worker 按需注入精准上下文",
      onClick: () => onPickFile("ThemeCatalog.swift"),
    },
    {
      icon: <GitBranch size={14} />,
      title: "打开 Git Hunk / Stash 审查",
      sub: "浏览分支变更、切换分支或逐 Hunk 暂存提交",
      onClick: onOpenGit,
    },
  ];

  return (
    <div
      className="mb-1.5 rounded-[14px] p-2.5 shadow-xl"
      style={{
        backgroundColor: palette.popover,
        border: `1px solid ${palette.line}`,
      }}
    >
      <div className="mb-1.5 flex items-center justify-between px-1">
        <div className="flex items-center gap-1.5 text-[11.5px] font-semibold" style={{ color: palette.strong }}>
          <Paperclip size={12} style={{ color: palette.accent }} />
          <span>加密附件与工作区操作</span>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="flex h-5 w-5 items-center justify-center rounded-full"
          style={{ backgroundColor: palette.well, color: palette.muted }}
        >
          <X size={11} />
        </button>
      </div>
      <div className="space-y-1">
        {actions.map((a) => (
          <button
            key={a.title}
            type="button"
            onClick={a.onClick}
            className="flex w-full items-center gap-2.5 rounded-[10px] px-2.5 py-2 text-left"
            style={{ backgroundColor: palette.soft }}
          >
            <div
              className="flex h-7 w-7 shrink-0 items-center justify-center rounded-[8px]"
              style={{ backgroundColor: palette.accentBg, color: palette.accent }}
            >
              {a.icon}
            </div>
            <div className="min-w-0 flex-1">
              <div className="text-[11.5px] font-semibold" style={{ color: palette.strong }}>
                {a.title}
              </div>
              <div className="truncate text-[10px]" style={{ color: palette.muted }}>
                {a.sub}
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

export function AtFilePickerOverlay({
  palette,
  query,
  onQueryChange,
  onSelectFile,
  onClose,
}: {
  palette: PocketThemePalette;
  query: string;
  onQueryChange: (val: string) => void;
  onSelectFile: (file: PocketQuickFile) => void;
  onClose: () => void;
}) {
  const filtered = POCKET_QUICK_FILES.filter(
    (f) =>
      f.name.toLowerCase().includes(query.toLowerCase()) ||
      f.path.toLowerCase().includes(query.toLowerCase()),
  );

  return (
    <div
      className="mb-1.5 rounded-[14px] p-2.5 shadow-xl"
      style={{
        backgroundColor: palette.popover,
        border: `1px solid ${palette.line}`,
      }}
    >
      <div className="mb-2 flex items-center justify-between px-1">
        <span className="text-[11px] font-semibold" style={{ color: palette.strong }}>
          @ 引用工作区文件为内联 Tag
        </span>
        <button
          type="button"
          onClick={onClose}
          className="flex h-5 w-5 items-center justify-center rounded-full"
          style={{ backgroundColor: palette.well, color: palette.muted }}
        >
          <X size={11} />
        </button>
      </div>
      <div
        className="mb-2 flex items-center gap-1.5 rounded-[9px] px-2.5 py-1.5"
        style={{ backgroundColor: palette.well }}
      >
        <Search size={12} style={{ color: palette.muted }} />
        <input
          type="text"
          value={query}
          onChange={(e) => onQueryChange(e.target.value)}
          placeholder="筛选工作区路径..."
          className="w-full bg-transparent text-[11px] outline-none"
          style={{ color: palette.ink }}
        />
      </div>
      <div className="max-h-[120px] space-y-1 overflow-y-auto phone-scroll">
        {filtered.map((file) => (
          <button
            key={file.id}
            type="button"
            onClick={() => onSelectFile(file)}
            className="flex w-full items-center justify-between gap-2 rounded-[8px] px-2.5 py-1.5 text-left"
            style={{ backgroundColor: palette.soft }}
          >
            <div className="min-w-0">
              <div className="truncate font-mono text-[11px] font-semibold" style={{ color: palette.strong }}>
                @{file.name}
              </div>
              <div className="truncate font-mono text-[9.5px]" style={{ color: palette.muted }}>
                {file.path}
              </div>
            </div>
            <CornerDownLeft size={11} className="shrink-0 opacity-60" style={{ color: palette.muted }} />
          </button>
        ))}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Terminal Command Card, Inline Mention Chip, Git Inspector, QuotaCard       */
/* -------------------------------------------------------------------------- */
export function TerminalCommandCard({
  cmd,
  palette,
}: {
  cmd: string;
  palette: PocketThemePalette;
}) {
  return (
    <div
      className="my-1.5 overflow-hidden rounded-[10px]"
      style={{ backgroundColor: palette.card, border: `1px solid ${palette.line}` }}
    >
      <div
        className="flex items-center justify-between px-2.5 py-1 text-[9.5px]"
        style={{ borderBottom: `1px solid ${palette.line}`, color: palette.muted }}
      >
        <span className="inline-flex items-center gap-1 font-mono font-medium">
          <Terminal size={10} /> zsh
        </span>
        <span className="rounded px-1.5 py-0.5 text-[9px] font-semibold" style={{ backgroundColor: palette.greenBg, color: palette.green }}>
          exit 0
        </span>
      </div>
      <div className="break-all px-2.5 py-1.5 font-mono text-[10px] leading-snug" style={{ color: palette.ink }}>
        <span style={{ color: palette.accent }}>$</span> {cmd}
      </div>
    </div>
  );
}

export function MentionChip({
  name,
  onRemove,
  palette,
}: {
  name: string;
  onRemove?: () => void;
  palette: PocketThemePalette;
}) {
  return (
    <span
      className="inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 font-mono text-[10px]"
      style={{
        backgroundColor: palette.accentBg,
        color: palette.accent,
        border: `1px solid ${palette.accent}33`,
      }}
    >
      <span>@{name}</span>
      {onRemove && (
        <button type="button" onClick={onRemove} className="opacity-75 hover:opacity-100" aria-label={`移除 ${name}`}>
          <X size={9} />
        </button>
      )}
    </span>
  );
}

export function GitInspectorView({ palette }: { palette: PocketThemePalette }) {
  return (
    <div className="phone-scroll h-full space-y-2.5 overflow-y-auto p-3 pb-16">
      <div
        className="rounded-[12px] p-3"
        style={{ backgroundColor: palette.card, border: `1px solid ${palette.line}` }}
      >
        <div className="flex items-center justify-between text-[12px]">
          <div className="flex items-center gap-1.5">
            <GitBranch size={13} style={{ color: palette.accent }} />
            <span className="font-semibold" style={{ color: palette.strong }}>
              main · +485 -74
            </span>
          </div>
          <span className="rounded px-1.5 py-0.5 text-[9.5px] font-semibold" style={{ backgroundColor: palette.greenBg, color: palette.green }}>
            Hunk 可暂存
          </span>
        </div>

        <div className="mt-2.5 space-y-1.5">
          {GIT_INSPECTOR_FILES.map((f) => (
            <div
              key={f.path}
              className="flex items-center justify-between gap-2 rounded-[9px] px-2.5 py-2"
              style={{ backgroundColor: palette.lane }}
            >
              <div className="min-w-0">
                <div className="flex items-center gap-1.5">
                  <span
                    className="rounded px-1 py-0.5 font-mono text-[9px] font-bold"
                    style={{ backgroundColor: palette.well, color: palette.accent }}
                  >
                    {f.status}
                  </span>
                  <span className="truncate font-mono text-[10.5px]" style={{ color: palette.strong }}>
                    {f.path}
                  </span>
                </div>
                <div className="truncate text-[9.5px]" style={{ color: palette.muted }}>
                  {f.summary}
                </div>
              </div>
              <span className="shrink-0 font-mono text-[10px]" style={{ color: palette.green }}>
                +{f.added} <span style={{ color: palette.red }}>-{f.removed}</span>
              </span>
            </div>
          ))}
        </div>
      </div>

      <div
        className="flex items-center justify-between rounded-[12px] px-3 py-2.5 text-[11px]"
        style={{ backgroundColor: palette.card, border: `1px solid ${palette.line}` }}
      >
        <div className="flex items-center gap-2">
          <Activity size={13} style={{ color: palette.accent }} />
          <span style={{ color: palette.ink }}>Stash 堆栈（2 项待还原） · Hunk Diff 预览</span>
        </div>
        <ChevronRight size={13} style={{ color: palette.muted }} />
      </div>
    </div>
  );
}

export function SimulatorQuotaCard({ palette, onDismiss }: { palette: PocketThemePalette; onDismiss?: () => void }) {
  const probes = [
    { label: "OpenAI Codex (app-server)", val: "91%", sub: "5h Window · Reset 14m", pct: 91, warn: false },
    { label: "Cursor Agent (Keychain RPC)", val: "68%", sub: "$41 / $60 · Pro Cycle", pct: 68, warn: false },
    { label: "Antigravity (agy PTY)", val: "95%", sub: "Gemini 3 Pro · Healthy", pct: 95, warn: false },
  ];

  return (
    <div
      className="my-2 rounded-[13px] p-3"
      style={{
        backgroundColor: palette.card,
        border: `1px solid ${palette.line}`,
      }}
    >
      <div className="mb-2 flex items-center justify-between">
        <div className="flex items-center gap-1.5 text-[11.5px] font-semibold" style={{ color: palette.strong }}>
          <Cpu size={13} style={{ color: palette.accent }} />
          <span>多驱动额度实时监控 (/quota)</span>
        </div>
        {onDismiss && (
          <button
            type="button"
            onClick={onDismiss}
            className="flex h-5 w-5 items-center justify-center rounded-full"
            style={{ backgroundColor: palette.well, color: palette.muted }}
          >
            <X size={11} />
          </button>
        )}
      </div>
      <div className="space-y-2">
        {probes.map((p) => {
          const barColor = p.warn ? palette.amber : palette.accent;
          return (
            <div key={p.label} className="space-y-1">
              <div className="flex items-center justify-between text-[10.5px]">
                <span className="font-medium" style={{ color: palette.ink }}>
                  {p.label}
                </span>
                <span className="font-mono font-semibold" style={{ color: palette.strong }}>
                  {p.val}
                </span>
              </div>
              <div className="h-1.5 w-full overflow-hidden rounded-full" style={{ backgroundColor: palette.well }}>
                <div className="h-full rounded-full transition-all" style={{ width: `${p.pct}%`, backgroundColor: barColor }} />
              </div>
              <div className="text-[9.5px]" style={{ color: palette.muted }}>
                {p.sub}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
