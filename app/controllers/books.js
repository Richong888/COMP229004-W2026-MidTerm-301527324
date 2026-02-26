console.log("✅ LOADED controller:", __filename);
const mongoose = require("mongoose");
const BookModel = require("../models/books");

module.exports.getAll = async (req, res, next) => {
  try {
    const list = await BookModel.find();
    return res.json({ success: true, message: "Book list retrieved successfully.", data: list });
  } catch (err) {
    return next(err);
  }
};

module.exports.getBook = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({ success: false, message: "Invalid book id" });
    }

    const book = await BookModel.findById(id);
    if (!book) return res.status(404).json({ success: false, message: "Book not found" });

    return res.json({ success: true, message: "Book retrieved successfully.", data: book });
  } catch (err) {
    return next(err);
  }
};

module.exports.create = async (req, res, next) => {
  try {
    const created = await BookModel.create(req.body);
    return res.status(201).json({ success: true, message: "Book created successfully.", data: created });
  } catch (err) {
    return next(err);
  }
};

module.exports.update = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({ success: false, message: "Invalid book id" });
    }

    const updated = await BookModel.findByIdAndUpdate(id, req.body, { new: true, runValidators: true });
    if (!updated) return res.status(404).json({ success: false, message: "Book not found" });

    return res.json({ success: true, message: "Book updated successfully.", data: updated });
  } catch (err) {
    return next(err);
  }
};

module.exports.remove = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({ success: false, message: "Invalid book id" });
    }

    const deleted = await BookModel.findByIdAndDelete(id);
    if (!deleted) return res.status(404).json({ success: false, message: "Book not found" });

    return res.json({ success: true, message: "Book deleted successfully.", data: deleted });
  } catch (err) {
    return next(err);
  }
};