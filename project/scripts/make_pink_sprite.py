"""
Cria sprite chapado rosa a partir da Vaela.png:
1. Remove fundo com rembg
2. Converte todos os pixels não-transparentes para rosa sólido
3. Salva como npc_generico.png com transparência real
"""
from rembg import remove
from PIL import Image
import io, os

ROOT = r"d:\Projetos\Jogo\uzume-academy"
SRC = os.path.join(ROOT, "assets", "characters", "Vaela.png")
DST = os.path.join(ROOT, "assets", "characters", "npc_generico.png")

PINK = (255, 105, 180)  # Hot pink (#FF69B4)

print(f"1) Carregando {SRC}...")
with open(SRC, "rb") as f:
    input_data = f.read()

print("2) Removendo fundo com rembg...")
output_data = remove(input_data)
img = Image.open(io.BytesIO(output_data)).convert("RGBA")

# Crop to content
bbox = img.getbbox()
if bbox:
    img = img.crop(bbox)

# Resize to ~800px tall (padrão do projeto)
target_h = 800
ratio = target_h / img.height
new_w = int(img.width * ratio)
img = img.resize((new_w, target_h), Image.LANCZOS)

print(f"3) Chapando tudo em rosa ({PINK})...")
pixels = img.load()
w, h = img.size
for y in range(h):
    for x in range(w):
        r, g, b, a = pixels[x, y]
        if a > 100:  # pixel visível -> rosa sólido 100% opaco
            pixels[x, y] = (PINK[0], PINK[1], PINK[2], 255)
        else:  # pixel transparente/semi -> totalmente transparente
            pixels[x, y] = (0, 0, 0, 0)

img.save(DST, "PNG")
print(f"4) Salvo: {DST} ({w}x{h})")
print("Done!")
