/* 
4. Comparar longitudes de nombres de ciudades
Dado un arreglo con nombres de ciudades, identificar cuál tiene más letras.
Entrada:
["Milagro", "Guayaquil", "Quito", "Cuenca"]
Salida:
"La ciudad con más letras es 'Guayaquil' (9 letras)."
*/
function comparar () {
    let ciudades = ["Milagro", "Guayaquil", "Quito", "Cuenca"];
    mayor = ciudades [0];

    for (let i = 1; i < ciudades.length; i++) {
        if (ciudades[i].length > mayor.length) {
            mayor = ciudades [i];
        }
    }
    alert(`La ciudad con más letras es '${mayor}' (${mayor.length} letras).`);
}
comparar ();


