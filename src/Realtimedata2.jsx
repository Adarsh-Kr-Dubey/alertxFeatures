// import React, { useState } from 'react';
// import { Search, ChevronLeft, User } from 'lucide-react';
// import DisasterInfoCard from './Information'; // ✅ Import Information component

// /**
//  * RealTimeDataDashboard Component
//  * Displays live feed of disasters and affected places.
//  * Clicking a place opens DisasterInfoCard overlay.
//  */
// const RealTimeDataDashboard = () => {
//   const [selectedSource, setSelectedSource] = useState('Source Home');
//   const [searchQuery, setSearchQuery] = useState('');
//   const [selectedPlace, setSelectedPlace] = useState(null);

//   const liveFeedData = [
//     { id: 1, type: 'Earthquake', location: 'Neuu, Tripede', time: '1min ago', severity: 'high', icon: '🔴' },
//     { id: 2, type: 'Flood', location: 'Blood in Uttarakhand', time: '4min ago', severity: 'medium', icon: '🟡' },
//     { id: 3, type: 'Earthquake', location: 'Various regions', time: '1min ago', severity: 'medium', icon: '🟡' },
//     { id: 4, type: 'Rainfall', location: 'Multiple areas', time: '2min ago', severity: 'low', icon: '⚪' },
//     { id: 5, type: 'Landslide', location: 'Himalayan region', time: '5min ago', severity: 'high', icon: '🔴' },
//     { id: 6, type: 'Cyclone', location: 'Coastal areas', time: '8min ago', severity: 'high', icon: '🔴' },
//     { id: 7, type: 'Drought', location: 'Maharashtra', time: '12min ago', severity: 'medium', icon: '🟡' },
//     { id: 8, type: 'Forest Fire', location: 'Western Ghats', time: '15min ago', severity: 'high', icon: '🔴' },
//     { id: 9, type: 'Flood', location: 'Bihar plains', time: '18min ago', severity: 'medium', icon: '🟡' },
//     { id: 10, type: 'Hailstorm', location: 'Delhi NCR', time: '22min ago', severity: 'low', icon: '⚪' },
//     { id: 11, type: 'Tsunami Warning', location: 'Andaman Islands', time: '25min ago', severity: 'high', icon: '🔴' },
//     { id: 12, type: 'Heavy Rain', location: 'Kerala', time: '28min ago', severity: 'medium', icon: '🟡' },
//     { id: 13, type: 'Earthquake', location: 'Gujarat', time: '32min ago', severity: 'low', icon: '⚪' },
//     { id: 14, type: 'Avalanche', location: 'Kashmir valley', time: '35min ago', severity: 'high', icon: '🔴' },
//     { id: 15, type: 'Thunderstorm', location: 'West Bengal', time: '40min ago', severity: 'low', icon: '⚪' },
//   ];

//   const placesData = [
//     { id: 1, name: 'Himachal', disaster: 'Earthquake, Heavy rain', severity: 'high' },
//     { id: 2, name: 'Uttarakhand', disaster: 'Flood, Landslide', severity: 'high' },
//     { id: 3, name: 'Maharashtra', disaster: 'Drought, Heat wave', severity: 'medium' },
//     { id: 4, name: 'Kerala', disaster: 'Heavy rainfall', severity: 'medium' },
//     { id: 5, name: 'Gujarat', disaster: 'Earthquake', severity: 'low' },
//     { id: 6, name: 'Bihar', disaster: 'Flood', severity: 'medium' },
//     { id: 7, name: 'West Bengal', disaster: 'Thunderstorm, Cyclone', severity: 'high' },
//     { id: 8, name: 'Odisha', disaster: 'Cyclone warning', severity: 'high' },
//     { id: 9, name: 'Rajasthan', disaster: 'Dust storm', severity: 'low' },
//     { id: 10, name: 'Tamil Nadu', disaster: 'Heavy rain', severity: 'medium' },
//     { id: 11, name: 'Karnataka', disaster: 'Drought', severity: 'medium' },
//     { id: 12, name: 'Andhra Pradesh', disaster: 'Cyclone, Flood', severity: 'high' },
//     { id: 13, name: 'Punjab', disaster: 'Hailstorm', severity: 'low' },
//     { id: 14, name: 'Haryana', disaster: 'Heat wave', severity: 'medium' },
//     { id: 15, name: 'Assam', disaster: 'Flood, Landslide', severity: 'high' },
//     { id: 16, name: 'Jammu & Kashmir', disaster: 'Avalanche, Snowfall', severity: 'high' },
//     { id: 17, name: 'Goa', disaster: 'Coastal erosion', severity: 'low' },
//     { id: 18, name: 'Meghalaya', disaster: 'Heavy rainfall', severity: 'medium' },
//   ];

