
import React from "react";
import { Activity } from "lucide-react";

const AlertifyDashboard = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#1a1a1a] via-[#2d2d2d] to-[#1a1a1a] text-white font-[Segoe_UI] p-4 md:p-6">
      {/* Header */}
      <header className="mb-6 md:mb-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 rounded-lg p-5 md:p-6 sticky top-0 z-50 bg-black/80 backdrop-blur-lg shadow-[0_4px_30px_rgba(255,0,0,0.3)] border-b-2 border-red-600">
        <div className="flex items-center gap-3">
          <Activity className="w-9 h-9 text-red-600 animate-pulse" />
          <h1 className="text-2xl md:text-4xl font-bold text-red-600 tracking-[2px] drop-shadow-[0_0_20px_rgba(255,0,0,0.5)]">
            Alertify: Real-Time Disaster Monitor
          </h1>
        </div>
      </header>

      {/* Main Grid - Two Equal Columns */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 h-[80vh]">
        {/* LEFT COLUMN */}
        <div className="grid grid-rows-2 gap-6 h-full">
          {/* Video Feed */}
          <div className="relative group rounded-2xl overflow-hidden bg-gradient-to-br from-black to-[#1a1a1a] border-[3px] border-red-600 shadow-[0_0_40px_rgba(255,0,0,0.4)] transition-all duration-300 cursor-pointer hover:-translate-y-2 hover:shadow-[0_15px_50px_rgba(255,0,0,0.5)] hover:border-[#ff6b6b] flex flex-col">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-red-600 to-[#ff6b6b]" />
            <div className="p-4 border-b border-[#444] bg-[#1a1a1a]">
              <h2 className="text-xl font-bold text-white">Live Video Feed</h2>
            </div>
            <div className="flex-1 flex items-center justify-center bg-[#0a0a0a]">
              <div className="text-center">
                <div className="w-24 h-24 mx-auto mb-4 rounded-lg flex items-center justify-center bg-[#1a1a1a]">
                  <svg
                    className="w-12 h-12 text-[#666666]"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"
                    />
                  </svg>
                </div>
                <p className="text-sm text-[#888888]">Video Feed Display Area</p>
              </div>
            </div>
          </div>

          {/* Audio Monitor */}
          <div className="relative group rounded-2xl overflow-hidden bg-gradient-to-br from-black to-[#1a1a1a] border-[3px] border-red-600 shadow-[0_0_40px_rgba(255,0,0,0.4)] transition-all duration-300 cursor-pointer hover:-translate-y-2 hover:shadow-[0_15px_50px_rgba(255,0,0,0.5)] hover:border-[#ff6b6b] flex flex-col">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-red-600 to-[#ff6b6b]" />
            <div className="p-4 border-b border-[#444] bg-[#1a1a1a]">
              <h2 className="text-xl font-bold text-white">Audio Monitor</h2>
            </div>
            <div className="flex-1 p-6 bg-[#0a0a0a]">
              <div className="flex items-end justify-around rounded-lg p-4 h-full bg-[#1a1a1a] border-2 border-[#444]">
                {Array.from({ length: 20 }).map((_, i) => (
                  <div
                    key={i}
                    className="rounded-t bg-gradient-to-t from-red-600 to-[#ff6b6b] w-[3.5%] h-[30%]"
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN */}
        <div className="grid grid-rows-2 gap-6 h-full">
          {/* Analysis Panel */}
          <div className="relative group rounded-2xl overflow-hidden bg-gradient-to-br from-black to-[#1a1a1a] border-[3px] border-red-600 shadow-[0_0_40px_rgba(255,0,0,0.4)] transition-all duration-300 cursor-pointer hover:-translate-y-2 hover:shadow-[0_15px_50px_rgba(255,0,0,0.5)] hover:border-[#ff6b6b] flex flex-col">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-red-600 to-[#ff6b6b]" />
            <div className="p-4 border-b border-[#444] bg-[#1a1a1a]">
              <h2 className="text-xl font-bold text-white">Analysis Panel</h2>
            </div>
            <div className="flex-1 p-6 bg-[#0a0a0a]">
              <div className="rounded-lg flex items-center justify-center h-full bg-[#1a1a1a] border-2 border-[#444] text-center">
                <div>
                  <svg
                    className="w-16 h-16 mx-auto mb-2 text-[#666666]"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                    />
                  </svg>
                  <p className="text-sm text-[#888888]">
                    Analysis Display Area
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Event Log */}
          <div className="relative group rounded-2xl overflow-hidden bg-gradient-to-br from-black to-[#1a1a1a] border-[3px] border-red-600 shadow-[0_0_40px_rgba(255,0,0,0.4)] transition-all duration-300 cursor-pointer hover:-translate-y-2 hover:shadow-[0_15px_50px_rgba(255,0,0,0.5)] hover:border-[#ff6b6b] flex flex-col">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-red-600 to-[#ff6b6b]" />
            <div className="p-4 border-b border-[#444] bg-[#1a1a1a]">
              <h2 className="text-xl font-bold text-white">Event Log</h2>
            </div>
            <div className="flex-1 p-6 bg-[#0a0a0a]">
              <div className="space-y-2 overflow-y-auto h-full">
                {[
                ].map((log, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-3 p-4 rounded-lg cursor-pointer bg-[#2a2a2a] border-2 border-[#444] hover:bg-[#3a3a3a] hover:border-red-600 hover:translate-x-1 transition-all"
                  >
                    <span className="font-mono text-sm font-bold text-red-600 whitespace-nowrap">
                      {log.time}
                    </span>
                    <span className="text-sm text-[#e0e0e0]">{log.msg}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AlertifyDashboard;
