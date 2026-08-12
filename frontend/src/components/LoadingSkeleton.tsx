import React from 'react';

export const LoadingSkeleton: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#021B12] text-white flex flex-col items-center justify-center p-6 space-y-8 animate-pulse">
      <div className="w-16 h-16 rounded-full border-4 border-[#00FF75] border-t-transparent animate-spin" />
      <div className="text-center space-y-3">
        <h2 className="text-xl font-bold text-[#00FF75] tracking-wide">
          Connecting to METATECH Express REST API...
        </h2>
        <p className="text-sm text-gray-400 max-w-sm">
          Fetching dynamic page content, strategic pillars, and tech spectrum data.
        </p>
      </div>
      <div className="w-full max-w-xl space-y-4 pt-4">
        <div className="h-12 bg-[#06291d] rounded-2xl w-3/4 mx-auto" />
        <div className="h-6 bg-[#06291d] rounded-xl w-1/2 mx-auto" />
        <div className="h-48 bg-[#06291d] rounded-3xl w-full" />
      </div>
    </div>
  );
};
