document.getElementById("formMatrimonio").addEventListener("submit", function(e) {
  e.preventDefault();
  const esposa = document.getElementById("esposa").value;
  const esposo = document.getElementById("esposo").value;

  const mensaje = `💞 ${esposa} 💞 y 💞 ${esposo} 💞 han sellado su amor gatuno para toda la eternidad 🐾✨`;
  const resultado = document.getElementById("resultado");
  resultado.textContent = mensaje;

  // Efecto de corazones animados
  for (let i = 0; i < 20; i++) {
    const corazon = document.createElement("div");
    corazon.textContent = "💖";
    corazon.classList.add("corazon");
    corazon.style.left = Math.random() * 100 + "vw";
    corazon.style.animationDuration = 2 + Math.random() * 3 + "s";
    document.body.appendChild(corazon);
    setTimeout(() => corazon.remove(), 5000);
  }
});
