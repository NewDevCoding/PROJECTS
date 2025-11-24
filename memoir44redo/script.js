// Set up PDF.js worker
pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';

// DOM elements
const uploadArea = document.getElementById('uploadArea');
const fileInput = document.getElementById('fileInput');
const uploadSection = document.getElementById('uploadSection');
const viewerSection = document.getElementById('viewerSection');
const pdfCanvas = document.getElementById('pdfCanvas');
const fileName = document.getElementById('fileName');
const pageNum = document.getElementById('pageNum');
const pageCount = document.getElementById('pageCount');
const zoomLevel = document.getElementById('zoomLevel');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const zoomInBtn = document.getElementById('zoomInBtn');
const zoomOutBtn = document.getElementById('zoomOutBtn');
const newFileBtn = document.getElementById('newFileBtn');

// State
let pdfDoc = null;
let currentPage = 1;
let currentZoom = 1.0;
const ctx = pdfCanvas.getContext('2d');

// Event listeners
uploadArea.addEventListener('click', () => fileInput.click());
fileInput.addEventListener('change', handleFileSelect);

// Drag and drop
uploadArea.addEventListener('dragover', (e) => {
    e.preventDefault();
    uploadArea.classList.add('dragover');
});

uploadArea.addEventListener('dragleave', () => {
    uploadArea.classList.remove('dragover');
});

uploadArea.addEventListener('drop', (e) => {
    e.preventDefault();
    uploadArea.classList.remove('dragover');
    const files = e.dataTransfer.files;
    if (files.length > 0 && files[0].type === 'application/pdf') {
        handleFile(files[0]);
    } else {
        alert('Please drop a valid PDF file.');
    }
});

// Navigation buttons
prevBtn.addEventListener('click', () => {
    if (currentPage > 1) {
        currentPage--;
        renderPage();
    }
});

nextBtn.addEventListener('click', () => {
    if (currentPage < pdfDoc.numPages) {
        currentPage++;
        renderPage();
    }
});

// Zoom buttons
zoomInBtn.addEventListener('click', () => {
    currentZoom = Math.min(currentZoom + 0.25, 3.0);
    renderPage();
});

zoomOutBtn.addEventListener('click', () => {
    currentZoom = Math.max(currentZoom - 0.25, 0.5);
    renderPage();
});

// New file button
newFileBtn.addEventListener('click', () => {
    resetViewer();
});

// Keyboard navigation
document.addEventListener('keydown', (e) => {
    if (pdfDoc) {
        if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
            if (currentPage > 1) {
                currentPage--;
                renderPage();
            }
        } else if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
            if (currentPage < pdfDoc.numPages) {
                currentPage++;
                renderPage();
            }
        }
    }
});

// File handling
function handleFileSelect(e) {
    const file = e.target.files[0];
    if (file && file.type === 'application/pdf') {
        handleFile(file);
    } else {
        alert('Please select a valid PDF file.');
    }
}

function handleFile(file) {
    fileName.textContent = file.name;
    
    const fileReader = new FileReader();
    fileReader.onload = function(e) {
        const typedArray = new Uint8Array(e.target.result);
        loadPDF(typedArray);
    };
    fileReader.readAsArrayBuffer(file);
}

function loadPDF(data) {
    pdfjsLib.getDocument({ data: data }).promise.then(pdf => {
        pdfDoc = pdf;
        currentPage = 1;
        currentZoom = 1.0;
        pageCount.textContent = pdf.numPages;
        uploadSection.style.display = 'none';
        viewerSection.style.display = 'flex';
        renderPage();
    }).catch(error => {
        console.error('Error loading PDF:', error);
        alert('Error loading PDF. Please make sure it is a valid PDF file.');
    });
}

function renderPage() {
    if (!pdfDoc) return;

    pdfDoc.getPage(currentPage).then(page => {
        const viewport = page.getViewport({ scale: currentZoom });
        pdfCanvas.height = viewport.height;
        pdfCanvas.width = viewport.width;

        const renderContext = {
            canvasContext: ctx,
            viewport: viewport
        };

        page.render(renderContext).promise.then(() => {
            pageNum.textContent = currentPage;
            zoomLevel.textContent = Math.round(currentZoom * 100);
            updateButtons();
        });
    });
}

function updateButtons() {
    prevBtn.disabled = currentPage <= 1;
    nextBtn.disabled = currentPage >= pdfDoc.numPages;
    zoomOutBtn.disabled = currentZoom <= 0.5;
    zoomInBtn.disabled = currentZoom >= 3.0;
}

function resetViewer() {
    pdfDoc = null;
    currentPage = 1;
    currentZoom = 1.0;
    fileInput.value = '';
    uploadSection.style.display = 'block';
    viewerSection.style.display = 'none';
}

