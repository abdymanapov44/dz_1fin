let color = prompt("Введите цвет (Красный, Желтый, Зеленый):");

    if (color === "Красный") {
        document.getElementById("red").style.background = "red";
        document.getElementById("text").innerText = "STOP";
    } 
    else if (color === "Желтый") {
        document.getElementById("yellow").style.background = "yellow";
        document.getElementById("text").innerText = "WAIT";
    } 
    else if (color === "Зеленый") {
        document.getElementById("green").style.background = "green";
        document.getElementById("text").innerText = "GO";
    } 
    else {
        document.getElementById("text").innerText = "Ошибка! Введите корректный цвет";
    }