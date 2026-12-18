/* ================================================================
   DONNÉES (Format JSON)
   J'ai converti les tableaux Excel en format JSON pour qu'ils soient
   lisibles par JavaScript.
   ================================================================
*/
const dataFeminicides = {
    "tranche_age": [
      { "tranche": "Mineures (<18 ans)", "nombre_victimes": 8 },
      { "tranche": "18 - 30 ans", "nombre_victimes": 13 },
      { "tranche": "31 - 45 ans", "nombre_victimes": 46 },
      { "tranche": "46 - 60 ans", "nombre_victimes": 38 },
      { "tranche": "61 - 75 ans", "nombre_victimes": 33 },
      { "tranche": "75 ans et +", "nombre_victimes": 26 }
    ],
    "par_mois": [
      { "mois": "janvier", "nombre_victimes": 14 },
      { "mois": "février", "nombre_victimes": 12 },
      { "mois": "mars", "nombre_victimes": 17 },
      { "mois": "avril", "nombre_victimes": 8 },
      { "mois": "mai", "nombre_victimes": 14 },
      { "mois": "juin", "nombre_victimes": 19 },
      { "mois": "juillet", "nombre_victimes": 17 },
      { "mois": "août", "nombre_victimes": 9 },
      { "mois": "septembre", "nombre_victimes": 12 },
      { "mois": "octobre", "nombre_victimes": 18 },
      { "mois": "novembre", "nombre_victimes": 17 },
      { "mois": "décembre", "nombre_victimes": 7 }
    ],
    "auteur_crime": [
      { "auteur": "Conjoint / Partenaire", "nombre_victimes": 81 },
      { "auteur": "Ex-conjoint", "nombre_victimes": 29 },
      { "auteur": "Fils", "nombre_victimes": 21 },
      { "auteur": "Père", "nombre_victimes": 4 },
      { "auteur": "Frère", "nombre_victimes": 4 },
      { "auteur": "Autre / Non précisé", "nombre_victimes": 25 }
    ]
};

/* ================================================================
   CONFIGURATION GLOBALE
   On définit le style par défaut pour tous les graphiques
   ================================================================
*/
Chart.defaults.font.family = "'Montserrat', sans-serif";
Chart.defaults.font.size = 14;
Chart.defaults.color = '#555';

// Palette de couleurs personnalisée (Nuances de rouge)
const redColors = ['#8a1c26', '#a8242f', '#c93c4a', '#de4d5b', '#ed7985', '#cccccc'];


/* ================================================================
   GRAPHIQUE 1 : Par tranche d'âge (Bar Chart)
   ================================================================
*/

// Étape 1 : On prépare les listes de données grâce à la fonction .map()
// Cela permet de séparer les étiquettes (labels) des chiffres (data)
const labelsAge = dataFeminicides.tranche_age.map(item => item.tranche);
const valuesAge = dataFeminicides.tranche_age.map(item => item.nombre_victimes);

// Étape 2 : On sélectionne la zone de dessin dans le HTML
const ctxAge = document.getElementById('chartAge').getContext('2d');

// Étape 3 : On crée le graphique
new Chart(ctxAge, {
    type: 'bar', // Type : Barres verticales
    data: {
        labels: labelsAge, // Les tranches d'âge en bas
        datasets: [{
            label: 'Nombre de victimes',
            data: valuesAge, // Les chiffres
            backgroundColor: '#c93c4a', // Couleur des barres
            borderRadius: 5 // Arrondir les bords des barres
        }]
    },
    options: {
        responsive: true,
        // On cache la légende car le titre suffit
        plugins: { legend: { display: false } },
        scales: {
            y: { beginAtZero: true } // L'axe commence bien à 0
        }
    }
});


/* ================================================================
   GRAPHIQUE 2 : Par mois (Line Chart)
   ================================================================
*/
const labelsMois = dataFeminicides.par_mois.map(item => item.mois);
const valuesMois = dataFeminicides.par_mois.map(item => item.nombre_victimes);

const ctxMonth = document.getElementById('chartMonth').getContext('2d');

