import React from 'react';
import { Clock } from 'lucide-react';

const LiveUpdates = ({ updates = [] }) => {
  if (!updates.length) return null;

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden flex flex-col h-[400px]">
      <div className="px-6 py-4 border-b border-slate-100 bg-gradient-to-r from-blue-50 to-white flex items-center justify-between z-10">
        <h3 className="text-lg font-semibold text-slate-800 flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
          Live Updates
        </h3>
        <span className="text-xs font-medium bg-blue-100 text-blue-700 px-2.5 py-1 rounded-full">New</span>
      </div>
      
      <div className="flex-1 overflow-hidden relative group">
        {/*
          Using CSS for continuous vertical scroll with pause on hover
        */}
        <div className="absolute top-0 w-full animate-scroll-up group-hover:pause-animation px-4 py-2">
          {/* Duplicate for seamless infinite loop */}
          {[...updates, ...updates].map((update, index) => (
            <div 
              key={index} 
              className="mb-4 p-4 rounded-xl border border-slate-50 hover:border-blue-100 hover:bg-blue-50/50 hover:shadow-sm transition-all duration-200 cursor-default flex gap-4"
            >
              <div className="flex-shrink-0 pt-1">
                <div className="w-10 h-10 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center font-bold text-sm">
                  {update.title.charAt(0)}
                </div>
              </div>
              <div className="flex-1">
                <h4 className="font-semibold text-slate-800 mb-1">{update.title}</h4>
                <p className="text-sm text-slate-500 line-clamp-2 leading-relaxed">
                  {update.description}
                </p>
                <div className="mt-2 flex items-center gap-1.5 text-xs text-slate-400">
                  <Clock size={12} />
                  <span>{update.time}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style dangerouslySetInnerHTML={{__html:`
        @keyframes scroll-up {
          0% { transform: translateY(0); }
          100% { transform: translateY(-50%); } 
        }
        .animate-scroll-up {
          animation: scroll-up 20s linear infinite;
        }
        .pause-animation {
          animation-play-state: paused !important;
        }
        /* Allowing manual scroll on hover while animation is paused */
        .group:hover {
           overflow-y: auto;
        }
      `}} />
    </div>
  );
};

export default LiveUpdates;
