import { useEffect, useState } from "react";
import notesBg from "../assets/notes-bg.png";
import saveIcon from "../assets/save-icon.png";
import brownTrash from "../assets/browntrush.png";

function Notes() {
  const today = new Date().toISOString().split("T")[0];

  const [name, setName] = useState("");
  const [date, setDate] = useState(today);
  const [noteText, setNoteText] = useState("");
  const [savedNotes, setSavedNotes] = useState([]);
  const [showDeleteMenu, setShowDeleteMenu] = useState(false);

  useEffect(() => {
    const storedNotes =
      JSON.parse(localStorage.getItem("dailyPlannerNotes")) || [];

    setSavedNotes(storedNotes);
  }, []);

  function saveNotes(notes) {
    localStorage.setItem("dailyPlannerNotes", JSON.stringify(notes));
  }

  function handleSaveNote() {
    if (!name.trim() && !noteText.trim()) {
      alert("Write your name or note first.");
      return;
    }

    const newNote = {
      id: Date.now(),
      name: name.trim() || "No Name",
      date,
      text: noteText.trim() || "Empty note",
    };

    const updatedNotes = [...savedNotes, newNote];

    setSavedNotes(updatedNotes);
    saveNotes(updatedNotes);

    setName("");
    setDate(today);
    setNoteText("");
  }

  function deleteNote(id) {
    const updatedNotes = savedNotes.filter((note) => note.id !== id);

    setSavedNotes(updatedNotes);
    saveNotes(updatedNotes);
    setShowDeleteMenu(false);
  }

  return (
    <section className="notes-page">
      <div className="notes-canvas">
        <img className="notes-bg-img" src={notesBg} alt="Notes background" />

        <input
          className="note-name-input"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          className="note-date-input"
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />

        <textarea
          className="note-text-input"
          value={noteText}
          onChange={(e) => setNoteText(e.target.value)}
        ></textarea>

        <div className="saved-notes-cloud">
          {savedNotes.map((note) => (
            <div className="saved-mini-note" key={note.id}>
              <strong>{note.date}</strong>
              <span>{note.name}</span>
            </div>
          ))}
        </div>

        <div className="notes-actions">
          <button onClick={handleSaveNote} title="Save note">
            <img src={saveIcon} alt="Save" />
          </button>

          <button
            onClick={() => setShowDeleteMenu(!showDeleteMenu)}
            title="Delete note"
          >
            <img src={brownTrash} alt="Delete" />
          </button>
        </div>

        {showDeleteMenu && (
          <div className="notes-delete-menu">
            <p>Choose note to delete:</p>

            {savedNotes.length === 0 ? (
              <span>No saved notes</span>
            ) : (
              savedNotes.map((note) => (
                <button key={note.id} onClick={() => deleteNote(note.id)}>
                  {note.date} — {note.name}
                </button>
              ))
            )}
          </div>
        )}
      </div>
    </section>
  );
}

export default Notes;