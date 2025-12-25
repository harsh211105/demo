import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sprout,
  Globe,
  ChevronRight,
  Leaf,
  BarChart3,
  Smartphone,
  ShieldCheck,
  Menu,
  X,
  Tractor,
  Droplets,
  Sun,
} from "lucide-react";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { useNavigate } from "react-router-dom";

const AbstractDashboard = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2, duration: 0.8 }}
      className="mt-20 relative mx-auto max-w-5xl"
    >
      <div className="rounded-2xl border border-slate-200 bg-white/80 backdrop-blur-md p-2 shadow-2xl">
        <div className="rounded-xl bg-slate-50 border border-slate-100 overflow-hidden aspect-[16/9] relative">
          {/* Simulated Dashboard UI */}
          <div className="absolute inset-0 grid grid-cols-12 grid-rows-6 gap-4 p-6">
            {/* Sidebar */}
            <div className="col-span-2 row-span-6 bg-white rounded-lg border border-slate-200 shadow-sm p-4 space-y-3">
              <div className="h-8 w-8 bg-emerald-100 rounded-md mb-6"></div>
              {[1, 2, 3, 4, 5].map((i) => (
                <div key={i} className="h-2 w-full bg-slate-100 rounded"></div>
              ))}
            </div>
            {/* Main Chart Area */}
            <div className="col-span-7 row-span-4 bg-white rounded-lg border border-slate-200 shadow-sm p-6 relative overflow-hidden">
              <div className="flex justify-between mb-4">
                <div className="h-4 w-32 bg-slate-100 rounded"></div>
                <Badge variant="secondary">Live Data</Badge>
              </div>
              <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-emerald-50 to-transparent"></div>
              <svg
                className="w-full h-full absolute bottom-0"
                preserveAspectRatio="none"
              >
                <path
                  d="M0,100 Q30,80 60,90 T120,60 T180,80 T240,40 T300,50 V150 H0 Z"
                  fill="rgba(16, 185, 129, 0.1)"
                  stroke="#10b981"
                  strokeWidth="2"
                />
              </svg>
            </div>
            {/* Right Stats */}
            <div className="col-span-3 row-span-2 bg-emerald-600 rounded-lg shadow-lg p-4 text-white">
              <div className="text-emerald-100 text-xs uppercase font-semibold">
                Projected Yield
              </div>
              <div className="text-3xl font-bold mt-1">+24%</div>
            </div>
            <div className="col-span-3 row-span-2 bg-white rounded-lg border border-slate-200 p-4">
              <div className="flex items-center gap-2 mb-2">
                <Droplets className="h-4 w-4 text-blue-500" />
                <span className="text-xs font-semibold text-slate-500">
                  Moisture
                </span>
              </div>
              <div className="text-2xl font-bold text-slate-800">62%</div>
            </div>
            {/* Bottom Row */}
            <div className="col-span-10 row-span-2 bg-white rounded-lg border border-slate-200 p-4 flex items-center gap-6">
              <div className="flex-1 space-y-2">
                <div className="h-2 w-1/3 bg-slate-100 rounded"></div>
                <div className="h-2 w-2/3 bg-slate-100 rounded"></div>
              </div>
              <Button size="sm">Action Required</Button>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

