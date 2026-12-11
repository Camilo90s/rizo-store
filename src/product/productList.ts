import { addToCart } from "../cart/cartStore";
import type { Product } from "../interfaces/product.interface";

export const renderProductList = (products: Product[]) => {
    const $productList = document.querySelector("#productList") as HTMLUListElement;
    const $productTemplate = document.querySelector("#productTemplate") as HTMLTemplateElement;

    products.forEach((product) => {
        $productList.appendChild(createProductCard(product, $productTemplate));
    });
};

const createProductCard = (product: Product, $productTemplate: HTMLTemplateElement) => {
    const { title, category, image, price, id } = product;
    
    const clone = $productTemplate.content.cloneNode(true) as DocumentFragment;

    clone.querySelector("img")!.src = image;
    clone.querySelector("img")!.alt = title;
    clone.querySelector("header p")!.textContent = category;
    clone.querySelector("h3")!.textContent = title;
    clone.querySelector("data")!.value = String(price);
    clone.querySelector("data")!.textContent = `$${price.toFixed(2)}`;

    clone.querySelector("button")!.addEventListener("click", () => {
        addToCart({ id, title, image, price, category, quantity: 1 });
    });
    
    return clone;
};