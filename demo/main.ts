import "../src/index.js";
import {
  notifySuccess,
  notifyError,
  notifyInfo,
  notifyWarning,
  type PriceHistoryChart,
  type DistributionChart,
  type PercentBarChart,
  type WeightBarChart,
  type ConfirmDialog,
  type ModalDialog,
  type SlidePanel,
  type SplitHero,
  type RomanNumeral,
  type RelativeTime,
  type DistanceValue,
  type RadioCards,
  type RadioPills,
  type RangeSlider,
  type ButtonGroup,
  type UiButton,
  type MapPin,
  type MapCircle,
  type MapboxMap,
  type MarkdownView,
  type MarkdownEditor,
  type TabBar,
  type TabChangeDetail,
  type StatMeter,
  type ProgressBar,
  type StatusBanner,
  type UiAdmonition,
  type EditableText,
  type LiveTimer,
  type CountdownTimer,
  type CronSchedule,
  type DagEdge,
  type DagGraph,
  type DagGraph3d,
  type DagNode,
  type DagNodeKind,
  type KindIcon,
  type KindIconStyle,
  type UiTooltip,
  type ChatMessage,
  type ChevronPanel,
  type UiCheckbox,
  type AutoScroll,
  type LoadMore,
  type FormField,
  type FormSelect,
  type MultiSelect,
  type MultiSelectOption,
  type DataTable,
  type AppShell,
  type AppSidebar,
  type PaginationNav,
  type ScrollDots,
  type DotSelectDetail,
  type FullscreenButton,
  type FullscreenChangeDetail,
  type TimelineContainer,
  type TileGrid,
  type TreeNode,
  type TreeView,
  type PopoverPanel,
  type DropdownButton,
  type DropZone,
  type IconButton,
  type KanbanBoard,
  type KanbanColumnData,
  iconArrowPath,
  iconBookOpen,
  iconCheckCircle,
  iconCube,
  iconArrowLongRight,
  iconQuestionMarkCircle,
  iconServer,
  iconCodeBracketSquare,
  iconCpuChip,
  iconGlobeAlt,
  iconLink,
  iconEllipsisVertical,
  iconExclamationCircle,
  iconExclamationTriangle,
  iconInfo,
  iconEye,
  iconListBullet,
  iconSquares2x2,
  iconPencil,
  type PhotoGallery,
  type ParticleBackground,
  type ParticleBackgroundMode,
  type BlurBackground,
  type BlurBackgroundMode,
  type PixelFire,
  type FloatingText,
  type PhotoGalleryObjectFit,
  type PhotoGallerySlideChangeDetail,
  type GalleryItem,
  type GalleryItemVariant,
  type CalendarDay,
  type CalendarMonth,
  type CalendarWeek,
  type CalendarYear,
  type AutocompleteInput,
  type AutocompleteOption,
  type AudioPlayer,
  type VideoPlayer,
  type VoteControl,
  type BreadcrumbNav,
  type BreadcrumbNavigateDetail,
  type SpecList,
  type CommentComposer,
  type CodeDiff,
  type StatStrip,
  type StepLadder,
  type TerminalBlock,
  type FanChart,
  type FanChartSeries,
  type FanTable,
  type HeatmapChart,
  type HeatmapColorScheme,
  type LineChart,
  type ScatterChart,
  type ScatterPoint,
  type FanTableInterval,
  samplePaths,
  sumPaths,
  summarizePaths,
} from "../src/index.js";
import { html, render } from "lit";
import { addDays, toIsoDate } from "../src/utils/calendar.js";
import {
  blueprintTokenValues,
  developerDarkTokenValues,
  developerLightTokenValues,
  gradientTokenValues,
  metroTokenValues,
} from "../src/tokens.js";

/**
 * Demo-only fetch shim: distribution-chart fetches its data from
 * `/api/distribution/<metric>`, which isn't backed by a real API in this
 * playground. Intercept just that path so the chart has something to draw.
 */
const realFetch = window.fetch.bind(window);
window.fetch = (input: RequestInfo | URL, init?: RequestInit) => {
  const url = typeof input === "string" ? input : input instanceof URL ? input.href : input.url;
  if (url.includes("/api/distribution/")) {
    const points = Array.from({ length: 40 }, (_, i) => {
      const x = 600 + i * 40;
      const y = Math.exp(-((x - 1400) ** 2) / (2 * 500 ** 2));
      return { x, y };
    });
    return Promise.resolve(
      new Response(
        JSON.stringify({
          points,
          unit: "sqft",
          label: "Square footage",
          min: 600,
          max: 2160,
          mean: 1400,
        }),
        { status: 200, headers: { "Content-Type": "application/json" } },
      ),
    );
  }
  return realFetch(input, init);
};

// animate-confetti
document.getElementById("confetti-trigger")?.addEventListener("click", () => {
  const el = document.createElement("animate-confetti");
  el.duration = 4000;
  el.addEventListener("confetti-end", () => el.remove(), { once: true });
  document.body.appendChild(el);
});

// blur-background
const blurDemo = document.getElementById("blur-background-demo") as BlurBackground;
const blurPageToggle = document.getElementById("blur-background-page-toggle") as HTMLButtonElement;
let pageBlur: BlurBackground | undefined;
/** Copies the demo's mode and custom properties onto the page-wide instance, if any. */
function syncPageBlur(): void {
  if (!pageBlur) return;
  pageBlur.mode = blurDemo.mode;
  pageBlur.style.cssText = blurDemo.style.cssText;
}
document.getElementById("blur-background-mode")!.addEventListener("change", (event) => {
  blurDemo.mode = (event.target as HTMLSelectElement).value as BlurBackgroundMode;
  syncPageBlur();
});
document.getElementById("blur-background-color")!.addEventListener("input", (event) => {
  blurDemo.style.setProperty("--blur-background-color", (event.target as HTMLInputElement).value);
  syncPageBlur();
});
document.getElementById("blur-background-size")!.addEventListener("input", (event) => {
  blurDemo.style.setProperty("--blur-background-size", `${(event.target as HTMLInputElement).value}cqmin`);
  syncPageBlur();
});
document.getElementById("blur-background-opacity")!.addEventListener("input", (event) => {
  blurDemo.style.setProperty("--blur-background-opacity", (event.target as HTMLInputElement).value);
  syncPageBlur();
});
blurPageToggle.addEventListener("click", () => {
  if (pageBlur) {
    pageBlur.remove();
    pageBlur = undefined;
  } else {
    pageBlur = document.createElement("blur-background");
    pageBlur.dataset.testid = "blur-background-page";
    document.body.appendChild(pageBlur);
    syncPageBlur();
  }
  blurPageToggle.setAttribute("aria-pressed", String(Boolean(pageBlur)));
  blurPageToggle.textContent = pageBlur ? "Remove page background" : "Fill the page background";
});

// particle-background
const particleDemo = document.getElementById("particle-background-demo") as ParticleBackground;
const particleMode = document.getElementById("particle-background-mode") as HTMLSelectElement;
const particleSpacing = document.getElementById("particle-background-spacing") as HTMLInputElement;
const particlePageToggle = document.getElementById("particle-background-page-toggle") as HTMLButtonElement;
let pageParticles: ParticleBackground | undefined;
particleMode.addEventListener("change", () => {
  particleDemo.mode = particleMode.value as ParticleBackgroundMode;
  if (pageParticles) pageParticles.mode = particleDemo.mode;
});
particleSpacing.addEventListener("input", () => {
  particleDemo.spacing = Number(particleSpacing.value);
  if (pageParticles) pageParticles.spacing = particleDemo.spacing;
});
particlePageToggle.addEventListener("click", () => {
  if (pageParticles) {
    pageParticles.remove();
    pageParticles = undefined;
  } else {
    pageParticles = document.createElement("particle-background");
    pageParticles.dataset.testid = "particle-background-page";
    pageParticles.mode = particleDemo.mode;
    pageParticles.spacing = particleDemo.spacing;
    document.body.appendChild(pageParticles);
  }
  particlePageToggle.setAttribute("aria-pressed", String(Boolean(pageParticles)));
  particlePageToggle.textContent = pageParticles ? "Remove page background" : "Fill the page background";
});

// fan-chart — a small seeded Monte Carlo (demo only; the package ships no simulator).
interface FanDemoAccount {
  id: string;
  label: string;
  start: number;
  contributionShare: number;
  annualReturn: number;
  annualVolatility: number;
}

const fanDemoAccounts: FanDemoAccount[] = [
  { id: "brokerage", label: "Brokerage", start: 40000, contributionShare: 0.5, annualReturn: 0.07, annualVolatility: 0.16 },
  { id: "retirement", label: "401(k)", start: 85000, contributionShare: 0.4, annualReturn: 0.06, annualVolatility: 0.12 },
  { id: "cash", label: "Savings", start: 15000, contributionShare: 0.1, annualReturn: 0.02, annualVolatility: 0.01 },
];

