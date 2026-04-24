       //  Exercice1: Calculatrice
function calculer() {
    let n1 = parseFloat(prompt("Entrez le premier nombre :"));
    let n2 = parseFloat(prompt("Entrez le deuxième nombre :"));
    
    if (isNaN(n1) || isNaN(n2)) {
        alert("Oups! Entrez des nombres valides.");
        return;
    }

    let somme = n1 + n2;
    let diff = n1 - n2;
    let prod = n1 * n2;
    let quot = n2 !== 0 ? (n1 / n2).toFixed(2) : "Indéfini";
              
    console.log("--- Résultats Exercice 1 ---");
    console.log("Somme:", somme);
    console.log("Différence:", diff);
    console.log("Produit:", prod);
    console.log("Quotient:", quot);

    document.getElementById('res1').innerText = "Vérifiez la console (F12) pour les résultats !";
}

                  // Exercice2: Jeu de Devinette 
function jouerDevinette() {
    const cible = Math.floor(Math.random() * 10) + 1;
    let essais = 0;
    let gagne = false;

    while (!gagne) {
        let proposition = parseInt(prompt("Devinez le nombre entre 1 et 10 :"));
        essais++;

        if (proposition === cible) {
            alert(`Félicitations ! Trouvé en ${essais} coups.`);
            document.getElementById('res2').innerText = `Dernier score: ${essais} tentatives.`;
            gagne = true;
        } else if (proposition < cible) {
            alert("C'est PLUS GRAND !");
        } else {
            alert("C'est PLUS PETIT !");
        }
    }
}

                                   //  Exercice 3: Quiz 
const QUESTIONS = [
    ["Quelle est la capitale de la France ?", "Paris"],
    ["Le JavaScript est-il un langage de programmation ? (Oui/Non)", "Oui"],
    ["Quelle est la capitale du Maroc ?", "Rabat"]
];
function lancerQuiz() {
    let score = 0;

    for (let i = 0; i < QUESTIONS.length; i++) {
        let reponse = prompt(QUESTIONS[i][0]);
        
        if (reponse && reponse.trim().toLowerCase() === QUESTIONS[i][1].toLowerCase()) {
            alert("Juste ! ✅");
            score++;
        } else {
            alert("Faux ! ");
        }
    }

    document.getElementById('res3').innerHTML = `Résultat : <strong>${score} / ${QUESTIONS.length}</strong>`;
}