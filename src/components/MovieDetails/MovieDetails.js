import {useParams} from 'react-router-dom'
import {useEffect, useState} from 'react'
import './MovieDetails.css'

const API_KEY = 'YOUR_API_KEY' // Replace with your TMDB API key
const IMG_URL = 'https://image.tmdb.org/t/p/w500'

export default function MovieDetails() {
  const {id} = useParams()
  const [movie, setMovie] = useState({})
  const [cast, setCast] = useState([])

  useEffect(() => {
    // Fetch movie details
    fetch(
      `https://api.themoviedb.org/3/movie/${id}?api_key=${API_KEY}&language=en-US`,
    )
      .then(res => res.json())
      .then(data => setMovie(data))

    // Fetch cast details
    fetch(
      `https://api.themoviedb.org/3/movie/${id}/credits?api_key=${API_KEY}&language=en-US`,
    )
      .then(res => res.json())
      .then(data => setCast(data.cast))
  }, [id])

  return (
    <div className="details-container">
      <div className="movie-info">
        <img src={IMG_URL + movie.poster_path} alt={movie.title} />
        <div className="movie-text">
          <h1>{movie.title}</h1>
          <p>
            <i className="bi bi-star-fill" style={{color: '#FFD700'}} />{' '}
            {movie.vote_average}
          </p>
          <p>
            <i className="bi bi-clock-fill" /> {movie.runtime} mins
          </p>
          <p>
            <i className="bi bi-calendar-fill" /> {movie.release_date}
          </p>
          <p>{movie.overview}</p>
        </div>
      </div>

      <h2>Cast</h2>
      <div className="grid">
        {cast.slice(0, 12).map(c => (
          <div className="cast-card" key={c.id}>
            <img src={IMG_URL + c.profile_path} alt={c.name} />
            <p>{c.name}</p>
            <small>{c.character}</small>
          </div>
        ))}
      </div>
    </div>
  )
}
