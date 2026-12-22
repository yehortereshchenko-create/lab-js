// завдання 2
let title = document.getElementById("title");
let btnChange = document.getElementById("btnChange");

btnChange.onclick = function() {
    title.textContent = "Новий текст заголовка";
    title.style.color = "blue";
    title.style.fontSize = "32px";
};

// завдання 3
let nameInput = document.getElementById("nameInput");
let btnHello = document.getElementById("btnHello");
let btnClear = document.getElementById("btnClear");
let result = document.getElementById("result");

btnHello.onclick = function() {
    let name = nameInput.value.trim();

    if (name === "") {
        result.textContent = "Помилка! Введіть ім'я.";
        result.style.color = "red";
    } else {
        result.textContent = "Привіт, " + name + "!";
        result.style.color = "green";
    }
};

btnClear.onclick = function() {
    nameInput.value = "";
    result.textContent = "";
};