
import React from "react";
import { MapPin, AlertTriangle, Info } from "lucide-react";

const DisasterInfoCard = ({
  disasterType = "Earthquake",
  locationName = "Himachal Pradesh, India",
  additionalInfo = "A magnitude 6.5 earthquake struck the region at 3:45 PM local time. Multiple aftershocks have been reported in the surrounding areas. Emergency services have been deployed and rescue operations are underway. Residents are advised to stay in open areas and follow official guidelines.",
  latitude = 32.084,
  longitude = 77.1734,
}) => {
  return (
    <div className="min-h-screen w-screen flex justify-center items-center bg-gradient-to-br from-[#0a0a0a] via-[#1a1a1a] to-[#0a0a0a] text-white font-[Segoe_UI] relative overflow-hidden">
      {/* Custom Scrollbar Styles */}
      <style>{`
        /* Custom Scrollbar */
        ::-webkit-scrollbar {
          width: 10px;
        }
        ::-webkit-scrollbar-track {
          background: #111;
          border-radius: 10px;
        }
        ::-webkit-scrollbar-thumb {
          background: linear-gradient(180deg, #ff0000, #ff4d4d);
          border-radius: 10px;
          box-shadow: 0 0 10px rgba(255, 0, 0, 0.6);
          transition: all 0.3s ease;
        }
        ::-webkit-scrollbar-thumb:hover {
          background: linear-gradient(180deg, #ff4d4d, #ff9999);
          box-shadow: 0 0 20px rgba(255, 0, 0, 0.8);
          transform: scaleX(1.1);
        }
      `}</style>

      <div className="flex justify-center items-stretch w-full max-w-7xl h-[80vh] rounded-3xl shadow-[0_0_40px_rgba(255,0,0,0.4)] border-2 border-red-600 overflow-hidden">
        {/* LEFT HALF */}
        <div className="w-1/2 bg-gradient-to-br from-black to-[#1a1a1a] p-8 flex flex-col border-r-2 border-red-600">
          <div className="flex items-center gap-2 mb-4">
            <MapPin className="w-6 h-6 text-red-500 animate-pulse" />
            <h3 className="text-xl font-semibold text-red-500 tracking-wide drop-shadow-[0_0_10px_rgba(255,0,0,0.7)]">
              Location Map
            </h3>
          </div>

          <div className="flex-1 bg-[#0d0d0d] border-2 border-[#333] rounded-3xl overflow-hidden shadow-[0_0_30px_rgba(255,0,0,0.2)] flex items-center justify-center hover:border-red-600 transition-all duration-300">
            <div className="text-center">
              <MapPin className="w-16 h-16 text-[#555] mx-auto mb-4 animate-pulse" />
              <p className="text-gray-400 text-lg font-medium">
                Map will be displayed here
              </p>
              <p className="text-gray-500 text-sm mt-2">
                (Google Maps, Mapbox, or Leaflet)
              </p>
            </div>
          </div>

          <div className="mt-6 p-4 bg-[#111] rounded-2xl border border-[#333] shadow-[0_0_20px_rgba(255,0,0,0.2)] hover:shadow-[0_0_30px_rgba(255,0,0,0.4)] transition-all duration-300">
            <p className="text-sm text-gray-400 mb-1">Affected Area:</p>
            <p className="text-lg font-semibold text-white tracking-wide">
              {locationName}
            </p>
          </div>
        </div>

        {/* RIGHT HALF */}
        <div className="w-1/2 bg-[#0a0a0a] p-8 flex flex-col overflow-y-auto scrollbar-thin scrollbar-thumb-red-500 scrollbar-track-[#111]">
          <div className="flex items-center gap-3 mb-6 pb-4 border-b-2 border-red-600">
            <AlertTriangle className="w-8 h-8 text-red-500 animate-pulse" />
            <h2 className="text-3xl font-bold text-red-500 tracking-wider drop-shadow-[0_0_20px_rgba(255,0,0,0.5)]">
              {disasterType}
            </h2>
          </div>

          <div className="flex-1 space-y-6">
            <div className="flex items-center gap-2 mb-2">
              <Info className="w-6 h-6 text-[#ff6b6b] animate-pulse" />
              <h3 className="text-xl font-semibold text-gray-100">
                Disaster Details
              </h3>
            </div>

            <div className="bg-[#1a1a1a] border border-red-600 rounded-2xl p-5 shadow-[0_0_20px_rgba(255,0,0,0.3)] hover:shadow-[0_0_40px_rgba(255,0,0,0.5)] transition-all duration-300">
              <p className="text-sm text-gray-400 mb-2">Disaster Type</p>
              <p className="text-2xl font-bold text-red-500">{disasterType}</p>
            </div>

            <div className="bg-[#101010] border border-[#333] rounded-2xl p-5 shadow-[0_0_20px_rgba(255,0,0,0.2)] hover:border-red-600 hover:shadow-[0_0_40px_rgba(255,0,0,0.4)] transition-all duration-300">
              <p className="text-sm text-gray-400 mb-2">Location</p>
              <p className="text-xl font-semibold text-gray-200">
                {locationName}
              </p>
            </div>

            <div className="bg-[#0d0d0d] border border-[#333] rounded-2xl p-5 shadow-[0_0_20px_rgba(255,0,0,0.2)] hover:border-red-600 hover:shadow-[0_0_40px_rgba(255,0,0,0.5)] transition-all duration-300">
              <p className="text-sm text-gray-400 mb-3 font-semibold">
                Additional Information
              </p>
              <p className="text-base text-gray-300 leading-relaxed">
                {additionalInfo}
              </p>
            </div>

            <div className="flex justify-center pt-6">
              <button className="w-full max-w-md bg-gradient-to-r from-red-600 to-[#ff6b6b] text-white py-3 rounded-3xl font-semibold shadow-[0_0_30px_rgba(255,0,0,0.4)] hover:shadow-[0_0_50px_rgba(255,0,0,0.7)] hover:scale-[1.02] transition-all duration-300">
                Share Info
              </button>
            </div>

            <div className="mt-6 pt-4 border-t border-[#222]">
              <p className="text-sm text-gray-500">
                Last Updated:{" "}
                <span className="text-gray-300">
                  {new Date().toLocaleString()}
                </span>{" "}
                | Status:{" "}
                <span className="text-red-500 font-semibold">
                  Active Emergency
                </span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DisasterInfoCard;
