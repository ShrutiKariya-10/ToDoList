import { useState, useEffect } from "react";
import { Image } from "lucide-react";
import { useFormik } from "formik";
import * as Yup from "yup";

function NoteForm({
  title,
  description,
  handleSubmit,
  editId,
}) {
  const [open, setOpen] = useState(false);

  const formik = useFormik({
    enableReinitialize: true,
    initialValues: {
      title: title || "",
      description: description || "",
    },
    validationSchema: Yup.object({
      title: Yup.string()
        .trim()
        .required("Title is required"),
      description: Yup.string()
        .trim()
        .required("Description is required"),
    }),
    onSubmit: (values, { resetForm }) => {
      handleSubmit(values);
      setOpen(false);

      if (!editId) {
        resetForm();
      }
    },
  });

  useEffect(() => {
    formik.setValues({
      title: title || "",
      description: description || "",
    });
  }, [title, description]);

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
              <Image size={20} />
            </div>
          </div>
        ) : (
          <form onSubmit={formik.handleSubmit} className="p-5">
            <input
              type="text"
              name="title"
              placeholder="Title"
              value={formik.values.title}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              className="mb-1 w-full bg-transparent text-lg font-semibold text-white outline-none placeholder:text-gray-400"
            />

            {formik.touched.title && formik.errors.title && (
              <p className="mb-3 text-sm text-red-500">
                {formik.errors.title}
              </p>
            )}

            <textarea
              name="description"
              placeholder="Take a note..."
              value={formik.values.description}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              rows={5}
              className="w-full resize-none bg-transparent text-white outline-none placeholder:text-gray-400"
            />

            {formik.touched.description &&
              formik.errors.description && (
                <p className="mt-1 text-sm text-red-500">
                  {formik.errors.description}
                </p>
              )}

            <div className="mt-5 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="rounded-md px-4 py-2 text-sm text-gray-300 hover:bg-gray-700"
              >
                Close
              </button>

              <button
                type="submit"
                className="rounded-md bg-yellow-400 px-5 py-2 text-sm font-semibold text-black hover:bg-yellow-300"
              >
                {editId ? "Update" : "Add"}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

export default NoteForm;