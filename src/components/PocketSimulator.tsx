import { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowUp,
  AtSign,
  BatteryCharging,
  ChevronDown,
  Cpu,
  FolderKanban,
  GitBranch,
  Inbox,
  MessageSquare,
  Moon,
  Plus,
  RefreshCw,
  ScanFace,
  Search,
  Settings,
  Slash,
  Smartphone,
  Sparkles,
  Sun,
  Wifi,
  Zap,
} from "lucide-react";
import {
  buildAffectCssVars,
  POCKET_THEMES,
  type PocketColorScheme,
  type PocketThemeId,
} from "../theme/pocketTheme";
import { useSiteTheme } from "../theme/siteTheme";
import { DRIVERS, type DriverKey } from "../data/codaway";
import { DriverIcon } from "./DriverIcon";
import { AgentMonitor, type AgentRunStep } from "./affectui/ui/agent-monitor-clean";
import { ApprovalCard, type ApprovalStatus } from "./affectui/ui/approval-card-clean";
import { DecisionCard, type Decision } from "./affectui/ui/decision-card-clean";
import { ModelPicker, type ModelEffort, type PickerModel } from "./affectui/ui/model-picker-clean";
import { ThinkingLoader } from "./affectui/ui/thinking-loader-clean";
import { Toaster, toast } from "./affectui/ui/toaster-clean";
import {
  AtFilePickerOverlay,
  CodechoLogoMark,
  ConsoleSearchOverlay,
  FloatingAttachmentSheet,
  FloatingCommandSheet,
  GitInspectorView,
  INITIAL_SHIFT_PROJECTS,
  MentionChip,
  POCKET_SESSIONS,
  ProjectDetailScreen,
  ProjectsTabScreen,
  QueuedInputsTrayView,
  SessionListScreen,
  SettingsHierarchyScreen,
  SimulatorQuotaCard,
  TerminalCommandCard,
  WorkstationListScreen,
  type ProjectDetailTabId,
  type QueuedInputSimItem,
  type ShiftProjectSim,
} from "./pocket/PocketSimulatorParts";

type SimulatorScreen =
  | "chat"
  | "sessions"
  | "projects"
  | "projectDetail"
  | "settings"
  | "workstations"
  | "git";

interface SimMessage {
  id: string;
  sender: "user" | "assistant" | "system";
  text: string;
  mentions?: string[];
  cmdCard?: string;
  steerBadge?: boolean;
}

const POCKET_TOASTER_ID = "pocket-sim-toaster";

const EFFORT_OPTIONS: { id: ModelEffort; label: string }[] = [
  { id: "minimal", label: "Min" },
  { id: "low", label: "Low" },
  { id: "medium", label: "Med" },
  { id: "high", label: "High" },
  { id: "xhigh", label: "Max" },
];

const INITIAL_QUEUE_ITEMS: QueuedInputSimItem[] = [
  { id: "q1", text: "校验原生 iOS 深色/浅色下 7 栏滑轮与开关对比度", mode: "steer" },
  { id: "q2", text: "运行 ./scripts/check 后同步 sync-gui 配置", mode: "queue" },
];

