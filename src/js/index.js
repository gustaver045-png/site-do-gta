const icones = document.querySelectorAll(".gta-content .img");

const cartas = document.querySelectorAll(".atributes-content");

icones.forEach(function (icone, indice) {
  icone.addEventListener("click", function () {
    cartas.forEach(function (carta) {
      carta.classList.remove("visible");
    });

    cartas[indice].classList.add("visible");
  });
});
