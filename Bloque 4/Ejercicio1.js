/*
1. Promedio de calificaciones mayores a 70
Descripción:
Dada una lista de calificaciones, calcular el promedio solo de aquellas que sean mayores o iguales a 70.
Entrada:
calificaciones = [65, 80, 90, 50, 75]
Proceso:
Recorrer la lista con un ciclo for.
Sumar y contar solo las calificaciones ≥ 70.
Calcular el promedio correspondiente.
Salida esperada:
Promedio de calificaciones ≥ 70: 81.67
*/
function promedioNotas () {
    let n = parseInt (prompt ("¿Cuántas calificaciones desea ingresar?"));
    let acu = 0;
    let promedio = 0;
    let contador = 0;
    let calificaciones = [];
    for (let i = 0; i < n; i++) {
        calificaciones[i] = parseFloat (prompt(`Ingrese la calificación ${i+1}: `));
        if (calificaciones[i] >= 70){
        acu = acu + calificaciones[i];
        contador ++;
        }
    }
    if (contador > 0) {
        let promedio = acu / contador;
        alert(`Promedio de notas >= 70: ${promedio.toFixed(2)}`);
    } else {
        alert("No hay calificaciones mayores o iguales a 70.");
    }
}
promedioNotas ();