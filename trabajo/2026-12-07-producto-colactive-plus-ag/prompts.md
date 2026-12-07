# ColActive PLUS Ag — Instagram 1:1, estilo editorial

- **Producto:** ColActive PLUS Ag (Covalon Technologies) — caja + apósito de matriz de colágeno con plata.
- **Referencia:** `referencia-original.png` (súbela como imagen de referencia; no basta con describirla).
- **Receta:** 2 · Lifestyle editorial (bodegón sobrio, sin personas).
- **Intención:** `imagen.editar` (foto real + prompt). Nunca generar desde texto solo.
- **Proporción:** 1:1 (1080 × 1080 o mayor).
- **Proveedor:** Magnific (Google Nano Banana 2.1, 2k, 1:1, foto como referencia) — 65 créditos.
- **Resultado v1:** `colactive-bodegon-editorial-v1.png` (2048 × 2048). Pasa: azul, logo, "ColActive® PLUS Ag", "covalon TECHNOLOGIES LTD.", proporciones, sombras a la derecha. Falla: las líneas pequeñas en francés y español de la etiqueta salieron con palabras inventadas ("a ciliner", "con Recouson"); la línea en inglés está bien.
- **Marca:** `trabajo/marcas/covalon.json` (paleta, tono y exclusiones aplicados).

---

## Prompt (pegar completo, con la foto de referencia adjunta)

**Concepto:** Bodegón editorial sereno y esperanzador para una marca de apósitos avanzados: transmite "tienes una herida que no sana, aquí hay ayuda". Cercano y confiable, nunca clínico ni frío.

**Sujeto:** La caja de ColActive PLUS Ag y su apósito de colágeno color gris arena, tal como aparecen en la imagen de referencia.

**Ancla de fidelidad:** El producto de la imagen de referencia se reproduce exactamente: misma forma, mismo color, misma etiqueta, mismo texto de la etiqueta, mismas proporciones, mismo logotipo de Covalon y el distintivo "Ag". No se rediseña, no se mejora, no se estiliza, no se le cambia el tipo de letra. Lo único que cambia es el entorno, la luz y el encuadre.

**Composición:** Cuadrado 1:1. Caja de pie, de tres cuartos, colocada en el tercio izquierdo, con la cara frontal y el logo completamente visibles y sin nada encima. El apósito descansa plano sobre la superficie, delante y a la derecha de la caja, ligeramente girado. Cámara apenas por encima de la altura del producto. Profundidad en capas: en primer plano, un borde de lino desenfocado; en el plano medio, el producto nítido; al fondo, un escalón de piedra a otra altura que se pierde suavemente. Tercio superior derecho del cuadro libre, con fondo limpio.

**Luz:** Luz natural lateral desde la izquierda, tipo ventana grande difusa, con relleno tenue a la derecha. Sombras suaves y alargadas hacia la derecha. Temperatura neutra ligeramente cálida, de media mañana.

**Fondo:** Pared lisa color crema cálido, sin textura visible, con un degradado suave de luz.

**Materiales:** Superficie de piedra travertino clara, mate, con poro fino. A un lado, fuera de foco, un pliegue de lino blanco natural. La textura fibrosa del apósito se ve nítida y táctil.

**Lente:** 85 mm, f/4. Producto nítido de borde a borde; el lino y el fondo, suavemente desenfocados.

