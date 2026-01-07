import { useEffect, useState, useTransition } from "react";
import { getCountryData } from "../api/postApi";
import { Loader } from "../components/UI/Loader";
import CountryCard from "../components/Layout/CountryCard";
import SearchFilter from "../components/UI/SearchFilter";
import Pagination from "../components/UI/Pagination";

const Country = () => {
  const [isPending, startTransition] = useTransition();
  const [countries, setCountries] = useState([]);

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  useEffect(() => {
    startTransition(async () => {
      const res = await getCountryData();
      setCountries(res.data);
     
    });
  }, []);

  const handleSearch = (value) => {
    setSearch(value);
    setCurrentPage(1);
  };

  const handleFilter = (value) => {
    setFilter(value);
    setCurrentPage(1);
  };

  if (isPending)
    return (
      <div className="flex justify-center items-center min-h-screen">
        <Loader />
      </div>
    );

  const searchCountry = (country) => {
    if (search) {
      return country.name.common.toLowerCase().includes(search.toLowerCase());
    }
    return country;
  };

  const filterRegion = (country) => {
    if (filter === "all") return country;
    return country.region === filter;
  };

  const filterCountries = countries.filter(
    (country) => searchCountry(country) && filterRegion(country)
  );

  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = filterCountries.slice(indexOfFirstItem, indexOfLastItem);

  return (
    <section className="container mx-auto px-4 py-24">
      <SearchFilter
        search={search}
        setSearch={handleSearch}
        filter={filter}
        setFilter={handleFilter}
        countries={countries}
        setCountries={setCountries}
      />

      <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mt-8">
        {currentItems.length > 0 ? (
          currentItems.map((curCountry) => {
            return (
              <CountryCard
                country={curCountry}
                key={curCountry.cca3 || curCountry.name.common}
              />
            );
          })
        ) : (
          <div className="col-span-full text-center text-gray-500 text-lg mt-10">
            No countries found matching your search.
          </div>
        )}
      </ul>

      {filterCountries.length > 0 && (
        <div className="mt-12">
          <Pagination
            totalItems={filterCountries.length}
            itemsPerPage={itemsPerPage}
            currentPage={currentPage}
            setCurrentPage={setCurrentPage}
            displayPageNumbers={3}
          />
        </div>
      )}
    </section>
  );
};

export default Country;