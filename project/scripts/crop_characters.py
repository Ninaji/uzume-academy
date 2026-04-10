"""
Recorta personagens: remove fundo cinza e salva com transparência.
"""
from rembg import remove
from PIL import Image
import io, os

ROOT = r"d:\Projetos\Jogo\uzume-academy"
SRC = os.path.join(ROOT, "assets", "bg", "a editar", "personagens")
DST = os.path.join(ROOT, "assets", "characters")
os.makedirs(DST, exist_ok=True)

for name in ["Lynn.png", "frosty.png"]:
    src = os.path.join(SRC, name)
    print(f"Processing {name}...")
    
    with open(src, "rb") as f:
        input_data = f.read()
    
    output_data = remove(input_data)
    img = Image.open(io.BytesIO(output_data)).convert("RGBA")
    
    # Crop to content (remove transparent edges)
    bbox = img.getbbox()
    if bbox:
        img = img.crop(bbox)
    
    # Resize to match uzume proportions (~800px tall)
    target_h = 800
    ratio = target_h / img.height
    new_w = int(img.width * ratio)
    img = img.resize((new_w, target_h), Image.LANCZOS)
    
    out_name = name.lower().replace(" ", "_")
    out_path = os.path.join(DST, out_name)
    img.save(out_path, "PNG")
    print(f"  Saved: {out_path} ({img.width}x{img.height})")

print("Done!")