//   const placeSeverityClasses = {
//     high: 'bg-red-900/50 border-2 border-red-500 hover:bg-red-800/60',
//     medium: 'bg-yellow-900/50 border-2 border-yellow-500 hover:bg-yellow-800/60',
//     low: 'bg-green-900/50 border-2 border-green-500 hover:bg-green-800/60',
//   };

//   const handlePlaceClick = (place) => {
//     setSelectedPlace(place);
//   };

//   const closeModal = () => {
//     setSelectedPlace(null);
//   };

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-[#1a1a1a] via-[#2d2d2d] to-[#1a1a1a] text-gray-200">
//       {/* Header */}
//       <div className="sticky top-0 z-40 bg-black/80 backdrop-blur-lg border-b-2 border-red-600 px-6 py-3 flex items-center justify-center shadow-[0_4px_30px_rgba(255,0,0,0.3)]">
//         <button className="p-2 hover:bg-[#333] rounded-full transition-colors absolute left-6">
//           <ChevronLeft className="w-5 h-5 text-gray-300" />
//         </button>
//         <h2 className="text-lg font-semibold text-red-600 drop-shadow-[0_0_10px_rgba(255,0,0,0.4)]">
//           Real Time View
//         </h2>
//         <div className="absolute right-6">
//           <User className="w-6 h-6 text-gray-300" />
//         </div>
//       </div>

//       {/* Content */}
//       <div className="flex flex-col lg:flex-row gap-6 p-6 max-w-screen mx-auto">
//         {/* Left Panel */}
//         <div className="flex-1 bg-gradient-to-br from-black to-[#1a1a1a] border-[3px] border-red-600 shadow-[0_0_40px_rgba(255,0,0,0.4)] rounded-lg p-5">
//           <div className="mb-4">
//             <div className="flex justify-between items-center">
//               <h3 className="text-lg font-semibold text-white mb-3">Live Feed</h3>
//               <select
//                 value={selectedSource}
//                 onChange={(e) => setSelectedSource(e.target.value)}
//                 className="px-4 py-2 bg-[#2a2a2a] border-2 border-[#444] text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500"
//               >
//                 <option>Source Home</option>
//                 <option>Source 1</option>
//                 <option>Source 2</option>
//               </select>
//             </div>
//           </div>

//           <div className="space-y-4 overflow-y-scroll pr-2" style={{ height: '480px' }}>
//             {liveFeedData.map((item) => (
//               <div
//                 key={item.id}
//                 className="border-2 border-[#444] rounded-lg p-4 bg-[#2a2a2a] hover:bg-[#3a3a3a] hover:border-red-600 hover:-translate-y-1 transition-all duration-300 shrink-0"
//                 style={{ minHeight: '110px' }}
//               >
//                 <div className="flex items-start justify-between mb-2">
//                   <div className="w-10 h-10 bg-[#333] rounded-full flex items-center justify-center">
//                     <span className="text-xl">{item.icon}</span>
//                   </div>
//                   <span className="text-xs text-gray-400">{item.time}</span>
//                 </div>
//                 <h4 className="font-semibold text-white mb-1">{item.type}</h4>
//                 <p className="text-sm text-gray-400 mb-2">{item.location}</p>
//               </div>
//             ))}
//           </div>
//         </div>

//         {/* Right Panel */}
//         <div className="flex-1 bg-gradient-to-br from-black to-[#1a1a1a] border-[3px] border-red-600 shadow-[0_0_40px_rgba(255,0,0,0.4)] rounded-lg p-5">
//           <div className="mb-4">
//             <div className="flex justify-between items-center">
//               <h3 className="text-lg font-semibold text-white mb-3">Places</h3>
//               <div className="relative">
//                 <input
//                   type="text"
//                   placeholder="Search..."
//                   value={searchQuery}
//                   onChange={(e) => setSearchQuery(e.target.value)}
//                   className="px-4 py-2 pr-10 bg-[#2a2a2a] border-2 border-[#444] text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500"
//                 />
//                 <Search className="absolute right-3 top-2.5 w-5 h-5 text-gray-400" />
//               </div>
//             </div>
//           </div>

//           <div className="space-y-3 overflow-y-scroll pr-2" style={{ height: '480px' }}>
//             {placesData.map((place) => (
//               <div
//                 key={place.id}
//                 onClick={() => handlePlaceClick(place)}
//                 className={`rounded-lg p-4 cursor-pointer transition-all duration-300 hover:-translate-y-1 shrink-0 ${placeSeverityClasses[place.severity]}`}
//                 style={{ minHeight: '100px' }}
//               >
//                 <h4 className="font-semibold text-white mb-1">{place.name}</h4>
//                 <p className="text-sm text-gray-300">{place.disaster}</p>
//                 <div className="mt-2 flex justify-end">
//                   <div className="w-6 h-6 border-2 border-gray-500 text-gray-400 rounded-full flex items-center justify-center hover:bg-[#333]">
//                     <span className="text-xs">→</span>
//                   </div>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>

//       {/* ✅ Overlay Disaster Info */}
//       {selectedPlace && (
//         <div className="fixed inset-0 z-50 flex justify-center items-center bg-black bg-opacity-80 backdrop-blur-md">
//           <div className="relative w-full h-full overflow-y-auto">
//             <button
//               onClick={closeModal}
//               className="absolute top-4 right-6 z-50 bg-red-600 text-white px-4 py-2 rounded-full shadow-lg hover:bg-red-700 transition"
//             >
//               ✕ Close
//             </button>

//             <DisasterInfoCard
//               disasterType={selectedPlace.disaster.split(',')[0] || 'Disaster'}
//               locationName={selectedPlace.name}
//               additionalInfo={`The region is experiencing ${selectedPlace.disaster}. Severity: ${selectedPlace.severity.toUpperCase()}. Follow safety measures.`}
//             />
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default RealTimeDataDashboard;
import React, { useState } from 'react';
import { Search, ChevronLeft, User } from 'lucide-react';
import DisasterInfoCard from './Information'; // ✅ Import Information component

const RealTimeDataDashboard = () => {
  const [selectedSource, setSelectedSource] = useState('Source Home');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPlace, setSelectedPlace] = useState(null);

  const liveFeedData = [
    { id: 1, type: 'Earthquake', location: 'Neuu, Tripede', time: '1min ago', severity: 'high', icon: '🔴' },
    { id: 2, type: 'Flood', location: 'Blood in Uttarakhand', time: '4min ago', severity: 'medium', icon: '🟡' },
    { id: 3, type: 'Earthquake', location: 'Various regions', time: '1min ago', severity: 'medium', icon: '🟡' },
    { id: 4, type: 'Rainfall', location: 'Multiple areas', time: '2min ago', severity: 'low', icon: '⚪' },
    { id: 5, type: 'Landslide', location: 'Himalayan region', time: '5min ago', severity: 'high', icon: '🔴' },
    { id: 6, type: 'Cyclone', location: 'Coastal areas', time: '8min ago', severity: 'high', icon: '🔴' },
    { id: 7, type: 'Drought', location: 'Maharashtra', time: '12min ago', severity: 'medium', icon: '🟡' },
    { id: 8, type: 'Forest Fire', location: 'Western Ghats', time: '15min ago', severity: 'high', icon: '🔴' },
    { id: 9, type: 'Flood', location: 'Bihar plains', time: '18min ago', severity: 'medium', icon: '🟡' },
    { id: 10, type: 'Hailstorm', location: 'Delhi NCR', time: '22min ago', severity: 'low', icon: '⚪' },
    { id: 11, type: 'Tsunami Warning', location: 'Andaman Islands', time: '25min ago', severity: 'high', icon: '🔴' },
    { id: 12, type: 'Heavy Rain', location: 'Kerala', time: '28min ago', severity: 'medium', icon: '🟡' },
    { id: 13, type: 'Earthquake', location: 'Gujarat', time: '32min ago', severity: 'low', icon: '⚪' },
    { id: 14, type: 'Avalanche', location: 'Kashmir valley', time: '35min ago', severity: 'high', icon: '🔴' },
    { id: 15, type: 'Thunderstorm', location: 'West Bengal', time: '40min ago', severity: 'low', icon: '⚪' },
  ];

  const placesData = [
    { id: 1, name: 'Himachal', disaster: 'Earthquake, Heavy rain', severity: 'high' },
    { id: 2, name: 'Uttarakhand', disaster: 'Flood, Landslide', severity: 'high' },
    { id: 3, name: 'Maharashtra', disaster: 'Drought, Heat wave', severity: 'medium' },
    { id: 4, name: 'Kerala', disaster: 'Heavy rainfall', severity: 'medium' },
    { id: 5, name: 'Gujarat', disaster: 'Earthquake', severity: 'low' },
    { id: 6, name: 'Bihar', disaster: 'Flood', severity: 'medium' },
    { id: 7, name: 'West Bengal', disaster: 'Thunderstorm, Cyclone', severity: 'high' },
    { id: 8, name: 'Odisha', disaster: 'Cyclone warning', severity: 'high' },
    { id: 9, name: 'Rajasthan', disaster: 'Dust storm', severity: 'low' },
    { id: 10, name: 'Tamil Nadu', disaster: 'Heavy rain', severity: 'medium' },
    { id: 11, name: 'Karnataka', disaster: 'Drought', severity: 'medium' },
    { id: 12, name: 'Andhra Pradesh', disaster: 'Cyclone, Flood', severity: 'high' },
    { id: 13, name: 'Punjab', disaster: 'Hailstorm', severity: 'low' },
    { id: 14, name: 'Haryana', disaster: 'Heat wave', severity: 'medium' },
    { id: 15, name: 'Assam', disaster: 'Flood, Landslide', severity: 'high' },
    { id: 16, name: 'Jammu & Kashmir', disaster: 'Avalanche, Snowfall', severity: 'high' },
    { id: 17, name: 'Goa', disaster: 'Coastal erosion', severity: 'low' },
    { id: 18, name: 'Meghalaya', disaster: 'Heavy rainfall', severity: 'medium' },
  ];

  const placeSeverityClasses = {
    high: 'bg-red-900/50 border-2 border-red-500 hover:bg-red-800/60',
    medium: 'bg-yellow-900/50 border-2 border-yellow-500 hover:bg-yellow-800/60',
    low: 'bg-green-900/50 border-2 border-green-500 hover:bg-green-800/60',
  };

  const handlePlaceClick = (place) => {
    setSelectedPlace(place);
  };

  const closeModal = () => {
    setSelectedPlace(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#1a1a1a] via-[#2d2d2d] to-[#1a1a1a] text-gray-200 relative">

      {/* ✅ Custom Scrollbar Style */}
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

      {/* Header */}
      <div className="sticky top-0 z-40 bg-black/80 backdrop-blur-lg border-b-2 border-red-600 px-6 py-3 flex items-center justify-center shadow-[0_4px_30px_rgba(255,0,0,0.3)]">
        <button className="p-2 hover:bg-[#333] rounded-full transition-colors absolute left-6">
          <ChevronLeft className="w-5 h-5 text-gray-300" />
        </button>
        <h2 className="text-lg font-semibold text-red-600 drop-shadow-[0_0_10px_rgba(255,0,0,0.4)]">
          Real Time View
        </h2>
        <div className="absolute right-6">
          <User className="w-6 h-6 text-gray-300" />
        </div>
      </div>

      {/* Main Content */}
      <div className="flex flex-col lg:flex-row gap-6 p-6 max-w-screen mx-auto">

        {/* LEFT PANEL */}
        <div className="flex-1 bg-gradient-to-br from-black to-[#1a1a1a] border-[3px] border-red-600 shadow-[0_0_40px_rgba(255,0,0,0.4)] rounded-lg p-5 overflow-hidden">
          <div className="mb-4">
            <div className="flex justify-between items-center">
              <h3 className="text-lg font-semibold text-white mb-3">Live Feed</h3>
              <select
                value={selectedSource}
                onChange={(e) => setSelectedSource(e.target.value)}
                className="px-4 py-2 bg-[#2a2a2a] border-2 border-[#444] text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500"
              >
                <option>Source Home</option>
                <option>Source 1</option>
                <option>Source 2</option>
              </select>
            </div>
          </div>

          {/* Scrollable Feed */}
          <div className="space-y-4 overflow-y-scroll pr-2" style={{ height: '480px' }}>
            {liveFeedData.map((item) => (
              <div
                key={item.id}
                className="border-2 border-[#444] rounded-lg p-4 bg-[#2a2a2a] hover:bg-[#3a3a3a] hover:border-red-600 hover:-translate-y-1 transition-all duration-300 shrink-0"
                style={{ minHeight: '110px' }}
              >
                <div className="flex items-start justify-between mb-2">
                  <div className="w-10 h-10 bg-[#333] rounded-full flex items-center justify-center">
                    <span className="text-xl">{item.icon}</span>
                  </div>
                  <span className="text-xs text-gray-400">{item.time}</span>
                </div>
                <h4 className="font-semibold text-white mb-1">{item.type}</h4>
                <p className="text-sm text-gray-400 mb-2">{item.location}</p>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT PANEL */}
        <div className="flex-1 bg-gradient-to-br from-black to-[#1a1a1a] border-[3px] border-red-600 shadow-[0_0_40px_rgba(255,0,0,0.4)] rounded-lg p-5 overflow-hidden">
          <div className="mb-4">
            <div className="flex justify-between items-center">
              <h3 className="text-lg font-semibold text-white mb-3">Places</h3>
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="px-4 py-2 pr-10 bg-[#2a2a2a] border-2 border-[#444] text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500"
                />
                <Search className="absolute right-3 top-2.5 w-5 h-5 text-gray-400" />
              </div>
            </div>
          </div>

          {/* Scrollable Places */}
          <div className="space-y-3 overflow-y-scroll pr-2" style={{ height: '480px' }}>
            {placesData.map((place) => (
              <div
                key={place.id}
                onClick={() => handlePlaceClick(place)}
                className={`rounded-lg p-4 cursor-pointer transition-all duration-300 hover:-translate-y-1 shrink-0 ${placeSeverityClasses[place.severity]}`}
                style={{ minHeight: '100px' }}
              >
                <h4 className="font-semibold text-white mb-1">{place.name}</h4>
                <p className="text-sm text-gray-300">{place.disaster}</p>
                <div className="mt-2 flex justify-end">
                  <div className="w-6 h-6 border-2 border-gray-500 text-gray-400 rounded-full flex items-center justify-center hover:bg-[#333]">
                    <span className="text-xs">→</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ✅ Information Overlay */}
      {selectedPlace && (
        <div className="fixed inset-0 z-50 flex justify-center items-center bg-black bg-opacity-80 backdrop-blur-md animate-fadeIn">
          <div className="relative w-full h-full overflow-y-auto">
            <button
              onClick={closeModal}
              className="absolute top-4 right-6 z-50 bg-red-600 text-white px-4 py-2 rounded-full shadow-lg hover:bg-red-700 transition"
            >
              ✕ Close
            </button>

            <DisasterInfoCard
              disasterType={selectedPlace.disaster.split(',')[0] || 'Disaster'}
              locationName={selectedPlace.name}
              additionalInfo={`The region is experiencing ${selectedPlace.disaster}. Severity: ${selectedPlace.severity.toUpperCase()}. Follow safety measures.`}
            />
          </div>
        </div>
      )}

      {/* Fade In Animation */}
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: scale(0.97); }
          to { opacity: 1; transform: scale(1); }
        }
        .animate-fadeIn {
          animation: fadeIn 0.4s ease-in-out;
        }
      `}</style>
    </div>
  );
};

export default RealTimeDataDashboard;
