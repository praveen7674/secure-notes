import { Trash } from "lucide-react";
export default function NoteList({ notes, onDelete, loading }) {
  if (loading) {
    return (
      <div className="space-y-3">
        {[...Array(3)].map((_, idx) => (
          <div
            key={idx}
            className="h-20 animate-pulse rounded-xl bg-slate-200"
          />
        ))}
      </div>
    );
  }

  if (!notes.length) {
    return (
      <div className="flex flex-col items-center justify-center gap-2 py-12 px-4 text-[#4b5675] text-sm text-center">
        <svg
          viewBox="0 0 24 24"
          className="w-9 h-9 stroke-[#2d3548] fill-none stroke-[1.5] mb-1"
        >
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
          <polyline points="14 2 14 8 20 8" />
          <line x1="9" y1="13" x2="15" y2="13" />
          <line x1="9" y1="17" x2="13" y2="17" />
        </svg>
        No notes yet. Create your first one!
      </div>
    );
  }

  return (
    <div className="grid gap-3">
      {notes.map((note) => (
        <div
          key={note._id}
          className="rounded-xl border bg-white p-4 shadow-sm"
        >
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <h4 className="font-semibold text-slate-900">{note.title}</h4>
              <p className="mt-1 text-sm text-slate-600">
                {note.description || "No description"}
              </p>
              {/* <p className="mt-2 text-xs text-slate-400">
                {new Date(note.createdAt).toLocaleString()}
              </p> */}
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => onDelete(note._id)}
                className="rounded-lg p-0 text-sm text-gray-500 hover:text-red-600"
              >
                <Trash className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
