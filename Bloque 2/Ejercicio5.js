/* 5. Obtener iniciales de varios cargos profesionales
Dado un arreglo con nombres de cargos profesionales, obtener las iniciales de cada uno.
Entrada:
["Director General Académico", "Jefe de Laboratorio", "Asistente Administrativo"]
Salida:
"Director General Académico" → D.G.A.  
"Jefe de Laboratorio" → J.D.L.  
"Asistente Administrativo" → A.A.
*/
function iniciales () {
    let nombres = ["Director General Académico", "Jefe de Laboratorio", "Asistente Administrativo"];
    
    for (let i = 0; i < nombres.length; i++) {
        let nombre = nombres[i];
        let iniciales = "";
        iniciales += nombre[0].toUpperCase() + ".";
        for (let c = 0; c < nombre.length; c++) {
            if (nombre[c] === " ") {
            iniciales += nombre[c+1].toUpperCase () + ".";
        }
        }
        alert (`"${nombres[i]} → ${iniciales} "`); 
    }
}
iniciales ();