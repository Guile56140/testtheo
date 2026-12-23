
// 1ere partie du com : Description courte et directe
// 2e partie : Si grosse fonction, décrire en quelques lignes de +
// Puis info sur param et return, si aucun des 2 LE PRECISER !

/**
    * Retourne une libellé et le résultat d'une multiplication par 2
    * @param {string} parametreNumero1 - Libelle de l'operation
    * @param {number} deuxiemeParametre - Nombre a doubler
    * @return - None
*/
function test(parametreNumero1, deuxiemeParametre) {
    const result = parametreNumero1 + " " + (deuxiemeParametre * 2);
    return result
}

const resultat = test("Multiplication", 5);

console.log(resultat)