/** Seeded uniform RNG (mulberry32), so a given seed always yields the same simulation. */
function fanDemoRng(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Monthly ISO dates (first of the month), `offset` months from the current month. */
function fanDemoMonth(offset: number): string {
  const now = new Date();
  const d = new Date(now.getFullYear(), now.getMonth() + offset, 1);
  return toIsoDate(d);
}

/** Simulates 5 years of "observed" history and 400 30-year runs for one account. */
function fanDemoAccount(account: FanDemoAccount, monthlyContribution: number, rand: () => number) {
  const normal = (r: () => number) => Math.sqrt(-2 * Math.log(1 - r())) * Math.cos(2 * Math.PI * r());
  const mu = account.annualReturn / 12;
  const sigma = account.annualVolatility / Math.sqrt(12);
  const contribution = monthlyContribution * account.contributionShare;
  const historyRand = fanDemoRng(account.id.length * 7919);
  let value = account.start;
  const actual = Array.from({ length: 61 }, (_, i) => {
    if (i > 0) value = Math.max(value * (1 + mu + sigma * normal(historyRand)) + 1000 * account.contributionShare, 0);
    return { date: fanDemoMonth(i - 60), value: Math.round(value) };
  });
  const last = actual[actual.length - 1].value;
  const paths = Array.from({ length: 400 }, () => {
    let v = last;
    return Array.from({ length: 360 }, () => (v = Math.max(v * (1 + mu + sigma * normal(rand)) + contribution, 0)));
  });
  return { actual, paths };
}

interface FanDemoOptions {
  percentiles?: number[];
  goal?: number;
  samples?: boolean;
}

/** Builds a "Total" series (from summed runs, so its percentiles are correct) followed by one series per account. */
function fanDemoSeries(monthlyContribution: number, seed: number, options: FanDemoOptions = {}): FanChartSeries[] {
  const rand = fanDemoRng(seed);
  const futureDates = Array.from({ length: 360 }, (_, i) => fanDemoMonth(i + 1));
  const simulated = fanDemoAccounts.map((account) => fanDemoAccount(account, monthlyContribution, rand));
  const totalPaths = sumPaths(...simulated.map((s) => s.paths));
  const total: FanChartSeries = {
    id: "total",
    label: "Total",
    actual: simulated[0].actual.map((p, i) => ({
      date: p.date,
      value: simulated.reduce((sum, s) => sum + s.actual[i].value, 0),
    })),
    projection: summarizePaths(futureDates, totalPaths, options.percentiles, { goal: options.goal }),
    samples: options.samples ? samplePaths(totalPaths, 5) : undefined,
  };
  return [
    total,
    ...fanDemoAccounts.map((account, i) => ({
      id: account.id,
      label: account.label,
      actual: simulated[i].actual,
      projection: summarizePaths(futureDates, simulated[i].paths, options.percentiles),
    })),
  ];
}

const fanBoundHost = document.getElementById("fan-chart-bound");
if (fanBoundHost) {
  const goal = { value: 1_000_000, label: "Goal" };
  const events = [
    { date: fanDemoMonth(72), label: "House" },
    { date: fanDemoMonth(168), label: "College" },
    { date: fanDemoMonth(300), label: "Retirement" },
  ];
  const fanState = {
    contribution: 1500,
    seed: 1,
    log: false,
    goal: true,
    events: true,
    samples: true,
    interactive: true,
    tooltip: true,
    locale: "en-US",
    currency: "USD",
    series: [] as FanChartSeries[],
  };
  const simulate = () =>
    (fanState.series = fanDemoSeries(fanState.contribution, fanState.seed, {
      goal: fanState.goal ? goal.value : undefined,
      samples: fanState.samples,
    }));
  const renderFanChart = () =>
    render(
      html`<fan-chart
        data-testid="fan-chart-demo"
        .series=${fanState.series}
        .goal=${fanState.goal ? goal : null}
        .events=${fanState.events ? events : []}
        ?log=${fanState.log}
        .interactive=${fanState.interactive}
        .tooltip=${fanState.tooltip}
        locale=${fanState.locale}
        currency=${fanState.currency}
        @series-visibility-change=${(event: CustomEvent<{ visible: string[] | null }>) => {
          const visible = event.detail.visible;
          document.getElementById("fan-chart-visible")!.textContent = `Visible: ${visible ? visible.join(", ") : "all"}`;
        }}
      ></fan-chart>`,
      fanBoundHost,
    );
  const resimulate = () => {
    simulate();
    renderFanChart();
  };
  resimulate();
  const checkbox = (id: string, apply: (checked: boolean) => void, rerun = false) =>
    document.getElementById(id)!.addEventListener("change", (event) => {
      apply((event.target as HTMLInputElement).checked);
      if (rerun) resimulate();
      else renderFanChart();
    });
  document.getElementById("fan-chart-contribution")!.addEventListener("input", (event) => {
    fanState.contribution = Number((event.target as HTMLInputElement).value);
    document.getElementById("fan-chart-contribution-value")!.textContent = `$${fanState.contribution.toLocaleString("en-US")}`;
    resimulate();
  });
  checkbox("fan-chart-log", (checked) => (fanState.log = checked));
  checkbox("fan-chart-goal", (checked) => (fanState.goal = checked), true);
  checkbox("fan-chart-events", (checked) => (fanState.events = checked));
  checkbox("fan-chart-samples", (checked) => (fanState.samples = checked), true);
  checkbox("fan-chart-interactive", (checked) => (fanState.interactive = checked));
  checkbox("fan-chart-tooltip", (checked) => (fanState.tooltip = checked));
  document.getElementById("fan-chart-locale")!.addEventListener("change", (event) => {
    [fanState.locale, fanState.currency] = (event.target as HTMLSelectElement).value.split("|");
    renderFanChart();
  });
  document.getElementById("fan-chart-rerun")!.addEventListener("click", () => {
    fanState.seed += 1;
    resimulate();
  });
}

const fanLoaderDemo = document.getElementById("fan-chart-loader-demo") as FanChart | null;
if (fanLoaderDemo) {
  let fanLoads = 0;
  // One 5–95 band, whole-thousand labels, and an explicit divider date.
  fanLoaderDemo.percentiles = [5, 50, 95];
  fanLoaderDemo.valueFormat = (value) => `$${Math.round(value / 1000).toLocaleString("en-US")}k`;
  fanLoaderDemo.now = fanDemoMonth(0);
  fanLoaderDemo.loader = async (signal) => {
    await new Promise((resolve) => setTimeout(resolve, 250));
    if (signal.aborted) return [];
    return fanDemoSeries(1000, 100 + fanLoads, { percentiles: [5, 50, 95] }).slice(1, 3);
  };
  fanLoaderDemo.addEventListener("fan-chart-load", () => {
    fanLoads += 1;
    document.getElementById("fan-chart-loads")!.textContent = `Loads: ${fanLoads}`;
  });
  document.getElementById("fan-chart-refresh")!.addEventListener("click", () => void fanLoaderDemo.refresh());
  document.getElementById("fan-chart-poll")!.addEventListener("change", (event) => {
    fanLoaderDemo.refreshInterval = (event.target as HTMLInputElement).checked ? 5 : 0;
  });
}

const fanNumericDemo = document.getElementById("fan-chart-numeric-demo") as FanChart | null;
if (fanNumericDemo) {
  // The monthly demo total, resampled to one point per year of age (observed 30–35, projected 36–65).
  const [total] = fanDemoSeries(1500, 7, { goal: 1_000_000, samples: true });
  const startAge = 30;
  const yearly = <T,>(points: T[], offset: number) => points.filter((_, i) => i % 12 === offset);
  fanNumericDemo.series = [
    {
      ...total,
      actual: yearly(total.actual!, 0).map((p, i) => ({ date: startAge + i, value: p.value })),
      projection: yearly(total.projection!, 11).map((p, i) => ({ ...p, date: startAge + 6 + i })),
      samples: total.samples!.map((run) => yearly(run, 11)),
    },
  ];
  fanNumericDemo.goal = { value: 1_000_000, label: "Goal" };
  fanNumericDemo.events = [{ date: 62, label: "Retire" }];
  document.getElementById("fan-chart-x-type")!.addEventListener("change", (event) => {
    fanNumericDemo.xType = (event.target as HTMLSelectElement).value as FanChart["xType"];
  });
  document.getElementById("fan-chart-x-reverse")!.addEventListener("change", (event) => {
    fanNumericDemo.xReverse = (event.target as HTMLInputElement).checked;
  });
  document.getElementById("fan-chart-x-domain")!.addEventListener("change", (event) => {
    fanNumericDemo.xDomain = (event.target as HTMLInputElement).checked ? [30, 45] : null;
  });
  document.getElementById("fan-chart-x-format")!.addEventListener("change", (event) => {
    fanNumericDemo.xFormat = (event.target as HTMLInputElement).checked ? (age) => `Age ${Math.round(age)}` : null;
  });
}

const fanTableDemo = document.getElementById("fan-table-demo") as FanTable | null;
if (fanTableDemo) {
  fanTableDemo.series = fanDemoSeries(1500, 1, { goal: 1_000_000 });
  fanTableDemo.goal = { value: 1_000_000, label: "Goal" };
  fanTableDemo.events = [
    { date: fanDemoMonth(72), label: "House" },
    { date: fanDemoMonth(168), label: "College" },
    { date: fanDemoMonth(300), label: "Retirement" },
  ];
  document.getElementById("fan-table-interval")!.addEventListener("change", (event) => {
    fanTableDemo.interval = (event.target as HTMLSelectElement).value as FanTableInterval;
  });
  document.getElementById("fan-table-compact")!.addEventListener("change", (event) => {
    fanTableDemo.compact = (event.target as HTMLInputElement).checked;
  });
  document.getElementById("fan-table-locale")!.addEventListener("change", (event) => {
    [fanTableDemo.locale, fanTableDemo.currency] = (event.target as HTMLSelectElement).value.split("|");
  });
  const columns = document.getElementById("fan-table-columns")!;
  columns.addEventListener("change", () => {
    const checked = [...columns.querySelectorAll<HTMLInputElement>("input:checked")].map((input) => input.value);
    fanTableDemo.visible = checked;
  });
}

// floating-text
const floatingDemo = document.getElementById("floating-text-demo") as FloatingText;
document.getElementById("floating-text-count")!.addEventListener("change", (event) => {
  floatingDemo.floatCount = Number((event.target as HTMLSelectElement).value);
});
document.getElementById("floating-text-lift")!.addEventListener("input", (event) => {
  floatingDemo.lift = Number((event.target as HTMLInputElement).value);
});
document.getElementById("floating-text-input")!.addEventListener("input", (event) => {
  floatingDemo.textContent = (event.target as HTMLInputElement).value;
});

// pixel-fire
const pixelFireDemo = document.getElementById("pixel-fire-demo") as PixelFire;
const pixelFireIntensity = document.getElementById("pixel-fire-intensity") as HTMLInputElement;
const pixelFireSize = document.getElementById("pixel-fire-size") as HTMLSelectElement;
const pixelFirePageToggle = document.getElementById("pixel-fire-page-toggle") as HTMLButtonElement;
let pageFire: PixelFire | undefined;
pixelFireIntensity.addEventListener("input", () => {
  pixelFireDemo.intensity = Number(pixelFireIntensity.value);
  if (pageFire) pageFire.intensity = pixelFireDemo.intensity;
});
pixelFireSize.addEventListener("change", () => {
  pixelFireDemo.pixelSize = Number(pixelFireSize.value);
  if (pageFire) pageFire.pixelSize = pixelFireDemo.pixelSize;
});
pixelFirePageToggle.addEventListener("click", () => {
  if (pageFire) {
    pageFire.remove();
    pageFire = undefined;
  } else {
    pageFire = document.createElement("pixel-fire");
    pageFire.dataset.testid = "pixel-fire-page";
    pageFire.intensity = pixelFireDemo.intensity;
    pageFire.pixelSize = pixelFireDemo.pixelSize;
    document.body.appendChild(pageFire);
  }
  pixelFirePageToggle.setAttribute("aria-pressed", String(Boolean(pageFire)));
  pixelFirePageToggle.textContent = pageFire ? "Put out the page fire" : "Set the page on fire";
});

// photo-gallery
const galleryDemo = document.getElementById("photo-gallery-demo") as PhotoGallery;
const galleryStatus = document.getElementById("gallery-status")!;
const galleryIndex = document.getElementById("gallery-current-index") as HTMLSelectElement;
const galleryCoast = document.getElementById("gallery-coast") as GalleryItem;
const galleryBridge = document.getElementById("gallery-bridge") as GalleryItem;
const galleryCliffs = document.getElementById("gallery-cliffs") as GalleryItem;
const galleryCoastMobile = document.getElementById("gallery-coast-mobile") as GalleryItemVariant;
galleryCoast.src = new URL("./assets/photo-gallery/coast-landscape.jpg", import.meta.url).href;
galleryBridge.src = new URL("./assets/photo-gallery/golden-gate.jpg", import.meta.url).href;
galleryCliffs.src = new URL("./assets/photo-gallery/coast-portrait.jpg", import.meta.url).href;
galleryCoastMobile.srcset = new URL("./assets/photo-gallery/coast-portrait.jpg", import.meta.url).href;

document.getElementById("gallery-show-controls")?.addEventListener("change", (event) => {
  galleryDemo.showControls = (event.target as HTMLInputElement).checked;
});
document.getElementById("gallery-show-counter")?.addEventListener("change", (event) => {
  galleryDemo.showCounter = (event.target as HTMLInputElement).checked;
});
document.getElementById("gallery-show-indicators")?.addEventListener("change", (event) => {
  galleryDemo.showIndicators = (event.target as HTMLInputElement).checked;
});
document.getElementById("gallery-autoplay")?.addEventListener("change", (event) => {
  galleryDemo.delay = (event.target as HTMLInputElement).checked ? 4000 : 0;
});
document.getElementById("gallery-show-autoplay-control")?.addEventListener("change", (event) => {
  galleryDemo.showAutoplayControl = (event.target as HTMLInputElement).checked;
});
galleryIndex?.addEventListener("change", () => {
  galleryDemo.currentIndex = Number(galleryIndex.value);
});
document.getElementById("gallery-aspect-ratio")?.addEventListener("change", (event) => {
  galleryDemo.aspectRatio = (event.target as HTMLSelectElement).value;
});
document.getElementById("gallery-object-fit")?.addEventListener("change", (event) => {
  galleryDemo.objectFit = (event.target as HTMLSelectElement).value as PhotoGalleryObjectFit;
});
galleryDemo?.addEventListener("slide-change", (event) => {
  const detail = (event as CustomEvent<PhotoGallerySlideChangeDetail>).detail;
  galleryIndex.value = String(detail.currentIndex);
  galleryStatus.textContent = `Showing image ${detail.currentIndex + 1} of 3 (${detail.reason})`;
});

// roman-numeral
const romanInput = document.getElementById("roman-input") as HTMLInputElement;
const romanOutput = document.getElementById("roman-output") as RomanNumeral;
romanInput?.addEventListener("input", () => {
  romanOutput.value = Number(romanInput.value);
});

// confirm-dialog
const confirmDemo = document.getElementById("confirm-demo") as ConfirmDialog;
const confirmCount = document.getElementById("confirm-count")!;
const cancelCount = document.getElementById("cancel-count")!;
let confirms = 0;
let cancels = 0;
document.getElementById("confirm-open")?.addEventListener("click", () => {
  confirmDemo.open = true;
});
confirmDemo?.addEventListener("confirm", () => {
  confirms += 1;
  confirmCount.textContent = String(confirms);
  confirmDemo.open = false;
});
confirmDemo?.addEventListener("cancel", () => {
  cancels += 1;
  cancelCount.textContent = String(cancels);
  confirmDemo.open = false;
});

const confirmDemoSm = document.getElementById("confirm-demo-sm") as ConfirmDialog;
document.getElementById("confirm-open-sm")?.addEventListener("click", () => {
  confirmDemoSm.open = true;
});
confirmDemoSm?.addEventListener("confirm", () => {
  confirmDemoSm.open = false;
});
confirmDemoSm?.addEventListener("cancel", () => {
  confirmDemoSm.open = false;
});

// modal-dialog
const modalDemo = document.getElementById("modal-demo") as ModalDialog;
document.getElementById("modal-open")?.addEventListener("click", () => {
  modalDemo.open = true;
});
modalDemo?.addEventListener("panel-close", () => {
  modalDemo.open = false;
});
const modalLgDemo = document.getElementById("modal-lg-demo") as ModalDialog;
document.getElementById("modal-lg-open")?.addEventListener("click", () => {
  modalLgDemo.open = true;
});
modalLgDemo?.addEventListener("panel-close", () => {
  modalLgDemo.open = false;
});
const modalFullscreenDemo = document.getElementById("modal-fullscreen-demo") as ModalDialog;
document.getElementById("modal-fullscreen-open")?.addEventListener("click", () => {
  modalFullscreenDemo.open = true;
});
modalFullscreenDemo?.addEventListener("panel-close", () => {
  modalFullscreenDemo.open = false;
});

// toast-notification
document.getElementById("toast-success")?.addEventListener("click", () => notifySuccess("Saved successfully"));
document.getElementById("toast-error")?.addEventListener("click", () => notifyError("Something went wrong"));
document.getElementById("toast-info")?.addEventListener("click", () => notifyInfo("Heads up: new listings nearby"));
document
  .getElementById("toast-warning")
  ?.addEventListener("click", () =>
    notifyWarning("Listing expires soon", "This listing will be archived in 3 days unless renewed."),
  );
document
  .getElementById("toast-description")
  ?.addEventListener("click", () =>
    notifySuccess("Listing published", "Your listing is now visible to buyers in this area."),
  );

// scroll-to-bottom (window instance + container-target instance, log clicks)
const scrollBottomContainer = document.getElementById("scroll-bottom-container") as HTMLElement;
const scrollBottomContainerBtn = document.getElementById("scroll-bottom-container-btn") as HTMLElement & {
  target: HTMLElement | null;
};
if (scrollBottomContainerBtn) scrollBottomContainerBtn.target = scrollBottomContainer;
const scrollBottomLog = document.getElementById("scroll-bottom-log")!;
document.getElementById("scroll-bottom-window")?.addEventListener("scroll-to-bottom-triggered", () => {
  scrollBottomLog.textContent = "scroll-to-bottom-triggered: window";
});
scrollBottomContainerBtn?.addEventListener("scroll-to-bottom-triggered", () => {
  scrollBottomLog.textContent = "scroll-to-bottom-triggered: container";
});

// scroll-to-top (window instance + container-target instance, log clicks)
const scrollTopContainer = document.getElementById("scroll-top-container") as HTMLElement;
const scrollTopContainerBtn = document.getElementById("scroll-top-container-btn") as HTMLElement & {
  target: HTMLElement | null;
};
if (scrollTopContainerBtn) scrollTopContainerBtn.target = scrollTopContainer;
const scrollTopLog = document.getElementById("scroll-top-log")!;
document.getElementById("scroll-top-window")?.addEventListener("scroll-to-top-triggered", () => {
  scrollTopLog.textContent = "scroll-to-top-triggered: window";
});
scrollTopContainerBtn?.addEventListener("scroll-to-top-triggered", () => {
  scrollTopLog.textContent = "scroll-to-top-triggered: container";
});
// Start the container-target scroll-to-top demo scrolled down so its button
// is visible without requiring the reviewer to scroll the container first.
if (scrollTopContainer) scrollTopContainer.scrollTop = scrollTopContainer.scrollHeight;

// slide-panel
const panelDemo = document.getElementById("panel-demo") as SlidePanel;
document.getElementById("panel-open")?.addEventListener("click", () => {
  panelDemo.open = true;
});
panelDemo?.addEventListener("panel-close", () => {
  panelDemo.open = false;
});

// copy-link-button
const copyStatus = document.getElementById("copy-status")!;
document.getElementById("copy-demo")?.addEventListener("copy-success", () => {
  copyStatus.textContent = "Copied!";
});
document.getElementById("copy-demo")?.addEventListener("copy-error", () => {
  copyStatus.textContent = "Copy failed";
});

// relative-time
const relativeInput = document.getElementById("relative-input") as HTMLInputElement;
const relativeOutput = document.getElementById("relative-output") as RelativeTime;
function updateRelativeTime() {
  const hours = Number(relativeInput.value) || 0;
  const date = new Date(Date.now() - hours * 60 * 60 * 1000);
  relativeOutput.datetime = date.toISOString();
}
relativeInput?.addEventListener("input", updateRelativeTime);
updateRelativeTime();

// distance-value
const milesInput = document.getElementById("distance-miles-input") as HTMLInputElement;
const milesOutput = document.getElementById("distance-miles-output") as DistanceValue;
milesInput?.addEventListener("input", () => {
  milesOutput.miles = Number(milesInput.value);
});
const milesLongInput = document.getElementById("distance-miles-long-input") as HTMLInputElement;
const milesLongOutput = document.getElementById("distance-miles-long-output") as DistanceValue;
milesLongInput?.addEventListener("input", () => {
  milesLongOutput.miles = Number(milesLongInput.value);
});

// price-history-chart
const priceHistoryDemo = document.getElementById("price-history-demo") as PriceHistoryChart;
if (priceHistoryDemo) {
  priceHistoryDemo.history = [
    { date: "2023-01-15", price: 620000, eventType: "Listed" },
    { date: "2023-04-02", price: 635000, eventType: "Price change" },
    { date: "2023-08-20", price: 645000, eventType: "Price change" },
    { date: "2024-01-10", price: 660000, eventType: "Relisted" },
    { date: "2024-06-05", price: 680000, eventType: "Sold" },
  ];
}

// distribution-chart
const distributionDemo = document.getElementById("distribution-demo") as DistributionChart;
if (distributionDemo) {
  distributionDemo.values = [{ label: "", value: 1450 }];
  // Set after the fetch shim above is installed, since setting `metric` as an
  // HTML attribute would trigger the element's fetch during upgrade — before
  // this module's own body (and its fetch shim) has run.
  distributionDemo.metric = "sqft";
}

// percent-bar-chart (toggle mode/orientation on the primary demo instance)
const percentBarDemo = document.getElementById("percent-bar-demo") as PercentBarChart;
if (percentBarDemo) {
  percentBarDemo.groups = [
    { key: "white", label: "White", value: 45.2, color: "#4f46e5" },
    { key: "asian", label: "Asian", value: 28.1, color: "#0d9488" },
    { key: "hispanic", label: "Hispanic", value: 18.4, color: "#d97706" },
    { key: "other", label: "Other", value: 8.3, color: "#e11d48" },
  ];
}
const percentBarModeToggle = document.getElementById("percent-bar-mode-toggle") as HTMLButtonElement;
percentBarModeToggle?.addEventListener("click", () => {
  if (!percentBarDemo) return;
  percentBarDemo.mode = percentBarDemo.mode === "percent" ? "value" : "percent";
  percentBarModeToggle.textContent = `Mode: ${percentBarDemo.mode}`;
});
const percentBarOrientationToggle = document.getElementById(
  "percent-bar-orientation-toggle",
) as HTMLButtonElement;
percentBarOrientationToggle?.addEventListener("click", () => {
  if (!percentBarDemo) return;
  percentBarDemo.orientation = percentBarDemo.orientation === "horizontal" ? "vertical" : "horizontal";
  percentBarOrientationToggle.textContent = `Orientation: ${percentBarDemo.orientation}`;
});

// percent-bar-chart (mode="value" + orientation="vertical", custom valueFormat)
const percentBarValueDemo = document.getElementById("percent-bar-value-demo") as PercentBarChart;
if (percentBarValueDemo) {
  percentBarValueDemo.groups = [
    { key: "q1", label: "Q1", value: 42000, color: "#4f46e5" },
    { key: "q2", label: "Q2", value: 58500, color: "#0d9488" },
    { key: "q3", label: "Q3", value: 39750, color: "#d97706" },
    { key: "q4", label: "Q4", value: 71200, color: "#e11d48" },
  ];
  percentBarValueDemo.valueFormat = (value) => `$${Math.round(value / 1000)}k`;
}

// weight-bar-chart
const weightBarDemo = document.getElementById("weight-bar-demo") as WeightBarChart;
function randomWeights() {
  const raw = [Math.random(), Math.random(), Math.random()];
  const sum = raw.reduce((a, b) => a + b, 0);
  const [price, schools, commute] = raw.map((v) => v / sum);
  return [
    { id: "price", label: "Price", value: price },
    { id: "schools", label: "Schools", value: schools },
    { id: "commute", label: "Commute", value: commute },
  ];
}
if (weightBarDemo) {
  weightBarDemo.items = randomWeights();
}
document.getElementById("weight-shuffle")?.addEventListener("click", () => {
  weightBarDemo.items = randomWeights();
});

// address-autocomplete
const addressSelected = document.getElementById("address-selected")!;
const addressSuggestions = [
  { address: "1 Infinite Loop, Cupertino, CA", lat: 37.3318, lng: -122.0312 },
  { address: "1600 Amphitheatre Parkway, Mountain View, CA", lat: 37.4224, lng: -122.084 },
  { address: "1600 Pennsylvania Ave NW, Washington, DC", lat: 38.8977, lng: -77.0365 },
  { address: "10 Downing Street, London", lat: 51.5034, lng: -0.1276 },
  { address: "350 Fifth Avenue, New York, NY", lat: 40.7484, lng: -73.9857 },
];
const addressDemo = document.getElementById("address-demo") as HTMLElement & {
  suggestions: { address: string; lat: number; lng: number }[];
};
if (addressDemo) {
  addressDemo.suggestions = addressSuggestions;
}
addressDemo?.addEventListener("address-select", (e) => {
  const detail = (e as CustomEvent).detail;
  addressSelected.textContent = `Selected: ${detail.address} (${detail.lat}, ${detail.lng})`;
});

// auto-scroll (append entries, wire the pinned-change "jump to latest" affordance)
const autoScrollDemo = document.getElementById("auto-scroll-demo") as AutoScroll;
const autoScrollTimeline = document.getElementById("auto-scroll-timeline")!;
const autoScrollJump = document.getElementById("auto-scroll-jump") as HTMLButtonElement;
let autoScrollMessageCount = 3;
document.getElementById("auto-scroll-add")?.addEventListener("click", () => {
  autoScrollMessageCount += 1;
  const entry = document.createElement("timeline-entry");
  entry.dataset.testid = `auto-scroll-e${autoScrollMessageCount}`;
  const headline = document.createElement("span");
  headline.slot = "headline";
  headline.textContent = "Progress";
  entry.append(headline, `Step ${autoScrollMessageCount - 1} complete.`);
  autoScrollTimeline.append(entry);
});
autoScrollDemo?.addEventListener("pinned-change", (e) => {
  const pinned = (e as CustomEvent<{ pinned: boolean }>).detail.pinned;
  autoScrollJump.hidden = pinned;
});
autoScrollJump?.addEventListener("click", () => {
  autoScrollDemo?.scrollToBottom();
});

// autocomplete-input
const autocompleteSelected = document.getElementById("autocomplete-selected")!;
const autocompleteDemo = document.getElementById("autocomplete-demo") as AutocompleteInput | null;
if (autocompleteDemo) {
  autocompleteDemo.options = [
    { key: "ts", value: "TypeScript", icon: iconGlobeAlt(14), description: "Typed superset of JavaScript" },
    { key: "js", value: "JavaScript", icon: iconGlobeAlt(14), description: "The language of the web" },
    { key: "py", value: "Python", icon: iconCodeBracketSquare(14), description: "Batteries-included scripting" },
    { key: "java", value: "Java", icon: iconServer(14), description: "Runs on the JVM" },
    { key: "go", value: "Go", icon: iconServer(14) },
    { key: "rs", value: "Rust", icon: iconCpuChip(14), description: "Memory safety without a garbage collector" },
  ];
}
document.getElementById("autocomplete-select-rust")?.addEventListener("click", () => {
  if (!autocompleteDemo) return;
  autocompleteDemo.value = "Rust";
  autocompleteDemo.selectedKey = "rs";
});
autocompleteDemo?.addEventListener("option-select", (e) => {
  const detail = (e as CustomEvent).detail;
  autocompleteSelected.textContent = `Selected: ${detail.value} (key: ${detail.key})`;
});
// API mode: a static JSON file stands in for the endpoint, so it returns
// every service whatever is typed. Its options name their icons.
const autocompleteEndpoint = document.getElementById("autocomplete-endpoint-demo") as AutocompleteInput;
autocompleteEndpoint.endpoint = new URL("./assets/autocomplete/services.json", import.meta.url).href;
autocompleteEndpoint.icons = { service: iconServer, library: iconBookOpen, package: iconCube };
autocompleteEndpoint.optionIcon = () => iconQuestionMarkCircle(14);
document.getElementById("autocomplete-endpoint-select")?.addEventListener("click", () => {
  autocompleteEndpoint.selectedKey = "checkout";
  autocompleteEndpoint.value = "checkout-api";
});
(document.getElementById("autocomplete-autofill-demo") as AutocompleteInput).options = [
  { key: "ada", value: "ada.lovelace" },
  { key: "grace", value: "grace.hopper" },
];
document.getElementById("autocomplete-form")?.addEventListener("submit", (e) => {
  e.preventDefault();
  const formValue = new FormData(e.target as HTMLFormElement).get("language");
  autocompleteSelected.textContent = `Submitted form value: ${formValue}`;
});

// progress-bar (advance the primary demo bar; wraps back to 0 at max)
const progressDemo = document.getElementById("progress-demo") as ProgressBar;
document.getElementById("progress-advance")?.addEventListener("click", () => {
  if (!progressDemo) return;
  const next = progressDemo.value >= progressDemo.max ? 0 : progressDemo.value + 1;
  progressDemo.value = next;
  progressDemo.label = `Question ${next} out of ${progressDemo.max}`;
});

// radio-cards
const radioCardsDemo = document.getElementById("radio-cards-demo") as RadioCards;
const radioCardsSelected = document.getElementById("radio-cards-selected")!;
if (radioCardsDemo) {
  radioCardsDemo.options = [
    { value: "simple", label: "Simple", description: "Quick-ranking view" },
    { value: "detailed", label: "Detailed", description: "Every section and layer" },
  ];
  radioCardsDemo.value = "simple";
  radioCardsSelected.textContent = "simple";
}
radioCardsDemo?.addEventListener("change", (e) => {
  radioCardsSelected.textContent = (e as CustomEvent).detail.value;
});
document.getElementById("radio-cards-reset")?.addEventListener("click", () => {
  if (!radioCardsDemo) return;
  radioCardsDemo.value = "";
  radioCardsSelected.textContent = "";
});

const radioCardsVertical = document.getElementById("radio-cards-vertical") as RadioCards;
if (radioCardsVertical) {
  radioCardsVertical.options = [
    { value: "a", label: "Option A", description: "First choice" },
    { value: "b", label: "Option B", description: "Second choice" },
    { value: "c", label: "Option C", description: "Third choice" },
  ];
}

const radioCardsHorizontal = document.getElementById("radio-cards-horizontal") as RadioCards;
if (radioCardsHorizontal) {
  radioCardsHorizontal.options = [
    { value: "schools", label: "Schools", description: "School quality" },
    { value: "nightlife", label: "Nightlife", description: "Bars and restaurants" },
  ];
}

const radioCardsMixedFull = document.getElementById("radio-cards-mixed-full") as RadioCards;
if (radioCardsMixedFull) {
  radioCardsMixedFull.options = [
    { value: "schools", label: "Schools", description: "School quality" },
    { value: "nightlife", label: "Nightlife", description: "Bars and restaurants" },
    { value: "tie", label: "Equally important", fullWidth: true },
  ];
}

// radio-pills
const radioPillsDemo = document.getElementById("radio-pills-demo") as RadioPills;
const radioPillsSelected = document.getElementById("radio-pills-selected")!;
if (radioPillsDemo) {
  radioPillsDemo.options = [
    { value: "light", label: "Light" },
    { value: "streets", label: "Streets" },
    { value: "outdoors", label: "Outdoors" },
    { value: "satellite", label: "Satellite" },
  ];
  radioPillsDemo.value = "light";
  radioPillsSelected.textContent = "light";
}
radioPillsDemo?.addEventListener("change", (e) => {
  radioPillsSelected.textContent = (e as CustomEvent).detail.value;
});

// range-slider (value readout + form submission)
const rangeSliderDemo = document.getElementById("range-slider-demo") as RangeSlider;
const rangeSliderValue = document.getElementById("range-slider-value")!;
rangeSliderDemo?.addEventListener("input", (e) => {
  rangeSliderValue.textContent = `${(e as CustomEvent<{ value: number }>).detail.value.toLocaleString()} ft`;
});

const rangeSliderForm = document.getElementById("range-slider-form") as HTMLFormElement;
const rangeSliderFormLog = document.getElementById("range-slider-form-log")!;
rangeSliderForm?.addEventListener("submit", (e) => {
  e.preventDefault();
  const data = new FormData(rangeSliderForm);
  rangeSliderFormLog.textContent = `submitted volume=${data.get("volume")}`;
});

// button-group
const buttonGroupDemo = document.getElementById("button-group-demo") as ButtonGroup;
const buttonGroupSelected = document.getElementById("button-group-selected")!;
if (buttonGroupDemo) {
  buttonGroupDemo.options = [
    { value: "list", label: "List" },
    { value: "kanban", label: "Kanban" },
    { value: "calendar", label: "Calendar" },
  ];
  buttonGroupDemo.value = "list";
  buttonGroupSelected.textContent = "list";
}
buttonGroupDemo?.addEventListener("change", (e) => {
  buttonGroupSelected.textContent = (e as CustomEvent).detail.value;
});

const buttonGroupIconOnly = document.getElementById("button-group-icon-only") as ButtonGroup;
const buttonGroupIconOnlySelected = document.getElementById("button-group-icon-only-selected")!;
if (buttonGroupIconOnly) {
  buttonGroupIconOnly.options = [
    { value: "list", label: "List", icon: iconListBullet() },
    { value: "kanban", label: "Kanban", icon: iconSquares2x2() },
  ];
  buttonGroupIconOnly.value = "list";
  buttonGroupIconOnlySelected.textContent = "list";
}
buttonGroupIconOnly?.addEventListener("change", (e) => {
  buttonGroupIconOnlySelected.textContent = (e as CustomEvent).detail.value;
});

const buttonGroupSm = document.getElementById("button-group-sm") as ButtonGroup;
if (buttonGroupSm) {
  buttonGroupSm.options = [
    { value: "list", label: "List" },
    { value: "kanban", label: "Kanban" },
  ];
  buttonGroupSm.value = "list";
}

// ui-button (form-associated submit)
document.getElementById("button-form")?.addEventListener("submit", (e) => {
  e.preventDefault();
  const note = new FormData(e.target as HTMLFormElement).get("note");
  document.getElementById("button-form-result")!.textContent = `Submitted: ${note}`;
});

// ui-button (`ai` ring toggled on/off, to compare an AI button against the
// plain one it decorates — the modifier is additive, so every other property
// stays untouched).
document.getElementById("button-ai-toggle")?.addEventListener("click", () => {
  for (const id of ["button-ai", "button-ai-secondary", "button-ai-busy"]) {
    const button = document.getElementById(id) as UiButton | null;
    if (button) button.ai = !button.ai;
  }
});

// map-pin (highlighted toggle)
const pinHighlightDemo = document.getElementById("pin-highlight-demo") as MapPin;
document.getElementById("pin-highlight-toggle")?.addEventListener("click", () => {
  if (pinHighlightDemo) pinHighlightDemo.highlighted = !pinHighlightDemo.highlighted;
});

// map-circle (highlighted toggle)
const circleHighlightDemo = document.getElementById("circle-highlight-demo") as MapCircle;
document.getElementById("circle-highlight-toggle")?.addEventListener("click", () => {
  if (circleHighlightDemo) circleHighlightDemo.highlighted = !circleHighlightDemo.highlighted;
});

// mapbox-map (token-gated: needs VITE_MAPBOX_TOKEN to actually render)
const mapboxMapDemo = document.getElementById("mapbox-map-demo") as MapboxMap;
const mapboxMapStatus = document.getElementById("mapbox-map-status")!;
const mapboxToken = (import.meta as unknown as { env?: Record<string, string> }).env?.VITE_MAPBOX_TOKEN;
if (mapboxMapDemo) {
  if (mapboxToken) {
    mapboxMapDemo.accessToken = mapboxToken;
    mapboxMapDemo.center = [-122.42, 37.77];
    mapboxMapDemo.zoom = 10;
    mapboxMapDemo.addEventListener("map-ready", () => {
      mapboxMapStatus.textContent = "map-ready fired — mapboxgl.Map instance available via e.detail.map.";
    });
  } else {
    mapboxMapStatus.textContent = "Set VITE_MAPBOX_TOKEN in the playground's .env to see a live map here.";
  }
}

// markdown-editor (seed a sample doc with YAML front matter)
const markdownEditorDemo = document.getElementById("markdown-editor-demo") as MarkdownEditor;
if (markdownEditorDemo) {
  markdownEditorDemo.value = [
    "---",
    "title: Weekly status",
    "author: Ada Lovelace",
    "tags: [engineering, updates]",
    "---",
    "",
    "# Weekly status",
    "",
    "Shipped **markdown-editor** this week, switch to Preview to see it rendered.",
  ].join("\n");
}

// tab-bar (log the active tab's value on change)
const tabBarLog = document.getElementById("tab-bar-log");
const tabBarDemo = document.getElementById("tab-bar-demo") as TabBar;
tabBarDemo?.addEventListener("change", (e) => {
  const { value } = (e as CustomEvent<TabChangeDetail>).detail;
  if (tabBarLog) tabBarLog.textContent = `Active tab: ${value}`;
});

// markdown-view
const markdownViewDemo = document.getElementById("markdown-view-demo") as MarkdownView;
if (markdownViewDemo) {
  markdownViewDemo.markdown = [
    "## Release notes",
    "",
    "- Added **markdown-view**, a sanitized markdown renderer",
    "- Fixed a table alignment bug",
    "- Untrusted input is always sanitized: `<script>alert(1)</script>` is stripped",
    "",
    "```ts",
    "const el = document.querySelector(\"markdown-view\");",
    "el.markdown = \"# Hello\";",
    "```",
    "",
    "| Component | Status |",
    "| --- | --- |",
    "| markdown-view | New |",
    "| button-group | Updated |",
    "",
    "> See the [changelog](#markdown-view) for details.",
  ].join("\n");
}

// status-banner (exercise the icon property and the actions slot)
const bannerWarning = document.getElementById("banner-warning") as StatusBanner | null;
if (bannerWarning) bannerWarning.icon = iconArrowPath(14);
const bannerInfo = document.getElementById("banner-info") as StatusBanner | null;
if (bannerInfo) bannerInfo.icon = iconInfo(14);
document.getElementById("banner-reload")?.addEventListener("click", () => {
  if (bannerInfo) bannerInfo.textContent = "Reloaded.";
});

// ui-admonition (exercise the icon property and the actions slot's primary ui-button)
const admonitionInfo = document.getElementById("admonition-info") as UiAdmonition | null;
if (admonitionInfo) admonitionInfo.icon = iconInfo(18);
const admonitionWarning = document.getElementById("admonition-warning") as UiAdmonition | null;
if (admonitionWarning) admonitionWarning.icon = iconExclamationTriangle(18);
const admonitionDanger = document.getElementById("admonition-danger") as UiAdmonition | null;
if (admonitionDanger) admonitionDanger.icon = iconExclamationCircle(18);
document.getElementById("admonition-cta")?.addEventListener("click", () => {
  if (admonitionInfo) admonitionInfo.textContent = "Thanks — quiz started.";
});

// stat-meter (randomize CPU/MEM readings; I/O stays unset to show the null state)
const meterCpu = document.getElementById("meter-cpu") as StatMeter;
const meterMem = document.getElementById("meter-mem") as StatMeter;
document.getElementById("meter-randomize")?.addEventListener("click", () => {
  if (meterCpu) meterCpu.percent = Math.round(Math.random() * 100);
  if (meterMem) meterMem.percent = Math.round(Math.random() * 100);
});

// editable-text (log committed changes)
const editableChangeLog = document.getElementById("editable-change-log")!;
for (const id of ["editable-title", "editable-description"]) {
  const el = document.getElementById(id) as EditableText;
  el?.addEventListener("change", (e) => {
    editableChangeLog.textContent = `${id}: ${(e as CustomEvent).detail.value}`;
  });
}

// live-timer (start both demo timers from "now" on click)
const timerSeconds = document.getElementById("timer-seconds") as LiveTimer;
const timerCompact = document.getElementById("timer-compact") as LiveTimer;
document.getElementById("timer-start")?.addEventListener("click", () => {
  const now = new Date().toISOString();
  if (timerSeconds) timerSeconds.since = now;
  if (timerCompact) timerCompact.since = now;
});

// countdown-timer (start both demo countdowns 10s out from "now" on click)
const countdownSeconds = document.getElementById("countdown-seconds") as CountdownTimer;
const countdownCompact = document.getElementById("countdown-compact") as CountdownTimer;
document.getElementById("countdown-start")?.addEventListener("click", () => {
  const tenSecondsOut = new Date(Date.now() + 10_000).toISOString();
  if (countdownSeconds) countdownSeconds.until = tenSecondsOut;
  if (countdownCompact) countdownCompact.until = tenSecondsOut;
});

// cron-schedule (echo every schedule change and its English description)
const cronOutput = document.getElementById("cron-output");
for (const id of ["cron-default", "cron-weekly", "cron-advanced", "cron-disabled"]) {
  const schedule = document.getElementById(id) as CronSchedule | null;
  schedule?.addEventListener("change", (e) => {
    const { value } = (e as CustomEvent<{ value: string }>).detail;
    if (cronOutput) cronOutput.textContent = `${id} → ${value} (${schedule.description})`;
  });
}

// load-more (simulate a fetch with setTimeout, reach the exhausted state)
const loadMoreList = document.getElementById("load-more-list") as HTMLUListElement;
let loadMoreItemCount = 3;

const loadMoreBottom = document.getElementById("load-more-bottom") as LoadMore;
let loadMoreBottomLoads = 0;
loadMoreBottom?.addEventListener("load-more", () => {
  loadMoreBottom.loading = true;
  setTimeout(() => {
    for (let i = 0; i < 2; i++) {
      loadMoreItemCount += 1;
      const li = document.createElement("li");
      li.textContent = `Item ${loadMoreItemCount}`;
      loadMoreList.append(li);
    }
    loadMoreBottom.loading = false;
    loadMoreBottomLoads += 1;
    if (loadMoreBottomLoads >= 2) loadMoreBottom.exhausted = true;
  }, 500);
});

const loadMoreTop = document.getElementById("load-more-top") as LoadMore;
loadMoreTop?.addEventListener("load-more", () => {
  loadMoreTop.loading = true;
  setTimeout(() => {
    const li = document.createElement("li");
    li.textContent = "Item 0 (older)";
    loadMoreList.prepend(li);
    loadMoreTop.loading = false;
    loadMoreTop.exhausted = true;
  }, 500);
});

// chat-message (log collapsible toggles)
const chatToggleLog = document.getElementById("chat-toggle-log")!;
for (const id of ["msg-tool", "msg-thinking"]) {
  const el = document.getElementById(id) as ChatMessage;
  el?.addEventListener("toggle", (e) => {
    chatToggleLog.textContent = `${id} collapsed: ${(e as CustomEvent).detail.collapsed}`;
  });
}

// chevron-panel (log toggle state)
const chevronDemo = document.getElementById("chevron-demo") as ChevronPanel;
const chevronToggleLog = document.getElementById("chevron-toggle-log")!;
chevronDemo?.addEventListener("toggle", (e) => {
  chevronToggleLog.textContent = `open: ${(e as CustomEvent<{ open: boolean }>).detail.open}`;
});

// ui-checkbox (log toggles, wire the indeterminate demo, log form submission)
const checkboxBasic = document.getElementById("checkbox-basic") as UiCheckbox;
const checkboxBasicLog = document.getElementById("checkbox-basic-log")!;
checkboxBasic?.addEventListener("change", (e) => {
  checkboxBasicLog.textContent = `checked: ${(e as CustomEvent<{ checked: boolean }>).detail.checked}`;
});

const checkboxIcon = document.getElementById("checkbox-icon") as UiCheckbox;
if (checkboxIcon) checkboxIcon.icon = iconListBullet(14);

const checkboxSlotted = document.getElementById("checkbox-slotted") as UiCheckbox;
const checkboxSlottedLog = document.getElementById("checkbox-slotted-log")!;
checkboxSlotted?.addEventListener("change", (e) => {
  checkboxSlottedLog.textContent = `checked: ${(e as CustomEvent<{ checked: boolean }>).detail.checked}`;
});

const checkboxIndeterminate = document.getElementById("checkbox-indeterminate") as UiCheckbox;
if (checkboxIndeterminate) checkboxIndeterminate.indeterminate = true;
document.getElementById("checkbox-indeterminate-toggle")?.addEventListener("click", () => {
  if (checkboxIndeterminate) checkboxIndeterminate.indeterminate = !checkboxIndeterminate.indeterminate;
});

const checkboxForm = document.getElementById("checkbox-form") as HTMLFormElement;
const checkboxFormLog = document.getElementById("checkbox-form-log")!;
checkboxForm?.addEventListener("submit", (e) => {
  e.preventDefault();
  const data = new FormData(checkboxForm);
  checkboxFormLog.textContent = `submitted terms=${data.get("terms") ?? "(unchecked)"}`;
});

// form-select (seed options, log picked changes)
const selectOptions = [
  { value: "backlog", label: "Backlog", icon: iconListBullet(14), iconSize: 14 },
  { value: "open", label: "Open" },
  { value: "in_progress", label: "In progress", icon: iconArrowPath(16), iconSize: 16 },
  { value: "review", label: "Needs review", icon: iconEye(18), iconSize: 18 },
  { value: "done", label: "Done", icon: iconCheckCircle(16), iconSize: 16 },
];
const selectState = document.getElementById("select-state") as FormSelect;
if (selectState) {
  selectState.options = selectOptions;
  selectState.value = "open";
}
const selectSearchable = document.getElementById("select-searchable") as FormSelect;
if (selectSearchable) {
  selectSearchable.options = selectOptions;
  selectSearchable.value = "open";
}
// form-field (compose form-select/ui-checkbox/autocomplete-input, toggle error)
const fieldSelect = document.getElementById("field-select") as FormSelect;
if (fieldSelect) {
  fieldSelect.options = selectOptions;
  fieldSelect.value = "open";
}
const fieldCheckboxWrap = document.getElementById("field-checkbox-wrap") as FormField;
document.getElementById("field-error-toggle")?.addEventListener("click", () => {
  if (!fieldCheckboxWrap) return;
  fieldCheckboxWrap.error = fieldCheckboxWrap.error ? "" : "You must accept to continue";
});
const fieldAutocomplete = document.getElementById("field-autocomplete") as HTMLElement & {
  options: { key: string; value: string }[];
};
if (fieldAutocomplete) {
  fieldAutocomplete.options = [
    { key: "ts", value: "TypeScript" },
    { key: "js", value: "JavaScript" },
    { key: "py", value: "Python" },
  ];
}
const fieldAddress = document.getElementById("field-address") as HTMLElement & {
  suggestions: { address: string; lat: number; lng: number }[];
};
if (fieldAddress) fieldAddress.suggestions = addressSuggestions;

const selectInline = document.getElementById("select-inline") as FormSelect;
if (selectInline) {
  selectInline.options = selectOptions;
  selectInline.value = "open";
}
const selectDisabled = document.getElementById("select-disabled") as FormSelect;
if (selectDisabled) {
  selectDisabled.options = [{ value: "locked", label: "Locked" }];
  selectDisabled.value = "locked";
}
const selectChangeLog = document.getElementById("select-change-log")!;
selectState?.addEventListener("change", (e) => {
  selectChangeLog.textContent = `select-state: ${(e as CustomEvent).detail.value}`;
});
const selectSearchableLog = document.getElementById("select-searchable-log")!;
selectSearchable?.addEventListener("change", (e) => {
  selectSearchableLog.textContent = `select-searchable: ${(e as CustomEvent).detail.value}`;
});

// multi-select (seed shared options, log change/submit, wire form reset)
const colorOptions: MultiSelectOption[] = [
  { value: "red", label: "Red", icon: iconCheckCircle(16), iconSize: 16 },
  { value: "green", label: "Green", icon: iconListBullet(16), iconSize: 16 },
  { value: "blue", label: "Blue", icon: iconEye(16), iconSize: 16 },
  { value: "amber", label: "Amber", icon: iconArrowPath(16), iconSize: 16 },
  { value: "violet", label: "Violet", icon: iconPencil(16), iconSize: 16 },
  { value: "gray", label: "Gray (disabled)", disabled: true },
];
const msChangeLog = document.getElementById("ms-change-log");
const seedMultiSelect = (id: string, values: string[]): MultiSelect | null => {
  const el = document.getElementById(id) as MultiSelect | null;
  if (!el) return null;
  el.options = colorOptions;
  el.values = values;
  el.addEventListener("change", (e) => {
    if (msChangeLog) {
      const picked = (e as CustomEvent<{ values: string[] }>).detail.values;
      msChangeLog.textContent = `${id}: [${picked.join(", ")}]`;
    }
  });
  return el;
};
seedMultiSelect("ms-dropdown", ["red", "blue"]);
seedMultiSelect("ms-searchable", ["green"]);
seedMultiSelect("ms-list", ["blue"]);
seedMultiSelect("ms-list-search", []);
seedMultiSelect("ms-inline", ["red"]);
seedMultiSelect("ms-required", ["red"]);
seedMultiSelect("ms-form-disabled", ["amber"]);
const msFormLog = document.getElementById("ms-form-log");
document.getElementById("ms-form")?.addEventListener("submit", (e) => {
  e.preventDefault();
  const values = new FormData(e.target as HTMLFormElement).getAll("colors");
  if (msFormLog) {
    msFormLog.textContent = values.length
      ? `Submitted colors (${values.length}): ${values.join(", ")}`
      : "Submitted with no colors selected.";
  }
});
document.getElementById("ms-form")?.addEventListener("reset", () => {
  if (msFormLog) msFormLog.textContent = "Form reset to defaults.";
});

// popover-panel
const popoverDemo = document.getElementById("popover-demo") as PopoverPanel;
document.getElementById("popover-open")?.addEventListener("click", () => {
  popoverDemo.open = true;
});
popoverDemo?.addEventListener("panel-close", () => {
  popoverDemo.open = false;
});

const popoverCenteredDemo = document.getElementById("popover-centered-demo") as PopoverPanel;
document.getElementById("popover-centered-open")?.addEventListener("click", () => {
  popoverCenteredDemo.open = true;
});
popoverCenteredDemo?.addEventListener("panel-close", () => {
  popoverCenteredDemo.open = false;
});

// drop-zone (log selection changes, rejections, and the submitted form data)
const dropZoneLog = document.getElementById("drop-zone-log")!;
for (const id of ["drop-zone-multi", "drop-zone-single"]) {
  const zone = document.getElementById(id) as DropZone | null;
  zone?.addEventListener("change", (e) => {
    const { files } = (e as CustomEvent<{ files: File[] }>).detail;
    dropZoneLog.textContent = `${id} change: ${files.map((f) => f.name).join(", ") || "(none)"}`;
  });
  zone?.addEventListener("files-reject", (e) => {
    const { rejected } = (e as CustomEvent<{ rejected: { file: File; reason: string }[] }>).detail;
    dropZoneLog.textContent = `${id} files-reject: ${rejected.map((r) => `${r.file.name} (${r.reason})`).join(", ")}`;
  });
}
document.getElementById("drop-zone-form")?.addEventListener("submit", (e) => {
  e.preventDefault();
  const files = new FormData(e.target as HTMLFormElement).getAll("attachments") as File[];
  dropZoneLog.textContent = `submit: attachments = ${files.map((f) => f.name).join(", ") || "(none)"}`;
});

// dropdown-button (seed options, log picked actions)
const dropdownResolve = document.getElementById("dropdown-resolve") as DropdownButton;
if (dropdownResolve) {
  dropdownResolve.options = [
    { value: "retry", label: "Retry" },
    { value: "close", label: "Close" },
    { value: "backlog", label: "Backlog" },
  ];
}
const dropdownSelectLog = document.getElementById("dropdown-select-log")!;
dropdownResolve?.addEventListener("select", (e) => {
  dropdownSelectLog.textContent = `dropdown-resolve: ${(e as CustomEvent).detail.value}`;
});
const dropdownTextIcon = document.getElementById("dropdown-text-icon") as DropdownButton;
if (dropdownTextIcon) {
  dropdownTextIcon.icon = iconArrowPath(16);
  dropdownTextIcon.options = [
    { value: "rerun", label: "Re-run" },
    { value: "delete", label: "Delete", danger: true },
  ];
  dropdownTextIcon.addEventListener("select", (e) => {
    dropdownSelectLog.textContent = `dropdown-text-icon: ${(e as CustomEvent).detail.value}`;
  });
}
const dropdownIcon = document.getElementById("dropdown-icon") as DropdownButton;
if (dropdownIcon) {
  dropdownIcon.icon = iconEllipsisVertical(16);
  dropdownIcon.options = [
    { value: "rename", label: "Rename" },
    { value: "delete", label: "Delete", danger: true },
  ];
  dropdownIcon.addEventListener("select", (e) => {
    dropdownSelectLog.textContent = `dropdown-icon: ${(e as CustomEvent).detail.value}`;
  });
}
const dropdownDisabled = document.getElementById("dropdown-disabled") as DropdownButton;
if (dropdownDisabled) {
  dropdownDisabled.options = [{ value: "x", label: "X" }];
}
const dropdownSm = document.getElementById("dropdown-sm") as DropdownButton;
if (dropdownSm) {
  dropdownSm.options = [
    { value: "retry", label: "Retry" },
    { value: "close", label: "Close" },
  ];
  dropdownSm.addEventListener("select", (e) => {
    dropdownSelectLog.textContent = `dropdown-sm: ${(e as CustomEvent).detail.value}`;
  });
}

// icon-button (wire an icon, log clicks)
const iconButtonEdit = document.getElementById("icon-button-edit") as IconButton;
const iconButtonClickLog = document.getElementById("icon-button-click-log")!;
if (iconButtonEdit) {
  iconButtonEdit.icon = iconPencil(16);
  iconButtonEdit.addEventListener("click", () => {
    iconButtonClickLog.textContent = "icon-button-edit: clicked";
  });
}
const iconButtonDisabled = document.getElementById("icon-button-disabled") as IconButton;
if (iconButtonDisabled) {
  iconButtonDisabled.icon = iconPencil(16);
}

// kanban-board (seed columns/cards, log moves and opens)
const kanbanDemo = document.getElementById("kanban-demo") as KanbanBoard;
const kanbanLog = document.getElementById("kanban-log");
if (kanbanDemo) {
  let kanbanColumns: KanbanColumnData[] = [
    {
      id: "todo",
      title: "To Do",
      cards: [
        {
          id: "c1",
          ticket: "PROJ-142",
          title: "Wire up auth callback",
          description: "Handle the OAuth redirect and persist the session token.",
          createdAt: "2026-07-18T09:12:00Z",
          updatedAt: "2026-07-21T14:03:00Z",
        },
        {
          id: "c2",
          ticket: "PROJ-148",
          title: "Empty-state illustration",
          description: "Design the illustration shown when a board has no cards.",
          createdAt: "2026-07-19T11:40:00Z",
          updatedAt: "2026-07-20T08:15:00Z",
        },
      ],
    },
    {
      id: "doing",
      title: "In Progress",
      cards: [
        {
          id: "c3",
          ticket: "PROJ-131",
          title: "Drag-and-drop reorder",
          description: "Support reordering cards within a column, not just across.",
          createdAt: "2026-07-15T16:22:00Z",
          updatedAt: "2026-07-22T10:05:00Z",
        },
      ],
    },
    {
      id: "done",
      title: "Done",
      cards: [
        {
          id: "c4",
          ticket: "PROJ-120",
          title: "Token audit",
          description: "Migrate every literal color onto a design token.",
          createdAt: "2026-07-10T13:00:00Z",
          updatedAt: "2026-07-17T09:30:00Z",
        },
      ],
    },
  ];
  kanbanDemo.columns = kanbanColumns;

  // Reference reducer: how a consumer applies a `card-move` to its own state.
  const applyKanbanMove = (
    columns: KanbanColumnData[],
    detail: { cardId: string; fromColumnId: string; toColumnId: string; toIndex: number },
  ): KanbanColumnData[] => {
    const next = columns.map((column) => ({ ...column, cards: [...column.cards] }));
    const from = next.find((column) => column.id === detail.fromColumnId);
    const to = next.find((column) => column.id === detail.toColumnId);
    if (!from || !to) return columns;
    const index = from.cards.findIndex((card) => card.id === detail.cardId);
    if (index < 0) return columns;
    const [card] = from.cards.splice(index, 1);
    to.cards.splice(Math.max(0, Math.min(detail.toIndex, to.cards.length)), 0, card);
    return next;
  };

  const kanbanManual = document.getElementById("kanban-manual") as HTMLInputElement | null;
  kanbanManual?.addEventListener("change", () => {
    kanbanDemo.manual = kanbanManual.checked;
    if (kanbanLog) {
      kanbanLog.textContent = kanbanManual.checked
        ? "Manual mode: the board waits for the simulated server to echo each move back."
        : "Optimistic mode: the board applies moves locally and emits card-move.";
    }
  });

  const kanbanReorderable = document.getElementById("kanban-reorderable") as HTMLInputElement | null;
  kanbanReorderable?.addEventListener("change", () => {
    kanbanDemo.reorderable = kanbanReorderable.checked;
    if (kanbanLog) {
      kanbanLog.textContent = kanbanReorderable.checked
        ? "Reordering within a column is on."
        : "Reordering within a column is off — cards can only move between columns.";
    }
  });

  kanbanDemo.addEventListener("card-move", (event) => {
    const detail = (event as CustomEvent).detail as {
      cardId: string;
      fromColumnId: string;
      toColumnId: string;
      toIndex: number;
    };
    // Keep our own copy in sync — this is the state a real app persists.
    kanbanColumns = applyKanbanMove(kanbanColumns, detail);
    if (kanbanLog) {
      kanbanLog.textContent = `card-move ${detail.cardId}: ${detail.fromColumnId} → ${detail.toColumnId} (index ${detail.toIndex})`;
    }
    // In manual mode the board didn't move the card; simulate an API write plus
    // a socket echo that assigns the authoritative state back to the board.
    if (kanbanDemo.manual) {
      window.setTimeout(() => {
        kanbanDemo.columns = kanbanColumns;
      }, 150);
    }
  });

  kanbanDemo.addEventListener("card-open", (event) => {
    const { cardId } = (event as CustomEvent).detail;
    if (kanbanLog) kanbanLog.textContent = `Opened ${cardId}`;
  });
}

// dag-graph (a small dependency graph: every kind, a muted node, a cycle, and optional edge labels and
// weights; every control and event wired)
const dagDemo = document.getElementById("dag-demo") as DagGraph | null;
if (dagDemo) {
  const dagKinds: Record<string, DagNodeKind> = {
    service: { label: "Service", icon: iconServer, color: "#4269d0" },
    library: { label: "Library", icon: iconBookOpen, color: "#3ca951" },
    package: { label: "External package", icon: iconCube, color: "#9498a0", dashed: true },
    unknown: { label: "Unknown", icon: iconQuestionMarkCircle, color: "#efb118" },
  };
  const dagCustomKinds: Record<string, DagNodeKind> = {
    service: { ...dagKinds.service, color: "#ff725c" },
    library: { ...dagKinds.library, color: "#a463f2" },
    package: { ...dagKinds.package, color: "#6cc5b0" },
    unknown: { ...dagKinds.unknown, color: "#9c6b4e" },
  };
  const dagNodes: DagNode[] = [
    { id: "api-gateway", label: "api-gateway", kind: "service" },
    { id: "billing-service", label: "billing-service", kind: "service" },
    { id: "auth-lib", label: "auth-lib", kind: "library" },
    { id: "http-utils", label: "http-utils", kind: "library" },
    { id: "config-lib", label: "config-lib", kind: "library" },
    { id: "metrics-lib", label: "metrics-lib", kind: "library" },
    { id: "legacy-tool", label: "legacy-tool (not collected)", kind: "unknown", muted: true },
    { id: "requests", label: "requests", kind: "package" },
    { id: "pyyaml", label: "pyyaml", kind: "package" },
    { id: "grpcio", label: "grpcio", kind: "package" },
    { id: "protobuf", label: "protobuf", kind: "package" },
  ];
  const dagEdges: DagEdge[] = [
    ["api-gateway", "auth-lib"],
    ["api-gateway", "http-utils"],
    ["api-gateway", "metrics-lib"],
    ["api-gateway", "legacy-tool"],
    ["billing-service", "auth-lib"],
    ["billing-service", "config-lib"],
    ["billing-service", "grpcio"],
    ["auth-lib", "http-utils"],
    ["auth-lib", "config-lib"],
    ["config-lib", "metrics-lib"],
    ["config-lib", "pyyaml"],
    ["metrics-lib", "auth-lib"],
    ["http-utils", "requests"],
    ["grpcio", "protobuf"],
  ].map(([source, target]) => ({
    source,
    target,
    ...(target === "legacy-tool" ? { muted: true, dashed: true } : {}),
  }));
  const dagCycle = ["auth-lib", "config-lib", "metrics-lib"];
  const dagCycleEdges = new Set(["auth-lib>config-lib", "config-lib>metrics-lib", "metrics-lib>auth-lib"]);
  // Version pins on the external-package edges, and import counts as weights.
  const dagEdgeLabels: Record<string, string> = {
    "http-utils>requests": "^2.31",
    "config-lib>pyyaml": "~=6.0",
    "billing-service>grpcio": ">=1.60",
    "grpcio>protobuf": ">=4.21",
  };
  const dagEdgeWeights: Record<string, number> = {
    "api-gateway>auth-lib": 42,
    "api-gateway>http-utils": 18,
    "api-gateway>metrics-lib": 6,
    "api-gateway>legacy-tool": 1,
    "billing-service>auth-lib": 24,
    "billing-service>config-lib": 9,
    "billing-service>grpcio": 30,
    "auth-lib>http-utils": 12,
    "auth-lib>config-lib": 4,
    "config-lib>metrics-lib": 3,
    "config-lib>pyyaml": 2,
    "metrics-lib>auth-lib": 1,
    "http-utils>requests": 15,
    "grpcio>protobuf": 8,
  };
  const dagState = { cycle: false, labels: false, weights: false };
  const applyDagEdges = (): void => {
    dagDemo.nodes = dagNodes.map((node) => ({
      ...node,
      highlighted: dagState.cycle && dagCycle.includes(node.id),
    }));
    dagDemo.edges = dagEdges.map((edge) => {
      const key = `${edge.source}>${edge.target}`;
      return {
        ...edge,
        highlighted: dagState.cycle && dagCycleEdges.has(key),
        label: dagState.labels ? dagEdgeLabels[key] : undefined,
        weight: dagState.weights ? dagEdgeWeights[key] : undefined,
      };
    });
  };
  dagDemo.kinds = dagKinds;
  applyDagEdges();

  const dagOutput = document.getElementById("dag-output");
  dagDemo.addEventListener("node-select", (e) => {
    if (dagOutput) dagOutput.textContent = (e as CustomEvent<{ id: string }>).detail.id;
  });

  const dagDirectionOutput = document.getElementById("dag-direction-output");
  dagDemo.addEventListener("direction-change", (e) => {
    if (dagDirectionOutput) dagDirectionOutput.textContent = (e as CustomEvent<{ direction: string }>).detail.direction;
  });
  const dagControls = [...document.querySelectorAll<UiCheckbox>("ui-checkbox.dag-control")];
  for (const checkbox of dagControls) {
    checkbox.addEventListener("change", () => {
      dagDemo.controls = dagControls
        .filter((control) => control.checked)
        .map((control) => control.dataset.control)
        .join(" ");
    });
  }
  document.getElementById("dag-static")?.addEventListener("change", (e) => {
    dagDemo.isStatic = (e as CustomEvent<{ checked: boolean }>).detail.checked;
  });
  for (const [id, key] of [["dag-cycle", "cycle"], ["dag-labels", "labels"], ["dag-weights", "weights"]] as const) {
    document.getElementById(id)?.addEventListener("change", (e) => {
      dagState[key] = (e as CustomEvent<{ checked: boolean }>).detail.checked;
      applyDagEdges();
    });
  }
  document.getElementById("dag-colors")?.addEventListener("change", (e) => {
    const custom = (e as CustomEvent<{ checked: boolean }>).detail.checked;
    dagDemo.kinds = custom ? dagCustomKinds : dagKinds;
    dagDemo.style.setProperty("--dag-selected-color", custom ? "#ff8ab7" : "");
    dagDemo.style.setProperty("--dag-edge-color", custom ? "#4269d0" : "");
  });
}

// dag-graph-3d (a service call graph: weighted traffic, a muted node, a retry cycle, and a highlightable path)
const dag3d = document.getElementById("dag3d-demo") as DagGraph3d | null;
if (dag3d) {
  dag3d.kinds = {
    edge: { icon: iconGlobeAlt, color: "#ff725c" },
    service: { icon: iconServer, color: "#4269d0" },
    store: { icon: iconCube, color: "#3ca951" },
    external: { icon: iconLink, color: "#9498a0" },
    unknown: { icon: iconQuestionMarkCircle, color: "#efb118" },
  };
  const dag3dNodes: DagNode[] = [
    ["edge-proxy", "edge"],
    ["api-gateway", "service"],
    ["static-assets", "store"],
    ["auth", "service"],
    ["search", "service"],
    ["checkout", "service"],
    ["recommendations", "service"],
    ["ranking", "service"],
    ["payments", "service"],
    ["inventory", "service"],
    ["fraud-check", "service"],
    ["user-db", "store"],
    ["search-index", "store"],
    ["feature-store", "store"],
    ["ledger-db", "store"],
    ["inventory-db", "store"],
    ["payment-provider", "external"],
  ].map(([id, kind]) => ({ id, label: id, kind }));
  dag3dNodes.push({ id: "legacy-reports", label: "legacy-reports (not instrumented)", kind: "unknown", muted: true });
  const dag3dEdges: [string, string, number][] = [
    ["edge-proxy", "api-gateway", 100],
    ["edge-proxy", "static-assets", 40],
    ["api-gateway", "auth", 30],
    ["api-gateway", "search", 45],
    ["api-gateway", "checkout", 15],
    ["api-gateway", "recommendations", 25],
    ["api-gateway", "legacy-reports", 2],
    ["auth", "user-db", 30],
    ["search", "ranking", 35],
    ["search", "search-index", 45],
    ["ranking", "feature-store", 35],
    ["recommendations", "feature-store", 20],
    ["recommendations", "ranking", 10],
    ["checkout", "payments", 15],
    ["checkout", "inventory", 12],
    ["payments", "fraud-check", 15],
    ["payments", "ledger-db", 15],
    ["payments", "payment-provider", 12],
    ["payment-provider", "payments", 3],
    ["fraud-check", "feature-store", 8],
    ["inventory", "inventory-db", 12],
  ];
  const dag3dPath = ["edge-proxy", "api-gateway", "checkout", "payments", "ledger-db"];
  const dag3dState = { weights: true, highlight: false };
  const applyDag3d = (): void => {
    const onPath = (id: string) => dag3dState.highlight && dag3dPath.includes(id);
    dag3d.nodes = dag3dNodes.map((node) => ({ ...node, highlighted: onPath(node.id) }));
    dag3d.edges = dag3dEdges.map(([source, target, weight]) => ({
      source,
      target,
      weight: dag3dState.weights ? weight : undefined,
      highlighted: onPath(source) && dag3dPath[dag3dPath.indexOf(source) + 1] === target,
    }));
  };
  applyDag3d();
  dag3d.addEventListener("node-select", (e) => {
    const output = document.getElementById("dag3d-output");
    if (output) output.textContent = (e as CustomEvent<{ id: string }>).detail.id;
  });
  dag3d.addEventListener("view-change", (e) => {
    const output = document.getElementById("dag3d-view-output");
    if (output) output.textContent = (e as CustomEvent<{ view: string }>).detail.view;
  });
  const dag3dRate = document.getElementById("dag3d-rate") as HTMLInputElement | null;
  dag3dRate?.addEventListener("input", () => {
    dag3d.rate = Number(dag3dRate.value);
    const output = document.getElementById("dag3d-rate-output");
    if (output) output.textContent = dag3dRate.value;
  });
  const dag3dSpeed = document.getElementById("dag3d-speed") as HTMLInputElement | null;
  dag3dSpeed?.addEventListener("input", () => {
    dag3d.speed = Number(dag3dSpeed.value);
    const output = document.getElementById("dag3d-speed-output");
    if (output) output.textContent = `${dag3dSpeed.value}\u00d7`;
  });
  for (const [id, key] of [["dag3d-weights", "weights"], ["dag3d-highlight", "highlight"]] as const) {
    document.getElementById(id)?.addEventListener("change", (e) => {
      dag3dState[key] = (e as CustomEvent<{ checked: boolean }>).detail.checked;
      applyDag3d();
    });
  }
  document.getElementById("dag3d-paused")?.addEventListener("change", (e) => {
    dag3d.paused = (e as CustomEvent<{ checked: boolean }>).detail.checked;
  });
  document.getElementById("dag3d-hide-pins")?.addEventListener("change", (e) => {
    dag3d.hidePins = (e as CustomEvent<{ checked: boolean }>).detail.checked;
  });
  document.getElementById("dag3d-static")?.addEventListener("change", (e) => {
    dag3d.isStatic = (e as CustomEvent<{ checked: boolean }>).detail.checked;
  });
  const dag3dControls = [...document.querySelectorAll<UiCheckbox>("ui-checkbox.dag3d-control")];
  for (const checkbox of dag3dControls) {
    checkbox.addEventListener("change", () => {
      dag3d.controls = dag3dControls
        .filter((control) => control.checked)
        .map((control) => control.dataset.control)
        .join(" ");
    });
  }
}

// ui-tooltip (toggle disabled on every demo tooltip)
document.getElementById("tooltip-disabled")?.addEventListener("change", (e) => {
  const disabled = (e as CustomEvent<{ checked: boolean }>).detail.checked;
  for (const tooltip of document.querySelectorAll<UiTooltip>("ui-tooltip.tooltip-demo")) tooltip.disabled = disabled;
});

// kind-icon (the dag-graph kinds; toggle labels and size)
const kindIcons = [...document.querySelectorAll<KindIcon>("kind-icon.kind-icon-demo")];
const kindIconKinds: Record<string, KindIconStyle> = {
  service: { label: "Service", icon: iconServer, color: "#4269d0" },
  library: { label: "Library", icon: iconBookOpen, color: "#3ca951" },
  package: { label: "External package", icon: iconCube, color: "#9498a0" },
  unknown: { label: "Unknown", icon: iconQuestionMarkCircle, color: "#efb118" },
};
for (const icon of kindIcons) icon.kinds = kindIconKinds;
document.getElementById("kind-icon-labels")?.addEventListener("change", (e) => {
  const checked = (e as CustomEvent<{ checked: boolean }>).detail.checked;
  for (const icon of kindIcons) if (icon.classList.contains("kind-icon-labeled")) icon.showLabel = checked;
});
document.getElementById("kind-icon-large")?.addEventListener("change", (e) => {
  const size = (e as CustomEvent<{ checked: boolean }>).detail.checked ? 18 : 14;
  for (const icon of kindIcons) icon.size = size;
});

// data-table (seed columns/rows, wire a row-click destination)
const tableTasks = document.getElementById("table-tasks") as DataTable;
if (tableTasks) {
  tableTasks.columns = [
    { key: "title", label: "Title" },
    { key: "state", label: "State" },
  ];
  tableTasks.rows = [
    { id: "tsk_1", title: "Write onboarding docs", state: "Backlog" },
    { id: "tsk_2", title: "Fix the login bug", state: "Done" },
  ];
  tableTasks.rowHref = (row) => `#${(row as { id: string }).id}`;
}
const tablePackages = document.getElementById("table-packages") as DataTable | null;
if (tablePackages) {
  tablePackages.columns = [
    { key: "name", label: "Package", icon: iconCube(14) },
    { key: "direct", label: "Direct", icon: iconArrowLongRight(14), align: "end" },
    { key: "total", label: "Total", icon: iconArrowLongRight(14), align: "end" },
  ];
  tablePackages.rows = [
    { name: "requests", direct: 312, total: 1204 },
    { name: "attrs", direct: 9, total: 87 },
    { name: "six", direct: 41, total: 2391 },
  ];
}

// tile-grid
const gridFiles = document.getElementById("grid-files") as TileGrid;
if (gridFiles) {
  gridFiles.items = [
    { id: "fil_1", name: "notes.txt" },
    { id: "fil_2", name: "photo.jpg" },
  ];
  gridFiles.renderTile = (item) => (item as { name: string }).name;
  gridFiles.itemHref = (item) => `#${(item as { id: string }).id}`;
}

// tree-view
const treeFiles = document.getElementById("tree-files") as TreeView;
if (treeFiles) {
  treeFiles.nodes = [
    {
      id: "docs",
      label: "docs",
      children: [{ id: "fil_1", label: "notes.txt", data: { id: "fil_1" } }],
    },
    { id: "fil_2", label: "readme.md", data: { id: "fil_2" } },
  ] satisfies TreeNode[];
  treeFiles.renderNode = (node) => (node as TreeNode).label;
  treeFiles.addEventListener("node-click", (e) => {
    const detail = (e as CustomEvent<{ id: string; data: unknown }>).detail;
    location.hash = `#${(detail.data as { id: string }).id}`;
  });
}

const treeLines = document.getElementById("tree-lines") as TreeView;
if (treeLines) {
  treeLines.nodes = [
    {
      id: "src",
      label: "src",
      children: [
        {
          id: "components",
          label: "components",
          children: [
            { id: "button.ts", label: "button.ts", data: { id: "button.ts" } },
            { id: "tree.ts", label: "tree.ts", data: { id: "tree.ts" } },
          ],
        },
        { id: "index.ts", label: "index.ts", data: { id: "index.ts" } },
      ],
    },
    { id: "readme.md", label: "README.md", data: { id: "readme.md" } },
  ] satisfies TreeNode[];
  treeLines.renderNode = (node) => (node as TreeNode).label;
}

// calendar-day
const calendarDaySelect = document.getElementById("calendar-day-select") as HTMLInputElement | null;
const calendarDayDemo = document.getElementById("calendar-day-demo") as CalendarDay | null;
calendarDaySelect?.addEventListener("change", () => {
  if (calendarDayDemo && calendarDaySelect.value) calendarDayDemo.date = calendarDaySelect.value;
});
function shiftCalendarDay(days: number): void {
  if (!calendarDayDemo) return;
  const [year, month, day] = calendarDayDemo.date.split("-").map(Number);
  const shifted = new Date(year, month - 1, day + days);
  const iso = `${shifted.getFullYear()}-${String(shifted.getMonth() + 1).padStart(2, "0")}-${String(shifted.getDate()).padStart(2, "0")}`;
  calendarDayDemo.date = iso;
  if (calendarDaySelect) calendarDaySelect.value = iso;
}
document.querySelector('[data-testid="calendar-day-prev"]')?.addEventListener("click", () => shiftCalendarDay(-1));
document.querySelector('[data-testid="calendar-day-next"]')?.addEventListener("click", () => shiftCalendarDay(1));

// calendar-day multi-day row — as many <calendar-day> as the user wants, side by side, auto-scrolling
// once they overflow the container (today on the left, ascending dates to the right). Each column's
// floor width comes from calendar-day's own configurable `min-width` property.
const calendarDayRow = document.getElementById("calendar-day-row") as HTMLDivElement | null;
const calendarDayRowCountLabel = document.getElementById("calendar-day-row-count") as HTMLSpanElement | null;
const calendarDayRowWidthLabel = document.getElementById("calendar-day-row-width") as HTMLSpanElement | null;
const CALENDAR_DAY_ROW_SAMPLE_ENTRIES = [
  { label: "Team sync", start: "09:00", end: "09:30", color: "info", location: "Room A" },
  { label: "Design review", start: "13:00", end: "14:00", color: "primary", location: "" },
] as const;
let calendarDayRowCount = 3;
let calendarDayRowWidthRem = 20;

function renderCalendarDayRow(): void {
  if (!calendarDayRow) return;
  calendarDayRow.replaceChildren();
  for (let i = 0; i < calendarDayRowCount; i++) {
    const iso = toIsoDate(addDays(new Date(), i));
    const day = document.createElement("calendar-day") as CalendarDay;
    day.date = iso;
    day.timeMarker = true;
    day.minWidth = `${calendarDayRowWidthRem}rem`;
    day.style.flexShrink = "0";
    day.dataset.testid = "calendar-day-row-item";
    for (const sample of CALENDAR_DAY_ROW_SAMPLE_ENTRIES) {
      const entry = document.createElement("calendar-entry");
      entry.setAttribute("start", `${iso}T${sample.start}`);
      entry.setAttribute("end", `${iso}T${sample.end}`);
      entry.setAttribute("label", sample.label);
      entry.setAttribute("color", sample.color);
      if (sample.location) {
        const location = document.createElement("span");
        location.slot = "location";
        location.textContent = sample.location;
        entry.appendChild(location);
      }
      day.appendChild(entry);
    }
    calendarDayRow.appendChild(day);
  }
  if (calendarDayRowCountLabel) calendarDayRowCountLabel.textContent = String(calendarDayRowCount);
  if (calendarDayRowWidthLabel) calendarDayRowWidthLabel.textContent = `${calendarDayRowWidthRem}rem`;
}
document.querySelector('[data-testid="calendar-day-row-dec"]')?.addEventListener("click", () => {
  calendarDayRowCount = Math.max(1, calendarDayRowCount - 1);
  renderCalendarDayRow();
});
document.querySelector('[data-testid="calendar-day-row-inc"]')?.addEventListener("click", () => {
  calendarDayRowCount = Math.min(10, calendarDayRowCount + 1);
  renderCalendarDayRow();
});
document.querySelector('[data-testid="calendar-day-row-width-dec"]')?.addEventListener("click", () => {
  calendarDayRowWidthRem = Math.max(12, calendarDayRowWidthRem - 2);
  renderCalendarDayRow();
});
document.querySelector('[data-testid="calendar-day-row-width-inc"]')?.addEventListener("click", () => {
  calendarDayRowWidthRem = Math.min(32, calendarDayRowWidthRem + 2);
  renderCalendarDayRow();
});
renderCalendarDayRow();

// calendar-month
const calendarMonthDemo = document.getElementById("calendar-month-demo") as CalendarMonth | null;
function shiftCalendarMonth(months: number): void {
  if (!calendarMonthDemo) return;
  const zeroBased = calendarMonthDemo.month - 1 + months;
  const year = calendarMonthDemo.year + Math.floor(zeroBased / 12);
  const month = ((zeroBased % 12) + 12) % 12;
  calendarMonthDemo.year = year;
  calendarMonthDemo.month = month + 1;
}
document.querySelector('[data-testid="calendar-month-prev"]')?.addEventListener("click", () => shiftCalendarMonth(-1));
document.querySelector('[data-testid="calendar-month-next"]')?.addEventListener("click", () => shiftCalendarMonth(1));

// calendar-week
const calendarWeekSelect = document.getElementById("calendar-week-select") as HTMLInputElement | null;
const calendarWeekDemo = document.getElementById("calendar-week-demo") as CalendarWeek | null;
calendarWeekSelect?.addEventListener("change", () => {
  if (calendarWeekDemo && calendarWeekSelect.value) calendarWeekDemo.date = calendarWeekSelect.value;
});
function shiftCalendarWeek(days: number): void {
  if (!calendarWeekDemo) return;
  const [year, month, day] = calendarWeekDemo.date.split("-").map(Number);
  const shifted = new Date(year, month - 1, day + days);
  const iso = `${shifted.getFullYear()}-${String(shifted.getMonth() + 1).padStart(2, "0")}-${String(shifted.getDate()).padStart(2, "0")}`;
  calendarWeekDemo.date = iso;
  if (calendarWeekSelect) calendarWeekSelect.value = iso;
}
document.querySelector('[data-testid="calendar-week-prev"]')?.addEventListener("click", () => shiftCalendarWeek(-7));
document.querySelector('[data-testid="calendar-week-next"]')?.addEventListener("click", () => shiftCalendarWeek(7));

// calendar-year
const calendarYearSelect = document.getElementById("calendar-year-select") as HTMLSelectElement | null;
const calendarYearDemo = document.getElementById("calendar-year-demo") as CalendarYear | null;
calendarYearSelect?.addEventListener("change", () => {
  if (calendarYearDemo) calendarYearDemo.year = Number(calendarYearSelect.value);
});

// Active nav link highlighting.
const sections = Array.from(document.querySelectorAll("main section[id]"));
const navLinks = new Map(
  Array.from(document.querySelectorAll<HTMLAnchorElement>(".demo-nav a")).map((a) => [a.getAttribute("href")?.slice(1), a]),
);
const observer = new IntersectionObserver(
  (entries) => {
    for (const entry of entries) {
      const link = navLinks.get(entry.target.id);
      if (!link) continue;
      link.classList.toggle("active", entry.isIntersecting);
    }
  },
  { rootMargin: "-10% 0px -70% 0px" },
);
for (const section of sections) observer.observe(section);

// Playground-only theme picker — live-previews the shipped `data-theme`
// mechanism against the real token maps in src/tokens.ts, the same ones
// generate-tokens-css.mjs reads, so the preview can't drift from what
// dist/tokens.css ships. The values have to come from somewhere: the
// playground imports component *sources*, never the built package, so it never
// loads dist/tokens.css and the [data-theme] rules in it aren't present here.
//
// This replaced a separate "button style" picker that toggled a demo-only
// data-button-style attribute against a hand-mirrored copy of the gradient
// theme in demo/demo.css. That copy had drifted into a different tuning
// entirely (indigo-500->700 rather than the shipped ->600, white->slate-200
// secondaries rather than slate-50->100), so the playground was advertising a
// gradient no consumer could actually get.
//
// The values are applied as inline custom properties, which outrank every
// stylesheet — so switching back to Default has to remove each one rather than
// just dropping the attribute. The attribute is still set alongside them, so
// anything keying off [data-theme] behaves as it would in a real consumer.
const THEME_KEY = "theme";
const THEMES: Record<string, Record<string, string>> = {
  default: {},
  gradient: gradientTokenValues,
  metro: metroTokenValues,
  blueprint: blueprintTokenValues,
  "developer-dark": developerDarkTokenValues,
  "developer-light": developerLightTokenValues,
};

const applyTheme = (name: string) => {
  const { style, dataset } = document.documentElement;
  for (const values of Object.values(THEMES)) {
    for (const property of Object.keys(values)) style.removeProperty(property);
  }
  for (const [property, value] of Object.entries(THEMES[name] ?? {})) {
    style.setProperty(property, value);
  }
  if (name === "default") delete dataset.theme;
  else dataset.theme = name;
};

// The theme also lives in the URL so a playground link can carry the theme it
// was viewed in. It goes in the query string rather than the hash, because the
// hash is already the section anchor — ?theme=blueprint#button-group has to
// keep working as "this component, in this theme".
const THEME_PARAM = "theme";

/** Resolves a theme name to a known one, so a typo or a stale link falls back rather than half-applying. */
const resolveTheme = (name: string | null): string | null =>
  name !== null && Object.hasOwn(THEMES, name) ? name : null;

/**
 * Writes the current theme to the URL without touching the history stack.
 *
 * replaceState, not pushState: switching themes is adjusting a view control,
 * not navigating, and pushing would bury the previous page under one back-step
 * per switch. The hash is preserved so the reader stays on their section, and
 * the default theme drops the parameter entirely rather than pinning a
 * redundant ?theme=default.
 */
const syncThemeToUrl = (name: string) => {
  const url = new URL(window.location.href);
  if (name === "default") url.searchParams.delete(THEME_PARAM);
  else url.searchParams.set(THEME_PARAM, name);
  window.history.replaceState(window.history.state, "", url);
};

const themePicker = document.getElementById("theme-picker") as FormSelect | null;
if (themePicker) {
  themePicker.options = [
    { value: "default", label: "Default" },
    { value: "gradient", label: "Gradient" },
    { value: "metro", label: "Metro" },
    { value: "blueprint", label: "Blueprint" },
    { value: "developer-dark", label: "Developer Dark" },
    { value: "developer-light", label: "Developer Light" },
  ];
  // A theme in the link wins over the reader's own stored preference: the
  // whole point of sharing ?theme=... is that the recipient sees what the
  // sender saw. It is still persisted, so their next visit without a
  // parameter stays on it.
  const urlTheme = resolveTheme(new URL(window.location.href).searchParams.get(THEME_PARAM));
  const initialTheme = urlTheme ?? resolveTheme(localStorage.getItem(THEME_KEY)) ?? "default";
  themePicker.value = initialTheme;
  applyTheme(initialTheme);
  localStorage.setItem(THEME_KEY, initialTheme);
  syncThemeToUrl(initialTheme);
  themePicker.addEventListener("change", (e) => {
    const { value } = (e as CustomEvent<{ value: string }>).detail;
    applyTheme(value);
    localStorage.setItem(THEME_KEY, value);
    syncThemeToUrl(value);
  });
}

// Sidebar component filter: an autocomplete-input whose local options are the
// in-page component anchors. Picking one jumps to that section by hash — a
// fast "find a component" affordance rather than an in-place list filter.
const navFilter = document.getElementById("nav-filter") as AutocompleteInput | null;
if (navFilter) {
  const componentAnchors = Array.from(
    document.querySelectorAll<HTMLAnchorElement>('.demo-nav a[href^="#"]'),
  );
  navFilter.options = componentAnchors.map((a) => {
    const id = a.getAttribute("href")!.slice(1);
    return { key: id, value: a.textContent?.trim() ?? id };
  });
  navFilter.addEventListener("option-select", (e) => {
    const { key } = (e as CustomEvent<AutocompleteOption>).detail;
    location.hash = `#${key}`;
  });
}

// ---------------------------------------------------------------------------
// Layout components: action-bar, app-shell, app-sidebar, form-actions,
// page-header, pagination-nav, split-hero.
// ---------------------------------------------------------------------------

// app-shell — assembled dashboard: seed the table, toggle the detail column,
// and reflect the footer pager's page changes.
const appShellDemo = document.getElementById("app-shell-demo") as AppShell | null;
const appShellTable = document.getElementById("app-shell-table") as DataTable | null;
if (appShellTable) {
  appShellTable.columns = [
    { key: "name", label: "Name" },
    { key: "role", label: "Role" },
    { key: "status", label: "Status" },
  ];
  appShellTable.rows = [
    { id: "m1", name: "Ada Lovelace", role: "Owner", status: "Active" },
    { id: "m2", name: "Alan Turing", role: "Admin", status: "Active" },
    { id: "m3", name: "Grace Hopper", role: "Editor", status: "Invited" },
  ];
}
document.getElementById("app-shell-toggle-sidebar")?.addEventListener("click", () => {
  if (appShellDemo) appShellDemo.sidebarOpen = !appShellDemo.sidebarOpen;
});
const appShellToggleSidebarMode = document.getElementById("app-shell-toggle-sidebar-mode");
appShellToggleSidebarMode?.addEventListener("click", () => {
  if (!appShellDemo) return;
  appShellDemo.sidebarMode = appShellDemo.sidebarMode === "push" ? "overlay" : "push";
  appShellToggleSidebarMode.textContent =
    appShellDemo.sidebarMode === "push" ? "Switch to overlay mode" : "Switch to push mode";
});
const appShellToggleSidebarWidth = document.getElementById("app-shell-toggle-sidebar-width");
appShellToggleSidebarWidth?.addEventListener("click", () => {
  if (!appShellDemo) return;
  appShellDemo.sidebarWidth = appShellDemo.sidebarWidth === "icon" ? "full" : "icon";
  appShellToggleSidebarWidth.textContent =
    appShellDemo.sidebarWidth === "icon" ? "Show full labels" : "Show icon-only";
});
document.getElementById("app-shell-toggle-detail")?.addEventListener("click", () => {
  if (appShellDemo) appShellDemo.detailOpen = !appShellDemo.detailOpen;
});
const appShellToggleNoTopbar = document.getElementById("app-shell-toggle-no-topbar");
appShellToggleNoTopbar?.addEventListener("click", () => {
  if (!appShellDemo) return;
  appShellDemo.noTopbar = !appShellDemo.noTopbar;
  appShellToggleNoTopbar.textContent = appShellDemo.noTopbar ? "Show built-in topbar" : "Hide built-in topbar";
});
const appShellPager = document.getElementById("app-shell-pager") as PaginationNav | null;
appShellPager?.addEventListener("page-change", (event) => {
  const { page } = (event as CustomEvent<{ page: number }>).detail;
  if (appShellPager) appShellPager.currentPage = page;
});

const appShellDialogDemo = document.getElementById("app-shell-dialog-demo") as ModalDialog | null;
document.getElementById("app-shell-open-dialog")?.addEventListener("click", () => {
  if (appShellDialogDemo) appShellDialogDemo.open = true;
});
appShellDialogDemo?.addEventListener("panel-close", () => {
  if (appShellDialogDemo) appShellDialogDemo.open = false;
});

// app-sidebar — standalone: toggle rail mode and shrink the frame to the rail width.
const appSidebarDemo = document.getElementById("app-sidebar-demo") as AppSidebar | null;
const appSidebarFrame = document.getElementById("app-sidebar-frame");
const appSidebarToggle = document.getElementById("app-sidebar-toggle");
appSidebarToggle?.addEventListener("click", () => {
  if (!appSidebarDemo || !appSidebarFrame) return;
  appSidebarDemo.collapsed = !appSidebarDemo.collapsed;
  appSidebarFrame.style.width = appSidebarDemo.collapsed ? "3.5rem" : "16rem";
  appSidebarToggle.textContent = appSidebarDemo.collapsed ? "Expand" : "Collapse";
});

// split-hero — set the photo from a local demo asset, and let the toggle
// button clear/restore `src` to show the single-column fallback.
const splitHeroDemo = document.getElementById("split-hero-demo") as SplitHero | null;
const splitHeroPhoto = new URL("./assets/photo-gallery/golden-gate.jpg", import.meta.url).href;
if (splitHeroDemo) splitHeroDemo.src = splitHeroPhoto;
document.getElementById("split-hero-toggle-photo")?.addEventListener("click", () => {
  if (!splitHeroDemo) return;
  splitHeroDemo.src = splitHeroDemo.src ? "" : splitHeroPhoto;
});

// form-actions — report which action fired without navigating away.
const formActionsForm = document.getElementById("form-actions-form") as HTMLFormElement | null;
const formActionsStatus = document.getElementById("form-actions-status");
formActionsForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  if (formActionsStatus) formActionsStatus.textContent = "Saved (submit fired).";
});
document.getElementById("form-actions-cancel")?.addEventListener("click", () => {
  if (formActionsStatus) formActionsStatus.textContent = "Cancelled.";
});
document.getElementById("form-actions-delete")?.addEventListener("click", () => {
  if (formActionsStatus) formActionsStatus.textContent = "Delete requested.";
});

