const $productsQuantity = document.querySelector("#productsQuantity") as HTMLParagraphElement;

export const renderProductsQuantity = (quantity: number) => {
    $productsQuantity.textContent = `${quantity} ${quantity === 1 ? "producto" : "productos"}`;
};