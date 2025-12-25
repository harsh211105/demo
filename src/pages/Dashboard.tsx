import React, { useState } from "react";
import {
  Sprout,
  LayoutDashboard,
  CloudSun,
  Droplets,
  TrendingUp,
  ClipboardList,
  Mic,
  Bell,
  Menu,
  MoreVertical,
  ArrowUpRight,
  ArrowDownRight,
  Wind,
  Tractor,
} from "lucide-react";

// --- MOCK DATA (Simulating Supabase Response) ---
const CURRENT_USER = {
  name: "Ramesh Kumar",
  farm_name: "Green Fields",
  location: "Barabanki, UP",
};

const WEATHER_DATA = {
  temp: 32,
  condition: "Sunny",
  humidity: 45,
  wind_speed: 12,
  spray_condition: "safe", // Green light for spraying
};

const TASKS = [
  {
    id: "1",
    title: "Apply Urea (Sector 4)",
    priority: "high",
    time: "Today",
    type: "fertilizer",
  },
  {
    id: "2",
    title: "Check Pump Filter",
    priority: "medium",
    time: "2:00 PM",
    type: "general",
  },
  {
    id: "3",
    title: "Soil Test: Potato Patch",
    priority: "low",
    time: "Tomorrow",
    type: "irrigation",
  },
];

const MARKET_PRICES = [
  {
    crop: "Wheat",
    price: 2150,
    trend: "up",
    change: 1.2,
    market: "Lucknow Mandi",
  },
  { crop: "Potato", price: 1400, trend: "down", change: 0.5, market: "Local" },
  {
    crop: "Mustard",
    price: 5200,
    trend: "stable",
    change: 0.0,
    market: "Barabanki",
  },
];

// --- COMPONENTS ---

const StatCard = ({ label, value, subtext, icon: Icon, colorClass }: any) => (
  <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-all">
    <div className="flex justify-between items-start">
      <div>
        <p className="text-slate-500 text-sm font-medium mb-1">{label}</p>
        <h3 className="text-2xl font-bold text-slate-800">{value}</h3>
        {subtext && (
          <p
            className={`text-xs mt-2 font-medium ${subtext.includes("Safe") ? "text-emerald-600" : "text-slate-400"}`}
          >
            {subtext}
          </p>
        )}
      </div>
      <div className={`p-3 rounded-xl ${colorClass}`}>
        <Icon size={24} className="text-white" />
      </div>
    </div>
  </div>
);

const TaskRow = ({ task }: { task: any }) => (
  <div className="flex items-center justify-between p-4 border-b border-slate-50 last:border-0 hover:bg-slate-50 transition-colors">
    <div className="flex items-center gap-4">
      <div
        className={`w-2 h-2 rounded-full ${task.priority === "high" ? "bg-red-500" : task.priority === "medium" ? "bg-amber-500" : "bg-blue-500"}`}
      />
      <div>
        <p className="font-medium text-slate-800 text-sm">{task.title}</p>
        <p className="text-xs text-slate-500">
          {task.time} • {task.type}
        </p>
      </div>
    </div>
    <input
      type="checkbox"
      className="w-5 h-5 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500"
    />
  </div>
);

const MarketRow = ({ item }: { item: any }) => (
  <div className="flex items-center justify-between py-3">
    <div>
      <p className="font-medium text-slate-800">{item.crop}</p>
      <p className="text-xs text-slate-500">{item.market}</p>
    </div>
    <div className="text-right">
      <p className="font-bold text-slate-900">₹{item.price}</p>
      <p
        className={`text-xs flex items-center justify-end gap-1 ${item.trend === "up" ? "text-emerald-600" : item.trend === "down" ? "text-red-500" : "text-slate-400"}`}
      >
        {item.trend === "up" ? (
          <ArrowUpRight size={12} />
        ) : item.trend === "down" ? (
          <ArrowDownRight size={12} />
        ) : null}
        {item.change}%
      </p>
    </div>
  </div>
);

// --- MAIN DASHBOARD PAGE ---