// pagination-nav — controlled: reflect the chosen page back onto the element.
const paginationDemo = document.getElementById("pagination-demo") as PaginationNav | null;
const paginationStatus = document.getElementById("pagination-status");
paginationDemo?.addEventListener("page-change", (event) => {
  const { page } = (event as CustomEvent<{ page: number }>).detail;
  if (!paginationDemo) return;
  paginationDemo.currentPage = page;
  if (paginationStatus) {
    paginationStatus.textContent = `On page ${page} of ${paginationDemo.totalPages}`;
  }
});

// timeline-container — set each entry's datetime relative to now so the
// relative-time labels ("30 seconds ago", "2 hours ago") stay sensible.
for (const entry of document.querySelectorAll<HTMLElement>("#timeline-demo timeline-entry[data-ago]")) {
  const agoSeconds = Number(entry.dataset.ago);
  (entry as HTMLElement & { datetime: string }).datetime = new Date(
    Date.now() - agoSeconds * 1000,
  ).toISOString();
}

// scroll-dots — controlled: the demo owns `active` and moves it in response to
// dot-select, exactly as a real page would alongside its own scrolling.
const scrollDotsItems = [
  "Introduction",
  "Freiburg",
  "Berkeley",
  "San Francisco",
  { label: "Credits", muted: true },
  { label: "Thank you", muted: true },
];
const scrollDotsRails = [
  document.getElementById("scroll-dots-demo") as ScrollDots | null,
  document.getElementById("scroll-dots-colored") as ScrollDots | null,
];
const scrollDotsStatus = document.querySelector<HTMLElement>('[data-testid="scroll-dots-active"]');
let scrollDotsActive = 0;

