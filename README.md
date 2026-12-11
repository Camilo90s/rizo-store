# Rizo

Tienda en línea de práctica hecha con TypeScript y Tailwind CSS. Consume los productos de [Fake Store API](https://fakestoreapi.com/) (ropa, joyería y electrónica) y los muestra en un catálogo con carrito de compras.

> 🚧 Proyecto en desarrollo.

## Tecnologías

- [Vite](https://vite.dev/)
- TypeScript
- [Tailwind CSS v4](https://tailwindcss.com/)
- [Fake Store API](https://fakestoreapi.com/)

## Funcionalidades

- [x] Navegación con logo y botón del carrito
- [x] Banner con versiones para escritorio y celular
- [x] Catálogo responsive con los productos de la API
- [x] Barra de carga mientras llegan los productos
- [x] Carrito como panel lateral que entra desde la derecha
- [x] Agregar productos al carrito
- [ ] Mostrar los productos dentro del carrito
- [ ] Eliminar productos del carrito
- [ ] Cambiar la cantidad de cada producto
- [ ] Calcular el subtotal
- [ ] Contador de productos en el ícono del carrito

## Cómo correrlo

Necesitas [Node.js](https://nodejs.org/) y [pnpm](https://pnpm.io/).

```bash
# Instalar las dependencias
pnpm install

# Levantar el servidor de desarrollo
pnpm dev

# Generar la versión de producción en dist/
pnpm build
```

## Estructura

```
public/            Imágenes del banner, favicon e íconos (icons.svg)
src/
├── cart/          Panel del carrito y datos del carrito
├── interfaces/    Tipos de TypeScript (Product, CartItem)
├── product/       Carga, listado y contador de productos
├── main.ts        Punto de entrada
└── style.css      Tailwind y el tema (fuente, animaciones)
index.html         Estructura de la página
```