const Dashboard = () => {
  const [isSidebarOpen, setSidebarOpen] = useState(true);

  return (
    <div className="min-h-screen bg-slate-50 font-sans flex text-slate-900">
      {/* 1. SIDEBAR NAVIGATION */}
      <aside
        className={`${isSidebarOpen ? "w-64" : "w-20"} bg-emerald-900 text-white transition-all duration-300 fixed h-full z-20 flex flex-col`}
      >
        {/* Brand */}
        <div className="h-16 flex items-center px-6 border-b border-emerald-800">
          <Sprout className="text-emerald-400 shrink-0" />
          <span
            className={`ml-3 font-bold text-lg tracking-wide ${!isSidebarOpen && "hidden"}`}
          >
            AgroNavis
          </span>
        </div>

        {/* Nav Links */}
        <nav className="flex-1 py-6 space-y-2 px-3">
          {[
            { icon: LayoutDashboard, label: "Overview", active: true },
            { icon: Sprout, label: "My Crops" },
            { icon: Droplets, label: "Soil Health" },
            { icon: TrendingUp, label: "Mandi Prices" },
            { icon: Tractor, label: "Fleet Share" }, // The "Uber for Tractors" feature
          ].map((item, idx) => (
            <button
              key={idx}
              className={`w-full flex items-center p-3 rounded-xl transition-colors ${item.active ? "bg-emerald-800 text-white shadow-lg" : "text-emerald-100 hover:bg-emerald-800/50"}`}
            >
              <item.icon size={20} />
              <span
                className={`ml-3 font-medium text-sm ${!isSidebarOpen && "hidden"}`}
              >
                {item.label}
              </span>
            </button>
          ))}
        </nav>

        {/* User Profile Mini */}
        <div className="p-4 border-t border-emerald-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-emerald-500 flex items-center justify-center font-bold text-white shrink-0">
              RK
            </div>
            <div className={`${!isSidebarOpen && "hidden"} overflow-hidden`}>
              <p className="text-sm font-medium truncate">
                {CURRENT_USER.name}
              </p>
              <p className="text-xs text-emerald-300 truncate">
                {CURRENT_USER.location}
              </p>
            </div>
          </div>
        </div>
      </aside>

      {/* 2. MAIN CONTENT AREA */}
      <main
        className={`flex-1 transition-all duration-300 ${isSidebarOpen ? "ml-64" : "ml-20"}`}
      >
        {/* Top Header */}
        <header className="h-16 bg-white border-b border-slate-200 sticky top-0 z-10 px-8 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setSidebarOpen(!isSidebarOpen)}
              className="p-2 hover:bg-slate-100 rounded-lg text-slate-500"
            >
              <Menu size={20} />
            </button>
            <h1 className="text-xl font-bold text-slate-800">Dashboard</h1>
          </div>

          {/* THE VOICE ASSISTANT BUTTON (The "Killer Feature") */}
          <div className="flex items-center gap-6">
            <button className="flex items-center gap-3 bg-gradient-to-r from-emerald-600 to-teal-500 text-white px-5 py-2 rounded-full shadow-lg shadow-emerald-500/20 hover:scale-105 transition-transform group">
              <Mic size={18} className="animate-pulse" />
              <span className="text-sm font-semibold">Bhasha AI</span>
            </button>
            <div className="relative">
              <Bell
                size={20}
                className="text-slate-500 hover:text-emerald-600 cursor-pointer"
              />
              <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white"></span>
            </div>
          </div>
        </header>

        {/* Scrollable Content */}
        <div className="p-8 max-w-7xl mx-auto space-y-8">
          {/* A. Immediate Action Layer (Weather & Stats) */}
          <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Weather Card - The "Context" */}
            <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl p-6 text-white shadow-lg shadow-blue-500/20">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-blue-100 text-sm font-medium">Weather</p>
                  <h2 className="text-3xl font-bold mt-1">
                    {WEATHER_DATA.temp}°C
                  </h2>
                  <p className="text-sm mt-1 opacity-90">
                    {WEATHER_DATA.condition}
                  </p>
                </div>
                <CloudSun size={40} className="text-yellow-300 opacity-90" />
              </div>
              <div className="mt-6 flex gap-4 text-xs font-medium border-t border-white/20 pt-4">
                <span className="flex items-center gap-1">
                  <Droplets size={14} /> {WEATHER_DATA.humidity}%
                </span>
                <span className="flex items-center gap-1">
                  <Wind size={14} /> {WEATHER_DATA.wind_speed} km/h
                </span>
              </div>
              <div className="mt-3 bg-white/20 rounded-lg px-3 py-1.5 text-xs inline-flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400"></span>{" "}
                Spraying: Safe
              </div>
            </div>

            <StatCard
              label="Soil Moisture"
              value="62%"
              subtext="Optimal for Wheat"
              icon={Droplets}
              colorClass="bg-emerald-500"
            />

            <StatCard
              label="Est. Revenue"
              value="₹42.5k"
              subtext="Harvest in 15 days"
              icon={TrendingUp}
              colorClass="bg-amber-500"
            />

            <StatCard
              label="Active Tasks"
              value="3"
              subtext="1 High Priority"
              icon={ClipboardList}
              colorClass="bg-indigo-500"
            />
          </section>

          {/* B. Operational & Business Layer */}
          <section className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left: Task Management (The "Munshi") */}
            <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
              <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
                <h3 className="font-bold text-slate-800">Today's Tasks</h3>
                <button className="text-sm text-emerald-600 font-medium hover:underline">
                  View All
                </button>
              </div>
              <div className="p-2">
                {TASKS.map((task) => (
                  <TaskRow key={task.id} task={task} />
                ))}
              </div>
              {/* Add Task Button */}
              <div className="p-4 border-t border-slate-100">
                <button className="w-full py-2 border-2 border-dashed border-slate-300 rounded-xl text-slate-500 text-sm font-medium hover:border-emerald-500 hover:text-emerald-600 transition-colors flex items-center justify-center gap-2">
                  + Add New Log
                </button>
              </div>
            </div>

            {/* Right: Market Prices (The Business) */}
            <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden flex flex-col">
              <div className="px-6 py-4 border-b border-slate-100 bg-slate-50/50">
                <h3 className="font-bold text-slate-800 flex items-center gap-2">
                  <TrendingUp size={18} className="text-emerald-600" /> Live
                  Mandi Rates
                </h3>
              </div>
              <div className="p-6 space-y-2 flex-1">
                {MARKET_PRICES.map((item, idx) => (
                  <MarketRow key={idx} item={item} />
                ))}
              </div>
              <div className="p-4 bg-emerald-50 border-t border-emerald-100 text-center">
                <p className="text-xs text-emerald-700 font-medium">
                  Last updated: 10 mins ago via APMC API
                </p>
              </div>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
