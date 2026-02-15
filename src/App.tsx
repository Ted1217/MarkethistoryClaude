import { useState, useMemo, useCallback, useRef, useEffect } from "react";
import {
  ComposedChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceArea,
  ReferenceLine,
} from "recharts";
import {
  indexData,
  bearMarkets,
  bullMarkets,
  historicalEvents,
  techRevolutions,
  techRevolutionColors,
  categoryColors,
  categoryLabels,
  type EventCategory,
  type HistoricalEvent,
  type BearMarket,
  type BullMarket,
} from "./data";

// ============================================================
// CONSTANTS
// ============================================================

const TIME_RANGES = [
  { label: "All", start: 1900, end: 2025 },
  { label: "1900-1950", start: 1900, end: 1950 },
  { label: "1950-2000", start: 1950, end: 2000 },
  { label: "2000-Present", start: 2000, end: 2025 },
] as const;

const ALL_CATEGORIES: EventCategory[] = [
  "political",
  "geopolitical",
  "economic",
  "financial",
  "technological",
  "pandemic",
];

type ActiveTab = "chart" | "events";

// ============================================================
// CUSTOM CHART TOOLTIP
// ============================================================

interface ChartTooltipProps {
  active?: boolean;
  payload?: Array<{ dataKey: string; value: number; color: string }>;
  label?: number;
}

