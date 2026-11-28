# Tienda Checkout

Tienda en línea de ejemplo construida con React, Vite y TypeScript. Permite explorar un catálogo,
armar un carrito, aplicar cupones de descuento, revisar el resumen del pedido con IGV (18 %) y envío,
y ver una pantalla de confirmación con el detalle por línea.

Los datos (productos y cupones) viven en archivos TypeScript dentro de `src/data`; no hay base de datos
ni servicios externos.

## Requisitos

- Node 22 o superior
- npm

## Cómo correrla

```bash
npm ci
npm run dev
```

La aplicación queda disponible en http://localhost:5173.

## Scripts

| Script | Qué hace |
|---|---|
| `npm run dev` | Servidor de desarrollo de Vite |
| `npm run build` | Revisa tipos y genera el paquete en `dist/` |
| `npm run lint` | Ejecuta ESLint |
| `npm test` | Ejecuta las pruebas con Vitest |

## Estructura

```
src/
  pricing/     Lógica de precios en módulos puros (descuentos, impuestos, envío, totales)
  cart/        Estado del carrito (reducer, contexto y selectores)
  orders/      Creación y almacenamiento en memoria de pedidos
  data/        Catálogo y cupones
  format/      Formato de moneda
  components/  Componentes de interfaz
  i18n/        Textos en español
tests/         Pruebas unitarias
```

## Reglas de negocio

- IGV del 18 %.
- Envío de S/ 12,50, gratis desde S/ 250,00 de subtotal.
- Un cupón por pedido; algunos cupones exigen un subtotal mínimo.
