# PowerShell script to download images for Bản Yên Hoà website
# Run this script after filling in the actual image URLs

# Create directories
Write-Host "Creating image directories..." -ForegroundColor Green
New-Item -ItemType Directory -Force -Path "public\images\landscapes" | Out-Null
New-Item -ItemType Directory -Force -Path "public\images\culture" | Out-Null
New-Item -ItemType Directory -Force -Path "public\images\food" | Out-Null
New-Item -ItemType Directory -Force -Path "public\images\activities" | Out-Null
New-Item -ItemType Directory -Force -Path "public\images\details" | Out-Null
New-Item -ItemType Directory -Force -Path "public\videos" | Out-Null

Write-Host "Directories created successfully!" -ForegroundColor Green

# Function to download image
function Download-Image {
    param (
        [string]$Url,
        [string]$OutputPath
    )
    
    try {
        Write-Host "Downloading: $OutputPath" -ForegroundColor Cyan
        Invoke-WebRequest -Uri $Url -OutFile $OutputPath -UseBasicParsing
        Write-Host "✓ Downloaded: $OutputPath" -ForegroundColor Green
    }
    catch {
        Write-Host "✗ Failed to download: $OutputPath" -ForegroundColor Red
        Write-Host "  Error: $_" -ForegroundColor Red
    }
}

Write-Host "`n=== Downloading Landscape Images ===" -ForegroundColor Yellow

# LANDSCAPES (8 images)
# TODO: Replace these URLs with actual image URLs from your research
Download-Image "https://images.unsplash.com/photo-1583417319070-4a69db38a482?w=2400&q=80" "public\images\landscapes\rice-terraces-01.jpg"
Download-Image "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=2400&q=80" "public\images\landscapes\mountain-view-01.jpg"
Download-Image "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=2400&q=80" "public\images\landscapes\forest-01.jpg"
Download-Image "https://images.unsplash.com/photo-1439066615861-d1af74d74000?w=2400&q=80" "public\images\landscapes\stream-01.jpg"
Download-Image "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=2400&q=80" "public\images\landscapes\sunrise-01.jpg"
Download-Image "https://images.unsplash.com/photo-1478131143081-80f7f84ca84d?w=2400&q=80" "public\images\landscapes\misty-mountains-01.jpg"
Download-Image "https://images.unsplash.com/photo-1583417319070-4a69db38a482?w=2400&q=80" "public\images\landscapes\panorama-01.jpg"
Download-Image "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=2400&q=80" "public\images\landscapes\sunset-01.jpg"

Write-Host "`n=== Downloading Culture Images ===" -ForegroundColor Yellow

# CULTURE (8 images)
Download-Image "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=2400&q=80" "public\images\culture\stilt-house-01.jpg"
Download-Image "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=2400&q=80" "public\images\culture\traditional-dress-01.jpg"
Download-Image "https://images.unsplash.com/photo-1452860606245-08befc0ff44b?w=2400&q=80" "public\images\culture\weaving-01.jpg"
Download-Image "https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=2400&q=80" "public\images\culture\festival-01.jpg"
Download-Image "https://images.unsplash.com/photo-1528127269322-539801943592?w=2400&q=80" "public\images\culture\daily-life-01.jpg"
Download-Image "https://images.unsplash.com/photo-1452860606245-08befc0ff44b?w=2400&q=80" "public\images\culture\handicraft-01.jpg"
Download-Image "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=2400&q=80" "public\images\culture\village-center-01.jpg"
Download-Image "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=2400&q=80" "public\images\culture\traditional-house-01.jpg"

Write-Host "`n=== Downloading Food Images ===" -ForegroundColor Yellow

# FOOD (5 images)
Download-Image "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=2400&q=80" "public\images\food\bamboo-rice-01.jpg"
Download-Image "https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?w=2400&q=80" "public\images\food\buffalo-meat-01.jpg"
Download-Image "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=2400&q=80" "public\images\food\can-wine-01.jpg"
Download-Image "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=2400&q=80" "public\images\food\forest-vegetables-01.jpg"
Download-Image "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=2400&q=80" "public\images\food\traditional-meal-01.jpg"

Write-Host "`n=== Downloading Activity Images ===" -ForegroundColor Yellow

# ACTIVITIES (5 images)
Download-Image "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=2400&q=80" "public\images\activities\trekking-01.jpg"
Download-Image "https://images.unsplash.com/photo-1583417319070-4a69db38a482?w=2400&q=80" "public\images\activities\farming-01.jpg"
Download-Image "https://images.unsplash.com/photo-1528127269322-539801943592?w=2400&q=80" "public\images\activities\market-01.jpg"
Download-Image "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=2400&q=80" "public\images\activities\homestay-01.jpg"
Download-Image "https://images.unsplash.com/photo-1452860606245-08befc0ff44b?w=2400&q=80" "public\images\activities\weaving-02.jpg"

Write-Host "`n=== Downloading Detail Images ===" -ForegroundColor Yellow

# DETAILS (4 images)
Download-Image "https://images.unsplash.com/photo-1452860606245-08befc0ff44b?w=2400&q=80" "public\images\details\textile-pattern-01.jpg"
Download-Image "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=2400&q=80" "public\images\details\bamboo-01.jpg"
Download-Image "https://images.unsplash.com/photo-1583417319070-4a69db38a482?w=2400&q=80" "public\images\details\rice-plant-01.jpg"
Download-Image "https://images.unsplash.com/photo-1452860606245-08befc0ff44b?w=2400&q=80" "public\images\details\traditional-tools-01.jpg"

Write-Host "`n=== Download Complete! ===" -ForegroundColor Green
Write-Host "Total images downloaded: 30" -ForegroundColor Green
Write-Host "`nNext steps:" -ForegroundColor Yellow
Write-Host "1. Review downloaded images" -ForegroundColor White
Write-Host "2. Run image optimization: npm run optimize-images" -ForegroundColor White
Write-Host "3. Update components with new image paths" -ForegroundColor White
Write-Host "4. Test the website" -ForegroundColor White
