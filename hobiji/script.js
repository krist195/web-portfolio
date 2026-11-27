const hobiji = ["Spēlēt datorspēles", "Čučēt", "Programmēt", "Lodēt", "Trenēties zālē"];
const saraksts = document.getElementById("saraksts");
const skaits = document.getElementById("skaits");
const ievade = document.getElementById("jauns");
const poga = document.getElementById("pievienot");
const zina = document.getElementById("zina");
const jaukt = document.getElementById("jaukt");
const kartot = document.getElementById("kartot");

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

        const dzest = document.createElement("button");
        dzest.type = "button";
        dzest.textContent = "Dzēst";
        dzest.addEventListener("click", function () {
            hobiji.splice(i, 1);
            zimetSarakstu();
        });

        li.appendChild(dzest);
        saraksts.appendChild(li);
    }

    skaits.textContent = "Hobiji: " + hobiji.length;
}

poga.addEventListener("click", function () {
    const teksts = ievade.value.trim();

    if (teksts === "") {
        zina.textContent = "Ieraksti hobiju!";
        return;
    }

    zina.textContent = "";
    hobiji.push(teksts);
    zimetSarakstu();
    ievade.value = "";
    ievade.focus();
});

jaukt.addEventListener("click", function () {
    // Math.random даёт число от 0 включительно до 1 не включительно
    // после умножения на i + 1 и округления вниз j получается от 0 до i
    // k хранит старое hobiji[i], чтобы не потерять его при обмене
    for (let i = hobiji.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        const k = hobiji[i];
        hobiji[i] = hobiji[j];
        hobiji[j] = k;
    }

    zimetSarakstu();
});

kartot.addEventListener("click", function () {
    // обычный sort сравнивает коды UTF-16 и ставит Č после T
    // localeCompare с lv учитывает латышский алфавит и ставит Č перед L
    hobiji.sort(function (a, b) {
        return a.localeCompare(b, "lv");
    });
    zimetSarakstu();
});

// после F5 возвращаются исходные пять хобби из script.js
// добавление и удаление меняют массив только в памяти браузера
zimetSarakstu();
