import * as express from "express";
import * as cors from "cors";
import * as dotenv from "dotenv";
import { AppDataSource } from "./data-source";
import * as amqp from "amqplib";
import { Product } from "./entities/product.entity";
import {
  createReceivedProduct,
  deletedReceivedProduct,
  likeReceivedProduct,
  updateReceivedProduct,
} from "./helpers/product.helper";
import productRoutes from "./routes/product.route";

dotenv.config();

const PORT = process.env.PORT || 3002;
const app = express();

app.use(cors());
app.use(express.json());

const start = async () => {
  try {
    await AppDataSource.initialize();
    console.log("Connected to Mongo DB");

    const connection = await amqp.connect(process.env.AMQP_URL!);
    const channel = await connection.createChannel();
    console.log("Connected to RabbitMQ");

    channel.assertQueue("product_created", { durable: false });
    channel.assertQueue("product_updated", { durable: false });
    channel.assertQueue("product_deleted", { durable: false });
    channel.assertQueue("product_liked", { durable: false });
    // app.use("/api/products", createProductRoutes(channel));

    channel.consume(
      "product_created",
      (msg) => {
        createReceivedProduct(msg);
      },
      { noAck: true }
    );

    channel.consume(
      "product_updated",
      (msg) => {
        updateReceivedProduct(msg);
      },
      { noAck: true }
    );

    channel.consume(
      "product_deleted",
      (msg) => {
        deletedReceivedProduct(msg);
      },
      { noAck: true }
    );

    channel.consume(
      "product_liked",
      (msg) => {
        likeReceivedProduct(msg);
      },
      { noAck: true }
    );

    app.use("/api/products", productRoutes);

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
