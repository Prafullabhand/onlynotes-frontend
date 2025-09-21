import React, { useEffect, useState } from "react";
import { listNotes } from "../services/api";
import NoteCard from "../components/NoteCard";

export default function Dashboard() {
  const [notes, setNotes] = useState([]);

  useEffect(() => {
    async function loadNotes() {
      const data = await listNotes();
      setNotes(data.notes || []);
    }
    loadNotes();
  }, []);

  return (
    <div className="p-6 grid gap-4 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
      {notes.map((note) => (
        <NoteCard key={note._id} note={note} />
      ))}
    </div>
  );
}
