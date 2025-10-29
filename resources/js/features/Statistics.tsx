import React from "react";
// import { stats } from "@/data/statistics";
import CountUp from "react-countup";
import { Statistic as StatisticType } from "@/types/customTypes";

function Statistics({ stats }: { stats: StatisticType[] }) {
  return (
    <div className="bg-[#F8FAFC] border border-none my-10 p-8 relative">
      <div className="flex justify-between relative">
        {stats.map((stat, index) => (
          <div
            key={index}
            className="relative flex flex-col justify-center items-center flex-1 py-6 text-center"
          >
            {/* Animated Number with + always visible */}
            <h2 className="text-3xl font-bold text-gray-900 flex items-baseline">
              <CountUp end={stat.value} duration={2.5} separator="," />
              <span className="ml-1">+</span>
            </h2>

            {/* Description */}
            <p className="text-gray-600 mt-2">{stat.description}</p>

            {/* Vertical Divider */}
            {index < stats.length - 1 && (
              <div className="absolute right-0 top-1/2 -translate-y-1/2 h-1/2 w-[2px] bg-[#94A3B8]" />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default Statistics;