import express from "express";
import router from "./routes/city.routes.js";

const app = express();

app.use(express.json());
app.use("/analytics",router)

app.listen(5000, () => {
    console.log("App is running on Port 5000");
})