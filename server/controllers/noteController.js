import mongoose from "mongoose";
import { z } from "zod";
import { Note } from "../models/Note.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { errorResponse, successResponse } from "../utils/apiResponse.js";

const noteSchema = z.object({
  title: z.string().min(2).max(120),
  description: z.string().max(1000).optional().default(""),
});

const ensureValidNoteId = (id, res) => {
  if (!mongoose.Types.ObjectId.isValid(id)) {
    errorResponse(res, "Invalid note id", 400);
    return false;
  }
  return true;
};

export const getNotes = asyncHandler(async (req, res) => {
  const { search = "", page = 1, limit = 10 } = req.query;
  const query = { user: req.user._id };

  if (search) {
    query.title = { $regex: search, $options: "i" };
  }

  const pageNumber = Number(page);
  const limitNumber = Number(limit);

  const [notes, total] = await Promise.all([
    Note.find(query)
      .sort({ createdAt: -1 })
      .skip((pageNumber - 1) * limitNumber)
      .limit(limitNumber),
    Note.countDocuments(query),
  ]);

  return successResponse(res, {
    notes,
    pagination: {
      total,
      page: pageNumber,
      limit: limitNumber,
      totalPages: Math.ceil(total / limitNumber),
    },
  });
});

export const createNote = asyncHandler(async (req, res) => {
  const parsed = noteSchema.safeParse(req.body);
  if (!parsed.success) {
    return errorResponse(res, "Validation failed", 400, parsed.error.flatten());
  }

  const note = await Note.create({
    ...parsed.data,
    user: req.user._id,
  });

  return successResponse(res, { note }, "Note created", 201);
});

export const deleteNote = asyncHandler(async (req, res) => {
  if (!ensureValidNoteId(req.params.id, res)) return;
  const note = await Note.findOneAndDelete({
    _id: req.params.id,
    user: req.user._id,
  });
  if (!note) {
    return errorResponse(res, "Note not found", 404);
  }
  return successResponse(res, null, "Note deleted");
});
