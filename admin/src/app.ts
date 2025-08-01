import * as express from "express";
import * as cors from "cors";
import * as dotenv from "dotenv";
import { AppDataSource } from "./data-source";
import { createProductRoutes } from "./routes/product.route";
import * as amqp from "amqplib";

dotenv.config();

const PORT = process.env.PORT || 3001;
const app = express();

app.use(cors());
app.use(express.json());

const start = async () => {
  try {
    await AppDataSource.initialize();
    console.log("Connected to MySQL DB");

    const connection = await amqp.connect(process.env.AMQP_URL!);
    const channel = await connection.createChannel();
    console.log("Connected to RabbitMQ");

    app.use("/api/products", createProductRoutes(channel));

    app.listen(PORT, () => {
      console.log(`Server started on port: ${PORT}`);
    });

    process.on("beforeExit", () => {
      console.log("Closing connections!");
      connection.close;
    });
  } catch (error) {
    console.error("App initialization error:", error);
  }
};

start();
