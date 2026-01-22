
import React, { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";

function CountryDetails() {
  const { countryName } = useParams(); 
  const [country, setCountry] = useState(null);
  const navigate = useNavigate();


  useEffect(()=>{
    async function fetchCountry(){
      try{
        let res;
        if (countryName.length === 3){
          res = await fetch(` https://restcountries.com/v3.1/alpha/${countryName}?fields=name,cca3,flags,region,borders,independent`);
          const data = await res.json();
          setCountry(data[0] || data);
        }  else{
          res = await  fetch (` https://restcountries.com/v3.1/name/${countryName}?/fullText=true&fields=name,cca3,flags,region,borders,independent`);
          const data = await res.json();
          setCountry(data[0]);
        }

      }
      catch (err) { console.log(err)
      }
    }
      fetchCountry();      
    }, [countryName]); 

    if(!country){
      return <p className="p-6">Loading...</p>
    }

  return (
    <div className="p-6">
      <div className="border p-4 shadow rounded max-w-md">
        <img
          src={country.flags.svg}
          alt={country.flags.alt || country.name.common}
          width="150px"
        />
        <h2 className="text-2xl font-bold mt-2">{country.name.common}</h2>
        <p>
          <strong>Country Code:</strong> {country.cca3}
        </p>
        <p>
          <strong>Region:</strong> {country.region}
        </p>
        <p>
          <strong>Borders:</strong>{" "}
          {country.borders && country.borders.length > 0 ? (
            <ul>
              {country.borders.map((border, i) => (
                <li key={i}>
                  <Link
                    to={`/country/${border}`}
                    className="text-black"
                  >
                    {border}
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            "No border countries"
          )}
        </p>
        <p>
          <strong>Independent:</strong> {country.independent ? "Yes" : "No"}
        </p>
      </div>

      <button
        onClick={() => navigate(-1)}
        className="bg-gray-200 px-4 py-2 rounded shadow mt-4 hover:bg-gray-400"
      >
        ⬅ Back
      </button>
    </div>
  );
}

export default CountryDetails;
