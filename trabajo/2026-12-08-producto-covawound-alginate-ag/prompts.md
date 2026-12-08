# CovaWound Alginate Ag — en uso sobre una pierna, vista desde arriba, 1:1

- **Pedido de Jenny (8 dic):** vista desde arriba, un médico colocándolo sobre una herida de la pierna y, al lado, en la mesa del hospital, la caja y el apósito en su sobre. Plano cerrado para que se vean bien la caja y el apósito; realista. **Sin mostrar la herida** (Jenny): el apósito ya la cubre.
- **Referencias:** `referencia-caja-10x10.jpg` (caja de 10 × 10 con el apósito) y `referencia-aposito.jpg` (apósito solo), de la ficha de Shopify de CTH. No hay foto del sobre: se pidió boca abajo o desenfocado para que no salgan letras inventadas.
- **Color del apósito:** gris arena, #A59B8A (muestreado de la foto real).
- **Proveedor:** Magnific, Nano Banana 2.1, 2k, 1:1. Dos generaciones de 65 créditos (aprobadas por Jenny).

## Prompt v1 (inglés, con las dos referencias)

Realistic top-down close-up in a bright, friendly hospital treatment room. A patient's lower leg on a white bed sheet; a doctor's gloved hands gently press a CovaWound Alginate Ag dressing already placed on the leg; the dressing fully covers the wound (no wound, open skin, blood or fluid visible). Next to the leg, on a stainless-steel side table, the box lying flat with its front face up and one sealed pouch face down or out of focus. Box fidelity anchor letter by letter: "CovaWound™ Alginate Ag" with the blue "Ag" badge; "Alginate Dressing with Silver", "Pansement d'Alginate avec de l'Argent", "Apósito de Alginato con Plata"; grey "Ag" square; "4in x 4in", "10cm x 10cm"; "REF 3101010"; "covalon". Dressing neutral warm grey-beige #A59B8A. Soft daylight, 50 mm f/4. Avoid: wounds, blood, faces, invented lettering, extra hands.

## Resultados

- **v1** (`covawound-alginate-ag-pierna-v1.png`): etiqueta de la caja correcta letra por letra, apósito del color real, sobre sin letras, sin herida. Falla: **cuatro manos** (dos pares, como de dos personas) y el apósito quedó cerca de la rodilla.
- **Edición v2** (`covawound-alginate-ag-pierna-v2-edicion.png`), pedido de Jenny: quitar las dos manos de arriba y dejar las dos de abajo. Las manos salieron bien, pero la edición **dañó la etiqueta** («Siiver», «Parpement… aree», «Fiata»).
- **Final** (`covawound-alginate-ag-pierna-final.png`): la edición v2 con la caja de la v1 superpuesta (las dos imágenes coinciden píxel a píxel en esa zona; borde difuminado de 10 px). Dos manos, etiqueta correcta. En la web: `assets/productos/covawound-alginate-con-plata-ambiente.jpg` (800 px).
- **Lección:** al editar una imagen con texto, el modelo vuelve a dibujar las letras. Revisar siempre la etiqueta después de cada edición, no solo después de generar.

## Versión sin plata (CovaWound Alginate), 8 dic

- **Pedido de Jenny:** usar la misma foto de la pierna para la versión sin plata. Como la foto muestra la caja Ag y el apósito gris, se editó (65 créditos, aprobado): apósito blanco (#EFEADC, de la foto real) y, en la bandeja, el sobre de CovaWound Alginate de la ficha de Shopify (`referencia-sobre-sin-plata.png`).
- **Base:** la edición con dos manos (`covawound-alginate-ag-pierna-v2-edicion.png`).
- **Resultado** (`covawound-alginate-sin-plata-pierna-edicion.png`): dos manos, apósito blanco, sin herida. En el sobre: «CovaWound™ Alginate», «Alginate Dressing / Pansement d'Alginate / Apósito de Alginato», «15cm x 20cm», «REF 3001520», «STERILE R» y «covalon TECHNOLOGIES LTD.» correctos. La letra pequeña (lote, fecha, «Manufactured for…») salió con palabras inventadas.
- **Final** (`covawound-alginate-sin-plata-pierna-final.png`): la letra pequeña inventada se difuminó para que no se lea; el resto del sobre queda nítido. En la web: `assets/productos/covawound-alginate-sin-plata-ambiente.jpg`.
