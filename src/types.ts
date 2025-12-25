// types.ts

export interface UserProfile {
  id: string;
  name: string;
  avatar_url?: string;
  farm_name: string;
  location: string; // e.g., "Lucknow, UP"
}

// The "Context" - Real-time stats from sensors
export interface FarmMetrics {
  soil_moisture: number; // Percentage (0-100)
  soil_ph: number; // 0-14
  nitrogen_level: "low" | "optimal" | "high";
  battery_status: number; // Sensor battery %
  last_sync: string; // ISO Date string
}

// The "Action" - Daily To-Do list
export interface FarmTask {
  id: string;
  title: string;
  due_time: string;
  priority: "low" | "medium" | "high";
  status: "pending" | "completed";
  category: "irrigation" | "fertilizer" | "pest" | "general";
}

// The "Business" - Market data
export interface MarketPrice {
  id: string;
  crop: string;
  price_per_quintal: number;
  market_name: string;
  trend: "up" | "down" | "stable";
  change_percent: number;
}

// The "Planning" - Weather
export interface WeatherData {
  temp: number;
  condition: "Sunny" | "Rainy" | "Cloudy" | "Storm";
  humidity: number;
  wind_speed: number;
  spray_condition: "safe" | "unsafe"; // Logic based on wind/rain
}
