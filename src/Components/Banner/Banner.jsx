import { useEffect, useState } from "react";
import styles from "./Banner.module.css";
import { getMoviesByCategory, getVideos } from "../../service/movie-service";
import { trending, imageUrl } from "../../Constants/Constants";
import YouTube from "react-youtube";

export default function Banner() {
  const [movie, setMovie] = useState(null);
  const [videoId, setVideoId] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchRandomMovie = async () => {
      try {
        const response = await getMoviesByCategory(trending);
        if (!response || !response.results) {
          throw new Error("No movies found");
        }
        const movies = response.results;
        const randomMovie = movies[Math.floor(Math.random() * movies.length)];
        setMovie(randomMovie);
      } catch (error) {
        console.error(error);
        setError("Error loading movie");
      } finally {
        setLoading(false);
      }
    };

    fetchRandomMovie();
  }, []);

  const playTrailer = async () => {
    try {
      const response = await getVideos(movie.id);

      if (!response || !response.results) {
        setVideoId("");
        alert("No trailer available");
      } else {
        const trailer = response.results.find(
          (vid) => vid.type === "Trailer" && vid.site === "YouTube",
        );
        if (!trailer || !trailer.key) {
          setVideoId("");
          alert("No trailer available");
        } else {
          setVideoId(trailer.key);
        }
      }
    } catch (error) {
      console.error(error);
    }
  };

  const opts = {
    height: "448",
    width: "100%",
    playerVars: {
      autoplay: 1,
    },
  };

  if (loading) return <div>"LOADING..."</div>;
  if (error) return <div>"ERROR"</div>;

  return (
    <div className="App">
      <div
        className={styles.banner}
        style={{
          backgroundImage: movie?.backdrop_path
            ? `url(${imageUrl}${movie.backdrop_path})`
            : "none",
        }}
      >
        <div className={styles.content}>
          <h1 className={styles.title}>{movie ? movie.title : ""}</h1>
          <div>
            <button className={styles.button} onClick={playTrailer}>
              Play
            </button>
            <button className={styles.button}>My List</button>
          </div>
          <p className={styles.description}>{movie?.overview}</p>
        </div>
        <div className={styles.fade_bottom} />
      </div>
      {videoId && <YouTube videoId={videoId} opts={opts} />}
    </div>
  );
}
