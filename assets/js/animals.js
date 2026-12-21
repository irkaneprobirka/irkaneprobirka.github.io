const game = document.getElementById("game");
const animals = document.querySelectorAll(".animal");
const result = document.getElementById("result");

animals.forEach(function (animal, i) {
    animal.style.left = (10 + i % 3 * 30) + "%";
    animal.style.top = (20 + Math.floor(i / 3) * 110) + "px";
    let angle = (i + 1) * 30;
    animal.style.transform = "rotate(" + angle + "deg)";

    animal.ondblclick = function () {
        angle += 30;
        animal.style.transform = "rotate(" + angle + "deg)";
    };

    animal.onpointerdown = function (event) {
        const x = event.clientX - animal.offsetLeft;
        const y = event.clientY - animal.offsetTop;
        animal.setPointerCapture(event.pointerId);
        animal.style.zIndex = 2;

        animal.onpointermove = function (event) {
            animal.style.left = (event.clientX - x) + "px";
            animal.style.top = (event.clientY - y) + "px";
        };
    };

    animal.onpointerup = animal.onpointercancel = function () {
        animal.onpointermove = null;
        animal.style.zIndex = 1;
        check();
    };
});

function check() {
    let correct = 0;
    animals.forEach(function (animal) {
        const category = document.querySelector('.category[data-group="' + animal.dataset.group + '"]');
        const area = category.getBoundingClientRect();
        const rect = animal.getBoundingClientRect();
        const x = rect.left + rect.width / 2;
        const y = rect.top + rect.height / 2;
        if (x > area.left && x < area.right && y > area.top && y < area.bottom) correct++;
    });
    const done = correct === animals.length;
    game.classList.toggle("complete", done);
    result.textContent = done ? "Верно! Все животные собраны по категориям." : "";
}
