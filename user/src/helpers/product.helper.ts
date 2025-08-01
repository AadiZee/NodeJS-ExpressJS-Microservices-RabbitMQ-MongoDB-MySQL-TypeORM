import { AppDataSource } from "../data-source";
import { Product } from "../entities/product.entity";

const productRepository = AppDataSource.getRepository(Product);

export const createReceivedProduct = async (msg) => {
  try {
    const receivedProduct: Product = JSON.parse(msg.content.toString());

    const product = new Product();
    product.admin_id = parseInt(receivedProduct.id);
    product.title = receivedProduct.title;
    product.image = receivedProduct.image;
    product.likes = receivedProduct.likes;

    await productRepository.save(product);
    console.log("Product Created");
  } catch (error) {
    console.error(`Error creating product! `, error);
  }
};

export const updateReceivedProduct = async (msg) => {
  try {
    const receivedProduct: Product = JSON.parse(msg.content.toString());
    const product = await productRepository.findOne({
      where: { admin_id: parseInt(receivedProduct.id) },
    });
    productRepository.merge(product, {
      title: receivedProduct.title,
      image: receivedProduct.image,
      likes: receivedProduct.likes,
    });
    await productRepository.save(product);

    console.log("Product Updated");
  } catch (error) {
    console.error(`Error updating product! `, error);
  }
};

export const deletedReceivedProduct = async (msg) => {
  try {
    const admin_id = parseInt(msg.content.toString());
    await productRepository.delete({ admin_id: admin_id });

    console.log("Product deleted");
  } catch (error) {
    console.error(`Error deleting product! `, error);
  }
};

export const likeReceivedProduct = async (msg) => {
  try {
    const admin_id = parseInt(msg.content.toString());
    const product = await productRepository.findOne({
      where: { admin_id: admin_id },
    });

    product.likes++;

    await productRepository.save(product);

    console.log("Product liked");
  } catch (error) {
    console.error(`Error deleting product! `, error);
  }
};
