#!/bin/bash
# Generate manifest.txt for hero carousel images
# This script lists all image files in the hero-photos directory

cd "$(dirname "$0")"

# Remove old manifest if it exists
rm -f manifest.txt

# Find all image files and add them to manifest.txt
find . -maxdepth 1 -type f \( -iname "*.jpg" -o -iname "*.jpeg" -o -iname "*.png" -o -iname "*.webp" -o -iname "*.gif" \) -exec basename {} \; | sort > manifest.txt

echo "Manifest generated with $(wc -l < manifest.txt) images"
cat manifest.txt
