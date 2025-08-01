import "reflect-metadata";
import { DataSource } from "typeorm";
import { Product } from "./entities/product.entity";
import * as dotenv from "dotenv";
dotenv.config();

export const AppDataSource = new DataSource({
  type: "mongodb",
  url: process.env.DB_URL,
  synchronize: true,
  logging: true,
  entities: [Product],
});
