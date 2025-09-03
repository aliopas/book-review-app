import db from "../models/db.js";
import axios from "axios";

// 🟢 Utility: format date
function getTodayDate() {
  const today = new Date();
  const day = String(today.getDate()).padStart(2, "0");
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const year = today.getFullYear();
  return `${day}/${month}/${year}`;
}

// 🟢 Home page
export async function getHome(req, res) {
    try {
      const result = await db.query("SELECT * FROM books");
      res.render("index", { books: result.rows, message: "" });
    } catch (err) {
      console.error("Error executing query", err.stack);
      res.render("index", { books: [], message: "Error loading books" });
    }
  }
  
  export async function searchBook(req, res) {
    const search = req.body.keyword;
    let message = "";
    try {
      const result = await db.query(
        "SELECT * FROM books WHERE name ILIKE $1",
        [`%${search}%`]
      );
      if (result.rows.length === 0) {
        message = "Book not found";
      }
      res.render("index", { message, books: result.rows });
    } catch (err) {
      console.error("Error executing query", err.stack);
      res.render("index", { books: [], message: "Error searching book" });
    }
  }
// 🟢 View single book
export async function viewBook(req, res) {
  const cardId = req.query.id;
  const result = await db.query("SELECT * FROM books WHERE id = $1", [cardId]);
  res.render("view", { cards: result.rows[0] });
}

// 🟢 Edit page
export async function editBook(req, res) {
  const cardId = req.body.id;
  const result = await db.query("SELECT * FROM books WHERE id = $1", [cardId]);
  res.render("edit", { cards: result.rows[0] });
}

// 🟢 Edit send
export async function editSend(req, res) {
  const cardId = req.body.id;
  const note = req.body.nots;
  const rating = req.body.rating;
  console.log(cardId,note,rating)
  await db.query("UPDATE books SET notes = $1, rating = $2 WHERE id = $3", [
    note,
    rating,
    cardId,
  ]);
  res.redirect("/");
}

// 🟢 Delete book
export async function deleteBook(req, res) {
  const cardId = req.body.id;
  await db.query("DELETE FROM books WHERE id = $1", [cardId]);
  res.redirect("/");
}

// 🟢 Add page
export function addPage(req, res) {
  res.render("add");
}

// 🟢 Add new review
export async function addReview(req, res) {
  const name = req.body.name;
  const nots = req.body.nots;
  const rating = req.body.rating;
  const date = getTodayDate();

  try {
    const response = await axios.get(`https://openlibrary.org/search.json`, {
      params: { title: name },
    });
    const data = response.data.docs[0];

    const coverKey = data ? data.cover_edition_key : null;
    const author_name = data ? data.author_name[0] : null;
    const title = data ? data.title : null;
    console.log(coverKey, author_name,title )
    let coverImageUrl = "";
    if (coverKey) {
      coverImageUrl = `https://covers.openlibrary.org/b/olid/${coverKey}-L.jpg`;
    } else {
      coverImageUrl =
        "https://via.placeholder.com/150x200?text=No+Cover+Available";
    }
    console.log(title, nots, rating, date, coverImageUrl, author_name)
    await db.query(
      "INSERT INTO books (name, notes, rating, day, cover_url, author) VALUES ($1, $2, $3, $4, $5, $6)",
      [title, nots, rating, date, coverImageUrl, author_name]
    );
    

    res.redirect("/");
  } catch (error) {
    res
      .status(500)
      .send("Error fetching book data or you have entered wrong book name");
  }
}
