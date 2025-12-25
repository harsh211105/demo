import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  MapPin,
  User,
  Sprout,
  ChevronRight,
  ChevronLeft,
  Check,
  Loader2,
  Tractor,
  Smartphone,
} from "lucide-react";

// --- Types ---
type FormData = {
  fullName: string;
  phone: string;
  language: string;
  location: { lat: number; lng: number } | null;
  farmSize: string;
  farmUnit: string;
  crop: string;
  sowingDate: string;
};

const POPULAR_CROPS = [
  { id: "wheat", name: "Wheat (Gehu)", icon: "🌾" },
  { id: "rice", name: "Rice (Dhaan)", icon: "🍚" },
  { id: "potato", name: "Potato (Aloo)", icon: "🥔" },
  { id: "corn", name: "Corn (Makka)", icon: "🌽" },
  { id: "sugarcane", name: "Sugarcane (Ganna)", icon: "🎋" },
  { id: "mustard", name: "Mustard (Sarson)", icon: "🌼" },
];

const Onboarding = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [gpsLoading, setGpsLoading] = useState(false);

  // Form State
  const [formData, setFormData] = useState<FormData>({
    fullName: "",
    phone: "",
    language: "hi", // Default to Hindi for rural context
    location: null,
    farmSize: "",
    farmUnit: "acre",
    crop: "",
    sowingDate: new Date().toISOString().split("T")[0], // Default today
  });

  // --- Handlers ---

  const handleNext = () => {
    if (step < 3) setStep(step + 1);
  };

  const handleBack = () => {
    if (step > 1) setStep(step - 1);
  };

  const detectLocation = () => {
    setGpsLoading(true);
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setFormData({
            ...formData,
            location: {
              lat: position.coords.latitude,
              lng: position.coords.longitude,
            },
          });
          setGpsLoading(false);
        },
        (error) => {
          console.error("Error getting location", error);
          alert("Could not detect location. Please enable GPS.");
          setGpsLoading(false);
        },
      );
    } else {
      alert("GPS not supported on this device.");
      setGpsLoading(false);
    }
  };

  const handleSubmit = async () => {
    setLoading(true);
    console.log("Submitting Payload to Supabase:", formData);

    // --- SUPABASE INTEGRATION POINT ---
    // 1. await supabase.from('profiles').update({ phone, language })...
    // 2. await supabase.from('farms').insert({ location, size })...
    // 3. await supabase.from('crops').insert({ name: crop, sowing_date })...

    setTimeout(() => {
      setLoading(false);
      navigate("/app/dashboard"); // Redirect to dashboard
    }, 1500);
  };

  // --- Render Steps ---

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4 font-sans">
      <div className="w-full max-w-2xl bg-white rounded-2xl shadow-xl overflow-hidden border border-slate-100">
        {/* Header Progress Bar */}
        <div className="bg-slate-50 px-8 py-6 border-b border-slate-100">
          <div className="flex justify-between mb-4">
            <span
              className={`text-sm font-bold ${step >= 1 ? "text-emerald-600" : "text-slate-400"}`}
            >
              1. You
            </span>
            <span
              className={`text-sm font-bold ${step >= 2 ? "text-emerald-600" : "text-slate-400"}`}
            >
              2. Farm
            </span>
            <span
              className={`text-sm font-bold ${step >= 3 ? "text-emerald-600" : "text-slate-400"}`}
            >
              3. Crop
            </span>
          </div>
          <div className="h-2 w-full bg-slate-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-emerald-500 transition-all duration-500 ease-out"
              style={{ width: `${(step / 3) * 100}%` }}
            ></div>
          </div>
        </div>

        {/* Content Body */}
        <div className="p-8 min-h-[400px]">
          {/* STEP 1: PERSONAL DETAILS */}
          {step === 1 && (
            <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
              <div className="text-center mb-8">
                <h2 className="text-2xl font-bold text-slate-900">
                  Welcome, Farmer
                </h2>
                <p className="text-slate-500">
                  Let's set up your profile for better alerts.
                </p>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Full Name
                  </label>
                  <div className="relative">
                    <User className="absolute left-3 top-3 text-slate-400 h-5 w-5" />
                    <input
                      type="text"
                      value={formData.fullName}
                      onChange={(e) =>
                        setFormData({ ...formData, fullName: e.target.value })
                      }
                      className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-slate-50"
                      placeholder="e.g. Ramesh Kumar"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Mobile Number (For Alerts)
                  </label>
                  <div className="relative">
                    <Smartphone className="absolute left-3 top-3 text-slate-400 h-5 w-5" />
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) =>
                        setFormData({ ...formData, phone: e.target.value })
                      }
                      className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-slate-50"
                      placeholder="+91 98765 43210"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    App Language
                  </label>
                  <select
                    value={formData.language}
                    onChange={(e) =>
                      setFormData({ ...formData, language: e.target.value })
                    }
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-white"
                  >
                    <option value="en">English</option>
                    <option value="hi">Hindi (हिंदी)</option>
                    <option value="gj">Gujarati (ગુજરાતી)</option>
                    <option value="ta">Tamil (தமிழ்)</option>
                  </select>
                </div>
              </div>
            </div>
          )}

          {/* STEP 2: FARM LOCATION */}
          {step === 2 && (
            <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
              <div className="text-center mb-8">
                <h2 className="text-2xl font-bold text-slate-900">
                  Where is your farm?
                </h2>
                <p className="text-slate-500">
                  We need this to show you accurate weather & soil data.
                </p>
              </div>

              <div className="bg-emerald-50 border border-emerald-100 rounded-xl p-6 text-center">
                {!formData.location ? (
                  <div className="py-4">
                    <div className="bg-white p-4 rounded-full w-16 h-16 mx-auto flex items-center justify-center mb-4 shadow-sm">
                      <MapPin className="h-8 w-8 text-emerald-600" />
                    </div>
                    <button
                      onClick={detectLocation}
                      disabled={gpsLoading}
                      className="bg-emerald-600 text-white px-6 py-3 rounded-full font-semibold shadow-lg shadow-emerald-600/20 hover:scale-105 transition-all flex items-center gap-2 mx-auto"
                    >
                      {gpsLoading ? (
                        <Loader2 className="animate-spin" />
                      ) : (
                        <MapPin size={18} />
                      )}
                      {gpsLoading ? "Locating..." : "Use Current GPS Location"}
                    </button>
                    <p className="text-xs text-emerald-600 mt-4 font-medium">
                      Please stand in your field while clicking this.
                    </p>
                  </div>
                ) : (
                  <div className="py-6">
                    <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
                      <Check className="h-8 w-8 text-green-600" />
                    </div>
                    <h3 className="text-lg font-bold text-slate-800">
                      Location Detected!
                    </h3>
                    <p className="text-slate-500 text-sm">
                      {formData.location.lat.toFixed(4)},{" "}
                      {formData.location.lng.toFixed(4)}
                    </p>
                    <button
                      onClick={() =>
                        setFormData({ ...formData, location: null })
                      }
                      className="text-sm text-red-500 underline mt-2"
                    >
                      Retake
                    </button>
                  </div>
                )}
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div className="col-span-2">
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Total Land Size
                  </label>
                  <input
                    type="number"
                    value={formData.farmSize}
                    onChange={(e) =>
                      setFormData({ ...formData, farmSize: e.target.value })
                    }
                    placeholder="e.g. 5"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Unit
                  </label>
                  <select
                    value={formData.farmUnit}
                    onChange={(e) =>
                      setFormData({ ...formData, farmUnit: e.target.value })
                    }
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-white"
                  >
                    <option value="acre">Acres</option>
                    <option value="hectare">Hectares</option>
                    <option value="bigha">Bigha</option>
                  </select>
                </div>
              </div>
            </div>
          )}

          {/* STEP 3: CROP SELECTION */}
          {step === 3 && (
            <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
              <div className="text-center mb-6">
                <h2 className="text-2xl font-bold text-slate-900">
                  What are you growing?
                </h2>
                <p className="text-slate-500">
                  Select your current active crop.
                </p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {POPULAR_CROPS.map((crop) => (
                  <div
                    key={crop.id}
                    onClick={() => setFormData({ ...formData, crop: crop.id })}
                    className={`cursor-pointer rounded-xl p-4 border-2 transition-all text-center hover:shadow-md ${formData.crop === crop.id ? "border-emerald-500 bg-emerald-50" : "border-slate-100 hover:border-emerald-200"}`}
                  >
                    <div className="text-4xl mb-2">{crop.icon}</div>
                    <p className="font-semibold text-slate-800 text-sm">
                      {crop.name}
                    </p>
                  </div>
                ))}
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Sowing Date (When did you plant?)
                </label>
                <input
                  type="date"
                  value={formData.sowingDate}
                  onChange={(e) =>
                    setFormData({ ...formData, sowingDate: e.target.value })
                  }
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
                <p className="text-xs text-slate-400 mt-2">
                  We use this to calculate fertilizer schedules.
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="bg-slate-50 px-8 py-6 border-t border-slate-100 flex justify-between items-center">
          {step > 1 ? (
            <button
              onClick={handleBack}
              className="text-slate-500 font-medium hover:text-slate-800 flex items-center gap-1"
            >
              <ChevronLeft size={20} /> Back
            </button>
          ) : (
            <div></div> // Spacer
          )}

          <button
            onClick={step === 3 ? handleSubmit : handleNext}
            disabled={loading || (step === 2 && !formData.location)}
            className={`flex items-center gap-2 px-8 py-3 rounded-full font-semibold text-white shadow-lg transition-all ${
              step === 2 && !formData.location
                ? "bg-slate-300 cursor-not-allowed"
                : "bg-emerald-600 hover:bg-emerald-700 hover:scale-105 shadow-emerald-600/20"
            }`}
          >
            {loading && <Loader2 className="animate-spin h-4 w-4" />}
            {step === 3 ? (loading ? "Setting up..." : "Finish Setup") : "Next"}
            {!loading && step !== 3 && <ChevronRight size={20} />}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Onboarding;
