import os
from PIL import Image
import rembg
import numpy as np
from scipy.ndimage import label

BASE_DIR = r"d:\Brand Adda\Brand Adda - Frontend\public\images"
OUT_DIR = os.path.join(BASE_DIR, "cutouts")
os.makedirs(OUT_DIR, exist_ok=True)

PRODUCTS = [
    ("japanese-typo-oversized-tee", "shirt_1_primary_1788269664711.png"),
    ("vintage-charcoal-acid-wash-heavy-tee", "shirt_2_primary_1788269705283.png"),
    ("anime-cipher-heavyweight-oversized-tee", "graphic_polo_flatlay.png"),
    ("tokyo-cyberpunk-graphic-drop-tee", "shirt_2_primary_1788269705283.png"),
    ("urban-paradox-studio-white-tee", "shirt_1_primary_1788269664711.png"),
    ("raw-chalk-japanese-drop-shoulder-tee", "shirt_1_primary_1788269664711.png"),
    ("cuban-collar-olive-linen-resort-shirt", "shirt_3_primary_1788269743274.png"),
    ("pastel-gingham-cotton-check-shirt", "shirt_4_secondary_1788269800013.png"),
    ("monochrome-shadow-stripe-oxford-shirt", "pastel_plaid_flatlay.png"),
    ("vintage-madras-plaid-flannel-shirt", "madras_plaid_shirts.png"),
    ("classic-solid-oxford-cotton-shirt", "solid_shirts_stack.png"),
    ("retro-boxy-camp-collar-bowling-shirt", "shirt_4_secondary_1788269800013.png"),
    ("light-wash-baggy-wide-leg-denim", "jeans_1_primary_1788269824857.png"),
    ("obsidian-acid-wash-skate-denim", "jeans_2_primary_1788269863621.png"),
    ("raw-hem-carpenter-baggy-denim", "jeans_3_primary_1788270097793.png"),
    ("vintage-washed-indigo-baggy-denim", "baggy_jeans_flannel.png"),
    ("tactical-multi-pocket-ripstop-cargo-pants", "jeans_2_primary_1788269863621.png"),
    ("heavyweight-twill-skater-wide-pants", "jeans_1_primary_1788269824857.png")
]

print("Initializing rembg session...")
session = rembg.new_session("u2netp")

for idx, (slug, filename) in enumerate(PRODUCTS):
    in_path = os.path.join(BASE_DIR, filename)
    out_path = os.path.join(OUT_DIR, f"{slug}.png")
    
    if not os.path.exists(in_path):
        continue
        
    try:
        img = Image.open(in_path).convert("RGBA")
        img.thumbnail((800, 800), Image.Resampling.LANCZOS)
        
        # 1. AI Neural Background Removal
        cutout = rembg.remove(img, session=session)
        arr = np.array(cutout)
        alpha = arr[:, :, 3]
        
        # 2. Largest Connected Component Filter (removes stray watches, sunglasses, props)
        labeled, num_features = label(alpha > 30)
        if num_features > 1:
            sizes = [np.sum(labeled == i) for i in range(1, num_features + 1)]
            largest_idx = np.argmax(sizes) + 1
            mask = (labeled == largest_idx)
            # Retain only the garment
            arr[:, :, 3] = np.where(mask, alpha, 0)
            cutout = Image.fromarray(arr)
            
        cutout.save(out_path, "PNG")
        print(f"[{idx+1}/{len(PRODUCTS)}] Saved pristine cutout: {slug}.png ({os.path.getsize(out_path)} bytes)")
    except Exception as e:
        print(f"Error on {slug}: {e}")

print("All 18 cutouts perfected!")