function ChartTooltip({ active, payload, label }: ChartTooltipProps) {
  if (!active || !payload || !label) return null;
  const eventsAtYear = historicalEvents.filter((e) => e.year === label);

  return (
    <div className="bg-slate-800/95 backdrop-blur-sm border border-slate-600 rounded-lg p-3 shadow-xl max-w-xs">
      <p className="text-slate-300 text-sm font-semibold mb-1">{label}</p>
      {payload.map((entry) => (
        <p key={entry.dataKey} className="text-sm" style={{ color: entry.color }}>
          {entry.dataKey === "sp500" ? "S&P 500" : "NASDAQ"}:{" "}
          {entry.value?.toLocaleString(undefined, {
            minimumFractionDigits: 1,
            maximumFractionDigits: 1,
          })}
        </p>
      ))}
      {eventsAtYear.length > 0 && (
        <div className="mt-2 pt-2 border-t border-slate-600">
          {eventsAtYear.map((evt, i) => (
            <div key={i} className="mt-1">
              <span
                className="inline-block w-2 h-2 rounded-full mr-1.5"
                style={{ backgroundColor: categoryColors[evt.category] }}
              />
              <span className="text-xs text-slate-200 font-medium">
                {evt.title}
              </span>
              <p className="text-xs text-slate-400 ml-3.5 mt-0.5 leading-relaxed">
                {evt.shortDescription}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ============================================================
// TOGGLE SWITCH
// ============================================================

function Toggle({
  checked,
  onChange,
  label,
  color = "bg-blue-500",
}: {
  checked: boolean;
  onChange: (v: boolean) => void;
  label: string;
  color?: string;
}) {
  return (
    <label className="flex items-center gap-2 cursor-pointer select-none">
      <div
        className={`relative w-9 h-5 rounded-full transition-colors duration-200 ${
          checked ? color : "bg-slate-600"
        }`}
        onClick={() => onChange(!checked)}
      >
        <div
          className={`absolute top-0.5 left-0.5 w-4 h-4 rounded-full bg-white shadow transition-transform duration-200 ${
            checked ? "translate-x-4" : ""
          }`}
        />
      </div>
      <span className="text-sm text-slate-300">{label}</span>
    </label>
  );
}

// ============================================================
// CATEGORY CHIP
// ============================================================

function CategoryChip({
  category,
  active,
  onClick,
}: {
  category: EventCategory;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={`px-2.5 py-1 rounded-full text-xs font-medium transition-all duration-200 border ${
        active
          ? "border-transparent text-white shadow-sm"
          : "border-slate-600 text-slate-400 hover:border-slate-500 hover:text-slate-300"
      }`}
      style={
        active
          ? { backgroundColor: categoryColors[category] + "cc" }
          : undefined
      }
    >
      {categoryLabels[category]}
    </button>
  );
}

// ============================================================
// DETAIL PANEL (event detail sidebar)
// ============================================================

function DetailPanel({
  event,
  onClose,
  onSelectEvent,
}: {
  event: HistoricalEvent;
  onClose: () => void;
  onSelectEvent: (e: HistoricalEvent) => void;
}) {
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    panelRef.current?.scrollTo(0, 0);
  }, [event]);

  const sp500AtYear = indexData.find((d) => d.year === event.year);
  const bearMarketAt = bearMarkets.find(
    (b) => event.year >= b.startYear && event.year <= b.endYear
  );
  const bullMarketAt = bullMarkets.find(
    (b) => event.year >= b.startYear && event.year <= b.endYear
  );
  const relatedEvents = historicalEvents.filter(
    (e) => e !== event && Math.abs(e.year - event.year) <= 2
  );

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div
        className="absolute inset-0 bg-black/40 backdrop-blur-sm"
        onClick={onClose}
      />
      <div
        ref={panelRef}
        className="relative w-full max-w-md bg-slate-800 border-l border-slate-700 shadow-2xl overflow-y-auto animate-slide-in"
      >
        {/* Header */}
        <div className="sticky top-0 bg-slate-800/95 backdrop-blur-sm border-b border-slate-700 p-4 z-10">
          <div className="flex items-start justify-between">
            <div className="flex-1 min-w-0 mr-3">
              <h2 className="text-lg font-bold text-white leading-tight">
                {event.title}
              </h2>
              <p className="text-sm text-slate-400 mt-1">{event.date}</p>
            </div>
            <button
              onClick={onClose}
              className="text-slate-400 hover:text-white transition-colors p-1 -mr-1 flex-shrink-0"
            >
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="4" y1="4" x2="16" y2="16" />
                <line x1="16" y1="4" x2="4" y2="16" />
              </svg>
            </button>
          </div>
          <span
            className="inline-block mt-2 px-2.5 py-0.5 rounded-full text-xs font-medium text-white"
            style={{ backgroundColor: categoryColors[event.category] }}
          >
            {categoryLabels[event.category]}
          </span>
        </div>

        {/* Body */}
        <div className="p-4 space-y-5">
          <div className="space-y-3">
            {event.longDescription.split("\n").map((para, i) => (
              <p key={i} className="text-sm text-slate-300 leading-relaxed">
                {para}
              </p>
            ))}
          </div>

          {/* Market context */}
          <div className="bg-slate-700/50 rounded-lg p-3">
            <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
              Market Context
            </h3>
            {sp500AtYear && (
              <p className="text-sm text-slate-300">
                S&P 500 ({event.year} close):{" "}
                <span className="text-white font-mono font-semibold">
                  {sp500AtYear.sp500?.toLocaleString(undefined, { minimumFractionDigits: 1 })}
                </span>
              </p>
            )}
            {sp500AtYear?.nasdaq && (
              <p className="text-sm text-slate-300 mt-1">
                NASDAQ ({event.year} close):{" "}
                <span className="text-white font-mono font-semibold">
                  {sp500AtYear.nasdaq.toLocaleString(undefined, { minimumFractionDigits: 1 })}
                </span>
              </p>
            )}
            {bearMarketAt && (
              <p className="text-sm text-red-400 mt-2">
                Bear market: {bearMarketAt.name} ({bearMarketAt.peakToTroughDeclinePct}%)
              </p>
            )}
            {bullMarketAt && (
              <p className="text-sm text-emerald-400 mt-2">
                Bull market: {bullMarketAt.name} (+{bullMarketAt.totalReturnPct}%)
              </p>
            )}
          </div>

          {/* Related events */}
          {relatedEvents.length > 0 && (
            <div>
              <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                Related Events ({"\u00B1"}2 years)
              </h3>
              <div className="space-y-2">
                {relatedEvents.map((re, i) => (
                  <button
                    key={i}
                    onClick={() => onSelectEvent(re)}
                    className="w-full flex items-start gap-2 p-2 rounded bg-slate-700/30 hover:bg-slate-700/60 transition-colors text-left"
                  >
                    <span
                      className="w-2 h-2 rounded-full mt-1.5 flex-shrink-0"
                      style={{ backgroundColor: categoryColors[re.category] }}
                    />
                    <div className="min-w-0">
                      <p className="text-sm text-white font-medium">
                        {re.title}{" "}
                        <span className="text-slate-500">({re.year})</span>
                      </p>
                      <p className="text-xs text-slate-400 mt-0.5 leading-relaxed">
                        {re.shortDescription}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ============================================================
// BULL MARKET DETAIL PANEL
// ============================================================

function BullDetailPanel({
  bull,
  onClose,
}: {
  bull: BullMarket;
  onClose: () => void;
}) {
  const panelRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    panelRef.current?.scrollTo(0, 0);
  }, [bull]);

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose} />
      <div
        ref={panelRef}
        className="relative w-full max-w-md bg-slate-800 border-l border-slate-700 shadow-2xl overflow-y-auto animate-slide-in"
      >
        <div className="sticky top-0 bg-slate-800/95 backdrop-blur-sm border-b border-slate-700 p-4 z-10">
          <div className="flex items-start justify-between">
            <div className="flex-1 min-w-0 mr-3">
              <h2 className="text-lg font-bold text-white leading-tight">{bull.name}</h2>
              <p className="text-sm text-slate-400 mt-1">
                {bull.startDate} to {bull.endDate}
              </p>
            </div>
            <button
              onClick={onClose}
              className="text-slate-400 hover:text-white transition-colors p-1 -mr-1 flex-shrink-0"
            >
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="4" y1="4" x2="16" y2="16" />
                <line x1="16" y1="4" x2="4" y2="16" />
              </svg>
            </button>
          </div>
          <div className="flex items-center gap-2 mt-2">
            <span className="px-2.5 py-0.5 rounded-full text-xs font-medium text-white bg-emerald-600">
              Bull Market
            </span>
            <span className="text-emerald-400 font-mono text-sm font-semibold">
              +{bull.totalReturnPct}%
            </span>
            <span className="text-slate-500 text-xs">
              {bull.durationMonths} months
            </span>
          </div>
        </div>

        <div className="p-4 space-y-5">
          {/* What drove it */}
          <div>
            <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
              What Drove This Bull Market
            </h3>
            <p className="text-sm text-slate-300 leading-relaxed">{bull.drivers}</p>
          </div>

          {/* Key stocks */}
          <div>
            <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
              Key Leading Stocks
            </h3>
            <div className="flex flex-wrap gap-2">
              {bull.keyStocks.map((stock, i) => (
                <span
                  key={i}
                  className="px-2.5 py-1 rounded-md bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-xs font-medium"
                >
                  {stock}
                </span>
              ))}
            </div>
          </div>

          {/* Stats */}
          <div className="bg-slate-700/50 rounded-lg p-3 grid grid-cols-2 gap-3">
            <div>
              <p className="text-xs text-slate-400">Total Return</p>
              <p className="text-lg font-bold text-emerald-400 font-mono">
                +{bull.totalReturnPct}%
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-400">Duration</p>
              <p className="text-lg font-bold text-white font-mono">
                {bull.durationMonths} mo
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-400">Start</p>
              <p className="text-sm text-white">{bull.startDate}</p>
            </div>
            <div>
              <p className="text-xs text-slate-400">End</p>
              <p className="text-sm text-white">{bull.endDate}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================================
// EVENTS LIST VIEW
// ============================================================

function EventsListView({
  events,
  activeCategories,
  onToggleCategory,
  onSelectEvent,
}: {
  events: HistoricalEvent[];
  activeCategories: EventCategory[];
  onToggleCategory: (cat: EventCategory) => void;
  onSelectEvent: (e: HistoricalEvent) => void;
}) {
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    const term = search.toLowerCase();
    return events.filter(
      (e) =>
        activeCategories.includes(e.category) &&
        (term === "" ||
          e.title.toLowerCase().includes(term) ||
          e.shortDescription.toLowerCase().includes(term) ||
          e.date.toLowerCase().includes(term))
    );
  }, [events, activeCategories, search]);

  // Group by decade
  const grouped = useMemo(() => {
    const map = new Map<string, HistoricalEvent[]>();
    for (const evt of filtered) {
      const decade = `${Math.floor(evt.year / 10) * 10}s`;
      if (!map.has(decade)) map.set(decade, []);
      map.get(decade)!.push(evt);
    }
    return map;
  }, [filtered]);

  return (
    <div className="flex-1 min-h-0 flex flex-col">
      {/* Search & filters */}
      <div className="px-4 py-3 bg-slate-800/40 border-b border-slate-700/50 space-y-2">
        <input
          type="text"
          placeholder="Search events..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full max-w-md px-3 py-1.5 bg-slate-700/60 border border-slate-600 rounded-lg text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:border-blue-500 transition-colors"
        />
        <div className="flex items-center gap-1.5 flex-wrap">
          {ALL_CATEGORIES.map((cat) => (
            <CategoryChip
              key={cat}
              category={cat}
              active={activeCategories.includes(cat)}
              onClick={() => onToggleCategory(cat)}
            />
          ))}
          <span className="text-xs text-slate-500 ml-2">
            {filtered.length} event{filtered.length !== 1 ? "s" : ""}
          </span>
        </div>
      </div>

      {/* Scrollable list */}
      <div className="flex-1 min-h-0 overflow-y-auto">
        {[...grouped.entries()].map(([decade, evts]) => (
          <div key={decade}>
            <div className="sticky top-0 z-10 px-4 py-1.5 bg-slate-900/95 backdrop-blur-sm border-b border-slate-700/30">
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                {decade}
              </span>
            </div>
            {evts.map((evt, i) => (
              <button
                key={i}
                onClick={() => onSelectEvent(evt)}
                className="w-full flex items-start gap-3 px-4 py-3 hover:bg-slate-800/60 transition-colors text-left border-b border-slate-700/20"
              >
                <div className="flex-shrink-0 mt-0.5">
                  <span
                    className="block w-2.5 h-2.5 rounded-full"
                    style={{ backgroundColor: categoryColors[evt.category] }}
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-baseline gap-2">
                    <span className="text-sm font-semibold text-white">
                      {evt.title}
                    </span>
                    <span className="text-xs text-slate-500 flex-shrink-0">
                      {evt.date}
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 mt-0.5 leading-relaxed line-clamp-2">
                    {evt.shortDescription}
                  </p>
                </div>
                <span
                  className="flex-shrink-0 px-2 py-0.5 rounded text-[10px] font-medium text-slate-300 border border-slate-600"
                >
                  {categoryLabels[evt.category]}
                </span>
              </button>
            ))}
          </div>
        ))}
        {filtered.length === 0 && (
          <div className="flex items-center justify-center h-40 text-slate-500 text-sm">
            No events match your filters
          </div>
        )}
      </div>
    </div>
  );
}

// ============================================================
// STATS BAR
// ============================================================

function StatsBar({
  hoveredBear,
  hoveredBull,
}: {
  hoveredBear: BearMarket | null;
  hoveredBull: BullMarket | null;
}) {
  if (hoveredBear) {
    return (
      <div className="flex items-center gap-6 px-4 py-2.5 bg-slate-800/80 border-t border-slate-700 text-sm overflow-x-auto">
        <span className="text-red-400 font-semibold whitespace-nowrap">{hoveredBear.name}</span>
        <span className="text-slate-400 whitespace-nowrap">
          Decline: <span className="text-red-400 font-mono">{hoveredBear.peakToTroughDeclinePct}%</span>
        </span>
        <span className="text-slate-400 whitespace-nowrap">
          Duration: <span className="text-white font-mono">{hoveredBear.durationMonths} months</span>
        </span>
        <span className="text-slate-400 whitespace-nowrap">
          Period: <span className="text-white">{hoveredBear.startDate} to {hoveredBear.endDate}</span>
        </span>
        <span className="text-slate-400 whitespace-nowrap">
          Recovery: <span className="text-green-400">{hoveredBear.recoveryDate ?? "N/A"}</span>
        </span>
      </div>
    );
  }

  if (hoveredBull) {
    return (
      <div className="flex items-center gap-6 px-4 py-2.5 bg-slate-800/80 border-t border-slate-700 text-sm overflow-x-auto">
        <span className="text-emerald-400 font-semibold whitespace-nowrap">{hoveredBull.name}</span>
        <span className="text-slate-400 whitespace-nowrap">
          Return: <span className="text-emerald-400 font-mono">+{hoveredBull.totalReturnPct}%</span>
        </span>
        <span className="text-slate-400 whitespace-nowrap">
          Duration: <span className="text-white font-mono">{hoveredBull.durationMonths} months</span>
        </span>
        <span className="text-slate-400 whitespace-nowrap">
          Period: <span className="text-white">{hoveredBull.startDate} to {hoveredBull.endDate}</span>
        </span>
        <span className="text-slate-400 whitespace-nowrap">
          Leaders: <span className="text-cyan-400">{hoveredBull.keyStocks.slice(0, 3).join(", ")}</span>
        </span>
      </div>
    );
  }

  const avgBearDecline =
    bearMarkets.reduce((s, b) => s + b.peakToTroughDeclinePct, 0) / bearMarkets.length;
  const avgBearDuration =
    bearMarkets.reduce((s, b) => s + b.durationMonths, 0) / bearMarkets.length;
  const avgBullReturn =
    bullMarkets.reduce((s, b) => s + b.totalReturnPct, 0) / bullMarkets.length;
  const avgBullDuration =
    bullMarkets.reduce((s, b) => s + b.durationMonths, 0) / bullMarkets.length;

  return (
    <div className="flex items-center gap-5 px-4 py-2.5 bg-slate-800/80 border-t border-slate-700 text-sm overflow-x-auto">
      <span className="text-slate-400 whitespace-nowrap">
        Bears: <span className="text-white font-mono">{bearMarkets.length}</span>
      </span>
      <span className="text-slate-400 whitespace-nowrap">
        Avg Decline: <span className="text-red-400 font-mono">{avgBearDecline.toFixed(1)}%</span>
      </span>
      <span className="text-slate-400 whitespace-nowrap">
        Avg Bear: <span className="text-white font-mono">{avgBearDuration.toFixed(0)} mo</span>
      </span>
      <div className="w-px h-4 bg-slate-600 flex-shrink-0" />
      <span className="text-slate-400 whitespace-nowrap">
        Bulls: <span className="text-white font-mono">{bullMarkets.length}</span>
      </span>
      <span className="text-slate-400 whitespace-nowrap">
        Avg Return: <span className="text-emerald-400 font-mono">+{avgBullReturn.toFixed(0)}%</span>
      </span>
      <span className="text-slate-400 whitespace-nowrap">
        Avg Bull: <span className="text-white font-mono">{avgBullDuration.toFixed(0)} mo</span>
      </span>
      <div className="w-px h-4 bg-slate-600 flex-shrink-0" />
      <span className="text-slate-400 whitespace-nowrap">
        Events: <span className="text-white font-mono">{historicalEvents.length}</span>
      </span>
    </div>
  );
}

// ============================================================
// MAIN APP
// ============================================================

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>("chart");
  const [showBearMarkets, setShowBearMarkets] = useState(true);
  const [showBullMarkets, setShowBullMarkets] = useState(true);
  const [showEvents, setShowEvents] = useState(true);
  const [showTechRevolutions, setShowTechRevolutions] = useState(false);
  const [showSP500, setShowSP500] = useState(true);
  const [showNasdaq, setShowNasdaq] = useState(true);
  const [logScale, setLogScale] = useState(true);
  const [selectedRange, setSelectedRange] = useState(0);
  const [activeCategories, setActiveCategories] = useState<EventCategory[]>(ALL_CATEGORIES);
  const [selectedEvent, setSelectedEvent] = useState<HistoricalEvent | null>(null);
  const [selectedBull, setSelectedBull] = useState<BullMarket | null>(null);
  const [hoveredBear, setHoveredBear] = useState<BearMarket | null>(null);
  const [hoveredBull, setHoveredBull] = useState<BullMarket | null>(null);

  const range = TIME_RANGES[selectedRange];

  // --- Filtered data ---
  const filteredData = useMemo(
    () => indexData.filter((d) => d.year >= range.start && d.year <= range.end),
    [range]
  );

  const filteredBears = useMemo(
    () => bearMarkets.filter((b) => b.endYear >= range.start && b.startYear <= range.end),
    [range]
  );

  const filteredBulls = useMemo(
    () => bullMarkets.filter((b) => b.endYear >= range.start && b.startYear <= range.end),
    [range]
  );

  const filteredEvents = useMemo(
    () =>
      historicalEvents.filter(
        (e) =>
          e.year >= range.start &&
          e.year <= range.end &&
          activeCategories.includes(e.category)
      ),
    [range, activeCategories]
  );

  const filteredTech = useMemo(
    () => techRevolutions.filter((t) => t.endYear >= range.start && t.startYear <= range.end),
    [range]
  );

  // --- Handlers ---
  const toggleCategory = useCallback((cat: EventCategory) => {
    setActiveCategories((prev) =>
      prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat]
    );
  }, []);

  const handleChartClick = useCallback(
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    (data: any) => {
      if (!data?.activeLabel) return;
      const year = Number(data.activeLabel);
      if (isNaN(year)) return;

      // Check if clicked on a bull market year (when events are off or no events at year)
      if (showEvents) {
        const eventsAtYear = filteredEvents.filter((e) => e.year === year);
        if (eventsAtYear.length > 0) {
          setSelectedEvent(eventsAtYear[0]);
          return;
        }
      }

      // If bull markets visible, check if click is within a bull market
      if (showBullMarkets) {
        const bull = filteredBulls.find((b) => year >= b.startYear && year <= b.endYear);
        if (bull) {
          setSelectedBull(bull);
          return;
        }
      }
    },
    [showEvents, showBullMarkets, filteredEvents, filteredBulls]
  );

  const yAxisTickFormatter = useCallback((value: number) => {
    if (value >= 1000) return `${(value / 1000).toFixed(value >= 10000 ? 0 : 1)}k`;
    return value.toString();
  }, []);

  const yDomain = useMemo(() => {
    let min = Infinity;
    let max = -Infinity;
    for (const d of filteredData) {
      if (showSP500 && d.sp500) {
        min = Math.min(min, d.sp500);
        max = Math.max(max, d.sp500);
      }
      if (showNasdaq && d.nasdaq) {
        min = Math.min(min, d.nasdaq);
        max = Math.max(max, d.nasdaq);
      }
    }
    if (min === Infinity) return [1, 100];
    const logMin = Math.pow(10, Math.floor(Math.log10(min)));
    const logMax = Math.pow(10, Math.ceil(Math.log10(max)));
    return logScale ? [logMin, logMax] : [0, max * 1.1];
  }, [filteredData, showSP500, showNasdaq, logScale]);

  const yTicks = useMemo(() => {
    if (!logScale) return undefined;
    const ticks: number[] = [];
    const minLog = Math.floor(Math.log10(yDomain[0] as number));
    const maxLog = Math.ceil(Math.log10(yDomain[1] as number));
    for (let i = minLog; i <= maxLog; i++) {
      ticks.push(Math.pow(10, i));
      if (i < maxLog) {
        ticks.push(2 * Math.pow(10, i));
        ticks.push(5 * Math.pow(10, i));
      }
    }
    return ticks.filter((t) => t >= (yDomain[0] as number) && t <= (yDomain[1] as number));
  }, [logScale, yDomain]);

  return (
    <div className="h-screen flex flex-col bg-slate-900 text-slate-100 overflow-hidden">
      {/* ========== HEADER with TABS ========== */}
      <header className="flex-shrink-0 px-4 py-3 bg-slate-800/60 border-b border-slate-700">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-white tracking-tight">
              U.S. Stock Market History
            </h1>
            <p className="text-xs text-slate-400 mt-0.5">
              1900 &ndash; Present &middot; Interactive Timeline
            </p>
          </div>
          {/* Tab buttons */}
          <div className="flex items-center gap-1 bg-slate-700/50 rounded-lg p-0.5">
            <button
              onClick={() => setActiveTab("chart")}
              className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all duration-200 ${
                activeTab === "chart"
                  ? "bg-slate-600 text-white shadow-sm"
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              Chart
            </button>
            <button
              onClick={() => setActiveTab("events")}
              className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all duration-200 ${
                activeTab === "events"
                  ? "bg-slate-600 text-white shadow-sm"
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              Events List
            </button>
          </div>
        </div>
      </header>

      {activeTab === "chart" ? (
        <>
          {/* ========== CONTROL BAR ========== */}
          <div className="flex-shrink-0 px-4 py-2.5 bg-slate-800/40 border-b border-slate-700/50 space-y-2">
            <div className="flex items-center gap-5 flex-wrap">
              <Toggle checked={showBearMarkets} onChange={setShowBearMarkets} label="Bear Markets" color="bg-red-500" />
              <Toggle checked={showBullMarkets} onChange={setShowBullMarkets} label="Bull Markets" color="bg-emerald-500" />
              <Toggle checked={showEvents} onChange={setShowEvents} label="Events" color="bg-sky-500" />
              <Toggle checked={showTechRevolutions} onChange={setShowTechRevolutions} label="Tech Eras" color="bg-cyan-500" />

              <div className="w-px h-5 bg-slate-700" />

              <label className="flex items-center gap-1.5 cursor-pointer select-none">
                <input type="checkbox" checked={showSP500} onChange={(e) => setShowSP500(e.target.checked)} className="accent-blue-500" />
                <span className="text-sm text-blue-400">S&P 500</span>
              </label>
              <label className="flex items-center gap-1.5 cursor-pointer select-none">
                <input type="checkbox" checked={showNasdaq} onChange={(e) => setShowNasdaq(e.target.checked)} className="accent-purple-400" />
                <span className="text-sm text-purple-400">NASDAQ</span>
              </label>

              <div className="w-px h-5 bg-slate-700" />

              <Toggle checked={logScale} onChange={setLogScale} label="Log Scale" color="bg-amber-500" />
            </div>

            <div className="flex items-center gap-4 flex-wrap">
              <div className="flex items-center gap-1 bg-slate-700/50 rounded-lg p-0.5">
                {TIME_RANGES.map((r, i) => (
                  <button
                    key={r.label}
                    onClick={() => setSelectedRange(i)}
                    className={`px-3 py-1 rounded-md text-xs font-medium transition-all duration-200 ${
                      selectedRange === i
                        ? "bg-slate-600 text-white shadow-sm"
                        : "text-slate-400 hover:text-slate-200"
                    }`}
                  >
                    {r.label}
                  </button>
                ))}
              </div>

              {showEvents && (
                <>
                  <div className="w-px h-5 bg-slate-700" />
                  <div className="flex items-center gap-1.5 flex-wrap">
                    {ALL_CATEGORIES.map((cat) => (
                      <CategoryChip
                        key={cat}
                        category={cat}
                        active={activeCategories.includes(cat)}
                        onClick={() => toggleCategory(cat)}
                      />
                    ))}
                  </div>
                </>
              )}
            </div>
          </div>

          {/* ========== CHART ========== */}
          <div className="flex-1 min-h-0 px-2 pt-2 pb-0">
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart
                data={filteredData}
                margin={{ top: 10, right: 20, bottom: 5, left: 10 }}
                onClick={handleChartClick}
              >
                <defs>
                  <linearGradient id="sp500Gradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#3b82f6" stopOpacity={0.3} />
                    <stop offset="100%" stopColor="#3b82f6" stopOpacity={0.02} />
                  </linearGradient>
                  <linearGradient id="nasdaqGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#a855f7" stopOpacity={0.2} />
                    <stop offset="100%" stopColor="#a855f7" stopOpacity={0.02} />
                  </linearGradient>
                </defs>

                <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />

                {/* Tech revolution bands */}
                {showTechRevolutions &&
                  filteredTech.map((tech, i) => (
                    <ReferenceArea
                      key={`tech-${tech.name}`}
                      x1={Math.max(tech.startYear, range.start)}
                      x2={Math.min(tech.endYear, range.end)}
                      fill={techRevolutionColors[i % techRevolutionColors.length]}
                      fillOpacity={1}
                      label={{
                        value: tech.name,
                        position: "insideTop",
                        fill: "#94a3b8",
                        fontSize: 10,
                        fontWeight: 500,
                      }}
                    />
                  ))}

                {/* Bull market bands */}
                {showBullMarkets &&
                  filteredBulls.map((bull) => (
                    <ReferenceArea
                      key={`bull-${bull.name}`}
                      x1={Math.max(bull.startYear, range.start)}
                      x2={Math.min(bull.endYear, range.end)}
                      fill="#10b981"
                      fillOpacity={0.06}
                      onMouseEnter={() => setHoveredBull(bull)}
                      onMouseLeave={() => setHoveredBull(null)}
                    />
                  ))}

                {/* Bear market bands */}
                {showBearMarkets &&
                  filteredBears.map((bear) => (
                    <ReferenceArea
                      key={`bear-${bear.name}`}
                      x1={Math.max(bear.startYear, range.start)}
                      x2={Math.min(
                        bear.endYear === bear.startYear ? bear.endYear + 1 : bear.endYear,
                        range.end
                      )}
                      fill="#ef4444"
                      fillOpacity={0.1}
                      onMouseEnter={() => setHoveredBear(bear)}
                      onMouseLeave={() => setHoveredBear(null)}
                    />
                  ))}

                {/* Event reference lines */}
                {showEvents &&
                  filteredEvents.map((evt, i) => (
                    <ReferenceLine
                      key={`evt-${i}`}
                      x={evt.year}
                      stroke={categoryColors[evt.category]}
                      strokeOpacity={0.4}
                      strokeDasharray="2 4"
                    />
                  ))}

                <XAxis
                  dataKey="year"
                  tick={{ fill: "#94a3b8", fontSize: 12 }}
                  tickLine={{ stroke: "#475569" }}
                  axisLine={{ stroke: "#475569" }}
                  interval="preserveStartEnd"
                  minTickGap={40}
                />
                <YAxis
                  scale={logScale ? "log" : "linear"}
                  domain={yDomain}
                  ticks={yTicks}
                  tickFormatter={yAxisTickFormatter}
                  tick={{ fill: "#94a3b8", fontSize: 11 }}
                  tickLine={{ stroke: "#475569" }}
                  axisLine={{ stroke: "#475569" }}
                  allowDataOverflow
                  width={55}
                />

                <Tooltip
                  content={<ChartTooltip />}
                  cursor={{ stroke: "#64748b", strokeDasharray: "4 4" }}
                />

                {showSP500 && (
                  <Area
                    type="monotone"
                    dataKey="sp500"
                    stroke="#3b82f6"
                    strokeWidth={2}
                    fill="url(#sp500Gradient)"
                    dot={false}
                    activeDot={{ r: 4, fill: "#3b82f6", stroke: "#1e3a5f", strokeWidth: 2 }}
                    connectNulls={false}
                    isAnimationActive={false}
                  />
                )}
                {showNasdaq && (
                  <Area
                    type="monotone"
                    dataKey="nasdaq"
                    stroke="#a855f7"
                    strokeWidth={2}
                    fill="url(#nasdaqGradient)"
                    dot={false}
                    activeDot={{ r: 4, fill: "#a855f7", stroke: "#3b1f5e", strokeWidth: 2 }}
                    connectNulls={false}
                    isAnimationActive={false}
                  />
                )}
              </ComposedChart>
            </ResponsiveContainer>
          </div>

          {/* ========== EVENT LEGEND ========== */}
          {showEvents && filteredEvents.length > 0 && (
            <div className="flex-shrink-0 px-4 py-1.5 bg-slate-800/30 border-t border-slate-700/50 overflow-x-auto">
              <div className="flex gap-1 min-w-max">
                {filteredEvents.map((evt, i) => (
                  <button
                    key={i}
                    onClick={() => setSelectedEvent(evt)}
                    className="group flex items-center gap-1 px-1.5 py-0.5 rounded hover:bg-slate-700/50 transition-colors"
                    title={`${evt.date}: ${evt.title}`}
                  >
                    <span
                      className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                      style={{ backgroundColor: categoryColors[evt.category] }}
                    />
                    <span className="text-[10px] text-slate-500 group-hover:text-slate-300 truncate max-w-[80px] transition-colors">
                      {evt.title}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </>
      ) : (
        /* ========== EVENTS LIST TAB ========== */
        <EventsListView
          events={historicalEvents}
          activeCategories={activeCategories}
          onToggleCategory={toggleCategory}
          onSelectEvent={(e) => setSelectedEvent(e)}
        />
      )}

      {/* ========== STATS BAR ========== */}
      <StatsBar hoveredBear={hoveredBear} hoveredBull={hoveredBull} />

      {/* ========== DETAIL PANELS ========== */}
      {selectedEvent && (
        <DetailPanel
          event={selectedEvent}
          onClose={() => setSelectedEvent(null)}
          onSelectEvent={setSelectedEvent}
        />
      )}
      {selectedBull && (
        <BullDetailPanel
          bull={selectedBull}
          onClose={() => setSelectedBull(null)}
        />
      )}

      <style>{`
        @keyframes slideIn {
          from { transform: translateX(100%); }
          to { transform: translateX(0); }
        }
        .animate-slide-in {
          animation: slideIn 0.3s ease-out;
        }
        .line-clamp-2 {
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
      `}</style>
    </div>
  );
}
