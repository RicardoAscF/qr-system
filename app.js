const toast = document.getElementById('toast');
const items = document.querySelectorAll('.section-item');

function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  setTimeout(() => {
    toast.classList.remove('show');
  }, 1800);
}

items.forEach(item => {
  item.addEventListener('click', event => {
    event.preventDefault();
    const name = item.dataset.name;
    showToast(`Aquí puedes abrir el plano de: ${name}`);
  });
});

// GENERAR QR
function generarQR(){
  const input = document.getElementById("qrInput").value;
  const container = document.getElementById("qrResult");

  container.innerHTML = "";

  if(!input){
    alert("Ingresa un link");
    return;
  }

  new QRCode(container, {
    text: input,
    width: 200,
    height: 200
  });
}