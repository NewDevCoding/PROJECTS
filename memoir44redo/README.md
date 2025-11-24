# Memoir44 Squad - Next.js Edition

A modern Next.js website for Memoir '44 fans, displaying all rules, terrain, troops, actions, and scenarios.

## Features

- 📄 **Scenarios**: Browse and filter all Memoir '44 scenarios with PDF viewing
- 🏔️ **Terrain**: Searchable database of all terrain types and their rules
- ⚔️ **Troops**: Complete reference for all unit types
- 🎯 **Actions**: Special actions and rules reference
- 🔍 **Search & Filter**: Easy search and filtering across all content
- 📱 **Responsive**: Works beautifully on desktop, tablet, and mobile
- ⚡ **Fast**: Built with Next.js for optimal performance

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Copy Assets from Original Site

You need to copy the following directories from the original `memoir44` folder to `memoir44redo/public/`:

**Required directories to copy:**
- `memoir44/public/Eastern_Front_Data/` → `memoir44redo/public/Eastern_Front_Data/`
- `memoir44/public/MedTheaterData/` → `memoir44redo/public/MedTheaterData/`
- `memoir44/public/PacificTheaterData/` → `memoir44redo/public/PacificTheaterData/`
- `memoir44/public/TerrainPackData/` → `memoir44redo/public/TerrainPackData/`
- `memoir44/src/pages/base_game_data/` → `memoir44redo/public/base_game_data/`
- `memoir44/src/pages/terrain_images/` → `memoir44redo/public/terrain_images/`
- `memoir44/src/pages/troop_images/` → `memoir44redo/public/troop_images/`
- `memoir44/src/pages/action-images/` → `memoir44redo/public/action-images/`
- `memoir44/src/pages/action_images2/` → `memoir44redo/public/action_images2/`

**Quick copy command (Windows PowerShell):**
```powershell
# From the PROJECTS directory
Copy-Item -Path "memoir44\public\Eastern_Front_Data" -Destination "memoir44redo\public\" -Recurse
Copy-Item -Path "memoir44\public\MedTheaterData" -Destination "memoir44redo\public\" -Recurse
Copy-Item -Path "memoir44\public\PacificTheaterData" -Destination "memoir44redo\public\" -Recurse
Copy-Item -Path "memoir44\public\TerrainPackData" -Destination "memoir44redo\public\" -Recurse
Copy-Item -Path "memoir44\src\pages\base_game_data" -Destination "memoir44redo\public\" -Recurse
Copy-Item -Path "memoir44\src\pages\terrain_images" -Destination "memoir44redo\public\" -Recurse
Copy-Item -Path "memoir44\src\pages\troop_images" -Destination "memoir44redo\public\" -Recurse
Copy-Item -Path "memoir44\src\pages\action-images" -Destination "memoir44redo\public\" -Recurse
Copy-Item -Path "memoir44\src\pages\action_images2" -Destination "memoir44redo\public\" -Recurse
```

**Or manually:**
1. Navigate to `memoir44/public/` and `memoir44/src/pages/`
2. Copy the directories listed above
3. Paste them into `memoir44redo/public/`

### 3. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 4. Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
memoir44redo/
├── app/                    # Next.js app directory
│   ├── page.tsx           # Home page
│   ├── scenarios/         # Scenarios pages
│   ├── terrain/           # Terrain pages
│   ├── troops/            # Troops pages
│   └── actions/           # Actions pages
├── components/            # React components
│   ├── Navbar.tsx        # Navigation bar
│   ├── Card.tsx          # Card component for images
│   └── PDFViewer.tsx     # PDF viewing component
├── data/                  # Data files
│   ├── scenarios.ts      # Scenario data
│   ├── terrain.ts        # Terrain data
│   ├── troops.ts         # Troops data
│   └── actions.ts        # Actions data
└── public/               # Static assets (PDFs, images)
```

## Technologies Used

- **Next.js 15** - React framework with App Router
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **react-pdf** - PDF viewing
- **PDF.js** - PDF rendering engine

## Improvements Over Original

- ✅ Modern Next.js architecture with App Router
- ✅ TypeScript for better type safety
- ✅ Improved responsive design
- ✅ Better performance with Next.js optimizations
- ✅ Cleaner code structure
- ✅ Enhanced search and filtering
- ✅ Better PDF viewing experience

## Notes

- PDFs are served from the `public` directory
- All images should be in PNG format for best compatibility
- The site works entirely client-side for PDF viewing
- Large PDFs may take a moment to load

## License

Copyright © 2024 | Designed by Molotovboi
