const upload = document.getElementById("upload");
const uploadedImage = document.getElementById("uploadedImage");
const halo = document.getElementById("halo");
const buttons = document.querySelectorAll(".controls button");

let isDragging = false;
let isResizing = false;
let isRotating = false;
let startX, startY, startWidth, startHeight, startAngle = 0;

// Upload image
upload.addEventListener("change", (e) => {
  const file = e.target.files[0];
  if (file && file.size <= 10 * 1024 * 1024) {
    const reader = new FileReader();
    reader.onload = function (event) {
      uploadedImage.src = event.target.result;
    };
    reader.readAsDataURL(file);
  } else {
    alert("File too big! Must be under 10MB.");
  }
});

// Change halo color
buttons.forEach(button => {
  button.addEventListener("click", () => {
    halo.style.borderColor = button.dataset.color;
  });
});

// Drag halo
halo.addEventListener("mousedown", (e) => {
  if (e.shiftKey) {
    isRotating = true;
  } else if (e.altKey) {
    isResizing = true;
    startWidth = halo.offsetWidth;
    startHeight = halo.offsetHeight;
    startX = e.clientX;
    startY = e.clientY;
  } else {
    isDragging = true;
    startX = e.clientX - halo.offsetLeft;
    startY = e.clientY - halo.offsetTop;
  }
  e.preventDefault();
});

document.addEventListener("mousemove", (e) => {
  if (isDragging) {
    halo.style.left = e.clientX - startX + "px";
    halo.style.top = e.clientY - startY + "px";
  }

  if (isResizing) {
    let newWidth = startWidth + (e.clientX - startX);
    let newHeight = startHeight + (e.clientY - startY);
    halo.style.width = newWidth + "px";
    halo.style.height = newHeight + "px";
  }

  if (isRotating) {
    let rect = halo.getBoundingClientRect();
    let centerX = rect.left + rect.width / 2;
    let centerY = rect.top + rect.height / 2;
    let angle = Math.atan2(e.clientY - centerY, e.clientX - centerX);
    halo.style.transform = `translate(-50%, -50%) rotate(${angle}rad)`;
  }
});

document.addEventListener("mouseup", () => {
  isDragging = false;
  isResizing = false;
  isRotating = false;
});

