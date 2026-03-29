import sys
import os
from PIL import Image, ImageOps

logo_path = r"C:\Users\tushar\.gemini\antigravity\brain\17817c72-7e88-4006-a304-923f41928b96\media__1774704287548.png"
man_path = r"C:\Users\tushar\.gemini\antigravity\brain\17817c72-7e88-4006-a304-923f41928b96\media__1774704287697.jpg"
out_dir = r"e:\portfolio\Template_file\uniqeme\assets\images\\"

# 1. Process Logo
logo_img = Image.open(logo_path).convert("RGBA")
data = logo_img.getdata()
new_data = []
for item in data:
    # change black (and shades of black) to transparent
    if item[0] < 45 and item[1] < 45 and item[2] < 45:
        new_data.append((0, 0, 0, 0))
    else:
        new_data.append(item)
logo_img.putdata(new_data)
logo_img.save(out_dir + "logo.png", "PNG")

# 2. Update other images
man_images = [
    "about-faq.png", "blog-1.png", "blog-2.png", "blog-3.png", "blog-4.png", "blog-5.png", "blog-6.png",
    "blog-author.png", "blog-details-2.png", "blog-details-3.png", "blog-details.png",
    "contact.png", "experience.png", "hero.png", "mark-enzo-about.png", "mark-enzo.png",
    "portfolio-details-1.png", "portfolio-details-2.png", "portfolio-details-3.png", "portfolio-details-4.png",
    "portfolio-details-5.png", "portfolio-details-6.png", "portfolio-details-7.png",
    "project-1.png", "project-2.png", "project-3.png", "project-4.png", "project-5.png", "project-6.png",
    "service-details-1.png", "service-details-2.png", "service-details-3.png", "service-img.png",
    "user-1.png", "user-2.png", "user-3.png", "user-4.png", "watch-video.png"
]

man_img = Image.open(man_path)

for img_name in man_images:
    orig_path = out_dir + img_name
    if os.path.exists(orig_path):
        try:
            orig = Image.open(orig_path)
            size = orig.size
            orig.close()
            # use ImageOps.fit to maintain aspect ratio and crop from center
            resized = ImageOps.fit(man_img, size, Image.LANCZOS)
            resized.save(out_dir + img_name)
            print(f"Replaced {img_name}")
        except Exception as e:
            print(f"Failed to process {img_name}: {e}")
