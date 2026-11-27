const hobiji = ["Spēlēt datorspēles", "Čučēt", "Programmēt", "Lodēt", "Trenēties zālē"];
const saraksts = document.getElementById("saraksts");
const skaits = document.getElementById("skaits");

// индексы начинаются с 0, поэтому у пяти хобби последний индекс 4
// hobiji[5] даёт undefined, потому что шестого элемента нет
function zimetSarakstu() {
    // без очистки два вызова для пяти хобби дали бы 10 строк
    // в исходном HTML список пустой, созданные li видны в Elements
    saraksts.innerHTML = "";

    // length берёт текущий размер массива, он меняется после добавления и удаления
    // с <= цикл пройдёт ещё раз и выведет undefined после последнего хобби
    for (let i = 0; i < hobiji.length; i++) {
        console.log(i, hobiji[i]);
        const li = document.createElement("li");
        li.textContent = hobiji[i];
        saraksts.appendChild(li);
    }

    skaits.textContent = "Hobiji: " + hobiji.length;
}

zimetSarakstu();