function setScrollDotsActive(index: number): void {
  scrollDotsActive = Math.min(Math.max(index, 0), scrollDotsItems.length - 1);
  for (const rail of scrollDotsRails) {
    if (rail) rail.active = scrollDotsActive;
  }
  if (scrollDotsStatus) {
    const item = scrollDotsItems[scrollDotsActive];
    const label = typeof item === "string" ? item : item.label;
    scrollDotsStatus.textContent = `Active: ${scrollDotsActive + 1} — ${label}`;
  }
}

for (const rail of scrollDotsRails) {
  if (!rail) continue;
  rail.items = scrollDotsItems;
  rail.addEventListener("dot-select", (event) => {
    setScrollDotsActive((event as CustomEvent<DotSelectDetail>).detail.index);
  });
}
if (scrollDotsRails.some(Boolean)) setScrollDotsActive(0);
document
  .getElementById("scroll-dots-prev")
  ?.addEventListener("click", () => setScrollDotsActive(scrollDotsActive - 1));
document
  .getElementById("scroll-dots-next")
  ?.addEventListener("click", () => setScrollDotsActive(scrollDotsActive + 1));

// fullscreen-button — one instance for the page and one scoped to a panel via
// `target`, with the shared state line driven by the fullscreen-change event.
const fullscreenScoped = document.getElementById("fullscreen-scoped") as FullscreenButton | null;
const fullscreenTarget = document.getElementById("fullscreen-target");
if (fullscreenScoped && fullscreenTarget) fullscreenScoped.target = fullscreenTarget;

