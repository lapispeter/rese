import express from "express";
import router from "./routes/api.js";
import dotenv from "dotenv";

dotenv.config();

const app = express();

app.use("/api", router);


const PORT=process.env.APP_PORT || 8000;

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});