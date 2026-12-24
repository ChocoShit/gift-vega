// Estado de la aplicación
let currentSceneIndex = 0;
let regalosAbiertos = 0;

// Arrays de escenas
const scenes = ['portada', 'mensaje', 'regalos', 'cuadro', 'final'];

// Función para lanzar lluvia de confeti
function lanzarConfeti(duracionMs = 3000) {
  if (typeof confetti !== 'function') return;

  const fin = Date.now() + duracionMs;
  const colores = ['#ff6b6b', '#4ecdc4', '#ffd166', '#ffffff', '#ff9f1c'];

  (function frame() {
    confetti({
      particleCount: 4,
      angle: 60,
      spread: 55,
      origin: { x: 0, y: 0.7 },
      colors: colores
    });
    confetti({
      particleCount: 4,
      angle: 120,
      spread: 55,
      origin: { x: 1, y: 0.7 },
      colors: colores
    });

    if (Date.now() < fin) {
      requestAnimationFrame(frame);
    }
  })();
}

// Renderizar la escena actual
function renderScene() {
  const app = document.getElementById('app');
  if (!app) return;

  app.innerHTML = '';

  if (currentSceneIndex === 0) {
    // ESCENA 1: PORTADA
    app.innerHTML = `
      <div class="animate-fadeInUp" style="padding: 60px 20px; text-align: center; min-height: 100vh; display: flex; flex-direction: column; justify-content: center;">
        <h1 style="color: #ff6b6b; font-size: 2.5rem; margin-bottom: 20px;">${CONFIG.navidad}</h1>
        <div style="font-size: 120px; margin: 30px 0; animation: wobble 2s infinite; cursor: pointer;">🎁</div>
        <h2 style="margin-top: 20px; color: #333;">Para ${CONFIG.para}</h2>
        <p style="color: #666; font-style: italic; margin-bottom: 30px;">De ${CONFIG.de}</p>
        <button class="btn btn-primary" onclick="nextScene()" style="padding: 15px 30px; font-size: 1.2rem; margin: 0 auto;">Comenzar 🎉</button>
      </div>
    `;
  } else if (currentSceneIndex === 1) {
    // ESCENA 2: MENSAJE
    app.innerHTML = `
      <div class="animate-fadeInUp" style="padding: 40px; max-width: 800px; margin: 40px auto; background: white; border-radius: 20px; box-shadow: 0 10px 30px rgba(0,0,0,0.1);">
        <h1 style="font-family: 'Caveat', cursive; font-size: 2rem; color: #ff6b6b; margin-bottom: 15px;">${CONFIG.mensajeInicial.titulo}</h1>
        <p style="font-size: 1.1rem; line-height: 1.8; margin-bottom: 20px;">${CONFIG.mensajeInicial.texto}</p>
        <div style="background: rgba(255,107,107,0.1); padding: 15px; border-radius: 20px; margin-top: 15px; margin-bottom: 20px;">
          <p style="font-style: italic; margin-bottom: 0;">${CONFIG.mensajeInicial.instruccion}</p>
        </div>
        <button class="btn btn-primary" onclick="nextScene()" style="width: 100%; padding: 15px; font-size: 1rem;">Ver los Regalos ✨</button>
      </div>
    `;
  } else if (currentSceneIndex === 2) {
    // ESCENA 3: REGALOS
    renderRegalosScene();
  } else if (currentSceneIndex === 3) {
    // ESCENA 4: CUADRO
    renderCuadroScene();
  } else if (currentSceneIndex === 4) {
    // ESCENA 5: FINAL
    renderFinalScene();
  }
}

// Escena de regalos
function renderRegalosScene() {
  const app = document.getElementById('app');
  if (!app) return;

  let gridHtml = '<div class="grid-regalos">';
  CONFIG.regalos.forEach((r, idx) => {
    gridHtml += `
      <div class="caja-regalo visible" id="regalo-${idx}" onclick="toggleRegalo(this)">
        <div class="icono">🎁</div>
        <div class="desc">${r.desc}</div>
        <img src="${r.src}" class="foto-revelada" style="display: none; width: 100%; border-radius: 12px; margin-top: 10px;" alt="${r.desc}">
      </div>
    `;
  });
  gridHtml += '</div>';

  const contadorHTML = `<div style="text-align: center; margin: 20px 0;">
    <p>Has abierto <strong id="opened-count">${regalosAbiertos}</strong> de <strong>${CONFIG.regalos.length}</strong> regalos</p>
  </div>`;

  const nextBtnHTML = `
    <div id="next-btn-container" style="text-align: center; margin: 20px 0 40px 0;">
      ${regaloAllOpened() ? `<button class="btn btn-primary animate-zoomIn" onclick="nextScene()" style="padding: 15px 30px; font-size: 1.2rem;">Continuar al Cuadro ❤️</button>` : ''}
    </div>`;

  app.innerHTML = `
    <div class="animate-fadeInUp">
      <div style="padding: 40px 20px 10px 20px; text-align: center;">
        <h2 style="color: #ff6b6b; margin-bottom: 10px;">Nuestros Recuerdos</h2>
      </div>
      ${contadorHTML}
      ${gridHtml}
      ${nextBtnHTML}
    </div>
  `;
}

