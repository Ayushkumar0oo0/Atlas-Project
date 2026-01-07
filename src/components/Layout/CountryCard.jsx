import { NavLink } from "react-router-dom";

function CountryCard({ country }) {
  const { flags, name, population, region, capital } = country;

  return (
    <li className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden flex flex-col">
      <div className="h-40 w-full">
        <img
          src={flags.svg}
          alt={flags.alt || name.common}
          className="w-full h-full object-cover"
        />
      </div>

      <div className="p-6 flex flex-col flex-grow">
        <h2 className="text-xl font-bold text-gray-900 mb-4">
          {name.common.length > 20
            ? name.common.slice(0, 20) + "..."
            : name.common}
        </h2>

        <div className="space-y-2 text-gray-700 mb-6 flex-grow">
          <p>
            <span className="font-semibold text-gray-900">Population:</span>{" "}
            {population.toLocaleString()}
          </p>
          <p>
            <span className="font-semibold text-gray-900">Region:</span>{" "}
            {region}
          </p>
          <p>
            <span className="font-semibold text-gray-900">Capital:</span>{" "}
            {capital?.[0] || "N/A"}
          </p>
        </div>

        <NavLink to={`/country/${name.common}`} className="inline-block w-fit">
          <button className="px-6 py-2 text-sm font-semibold text-blue-600 border border-blue-600 rounded-full hover:bg-blue-600 hover:text-white transition-colors duration-300">
            Read More
          </button>
        </NavLink>
      </div>
    </li>
  );
}

export default CountryCard;