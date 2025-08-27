const wrapper = document.querySelector(".wrapper"),
      qrInput = wrapper.querySelector(".form input[type='text']"),
      fileInput = wrapper.querySelector("#fileInput"),
      generateBtn = wrapper.querySelector("#generateBtn"),
      downloadBtn = wrapper.querySelector("#downloadBtn"),
      qrImg = wrapper.querySelector(".qr-code img");

let preValue;

function generateQR(data) {
  generateBtn.innerText = "Generating QR Code...";
  qrImg.src = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(data)}`;
  qrImg.addEventListener("load", () => {
    wrapper.classList.add("active");
    generateBtn.innerText = "Generate QR Code";
    downloadBtn.style.display = "block"; // show download button
  });
}

generateBtn.addEventListener("click", () => {
  let qrValue = qrInput.value.trim();

  if (fileInput.files.length > 0) {
    const file = fileInput.files[0];

    // ✅ File size check (100 KB limit)
    if (file.size > 100 * 1024) {
      alert("File size must be less than 100 KB!");
      return;
    }

    // ✅ Create a temporary blob URL for the file
    const fileURL = URL.createObjectURL(file);

    if (preValue === fileURL) return;
    preValue = fileURL;
    generateQR(fileURL);

  } else if (qrValue && preValue !== qrValue) {
    // ✅ Handle text/URL case
    preValue = qrValue;
    generateQR(qrValue);
  }
});

// Reset state when input cleared
qrInput.addEventListener("keyup", () => {
  if (!qrInput.value.trim() && fileInput.files.length === 0) {
    wrapper.classList.remove("active");
    preValue = "";
    downloadBtn.style.display = "none";
  }
});

// ✅ Download QR Code
downloadBtn.addEventListener("click", () => {
  const link = document.createElement("a");
  link.href = qrImg.src;
  link.download = "qrcode.png";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
});
