import cookieParser from "cookie-parser";
import express from "express";
import ownerrouter from "./modules/ipl-ms/routes/owner.routes.js";
import authrouter from "./modules/auth/auth.routes.js";
import teamRouter from "./modules/ipl-ms/routes/team.routes.js";
const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use("api/auth",authrouter)
app.use("/api/owners",ownerrouter)
app.use("/api/teams",teamRouter)
app.use((err, _req, res, _next) => {
  console.error(err.stack);
  res.status(500).json({ message: "Internal Server Error" });
});


export default app;