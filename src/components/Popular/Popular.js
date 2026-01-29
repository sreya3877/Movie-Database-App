import {useEffect, useState} from 'react'
import MovieCard from '../MovieCard/MovieCard'
import Pagination from '../Pagination/Pagination'
import './Popular.css'

const API_KEY = 'YOUR_API_KEY'

export default function Popular() {
  const [movies, setMovies] = useState([])
  const [page, setPage] = useState(1)

  // Fetch popular movies from TMDB API
  useEffect(() => {
    fetch(
      `https://api.themoviedb.org/3/movie/popular?api_key=${API_KEY}&language=en-US&page=${page}`,
    )
      .then(res => res.json())
      .then(data => setMovies(data.results))
      .catch(err => console.error(err))
  }, [page])

  return (
    <div className="container">
      {/* Heading must be exactly "Popular" for test */}
      <h1>Popular</h1>

      {/* Movie grid */}
      <div className="grid">
        {movies.map(movie => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>

      {/* Pagination */}
      <Pagination page={page} setPage={setPage} />
    </div>
  )
}
