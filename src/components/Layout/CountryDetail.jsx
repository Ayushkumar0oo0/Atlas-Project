import { useEffect, useState, useTransition } from "react";
import { NavLink, useParams } from "react-router-dom";
import { getCountryIndData } from "../../api/postApi";
import { Loader } from "../UI/Loader";

function CountryDetails() {
  const params = useParams();
  const [isPending, startTransition] = useTransition();
  const [country, setCountry] = useState(null);

  useEffect(() => {
    startTransition(async () => {
      try {
        const res = await getCountryIndData(params.id);
        if (res.status === 200) {
          setCountry(res.data[0]);
          
        }
      } catch (error) {
        console.error("Error fetching country details:", error);
      }
    });
  }, [params.id]);

  if (isPending)
    return (
      <div className="flex justify-center items-center min-h-screen">
        <Loader />
      </div>
    );

  return (
    <section className="container mx-auto px-4 py-24 min-h-screen flex items-center justify-center">
      {country && (
        <div className="bg-white shadow-xl rounded-2xl overflow-hidden max-w-5xl w-full p-8 md:p-12">
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            {/* Flag Image */}
            <div className="w-full flex justify-center shadow-md rounded-lg overflow-hidden border border-gray-100">
              <img
                src={country.flags.svg}
                alt={country.flags.alt || country.name.common}
                className="w-full h-auto object-cover max-h-[400px]"
              />
            </div>

            {/* Content */}
            <div className="flex flex-col gap-6">
              <h1 className="text-4xl font-extrabold text-gray-900 mb-4 border-b pb-4">
                {country.name.official}
              </h1>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-8 text-gray-700">
                <p>
                  <span className="font-semibold text-gray-900">Native Names:</span>{" "}
                  {country.name?.nativeName
                    ? Object.values(country.name.nativeName)
                        .map((n) => n.common)
                        .join(", ")
                    : country.name.common}
                </p>
                <p>
                  <span className="font-semibold text-gray-900">Population:</span>{" "}
                  {country.population.toLocaleString()}
                </p>
                <p>
                  <span className="font-semibold text-gray-900">Region:</span>{" "}
                  {country.region}
                </p>
                <p>
                  <span className="font-semibold text-gray-900">Sub Region:</span>{" "}
                  {country.subregion || "N/A"}
                </p>
                <p>
                  <span className="font-semibold text-gray-900">Capital:</span>{" "}
                  {country.capital ? country.capital.join(", ") : "N/A"}
                </p>
                <p>
                  <span className="font-semibold text-gray-900">Top Level Domain:</span>{" "}
                  {country.tld ? country.tld[0] : "N/A"}
                </p>
                <p>
                  <span className="font-semibold text-gray-900">Currencies:</span>{" "}
                  {country.currencies
                    ? Object.values(country.currencies)
                        .map((c) => c.name)
                        .join(", ")
                    : "N/A"}
                </p>
                <p>
                  <span className="font-semibold text-gray-900">Languages:</span>{" "}
                  {country.languages
                    ? Object.values(country.languages).join(", ")
                    : "N/A"}
                </p>
              </div>

              {/* Action Button */}
              <div className="mt-8">
                <NavLink to="/country">
                  <button className="px-8 py-3 bg-blue-600 text-white font-semibold rounded-lg shadow-md hover:bg-blue-700 transition-all duration-300 focus:ring-4 focus:ring-blue-300">
                    &larr; Go Back
                  </button>
                </NavLink>
                
              </div>
            </div>
          </div>
        </div>
      )}
      
    </section>
  );
}

export default CountryDetails;