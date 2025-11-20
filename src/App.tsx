import { BrowserRouter, Routes, Route, NavLink } from "react-router-dom";
import { Home } from "./pages/Home";
import { Users } from "./pages/Users";
import { Tasks } from "./pages/Task";

export default function App() {
  return (
    <BrowserRouter>
      <div className="app-shell">

        {/* Header */}
        <header className="app-header">
          <h1>Mini Application</h1>
        </header>

        {/* Navigation */}
        <nav className="nav">
          <NavLink to="/" className="nav-btn">Home</NavLink>
          <NavLink to="/users" className="nav-btn">Users</NavLink>
          <NavLink to="/tasks" className="nav-btn">Tasks</NavLink>
        </nav>

        {/* Main content */}
        <main className="main-container">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/users" element={<Users />} />
            <Route path="/tasks" element={<Tasks />} />
          </Routes>
        </main>

        {/* Footer */}
        <footer className="app-footer">
          Made with ❤️ by You
        </footer>
      </div>
    </BrowserRouter>
  );
}
