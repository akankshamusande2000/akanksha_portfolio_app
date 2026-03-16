from PIL import Image, ImageDraw
import os

# Create a professional placeholder image
width, height = 400, 500
bg_color = (20, 27, 45)  # Dark blue background similar to portfolio
accent_color = (59, 130, 246)  # Blue

# Create image
img = Image.new('RGB', (width, height), bg_color)
draw = ImageDraw.Draw(img)

# Add gradient-like effect with pattern
for i in range(0, width, 20):
    for j in range(0, height, 20):
        if (i + j) % 2 == 0:
            draw.rectangle([i, j, i+20, j+20], fill=(30, 45, 75))

# Add centered content
center_x, center_y = width // 2, height // 2

# Draw accent circle
draw.ellipse([center_x-60, center_y-60, center_x+60, center_y+60], 
             fill=accent_color, outline=(79, 150, 246), width=3)

# Save the image
img.save('profile.jpg', 'JPEG', quality=95)
print("✓ Professional placeholder profile image created!")
print("  File: profile.jpg")
print("  Location: e:\\backup\\akanksha-portfolio-app\\public\\")
print()
print("This is a temporary placeholder image.")
print("Your actual profile photo will replace this when added!")