// Escena del cuadro
function renderCuadroScene() {
  const app = document.getElementById('app');
  if (!app) return;

  app.innerHTML = `
    <div class="animate-fadeInUp" style="padding: 40px 20px; text-align: center;">
      <h2>${CONFIG.cuadro.titulo}</h2>
      <img src="${CONFIG.cuadro.img}" alt="${CONFIG.cuadro.titulo}" class="animate-zoomIn" style="width: 100%; max-width: 600px; border-radius: 20px; box-shadow: 0 15px 35px rgba(0,0,0,0.2); margin: 20px 0;">
      <p style="font-size: 1.1rem; line-height: 1.6; color: #444; margin-bottom: 20px; text-align: center;">${CONFIG.cuadro.texto}</p>
      <button class="btn btn-primary" onclick="nextScene()" style="padding: 15px 30px; margin: 20px auto; display: block;">Siguiente</button>
    </div>
  `;
}

// Escena final
function renderFinalScene() {
  const app = document.getElementById('app');
  if (!app) return;

  app.innerHTML = `
    <div class="animate-fadeInUp" style="padding: 40px 20px; text-align: center;">
      <div style="width: 100%; max-width: 700px; margin: 0 auto;">
        <img src="${CONFIG.final.img}" alt="${CONFIG.final.titulo}" style="width: 100%; border-radius: 30px; box-shadow: 0 20px 45px rgba(0,0,0,0.2); display: block;">
        <div style="
          margin-top: 25px;
          padding: 25px 30px;
          background: #ffffff;
          border-radius: 20px;
          box-shadow: 0 10px 30px rgba(0,0,0,0.1);
        ">
          <h1 style="font-family: 'Caveat', cursive; font-size: 2.5rem; color: #ff6b6b; margin-bottom: 10px;">${CONFIG.final.titulo}</h1>
          <p style="font-size: 1.2rem; color: #333; margin-bottom: 0;">${CONFIG.final.texto}</p>
        </div>
      </div>
      <button class="btn btn-primary" onclick="location.reload()" style="margin-top: 30px; padding: 15px 30px;">Volver a empezar 🔄</button>
    </div>
  `;

  // Lluvia de confeti al mostrar la escena final
  setTimeout(() => lanzarConfeti(3500), 300);
}

// Avanzar a la siguiente escena
function nextScene() {
  currentSceneIndex++;
  if (currentSceneIndex >= scenes.length) {
    currentSceneIndex = scenes.length - 1;
    return;
  }
  renderScene();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Toggle un regalo (abrir/cerrar)
function toggleRegalo(el) {
  const img = el.querySelector('.foto-revelada');
  const icono = el.querySelector('.icono');

  if (!img) return;

  if (img.style.display === 'none' || !img.style.display) {
    img.style.display = 'block';
    img.classList.add('animate-zoomIn');
    icono.style.display = 'none';
    el.style.border = '2px solid #ff6b6b';
    regalosAbiertos++;

    // Pequeña celebración cuando abre el último regalo
    if (regaloAllOpened()) {
      lanzarConfeti(2000);
    }
  } else {
    img.style.display = 'none';
    img.classList.remove('animate-zoomIn');
    icono.style.display = 'block';
    el.style.border = '2px solid transparent';
    regalosAbiertos--;
  }

  const contador = document.getElementById('opened-count');
  if (contador) {
    contador.textContent = regalosAbiertos;
  }

  actualizarBotonNext();
}

// Actualizar visibilidad del botón NEXT
function actualizarBotonNext() {
  const nextBtnContainer = document.getElementById('next-btn-container');
  if (!nextBtnContainer) return;

  if (regaloAllOpened()) {
    nextBtnContainer.innerHTML = `<button class="btn btn-primary animate-zoomIn" onclick="nextScene()" style="padding: 15px 30px; font-size: 1.2rem;">Continuar al Cuadro ❤️</button>`;
  } else {
    nextBtnContainer.innerHTML = '';
  }
}

// Verificar si todos los regalos están abiertos
function regaloAllOpened() {
  return regalosAbiertos >= CONFIG.regalos.length;
}

// Inicializar animación de nieve
function initSnow() {
  const canvas = document.getElementById('nieve');
  if (!canvas) return;

  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  const ctx = canvas.getContext('2d');
  const flakes = [];
  const num = 50;

  for (let i = 0; i < num; i++) {
    flakes.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      radius: Math.random() * 3 + 1,
      speed: Math.random() * 1.2 + 0.5,
      opacity: Math.random() * 0.5 + 0.5
    });
  }

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    flakes.forEach(f => {
      ctx.beginPath();
      ctx.arc(f.x, f.y, f.radius, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255,255,255,${f.opacity})`;
      ctx.fill();
      f.y += f.speed;
      if (f.y > canvas.height) {
        f.y = -f.radius;
        f.x = Math.random() * canvas.width;
      }
    });
    requestAnimationFrame(draw);
  }
  draw();
}

// Inicialización al cargar DOM
document.addEventListener('DOMContentLoaded', () => {
  renderScene();
  setTimeout(initSnow, 100);
});