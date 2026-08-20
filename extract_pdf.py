#!/usr/bin/env python3
import fitz  # PyMuPDF
import os
from pathlib import Path

pdf_path = "Entregable Workshop Zurich.pdf"
output_dir = Path("extracted")
images_dir = output_dir / "images"
images_dir.mkdir(parents=True, exist_ok=True)

# Open PDF
doc = fitz.open(pdf_path)

# Extract text and structure
content = []
for page_num in range(len(doc)):
    page = doc[page_num]
    text = page.get_text()
    content.append({
        'page': page_num + 1,
        'text': text
    })
    print(f"Page {page_num + 1}:\n{text}\n{'='*80}\n")

# Extract images
image_count = 0
for page_num in range(len(doc)):
    page = doc[page_num]
    image_list = page.get_images(full=True)

    for img_index, img in enumerate(image_list):
        xref = img[0]
        base_image = doc.extract_image(xref)
        image_bytes = base_image["image"]
        image_ext = base_image["ext"]

        image_filename = f"page{page_num + 1}_img{img_index + 1}.{image_ext}"
        image_path = images_dir / image_filename

        with open(image_path, "wb") as img_file:
            img_file.write(image_bytes)

        image_count += 1
        print(f"Extracted: {image_filename}")

print(f"\nTotal images extracted: {image_count}")
doc.close()
