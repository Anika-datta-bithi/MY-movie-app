import React from "react";

export default function DramaticNavbar() {
  return (
    <div className="bg-black text-white px-6 py-4">
      {/* Top Navbar */}
      <div className="flex items-center justify-between">
        {/* Logo */}
        <h1 className="text-yellow-500 font-bold text-xl">DRAMATIC</h1>

        {/* Menu */}
        <div className="flex gap-6 text-sm">
          <span className="cursor-pointer hover:text-yellow-500">HOME</span>
          <span className="cursor-pointer hover:text-yellow-500">TV SHOW</span>
          <span className="cursor-pointer hover:text-yellow-500">Blog</span>
          <span className="cursor-pointer hover:text-yellow-500">NEW</span>
        </div>

        {/* Search + Profile */}
        <div className="flex items-center gap-4">
          <input
            type="text"
            placeholder="Search"
            className="bg-gray-800 px-3 py-1 rounded-full text-sm outline-none"
          />
          <div className="w-8 h-8 bg-yellow-500 rounded-full"></div>
        </div>
      </div>

      {/* Category Buttons */}
      <div className="flex gap-4 mt-6">
        {[
          "All",
          "Bollywood",
          "Tollywood",
          "Mollywood",
          "Hollywood",
        ].map((item, index) => (
          <button
            key={index}
            className={`px-4 py-2 rounded-full border text-sm ${
              item === "All"
                ? "bg-yellow-500 text-black border-yellow-500"
                : "border-gray-500 hover:border-yellow-500 hover:text-yellow-500"
            }`}
          >
            {item}
          </button>
        ))}
      </div>
    </div>
  );
}