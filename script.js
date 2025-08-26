// script.js
const btn = document.getElementById('demo');
if(btn){
  btn.addEventListener('click', () => {
    alert('Funciona 🚀');
    console.log('Botón pulsado — primer evento DOM');
  });
}
