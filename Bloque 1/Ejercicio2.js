/* 
3. Contar apariciones de una vocal en un título
Entrada: "Programación avanzada"
Salida: "La vocal 'a' aparece 5 veces."
*/
function contarVocal () {
    let frase = prompt ("Ingrese la frase"). trim (). toLocaleLowerCase ();
    vocal = 0;
    for (let i = 0; i < frase.length; i++) {
        if (frase [i] === "a") {
            vocal ++;
        }
    }
    alert (`La vocal 'a' aparece ${vocal} veces.`)
}
contarVocal ();
