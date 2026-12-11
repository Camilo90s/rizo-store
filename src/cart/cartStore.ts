import type { CartItem } from "../interfaces/cart-item.interface";

const cart: CartItem[] = JSON.parse(localStorage.getItem("cart") || "[]");

export const getCart = () => cart;

export const addToCart = (item: CartItem) => {
    const itemInCart = cart.find((cartItem) => cartItem.id === item.id);

    if (itemInCart) {
        itemInCart.quantity += 1;
    } else {
        cart.push({ ...item, quantity: 1 });
    }

    localStorage.setItem("cart", JSON.stringify(cart));
};