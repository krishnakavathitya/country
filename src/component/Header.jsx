import React from "react";

function Header({ search, setSearch, setFilters }) {
  return (
    <header className="bg-gray-100 shadow p-4">
      <div className="flex flex-col md:flex-row items-center justify-between gap-4">
        
        <h2 className="font-bold text-xl text-indigo-600 whitespace-nowrap">
          🌍 Country Explorer
        </h2>

        
        <input
          type="search"
          placeholder="Search by country, region, or code..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className= " flex-1 w-full md:w-1/2 border p-2 rounded focus:ring-2 focus:ring-indigo-400"
        />

        <select
          onChange={(e) => setFilters(e.target.value)}
          className="w-full md:w-auto border p-2 rounded focus:ring-1 focus:ring-indigo-400"
        >
          <option value="ALL">ALL</option>
          <option value="Independent">Independent</option>
          <option value="Dependent">Dependent</option>
        </select>
      </div>
    </header>
  );
}

export default Header;

