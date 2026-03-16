import os
import shutil
from pathlib import Path

# Paths
backup_dir = r"e:\backup"
portfolio_dir = r"e:\backup\akanksha-portfolio-app"
public_dir = os.path.join(portfolio_dir, "public")

# Common image extensions
image_extensions = ['.jpg', '.jpeg', '.png', '.webp', '.gif']

print("=" * 60)
print("  Profile Image Setup for Akanksha Portfolio")
print("=" * 60)
print()

# Check if profile image already exists
profile_images = [
    os.path.join(public_dir, f"profile{ext}") 
    for ext in image_extensions
]

existing_profile = None
for img_path in profile_images:
    if os.path.exists(img_path):
        existing_profile = img_path
        break

if existing_profile:
    print(f"✓ Profile image found: {os.path.basename(existing_profile)}")
    print("  Image is ready to display!")
else:
    print("✗ No profile image found in public folder")
    print()
    print("To add your profile image, follow these steps:")
    print()
    print("1. Prepare your image file (JPG, PNG, WebP format)")
    print(f"   Location: Save it to {backup_dir}")
    print()
    print("2. Save it with one of these names:")
    for ext in image_extensions:
        print(f"   - profile{ext} (e.g., profile.jpg)")
    print()
    print("3. Run this script again to automatically copy it")
    print()
    print("Or manually copy your image to:")
    print(f"   {public_dir}\\profile.jpg")
    print()

# Try to find any image in backup folder
print()
print("-" * 60)
print("Looking for image files in backup folder...")
print("-" * 60)

found_images = []
for file in os.listdir(backup_dir):
    if any(file.lower().endswith(ext) for ext in image_extensions):
        full_path = os.path.join(backup_dir, file)
        if os.path.isfile(full_path):
            found_images.append((file, full_path))

if found_images:
    print(f"Found {len(found_images)} image(s) in {backup_dir}:")
    print()
    for i, (filename, path) in enumerate(found_images, 1):
        size = os.path.getsize(path)
        size_mb = size / (1024 * 1024)
        print(f"  {i}. {filename} ({size_mb:.2f} MB)")
    print()
    
    if len(found_images) == 1:
        choice = "1"
    else:
        choice = input("Select image number to use as profile (or press Enter to skip): ").strip()
    
    if choice and choice.isdigit() and 0 < int(choice) <= len(found_images):
        selected_idx = int(choice) - 1
        source_file, source_path = found_images[selected_idx]
        
        # Determine extension
        _, ext = os.path.splitext(source_file)
        dest_filename = f"profile{ext}"
        dest_path = os.path.join(public_dir, dest_filename)
        
        try:
            shutil.copy2(source_path, dest_path)
            print()
            print(f"✓ Successfully copied {source_file}")
            print(f"  to {dest_path}")
            print()
            print(f"✓ Restart your development server to see the changes!")
            print(f"  Your profile image is now set up! 🎉")
        except Exception as e:
            print(f"✗ Error copying file: {e}")
else:
    print(f"No images found in {backup_dir}")
    print()
    print("Please save your profile image there first!")

print()
print("=" * 60)
print("Portfolio location:", portfolio_dir)
print("Public folder:", public_dir)
print("=" * 60)
