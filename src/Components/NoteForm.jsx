import { useState } from "react";
import {
  Bell,
  Image,
  Pencil,
  CheckSquare,
} from "lucide-react";

function NoteForm({
  title,
  description,
  setTitle,
  setDescription,
  handleSubmit,
  editId,
}) {
  const [open, setOpen] = useState(false);

  const submit = () => {
    handleSubmit();
    setOpen(false);
  };

  return (
    <div className="mb-10 flex justify-center">
      <div className="w-full max-w-xl rounded-xl border border-gray-700 bg-[#2d2e30] shadow-lg">

        {!open ? (
          <div
            onClick={() => setOpen(true)}
            className="flex cursor-text items-center justify-between px-5 py-4"
          >
            <span className="text-gray-300">Take a note...</span>

            <div className="flex gap-4 text-gray-400">
              {/* <CheckSquare size={20} /> */}
              {/* <Pencil size={20} /> */}
              <Image size={20} />
            </div>
          </div>
        ) : (
          <div className="p-5">

            <input
              type="text"
              placeholder="Title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="mb-4 w-full bg-transparent text-lg font-semibold text-white outline-none placeholder:text-gray-400"
            />

            <textarea
              placeholder="Take a note..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={5}
              className="w-full resize-none bg-transparent text-white outline-none placeholder:text-gray-400"
            />

            <div className="mt-5 flex items-center justify-between">

              

              <div className="flex gap-3">

                <button
                  onClick={() => setOpen(false)}
                  className="rounded-md px-4 py-2 text-sm text-gray-300 hover:bg-gray-700"
                >
                  Close
                </button>

                <button
                  onClick={submit}
                  className="rounded-md bg-yellow-400 px-5 py-2 text-sm font-semibold text-black hover:bg-yellow-300"
                >
                  {editId ? "Update" : "Add"}
                </button>

              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}

export default NoteForm;