import axios from "axios";

export const apiInstance = axios.create({
  baseURL:
    "https://edb-with-videos-and-images-by-ascendapi.p.rapidapi.com/api/v1",

  headers: {
    "x-rapidapi-key": import.meta.env.VITE_X_RAPIDAPI_KEY,
    "x-rapidapi-host": "edb-with-videos-and-images-by-ascendapi.p.rapidapi.com",
    "Content-Type": "application/json",
  },
});
