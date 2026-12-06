import express from "express";
import cors from "cors";
import CoverLetterRouter from "./routes/coverLetter.routes.js";
import { apiLimiter } from "./middlewares/rateLimit.middleware.js";
import { notFound, errorHandler } from "./middlewares/error.middleware.js";

const app = express();

app.use(
  cors({
    origin: ["http://localhost:5173"],
    credentials: true,
  }),
);

app.use(apiLimiter);
app.use(express.json());

app.use("/letter", CoverLetterRouter);

app.use(notFound);
app.use(errorHandler);

export default app;
