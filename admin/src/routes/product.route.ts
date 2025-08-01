import { Router } from "express";
import {
  createProduct,
  deleteProduct,
  getAllProducts,
  getProductByID,
  likeProduct,
  updateProduct,
} from "../controllers/product.controller";
import { Channel } from "amqplib";

export const createProductRoutes = (channel: Channel) => {
  const router = Router();

  router.get("/", getAllProducts);

  router.post("/", createProduct(channel));

  router.get("/:id", getProductByID);

  router.put("/:id", updateProduct(channel));

  router.delete("/:id", deleteProduct(channel));

  router.post("/:id/like", likeProduct(channel));

  return router;
};
