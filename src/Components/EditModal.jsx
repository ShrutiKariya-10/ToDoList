function EditModal({
  editNote,
  setEditNote,
  saveEdit,
}) {
  if (!editNote) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60">

      <div className="w-[450px] rounded-xl bg-[#202124] p-6 shadow-xl">

        <h2 className="mb-5 text-xl font-semibold text-white">
          Edit Note
        </h2>

        <input
          type="text"
          value={editNote.title}
          onChange={(e) =>
            setEditNote({
              ...editNote,
              title: e.target.value,
            })
          }
          placeholder="Title"
          className="mb-4 w-full rounded-lg border border-gray-600 bg-transparent p-3 text-white outline-none"
        />


        <textarea
          value={editNote.description}
          onChange={(e) =>
            setEditNote({
              ...editNote,
              description: e.target.value,
            })
          }
          placeholder="Description"
          rows="5"
          className="mb-5 w-full rounded-lg border border-gray-600 bg-transparent p-3 text-white outline-none"
        />


        <div className="flex justify-end gap-3">

          <button
            onClick={() => setEditNote(null)}
            className="rounded-lg px-4 py-2 text-gray-300 hover:bg-gray-700"
          >
            Cancel
          </button>


          <button
            onClick={saveEdit}
            className="rounded-lg bg-yellow-400 px-5 py-2 text-black"
          >
            Save
          </button>

        </div>

      </div>

    </div>
  );
}

export default EditModal;