# trabajo/ — Fotos de producto con IA (desde el 7 dic 2026)

Material de trabajo para las fotos de los productos que vende CTH (por ahora, Covalon). No es parte de la web: ninguna página enlaza aquí. El repositorio es público, así que aquí no van datos internos.

## Qué hay

| Ruta | Qué es |
|---|---|
| `marcas/covalon.json` | Perfil de marca de Covalon: colores, tono, palabras prohibidas, estilo visual, lo que se evita y las decisiones de Jenny. Se lee y se aplica en cada foto de Covalon. |
| `2026-12-21-consulta-fisiatria/` | Consulta de fisiatría: una fisiatra mide con un goniómetro la movilidad de la rodilla de un paciente con una cicatriz vieja (ejemplo: reel del Dr. Carlos Blanca); prompt y resultado. |
| `2026-12-23-articulo-que-aposito-usar-carrusel/` | Prompts de las ilustraciones del artículo «¿Qué apósito usar en una herida?»; la página está en `aprende/que-aposito-usar-en-una-herida/`. |
| `2026-12-23-articulo-gasa-y-aposito-carrusel/` | Prompts de las ilustraciones del artículo «¿Cuál es la diferencia entre una gasa y un apósito?»; la página está en `aprende/diferencia-entre-aposito-y-gasa/`. |
| `2026-12-21-articulo-quemaduras-carrusel/` | Prompts de las seis ilustraciones del artículo de quemaduras; la página está en `aprende/consejos-en-caso-de-quemaduras/` (el `index.html` de aquí solo redirige). |
| `2026-12-16-producto-covawound-silicone-con-borde-lite/` | CovaWound Silicone con borde Lite: colocándose en la espalda de una mujer boca abajo (sin rostro, sin herida); referencia, prompt y resultado. |
| `2026-12-16-producto-covawound-silicone-sin-borde/` | CovaWound Silicone sin borde: en uso sobre la espinilla, pierna completa (sin herida); referencias, prompt y resultado. |
| `2026-12-16-producto-covawound-hydrocolloid-sin-borde/` | CovaWound Hydrocolloid sin borde: colocándose sobre una quemadura leve del antebrazo (primera foto con herida a la vista, decisión de Jenny); la del codo, descartada; referencias de Shopify, prompts y resultados. |
| `2026-12-16-producto-covawound-hydrocolloid-delgado/` | CovaWound Hydrocolloid delgado / transparente: en uso sobre el tobillo (sin herida); referencia de la lista de CTH, prompt y resultado. |
| `2026-12-10-producto-covawound-silicone-sacro/` | CovaWound Silicone con borde, formato para el sacro: en uso, solo la zona del sacro (sin herida); referencia, prompt y resultado. |
| `2026-12-10-consulta-telemedicina/` | Consulta por telemedicina: señora con su hijo adulto en videollamada con el especialista; prompt y resultado. |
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

- **10 dic 2026 · Consulta por telemedicina** (`2026-12-10-consulta-telemedicina/`)
  - GPT 2.6, 3:2, 135 créditos. Pedido de Jenny: la paciente acompañada por un familiar. El modelo agregó una bandera de Venezuela en la pared, que se borró. Lección: al nombrar Venezuela, agregar «no flags».
- **10 dic 2026 · CovaWound Silicone con borde, sacro** (`2026-12-10-producto-covawound-silicone-sacro/`)
  - GPT 2.6, 1:1, 135 créditos, con la foto real del apósito como referencia. Correcta a la primera. Falta que la Dra. Milagros confirme la posición.
- **16 dic 2026 · CovaWound Hydrocolloid delgado / transparente** (`2026-12-16-producto-covawound-hydrocolloid-delgado/`)
  - GPT 2.6, 1:1, 135 créditos, aprobada por Jenny. Única referencia: la foto de la lista de CTH (no hay foto real en Shopify ni en medicalshields.com). Correcta a la primera.
  - Jenny: el apósito real es más denso; v2 (edición, 135 créditos) lo deja beige claro y semiopaco. Total: 270 créditos.
- **16 dic 2026 · CovaWound Hydrocolloid sin borde** (`2026-12-16-producto-covawound-hydrocolloid-sin-borde/`)
  - GPT 2.6, 1:1, 135 créditos, aprobada por Jenny. Referencias: el apósito y su detalle, de Shopify. Sin las flechas del papel protector. v1 (codo) descartada: parecía una amputación. v2, pedido de Jenny: quemadura leve por agua caliente en el antebrazo, con el apósito mitad colocado y mitad levantado. Total: 270 créditos.
- **16 dic 2026 · CovaWound Silicone sin borde** (`2026-12-16-producto-covawound-silicone-sin-borde/`)
  - GPT 2.6, 1:1, 135 créditos, aprobada por Jenny. Pierna completa, de la rodilla al pie. v1: la rodilla salió torcida (Jenny); v2, edición: pierna estirada, rótula y pie hacia arriba. Total: 270 créditos. Lección: pedir la postura completa (boca arriba, pierna estirada) y revisar la anatomía, no solo manos y dedos.
- **16 dic 2026 · CovaWound Silicone con borde Lite** (`2026-12-16-producto-covawound-silicone-con-borde-lite/`)
  - GPT 2.6, 1:1, 135 créditos, aprobada por Jenny. Escena pedida por Jenny: espalda de una mujer boca abajo, vista desde arriba y de lado, el médico colocando el apósito. Correcta a la primera.
