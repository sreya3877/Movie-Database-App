import {useEffect, useState} from 'react'
import MovieCard from '../MovieCard/MovieCard'
import Pagination from '../Pagination/Pagination'
import './Upcoming.css'

const API_KEY = 'YOUR_API_KEY'

export default function Upcoming() {
  const [movies, setMovies] = useState([])
  const [page, setPage] = useState(1)

  useEffect(() => {
    fetch(
      `https://api.themoviedb.org/3/movie/upcoming?api_key=${API_KEY}&page=${page}`,
    )
      .then(res => res.json())
      .then(data => setMovies(data.results))
  }, [page])

  return (
    <div className="container">
      <h1>Upcoming Movies</h1>
      <div className="grid">
        {movies.map(movie => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
      <Pagination page={page} setPage={setPage} />
    </div>
  )
}
