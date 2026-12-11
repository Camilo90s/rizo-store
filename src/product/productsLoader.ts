const $productsLoader = document.querySelector("#productsLoader") as HTMLDivElement;

export const hideProductsLoader = () => {
    $productsLoader.remove();
};

export const showProductsError = () => {
    $productsLoader.querySelector("p")!.textContent =
        "No pudimos cargar los productos. Recarga la página para intentarlo de nuevo.";
    $productsLoader.querySelector("div")!.remove();
};