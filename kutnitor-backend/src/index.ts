import express from "express";
import cors from "cors";
import articleRoutes from "./routes/articleRoutes";
import dataRoutes from "./routes/dataRoutes";
import { setupSwagger } from "./swagger";

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/articles", articleRoutes);
app.use("/api/data", dataRoutes);

app.get("/", (_, res) => {
  res.send("API is running");
});

setupSwagger(app);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});