const fullscreenState = document.querySelector<HTMLElement>('[data-testid="fullscreen-state"]');
for (const id of ["fullscreen-page", "fullscreen-scoped"]) {
  document.getElementById(id)?.addEventListener("fullscreen-change", (event) => {
    const { active } = (event as CustomEvent<FullscreenChangeDetail>).detail;
    if (fullscreenState) {
      fullscreenState.textContent = active ? "Fullscreen." : "Not fullscreen.";
    }
  });
}

// timeline-container — flip the alternating demo between both layouts so the
// left-edge and centered arrangements are both reachable by hand.
const timelineAlternating = document.getElementById(
  "timeline-alternating",
) as TimelineContainer | null;
document.getElementById("timeline-layout-toggle")?.addEventListener("click", () => {
  if (!timelineAlternating) return;
  timelineAlternating.layout = timelineAlternating.layout === "alternating" ? "left" : "alternating";
});

// audio-player — set the sample track's src via Vite's asset pipeline (so
// it's hashed/copied like photo-gallery's images) and log transport events.
const audioPlayerDemo = document.getElementById("audio-player-demo") as AudioPlayer | null;
const audioPlayerLog = document.getElementById("audio-player-log");
if (audioPlayerDemo) {
  audioPlayerDemo.src = new URL("./assets/audio-player/sample.mp3", import.meta.url).href;
}
for (const type of ["play", "pause", "ended"]) {
  audioPlayerDemo?.addEventListener(type, () => {
    if (audioPlayerLog) audioPlayerLog.textContent = type;
  });
}