const Landing = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [currentLang, setCurrentLang] = useState("EN");

  const navigate = useNavigate();

  const languages = [
    { code: "EN", label: "English" },
    { code: "HI", label: "Hindi (हिंदी)" },
    { code: "ES", label: "Spanish (Español)" },
    { code: "FR", label: "French (Français)" },
  ];

  // Animation Variants
  const fadeInUp = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans selection:bg-emerald-100 selection:text-emerald-900">
      {/* --- Navigation Bar --- */}
      <nav className="fixed w-full top-0 z-50 bg-white/80 backdrop-blur-lg border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <div className="flex items-center gap-2 cursor-pointer">
              <Sprout className="h-5 w-5 text-emerald-600" />
              <span className="text-xl font-bold tracking-tight text-slate-900">
                AgroNavis
              </span>
            </div>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-6">
              <a
                href="#solutions"
                className="text-sm font-medium text-slate-600 hover:text-emerald-600 transition-colors"
              >
                Solutions
              </a>
              <div className="h-4 w-px bg-slate-200"></div>
              <Button>Get Started</Button>
            </div>

            {/* Mobile Menu Toggle */}
            <div className="md:hidden flex items-center gap-4">
              <button onClick={() => setLangOpen(!langOpen)} className="p-2">
                <Globe className="h-5 w-5 text-slate-600" />
              </button>
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="text-slate-600"
              >
                {isMenuOpen ? <X /> : <Menu />}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* --- Hero Section --- */}
      <section className="relative pt-32 pb-20 lg:pt-48 overflow-hidden">
        {/* Background Gradients */}

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial="hidden" animate="visible" variants={fadeInUp}>
            <h1 className="text-5xl lg:text-7xl font-bold tracking-tight text-slate-900 mb-6 max-w-4xl mx-auto leading-[1.1]">
              Farming Intelligence <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-teal-500">
                From Soil to Sale.
              </span>
            </h1>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto mb-10 leading-relaxed">
              AgroNavis unifies your farm’s ecosystem. Plan crops, monitor
              health with AI, and sell directly to marketplaces—all in one
              intuitive dashboard.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button
                size="lg"
                variant="default"
                className="h-12 px-8 text-lg backdrop-blur-sm bg-emerald-500 hover:bg-emerald-700 text-white"
                onClick={() => navigate("/app/dashboard")}
              >
                Get Started
              </Button>
            </div>
          </motion.div>

          {/* Hero Dashboard Abstract UI */}
          {<AbstractDashboard />}
        </div>
      </section>

      {/* --- Bento Grid Features Section --- */}
      <section id="solutions" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Everything you need to grow
            </h2>
            <p className="mt-4 text-lg text-slate-600">
              Replaces 5+ disconnected tools with one cohesive platform.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Large Card Left */}
            <motion.div
              whileHover={{ y: -5 }}
              className="md:col-span-2 bg-slate-50 rounded-3xl p-8 border border-slate-200 relative overflow-hidden group"
            >
              <div className="relative z-10">
                <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center mb-6">
                  <BarChart3 className="h-6 w-6 text-emerald-600" />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-2">
                  End-to-End Analytics
                </h3>
                <p className="text-slate-600 max-w-md">
                  Our AI analyzes historical soil data, weather patterns, and
                  market trends to give you a single "Confidence Score" for your
                  harvest.
                </p>
              </div>
              <div className="absolute right-0 bottom-0 w-1/2 h-full bg-gradient-to-l from-white/50 to-transparent"></div>
              {/* Abstract decorative chart */}
              <div className="absolute right-[-20px] bottom-[-20px] opacity-10 group-hover:opacity-20 transition-opacity">
                <BarChart3 className="h-64 w-64 text-emerald-600" />
              </div>
            </motion.div>

            {/* Tall Card Right */}
            <motion.div
              whileHover={{ y: -5 }}
              className="bg-emerald-900 rounded-3xl p-8 border border-emerald-800 text-white relative overflow-hidden"
            >
              <div className="w-12 h-12 bg-emerald-800 rounded-xl flex items-center justify-center mb-6">
                <ShieldCheck className="h-6 w-6 text-emerald-300" />
              </div>
              <h3 className="text-2xl font-bold mb-2">Crop Doctor</h3>
              <p className="text-emerald-100/80 mb-8">
                Snap a photo of a leaf. Our vision model detects diseases
                instantly.
              </p>
              <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-emerald-950/50 to-transparent"></div>
            </motion.div>

            {/* Small Card 1 */}
            <motion.div
              whileHover={{ y: -5 }}
              className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm"
            >
              <Tractor className="h-8 w-8 text-orange-500 mb-4" />
              <h3 className="text-lg font-bold text-slate-900">Fleet Mgmt</h3>
              <p className="text-sm text-slate-500 mt-2">
                Track fuel & maintenance logs automatically.
              </p>
            </motion.div>

            {/* Small Card 2 */}
            <motion.div
              whileHover={{ y: -5 }}
              className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm"
            >
              <Smartphone className="h-8 w-8 text-blue-500 mb-4" />
              <h3 className="text-lg font-bold text-slate-900">Offline Mode</h3>
              <p className="text-sm text-slate-500 mt-2">
                Works perfectly in fields with zero connectivity.
              </p>
            </motion.div>

            {/* Wide Card Bottom */}
            <motion.div
              whileHover={{ y: -5 }}
              className="md:col-span-1 bg-gradient-to-br from-emerald-50 to-white rounded-3xl p-8 border border-emerald-100"
            >
              <Leaf className="h-8 w-8 text-emerald-600 mb-4" />
              <h3 className="text-lg font-bold text-slate-900">
                Sustainable Growth
              </h3>
              <p className="text-sm text-slate-500 mt-2">
                Carbon credit calculation built-in.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* --- Simple Stats / Trust --- */}
      <section className="py-20 border-y border-slate-200 bg-slate-50/50">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { label: "Active Farmers", value: "12,000+" },
            { label: "Acres Managed", value: "450k" },
            { label: "Data Points", value: "25M+" },
            { label: "Crop Yield Incr.", value: "30%" },
          ].map((stat, i) => (
            <div key={i}>
              <div className="text-3xl md:text-4xl font-bold text-slate-900 mb-1">
                {stat.value}
              </div>
              <div className="text-sm font-medium text-slate-500 uppercase tracking-wide">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* --- CTA Section --- */}
      <section className="py-32 bg-white relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6 tracking-tight">
            Ready to harvest smarter?
          </h2>
          <p className="text-lg text-slate-600 mb-10 max-w-2xl mx-auto">
            Join the agricultural revolution. AgroNavis is the only tool you
            need to manage your farm's past, present, and future.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Button size="lg" className="rounded-full px-8 h-14 text-lg">
              Get Started for Free
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="rounded-full px-8 h-14 text-lg"
            >
              Talk to Sales
            </Button>
          </div>
          <p className="mt-6 text-sm text-slate-400">
            No credit card required • Cancel anytime
          </p>
        </div>
      </section>

      {/* --- Footer --- */}
      <footer className="bg-slate-50 pt-16 pb-8 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-2">
              <div className="bg-emerald-600 p-1.5 rounded-lg">
                <Sprout className="h-4 w-4 text-white" />
              </div>
              <span className="font-bold text-slate-900">AgroNavis</span>
            </div>
            <div className="flex gap-8 text-sm text-slate-500">
              <a href="#" className="hover:text-emerald-600">
                Privacy
              </a>
              <a href="#" className="hover:text-emerald-600">
                Terms
              </a>
              <a href="#" className="hover:text-emerald-600">
                Support
              </a>
            </div>
            <div className="text-sm text-slate-400">© 2024 AgroNavis Inc.</div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Landing;
