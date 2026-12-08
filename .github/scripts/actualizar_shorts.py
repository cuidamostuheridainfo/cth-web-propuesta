#!/usr/bin/env python3
"""Actualiza assets/shorts.js con los Shorts del canal de YouTube de CTH.

Lo corre la tarea programada .github/workflows/shorts-youtube.yml cada hora.
Lee la lista pública de YouTube (sin clave) y escribe el archivo solo si la
lista de videos cambió, para no hacer commits vacíos.

Fuente:
- Si LISTA_WEB tiene el ID de la lista de reproducción «Web» del canal, se usa esa lista
  (solo los Shorts que Social Media agregue a esa lista).
- Si está vacía, se usan todos los Shorts del canal, menos los de EXCLUIR.
"""
import json, os, sys, urllib.request, xml.etree.ElementTree as ET

CANAL = os.environ.get("CANAL", "UC2JZ2Y65wNYozIfnQ9vyWOQ")
LISTA_WEB = os.environ.get("LISTA_WEB", "").strip()
EXCLUIR = {x.strip() for x in os.environ.get("EXCLUIR", "").split(",") if x.strip()}
MAXIMO = int(os.environ.get("MAXIMO", "12"))
DESTINO = os.environ.get("DESTINO", "assets/shorts.js")

lista = LISTA_WEB or ("UUSH" + CANAL[2:])
url = "https://www.youtube.com/feeds/videos.xml?playlist_id=" + lista
ns = {"a": "http://www.w3.org/2005/Atom", "yt": "http://www.youtube.com/xml/schemas/2015"}

try:
    with urllib.request.urlopen(url, timeout=30) as r:
        raiz = ET.fromstring(r.read())
except Exception as e:  # si YouTube no responde, se deja el archivo como está
    print("No se pudo leer la lista de YouTube:", e)
    sys.exit(0)

videos = []
for e in raiz.findall("a:entry", ns):
    vid = e.findtext("yt:videoId", namespaces=ns)
    if not vid or vid in EXCLUIR:
        continue
    videos.append({
        "id": vid,
        "titulo": (e.findtext("a:title", namespaces=ns) or "").strip(),
        "fecha": (e.findtext("a:published", namespaces=ns) or "")[:10],
    })
videos.sort(key=lambda v: v["fecha"], reverse=True)
videos = videos[:MAXIMO]

if not videos:
    print("La lista llegó vacía: no se cambia el archivo.")
    sys.exit(0)

datos = {"canal": "https://www.youtube.com/@Cuidamostuherida/shorts", "videos": videos}
texto = (
    "/* Generado por .github/scripts/actualizar_shorts.py — no editar a mano.\n"
    "   Shorts del canal de YouTube de CTH para la sección Aprende. */\n"
    "window.CTH_SHORTS = " + json.dumps(datos, ensure_ascii=False, indent=2) + ";\n"
)
anterior = open(DESTINO, encoding="utf-8").read() if os.path.exists(DESTINO) else ""
if anterior == texto:
    print("Sin cambios.")
else:
    open(DESTINO, "w", encoding="utf-8").write(texto)
    print("Actualizado:", len(videos), "Shorts.")
