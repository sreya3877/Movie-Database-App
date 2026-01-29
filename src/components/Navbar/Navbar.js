import {Link, useHistory} from 'react-router-dom'
import {useState} from 'react'
import './Navbar.css'

export default function Navbar() {
  const [query, setQuery] = useState('')
  const history = useHistory() // useHistory instead of useNavigate

  const handleSearch = e => {
    e.preventDefault()
    if (query.trim()) {
      history.push(`/search/${query}`) // navigate to search results
      setQuery('')
    }
  }

  return (
    <nav className="navbar">
      <div className="logo">
        <Link to="/">movieDB</Link>
      </div>
      <ul className="nav-links">
        <li>
          <Link to="/">Popular</Link>
        </li>
        <li>
          <Link to="/top-rated">Top Rated</Link>
        </li>
        <li>
          <Link to="/upcoming">Upcoming</Link>
        </li>
      </ul>
      <form className="search-form" onSubmit={handleSearch}>
        <input
          type="text"
          placeholder="Search movies..."
          value={query}
          onChange={e => setQuery(e.target.value)}
        />
        <button type="submit">Search</button>
      </form>
    </nav>
  )
}
