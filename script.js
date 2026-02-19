const dropArea = document.getElementById("dropArea");
const fileInput = document.getElementById("fileInput");
const browseBtn = document.getElementById("browseBtn");
const fileInfo = document.getElementById("fileInfo");
const preview = document.getElementById("preview");

// Browse button click
browseBtn.addEventListener("click", () => {
    fileInput.click();
});

// When file selected manually
fileInput.addEventListener("change", (e) => {
    handleFile(e.target.files[0]);
});

// Drag events
dropArea.addEventListener("dragover", (e) => {
    e.preventDefault();
    dropArea.classList.add("hover");
});

dropArea.addEventListener("dragleave", () => {
    dropArea.classList.remove("hover");
});

dropArea.addEventListener("drop", (e) => {
    e.preventDefault();
    dropArea.classList.remove("hover");
    const file = e.dataTransfer.files[0];
    handleFile(file);
});

function handleFile(file) {
    if (!file) return;

    fileInfo.innerHTML = `
        <strong>File Name:</strong> ${file.name} <br>
        <strong>File Size:</strong> ${(file.size / 1024).toFixed(2)} KB
    `;

    // Image preview
    if (file.type.startsWith("image/")) {
        const reader = new FileReader();
        reader.onload = () => {
            preview.src = reader.result;
            preview.style.display = "block";
        };
        reader.readAsDataURL(file);
    } else {
        preview.style.display = "none";
    }
}
