import express from "express";
import cors from "cors";
import userRoutes from "./routes/userRoutes.js";

const app = express();

app.use(cors());
app.use(express.json());

// Route Mounting
app.use("/api/users", userRoutes);

app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});

