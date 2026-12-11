// текст и отметка лежат в одном объекте, splice удаляет их вместе
let uzdevumi = [
    { teksts: "Pārbaudīt kodu", izdarits: false },
    { teksts: "Salodēt vadus", izdarits: true },
    { teksts: "Aiziet uz sporta zāli", izdarits: false }
];

const saglabatie = localStorage.getItem("n13-uzdevumi");
if (saglabatie !== null) {
    uzdevumi = JSON.parse(saglabatie);
}

const saraksts = document.getElementById("saraksts");
const skaits = document.getElementById("skaits");
const ievade = document.getElementById("jauns");
const poga = document.getElementById("pievienot");
const zina = document.getElementById("zina");

function zimetSarakstu() {
    saraksts.innerHTML = "";
    let izdariti = 0;

    for (let i = 0; i < uzdevumi.length; i++) {
        const li = document.createElement("li");
        const spans = document.createElement("span");
        spans.textContent = uzdevumi[i].teksts;

        if (uzdevumi[i].izdarits) {
            li.classList.add("izdarits");
            izdariti++;
        }

        // если менять только класс, при новой отрисовке отметка пропадёт
        li.addEventListener("click", function () {
            uzdevumi[i].izdarits = !uzdevumi[i].izdarits;
            zimetSarakstu();
        });

        const dzest = document.createElement("button");
        dzest.type = "button";
        dzest.textContent = "Dzēst";
        dzest.addEventListener("click", function (event) {
            event.stopPropagation();
            uzdevumi.splice(i, 1);
            zimetSarakstu();
        });

        li.appendChild(spans);
        li.appendChild(dzest);
        saraksts.appendChild(li);
    }

    skaits.textContent = "Uzdevumi: " + uzdevumi.length + ", izdarīti: " + izdariti;

    // без stringify получится [object Object], parse не прочитает такую строку
    localStorage.setItem("n13-uzdevumi", JSON.stringify(uzdevumi));
}

poga.addEventListener("click", function () {
    const teksts = ievade.value.trim();

    if (teksts === "") {
        zina.textContent = "Ieraksti uzdevumu!";
        return;
    }

    zina.textContent = "";
    uzdevumi.push({ teksts: teksts, izdarits: false });
    zimetSarakstu();
    ievade.value = "";
    ievade.focus();
});

// у телефона и компьютера своё хранилище, задачи между ними не передаются
zimetSarakstu();
