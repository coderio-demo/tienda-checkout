## Context

El cambio corrige una divergencia en el redondeo y en la base imponible entre el resumen del carrito y las líneas de confirmación, sin alterar la elegibilidad de cupones, el IGV del 18 % ni las reglas de envío (propuesta y escenarios en `openspec/changes/change-py-133/proposal.md` y `openspec/changes/change-py-133/specs/pricing-reconciliation/spec.md`). El repositorio separa la lógica monetaria en módulos puros de `src/pricing/`, compone el pedido en `src/orders/placeOrder.ts` y presenta los importes ya calculados en `src/components/OrderSummary.tsx` y `src/components/Confirmation.tsx` (`README.md`). No hay `AGENTS.md`, `openspec/config.yaml` ni ADR en el repositorio; el stack y los comandos existentes constan en `README.md` y `package.json`.

## Goals / Non-Goals

- Hacer que el IGV del resumen coincida con la suma del IGV detallado por línea para todos los cupones elegibles, y que el total cobrado sea la suma de los totales de línea más el envío.
- Mantener los importes en céntimos y las reglas vigentes de elegibilidad, financiación de cupones, IGV y envío.
- No cambiar la interfaz, los datos de productos y cupones, el almacenamiento de pedidos ni introducir servicios, dependencias o reglas comerciales adicionales.

## Decisions

### 1. Conciliar descuentos e IGV en la capa de precios usando importes asignados a las líneas

El resumen y la confirmación hoy calculan el descuento y el IGV por caminos distintos: `src/pricing/totals.ts` calcula agregados, mientras `src/pricing/orderLines.ts` redondea el IGV por línea; `src/pricing/discount.ts` también redondea los descuentos porcentuales de cada línea separadamente. Se conservará la elegibilidad y el descuento del pedido de `src/pricing/discount.ts`, pero la asignación a líneas se ajustará en céntimos para que sus descuentos sumen exactamente el descuento del pedido. La base imponible de cada línea seguirá la financiación existente de `src/pricing/tax.ts`: líneas netas después del descuento financiado por la tienda y líneas brutas cuando lo financia la marca. El IGV agregado se calculará con `taxFor` y se distribuirá entre líneas según sus bases imponibles, asignando a la última línea el residuo de redondeo. El resumen, las líneas y el total del pedido consumirán ese mismo desglose; el total cobrado se obtendrá de sumar los totales de línea y el envío existente. Se conserva el redondeo a dos decimales de `src/pricing/money.ts`.

Esta decisión cubre explícitamente los escenarios de la spec: **BIENVENIDA15** debe presentar IGV S/ 13,83, líneas por S/ 90,69, envío S/ 12,50 y cobro S/ 103,19; **MARCA20** debe presentar IGV S/ 16,28, líneas por S/ 88,62, envío S/ 12,50 y cobro S/ 101,12; **AHORRA10** debe presentar IGV S/ 14,48, líneas por S/ 94,90, envío S/ 12,50 y cobro S/ 107,40 (`openspec/changes/change-py-133/specs/pricing-reconciliation/spec.md`, escenarios respectivos). Se basa en los módulos de precios existentes y en sus casos actuales de redondeo y cupones (`src/pricing/discount.ts`, `src/pricing/tax.ts`, `src/pricing/orderLines.ts`, `src/pricing/totals.ts`, `src/pricing/money.ts`; `tests/discount.test.ts`, `tests/orderLines.test.ts`, `tests/totals.test.ts`, `tests/money.test.ts`), siguiendo la estructura descrita en `README.md` y los comandos del proyecto en `package.json`. Alternativa descartada: calcular totales independientes en la interfaz o en la creación del pedido; mantendría divergentes las dos presentaciones y duplicaría reglas.

### 2. Mantener la creación del pedido y las vistas actuales como consumidores del cálculo conciliado

`placeOrder` compone y guarda las líneas, el envío y `chargedTotal`, y las dos vistas presentan esos valores sin recalcularlos (`src/orders/placeOrder.ts`, `src/orders/orderStore.ts`, `src/components/OrderSummary.tsx`, `src/components/Confirmation.tsx`). Se conectará el desglose conciliado de la capa de precios a esos campos, sin introducir otra capa ni modificar los componentes o el formato de la orden. La regla se alinea con el almacenamiento en memoria y el modelo `Order` existentes (`src/orders/orderStore.ts`, `src/types.ts`; `tests/placeOrder.test.ts`) y con la organización documentada en `README.md` y los scripts disponibles en `package.json`. Alternativa descartada: añadir lógica de cálculo a React, porque la interfaz dejaría de ser solo presentación y podría mostrar un importe distinto del guardado en el pedido.

## Risks / Trade-offs

- Asignar a la última línea el residuo de redondeo puede hacer que su céntimo difiera del redondeo independiente de esa línea. Mitigación: el residuo se limita al ajuste necesario para que los descuentos y el IGV de todas las líneas sumen exactamente sus respectivos importes agregados, conservando importes en céntimos (`src/pricing/money.ts`, `src/pricing/discount.ts`).
- No se agregan puntos de entrada, datos personales, credenciales, persistencia ni dependencias; por ello el cambio no altera los controles de autorización ni el tratamiento de secretos del repositorio.

## Migration Plan

Sin migración de datos: los pedidos se guardan en un `Map` en memoria (`src/orders/orderStore.ts`) y el catálogo y los cupones son constantes TypeScript (`src/data/products.ts`, `src/data/coupons.ts`); no hay esquema persistente ni formato almacenado que transformar. Para revertir, se revierte el cambio de cálculo en `src/pricing/` y su conexión en `src/orders/placeOrder.ts`; no hay una migración de esquema que deshacer.