new Chart(ctxMonth, {
    type: 'line', // Type : Courbe
    data: {
        labels: labelsMois,
        datasets: [{
            label: 'Victimes',
            data: valuesMois,
            borderColor: '#8a1c26', // Couleur de la ligne
            backgroundColor: 'rgba(138, 28, 38, 0.1)', // Couleur de remplissage sous la courbe
            fill: true, // Remplir sous la courbe
            tension: 0.3 // Pour courber légèrement la ligne (plus joli)
        }]
    },
    options: {
        responsive: true,
        plugins: { legend: { display: false } },
        scales: {
            y: { beginAtZero: true }
        }
    }
});


/* ================================================================
   GRAPHIQUE 3 : Auteurs (Doughnut Chart)
   ================================================================
*/
const labelsAuteur = dataFeminicides.auteur_crime.map(item => item.auteur);
const valuesAuteur = dataFeminicides.auteur_crime.map(item => item.nombre_victimes);

const ctxRelation = document.getElementById('chartRelation').getContext('2d');

new Chart(ctxRelation, {
    type: 'doughnut', // Type : Anneau (Donut)
    data: {
        labels: labelsAuteur,
        datasets: [{
            data: valuesAuteur,
            backgroundColor: redColors, // Utilise notre palette de couleurs
            borderWidth: 2,
            hoverOffset: 15 // Le morceau grossit quand on passe la souris
        }]
    },
    options: {
        responsive: true,
        maintainAspectRatio: false, // Permet au CSS de contrôler la taille
        plugins: {
            legend: {
                position: 'right', // Légende sur le côté
                labels: { padding: 20 }
            }
        }
    }
});

/* ================================================================
   GRAPHIQUE 4 (NOUVEAU) : Analyse Trimestrielle (Polar Area)
   Pour l'élève 4.
   ================================================================
*/

// 1. On calcule les sommes par trimestre manuellement depuis les données mensuelles
// T1 = Jan + Fev + Mars
const t1 = dataFeminicides.par_mois[0].nombre_victimes + dataFeminicides.par_mois[1].nombre_victimes + dataFeminicides.par_mois[2].nombre_victimes;
// T2 = Avril + Mai + Juin
const t2 = dataFeminicides.par_mois[3].nombre_victimes + dataFeminicides.par_mois[4].nombre_victimes + dataFeminicides.par_mois[5].nombre_victimes;
// T3 = Juil + Aout + Sept
const t3 = dataFeminicides.par_mois[6].nombre_victimes + dataFeminicides.par_mois[7].nombre_victimes + dataFeminicides.par_mois[8].nombre_victimes;
// T4 = Oct + Nov + Dec
const t4 = dataFeminicides.par_mois[9].nombre_victimes + dataFeminicides.par_mois[10].nombre_victimes + dataFeminicides.par_mois[11].nombre_victimes;

const ctxSaison = document.getElementById('chartSaison').getContext('2d');

new Chart(ctxSaison, {
    type: 'polarArea', // Un graphique en "secteurs polaires", très visuel
    data: {
        labels: ['Trimestre 1 (Hiver)', 'Trimestre 2 (Printemps)', 'Trimestre 3 (Été)', 'Trimestre 4 (Automne)'],
        datasets: [{
            label: 'Nombre de victimes',
            data: [t1, t2, t3, t4],
            backgroundColor: [
                'rgba(138, 28, 38, 0.7)',  // Rouge foncé
                'rgba(201, 60, 74, 0.7)',  // Rouge moyen
                'rgba(237, 121, 133, 0.7)', // Rouge clair
                'rgba(100, 20, 20, 0.7)'   // Très sombre
            ],
            borderWidth: 1
        }]
    },
    options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                position: 'right',
                labels: { font: { size: 12 } }
            }
        },
        scales: {
            r: { // Configuration de l'échelle radiale (le cercle)
                ticks: { display: false }, // Cache les chiffres sur le graphique pour faire plus propre
                grid: { color: '#eee' }
            }
        }
    }
});