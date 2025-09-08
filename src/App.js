
import { Routes, Route, Link } from 'react-router-dom'
import Schedule from './pages/schedule';
import Leaderboard from './pages/leaderboard';
import ErrorNotFound from './pages/error_not_found';
import FutbolLogo from "./assets/futbol.svg";
import CalendarLogo from "./assets/calendar.svg";
import TrophyLogo from "./assets/trophy.svg";
import { useAPIContext } from './context/APIContext';
import LoadingIndicator from './pages/loading';

function App() {
  const {
    APIVersion,
    isLoading,
  } = useAPIContext();
  return (
    <div className="app">
      <nav>
        <Link to="/" className="hero-logo">
          <img src={FutbolLogo} alt="Football/ soccer logo" />
          <div>
            League <br />
            WebUI
          </div>
        </Link>
        <div className="nav-links">
          <Link className="nav-link" to="/schedule">
            <img src={CalendarLogo} alt="Calendar svg logo" />
            Schedule</Link>
          <Link className="nav-link" to="/leaderboard">
            <img src={TrophyLogo} alt="Trophy svg logo" />
            Leaderboard</Link>
        </div>
      </nav>

      <LoadingIndicator />

      <Routes>
        <Route path="/" element={<Schedule />} />
        <Route path="/schedule" element={<Schedule />} />
        <Route path="/leaderboard" element={<Leaderboard />} />
        <Route path="*" element={<ErrorNotFound />} />
      </Routes>

      <footer>
        <div>API Version: {APIVersion}</div>
      </footer>
    </div>
  );
}

export default App;
