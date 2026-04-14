/**
 * Calcule le nombre de projections par jour pour une salle.
 * @returns {number}
 */
function projectionsParJour() {
    const heureDouverture = 8;
    const laDuree = 2;
    return heureDouverture / laDuree;
}

/**
 * Billets vendus par année.
 * @param {number} salles
 * @param {number} jours
 * @returns {number}
 */
function billetsParAn(salles, jours) {
    const nombrePlace = 150;
    return salles * jours * projectionsParJour() * nombrePlace;
}

/**
 * Calcule le nombre de commis pour le cinéma.
 * @param {number} salles
 * @returns {number}
 */
function nombreCommis(salles) {
    const nbrCommis = 2;
    return nbrCommis * salles;
}

/**
 * Calcule le nombre de superviseurs pour le cinéma.
 * @param {number} commis
 * @returns {number}
 */
function nombreSuperviseurs(commis) {
    const commisSuperviseur = 10;
    return Math.ceil(commis / commisSuperviseur);
}

/**
 * Calcule les coûts salariaux pour une année.
 * @param {number} salles
 * @param {number} jours
 * @returns {number}
 */
function coutsSalariaux(salles, jours) {
    const salaireCommis = 20;
    const salaireSuperviseur = 25;
    const nbrHeureJour = 8;
    const commis = nombreCommis(salles);
    const superviseurs = nombreSuperviseurs(commis);
    const coutCommis = commis * salaireCommis * nbrHeureJour * jours;
    const coutSuperviseurs = superviseurs * salaireSuperviseur * nbrHeureJour * jours;
    return coutCommis + coutSuperviseurs;
}

/**
 * Calcule les coûts du distributeur.
 * @param {number} salles
 * @param {number} jours
 * @returns {number}
 */
function coutsDistributeur(salles, jours) {
    const coutDistributeur = 10000;
    const coutProjection = 200;
    const projections = salles * jours * projectionsParJour();
    return coutDistributeur + projections * coutProjection;
}

/**
 * Calcule le prix minimum du billet.
 * @param {number} salles
 * @param {number} jours
 * @returns {number}
 */
function prixMinimumBillet(salles, jours) {
    const billets = billetsParAn(salles, jours);
    const couts = coutsSalariaux(salles, jours) + coutsDistributeur(salles, jours);
    return Number((couts / billets).toFixed(3));
}

/**
 * Point d’entrée du programme.
 */
function main() {
    const rooms = Number(prompt("Nombre de salles en activité")) ?? 0;
    const days = Number(prompt("Nombre de jours ouvert")) ?? 0;
    alert(`Prix minimum d'un billet : ${prixMinimumBillet(rooms, days)}`);
}

main();
