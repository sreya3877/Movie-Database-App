import {useEffect, useState} from 'react'
import {useParams} from 'react-router-dom'
import MovieCard from '../MovieCard/MovieCard'
import Pagination from '../Pagination/Pagination'
import './Search.css'

const API_KEY = 'YOUR_API_KEY'

export default function Search() {
  const {query} = useParams()
  const [movies, setMovies] = useState([])
  const [page, setPage] = useState(1)

  useEffect(() => {
    if (!query) return

    fetch(
      `https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&language=en-US&query=${encodeURIComponent(
        query,
      )}&page=${page}`,
    )
      .then(res => res.json())
      .then(data => setMovies(data.results))
      .catch(err => console.error(err))
  }, [query, page])

  return (
    <div className="container">
      <h1>{`Search Results for "${query}"`}</h1>
      {movies.length > 0 ? (
        <>
          <div className="grid">
            {movies.map(movie => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </div>
          <Pagination page={page} setPage={setPage} />
        </>
      ) : (
        <p>{`No results found for "${query}"`}</p>
      )}
    </div>
  )
}
