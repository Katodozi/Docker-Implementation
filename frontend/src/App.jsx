import { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [notes, setNotes] = useState([]);
  const [text, setText] = useState("");

  const fetchNotes = async () => {
    const res = await axios.get("http://localhost:8000/api/notes/");
    setNotes(res.data);
  };

  const addNote = async () => {
    await axios.post("http://localhost:8000/api/notes/create/", { text });
    setText("");
    fetchNotes();
  };

  const deleteNote = async (id) => {
    await axios.delete(`http://localhost:8000/api/notes/delete/${id}/`);
    fetchNotes();
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  return (
    <div>
      <h1>Notes App</h1>

      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <button onClick={addNote}>Add</button>

      <ul>
        {notes.map((note) => (
          <li key={note.id}>
            {note.text}
            <button onClick={() => deleteNote(note.id)}>X</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;