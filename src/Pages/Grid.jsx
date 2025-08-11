import React, { useState } from "react";
import Today from "./Today";
import History from "./History";
import Insights from "./Insights";
import Caffeine from "./Caffeine";
import Achievement from "./Achievement";
import Share from "./Share";

const Grid = () => {
  const [activeTab, setActiveTab] = useState("Today"); // Default tab

  const renderContent = () => {
    switch (activeTab) {
      case "Today":
        return <Today />;
      case "History":
        return <History />;
      case "Insights":
        return <Insights />;
      case "Caffeine":
        return <Caffeine />;
      case "Achievement":
        return <Achievement />;
      case "Share":
        return <Share />;
      default:
        return <Today />; // Fallback
    }
  };

  return (
    <div className="md:max-w-[90rem] md:w-[90rem] w-[23rem] shadow-lg h-auto mx-auto px-2 mt-5 rounded-2xl">
      {/* Horizontal scroll container */}
      <div className="flex w-full bg-gray-100 overflow-x-auto md:overflow-x-hidden scrollbar-hide">
        {[
          "Today",
          "History",
          "Insights",
          "Caffeine",
          "Achievement",
          "Share",
        ].map((tab) => (
          <h1
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`flex-shrink-0 px-4 py-2 cursor-pointer md:flex-1 md:text-center ${
              activeTab === tab
                ? "font-bold text-blue-500 duration-300 transition"
                : ""
            }`}
          >
            {tab}
          </h1>
        ))}
      </div>

      {/* Dynamic content */}
      <div className="p-4">{renderContent()}</div>
    </div>
  );
};

export default Grid;



