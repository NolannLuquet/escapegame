"use strict";
/*

À partir de l'HTML fourni, construire une logique d'escape room.
La pièce contient 5 objets cliquables : une lampe, un tapis, un tableau, un coffre et une porte.

Règles du jeu :
- Au départ la pièce est sombre. Tant que la lampe n'est pas allumée,
  cliquer sur n'importe quel autre objet affiche "Tu n'y vois rien... Il fait trop sombre."
- Cliquer sur la lampe → allume la lumière
    → Retirer la classe "dark" et ajouter "lit" sur la div "room"
    → Retirer la classe "dark" aux autres objets
    → Ajouter la classe "on" sur la lampe
- Cliquer sur le tapis → on trouve une clé cachée dessous
    → Ajouter la classe "searched" sur le tapis
    → Mettre à jour le span "inventory-display" avec "🔑 Clé"
- Cliquer sur le tableau → on le retourne, un indice est écrit derrière :
    "L'année où la Tour Eiffel fut frappée par la foudre"
    → Ajouter la classe "flipped" sur le tableau
- Cliquer sur le coffre :
    → Si le joueur n'a PAS la clé : afficher "🔒 Le coffre est verrouillé. Il te faut une clé..."
    → Si le joueur A la clé : le coffre s'ouvre et révèle une carte magnétique permettant de valider le mot de passe saisie au niveau de la porte.
    → Mettre à jour le span "inventory-display" avec "💳 Carte magnétique" à la place de la clé
    → Ajouter la classe "opened" sur le coffre
- Cliquer sur la porte :
    → Retirer la classe "hidden" sur la div "code-section" pour faire apparaître la saisie
- Cliquer sur le bouton "Valider" :
    → Si la valeur dans "code-input" correspond à SECRET_CODE :
        ajouter "unlocked" sur la porte, recacher la code-section, afficher un message de victoire
    → Sinon : afficher "❌ Mauvais code..."

Pour les messages : utiliser la div "message-display" et gérer les classes
"message-info", "message-success", "message-fail", "message-victory"
(en retirant les autres à chaque fois)

Chaque objet ne doit réagir qu'une seule fois (si on reclique, rappeler ce qui a déjà été trouvé)

*/
const SECRET_CODE = "1874";
let message_display = document.getElementById("message-display");
let room = document.getElementById("room");
let inventory_display = document.getElementById("inventory-display");
let lamp = document.getElementById("lamp");
let rug = document.getElementById("rug");
let painting = document.getElementById("painting");
let chest = document.getElementById("chest");
let door = document.getElementById("door");
let object_hint = document.getElementById("object-hint");
let code_section = document.getElementById("code-section");
let code_btn = document.getElementById("code-btn");
let is_lamp = false;
let is_lit = false;
let has_key = false;
let painting_flipped = false;
let chest_opened = false;
lamp.addEventListener("click", (e) => {
    is_lamp = true;
    lamp.classList.remove("dark");
    rug.classList.remove("dark");
    painting.classList.remove("dark");
    chest.classList.remove("dark");
    door.classList.remove("dark");
    room.classList.add("lit");
    is_lit = true;
    lamp.classList.add("on");
});
rug.addEventListener("click", (e) => {
    if (is_lamp === false) {
        message_display.textContent = "Tu n'y vois rien... Il fait trop sombre.";
    }
    else {
        rug.classList.add("searched");
        inventory_display.textContent = "🔑 Clé";
        has_key = true;
    }
});
painting.addEventListener("click", (e) => {
    if (is_lamp === false) {
        message_display.textContent = "Tu n'y vois rien... Il fait trop sombre.";
    }
    else {
        painting_flipped = true;
        painting.classList.add("flipped");
        object_hint.hidden = false;
    }
});
chest.addEventListener("click", (e) => {
    if (is_lamp === false) {
        message_display.textContent = "Tu n'y vois rien... Il fait trop sombre.";
    }
    else {
        if (has_key) {
            inventory_display.textContent = "💳 Carte magnétique";
            chest.classList.add("opened");
            chest_opened = true;
        }
        else {
            message_display.textContent = "🔒 Le coffre est verrouillé. Il te faut une clé...";
        }
    }
});
door.addEventListener("click", (e) => {
    if (is_lamp === false) {
        message_display.textContent = "Tu n'y vois rien... Il fait trop sombre.";
    }
    else {
        if (chest_opened) {
            code_section.classList.remove("hidden");
            code_btn.hidden = false;
        }
    }
});
let code_input = document.getElementById("code-input");
code_btn.addEventListener("click", (e) => {
    let code = code_input.value;
    console.log(code);
    if (code === SECRET_CODE) {
        door.classList.add("unlocked");
        code_section.classList.add("hidden");
        message_display.textContent = "Bravo tu est sorti";
    }
    else {
        message_display.textContent = "❌ Mauvais code...";
    }
});
