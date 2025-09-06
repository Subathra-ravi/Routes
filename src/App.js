import './App.css';
import { Link, Route, Routes } from 'react-router-dom';
import Home from './pages/Home';
import Course from './pages/Course';
import Search from './components/Search';
import List from './components/List';

function App() {
  return (
    <div className="App">
      <nav>
        <Link style={{ padding: "8px" }} to="/">Home</Link>
        <Link style={{ padding: "8px" }} to="/course">Course</Link>
      </nav>

      <Routes>
        <Route path='/' element={<Home />} />

        {/* Parent Route */}
        <Route path='/course' element={<Course />}>
          {/* child routes (relative) */}
          <Route path='search' element={<Search />} />
          <Route path='list' element={<List />} />
        </Route>

        <Route path='*' element={<div>No page Found</div>} />
      </Routes>
    </div>
  );
}

export default App;