import { baseUrl, API_KEY } from "../Constants/Constants";

export function getMoviesByCategory(path) {
  return fetch(baseUrl + "/" + path).then((result) => result.json());
}

// Fetch videos (trailers)
export async function getVideos(id, mediaType = "movie") {
  const result = await fetch(
    `${baseUrl}/${mediaType}/${id}/videos?api_key=${API_KEY}&language=en-US`
  );
  return await result.json();
}

