import countryFacts from "../api/countryData.json";

function About () {
  return (
    <section className="bg-gray-900 py-16 text-white">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 leading-tight">
          Here are the Interesting Facts
          <br />
          <span className="text-blue-500">we’re proud of</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {countryFacts.map((country) => {
            const { id, countryName, capital, population, interestingFact } =
              country;
            return (
              <div
                className="bg-gray-800 rounded-xl p-6 shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 border-t-4 border-blue-500"
                key={id}
              >
                <h3 className="text-2xl font-bold mb-4 text-white">
                  {countryName}
                </h3>
                <div className="space-y-3 text-gray-300">
                  <p>
                    <span className="font-semibold text-blue-400">Capital:</span>
                    {capital}
                  </p>
                  <p>
                    <span className="font-semibold text-blue-400">
                      Population:
                    </span>
                    {population.toLocaleString()}
                  </p>
                  <p>
                    <span className="font-semibold text-blue-400">
                      Interesting Fact:
                    </span>
                    {interestingFact}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default About;