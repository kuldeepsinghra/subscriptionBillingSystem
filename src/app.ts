
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import router from "./routes/billingRoutes";
// import { Request, Response } from "express";
dotenv.config();

const app  = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.use('/', router);

// app.get('/', (req:Request, res:Response)=> {
//     res.status(200).json({
//         status: true, message: "just chceking server is running fine"
//     });
// });

app.listen(port, () => {
    console.log("server is running on port 3000")
});

export default app;
