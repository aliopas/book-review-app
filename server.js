import express from "express";
import bodyParser from "body-parser";
import path from "path";
import { fileURLToPath } from "url";

import bookRoutes from "./routes/bookRoutes.js"; // تأكد من الاسم هنا

const app = express();
const port = 3000;

// التعامل مع body و static قبل أي route
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// استخدم الـ routes هنا
app.use("/", bookRoutes); // تأكد إنك تستخدم نفس الاسم اللي استوردته

app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});

// التعامل مع الأخطاء الغير متوقعة
process.on("uncaughtException", (err) => {
    console.error("Uncaught Exception:", err);
});
process.on("unhandledRejection", (reason, promise) => {
    console.error("Unhandled Rejection:", reason);
});
