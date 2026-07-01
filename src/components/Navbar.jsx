function Navbar({ setCurrentPage }) {
  return (
    <nav className="navbar">
      <button className="logo-btn" onClick={() => setCurrentPage("home")}>
        Daily Planner
      </button>

      <div className="nav-links">
        <button onClick={() => setCurrentPage("todo")}>To Do List</button>
        <button onClick={() => setCurrentPage("notes")}>Notes</button>
        <button onClick={() => setCurrentPage("time")}>Time</button>
        <button onClick={() => setCurrentPage("water")}>Water Intake</button>
        <button onClick={() => setCurrentPage("quotes")}>Quotes</button>
      </div>
    </nav>
  );
}

export default Navbar;