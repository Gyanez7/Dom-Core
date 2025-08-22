const botones = document.querySelectorAll(".reaccion");
const spans = document.querySelectorAll(".accion span");
const likes = Array(botones.length).fill(0);

botones.forEach((boton, index) => {
    boton.addEventListener("click", () => {
        likes[index]++;
        spans[index].innerText = likes[index] + " like(s)";
    });
});
