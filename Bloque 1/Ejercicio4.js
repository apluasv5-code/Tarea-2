/* Comparar nombres de ciudades por longitud
Entrada: "Milagro" y "Guayaquil"
Salida: "La palabra 'Guayaquil' tiene más letras."
*/
function comparar () {
    let palabra1 = prompt ("Ingrese la primer palabra: ").trim ();
    let palabra2 = prompt ("Ingrese la segunda palabra: ").trim ();
    if (palabra1.length > palabra2.length) {
        alert (`La palabra '${palabra1}' tiene más letras.`);
    } else if (palabra2.length > palabra1.length) {
        alert (`La palabra '${palabra2}' tiene más letras.`);
    } else {
        alert (`Ambas palabras tienen la misma cantidad de letras`);
    }
}
comparar ();
