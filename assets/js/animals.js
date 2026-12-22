const game = document.getElementById("game");
const animals = document.querySelectorAll(".animal");
const result = document.getElementById("result");
let dragged;

animals.forEach(function (animal, i) {
    let angle = (i + 1) * 30;
    animal.style.transform = "rotate(" + angle + "deg)";

    animal.ondblclick = function () {
        angle += 30;
        animal.style.transform = "rotate(" + angle + "deg)";
    };

    animal.ondragstart = function (event) {
        dragged = animal;
    //    event.dataTransfer.setData("text/plain", animal.textContent);
    };
});

document.querySelectorAll(".drop-zone").forEach(function (zone) {
    zone.ondragover = function (event) {
        event.preventDefault();
    };

    zone.ondrop = function (event) {
        event.preventDefault();
        zone.appendChild(dragged);
        let correct = 0;
        animals.forEach(function (animal) {
            if (animal.dataset.group === animal.parentElement.dataset.group) correct++;
        });
        const done = correct === animals.length;
        game.classList.toggle("complete", done);
        result.textContent = done ? "Верно! Все животные собраны по категориям." : "";
    };
});
