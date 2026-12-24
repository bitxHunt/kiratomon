import cors from "cors";
import express from "express";
import { corsOptions } from "@/config/index.js";
import mainRoute from "@/routes/mainRoute.js";

const app = express();

app.use(cors(corsOptions));
app.use(express.json({ limit: "100kb" }));

app.use("/api", mainRoute);

export default app;
