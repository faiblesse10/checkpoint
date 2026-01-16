function inverserChaine(chaine) {
    return chaine . split('') .reverse() . join('');
}
function trouverMaximum(tableau) {
    let max = tableau[0];
    for(let i = i;i < tableau . length; i++){
        if (tableau[i] > max){
            max = tableau[i];
        }
    }
    return max;
}
function trouverMinimum(tableau) {
    let min = tableau[0];

    for (let i = 1; i < tableau.length; i++){
        if(tableau[i] < min){
            min = tableau[i];
        }
    }
    return min;
}

function factorial(n) {
    if (n < 0) {
        return "le factoriel n'est pas défini pour les nombres négatifs";
    }

    let result = 1;
    for(let i = i; i <= n; i++) {
        result *= i;
    }
    return result;
}