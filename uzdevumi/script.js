// текст и отметка лежат в одном объекте, splice удаляет их вместе
let uzdevumi = [
    { teksts: "Pārbaudīt kodu", izdarits: false },
    { teksts: "Salodēt vadus", izdarits: true },
    { teksts: "Aiziet uz sporta zāli", izdarits: false }
];

const saraksts = document.getElementById("saraksts");
const skaits = document.getElementById("skaits");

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

        li.appendChild(spans);
        saraksts.appendChild(li);
    }

    skaits.textContent = "Uzdevumi: " + uzdevumi.length + ", izdarīti: " + izdariti;
}

zimetSarakstu();