// video-player — same asset-pipeline sourcing as audio-player above, plus a
// poster image; logs transport events fired by the demo clip.
const videoPlayerDemo = document.getElementById("video-player-demo") as VideoPlayer | null;
const videoPlayerLog = document.getElementById("video-player-log");
if (videoPlayerDemo) {
  videoPlayerDemo.src = new URL("./assets/video-player/sample.mp4", import.meta.url).href;
  videoPlayerDemo.poster = new URL("./assets/video-player/poster.jpg", import.meta.url).href;
}
for (const type of ["play", "pause", "ended"]) {
  videoPlayerDemo?.addEventListener(type, () => {
    if (videoPlayerLog) videoPlayerLog.textContent = type;
  });
}

// comment-composer — log the last submitted comment.
const commentComposerDemo = document.getElementById("comment-composer-demo") as CommentComposer | null;
const commentComposerLog = document.getElementById("comment-composer-log");
commentComposerDemo?.addEventListener("submit", (event) => {
  const { value } = (event as CustomEvent<{ value: string }>).detail;
  if (commentComposerLog) commentComposerLog.textContent = value;
});

// code-diff — seed the before/after listing; filename/stat are set as attributes in markup.
const codeDiffDemo = document.getElementById("code-diff-demo") as CodeDiff | null;
if (codeDiffDemo) {
  codeDiffDemo.lines = [
    { type: "del", text: "class CacheManager:" },
    { type: "del", text: "def __init__(self, ttl, maxsize): ..." },
    { type: "context", text: "" },
    { type: "add", text: "@lru_cache(maxsize=1000)" },
    { type: "add", text: "def fetch(...): ..." },
  ];
}

