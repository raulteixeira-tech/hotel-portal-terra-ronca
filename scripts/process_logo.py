"""Remove o fundo escuro da logo REDE GO TEX 73 e gera assets transparentes.

Estratégia: flood-fill a partir das bordas removendo pixels escuros conectados
(a borda branca do escudo bloqueia o preenchimento, preservando o interior).
Depois apara para a bounding box e gera:
  - public/logo.png        (transparente, aparado)
  - src/app/icon.png       (favicon quadrado com padding)
"""
import sys
from collections import deque
from PIL import Image

SRC = sys.argv[1]
ROOT = sys.argv[2]

img = Image.open(SRC).convert("RGBA")
w, h = img.size
px = img.load()

# Um pixel é "fundo escuro removível" se for bem escuro (charcoal cinza).
DARK = 95  # max(r,g,b) abaixo disso = candidato a fundo

def is_dark(x, y):
    r, g, b, a = px[x, y]
    return max(r, g, b) < DARK

# BFS a partir de todos os pixels da borda
visited = bytearray(w * h)
q = deque()

def push(x, y):
    if 0 <= x < w and 0 <= y < h and not visited[y * w + x]:
        visited[y * w + x] = 1
        q.append((x, y))

for x in range(w):
    push(x, 0); push(x, h - 1)
for y in range(h):
    push(0, y); push(w - 1, y)

removed = 0
while q:
    x, y = q.popleft()
    if not is_dark(x, y):
        continue
    r, g, b, _ = px[x, y]
    px[x, y] = (r, g, b, 0)
    removed += 1
    push(x + 1, y); push(x - 1, y); push(x, y + 1); push(x, y - 1)

# Bounding box do conteúdo opaco
bbox = img.getbbox()
trimmed = img.crop(bbox)
tw, th = trimmed.size

trimmed.save(f"{ROOT}/public/logo.png")

# Favicon quadrado com leve padding transparente
side = max(tw, th)
pad = int(side * 0.06)
canvas = Image.new("RGBA", (side + pad * 2, side + pad * 2), (0, 0, 0, 0))
canvas.paste(trimmed, ((canvas.width - tw) // 2, (canvas.height - th) // 2), trimmed)
canvas.resize((256, 256), Image.LANCZOS).save(f"{ROOT}/src/app/icon.png")

print(f"original={w}x{h} removidos={removed} aparado={tw}x{th}")
