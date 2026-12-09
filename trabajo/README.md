# trabajo/ — Fotos de producto con IA (desde el 7 dic 2026)

Material de trabajo para las fotos de los productos que vende CTH (por ahora, Covalon). No es parte de la web: ninguna página enlaza aquí. El repositorio es público, así que aquí no van datos internos.

## Qué hay

| Ruta | Qué es |
|---|---|
| `marcas/covalon.json` | Perfil de marca de Covalon: colores, tono, palabras prohibidas, estilo visual, lo que se evita y las decisiones de Jenny. Se lee y se aplica en cada foto de Covalon. |
| `2026-12-08-producto-covawound-alginate-ag/` | CovaWound Alginate Ag: en uso sobre una pierna, vista desde arriba (sin herida a la vista); referencias, prompt, v1, edición y final. |
| `2026-12-08-producto-colactive-plus/` | ColActive PLUS (sin plata): foto de Shopify como referencia, prompt y resultado. |
| `2026-12-07-producto-colactive-plus-ag/` | ColActive PLUS Ag: foto real (`referencia-original.png`), prompts de cada versión con su revisión (`prompts.md`) y los resultados. |

Cada pieza nueva va en su propia carpeta `AAAA-MM-DD-producto-<nombre>/` con la foto real, `prompts.md` y los resultados.

## Cómo se trabaja

- **Herramienta:** plugin Creative Architect de Claude Code. **Proveedor:** Magnific (cuenta de Jenny), conectado en Claude Code.
- **Siempre con la foto real como referencia.** Nunca se genera el producto solo desde texto: el modelo inventa la etiqueta.
- **Costo antes de gastar:** Jenny quiere saber el costo de cada generación antes de aprobarla. Referencia (7 dic): Google Nano Banana 2.1 a 2k, 65 créditos por imagen; GPT 2.6, 135 (mejor con texto y manos).
- **Revisión contra la foto real** antes de entregar: azul y blanco de la caja, todo el texto de la etiqueta letra por letra (incluidas las líneas pequeñas), proporciones, sombras de una sola luz, manos sin defectos.
- Si algo falla, se cambia la línea del prompt que falló; no se repite igual.

## Historial

- **7 dic 2026 · ColActive PLUS Ag**
  - v1 (`colactive-bodegon-editorial-v1.png`): bodegón editorial con travertino y lino. **Descartada por Jenny:** parecía un producto de baño. Además, las líneas pequeñas en francés y español salieron con palabras inventadas.
  - v2 (`colactive-hospital-v2.png`): ambiente hospitalario amable, mesa médica de acero, manos con guantes mostrando el apósito, fondo clínico desenfocado. Etiqueta completa y bien escrita. Detalle: el apósito sale algo más cálido que en la foto real.
- **8 dic 2026 · ColActive PLUS (sin plata)**
  - v1 (`colactive-plus-hospital-v1.png`): misma receta que la Ag v2, con el apósito blanco de la foto real (#DCDCDA). Etiqueta completa y bien escrita. Va en el catálogo como foto principal.
- **8 dic 2026 · CovaWound Alginate Ag**
  - Primera foto en uso: vista desde arriba, apósito ya puesto sobre la pierna (sin herida a la vista, decisión de Jenny), caja y sobre en la mesa de acero. v1 salió con cuatro manos; la edición para dejar dos dañó la etiqueta; la final combina la edición con la caja de la v1. Revisar la etiqueta después de cada edición.
- **9 dic 2026 · Visitas a domicilio** (`2026-12-09-visita-domicilio-talon/` y `2026-12-09-visita-domicilio-brazo/`)
  - Dos fotos para el carrusel de «Atención domiciliaria», con GPT 2.6 (135 créditos cada generación). Lecciones: para el talón, el médico levanta el pie; contar los dedos en la imagen ampliada; el logo de la bata se coloca con el archivo real.
