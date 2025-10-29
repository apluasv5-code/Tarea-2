/* Obtener iniciales de un cargo profesional
Entrada: "Director General Académico"
Salida: "D.G.A."
*/
function cargoProfesional () {
    let cargo = prompt ("Ingrese su cargo profesional: ").trim ();
    let iniciales = cargo[0].toUpperCase() + '.';

    for (let i = 0; i < cargo.length; i++) {
        if (cargo[i] === " ") {
            iniciales += cargo[i+1].toUpperCase () + ".";
        }
        
    }
    alert (iniciales);
}
cargoProfesional ();