import { useEffect, useState } from "react";

function Dashboard() {

  const [text, setText] = useState("");
  const [notes, setNotes] = useState([]);

  const token = localStorage.getItem("token");



  const getNotes = async () => {

    const response = await fetch(
      "http://localhost:5000/notes",
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    const data = await response.json();

    console.log(data);

    if (Array.isArray(data)) {
      setNotes(data);
    }

  };



  useEffect(() => {

    getNotes();

  }, []);



  const addNote = async () => {

    await fetch(
      "http://localhost:5000/notes",
      {
        method: "POST",

        headers: {
          "Content-Type": "application/json",

          Authorization: `Bearer ${token}`,
        },

        body: JSON.stringify({
          text,
        }),
      }
    );

    setText("");

    getNotes();

  };



  const logout = () => {

    localStorage.removeItem("token");

    window.location.href = "/login";

  };



  return (

    <div>

      <h1>Welcome User</h1>

      <input
        type="text"
        placeholder="Enter note"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <button onClick={addNote}>
        Add Note
      </button>

      <h2>My Notes</h2>

      {
        notes.map((note) => (

          <div key={note._id}>

            <p>{note.text}</p>

          </div>

        ))
      }

      <br />

      <button onClick={logout}>
        Logout
      </button>

    </div>

  );

}

export default Dashboard;