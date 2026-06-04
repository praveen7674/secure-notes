import { useEffect } from "react";
import { useForm } from "react-hook-form";

const defaultValues = { title: "", description: "" };

export default function NoteFormModal({
  open,
  onClose,
  onSubmit,
  note,
  loading,
}) {
  const { register, handleSubmit, reset } = useForm({
    defaultValues,
  });

  useEffect(() => {
    if (note) {
      reset({
        title: note.title,
        description: note.description || "",
      });
    } else {
      reset(defaultValues);
    }
  }, [note, reset]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-slate-900/40 p-4">
      <div className="w-full max-w-lg rounded-xl bg-white p-6 shadow-xl">
        <h3 className="mb-4 text-lg font-semibold">
          {note ? "Edit Note" : "Create Note"}
        </h3>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <input
            {...register("title")}
            required
            className="w-full rounded-lg border px-3 py-2"
            placeholder="Title"
          />
          <textarea
            {...register("description")}
            className="w-full rounded-lg border px-3 py-2"
            rows={4}
            placeholder="Description"
          />
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border px-4 py-2"
            >
              Cancel
            </button>
            <button
              disabled={loading}
              className="rounded-lg bg-blue-500 px-4 py-2 text-white"
            >
              {loading ? "Saving..." : "Save"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
