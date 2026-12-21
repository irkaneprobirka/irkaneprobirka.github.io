const latin = [
    "Consuetudo est altera natura",
    "Nota bene",
    "Nulla calamitas sola",
    "Per aspera ad astra"
];

const russian = [
    "Привычка — вторая натура",
    "Заметьте хорошо!",
    "Беда не приходит одна",
    "Через тернии к звёздам"
];

const tableBody = document.querySelector("#phrases tbody");

document.getElementById("create").onclick = function () {
    if (latin.length === 0) {
        alert("Фразы закончились");
        return;
    }

    const index = Math.floor(Math.random() * latin.length);
    const row = tableBody.insertRow();
    row.className = tableBody.rows.length % 2 === 0 ? "class1" : "class2";
    row.insertCell().textContent = latin[index];
    row.insertCell().textContent = russian[index];

    latin.splice(index, 1);
    russian.splice(index, 1);
};

document.getElementById("recolor").onclick = function () {
    for (let i = 1; i < tableBody.rows.length; i += 2) {
        tableBody.rows[i].style.fontWeight = "bold";
    }
};
