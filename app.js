import express from "express";
import path from "path";
import routes from "./routes.js";

const app = express();
const PORT = 3000;

app.use(express.urlencoded({ extended: true }));

// ให้ express เห็นโฟลเดอร์ views
app.use(express.static("views"));

app.use("/", routes);

app.listen(PORT, () => {
  console.log(`✅ Server running http://localhost:${PORT}`);
});
