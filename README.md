📚 Book Review App
A simple full-stack Book Review Application built with Node.js, Express, PostgreSQL, and EJS. Users can add, view, edit, and delete book reviews with ratings, notes, and cover images.
🚀 Features

Add book reviews with title, author, rating, notes, and cover image.
View all reviews in a clean, responsive layout.
Edit or delete existing reviews.
Organized using MVC pattern (Model-View-Controller).

🛠️ Tech Stack

Backend: Node.js, Express.js
Database: PostgreSQL
Frontend: EJS, Bootstrap 5, Custom CSS
Tools: Nodemon, dotenv

## 📡 API Endpoints

| Method | Endpoint              | Description                      |
|--------|-----------------------|----------------------------------|
| GET    | `/`                   | Get all book reviews (Home page) |
| POST   | `/search`             | Search for a book by keyword     |
| GET    | `/view?id=:id`        | View details of a specific book  |
| POST   | `/add-a-new-review`   | Add a new book review            |
| POST   | `/edit`               | Load book data for editing       |
| POST   | `/edit-send`          | Submit edited book data          |
| POST   | `/delete`             | Delete a book review             |
| GET    | `/add-pag`            | Render add new review form       |

📂 Project Structure
book-review-app/
├── controllers/        # App logic (bookController.js)
├── models/             # DB connection & queries (db.js)
├── routes/             # App routes (bookRoutes.js)
├── views/              # EJS templates
├── public/             # Static files (CSS, JS, images)
├── server.js           # Main entry point
├── package.json        # Dependencies & scripts
└── README.md           # Project documentation

⚙️ Installation & Setup

Clone the repository:
git clone https://github.com/your-username/book-review-app.git
cd book-review-app


Install dependencies:
npm install


Set up PostgreSQL:

Create a database (e.g., book_reviews).
Create a .env file in the root directory:DB_USER=your_username
DB_PASSWORD=your_password
DB_HOST=localhost
DB_PORT=5432
DB_DATABASE=book_reviews




Run migrations:Create the books table:
CREATE TABLE books (
    id SERIAL PRIMARY KEY,
    name TEXT NOT NULL,
    author TEXT,
    notes TEXT,
    rating INT,
    day TEXT,
    cover_url TEXT
);


Start the server:
npm run dev

Access the app at: http://localhost:3000


📌 Future Improvements

Add user authentication (login/register).
Add filter functionality.
Enable user-specific book collections.
Implement dark/light mode toggle.

📜 License
MIT License. See LICENSE for details.

Happy reading and reviewing! 📖