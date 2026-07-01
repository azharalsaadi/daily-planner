import { useState } from "react";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import ToDoList from "./pages/ToDoList";
import Notes from "./pages/Notes";
import Time from "./pages/Time";
import WaterIntake from "./pages/WaterIntake";
import Quotes from "./pages/Quotes";

function App() {
  const [currentPage, setCurrentPage] = useState("home");

  return (
    <>
      <Navbar setCurrentPage={setCurrentPage} />

      {currentPage === "home" && <Home />}
      {currentPage === "todo" && <ToDoList />}
      {currentPage === "notes" && <Notes />}
      {currentPage === "time" && <Time />}
      {currentPage === "water" && <WaterIntake />}
      {currentPage === "quotes" && <Quotes />}
    </>
  );
}

export default App;