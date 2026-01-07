import React from "react";

export const Loader = () => {
  return (
    <div className="flex items-center justify-center py-10">
      <div className="w-16 h-16 border-4 border-gray-200 border-t-blue-600 rounded-full animate-spin"></div>
    </div>
  );
};