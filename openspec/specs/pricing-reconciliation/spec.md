# pricing-reconciliation Specification

## Purpose
Esta capacidad mantiene coherentes los importes del resumen del carrito, el detalle de líneas de la confirmación y el total cobrado del pedido cuando se aplica un cupón elegible.

## Requirements

### Requirement: Conciliación de importes del pedido
El sistema MUST mostrar un total cobrado igual a la suma de los totales de línea de la confirmación y el envío. Para cualquier cupón elegible, el IGV del resumen del carrito MUST ser igual a la suma del IGV de las líneas de la confirmación.

#### Scenario: PY-133 - Cupón porcentual financiado por la tienda
- **GIVEN** el carrito contiene 3 Audífonos Bluetooth Pulse a S/ 19,99 y 7 Cables USB-C trenzados 1 m a S/ 4,35, y se aplica el cupón elegible BIENVENIDA15
- **WHEN** la persona confirma el pedido
- **THEN** el IGV del resumen y la suma del IGV de las líneas de confirmación son S/ 13,83
- **AND** las líneas suman S/ 90,69, el envío es S/ 12,50 y el total cobrado es S/ 103,19

#### Scenario: PY-133 - Cupón porcentual financiado por la marca
- **GIVEN** el carrito contiene 3 Audífonos Bluetooth Pulse a S/ 19,99 y 7 Cables USB-C trenzados 1 m a S/ 4,35, y se aplica el cupón elegible MARCA20
- **WHEN** la persona confirma el pedido
- **THEN** el IGV del resumen y la suma del IGV de las líneas de confirmación son S/ 16,28
- **AND** las líneas suman S/ 88,62, el envío es S/ 12,50 y el total cobrado es S/ 101,12

#### Scenario: PY-133 - Cupón de importe fijo
- **GIVEN** el carrito contiene 3 Audífonos Bluetooth Pulse a S/ 19,99 y 7 Cables USB-C trenzados 1 m a S/ 4,35, y se aplica el cupón elegible AHORRA10 de S/ 10,00
- **WHEN** la persona confirma el pedido
- **THEN** el IGV del resumen y la suma del IGV de las líneas de confirmación son S/ 14,48
- **AND** las líneas suman S/ 94,90, el envío es S/ 12,50 y el total cobrado es S/ 107,40