**Paleta:** Azul Covalon (#0081DF) como único color vivo, sobre blancos y cremas cálidos; acento gris arena del apósito (#B3A394); sombras profundas hacia el azul marino (#0F1F3D). Sin colores ajenos.

**Referencia de estilo:** Fotografía editorial de revista de diseño y bienestar: luz natural, composición calmada, grano de película muy fino, contraste medio, colores fieles y algo desaturados.

**Marcadores de calidad:** Fotografía real de bodegón, enfoque preciso en la etiqueta, sombras coherentes con una sola fuente de luz.

**Qué evitar:** Sin texto añadido, sin letras inventadas, sin marcas de agua, sin firmas. Sin rediseñar la etiqueta, sin cambiar el tipo de letra, sin alterar el azul del empaque ni el color del apósito. Sin heridas, sangre, piel ni personas. Sin hospital, quirófano, camillas, instrumental, guantes, batas ni jeringas. Sin fondo blanco plano de catálogo. Sin luz plana, sin sombras contradictorias, sin reflejos imposibles. Sin sobresaturación, sin aspecto de render 3D. Sin objetos que compitan con el producto. Sin marcos ni collages.

---

## Por qué cada decisión

- **Concepto:** "editorial" sin rumbo da un fondo bonito y vacío; "clínico + cálido" decide el tono.
- **Ancla:** sin ella el modelo "limpia" la etiqueta y deja de ser tu caja.
- **Composición:** el tercio libre sirve para un titular o para respirar en el feed.
- **Luz lateral:** es la que hace visible la textura del colágeno, que es lo que se vende.
- **Travertino + lino:** dan tacto y calidez sin parecer spa ni hospital.
- **85 mm f/4:** comprime el fondo y mantiene todo el producto nítido.
- **Exclusiones médicas:** en redes, las imágenes de heridas se penalizan y espantan; el producto basta.

## Revisión después de generar (contra `referencia-original.png`)

1. ¿El azul de la franja lateral y el blanco de la caja son los mismos?
2. ¿"ColActive® PLUS Ag" y "covalon TECHNOLOGIES LTD." están completos y bien escritos?
3. ¿La caja y el apósito tienen las mismas proporciones?
4. ¿Las sombras van todas hacia la derecha?

Si algo falla, se descarta y se cambia el renglón del prompt que falló. No se repite igual.

## Variante rápida (bloque de color, para pieza con titular)

Cambia **Fondo** por: "Fondo de color plano azul Covalon (#0081DF), con una base de piedra clara donde se apoya el producto" y **Luz** por: "Luz de estudio dura y direccional desde arriba a la izquierda, sombra marcada y definida". Mantén todo lo demás.

---

## v2 — Ambiente clínico amable (decisión de Jenny, 2026-12-07)

La v1 (travertino + lino) se descarta: parece un producto de baño, no un producto médico. Nueva dirección: hospital amable, mesa médica de metal, manos con guantes mostrando el apósito. Sigue prohibido: heridas, sangre, piel lastimada, caras.

**Prompt (inglés, con la foto de referencia adjunta):**

Bright, friendly hospital product photograph for an advanced wound-dressing brand: professional, clean and reassuring, never cold or frightening.

Subject: the ColActive PLUS Ag box and its sand-grey collagen dressing, exactly as they appear in the reference image.

Fidelity anchor: reproduce the product from the reference image exactly: same shape, same colors, same label, same proportions, same Covalon logo and the "Ag" mark. Every word on the box must match the reference letter by letter, including the three small lines "Collagen Matrix Dressing with Silver", "Pansement de Matrice Collagène à l'Argent" and "Apósito Matriz de Colágeno con Plata". Do not redesign, stylize or change the typeface.

Composition: square 1:1. The box stands upright at a slight three-quarter angle on a brushed stainless-steel medical table, left of center, front face and logo fully visible and unobstructed. To the right of the box, a nurse's two hands in clean white medical examination gloves hold the dressing upright by its edges, showing its flat face directly to the camera, at the same height as the box label. Only the gloved hands and the wrists of a light-blue scrub sleeve are visible; no face, no body. The fingers do not cover the dressing's surface. The box and the dressing are the sharp focal point and the largest elements in the frame.

Background: a modern, light hospital room softly out of focus: white and pale-grey medical cabinets, a stainless-steel cart, a hint of a window with daylight. Calm, tidy, airy. Background elements are blurred enough to read only as shapes.

Light: soft, bright daylight from a large window on the left plus even, clean ambient light. Soft shadows on the steel table falling to the right. Neutral-to-slightly-warm color temperature so it feels friendly, not clinical-blue.

Materials: brushed stainless steel with soft reflections; smooth white nitrile glove texture; the fibrous texture of the collagen dressing sharp and tactile.

Lens: 50 mm, f/2.8. Box and dressing sharp; background strongly blurred.

Palette: Covalon blue (#0081DF) as the only vivid color, over whites, light greys and soft steel; sand-grey of the dressing (#B3A394). No foreign saturated colors.

Style: high-end real commercial photograph for a medical brand, true-to-life colors, medium contrast, very fine grain.

Avoid: no added text, no invented or misspelled lettering, no watermarks. Do not alter the box blue or the dressing color. No wounds, blood, injured skin, patients or faces. No syringes, scalpels or surgical instruments in focus. No dark, dramatic or harsh operating-room lighting. No 3D render look. No extra hands or deformed fingers. No objects competing with the product.

**Resultado v2:** `colactive-hospital-v2.png` (2048 × 2048) — Magnific, Nano Banana 2.1, 65 créditos. Pasa: azul y blanco de la caja, "ColActive® PLUS Ag", distintivo "Ag", las tres líneas pequeñas (EN/FR/ES) completas y bien escritas, "covalon TECHNOLOGIES LTD.", manos enguantadas sin caras, fondo clínico desenfocado, sombras a la derecha. Nota: el apósito sale algo más cálido/marrón que en la foto real.
