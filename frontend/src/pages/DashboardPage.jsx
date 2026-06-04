import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import DashboardLayout from "../layouts/DashboardLayout";
import NoteList from "../components/NoteList";
import NoteFormModal from "../components/NoteFormModal";
import { noteService } from "../services/noteService";
import { getErrorMessage } from "../utils/errorMessage";
import { decryptText, encryptText } from "../utils/aes";

export default function DashboardPage() {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingNote, setEditingNote] = useState(null);

  const fetchNotes = async () => {
    setLoading(true);
    try {
      const response = await noteService.getNotes({
        search,
        page,
        limit: 10,
      });
      const decryptedNotes = response.data.data.notes.map((note) => ({
        ...note,
        description: decryptText(note.description),
      }));
      setNotes(decryptedNotes);
      setTotalPages(response.data.data.pagination.totalPages || 1);
    } catch (error) {
      toast.error(getErrorMessage(error));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNotes();
  }, [search, page]);

  const handleCreate = async (values) => {
    setSaving(true);
    const payload = {
      ...values,
      description: encryptText(values.description),
    };
    try {
      await noteService.createNote(payload);
      toast.success("Note created");
      setModalOpen(false);
      setEditingNote(null);
      fetchNotes();
    } catch (error) {
      toast.error(getErrorMessage(error));
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      await noteService.deleteNote(id);
      toast.success("Note deleted");
      fetchNotes();
    } catch (error) {
      toast.error(getErrorMessage(error));
    }
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            onClick={() => {
              setEditingNote(null);
              setModalOpen(true);
            }}
            className="rounded-lg border shadow-md h-10 px-3 py-1.5 text-sm text-black"
          >
            Add Note
          </button>
          <div className="relative flex-1 w-4/5">
            <svg
              viewBox="0 0 24 24"
              className="absolute left-3 top-1/2 -translate-y-1/2 w-[15px] h-[15px] stroke-slate-500 fill-none stroke-2 pointer-events-none"
            >
              <circle cx="11" cy="11" r="7" />
              <line x1="16.5" y1="16.5" x2="22" y2="22" />
            </svg>
            <input
              className="w-full pl-9 pr-3.5 focus-visible:outline-none rounded-lg border px-3 py-1.5 text-sm h-10 ring-0 ring-slate-300 focus:ring focus:ring-slate-300 focus:ring-opacity-50"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              placeholder="Search"
            />
          </div>
        </div>

        <NoteList notes={notes} loading={loading} onDelete={handleDelete} />

        <div className="flex justify-end gap-2">
          <button
            disabled={page <= 1}
            onClick={() => setPage((prev) => prev - 1)}
            className="rounded-lg border px-3 py-1.5 text-sm disabled:opacity-40"
          >
            ← Previous
          </button>
          <span className="px-2 py-1.5 text-sm text-slate-600">
            Page {page} / {totalPages}
          </span>
          <button
            disabled={page >= totalPages}
            onClick={() => setPage((prev) => prev + 1)}
            className="rounded-lg border px-3 py-1.5 text-sm disabled:opacity-40"
          >
            Next →
          </button>
        </div>
      </div>

      <NoteFormModal
        open={modalOpen}
        note={editingNote}
        loading={saving}
        onClose={() => {
          setModalOpen(false);
          setEditingNote(null);
        }}
        onSubmit={handleCreate}
      />
    </DashboardLayout>
  );
}
