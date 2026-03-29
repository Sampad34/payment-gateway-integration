import "./config/env.js";
import express from "express";

import cors from "cors";
import { errorHandler } from "./middleware/error.middleware.js";
import paymentRoutes from "./routes/payment.routes.js";

import connectDB from "./config/db.js";

const app = express();

//middleware
app.use(express.json());
app.use(
  cors({
    origin: "http://localhost:5173",
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true,
  }),
);

// routes

app.use("/api/payment", paymentRoutes);

app.use(errorHandler);

const PORT = process.env.PORT || 8000;

app.listen(PORT, () => {
  console.log(`server started on ${PORT}`);
  connectDB();
});
