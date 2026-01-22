import React from "react";
import { Link } from "react-router-dom";

function Home({ posts, search, filters }) {

  const filteredPosts = posts.filter((country) => {
    const matchesSearch =
      country.name.common.toLowerCase().includes(search.toLowerCase()) ||
      country.region.toLowerCase().includes(search.toLowerCase()) ||
      country.cca3.toLowerCase().includes(search.toLowerCase());

    // const matchesFilter =
    //   filters === "ALL"
    //     ? true
    //     : filters === "Independent"
    //     ? country.independent === true
    //     : country.independent === false;

        let  matchesFilter ;
         if (filters === "ALL") {
          matchesFilter =true; 
         }
         else if (filters === "Independent"){
          matchesFilter = country.independent === true;
         }
         else {
          matchesFilter = country.independent === false;
         }

         return matchesSearch && matchesFilter;
        })


        return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4">
      {filteredPosts.map((country, index) => (
        <Link
          key={index}
          to={`/country/${country.name.common}`}
          style={{ textDecoration: "none", color: "inherit" }}
        >
          <div className="border p-4 shadow-md rounded hover:shadow-lg transition">
            <img
              src={country.flags.svg}
              alt={country.flags.alt || country.name.common}
              width="110px"
            />
            <h3 className="text-lg font-bold mt-2">{country.name.common}</h3>
            <p>
              <strong>Country Code:</strong> {country.cca3}
            </p>
            <p>
              <strong>Region:</strong> {country.region}
            </p>
            <p>
              <strong>Borders:</strong>
            </p>
           

            <ul>
  {country.borders && country.borders.length > 0 ? (
    country.borders.map((border, i) => (
      <li key={i}>
        <Link
          to={`/country/${border}`}
          style={{ color: "black", textDecoration: "none" }}
        >
          {border}
        </Link>
      </li>
    ))
  ) : (
    <li>No border countries</li>
  )}
</ul>

          </div>
        </Link>
      ))}
    </div>
  );
}

export default Home;