export function PocketSimulator() {
  const [themeId, setThemeId] = useState<PocketThemeId>("native_ios");
  const [scheme, setScheme] = useState<PocketColorScheme>("light");
  const [screen, setScreen] = useState<SimulatorScreen>("chat");
  const [activeConsoleTab, setActiveConsoleTab] = useState<"sessions" | "projects" | "settings">("sessions");
  const [searchOpen, setSearchOpen] = useState(false);

  const [projects, setProjects] = useState<ShiftProjectSim[]>(INITIAL_SHIFT_PROJECTS);
  const [selectedProjectId, setSelectedProjectId] = useState<string>("proj-codecho");
  const [projectDetailTab, setProjectDetailTab] = useState<ProjectDetailTabId>("repos");

  const [activeSessionId, setActiveSessionId] = useState<string>(POCKET_SESSIONS[0].id);
  const [currentDriver, setCurrentDriver] = useState<DriverKey>("CODEX");
  const [isRunning, setIsRunning] = useState<boolean>(true);
  const [thinkingDone, setThinkingDone] = useState<boolean>(false);

  const [queuedItems, setQueuedItems] = useState<QueuedInputSimItem[]>(INITIAL_QUEUE_ITEMS);
  const [messages, setMessages] = useState<SimMessage[]>([
    {
      id: "m0",
      sender: "system",
      text: "/shift · codecho (4 启用规约 · 4 ADR 决策已接力)",
    },
    {
      id: "m1",
      sender: "user",
      text: "默认启用「原生 iOS」零特效，运行中切为引导/排队双控",
      mentions: ["ThemeCatalog.swift"],
    },
  ]);

  const [runClockOrigin, setRunClockOrigin] = useState<number | undefined>(undefined);
  const [monitorSteps, setMonitorSteps] = useState<AgentRunStep[]>([
    {
      id: "st-1",
      label: "读取 ThemeCatalog & Shift v13 工程规约",
      kind: "read",
      state: "done",
      took: 1200,
      tool: "Read",
      detail: "已装载 4 条激活规约，零特效语义色板生效",
    },
    {
      id: "st-steer-1",
      label: "引导注入：禁用原生 iOS 默认皮肤投影与纹理",
      icon: <Zap size={12} className="text-amber-500" />,
      state: "done",
      took: 850,
      tool: "Steer 注入",
      detail: "已实时写入 sendButtonShadow = 0 与纯平面系统底色",
    },
    {
      id: "st-2",
      label: "更新运行中发送键为 ⚡引导 + 📥排队",
      kind: "edit",
      state: "running",
      tool: "SwiftEdit",
      detail: "App/Pocket/TelegramChatComposerViews.swift",
    },
  ]);

  // Populate live wall-clock timestamps on client mount only so SSR & client never diverge
  // and timers count naturally from ~18s instead of Unix epoch 0.
  useEffect(() => {
    const now = Date.now();
    setRunClockOrigin(now - 18000);
    setMonitorSteps((prev) =>
      prev.map((step) =>
        step.id === "st-2" && step.state === "running"
          ? { ...step, since: now - 3200 }
          : step,
      ),
    );
  }, []);

  const [approvalStatus, setApprovalStatus] = useState<ApprovalStatus>("pending");
  const [decisions, setDecisions] = useState<Decision[]>([
    {
      id: "d-shift",
      question: "皮肤变更验证通过后，下一步如何延续上下文？",
      task: "Shift · codecho",
      kind: "decision",
      options: [
        { id: "o1", title: "sync-gui 同步 Daemon 13 工具 MCP", summary: "一次写入 Antigravity / Cursor / Codex", recommended: true },
        { id: "o2", title: "/shift 移交 Antigravity 执行实机走查", summary: "携带全部 UI 规范接力" },
      ],
    },
  ]);

  const [showQuotaCard, setShowQuotaCard] = useState(false);
  const [showCmdSheet, setShowCmdSheet] = useState(false);
  const [showAttachSheet, setShowAttachSheet] = useState(false);
  const [showAtPicker, setShowAtPicker] = useState(false);
  const [showModelPicker, setShowModelPicker] = useState(false);
  const [atQuery, setAtQuery] = useState("");
  const [draftText, setDraftText] = useState("");
  const [draftMentions, setDraftMentions] = useState<string[]>([]);
  const [selectedModel, setSelectedModel] = useState<string>("gpt-5.3-codex");
  const [selectedEffort, setSelectedEffort] = useState<ModelEffort>("xhigh");
  const chatScrollRef = useRef<HTMLDivElement>(null);

  const { siteTheme } = useSiteTheme();
  const spec = POCKET_THEMES[themeId];
  const palette = spec[scheme];
  const affectCssVars = useMemo(() => buildAffectCssVars(themeId, scheme), [themeId, scheme]);

  const activeSession = POCKET_SESSIONS.find((s) => s.id === activeSessionId) ?? POCKET_SESSIONS[0];
  const activeDriverSpec = DRIVERS.find((d) => d.id === currentDriver) ?? DRIVERS[0];
  const selectedProject = projects.find((p) => p.id === selectedProjectId) ?? projects[0];

  const pickerModels: PickerModel[] = useMemo(
    () => [
      {
        id: "gpt-5.3-codex",
        name: "gpt-5.3-codex",
        description: "深度代码重构与 App-Server 引导",
        speed: 4,
        quality: 5,
        cost: 3,
      },
      {
        id: "gemini-3-pro",
        name: "gemini-3-pro",
        description: "长上下文跨仓库分析与视觉走查",
        speed: 5,
        quality: 5,
        cost: 2,
      },
      {
        id: "claude-sonnet-4-5",
        name: "claude-sonnet-4-5",
        description: "架构规约设计与稳健补丁生成",
        speed: 4,
        quality: 5,
        cost: 3,
      },
    ],
    [],
  );

  const fireToast = (kind: "success" | "info" | "error", title: string, detail?: string) => {
    toast[kind](title, { toaster: POCKET_TOASTER_ID, description: detail });
  };

  const scrollToBottom = () => {
    requestAnimationFrame(() => {
      if (chatScrollRef.current) {
        chatScrollRef.current.scrollTop = chatScrollRef.current.scrollHeight;
      }
    });
  };

  const handleThemeSwitch = (id: PocketThemeId) => {
    setThemeId(id);
    fireToast("info", `切换主题：${POCKET_THEMES[id].name}`, POCKET_THEMES[id].isFlat ? "原生零特效 Apple 语义配色已激活" : POCKET_THEMES[id].tagline);
  };

  const handleToggleRule = (ruleId: string) => {
    setProjects((prev) =>
      prev.map((proj) =>
        proj.id !== selectedProjectId
          ? proj
          : {
              ...proj,
              rules: proj.rules.map((r) => (r.id === ruleId ? { ...r, enabled: !r.enabled } : r)),
            },
      ),
    );
    fireToast("success", "工程规约开关已同步 Worker SQLite");
  };

  const handleHotShiftDriver = () => {
    const cycle: DriverKey[] = ["CODEX", "ANTIGRAVITY", "CLAUDE_CODE", "CURSOR", "GROK_BUILD"];
    const nextDriver = cycle[(cycle.indexOf(currentDriver) + 1) % cycle.length];
    const nextSpec = DRIVERS.find((d) => d.id === nextDriver);
    setCurrentDriver(nextDriver);
    setMessages((prev) => [
      ...prev,
      {
        id: `m-${Date.now()}`,
        sender: "system",
        text: `/shift 热接力 → ${nextSpec?.shortTitle ?? nextDriver} · 已延续工程规约与上下文`,
      },
    ]);
    fireToast("success", `热接力至 ${nextSpec?.shortTitle}`, "Shift 上下文与规约摘要已自动移交");
    scrollToBottom();
  };

  const handleSendAction = (explicitMode?: "steer" | "queue") => {
    const clean = draftText.trim();
    if (!clean && draftMentions.length === 0) {
      if (explicitMode === "steer") {
        const quickSteer = "保持原生 iOS 无阴影平面原则";
        setMonitorSteps((prev) => [
          ...prev,
          {
            id: `st-${Date.now()}`,
            label: `引导注入：${quickSteer}`,
            icon: <Zap size={12} className="text-amber-500" />,
            state: "done",
            took: 420,
            tool: "Steer 注入",
          },
        ]);
        fireToast("info", "⚡ 已向运行回合注入 Steer 引导", quickSteer);
        scrollToBottom();
      } else if (explicitMode === "queue") {
        setQueuedItems((prev) => [
          ...prev,
          { id: `q-${Date.now()}`, text: "执行 swift test 校验并推送更新", mode: "queue" },
        ]);
        fireToast("info", "📥 已加入持久化排队队列", "TASK_QUEUE_OP 已同步至 Worker");
      }
      return;
    }

    if (isRunning && explicitMode === "steer") {
      setMonitorSteps((prev) => [
        ...prev,
        {
          id: `st-${Date.now()}`,
          label: `引导注入：${clean}`,
          icon: <Zap size={12} className="text-amber-500" />,
          state: "done",
          took: 380,
          tool: "Steer 注入",
        },
      ]);
      setMessages((prev) => [
        ...prev,
        { id: `u-${Date.now()}`, sender: "user", text: clean, mentions: [...draftMentions], steerBadge: true },
      ]);
      setDraftText("");
      setDraftMentions([]);
      fireToast("success", "⚡ 已即时注入当前运行轮次", clean);
      scrollToBottom();
      return;
    }

    if (isRunning && explicitMode === "queue") {
      setQueuedItems((prev) => [...prev, { id: `q-${Date.now()}`, text: clean, mode: "queue" }]);
      setDraftText("");
      setDraftMentions([]);
      fireToast("info", "📥 已追加至待发送排队托盘", clean);
      return;
    }

    // Idle mode: standard send
    setMessages((prev) => [
      ...prev,
      { id: `u-${Date.now()}`, sender: "user", text: clean || "@ 文件引用已发送", mentions: [...draftMentions] },
    ]);
    setDraftText("");
    setDraftMentions([]);
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          sender: "assistant",
          text: `${activeDriverSpec.shortTitle} 已收到并完成工作区变更归因（Work Log 已记录）。`,
          cmdCard: "codaway shift check --workdir ~/codecho",
        },
      ]);
      scrollToBottom();
    }, 320);
    scrollToBottom();
  };

  const navigateConsoleTab = (tab: "sessions" | "projects" | "settings") => {
    setActiveConsoleTab(tab);
    setScreen(tab);
    setSearchOpen(false);
  };

  const isConsoleScreen =
    screen === "sessions" || screen === "projects" || screen === "settings" || screen === "workstations";

  const quickScenes: { id: SimulatorScreen; label: string }[] = [
    { id: "chat", label: "对话 · 引导" },
    { id: "projectDetail", label: "详情 7栏" },
    { id: "projects", label: "项目" },
    { id: "sessions", label: "会话" },
    { id: "settings", label: "设置" },
    { id: "workstations", label: "工作站" },
  ];

  const closeAllSheets = () => {
    setShowCmdSheet(false);
    setShowAttachSheet(false);
    setShowAtPicker(false);
    setShowModelPicker(false);
  };

  return (
    <div className="flex flex-col items-center">
      {/* External Interactive Walkthrough Controls */}
      <div className="mb-2 w-full max-w-[404px] space-y-1.5">
        {/* Scene Selector Bar */}
        <div
          className="flex flex-wrap items-center justify-center gap-0.5 rounded-2xl p-1"
          style={{
            backgroundColor: siteTheme === "light" ? "rgba(15, 23, 42, 0.045)" : "rgba(255, 255, 255, 0.045)",
            border: "1px solid var(--border)",
          }}
        >
          {quickScenes.map((sc) => {
            const active = screen === sc.id;
            return (
              <button
                key={sc.id}
                type="button"
                onClick={() => {
                  if (sc.id === "sessions" || sc.id === "projects" || sc.id === "settings") {
                    navigateConsoleTab(sc.id);
                  } else {
                    setScreen(sc.id);
                    setSearchOpen(false);
                  }
                }}
                className="rounded-xl px-2 py-0.5 text-[10.5px] font-medium transition-all"
                style={{
                  backgroundColor: active ? "var(--accent-soft)" : "transparent",
                  color: active ? "var(--accent)" : "var(--text-muted)",
                  border: active ? "1px solid rgba(41,181,245,0.28)" : "1px solid transparent",
                }}
              >
                {sc.label}
              </button>
            );
          })}
        </div>

        {/* Theme & Light/Dark Appearance Switcher — fits inside 358px mobile & 404px desktop */}
        <div
          className="overflow-x-auto no-scrollbar rounded-2xl px-1.5 py-1"
          style={{
            backgroundColor: siteTheme === "light" ? "rgba(15, 23, 42, 0.035)" : "rgba(255, 255, 255, 0.035)",
            border: "1px solid var(--border)",
          }}
        >
          <div className="mx-auto flex w-max items-center gap-0.5 sm:gap-1">
            {(Object.keys(POCKET_THEMES) as PocketThemeId[]).map((id) => {
              const active = themeId === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => handleThemeSwitch(id)}
                  className="shrink-0 rounded-full px-1.5 py-0.5 text-[9.5px] font-medium transition-all sm:px-2 sm:text-[10px]"
                  style={{
                    backgroundColor: active ? "var(--surface-strong)" : "transparent",
                    color: active ? "var(--text-main)" : "var(--text-sub)",
                    border: `1px solid ${active ? "var(--border-strong)" : "transparent"}`,
                  }}
                >
                  {POCKET_THEMES[id].shortName}
                </button>
              );
            })}
            <button
              type="button"
              data-testid="pocket-scheme-toggle"
              onClick={() => setScheme((s) => (s === "dark" ? "light" : "dark"))}
              className="inline-flex shrink-0 items-center gap-0.5 rounded-full px-1.5 py-0.5 text-[9.5px] font-medium transition-all sm:px-2 sm:text-[10px]"
              style={{
                backgroundColor: "var(--surface-strong)",
                color: "var(--text-main)",
                border: "1px solid var(--border-strong)",
              }}
              title={scheme === "dark" ? "切换浅色模式" : "切换深色模式"}
            >
              {scheme === "dark" ? <Moon size={10} /> : <Sun size={10} />}
              <span>{scheme === "dark" ? "深" : "浅"}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Realistic iPhone 16 Pro Titanium Bezel */}
      <div
        className="relative w-full max-w-[386px] rounded-[46px] p-[9px] shadow-[0_32px_90px_-24px_rgba(0,0,0,0.68)]"
        style={{
          background:
            siteTheme === "light"
              ? "linear-gradient(145deg, #3c3e45 0%, #1c1d22 50%, #2d3037 100%)"
              : "linear-gradient(145deg, #2b2e36 0%, #111318 55%, #23262e 100%)",
          border: "1.5px solid rgba(255,255,255,0.16)",
        }}
      >
        {/* Side hardware volume / power highlights */}
        <span className="pointer-events-none absolute -left-[2.5px] top-[106px] h-[24px] w-[2.5px] rounded-l bg-white/20" />
        <span className="pointer-events-none absolute -left-[2.5px] top-[142px] h-[42px] w-[2.5px] rounded-l bg-white/20" />
        <span className="pointer-events-none absolute -left-[2.5px] top-[192px] h-[42px] w-[2.5px] rounded-l bg-white/20" />
        <span className="pointer-events-none absolute -right-[2.5px] top-[156px] h-[64px] w-[2.5px] rounded-r bg-white/20" />

        {/* Screen Canvas */}
        <div
          data-pocket-root=""
          data-pocket-theme={themeId}
          data-pocket-scheme={scheme}
          data-theme={scheme}
          style={{
            ...affectCssVars,
            colorScheme: scheme,
            backgroundColor: palette.wallpaperBg,
          }}
          className={`relative flex h-[618px] flex-col overflow-hidden rounded-[38px] ${
            spec.isMono ? "font-mono" : ""
          }`}
        >
          {/* Ambient Wallpaper Glow & Pattern: ONLY rendered when NOT flat native_ios */}
          {!spec.isFlat && (
            <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
              <div
                className="absolute -top-24 -right-24 h-64 w-64 rounded-full blur-3xl"
                style={{ background: palette.wallpaperGlowA }}
              />
              <div
                className="absolute bottom-20 -left-24 h-64 w-64 rounded-full blur-3xl"
                style={{ background: palette.wallpaperGlowB }}
              />
              <div
                className="absolute inset-0 opacity-60"
                style={{
                  backgroundImage: `radial-gradient(${palette.gridColor} 1px, transparent 1px)`,
                  backgroundSize: "18px 18px",
                }}
              />
            </div>
          )}

          {/* iOS Status Bar + Dynamic Island + Live Activity */}
          <div className="relative z-30 flex h-[44px] shrink-0 items-center justify-between px-5 pt-1 select-none">
            <span
              className="text-[12.5px] font-semibold tracking-tight"
              style={{ color: palette.strong }}
            >
              9:41
            </span>

            {/* Dynamic Island */}
            <div
              className="flex h-[26px] items-center gap-1.5 rounded-full bg-black px-2.5 text-[10px] font-medium text-white shadow-sm transition-all"
              style={{ minWidth: isRunning && screen === "chat" ? "148px" : "98px", justifyContent: "space-between" }}
            >
              {isRunning && screen === "chat" ? (
                <>
                  <span className="flex items-center gap-1">
                    <CodechoLogoMark size={13} />
                    <span className="text-[9.5px] font-semibold text-[#7CF6B7]">
                      {activeDriverSpec.shortTitle}
                    </span>
                  </span>
                  <span className="flex items-center gap-1 text-[9px] text-white/80">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#34C759] animate-pulse" />
                    2/3
                  </span>
                </>
              ) : (
                <>
                  <span className="h-2.5 w-2.5 rounded-full bg-neutral-900 ring-1 ring-neutral-800" />
                  <span className="h-2 w-2 rounded-full bg-emerald-950/80" />
                </>
              )}
            </div>

            <div className="flex items-center gap-1.5" style={{ color: palette.strong }}>
              <Wifi size={12} />
              <BatteryCharging size={14} />
            </div>
          </div>

          {/* Codecho App Navigation Header */}
          <div
            className="relative z-20 flex shrink-0 items-center justify-between gap-2 px-3 py-2 backdrop-blur-md"
            style={{
              backgroundColor: palette.navBg,
              borderBottom: `1px solid ${palette.line}`,
            }}
          >
            {screen === "chat" ? (
              <>
                <button
                  type="button"
                  onClick={() => navigateConsoleTab("sessions")}
                  className="flex items-center gap-0.5 text-[12px] font-medium"
                  style={{ color: palette.accent }}
                >
                  <ArrowLeft size={14} />
                  <span>会话</span>
                </button>

                <div className="min-w-0 flex-1 text-center">
                  <div className="flex items-center justify-center gap-1">
                    <DriverIcon driver={currentDriver} size={13} scheme={scheme} />
                    <span className="truncate text-[12.5px] font-semibold" style={{ color: palette.strong }}>
                      {activeSession.title}
                    </span>
                  </div>
                  <div className="mt-0.5 flex items-center justify-center gap-1 text-[9.5px]" style={{ color: palette.muted }}>
                    <button
                      type="button"
                      onClick={() => setScreen("projectDetail")}
                      className="rounded px-1 py-0.2 font-mono hover:underline"
                      style={{ backgroundColor: palette.well, color: palette.accent }}
                    >
                      {selectedProject.name}
                    </button>
                    <span>·</span>
                    <button
                      type="button"
                      onClick={() => setShowModelPicker((v) => !v)}
                      className="inline-flex items-center gap-0.5 font-mono"
                      style={{ color: palette.ink }}
                    >
                      {selectedModel}
                      <ChevronDown size={9} />
                    </button>
                  </div>
                </div>

                <div className="flex shrink-0 items-center gap-1">
                  {/* Running vs Idle interactive demo switcher */}
                  <button
                    type="button"
                    onClick={() => setIsRunning((v) => !v)}
                    className="rounded-full px-2 py-0.5 text-[9.5px] font-semibold transition-colors"
                    style={{
                      backgroundColor: isRunning ? palette.greenBg : palette.well,
                      color: isRunning ? palette.green : palette.muted,
                    }}
                    title="切换运行态 / 空闲态以查看发送按钮变化"
                  >
                    {isRunning ? "运行中" : "空闲"}
                  </button>
                  <button
                    type="button"
                    onClick={handleHotShiftDriver}
                    className="flex h-6 w-6 items-center justify-center rounded-full"
                    style={{ backgroundColor: palette.well, color: palette.accent }}
                    title="/shift 切换 Agent 驱动"
                  >
                    <RefreshCw size={11} />
                  </button>
                  <button
                    type="button"
                    onClick={() => setScreen("git")}
                    className="flex h-6 w-6 items-center justify-center rounded-full"
                    style={{ backgroundColor: palette.well, color: palette.ink }}
                    title="Git 检查器"
                  >
                    <GitBranch size={11} />
                  </button>
                </div>
              </>
            ) : screen === "projectDetail" ? (
              <>
                <button
                  type="button"
                  onClick={() => navigateConsoleTab("projects")}
                  className="flex items-center gap-0.5 text-[12px] font-medium"
                  style={{ color: palette.accent }}
                >
                  <ArrowLeft size={14} />
                  <span>项目</span>
                </button>
                <div className="text-center">
                  <div className="text-[13px] font-semibold" style={{ color: palette.strong }}>
                    {selectedProject.name}
                  </div>
                  <div className="text-[9.5px]" style={{ color: palette.muted }}>
                    Shift 工程详情 · 7 维度控制面
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setScreen("git")}
                  className="text-[11.5px] font-medium"
                  style={{ color: palette.accent }}
                >
                  Git
                </button>
              </>
            ) : screen === "git" ? (
              <>
                <button
                  type="button"
                  onClick={() => setScreen("chat")}
                  className="flex items-center gap-0.5 text-[12px] font-medium"
                  style={{ color: palette.accent }}
                >
                  <ArrowLeft size={14} />
                  <span>返回</span>
                </button>
                <span className="text-[13px] font-semibold" style={{ color: palette.strong }}>
                  Git 检查器
                </span>
                <span className="text-[10.5px] font-mono" style={{ color: palette.green }}>
                  main
                </span>
              </>
            ) : (
              /* Console Header for sessions | projects | settings | workstations */
              <>
                <div className="flex items-center gap-2">
                  <CodechoLogoMark size={20} />
                  <div>
                    <div className="flex items-center gap-1.5">
                      <span className="text-[13.5px] font-bold tracking-tight" style={{ color: palette.strong }}>
                        Codecho
                      </span>
                      <span
                        className="rounded px-1.5 py-0.2 text-[9px] font-medium"
                        style={{ backgroundColor: palette.well, color: palette.muted }}
                      >
                        {screen === "projects"
                          ? "项目"
                          : screen === "settings"
                            ? "设置"
                            : screen === "workstations"
                              ? "工作站"
                              : "会话"}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setScreen("workstations")}
                    className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-medium"
                    style={{ backgroundColor: palette.greenBg, color: palette.green }}
                  >
                    <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: palette.green }} />
                    2 在线
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setShowQuotaCard(true);
                      setScreen("chat");
                    }}
                    className="flex h-6 w-6 items-center justify-center rounded-full"
                    style={{ backgroundColor: palette.well, color: palette.accent }}
                    title="模型额度"
                  >
                    <Cpu size={12} />
                  </button>
                </div>
              </>
            )}
          </div>

          {/* Main Body Content */}
          <div className="relative z-10 min-h-0 flex-1 overflow-hidden">
            {screen === "projects" && (
              <div className="phone-scroll h-full overflow-y-auto pb-16">
                <ProjectsTabScreen
                  palette={palette}
                  projects={projects}
                  onSelectProject={(id) => {
                    setSelectedProjectId(id);
                    setProjectDetailTab("repos");
                    setScreen("projectDetail");
                  }}
                  onStartProjectChat={() => {
                    setScreen("chat");
                    fireToast("info", "已从项目上下文开启会话");
                  }}
                  onOpenWorkstations={() => setScreen("workstations")}
                />
              </div>
            )}

            {screen === "projectDetail" && (
              <ProjectDetailScreen
                palette={palette}
                project={selectedProject}
                activeTab={projectDetailTab}
                onSelectTab={setProjectDetailTab}
                onToggleRule={handleToggleRule}
                onOpenGit={() => setScreen("git")}
                onStartSession={() => setScreen("chat")}
                onNotify={(t, m) => fireToast("info", t, m)}
              />
            )}

            {screen === "sessions" && (
              <div className="h-full pb-14">
                <SessionListScreen
                  palette={palette}
                  activeSessionId={activeSessionId}
                  onSelectSession={(id) => {
                    setActiveSessionId(id);
                    const matched = POCKET_SESSIONS.find((s) => s.id === id);
                    if (matched) setCurrentDriver(matched.driver);
                    setScreen("chat");
                  }}
                  onNewSession={() => navigateConsoleTab("projects")}
                />
              </div>
            )}

            {screen === "settings" && (
              <SettingsHierarchyScreen
                palette={palette}
                themeId={themeId}
                scheme={scheme}
                onSelectTheme={handleThemeSwitch}
                onToggleScheme={() => setScheme((s) => (s === "dark" ? "light" : "dark"))}
                onOpenWorkstations={() => setScreen("workstations")}
                onShowQuota={() => {
                  setShowQuotaCard(true);
                  setScreen("chat");
                }}
              />
            )}

            {screen === "workstations" && (
              <WorkstationListScreen
                palette={palette}
                onPairClick={() => fireToast("info", "配对短码：X7K2-9M4P", "请在桌面端运行 codaway worker start --pair")}
                onEnterSessions={() => navigateConsoleTab("sessions")}
              />
            )}

            {screen === "git" && <GitInspectorView palette={palette} />}

            {screen === "chat" && (
              <div className="flex h-full flex-col">
                {/* Inline ModelPicker drawer when toggled */}
                {showModelPicker && (
                  <div
                    className="z-20 mx-3 mt-2 rounded-[14px] p-2.5 shadow-lg"
                    style={{ backgroundColor: palette.popover, border: `1px solid ${palette.line}` }}
                  >
                    <ModelPicker
                      inline
                      showTrigger={false}
                      showRatings={false}
                      showWebSearch={false}
                      showKeycaps={false}
                      models={pickerModels}
                      value={selectedModel}
                      onChange={(id) => {
                        setSelectedModel(id);
                        setShowModelPicker(false);
                        fireToast("success", `切换模型为 ${id}`);
                      }}
                      thinking
                      effort={selectedEffort}
                      effortOptions={EFFORT_OPTIONS}
                      onEffortChange={(ef) => {
                        setSelectedEffort(ef);
                        fireToast("info", `思考档位切换为 ${ef}`);
                      }}
                    />
                  </div>
                )}

                {/* Chat Scroll Feed */}
                <div
                  ref={chatScrollRef}
                  className="phone-scroll min-h-0 flex-1 space-y-2.5 overflow-y-auto px-3 py-2.5"
                >
                  {messages.map((msg) => {
                    if (msg.sender === "system") {
                      return (
                        <div key={msg.id} className="flex justify-center">
                          <span
                            className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px]"
                            style={{ backgroundColor: palette.well, color: palette.bodyMuted }}
                          >
                            <Sparkles size={9} style={{ color: palette.accent }} />
                            {msg.text}
                          </span>
                        </div>
                      );
                    }
                    if (msg.sender === "user") {
                      return (
                        <div key={msg.id} className="flex flex-col items-end">
                          <div
                            className="max-w-[85%] rounded-[16px] rounded-br-[4px] px-3 py-2 text-[12px] leading-snug"
                            style={{
                              backgroundColor: palette.userBubbleBg,
                              color: palette.userBubbleInk,
                            }}
                          >
                            {msg.steerBadge && (
                              <span
                                className="mb-1 inline-flex items-center gap-0.5 rounded px-1.5 py-0.2 text-[9px] font-semibold"
                                style={{ backgroundColor: "rgba(255,255,255,0.22)" }}
                              >
                                <Zap size={9} /> 已注入 Steer
                              </span>
                            )}
                            <div>{msg.text}</div>
                            {msg.mentions && msg.mentions.length > 0 && (
                              <div className="mt-1.5 flex flex-wrap gap-1">
                                {msg.mentions.map((m) => (
                                  <span
                                    key={m}
                                    className="rounded px-1.5 py-0.5 font-mono text-[9.5px]"
                                    style={{
                                      backgroundColor:
                                        themeId === "native_ios"
                                          ? "rgba(255,255,255,0.2)"
                                          : scheme === "dark"
                                            ? "rgba(0,0,0,0.28)"
                                            : "rgba(0,0,0,0.08)",
                                    }}
                                  >
                                    @{m}
                                  </span>
                                ))}
                              </div>
                            )}
                          </div>
                        </div>
                      );
                    }
                    return (
                      <div key={msg.id} className="flex flex-col items-start">
                        <div
                          className="max-w-[90%] rounded-[16px] rounded-bl-[4px] px-3 py-2 text-[12px] leading-snug"
                          style={{
                            backgroundColor: palette.assistantBubbleBg,
                            border: `1px solid ${palette.assistantBubbleBorder}`,
                            color: palette.ink,
                          }}
                        >
                          <div>{msg.text}</div>
                          {msg.cmdCard && <TerminalCommandCard cmd={msg.cmdCard} palette={palette} />}
                        </div>
                      </div>
                    );
                  })}

                  {/* Thinking indicator — plain system spinner on native_ios, ThinkingLoader on rich themes */}
                  <div className="flex items-center justify-between">
                    {spec.isFlat ? (
                      <div
                        className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10.5px]"
                        style={{ backgroundColor: palette.card, border: `1px solid ${palette.line}`, color: palette.bodyMuted }}
                      >
                        <RefreshCw size={11} className={isRunning ? "animate-spin" : ""} style={{ color: palette.accent }} />
                        <span>{isRunning ? "正在协同执行与归因…" : "本回合已完成 · 18 秒"}</span>
                      </div>
                    ) : (
                      <ThinkingLoader
                        phases={["梳理上下文", "规划执行路径", "写入规约与归因"]}
                        interval={2200}
                        loop
                        done={!isRunning || thinkingDone}
                        doneLabel="思考已完成 · 18s"
                        size="sm"
                        variant="pill"
                      />
                    )}
                    <button
                      type="button"
                      onClick={() => setThinkingDone((v) => !v)}
                      className="rounded-full px-2 py-0.5 text-[9.5px]"
                      style={{ backgroundColor: palette.well, color: palette.bodyMuted }}
                    >
                      {thinkingDone ? "继续思考" : "完成态"}
                    </button>
                  </div>

                  {/* AgentMonitor showing executed Steer steps */}
                  <AgentMonitor
                    state={isRunning ? "running" : "finished"}
                    circularFace
                    hideName
                    timestampText="16:41"
                    agent={{
                      name: activeDriverSpec.shortTitle,
                      mark: <DriverIcon driver={currentDriver} size={14} scheme={scheme} />,
                    }}
                    steps={monitorSteps}
                    since={runClockOrigin}
                    until={isRunning || !runClockOrigin ? undefined : runClockOrigin + 42000}
                    outcome={isRunning ? undefined : { added: 184, removed: 24, files: 4 }}
                    defaultFolded={false}
                    labels={{
                      states: {
                        running: "运行中",
                        finished: "已完成",
                        waiting: "待处理",
                        paused: "已暂停",
                        failed: "失败",
                        cancelled: "已取消",
                      },
                      finishedIn: "用时",
                      openLog: "原始流",
                      foldAway: "折叠",
                      openCard: "展开",
                    }}
                  />

                  {showQuotaCard && (
                    <SimulatorQuotaCard palette={palette} onDismiss={() => setShowQuotaCard(false)} />
                  )}

                  {/* Face ID ApprovalCard */}
                  <ApprovalCard
                    title="执行 swift test 并 sync-gui"
                    description="自动测试 ThemeCatalog 6 套皮肤并更新本地 MCP"
                    risk="medium"
                    icon={<ScanFace size={14} />}
                    label={`${activeDriverSpec.shortTitle} · Face ID 审批`}
                    details={[
                      { label: "命令", value: "codaway shift sync-gui" },
                      { label: "项目", value: selectedProject.name },
                    ]}
                    status={approvalStatus}
                    approveLabel="面容 ID 批准"
                    denyLabel="拒绝"
                    alwaysLabel="始终信任项目"
                    shortcuts={false}
                    onApprove={(res) => {
                      setApprovalStatus("approved");
                      fireToast("success", res.always ? "已设为项目信任规则" : "Face ID 审批已通过");
                    }}
                    onDeny={() => {
                      setApprovalStatus("denied");
                      fireToast("error", "已拦截高危执行请求");
                    }}
                  />

                  {/* DecisionCard */}
                  <DecisionCard
                    decisions={decisions}
                    labels={{
                      needsYou: "需要决策",
                      later: "稍后",
                      show: "展开",
                      recommended: "推荐",
                      own: "输入自定义指令…",
                      send: "发送",
                      answered: "已选择",
                      allDone: "暂无待决策项",
                      waiting: (n) => `${n} 项待确认`,
                      of: (i, n) => `${i} / ${n}`,
                    }}
                    onDecide={(_id, ans) => {
                      const label =
                        typeof ans === "object"
                          ? ans.option ?? ans.text ?? "已确认"
                          : String(ans);
                      fireToast("success", `已提交决策：${label}`);
                      setDecisions([]);
                    }}
                  />
                </div>

                {/* Bottom Floating Composer + Collapsible Queue Tray */}
                <div className="relative z-20 shrink-0 px-3 pb-2 pt-1">
                  {showCmdSheet && (
                    <FloatingCommandSheet
                      palette={palette}
                      driver={currentDriver}
                      onSelectCommand={(cmd) => {
                        setShowCmdSheet(false);
                        if (cmd === "/quota") {
                          setShowQuotaCard(true);
                        } else if (cmd === "/git") {
                          setScreen("git");
                        } else if (cmd === "/shift") {
                          handleHotShiftDriver();
                        } else {
                          setDraftText((t) => `${cmd} ${t}`);
                        }
                      }}
                      onClose={() => setShowCmdSheet(false)}
                    />
                  )}

                  {showAttachSheet && (
                    <FloatingAttachmentSheet
                      palette={palette}
                      onPickFile={(name) => {
                        setShowAttachSheet(false);
                        setDraftMentions((prev) => (prev.includes(name) ? prev : [...prev, name]));
                      }}
                      onOpenGit={() => {
                        setShowAttachSheet(false);
                        setScreen("git");
                      }}
                      onClose={() => setShowAttachSheet(false)}
                    />
                  )}

                  {showAtPicker && (
                    <AtFilePickerOverlay
                      palette={palette}
                      query={atQuery}
                      onQueryChange={setAtQuery}
                      onSelectFile={(file) => {
                        setDraftMentions((prev) => (prev.includes(file.name) ? prev : [...prev, file.name]));
                        setShowAtPicker(false);
                        setAtQuery("");
                      }}
                      onClose={() => setShowAtPicker(false)}
                    />
                  )}

                  {/* Collapsible Pending Queue + Unexecuted Steer Tray */}
                  <QueuedInputsTrayView
                    items={queuedItems}
                    palette={palette}
                    onPromoteToSteer={(id) => {
                      setQueuedItems((prev) =>
                        prev.map((it) => (it.id === id ? { ...it, mode: "steer" } : it)),
                      );
                      fireToast("success", "⚡ 已转为即时 Steer 引导");
                    }}
                    onRemove={(id) => setQueuedItems((prev) => prev.filter((it) => it.id !== id))}
                    onClear={() => setQueuedItems([])}
                  />

                  {/* Mention pills inside composer */}
                  {draftMentions.length > 0 && (
                    <div className="mb-1 flex flex-wrap gap-1 px-1">
                      {draftMentions.map((m) => (
                        <MentionChip
                          key={m}
                          name={m}
                          palette={palette}
                          onRemove={() => setDraftMentions((prev) => prev.filter((x) => x !== m))}
                        />
                      ))}
                    </div>
                  )}

                  {/* Composer Pill Bar */}
                  <div
                    className="flex h-[44px] items-center gap-1.5 rounded-full px-1.5"
                    style={{
                      backgroundColor: palette.card,
                      border: `1px solid ${palette.line}`,
                    }}
                  >
                    <button
                      type="button"
                      onClick={() => {
                        closeAllSheets();
                        setShowAttachSheet(true);
                      }}
                      className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full"
                      style={{ backgroundColor: palette.well, color: palette.bodyMuted }}
                      title="附件"
                    >
                      <Plus size={14} />
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        closeAllSheets();
                        setShowAtPicker(true);
                      }}
                      className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full"
                      style={{ backgroundColor: palette.well, color: palette.bodyMuted }}
                      title="@ 文件引用"
                    >
                      <AtSign size={13} />
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        closeAllSheets();
                        setShowCmdSheet(true);
                      }}
                      className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full"
                      style={{ backgroundColor: palette.well, color: palette.bodyMuted }}
                      title="/ 快捷命令"
                    >
                      <Slash size={12} />
                    </button>

                    <input
                      type="text"
                      value={draftText}
                      onChange={(e) => setDraftText(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") {
                          handleSendAction(isRunning ? "queue" : undefined);
                        }
                      }}
                      placeholder={isRunning ? "输入引导或排队消息…" : "接下来…"}
                      className="min-w-0 flex-1 bg-transparent px-1 text-[12px] outline-none"
                      style={{ color: palette.strong }}
                    />

                    {/* Running: Dual Steer (⚡) + Queue (📥) buttons; Idle: Standard Send (↑) */}
                    {isRunning ? (
                      <div className="flex shrink-0 items-center gap-1">
                        <button
                          type="button"
                          onClick={() => handleSendAction("steer")}
                          aria-label="引导当前回合"
                          title="引导当前回合 (Steer)"
                          className="flex h-[30px] w-[30px] items-center justify-center rounded-full transition-transform active:scale-95"
                          style={{
                            backgroundColor: palette.amberBg,
                            border: `1px solid ${palette.amber}70`,
                            color: palette.amber,
                          }}
                        >
                          <Zap size={13} />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleSendAction("queue")}
                          aria-label="加入排队"
                          title="加入排队 (Follow-up Queue)"
                          className="flex h-[30px] w-[30px] items-center justify-center rounded-full transition-transform active:scale-95"
                          style={{
                            backgroundColor: palette.sendBg,
                            color: palette.sendInk,
                            boxShadow: spec.isFlat ? "none" : `0 4px 12px ${palette.sendShadow}`,
                          }}
                        >
                          <Inbox size={13} />
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => handleSendAction()}
                        aria-label="发送消息"
                        className="flex h-[30px] w-[30px] shrink-0 items-center justify-center rounded-full transition-transform active:scale-95"
                        style={{
                          backgroundColor: palette.sendBg,
                          color: palette.sendInk,
                          boxShadow: spec.isFlat ? "none" : `0 4px 12px ${palette.sendShadow}`,
                        }}
                      >
                        <ArrowUp size={15} />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* Console 3-Tab Floating Pill + Detached Search Button */}
            {isConsoleScreen && (
              <div className="pointer-events-none absolute inset-x-3 bottom-2 z-20 flex items-center justify-between gap-2">
                <div
                  className="pointer-events-auto flex h-[44px] flex-1 items-center justify-around rounded-full px-1.5 backdrop-blur-xl"
                  style={{
                    backgroundColor: palette.navBg,
                    border: `1px solid ${palette.line}`,
                  }}
                >
                  {[
                    { id: "sessions" as const, label: "会话", icon: <MessageSquare size={14} /> },
                    { id: "projects" as const, label: "项目", icon: <FolderKanban size={14} /> },
                    { id: "settings" as const, label: "设置", icon: <Settings size={14} /> },
                  ].map((tab) => {
                    const selected = activeConsoleTab === tab.id && screen !== "workstations";
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => navigateConsoleTab(tab.id)}
                        className="flex h-[36px] flex-col items-center justify-center rounded-full px-4 transition-colors"
                        style={{
                          color: selected ? palette.accent : palette.muted,
                          backgroundColor: selected ? palette.accentBg : "transparent",
                        }}
                      >
                        {tab.icon}
                        <span className="mt-0.5 text-[9.5px] font-semibold">{tab.label}</span>
                      </button>
                    );
                  })}
                </div>

                {/* 4th Detached Circular Search Trigger */}
                <button
                  type="button"
                  onClick={() => setSearchOpen(true)}
                  aria-label="搜索"
                  className="pointer-events-auto flex h-[44px] w-[44px] shrink-0 items-center justify-center rounded-full backdrop-blur-xl transition-transform active:scale-95"
                  style={{
                    backgroundColor: palette.navBg,
                    border: `1px solid ${palette.line}`,
                    color: palette.strong,
                  }}
                >
                  <Search size={16} />
                </button>
              </div>
            )}

            {/* Frosted Console Search Overlay */}
            {searchOpen && (
              <ConsoleSearchOverlay
                palette={palette}
                projects={projects}
                onSelectProject={(id) => {
                  setSelectedProjectId(id);
                  setSearchOpen(false);
                  setScreen("projectDetail");
                }}
                onSelectSession={(id) => {
                  setActiveSessionId(id);
                  setSearchOpen(false);
                  setScreen("chat");
                }}
                onDismiss={() => setSearchOpen(false)}
              />
            )}
          </div>

          {/* Bottom iOS Home Indicator */}
          <div className="relative z-20 flex h-[16px] shrink-0 items-center justify-center">
            <span
              className="h-[4px] w-[112px] rounded-full opacity-35"
              style={{ backgroundColor: palette.strong }}
            />
          </div>

          <Toaster id={POCKET_TOASTER_ID} inline position="top-center" visibleToasts={2} />
        </div>
      </div>

      {/* Subtle caption under iPhone bezel */}
      <div className="mt-2 flex flex-wrap items-center justify-center gap-1.5 text-[11px]" style={{ color: "var(--text-sub)" }}>
        <span className="inline-flex items-center gap-1 font-medium" style={{ color: "var(--text-muted)" }}>
          <Smartphone size={12} /> Codecho iOS · 实时交互模拟器
        </span>
        <span>·</span>
        <span>当前主题：{spec.name}</span>
        <span>·</span>
        <span style={{ color: "var(--accent)" }}>
          {isRunning && screen === "chat" ? "运行中：发送键自动切换为引导 / 排队" : "点击顶部场景或底栏 Tab 切换"}
        </span>
      </div>
    </div>
  );
}
