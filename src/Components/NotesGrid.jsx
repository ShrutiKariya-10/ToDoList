import NoteCard from "./NoteCard";

function NotesGrid({
  notes,
  page,
  handleDelete,
  handleEdit,
  togglePin,
  toggleArchive,
  changeColor,
  copyNote,
  restoreNote,
  deleteForever,
  emptyBin,
  setReminder,
  addImage,
  removeImage,
}) {
  if (notes.length === 0) {
    return (
      <div className="mt-24 flex flex-col items-center justify-center gap-4">
        {page === "bin" ? (
          <>
            <h2 className="text-2xl text-gray-400">
              Recycle Bin is empty
            </h2>
            <p className="text-gray-500">
              Deleted notes will appear here.
            </p>
          </>
        ) : (
          <h2 className="text-2xl text-gray-400">
            Notes you add appear here
          </h2>
        )}
      </div>
    );
  }

  // ================= BIN =================

  if (page === "bin") {
    return (
      <div>
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-semibold text-white">
              Recycle Bin
            </h2>

            <p className="mt-1 text-sm text-gray-400">
              Notes in the bin are deleted permanently only when you empty the
              bin.
            </p>
          </div>

          <button
            onClick={emptyBin}
            className="rounded-lg bg-red-600 px-5 py-2 font-medium text-white transition hover:bg-red-700"
          >
            Empty Bin
          </button>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {notes.map((note) => (
            <NoteCard
              key={note.id}
              note={note}
              page={page}
              handleDelete={handleDelete}
              handleEdit={handleEdit}
              togglePin={togglePin}
              toggleArchive={toggleArchive}
              changeColor={changeColor}
              copyNote={copyNote}
              restoreNote={restoreNote}
              deleteForever={deleteForever}
              setReminder={setReminder}
              addImage={addImage}
              removeImage={removeImage}
            />
          ))}
        </div>
      </div>
    );
  }

  // ================= PINNED & OTHERS =================

  const pinnedNotes = notes.filter((note) => note.pinned);
  const otherNotes = notes.filter((note) => !note.pinned);

  return (
    <div className="space-y-10">
      {pinnedNotes.length > 0 && (
        <div>
          <h3 className="mb-4 text-xs font-semibold uppercase tracking-widest text-gray-400">
            PINNED
          </h3>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {pinnedNotes.map((note) => (
              <NoteCard
                key={note.id}
                note={note}
                page={page}
                handleDelete={handleDelete}
                handleEdit={handleEdit}
                togglePin={togglePin}
                toggleArchive={toggleArchive}
                changeColor={changeColor}
                copyNote={copyNote}
                restoreNote={restoreNote}
                deleteForever={deleteForever}
                setReminder={setReminder}
                addImage={addImage}
                removeImage={removeImage}
              />
            ))}
          </div>
        </div>
      )}

      {otherNotes.length > 0 && (
        <div>
          {pinnedNotes.length > 0 && (
            <h3 className="mb-4 text-xs font-semibold uppercase tracking-widest text-gray-400">
              OTHERS
            </h3>
          )}

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {otherNotes.map((note) => (
              <NoteCard
                key={note.id}
                note={note}
                page={page}
                handleDelete={handleDelete}
                handleEdit={handleEdit}
                togglePin={togglePin}
                toggleArchive={toggleArchive}
                changeColor={changeColor}
                copyNote={copyNote}
                restoreNote={restoreNote}
                deleteForever={deleteForever}
                setReminder={setReminder}
                addImage={addImage}
                removeImage={removeImage}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default NotesGrid;