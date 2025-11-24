# PowerShell script to copy assets from original memoir44 site to Next.js version
# Run this from the PROJECTS directory

Write-Host "Copying assets from memoir44 to memoir44redo..." -ForegroundColor Green

$sourceBase = "memoir44"
$destBase = "memoir44redo\public"

# Check if source directory exists
if (-not (Test-Path $sourceBase)) {
    Write-Host "Error: $sourceBase directory not found!" -ForegroundColor Red
    exit 1
}

# Check if destination directory exists
if (-not (Test-Path $destBase)) {
    Write-Host "Creating destination directory: $destBase" -ForegroundColor Yellow
    New-Item -ItemType Directory -Path $destBase -Force | Out-Null
}

# Directories to copy from public
$publicDirs = @(
    "Eastern_Front_Data",
    "MedTheaterData",
    "PacificTheaterData",
    "TerrainPackData"
)

# Directories to copy from src/pages
$pagesDirs = @(
    "base_game_data",
    "terrain_images",
    "troop_images",
    "action-images",
    "action_images2"
)

# Copy from public directory
foreach ($dir in $publicDirs) {
    $source = Join-Path $sourceBase "public\$dir"
    $dest = Join-Path $destBase $dir
    
    if (Test-Path $source) {
        Write-Host "Copying $dir..." -ForegroundColor Cyan
        Copy-Item -Path $source -Destination $dest -Recurse -Force
        Write-Host "  ✓ Copied $dir" -ForegroundColor Green
    } else {
        Write-Host "  ⚠ Warning: $source not found" -ForegroundColor Yellow
    }
}

# Copy from src/pages directory
foreach ($dir in $pagesDirs) {
    $source = Join-Path $sourceBase "src\pages\$dir"
    $dest = Join-Path $destBase $dir
    
    if (Test-Path $source) {
        Write-Host "Copying $dir..." -ForegroundColor Cyan
        Copy-Item -Path $source -Destination $dest -Recurse -Force
        Write-Host "  ✓ Copied $dir" -ForegroundColor Green
    } else {
        Write-Host "  ⚠ Warning: $source not found" -ForegroundColor Yellow
    }
}

Write-Host "`nAsset copying complete!" -ForegroundColor Green
Write-Host "You can now run 'npm run dev' to start the development server." -ForegroundColor Cyan


