const upload = document.getElementById('upload');
const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');
let img = new Image();
let currentFilter = 'none';

// Load uploaded image
upload.addEventListener('change', (e) => {
  const file = e.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = function(event) {
    img.src = event.target.result;
  };
  reader.readAsDataURL(file);
});

// Draw image when loaded
img.onload = () => {
  canvas.width = img.width > 600 ? 600 : img.width;
  canvas.height = img.height * (canvas.width / img.width);
  ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
  applyFilter(currentFilter);
};

// Apply filters
function applyFilter(filter) {
  currentFilter = filter;
  ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
  let imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
  let data = imageData.data;

  for (let i = 0; i < data.length; i += 4) {
    let r = data[i], g = data[i+1], b = data[i+2];

    switch(filter) {
      case 'grayscale':
        let gray = 0.3*r + 0.59*g + 0.11*b;
        data[i] = data[i+1] = data[i+2] = gray;
        break;
      case 'sepia':
        data[i] = r*0.393 + g*0.769 + b*0.189;
        data[i+1] = r*0.349 + g*0.686 + b*0.168;
        data[i+2] = r*0.272 + g*0.534 + b*0.131;
        break;
      case 'vintage':
        data[i] = r*1.1;
        data[i+1] = g*0.95;
        data[i+2] = b*0.8;
        break;
      default:
        break;
    }
  }

  ctx.putImageData(imageData, 0, 0);
}

// Download photo
document.getElementById('download').addEventListener('click', () => {
  const link = document.createElement('a');
  link.download = 'vintage-photo.png';
  link.href = canvas.toDataURL();
  link.click();
});
