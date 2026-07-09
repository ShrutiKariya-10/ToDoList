import { useState } from "react";
import {
  Pin,
  Bell,
  Palette,
  Image,
  Archive,
  MoreVertical,
  Pencil,
  Trash2,
  Copy,
  RotateCcw,
  X,
} from "lucide-react";

function NoteCard({
  note,
  page,
  handleDelete,
  handleEdit,
  togglePin,
  toggleArchive,
  changeColor,
  copyNote,
  restoreNote,
  deleteForever,
  setReminder,
  addImage,
  removeImage,
}) {
  const [showMenu, setShowMenu] = useState(false);
  const [showColors, setShowColors] = useState(false);
  const [showReminder, setShowReminder] = useState(false);

  const [reminderValue, setReminderValue] = useState(
    note.reminder || ""
  );

  const colors = [
    "bg-[#2d2e30]",
    "bg-red-800",
    "bg-yellow-700",
    "bg-green-700",
    "bg-blue-700",
    "bg-purple-700",
    "bg-pink-700",
    "bg-orange-700",
  ];

  return (
    <div
      className={`${note.color} relative rounded-2xl border border-gray-700 p-4 shadow-md transition hover:shadow-xl h-fit`}
    >
      {note.image && (
        <div className="relative mb-3">
          <img
            src={note.image}
            alt="Note"
            className="h-48 w-full rounded-xl object-cover"
          />

          <button
            onClick={() => removeImage(note.id)}
            className="absolute left-2 top-2 z-20 rounded-full bg-black/70 p-1 text-white hover:bg-red-600"
          >
            <X size={16} />
          </button>

          {page !== "bin" && (
            <button
              onClick={() => togglePin(note.id)}
              className="absolute right-2 top-2 z-20 rounded-full bg-black/70 p-1"
            >
              <Pin
                size={16}
                className={
                  note.pinned
                    ? "fill-yellow-400 text-yellow-400"
                    : "text-white"
                }
              />
            </button>
          )}
        </div>
      )}

      {!note.image && page !== "bin" && (
        <button
          onClick={() => togglePin(note.id)}
          className="absolute right-3 top-3"
        >
          <Pin
            size={18}
            className={
              note.pinned
                ? "fill-yellow-400 text-yellow-400"
                : "text-gray-300 hover:text-white"
            }
          />
        </button>
      )}

      <h3 className="mb-2 pr-8 text-lg font-semibold">
        {note.title}
      </h3>

      <p className="mb-3 whitespace-pre-wrap text-gray-200">
        {note.description}
      </p>

      {note.reminder && (
        <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-[#3c4043] px-3 py-1 text-xs text-white">
          🔔 {new Date(note.reminder).toLocaleString()}
        </div>
      )}

      {page === "bin" ? (
        <div className="flex justify-end gap-3">
          <button
            onClick={() => restoreNote(note.id)}
            className="flex items-center gap-2 rounded-lg bg-green-600 px-4 py-2 text-white hover:bg-green-700"
          >
            <RotateCcw size={16} />
            Restore
          </button>

          <button
            onClick={() => deleteForever(note.id)}
            className="flex items-center gap-2 rounded-lg bg-red-600 px-4 py-2 text-white hover:bg-red-700"
          >
            <Trash2 size={16} />
            Delete
          </button>
        </div>
      ) : (
        <div className="flex items-center justify-between">
          <div className="relative">
            <Bell
              size={18}
              onClick={() => setShowReminder(!showReminder)}
              className={`cursor-pointer ${note.reminder
                  ? "fill-yellow-400 text-yellow-400"
                  : "text-gray-400 hover:text-white"
                }`}
            />

            {showReminder && (
              <div className="absolute bottom-10 left-0 z-50 w-64 rounded-xl border border-gray-700 bg-[#2d2e30] p-4 shadow-xl">
                <h3 className="mb-3 font-semibold text-white">
                  Set Reminder
                </h3>

                <input
                  type="datetime-local"
                  value={reminderValue}
                  onChange={(e) =>
                    setReminderValue(e.target.value)
                  }
                  className="mb-4 w-full rounded bg-[#3c4043] p-2 text-white outline-none"
                />

                <div className="flex justify-between">
                  <button
                    onClick={() => setShowReminder(false)}
                    className="rounded bg-gray-600 px-3 py-1"
                  >
                    Cancel
                  </button>

                  <button
                    onClick={() => {
                      setReminder(note.id, reminderValue);
                      setShowReminder(false);
                    }}
                    className="rounded bg-blue-600 px-3 py-1"
                  >
                    Save
                  </button>
                </div>
              </div>
            )}
          </div>

          <div className="relative">
            <Palette
              size={18}
              onClick={() => setShowColors(!showColors)}
              className="cursor-pointer text-gray-400 hover:text-white"
            />

            {showColors && (
              <div className="absolute bottom-10 left-1/2 z-30 flex -translate-x-1/2 items-center gap-2 rounded-full border border-gray-700 bg-[#2d2e30] px-3 py-2 shadow-xl">
                {colors.map((color) => (
                  <button
                    key={color}
                    onClick={() => {
                      changeColor(note.id, color);
                      setShowColors(false);
                    }}
                    className={`${color} h-7 w-7 rounded-full border-2 border-white transition hover:scale-110`}
                  />
                ))}
              </div>
            )}
          </div>

          <div className="relative">
            <button
              type="button"
              onClick={() =>
                document
                  .getElementById(`image-upload-${note.id}`)
                  ?.click()
              }
              className="cursor-pointer text-gray-400 hover:text-white"
            >
              <Image size={18} />
            </button>

            <input
              id={`image-upload-${note.id}`}
              type="file"
              accept="image/*"
              style={{ display: "none" }}
              onChange={(e) => {
                const file = e.target.files?.[0];

                if (file) {
                  addImage(note.id, file);
                }

                e.target.value = "";
              }}
            />
          </div>

          <Archive
            size={18}
            onClick={() => toggleArchive(note.id)}
            className="cursor-pointer text-gray-400 hover:text-white"
          />

          <div className="relative">
            <MoreVertical
              size={18}
              onClick={() => setShowMenu(!showMenu)}
              className="cursor-pointer text-gray-400 hover:text-white"
            />
            {showMenu && (
              <div className="absolute bottom-8 right-0 z-30 w-52 rounded-xl border border-gray-700 bg-[#2d2e30] shadow-xl">

                <button
                  onClick={() => {
                    handleEdit(note);
                    setShowMenu(false);
                  }}
                  className="flex w-full items-center gap-3 px-4 py-3 hover:bg-gray-700"
                >
                  <Pencil size={16} />
                  Edit
                </button>

                <button
                  onClick={() => {
                    copyNote(note);
                    setShowMenu(false);
                  }}
                  className="flex w-full items-center gap-3 px-4 py-3 hover:bg-gray-700"
                >
                  <Copy size={16} />
                  Make a Copy
                </button>

                <button
                  onClick={() => {
                    handleDelete(note.id);
                    setShowMenu(false);
                  }}
                  className="flex w-full items-center gap-3 px-4 py-3 text-red-400 hover:bg-gray-700"
                >
                  <Trash2 size={16} />
                  Move to Bin
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default NoteCard;

