import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function CountryRegion() {
  const [countries, setCountries] = useState([]);
  const [regions, setRegions] = useState([]);
  const [selectedRegion, setSelectedRegion] = useState("");

  useEffect(() => {
    fetch("https://restcountries.com/v3.1/all?fields=name,region,flags")
      .then((res) => res.json())
      .then((data) => {
        setCountries(data);
        const uniqueRegions = [...new Set(data.map((c) => c.region))].filter(
          (r) => r !== ""
        );
        setRegions(uniqueRegions);
      })
      .catch((err) => console.error(err));
  }, []);

  return (
    <div className="p-6">
      <h2 className="text-3xl font-bold mb-6 text-center text-indigo-600">
        🌍 Explore Countries by Region
      </h2>

      <div className="flex justify-center mb-6">
        <select
          value={selectedRegion}
          onChange={(e) => setSelectedRegion(e.target.value)}
          className="px-4 py-2 border rounded-lg shadow-md focus:ring-2 focus:ring-indigo-400"
        >
          <option value="">-- Select a Region --</option>
          {regions.map((region, idx) => (
            <option key={idx} value={region}>
              {region}
            </option>
          ))}
        </select>
      </div>

      {selectedRegion ? (
        <div>
          <h3 className="text-2xl font-semibold mb-4 text-gray-800">
            🌏 {selectedRegion} Region
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {countries
              .filter((c) => c.region === selectedRegion)
              .map((c, i) => (

                <Link key={i} to={`/country/${c.name.common} `} >
                  
                <div className="border rounded-xl shadow-lg p-4 hover:shadow-2xl transition transform hover:scale-105 bg-white"
                >
                  <img
                    src={c.flags?.svg}
                    alt={c.name.common}
                    className="w-20 h-12 object-cover rounded mb-3 border"
                  />
                  <h4 className="text-lg font-bold">{c.name.common}</h4>
                  <p className="text-sm text-gray-500">{c.region}</p>
                 
                </div>
               </Link>
              ))}
          </div>
        </div>
      ) : (
        <p className="text-center text-gray-500 mt-10">
          Please select a region to see countries.
        </p>
      )}

      
    </div>
  );
}

export default CountryRegion;



