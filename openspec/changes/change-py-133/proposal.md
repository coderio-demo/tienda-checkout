## Why
PY-133: Los pedidos con cupones pueden cobrar un importe distinto de la suma de los totales de línea y el envío que aparecen en la confirmación. Además, el IGV calculado en el resumen del carrito puede diferir del IGV detallado por línea, lo que confunde a los clientes y dificulta conciliar los cobros.

## What Changes
- Conciliar el total cobrado con la suma de los totales de línea de la confirmación y el envío para pedidos con cualquier cupón elegible.
- Hacer coincidir el IGV del resumen del carrito con la suma del IGV de las líneas de la confirmación para cupones porcentuales y de importe fijo.

## Capabilities
### New Capabilities
- `pricing-reconciliation`: coherencia entre el resumen del carrito y los importes detallados y cobrados en la confirmación.

### Modified Capabilities
- Ninguna.

## Impact
El comportamiento afecta los cálculos de precios y totales, la creación de líneas del pedido y los importes presentados en el resumen y la confirmación (`src/pricing/`, `src/orders/placeOrder.ts` y sus componentes). Se mantienen las reglas existentes de elegibilidad de cupones, IGV del 18 % y envío. Supuesto: los importes se concilian a céntimos según el formato monetario actual; la exigencia de cubrir cualquier cupón aplica a los cupones elegibles disponibles, incluidos los financiados por tienda o marca y los de importe fijo.
