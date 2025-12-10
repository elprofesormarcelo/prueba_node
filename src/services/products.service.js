// services/products.service.js
import * as ProductModel from '../models/product.model.js';

export const getProducts = async () => {
  // El servicio delega la responsabilidad de datos al Modelo
  return await ProductModel.getAll();
};

export const getProductById = async (id) => {
  return await ProductModel.getOne(id);
};

export const createProduct = async (productData) => {
  // El servicio puede agregar lógica de negocio, como fechas automáticas
  const dataToSave = {
    ...productData,
    createdAt: new Date().toISOString()
  };
  return await ProductModel.create(dataToSave);
};

export const deleteProduct = async (id) => {
  // Verificamos existencia antes de intentar borrar
  const exists = await ProductModel.getOne(id);
  if (!exists) return false;
  
  return await ProductModel.remove(id);
};