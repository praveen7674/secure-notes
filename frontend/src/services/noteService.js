import axiosClient from "../api/axiosClient";

export const noteService = {
  getNotes: (params) => axiosClient.get("/notes", { params }),
  createNote: (payload) => axiosClient.post("/notes", payload),
  deleteNote: (id) => axiosClient.delete(`/notes/${id}`),
};
