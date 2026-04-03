"""
crop_logos.py - Recorta espacio en blanco/transparente alrededor de los logos de proveedores.
Guarda los originales como *.backup.png y sobreescribe los .png con la versión recortada.
"""

from PIL import Image
import os
import numpy as np

LOGOS_DIR = r"img\proveedores"
PADDING = 10  # px de margen seguro alrededor del logo visible

def crop_logo(path):
    img = Image.open(path)
    original_mode = img.mode

    # Convertir a RGBA para manejar transparencia o fondo blanco
    rgba = img.convert("RGBA")
    data = np.array(rgba)

    r, g, b, a = data[:, :, 0], data[:, :, 1], data[:, :, 2], data[:, :, 3]

    # Máscara de píxeles que NO son: transparentes ni blancos
    # Blanco: R>240, G>240, B>240  con alpha>0
    # Transparente: alpha == 0
    visible = (a > 10) & ~((r > 240) & (g > 240) & (b > 240))

    rows = np.any(visible, axis=1)
    cols = np.any(visible, axis=0)

    if not rows.any():
        print(f"  ⚠ {os.path.basename(path)}: sin contenido visible, se omite.")
        return

    top    = max(0, np.argmax(rows) - PADDING)
    bottom = min(data.shape[0], len(rows) - np.argmax(rows[::-1]) + PADDING)
    left   = max(0, np.argmax(cols) - PADDING)
    right  = min(data.shape[1], len(cols) - np.argmax(cols[::-1]) + PADDING)

    cropped_rgba = rgba.crop((left, top, right, bottom))

    # Guardar backup
    backup = path.replace(".png", ".backup.png")
    if not os.path.exists(backup):
        img.save(backup)
        print(f"  📦 Backup guardado: {os.path.basename(backup)}")

    # Restaurar modo original si era RGB (sin transparencia)
    if original_mode == "RGB":
        # Compositar sobre fondo blanco si no hay transparencia
        bg = Image.new("RGBA", cropped_rgba.size, (255, 255, 255, 255))
        bg.paste(cropped_rgba, mask=cropped_rgba)
        out = bg.convert("RGB")
    else:
        out = cropped_rgba

    out.save(path, optimize=True)
    orig_w, orig_h = img.size
    new_w, new_h = out.size
    print(f"  ✅ {os.path.basename(path)}: {orig_w}×{orig_h} → {new_w}×{new_h}  (recortado {left},{top},{right},{bottom})")

def main():
    print(f"\n🔍 Procesando logos en: {LOGOS_DIR}\n")
    for fname in sorted(os.listdir(LOGOS_DIR)):
        if fname.lower().endswith(".png") and "backup" not in fname:
            full = os.path.join(LOGOS_DIR, fname)
            print(f"📄 {fname}")
            crop_logo(full)
    print("\n✅ ¡Listo! Todos los logos procesados.")

if __name__ == "__main__":
    main()
