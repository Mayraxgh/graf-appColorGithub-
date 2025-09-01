// Elementos
const rojo = document.getElementById("rojo");
const verde = document.getElementById("verde");
const azul = document.getElementById("azul");

const rojoInput = document.getElementById("rojoInput");
const verdeInput = document.getElementById("verdeInput");
const azulInput = document.getElementById("azulInput");

const colorPicker = document.getElementById("colorPicker");

const colorBox = document.getElementById("colorBox");
const hexCode = document.getElementById("hexCode");
const rgbCode = document.getElementById("rgbCode");

// Convertir RGB a HEX
function rgbToHex(r, g, b) {
    return "#" + [r, g, b].map(x => x.toString(16).padStart(2, "0")).join("").toUpperCase();
}

// Actualizar color
function actualizarColor(r, g, b) {
    const rgb = `rgb(${r}, ${g}, ${b})`;
    const hex = rgbToHex(r, g, b);

    colorBox.style.backgroundColor = rgb;
    hexCode.textContent = hex;
    rgbCode.textContent = rgb;

    colorPicker.value = hex;
}

// Sliders → Inputs
function syncSliders() {
    const r = parseInt(rojo.value);
    const g = parseInt(verde.value);
    const b = parseInt(azul.value);

    rojoInput.value = r;
    verdeInput.value = g;
    azulInput.value = b;

    actualizarColor(r, g, b);
}

// Inputs → Sliders
function syncInputs() {
    const r = Math.min(255, Math.max(0, parseInt(rojoInput.value) || 0));
    const g = Math.min(255, Math.max(0, parseInt(verdeInput.value) || 0));
    const b = Math.min(255, Math.max(0, parseInt(azulInput.value) || 0));

    rojo.value = r;
    verde.value = g;
    azul.value = b;

    actualizarColor(r, g, b);
}

// Color picker → sliders e inputs
colorPicker.addEventListener("input", () => {
    const hex = colorPicker.value;
    const r = parseInt(hex.substr(1, 2), 16);
    const g = parseInt(hex.substr(3, 2), 16);
    const b = parseInt(hex.substr(5, 2), 16);

    rojo.value = r;
    verde.value = g;
    azul.value = b;

    rojoInput.value = r;
    verdeInput.value = g;
    azulInput.value = b;

    actualizarColor(r, g, b);
});

// Eventos
[rojo, verde, azul].forEach(slider => slider.addEventListener("input", syncSliders));
[rojoInput, verdeInput, azulInput].forEach(input => input.addEventListener("input", syncInputs));

// Inicializar
syncSliders();
