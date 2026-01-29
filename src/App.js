import {BrowserRouter as Router, Switch, Route} from 'react-router-dom'
import Navbar from './components/Navbar/Navbar'
import Popular from './components/Popular/Popular'
import TopRated from './components/TopRated/TopRated'
import Upcoming from './components/Upcoming/Upcoming'
import Search from './components/Search/Search'
import MovieDetails from './components/MovieDetails/MovieDetails'

function App() {
  return (
    <Router>
      <Navbar />
      <Switch>
        <Route exact path="/" component={Popular} />
        <Route path="/top-rated" component={TopRated} />
        <Route path="/upcoming" component={Upcoming} />
        <Route path="/search/:query" component={Search} />
        <Route path="/movie/:id" component={MovieDetails} />
      </Switch>
    </Router>
  )
}

export default App
