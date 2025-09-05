
import { Routes, Route, NavLink, BrowserRouter } from 'react-router-dom'
import Schedule from './pages/schedule';
import Leaderboard from './pages/leaderboard';
import ErrorNotFound from './pages/error_not_found';

function App() {

  return (
    <>
    <nav>
      
    </nav>


    <Routes>
      <Route path="/" element={<Schedule />} />
      <Route path="/schedule" element={<Schedule />} />
      <Route path="/leaderboard" element={<Leaderboard />} />
      <Route path="*" element={<ErrorNotFound />} />
    </Routes>
    </>
  );
}

export default App;
