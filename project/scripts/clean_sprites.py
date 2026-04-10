import cv2
import numpy as np
import os

ROOT = r"d:\Projetos\Jogo\uzume-academy"
DST = os.path.join(ROOT, "assets", "characters")

def clean_character(name, is_lynn=False, is_frosty=False):
    path = os.path.join(DST, name)
    img = cv2.imread(path, cv2.IMREAD_UNCHANGED)
    if img is None or img.shape[2] != 4:
        print(f"Failed to load {name} or no alpha channel")
        return

    # Extract channels
    b, g, r, a = cv2.split(img)
    rgb = cv2.merge([b, g, r])

    # 1. Threshold Alpha to remove semi-transparent "manchas"
    # Frosty has acrylic circles which are semi-transparent.
    threshold_val = 220 if is_frosty else 150
    _, alpha_thresh = cv2.threshold(a, threshold_val, 255, cv2.THRESH_BINARY)

    # 2. Manual erase for Lynn's cardboard stand
    if is_lynn:
        # Erase the bottom-left corner where the stand is
        pts = np.array([[0, 500], [120, 500], [120, img.shape[0]], [0, img.shape[0]]], np.int32)
        cv2.fillPoly(alpha_thresh, [pts], 0)

    # 3. Find Largest Contour (the character itself), dropping floating islands
    contours, _ = cv2.findContours(alpha_thresh, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)
    if not contours:
        return
    largest_contour = max(contours, key=cv2.contourArea)

    # 4. Create base character mask
    base_mask = np.zeros_like(a)
    cv2.drawContours(base_mask, [largest_contour], -1, 255, thickness=cv2.FILLED)

    # 5. Create stroke mask (the white outline)
    stroke_thickness = 10
    stroke_mask = np.zeros_like(a)
    cv2.drawContours(stroke_mask, [largest_contour], -1, 255, thickness=stroke_thickness)
    cv2.drawContours(stroke_mask, [largest_contour], -1, 255, thickness=cv2.FILLED)
    
    # Smooth the stroke edge
    stroke_mask = cv2.GaussianBlur(stroke_mask, (5, 5), 0)

    # 6. Composite the final image
    final_img = np.zeros((img.shape[0], img.shape[1], 4), dtype=np.uint8)

    # Background stroke (White)
    final_img[:, :, 0] = 255
    final_img[:, :, 1] = 255
    final_img[:, :, 2] = 255
    final_img[:, :, 3] = stroke_mask

    # Overlay original character
    base_mask_smooth = cv2.GaussianBlur(base_mask, (3, 3), 0)
    alpha_ratio = base_mask_smooth.astype(np.float32) / 255.0
    
    for c in range(3):
        final_img[:, :, c] = (alpha_ratio * rgb[:, :, c] + (1 - alpha_ratio) * final_img[:, :, c]).astype(np.uint8)

    final_img[:, :, 3] = np.maximum(stroke_mask, base_mask_smooth)

    cv2.imwrite(path, final_img)
    print(f"Cleaned {name} successfully!")

clean_character("lynn.png", is_lynn=True)
clean_character("frosty.png", is_frosty=True)
