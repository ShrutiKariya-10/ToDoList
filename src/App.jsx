import { useState, useEffect } from "react";
import Navbar from "./Components/Navbar";
import Sidebar from "./Components/Sidebar";
import NoteForm from "./Components/NoteForm";
import NotesGrid from "./Components/NotesGrid";
import EditModal from "./Components/EditModal";

function App() {
  // ---------------- LocalStorage ----------------

  const [notes, setNotes] = useState(() => {
    const savedNotes = localStorage.getItem("notes");
    return savedNotes ? JSON.parse(savedNotes) : [];
  });

  const [deletedNotes, setDeletedNotes] = useState(() => {
    const savedDeletedNotes = localStorage.getItem("deletedNotes");
    return savedDeletedNotes
      ? JSON.parse(savedDeletedNotes)
      : [];
  });

  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(notes));
  }, [notes]);

  useEffect(() => {
    localStorage.setItem(
      "deletedNotes",
      JSON.stringify(deletedNotes)
    );
  }, [deletedNotes]);

  // ---------------- States ----------------

  const [page, setPage] = useState("notes");
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [loading, setLoading] = useState(false);

  const [search, setSearch] = useState("");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [editNote, setEditNote] = useState(null);
  // ---------------- Refresh ----------------

  const refreshNotes = () => {
    setLoading(true);

    setTimeout(() => {
      const savedNotes =
        JSON.parse(localStorage.getItem("notes")) || [];

      const savedDeleted =
        JSON.parse(localStorage.getItem("deletedNotes")) || [];

      setNotes(savedNotes);
      setDeletedNotes(savedDeleted);

      setLoading(false);
    }, 1500);
  };

  // ---------------- Add / Update ----------------

  const handleSubmit = () => {
    if (!title.trim() || !description.trim()) return;


    else {
      setNotes([
        {
          id: Date.now(),
          title,
          description,
          pinned: false,
          archived: false,
          color: "bg-[#2d2e30]",
          reminder: "",
          image: "",
        },
        ...notes,
      ]);
    }

    setTitle("");
    setDescription("");
  };

  // ---------------- Move to Bin ----------------

  const handleDelete = (id) => {
    const note = notes.find((n) => n.id === id);

    if (note) {
      setDeletedNotes([note, ...deletedNotes]);
      setNotes(notes.filter((n) => n.id !== id));
    }
  };

  // ---------------- Restore ----------------

  const restoreNote = (id) => {
    const note = deletedNotes.find((n) => n.id === id);

    if (note) {
      setNotes([note, ...notes]);
      setDeletedNotes(
        deletedNotes.filter((n) => n.id !== id)
      );
    }
  };

  // ---------------- Delete Forever ----------------

  const deleteForever = (id) => {
    if (window.confirm("Delete this note permanently?")) {
      setDeletedNotes(
        deletedNotes.filter((n) => n.id !== id)
      );
    }
  };
  // ---------------- Empty Bin ----------------

  const emptyBin = () => {
    if (
      window.confirm(
        "Are you sure you want to empty the Recycle Bin?"
      )
    ) {
      setDeletedNotes([]);
    }
  };

  // ---------------- Edit ----------------

  const handleEdit = (note) => {
    setEditNote(note);
  };

  const saveEdit = () => {

    if (!editNote.title.trim() || !editNote.description.trim()) {
      return;
    }

    setNotes((prev) =>
      prev.map((note) =>
        note.id === editNote.id
          ? editNote
          : note
      )
    );

    setEditNote(null);
  };
  // ---------------- Pin ----------------

  const togglePin = (id) => {
    setNotes(
      notes.map((note) =>
        note.id === id
          ? {
            ...note,
            pinned: !note.pinned,
          }
          : note
      )
    );
  };

  // ---------------- Archive ----------------

  const toggleArchive = (id) => {
    setNotes(
      notes.map((note) =>
        note.id === id
          ? {
            ...note,
            archived: !note.archived,
          }
          : note
      )
    );
  };

  // ---------------- Reminder ----------------

  const setReminder = (id, reminder) => {
    setNotes(
      notes.map((note) =>
        note.id === id
          ? {
            ...note,
            reminder,
          }
          : note
      )
    );
  };

  // ---------------- Color ----------------

  const changeColor = (id, color) => {
    setNotes(
      notes.map((note) =>
        note.id === id
          ? {
            ...note,
            color,
          }
          : note
      )
    );
  };

  // ---------------- Add Image ----------------

  const addImage = (id, file) => {
    if (!file) return;

    const reader = new FileReader();

    reader.onloadend = () => {
      setNotes((prev) =>
        prev.map((note) =>
          note.id === id
            ? {
              ...note,
              image: reader.result,
            }
            : note
        )
      );
    };

    reader.readAsDataURL(file);
  };

  // ---------------- Remove Image ----------------

  const removeImage = (id) => {
    setNotes((prev) =>
      prev.map((note) =>
        note.id === id
          ? {
            ...note,
            image: "",
          }
          : note
      )
    );
  };

  // ---------------- Copy ----------------

  const copyNote = (note) => {
    setNotes([
      {
        ...note,
        id: Date.now(),
        title: `${note.title} (Copy)`,
      },
      ...notes,
    ]);
  };

  // ---------------- Filter ----------------

  let displayNotes = [];

  if (page === "notes") {
    displayNotes = notes.filter(
      (note) => !note.archived && !note.reminder
    );
  }

  if (page === "reminders") {
    displayNotes = notes.filter(
      (note) => note.reminder && !note.archived
    );
  }

  if (page === "archive") {
    displayNotes = notes.filter(
      (note) => note.archived
    );
  }

  if (page === "bin") {
    displayNotes = deletedNotes;
  }

  displayNotes = displayNotes.filter(
    (note) =>
      note.title
        .toLowerCase()
        .includes(search.toLowerCase()) ||
      note.description
        .toLowerCase()
        .includes(search.toLowerCase())
  );
  // ---------------- Loading Screen ----------------

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#202124]">
        <div className="flex flex-col items-center gap-5">
          <div className="h-16 w-16 animate-spin rounded-full border-4 border-gray-600 border-t-yellow-400"></div>

          <h2 className="text-xl font-medium text-gray-200">
            Loading Notes...
          </h2>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#202124] text-white">
      <Navbar
        search={search}
        setSearch={setSearch}
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
        refreshNotes={refreshNotes}
      />

      <div className="flex">
        <Sidebar
          page={page}
          setPage={setPage}
          sidebarOpen={sidebarOpen}
        />

        <main
          className={`flex-1 p-8 transition-all duration-300 ${sidebarOpen ? "" : "ml-0"
            }`}
        >
          {page !== "bin" && (
            <NoteForm
              title={title}
              description={description}
              setTitle={setTitle}
              setDescription={setDescription}
              handleSubmit={handleSubmit}
            />
          )}

          <NotesGrid
            notes={displayNotes}
            page={page}
            handleDelete={handleDelete}
            handleEdit={handleEdit}
            togglePin={togglePin}
            toggleArchive={toggleArchive}
            changeColor={changeColor}
            copyNote={copyNote}
            restoreNote={restoreNote}
            deleteForever={deleteForever}
            emptyBin={emptyBin}
            setReminder={setReminder}
            addImage={addImage}
            removeImage={removeImage}
          />
        </main>
      </div>
      <EditModal
        editNote={editNote}
        setEditNote={setEditNote}
        saveEdit={saveEdit}
      />
    </div>
  );
}

export default App;                                                                                             