// stat-strip — seed the benchmark row of headline stats.
const statStripDemo = document.getElementById("stat-strip-demo") as StatStrip | null;
if (statStripDemo) {
  statStripDemo.items = [
    { value: "54%", label: "less code" },
    { value: "22%", label: "fewer tokens" },
    { value: "20%", label: "lower cost" },
    { value: "100%", label: "safety kept" },
  ];
}

// step-ladder — seed the prioritized fallback rungs.
const stepLadderDemo = document.getElementById("step-ladder-demo") as StepLadder | null;
if (stepLadderDemo) {
  stepLadderDemo.items = [
    { title: "Does this need to exist?", description: "Speculative need = skip it." },
    {
      title: "Already in this codebase?",
      description: "Reuse the helper, util, or pattern that already lives here.",
    },
    { title: "Does the standard library do it?", description: "Use it." },
  ];
}

// terminal-block — seed the install transcript.
const terminalBlockDemo = document.getElementById("terminal-block-demo") as TerminalBlock | null;
if (terminalBlockDemo) {
  terminalBlockDemo.lines = [
    { type: "comment", text: "# Claude Code" },
    { type: "prompt", text: "/plugin marketplace add example/example" },
    { type: "prompt", text: "/plugin install example@example" },
  ];
}

// vote-control — log each cast, switch, or withdrawal as the fired detail.
const voteControlDemo = document.getElementById("vote-control-demo") as VoteControl | null;
const voteControlLog = document.getElementById("vote-control-log");
voteControlDemo?.addEventListener("vote-change", (event) => {
  const { vote, value } = (event as CustomEvent<{ vote: "up" | "down" | null; value: number }>).detail;
  if (voteControlLog) voteControlLog.textContent = `vote=${vote ?? "none"}, value=${value}`;
});

