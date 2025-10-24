import express from "express";
import cors from "cors";
import config from "config";
import { initDatabase } from "./data-access";
import {routes} from "./routes";

const app = express();
const port = process.env.PORT || config.get("server.port") || 3000;

initDatabase();

app.use(cors());
app.use(express.json());

routes(app);

app.listen(port, () => {
    console.log(`Server started on PORT ${port}`);
});