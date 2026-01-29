import {Link} from 'react-router-dom'
import './MovieCard.css'

const IMG_URL = 'https://image.tmdb.org/t/p/w500'

export default function MovieCard({movie}) {
  return (
    <div className="movie-card">
      {/* Movie poster */}
      {movie.poster_path ? (
        <img src={IMG_URL + movie.poster_path} alt={movie.title} />
      ) : (
        <div className="placeholder">No Image</div>
      )}

      {/* Movie title */}
      <h3>{movie.title}</h3>

      {/* Movie rating using Bootstrap star icon */}
      <p>
        <i className="bi bi-star-fill" style={{color: '#FFD700'}} />{' '}
        {movie.vote_average}
      </p>

      {/* View Details button */}
      <Link to={`/movie/${movie.id}`}>
        <button type="button">View Details</button>
      </Link>
    </div>
  )
}
