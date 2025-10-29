/* 
1. Contar caracteres de una frase publicitaria
Entrada: "La tecnología avanza"
Salida: "La frase tiene 19 caracteres."
*/
function contarCaracteres () {
    let frase = prompt ("Ingrese la frase: ").trim ();
    fraseSinEspacios = "";
    caracteres = 0;

    for (let i = 0; i < frase.length; i++) {
        if (frase [i] !== " ") {
            caracteres ++;
        }
    }
    
    alert (`La frase ${frase}, tiene ${caracteres} caracteres.`);
}
contarCaracteres ();