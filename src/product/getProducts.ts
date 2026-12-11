import type { Product } from "../interfaces/product.interface";

export const getProducts = async () => {
    const response = await fetch("https://fakestoreapi.com/products");
    if (!response.ok) throw new Error(`Error ${response.status} al cargar los productos`);
    return (await response.json()) as Product[];
};