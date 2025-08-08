const LibraryMangement = require("../models/library");

const getallbook = async (req, res) => {
  try {
    let book;
    book = await LibraryMangement.find();
    if (!book) {
      return res.status(400).json({ error: "Book not found" });
    } else {
      return res
        .status(201)
        .json({ message: "all book find suceesfull", book });
    }

    res.json({ message: "Get all Book" });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

const createbook = async (req, res) => {
  try {
    console.log(req.body);
    const {
      name,
      author,
      description,
      price,
      availabiltiy,
      image,
      category,
      quantity,
    } = req.body;
    let book;
    book = new LibraryMangement({
      name,
      author,
      description,
      price,
      availabiltiy,
      image,
      category,
      quantity,
    });

    await book.save();
    if (!book) {
      return res.status(400).json({ error: "Book not created" });
    } else {
      return res.status(201).json({ message: "booked created", book });
    }
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

const deleteBook = async (req, res) => {
  try {
    console.log(req.params.id);
    let book;

    book = await LibraryMangement.findByIdAndDelete(req.params.id);

    if (!book) {
      return res.status(400).json({ error: "Book not found" });
    } else {
      return res.status(201).json({ message: "Book deleted", book });
    }
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

const updatedbook = async (req, res) => {
  try {
    // console.log(req.params.id);
    let book;
    book = await LibraryMangement.findByIdAndUpdate(req.params.id, req.body, {
      new: true, //retrun uodate document
      runValidators: true, // validate before update
    });
    if (!book) {
      return res.status(400).json({ error: "Book not found" });
    } else {
      return res.status(201).json({ message: "Book updated", book });
    }
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

module.exports = {
  getallbook,
  createbook,
  deleteBook,
  updatedbook,
};
