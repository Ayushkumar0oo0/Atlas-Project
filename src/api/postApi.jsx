import axios from "axios";

const api = axios.create({
  baseURL: "https://restcountries.com/v3.1",
});

// HTTP GET METHOD
export const getCountryData = () => {
  // Added 'cca3' to fields so we have a unique ID for React keys
  return api.get("/all?fields=name,population,region,capital,flags,cca3");
};

// HTTP GET METHOD for individual country name
export const getCountryIndData = (name) => {
  return api.get(
    `/name/${name}?fullText=true&fields=name,population,region,subregion,capital,tld,currencies,languages,borders,flags`
  );
};