import { Request, Response } from "express";
import { AppDataSource } from "../src/data-source";
import { Product } from "../src/entities/product.entity";

const productRepository = AppDataSource.getRepository(Product);

export const getAllProducts = async (req: Request, res: Response) => {
  const products = await productRepository.find();
  res.json(products);
};

// export const createProduct =
//   (channel: Channel) => async (req: Request, res: Response) => {
//     const product = await productRepository.create(req.body);
//     const result = await productRepository.save(product);
//     channel.sendToQueue("product_created", Buffer.from(JSON.stringify(result)));
//     return res.send(result);
//   };

// export const getProductByID = async (req: Request, res: Response) => {
//   const product = await productRepository.findOne({
//     where: { id: parseInt(req.params.id) },
//   });

//   return res.send(product);
// };

// export const updateProduct =
//   (channel: Channel) => async (req: Request, res: Response) => {
//     const product = await productRepository.findOne({
//       where: { id: parseInt(req.params.id) },
//     });

//     productRepository.merge(product, req.body);

//     const result = await productRepository.save(product);

//     channel.sendToQueue("product_updated", Buffer.from(JSON.stringify(result)));

//     return res.send(result);
//   };

// export const deleteProduct =
//   (channel: Channel) => async (req: Request, res: Response) => {
//     const result = await productRepository.delete({
//       id: parseInt(req.params.id),
//     });

//     channel.sendToQueue("product_deleted", Buffer.from(req.params.id));

//     return res.send(result);
//   };

// export const likeProduct =
//   (channel: Channel) => async (req: Request, res: Response) => {
//     const product = await productRepository.findOne({
//       where: { id: parseInt(req.params.id) },
//     });
//     product.likes++;

//     const result = await productRepository.save(product);

//     channel.sendToQueue("product_liked", Buffer.from(req.params.id));

//     return res.send(result);
//   };
