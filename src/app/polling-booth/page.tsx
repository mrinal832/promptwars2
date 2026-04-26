"use client";

import { useState } from "react";
import { MapPin, Search, Navigation, Info, ExternalLink } from "lucide-react";
import { GoogleMap, useJsApiLoader, Marker } from "@react-google-maps/api";

const containerStyle = {
  width: "100%",
  height: "400px",
};

const center = {
  lat: 28.6139,
  lng: 77.2090,
};

export default function PollingBoothPage() {
  const [location, setLocation] = useState("");
  const { isLoaded } = useJsApiLoader({
    id: "google-map-script",
    googleMapsApiKey: process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || "",
  });

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, this would geocode the location and update map center
  };

  return (
    <div className="min-h-screen bg-white dark:bg-slate-900 py-20 px-4">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-extrabold text-slate-900 dark:text-white mb-4">
            Find Your <span className="text-primary">Polling Booth</span>
          </h1>
          <p className="text-lg text-slate-500 dark:text-slate-400">
            Enter your location or pin code to find your designated polling station.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1 space-y-6">
            <form onSubmit={handleSearch} className="space-y-4">
              <div className="relative">
                <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                <input
                  type="text"
                  placeholder="Enter Area or PIN Code"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 focus:ring-2 focus:ring-primary/20 outline-none"
                />
              </div>
              <button
                type="submit"
                className="w-full py-4 bg-primary text-white rounded-xl font-bold flex items-center justify-center gap-2 hover:opacity-90 transition-opacity"
              >
                <Search className="h-5 w-5" /> Search Nearby
              </button>
            </form>

            <div className="p-6 bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-slate-200 dark:border-slate-700">
              <h3 className="font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                <Info className="h-5 w-5 text-primary" /> How it works
              </h3>
              <ul className="text-sm space-y-4 text-slate-600 dark:text-slate-400">
                <li className="flex gap-3">
                  <span className="w-5 h-5 rounded-full bg-primary/10 text-primary flex items-center justify-center text-xs flex-shrink-0">1</span>
                  Enter your residential address or ZIP/PIN code.
                </li>
                <li className="flex gap-3">
                  <span className="w-5 h-5 rounded-full bg-primary/10 text-primary flex items-center justify-center text-xs flex-shrink-0">2</span>
                  The map will show the nearest polling stations.
                </li>
                <li className="flex gap-3">
                  <span className="w-5 h-5 rounded-full bg-primary/10 text-primary flex items-center justify-center text-xs flex-shrink-0">3</span>
                  Confirm your station on your Voter Information Slip.
                </li>
              </ul>
            </div>

            <a 
              href="https://electoralsearch.eci.gov.in/" 
              target="_blank" 
              className="flex items-center justify-between p-4 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-primary transition-colors group"
            >
              <span className="text-sm font-bold text-slate-700 dark:text-slate-300">Official Booth Search</span>
              <ExternalLink className="h-4 w-4 text-slate-400 group-hover:text-primary transition-colors" />
            </a>
          </div>

          <div className="lg:col-span-2">
            <div className="rounded-3xl overflow-hidden border border-slate-200 dark:border-slate-700 shadow-xl bg-slate-100 dark:bg-slate-800 min-h-[400px] flex flex-col">
              {isLoaded ? (
                <GoogleMap
                  mapContainerStyle={containerStyle}
                  center={center}
                  zoom={12}
                >
                  <Marker position={center} />
                </GoogleMap>
              ) : (
                <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                    <Navigation className="h-8 w-8 text-primary animate-pulse" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Google Maps Placeholder</h3>
                  <p className="text-slate-500 max-w-sm">
                    {process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY 
                      ? "Loading map..." 
                      : "The Map API key is missing. Please add it to .env.local to enable interactive maps."}
                  </p>
                </div>
              )}
              <div className="p-4 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-700">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 bg-red-500 rounded-full animate-ping" />
                  <span className="text-sm font-medium text-slate-600 dark:text-slate-400">Current showing: Capital Region Offices</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