// breadcrumb-nav — sample trails; log the activated crumb.
const breadcrumbItems = [
  { label: "Home", href: "#breadcrumb-nav" },
  { label: "Workspace", href: "#breadcrumb-nav" },
  { label: "Members" },
];
const breadcrumbDemo = document.getElementById("breadcrumb-nav-demo") as BreadcrumbNav | null;
if (breadcrumbDemo) breadcrumbDemo.items = breadcrumbItems;

const breadcrumbHeaderTrail = document.getElementById("breadcrumb-nav-header-trail") as BreadcrumbNav | null;
if (breadcrumbHeaderTrail) breadcrumbHeaderTrail.items = breadcrumbItems;

const breadcrumbCollapsed = document.getElementById("breadcrumb-nav-collapsed") as BreadcrumbNav | null;
if (breadcrumbCollapsed) {
  breadcrumbCollapsed.items = [
    { label: "Home", href: "#breadcrumb-nav" },
    { label: "Reports", href: "#breadcrumb-nav" },
    { label: "2026", href: "#breadcrumb-nav" },
    { label: "Q3", href: "#breadcrumb-nav" },
    { label: "September", href: "#breadcrumb-nav" },
    { label: "Summary" },
  ];
}

const breadcrumbLog = document.getElementById("breadcrumb-nav-log");
breadcrumbDemo?.addEventListener("breadcrumb-navigate", (event) => {
  const { item, index } = (event as CustomEvent<BreadcrumbNavigateDetail>).detail;
  if (breadcrumbLog) breadcrumbLog.textContent = `Navigated: ${item.label} (index ${index})`;
});

// spec-list — seed the data-driven sheet; the slotted variant is pure markup.
const specSheet = document.getElementById("spec-list-demo") as SpecList | null;
if (specSheet) {
  specSheet.items = [
    { label: "Material", value: "Anodized aluminum" },
    { label: "Weight", value: "1.2 kg" },
    { label: "Warranty", value: "2 years" },
  ];
}

// Dividers are turned off via the property: a `dividers="false"` attribute
// would still parse as a truthy Lit boolean.
const specSlotted = document.getElementById("spec-list-slotted") as SpecList | null;
if (specSlotted) specSlotted.dividers = false;

// heatmap-chart
const heatmapDemo = document.getElementById("heatmap-demo") as HeatmapChart | null;
if (heatmapDemo) {
  const cols = ["100%", "50%", "25%", "10%", "5%", "1%"];
  heatmapDemo.columns = cols;
  heatmapDemo.domain = [0, 0.25];
  heatmapDemo.valueFormat = (v) => `${Math.round(v * 100)}%`;
  heatmapDemo.rows = [
    {
      label: "GET /feed/updates",
      meta: 4210,
      cells: [
        0.02,
        0.03,
        0.05,
        0.08,
        0.13,
        { value: 0.21, marker: "*", note: "1 of 5 seeds had no training traces" },
      ],
    },
    {
      label: "GET /profile/summary",
      meta: 1940,
      cells: [0.03, 0.04, 0.06, 0.11, 0.17, 0.24],
    },
    {
      label: "GET /notifications/badge",
      meta: 980,
      cells: [0.01, 0.02, 0.04, 0.09, { value: 0.15, marker: "*", note: "20% of fits missing" }, null],
    },
    {
      label: "POST /messaging/send",
      meta: 410,
      cells: [0.04, 0.07, 0.12, 0.19, null, null],
    },
  ];
  const heatmapStatus = document.getElementById("heatmap-status");
  heatmapDemo.addEventListener("heatmap-column-select", (event) => {
    const { col, columnLabel } = (event as CustomEvent<{ col: number; columnLabel: string }>).detail;
    heatmapDemo.selectedColumn = col;
    if (heatmapStatus) heatmapStatus.textContent = `Selected column: ${columnLabel}`;
  });
  heatmapDemo.addEventListener("heatmap-cell-select", (event) => {
    const { row, col, rowLabel, columnLabel, value } = (
      event as CustomEvent<{ row: number; col: number; rowLabel: string; columnLabel: string; value: number | null }>
    ).detail;
    heatmapDemo.selectedColumn = col;
    heatmapDemo.selectedCell = { row, col };
    if (heatmapStatus) {
      heatmapStatus.textContent = `${rowLabel} @ ${columnLabel}: ${value === null ? "No data" : `${Math.round(value * 100)}%`}`;
    }
  });
  document.getElementById("heatmap-scheme")?.addEventListener("change", (event) => {
    const scheme = (event.target as HTMLSelectElement).value as HeatmapColorScheme;
    heatmapDemo.colorScheme = scheme;
    heatmapDemo.domain = scheme === "diverging" ? [-0.25, 0.25] : [0, 0.25];
  });
  document.getElementById("heatmap-values")?.addEventListener("change", (event) => {
    heatmapDemo.showValues = (event.target as HTMLInputElement).checked;
  });
  document.getElementById("heatmap-interactive")?.addEventListener("change", (event) => {
    heatmapDemo.interactive = (event.target as HTMLInputElement).checked;
  });
  document.getElementById("heatmap-tooltip")?.addEventListener("change", (event) => {
    heatmapDemo.tooltip = (event.target as HTMLInputElement).checked;
  });
}

// line-chart
const lineChartDemo = document.getElementById("line-chart-demo") as LineChart | null;
if (lineChartDemo) {
  const predictionBand = [
    { x: 0, low: 0, high: 0 },
    { x: 10, low: 3, high: 6 },
    { x: 25, low: 11, high: 17 },
    { x: 50, low: 29, high: 39 },
    { x: 75, low: 49, high: 62 },
    { x: 100, low: 67, high: 83 },
  ];
  const buildSeries = (withBand: boolean) => [
    {
      id: "truth",
      label: "Truth (replay)",
      points: [
        { x: 0, y: 0 },
        { x: 10, y: 4 },
        { x: 25, y: 12 },
        { x: 50, y: 31 },
        { x: 75, y: 54 },
        { x: 100, y: 78 },
      ],
    },
    {
      id: "prediction",
      label: "Prediction",
      points: [
        { x: 0, y: 0 },
        { x: 10, y: 5 },
        { x: 25, y: 14 },
        { x: 50, y: 34 },
        { x: 75, y: 55 },
        { x: 100, y: 75 },
      ],
      band: withBand ? predictionBand : undefined,
    },
    {
      id: "naive",
      label: "Naive (+delay)",
      dashed: true,
      points: [
        { x: 0, y: 0 },
        { x: 10, y: 10 },
        { x: 25, y: 25 },
        { x: 50, y: 50 },
        { x: 75, y: 75 },
        { x: 100, y: 100 },
      ],
    },
  ];
  lineChartDemo.references = [
    { axis: "diagonal", label: "Full pass-through" },
    { axis: "y", value: 50, label: "SLA budget (50 ms)", color: "var(--ui-danger, #dc2626)" },
  ];
  lineChartDemo.xFormat = (x) => `${Math.round(x)} ms`;
  lineChartDemo.yFormat = (y) => `${Math.round(y)} ms`;
  lineChartDemo.series = buildSeries(true);

  const lineSelected = document.getElementById("line-chart-selected");
  lineChartDemo.addEventListener("line-point-select", (event) => {
    const { x } = (event as CustomEvent<{ x: number }>).detail;
    lineChartDemo.selectedX = x;
    if (lineSelected) lineSelected.textContent = `Selected delay: ${Math.round(x)} ms`;
  });
  document.getElementById("line-chart-curve")?.addEventListener("change", (event) => {
    lineChartDemo.curve = (event.target as HTMLSelectElement).value as "linear" | "monotone";
  });
  document.getElementById("line-chart-points")?.addEventListener("change", (event) => {
    lineChartDemo.showPoints = (event.target as HTMLInputElement).checked;
  });
  document.getElementById("line-chart-band")?.addEventListener("change", (event) => {
    lineChartDemo.series = buildSeries((event.target as HTMLInputElement).checked);
  });
  document.getElementById("line-chart-interactive")?.addEventListener("change", (event) => {
    lineChartDemo.interactive = (event.target as HTMLInputElement).checked;
  });
  document.getElementById("line-chart-tooltip")?.addEventListener("change", (event) => {
    lineChartDemo.tooltip = (event.target as HTMLInputElement).checked;
  });
}

// scatter-chart
const scatterDemo = document.getElementById("scatter-demo") as ScatterChart | null;
if (scatterDemo) {
  const shares = ["100%", "50%", "20%", "5%"];
  const baseCases = [
    { id: "feed-25", label: "GET /feed", group: "+25 ms", truth: 12, drift: [1, 3, 6, 11], linked: true },
    { id: "feed-50", label: "GET /feed", group: "+50 ms", truth: 31, drift: [3, 6, 12, 22], linked: true },
    { id: "feed-100", label: "GET /feed", group: "+100 ms", truth: 78, drift: [-4, -9, -18, -32], linked: true },
    { id: "prof-25", label: "GET /profile", group: "+25 ms", truth: 8, drift: [-1, 2, 5, 9], linked: false },
    { id: "prof-50", label: "GET /profile", group: "+50 ms", truth: 24, drift: [2, -4, -9, -15], linked: true },
    { id: "prof-100", label: "GET /profile", group: "+100 ms", truth: 62, drift: [4, 9, 17, 29], linked: true },
    { id: "msg-25", label: "POST /msg", group: "+25 ms", truth: 19, drift: [0, -2, -6, -11], linked: false },
    { id: "msg-50", label: "POST /msg", group: "+50 ms", truth: 43, drift: [-2, 5, 11, 19], linked: false },
    { id: "msg-100", label: "POST /msg", group: "+100 ms", truth: 89, drift: [-3, -8, -14, -26], linked: true },
  ];
  const pointsAt = (shareIdx: number): ScatterPoint[] =>
    baseCases.map((c) => ({
      id: c.id,
      label: c.label,
      group: c.group,
      x: c.truth,
      y: Math.max(0, c.truth + c.drift[shareIdx]),
      linked: c.linked,
      detail: c.linked ? "Linked what-if run — click to inspect" : "Mean across 5 seeds",
    }));
  scatterDemo.xDomain = [0, 110];
  scatterDemo.yDomain = [0, 110];
  scatterDemo.xFormat = (v) => `${Math.round(v)} ms`;
  scatterDemo.yFormat = (v) => `${Math.round(v)} ms`;
  scatterDemo.references = [{ axis: "diagonal", label: "Prediction = truth" }];
  scatterDemo.points = pointsAt(0);

  const shareLabel = document.getElementById("scatter-share-label");
  document.getElementById("scatter-share")?.addEventListener("input", (event) => {
    const idx = Number((event.target as HTMLInputElement).value);
    if (shareLabel) shareLabel.textContent = shares[idx];
    scatterDemo.points = pointsAt(idx);
  });
  const scatterSelected = document.getElementById("scatter-selected");
  scatterDemo.addEventListener("scatter-point-select", (event) => {
    const { point } = (event as CustomEvent<{ point: ScatterPoint }>).detail;
    if (scatterSelected) {
      scatterSelected.textContent = `Selected: ${point.label} (${point.group}) — true ${point.x} ms, predicted ${point.y} ms`;
    }
  });
  document.getElementById("scatter-interactive")?.addEventListener("change", (event) => {
    scatterDemo.interactive = (event.target as HTMLInputElement).checked;
  });
  document.getElementById("scatter-tooltip")?.addEventListener("change", (event) => {
    scatterDemo.tooltip = (event.target as HTMLInputElement).checked;
  });
}

const searchFieldDemo = document.getElementById("search-field-demo");
const searchFieldResults = document.getElementById("search-field-results");
if (searchFieldDemo && searchFieldResults) {
  const fruit = ["Apple", "Apricot", "Banana", "Blueberry", "Cherry", "Mango", "Orange"];
  const renderFruit = (query: string) => {
    searchFieldResults.replaceChildren(
      ...fruit
        .filter((name) => name.toLowerCase().includes(query.trim().toLowerCase()))
        .map((name) => Object.assign(document.createElement("li"), { textContent: name })),
    );
  };
  searchFieldDemo.addEventListener("input", (event) =>
    renderFruit((event as CustomEvent<{ value: string }>).detail.value),
  );
  renderFruit("");
}

/** A binary STL of a stepped pyramid: three stacked boxes, 12 triangles each. */
function steppedPyramidStl(): string {
  const tris: number[][] = [];
  const box = (x0: number, y0: number, z0: number, x1: number, y1: number, z1: number) => {
    const c = (i: number) => [i & 1 ? x1 : x0, i & 2 ? y1 : y0, i & 4 ? z1 : z0];
    for (const [a, b, d, e] of [[0, 2, 3, 1], [4, 5, 7, 6], [0, 1, 5, 4], [2, 6, 7, 3], [0, 4, 6, 2], [1, 3, 7, 5]]) {
      tris.push([...c(a), ...c(b), ...c(d)], [...c(a), ...c(d), ...c(e)]);
    }
  };
  box(-3, -3, 0, 3, 3, 1);
  box(-2, -2, 1, 2, 2, 2);
  box(-1, -1, 2, 1, 1, 3);
  const buf = new ArrayBuffer(84 + tris.length * 50);
  const view = new DataView(buf);
  view.setUint32(80, tris.length, true);
  tris.forEach((t, i) => t.forEach((v, k) => view.setFloat32(84 + i * 50 + 12 + k * 4, v, true)));
  return URL.createObjectURL(new Blob([buf], { type: "model/stl" }));
}

const stlDemo = document.getElementById("stl-viewer-demo");
if (stlDemo) stlDemo.setAttribute("src", steppedPyramidStl());
const stlAscii = document.getElementById("stl-viewer-ascii");
if (stlAscii) {
  const v = ["0 0 0", "1 0 0", "0 1 0", "0 0 1"];
  const faces = [[0, 2, 1], [0, 1, 3], [1, 2, 3], [0, 3, 2]];
  const text = `solid tetra\n${faces.map((f) => `facet normal 0 0 0\nouter loop\n${f.map((i) => `vertex ${v[i]}`).join("\n")}\nendloop\nendfacet`).join("\n")}\nendsolid tetra\n`;
  stlAscii.setAttribute("src", `data:model/stl;base64,${btoa(text)}`);
}
