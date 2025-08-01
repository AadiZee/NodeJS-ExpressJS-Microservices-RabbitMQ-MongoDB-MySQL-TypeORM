import { Router } from "express";

import { getAllProducts } from "../../controllers/product.controller";

const router = Router();

router.get("/", getAllProducts);

// router.post("/", createProduct);

// router.get("/:id", getProductByID);

// router.put("/:id", updateProduct);

// router.delete("/:id", deleteProduct);

// router.post("/:id/like", likeProduct);

export default router;
