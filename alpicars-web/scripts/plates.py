"""Pone una matrícula con el logo de AlpiCars en las fotos de los modelos.

Uso:  python3 scripts/plates.py <carpeta con las fotos originales de Unsplash>
Resultado: public/img/modelos/<nombre>.jpg (1800 px de ancho)

Para cada foto se indican las 4 esquinas de la matrícula (arriba-izq, arriba-dcha, abajo-dcha, abajo-izq)
en píxeles de la foto original (2576 px de ancho). La placa nueva se deforma para encajar en ese ángulo,
con el brillo de la matrícula original.
"""
import sys
from pathlib import Path

import cv2
import numpy as np
from PIL import Image, ImageDraw, ImageFilter

ROOT = Path(__file__).resolve().parent.parent
LOGO = ROOT / "public" / "logo-horizontal.png"
OUT = ROOT / "public" / "img" / "modelos"

CARS = {
    # nombre: (archivo original, esquinas de la matrícula, zonas extra a tapar [(quad, color)])
    "golf": ("david-moffatt-70xhvIR7WpI-unsplash.jpg", [(1521, 1011), (1851, 1006), (1851, 1094), (1524, 1097)], []),
    "bmw": ("dekler-ph-LewmupVSz7w-unsplash.jpg", [(384, 1140), (701, 1148), (700, 1231), (385, 1226)],
            # tira negra del marco con el texto del concesionario
            [([(382, 1228), (704, 1233), (704, 1258), (382, 1254)], "frame")]),
    "range-rover": ("jack-lucas-smith-crhK6sKfaAY-unsplash.jpg", [(2240, 1354), (2343, 1342), (2343, 1396), (2241, 1414)], []),
    "mercedes": ("june-andrei-george-fgiFytVQAXI-unsplash.jpg", [(409, 1062), (707, 1053), (709, 1134), (411, 1140)], []),
    "rs6": ("marcel-strauss-LBXido_BHjE-unsplash.jpg", [(1793, 999), (2055, 988), (2057, 1045), (1796, 1063)], []),
    # sin matrícula delantera: solo se copian
    "porsche": ("nader-saremi-xloGE5p3qws-unsplash.jpg", None, []),
    "audi": ("vlad-grebenyev-E2hj4Q712Hs-unsplash.jpg", None, []),
}


def plate_image(w, h, white):
    """Placa blanca con borde fino y el logo horizontal centrado, a resolución alta."""
    S = 4
    W, H = w * S, h * S
    img = Image.new("RGB", (W, H), white)
    d = ImageDraw.Draw(img)
    r = int(H * 0.08)
    d.rounded_rectangle((0, 0, W - 1, H - 1), radius=r, fill=white, outline=(40, 44, 52), width=max(2, int(H * 0.035)))
    logo = Image.open(LOGO).convert("RGBA")
    lw = int(W * 0.84)
    lh = int(logo.height * lw / logo.width)
    if lh > H * 0.62:
        lh = int(H * 0.62)
        lw = int(logo.width * lh / logo.height)
    logo = logo.resize((lw, lh), Image.LANCZOS)
    img.paste(logo, ((W - lw) // 2, (H - lh) // 2), logo)
    return np.array(img)


def warp_onto(base, quad, src):
    h, w = src.shape[:2]
    M = cv2.getPerspectiveTransform(np.float32([[0, 0], [w, 0], [w, h], [0, h]]), np.float32(quad))
    H, W = base.shape[:2]
    warped = cv2.warpPerspective(src, M, (W, H), flags=cv2.INTER_AREA)
    mask = cv2.warpPerspective(np.full((h, w), 255, np.uint8), M, (W, H), flags=cv2.INTER_LINEAR)
    mask = cv2.GaussianBlur(mask, (3, 3), 0).astype(np.float32)[..., None] / 255
    return (base * (1 - mask) + warped * mask).astype(np.uint8)


def main(src_dir):
    OUT.mkdir(parents=True, exist_ok=True)
    for name, (fname, quad, extra) in CARS.items():
        img = np.array(Image.open(Path(src_dir) / fname).convert("RGB"))
        if quad:
            q = np.float32(quad)
            # brillo: el blanco de la placa nueva toma el tono de las zonas claras de la original
            poly = np.zeros(img.shape[:2], np.uint8)
            cv2.fillConvexPoly(poly, q.astype(np.int32), 255)
            px = img[poly > 0]
            lum = px.mean(axis=1)
            white = tuple(int(v) for v in np.median(px[lum > np.percentile(lum, 85)], axis=0))
            # tamaño de la placa según la forma real (ancho y alto medios del cuadrilátero)
            pw = int((np.linalg.norm(q[1] - q[0]) + np.linalg.norm(q[2] - q[3])) / 2)
            ph = int((np.linalg.norm(q[3] - q[0]) + np.linalg.norm(q[2] - q[1])) / 2)
            plate = plate_image(pw, ph, (255, 255, 255)).astype(np.float32) * (np.array(white, np.float32) / 255)
            plate = np.clip(plate, 0, 255).astype(np.uint8)
            for eq, col in extra:
                eqa = np.int32(eq)
                c = np.median(img[max(0, eqa[:, 1].min() - 2):eqa[:, 1].max() + 2, eqa[:, 0].min() - 30:eqa[:, 0].min() - 4].reshape(-1, 3), axis=0)
                cv2.fillConvexPoly(img, eqa, tuple(int(v) for v in c))
            img = warp_onto(img, quad, plate)
        out = Image.fromarray(img)
        out = out.resize((1800, round(out.height * 1800 / out.width)), Image.LANCZOS)
        out.save(OUT / f"{name}.jpg", "JPEG", quality=84, optimize=True, progressive=True)
        print("ok", name, out.size)


if __name__ == "__main__":
    main(sys.argv[1])
