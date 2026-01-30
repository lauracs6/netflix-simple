import { useEffect, useState } from "react";
import "./RowPost.css";
import { getMoviesByCategory, getVideos } from "../../service/movie-service";
import YouTube from "react-youtube";
import { imageUrl } from "../../Constants/Constants";

export default function RowPost({ title, url }) {
  const [movies, setMovies] = useState([]);
  const [videoId, setVideoId] = useState("");

  useEffect(() => {
    getMoviesByCategory(url).then((response) => {
      setMovies(response.results);
    });
  }, [url]);

  const playTrailer = (movie) => {
    if (videoId) {
      setVideoId("");      
    }

    const mediaType = movie.media_type || "movie";

    getVideos(movie.id, mediaType).then((response) => {
      // Buscar trailer de YouTube
      const trailer = response.results.find(
        (vid) => vid.type === "Trailer" && vid.site === "YouTube",
      );
      if (trailer) {
        setVideoId(trailer.key);
      } else {
        setVideoId(""); // no hay trailer
        alert("No hay trailer disponible");
      }
    });
  };

  const opts = {
    height: "390",
    width: "100%",
    playerVars: {
      autoplay: 1,
    },
  };

  return (
    <div className="row">
      <h2>{title}</h2>

      <div className="posters">
        {movies.map((movie) => (
          <img
            key={movie.id}
            className="poster"
            src={imageUrl + movie.backdrop_path}
            alt={movie.title || movie.name}
            onClick={() => playTrailer(movie)}
          />
        ))}
      </div>

      {videoId && <YouTube videoId={videoId} opts={opts} />}
    </div>
  );
}
