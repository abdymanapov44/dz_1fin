let color = prompt("Введите цвет (например: red, blue, green):");

    if (color === "red" || color === "blue" || color === "green" || color === "yellow" || color === "black" || color === "white") {
        document.body.style.backgroundColor = color;
        document.getElementById("title").innerText = "Фон изменён на" + color;
    } else {
        document.getElementById("title").innerText = "Ошибка! Введите корректный цвет";
    }