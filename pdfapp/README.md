# PDF Viewer Tool

A simple, modern web application for uploading and viewing PDF files in your browser.

## Features

- 📄 Upload PDF files via drag-and-drop or file browser
- 🔍 Zoom in/out (50% to 300%)
- ⬅️➡️ Navigate between pages
- ⌨️ Keyboard navigation (Arrow keys)
- 📱 Responsive design for mobile and desktop
- 🎨 Beautiful, modern UI

## How to Run

### Option 1: Using Python (Recommended)

1. Open a terminal in the `pdfapp` directory
2. Run:
   ```bash
   python server.py
   ```
3. The server will start at `http://localhost:8000`
4. Your browser should open automatically, or navigate to `http://localhost:8000/index.html`

**To use a different port:**
```bash
python server.py --port 8001
```

### Option 2: Using Python's Built-in Server

```bash
python -m http.server 8000
```
Then open `http://localhost:8000/index.html` in your browser.

### Option 3: Using Node.js

If you have Node.js installed:

```bash
npx http-server -p 8000
```
Then open `http://localhost:8000/index.html` in your browser.

### Option 4: VS Code Live Server Extension

1. Install the "Live Server" extension in VS Code
2. Right-click on `index.html`
3. Select "Open with Live Server"

## How to Use

1. Once the server is running, open the application in your browser
2. Click the upload area or drag and drop a PDF file
3. Use the controls to navigate and zoom:
   - **Previous/Next** buttons to change pages
   - **+/-** buttons to zoom in/out
   - **Arrow keys** for keyboard navigation
   - **New File** button to upload a different PDF

## Technical Details

- Uses PDF.js library (loaded via CDN) for PDF rendering
- Pure client-side JavaScript - no server required for functionality
- Works entirely in the browser - files are not uploaded to any server

## Browser Compatibility

Works in all modern browsers that support:
- HTML5 File API
- Canvas API
- ES6 JavaScript

## Notes

- PDFs are processed entirely in your browser - no data is sent to any server
- Large PDF files may take a moment to load
- The application works offline once the page is loaded (PDF.js is loaded from CDN)
