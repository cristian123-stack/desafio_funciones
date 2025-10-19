let colorActual = '';

document.addEventListener('keydown', function(event) {
  const keyDiv = document.getElementById('key');

  if (event.key === 'a') {
    colorActual = 'pink';
    keyDiv.style.backgroundColor = colorActual;
  } else if (event.key === 's') {
    colorActual = 'orange';
    keyDiv.style.backgroundColor = colorActual;
  } else if (event.key === 'd') {
    colorActual = 'skyblue';
    keyDiv.style.backgroundColor = colorActual;
  } else if (event.key === 'q') {
    crearDivColor('purple');
  } else if (event.key === 'w') {
    crearDivColor('gray');
  } else if (event.key === 'e') {
    crearDivColor('brown');
  }
});

function crearDivColor(color) {
  const nuevoDiv = document.createElement('div');
  nuevoDiv.style.width = '200px';
  nuevoDiv.style.height = '200px';
  nuevoDiv.style.backgroundColor = color;
  nuevoDiv.style.border = '1px solid black';
  nuevoDiv.style.marginTop = '10px';
  document.body.appendChild(nuevoDiv);
}
