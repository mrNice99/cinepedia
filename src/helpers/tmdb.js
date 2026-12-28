import axios from "axios";

const api = axios.create({
  baseURL: "https://api.themoviedb.org/3",
  params: { api_key: "b225eac962521eb30923e3ca6aece892" },
});

export const fetchPopular = async () => {
  const { data } = await api.get("/discover/movie");
  return data.results;
};

export const searchMovies = async (query) => {
  const { data } = await api.get("/search/movie", { params: { query } });
  return data.results;
};

// One request for everything the movie page shows.
export const fetchMovie = async (id) => {
  const { data } = await api.get(`/movie/${id}`, {
    params: { append_to_response: "videos,credits" },
  });
  return data;
};

export const imageUrl = (path, size) =>
  path ? `https://image.tmdb.org/t/p/${size}${path}` : null;

export const pickTrailer = (movie) => {
  const videos = (movie?.videos?.results ?? []).filter(
    (video) => video.site === "YouTube"
  );
  const trailers = videos.filter((video) => video.type === "Trailer");

  return (
    trailers.find((video) => video.name === "Official Trailer") ??
    trailers.find((video) => video.official) ??
    trailers[0] ??
    videos.find((video) => video.type === "Teaser")
  );
};
