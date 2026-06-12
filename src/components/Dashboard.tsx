import React, { useState, useMemo } from "react";
import { 
  COUNTRY_STATS, 
  DAILY_TRENDS, 
  GLOBAL_KPI, 
  CovidMetric, 
  DailyTrend 
} from "../data/covidData";
import { 
  ResponsiveContainer, 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  Tooltip, 
  BarChart, 
  Bar, 
  Cell,
  Legend, 
  PieChart, 
  Pie
} from "recharts";
import { 
  TrendingUp, 
  Heart, 
  Skull, 
  Activity, 
  Filter, 
  ShieldCheck, 
  Calendar,
  Layers,
  Sparkles,
  Info
} from "lucide-react";

export default function Dashboard() {
  // Filter state
  const [selectedCountry, setSelectedCountry] = useState<string>("Global");
  const [dateRange, setDateRange] = useState<"all" | "2021" | "2022">("all");
  
  // Custom theme constants
  const COLORS = {
    cases: "#38bdf8",     // sky-400
    recoveries: "#34d399", // emerald-400
    deaths: "#f43f5e",     // rose-500
    active: "#38bdf8",     // sky
    accent: "#0ea5e9"      // sky-500
  };

  // Get active country metric or sum of global data
  const currentMetrics = useMemo(() => {
    if (selectedCountry === "Global") {
      return GLOBAL_KPI;
    }
    const found = COUNTRY_STATS.find(c => c.country === selectedCountry);
    if (found) return found;
    return GLOBAL_KPI;
  }, [selectedCountry]);

  // Filter daily trend line charts
  const filteredTrends = useMemo(() => {
    let raw = DAILY_TRENDS.filter(t => t.country === selectedCountry);
    
    // Fallback to Global if no trend data for country
    if (raw.length === 0) {
      raw = DAILY_TRENDS.filter(t => t.country === "Global");
    }

    if (dateRange === "2021") {
      return raw.filter(t => t.date.startsWith("2021"));
    } else if (dateRange === "2022") {
      return raw.filter(t => t.date.startsWith("2022"));
    }
    return raw;
  }, [selectedCountry, dateRange]);

  // Top 10 Countries logic for Bar chart
  const barChartData = useMemo(() => {
    return [...COUNTRY_STATS]
      .sort((a, b) => b.totalCases - a.totalCases)
      .slice(0, 10)
      .map(c => ({
        name: c.country,
        Cases: c.totalCases,
        Recoveries: c.totalRecoveries,
        Deaths: c.totalDeaths
      }));
  }, []);

  // Pie chart local configuration (Outcome Split)
  const pieData = useMemo(() => {
    return [
      { name: "Recoveries", value: currentMetrics.totalRecoveries, color: COLORS.recoveries },
      { name: "Deaths", value: currentMetrics.totalDeaths, color: COLORS.deaths }
    ];
  }, [currentMetrics]);

  // Format utility
  const formatNum = (num: number) => {
    return new Intl.NumberFormat("en-US").format(num);
  };

  return (
    <div className="space-y-6">
      
      {/* Filters Bar */}
      <div className="bg-[#0f172a] border border-slate-800 rounded p-4 md:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4 shadow">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-sky-500/10 rounded text-sky-400 border border-sky-500/20">
            <Filter size={18} />
          </div>
          <div>
            <h3 className="text-sm font-semibold text-white">Analysis Parameters</h3>
            <p className="text-xs text-slate-400">Isolate metrics, date scopes, and outcome variables</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          {/* Country Selection Dropdown */}
          <div className="flex flex-col gap-1.5">
            <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Region / Country</label>
            <select
              value={selectedCountry}
              onChange={(e) => setSelectedCountry(e.target.value)}
              className="bg-[#0b0e14] border border-slate-700 text-slate-200 text-xs px-3 py-2 rounded focus:outline-none focus:border-sky-500 transition-colors cursor-pointer w-44 font-medium"
            >
              <option value="Global">🌎 Global Aggregates</option>
              {COUNTRY_STATS.map(c => (
                <option key={c.country} value={c.country}>{c.country}</option>
              ))}
            </select>
          </div>

          {/* Date Segment Filter */}
          <div className="flex flex-col gap-1.5">
            <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Date Window</label>
            <div className="flex bg-[#0b0e14] p-1 border border-slate-750 rounded">
              {(["all", "2021", "2022"] as const).map((opt) => (
                <button
                  key={opt}
                  onClick={() => setDateRange(opt)}
                  className={`text-[11px] font-semibold tracking-wide px-3 py-1.5 rounded transition-all uppercase cursor-pointer ${
                    dateRange === opt 
                      ? "bg-sky-600 text-white shadow" 
                      : "text-slate-400 hover:text-slate-200"
                  }`}
                >
                  {opt === "all" ? "All Time" : opt}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        
        {/* Cases KPI */}
        <div className="bg-[#0f172a]/70 border border-slate-800 rounded p-5 relative overflow-hidden transition-all hover:border-slate-700">
          <div className="absolute right-3 top-3 text-sky-400/10">
            <TrendingUp size={44} />
          </div>
          <p className="text-[10px] font-bold text-slate-500 uppercase font-sans tracking-wide">Total Confirmed</p>
          <h2 className="text-2xl font-bold font-mono text-white mt-1">
            {formatNum(currentMetrics.totalCases)}
          </h2>
          <div className="flex items-center gap-1.5 mt-2.5 text-xs text-sky-400 font-medium">
            <span className="inline-block w-2 bg-sky-500 h-2 rounded-full animate-pulse mr-0.5"></span>
            Cumulative Cases
          </div>
        </div>

        {/* Recoveries KPI */}
        <div className="bg-[#0f172a]/70 border border-slate-800 rounded p-5 relative overflow-hidden transition-all hover:border-slate-700">
          <div className="absolute right-3 top-3 text-emerald-400/10">
            <Heart size={44} />
          </div>
          <p className="text-[10px] font-bold text-slate-500 uppercase font-sans tracking-wide">Recoveries</p>
          <h2 className="text-2xl font-bold font-mono text-emerald-400 mt-1">
            {formatNum(currentMetrics.totalRecoveries)}
          </h2>
          <div className="flex items-center gap-1.5 mt-2.5 text-xs text-emerald-400 font-medium">
            <ShieldCheck size={14} className="text-emerald-400 mr-0.5" />
            {currentMetrics.recoveryRate}% Recovery
          </div>
        </div>

        {/* Deaths KPI */}
        <div className="bg-[#0f172a]/70 border border-slate-800 rounded p-5 relative overflow-hidden transition-all hover:border-slate-700">
          <div className="absolute right-3 top-3 text-rose-500/10">
            <Skull size={44} />
          </div>
          <p className="text-[10px] font-bold text-slate-500 uppercase font-sans tracking-wide">Total Deaths</p>
          <h2 className="text-2xl font-bold font-mono text-slate-100 mt-1">
            {formatNum(currentMetrics.totalDeaths)}
          </h2>
          <div className="flex items-center gap-1.5 mt-2.5 text-xs text-rose-450 font-medium">
            <Info size={13} className="text-rose-400 mr-0.5" />
            {currentMetrics.deathRate}% Mortality
          </div>
        </div>

        {/* Active Cases KPI */}
        <div className="bg-[#0f172a]/70 border border-slate-800 rounded p-5 relative overflow-hidden transition-all hover:border-slate-700">
          <div className="absolute right-3 top-3 text-sky-450/10">
            <Activity size={44} />
          </div>
          <p className="text-[10px] font-bold text-slate-500 uppercase font-sans tracking-wide">Active Cases</p>
          <h2 className="text-2xl font-bold font-mono text-sky-400 mt-1">
            {formatNum(currentMetrics.activeCases)}
          </h2>
          <div className="flex items-center gap-1.5 mt-2.5 text-xs text-slate-400 font-medium">
            <span className="inline-block w-2 bg-sky-400 h-2 rounded mr-0.5"></span>
            Isolated Monitoring
          </div>
        </div>

        {/* Recovery Rate KPI (Dedicated) */}
        <div className="bg-[#0f172a]/70 border border-slate-800 rounded p-5 flex flex-col justify-between transition-all hover:border-slate-700">
          <div>
            <p className="text-[10px] font-bold text-slate-500 uppercase font-sans tracking-wide">Recovery Rate</p>
            <h2 className="text-2xl font-bold font-mono text-emerald-450 mt-1">{currentMetrics.recoveryRate}%</h2>
          </div>
          <div className="w-full bg-[#0b0e14] h-1 rounded mt-3 overflow-hidden">
            <div 
              className="bg-emerald-400 h-full rounded transition-all duration-300" 
              style={{ width: `${currentMetrics.recoveryRate}%` }}
            ></div>
          </div>
        </div>

        {/* Death Rate KPI (Dedicated) */}
        <div className="bg-[#0f172a]/70 border border-slate-800 rounded p-5 flex flex-col justify-between transition-all hover:border-slate-700">
          <div>
            <p className="text-[10px] font-bold text-slate-500 uppercase font-sans tracking-wide">Mortality Rate</p>
            <h2 className="text-2xl font-bold font-mono text-rose-450 mt-1">{currentMetrics.deathRate}%</h2>
          </div>
          <div className="w-full bg-[#0b0e14] h-1 rounded mt-3 overflow-hidden">
            <div 
              className="bg-rose-550 h-full rounded transition-all duration-300" 
              style={{ width: `${currentMetrics.deathRate * 10}%` }} // Scale up for visibility
            ></div>
          </div>
        </div>

      </div>

      {/* Main Charts Row */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">

        {/* Daily epidemiological Trends */}
        <div className="xl:col-span-2 bg-[#0f172a]/70 border border-slate-800 rounded p-5 shadow relative">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
            <div>
              <h3 className="text-sm font-semibold tracking-tight text-white flex items-center gap-2 uppercase">
                <Calendar size={16} className="text-sky-400" />
                Global Case Trend (Time Series)
              </h3>
              <p className="text-xs text-slate-400">Epidemiological timeline data isolated for <span className="font-semibold text-slate-200">{selectedCountry}</span></p>
            </div>
            <div className="flex items-center gap-3 text-[10px] font-mono font-semibold uppercase tracking-wider text-slate-500">
              <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded bg-sky-400 inline-block"></span> Cases</span>
              <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded bg-emerald-400 inline-block"></span> Recoveries</span>
              <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded bg-rose-500 inline-block"></span> Deaths</span>
            </div>
          </div>

          <div className="h-[320px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={filteredTrends} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorCases" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor={COLORS.cases} stopOpacity={0.25}/>
                    <stop offset="95%" stopColor={COLORS.cases} stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorRecovered" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor={COLORS.recoveries} stopOpacity={0.25}/>
                    <stop offset="95%" stopColor={COLORS.recoveries} stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis 
                  dataKey="date" 
                  stroke="#475569" 
                  fontSize={10} 
                  tickLine={false} 
                  tickFormatter={(tick) => {
                    const parts = tick.split("-");
                    return `${parts[0]}-${parts[1]}`;
                  }}
                />
                <YAxis 
                  stroke="#475569" 
                  fontSize={10} 
                  tickLine={false}
                  tickFormatter={(val) => val >= 1000000 ? `${(val / 1000000).toFixed(1)}M` : `${val / 1000}K`}
                />
                <Tooltip 
                  contentStyle={{ backgroundColor: "#0b0e14", borderColor: "#1e293b", borderRadius: "4px" }}
                  labelStyle={{ color: "#94a3b8", fontSize: "11px", fontWeight: "bold" }}
                  itemStyle={{ fontSize: "12px", padding: "1px" }}
                  formatter={(value: any, name: any) => [formatNum(value), name.toUpperCase()]}
                />
                <Area type="monotone" dataKey="cases" name="Cases" stroke={COLORS.cases} strokeWidth={2.5} fillOpacity={1} fill="url(#colorCases)" />
                <Area type="monotone" dataKey="recoveries" name="Recoveries" stroke={COLORS.recoveries} strokeWidth={2.5} fillOpacity={1} fill="url(#colorRecovered)" />
                <Area type="monotone" dataKey="deaths" name="Deaths" stroke={COLORS.deaths} strokeWidth={1.5} strokeDasharray="3 3" fillOpacity={0} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Outcome Split (Donut) */}
        <div className="bg-[#0f172a]/70 border border-slate-800 rounded p-5 shadow flex flex-col justify-between">
          <div>
            <h3 className="text-sm font-semibold tracking-tight text-white flex items-center gap-2 uppercase">
              <Sparkles size={16} className="text-sky-400" />
              Outcome Distribution Split
            </h3>
            <p className="text-xs text-slate-400">Treatment resolution and survivability metrics</p>
          </div>

          <div className="h-[220px] w-full flex items-center justify-center relative">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{ backgroundColor: "#0b0e14", borderColor: "#1e293b", borderRadius: "4px" }}
                  itemStyle={{ fontSize: "12px" }}
                  formatter={(value: any) => formatNum(value)}
                />
              </PieChart>
            </ResponsiveContainer>
            
            {/* Center Info label */}
            <div className="absolute text-center">
              <span className="text-[10px] uppercase font-mono tracking-wider text-slate-500">Total Cases</span>
              <p className="text-lg font-bold font-mono text-slate-150">
                {formatNum(currentMetrics.totalRecoveries + currentMetrics.totalDeaths)}
              </p>
            </div>
          </div>

          {/* Legend Table */}
          <div className="space-y-2 mt-2">
            <div className="flex items-center justify-between text-xs text-slate-350 bg-[#0b0e14]/60 p-2 rounded">
              <span className="flex items-center gap-2 font-medium">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 inline-block mr-1"></span>
                Total Discharged (Recovered)
              </span>
              <span className="font-mono font-semibold text-emerald-400">{currentMetrics.recoveryRate}%</span>
            </div>
            <div className="flex items-center justify-between text-xs text-slate-355 bg-[#0b0e14]/60 p-2 rounded">
              <span className="flex items-center gap-2 font-medium">
                <span className="w-1.5 h-1.5 rounded-full bg-rose-500 inline-block mr-1"></span>
                Total Mortality (Fatalities)
              </span>
              <span className="font-mono font-semibold text-rose-400">{currentMetrics.deathRate}%</span>
            </div>
          </div>
        </div>

      </div>

      {/* Top 10 Most Affected Countries Comparison */}
      <div className="bg-[#0f172a]/70 border border-slate-800 rounded p-5 shadow">
        <div className="mb-6">
          <h3 className="text-sm font-semibold tracking-tight text-white flex items-center gap-2 uppercase">
            <Layers size={16} className="text-sky-400" />
            Top Affected Regions Distribution
          </h3>
          <p className="text-xs text-slate-400">Epidemiological comparison of top clusters by raw confirmed volume</p>
        </div>

        <div className="h-[300px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={barChartData} margin={{ top: 10, right: 10, left: 10, bottom: 5 }}>
              <XAxis dataKey="name" stroke="#475569" fontSize={10} tickLine={false} />
              <YAxis 
                stroke="#475569" 
                fontSize={10} 
                tickLine={false}
                tickFormatter={(val) => `${(val / 1000000).toFixed(0)}M`}
              />
              <Tooltip 
                contentStyle={{ backgroundColor: "#0b0e14", borderColor: "#1e293b", borderRadius: "4px" }}
                itemStyle={{ fontSize: "11px" }}
                formatter={(value: any) => formatNum(value)}
              />
              <Legend verticalAlign="top" height={36} iconSize={12} wrapperStyle={{ fontSize: "11px", color: "#94a3b8" }} />
              <Bar dataKey="Cases" fill={COLORS.cases} radius={[2, 2, 0, 0]} />
              <Bar dataKey="Recoveries" fill={COLORS.recoveries} radius={[2, 2, 0, 0]} />
              <Bar dataKey="Deaths" fill={COLORS.deaths} radius={[2, 2, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

    </div>
  );
}
