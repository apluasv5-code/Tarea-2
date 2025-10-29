/* 1. Promedio de calificaciones mayores a 70
Descripción:
Dadas n calificaciones de estudiantes, calcular el promedio solo de aquellas que sean mayores o iguales a 70.
Entrada / Proceso:
Ingresar la cantidad de calificaciones n.
Leer n notas dentro de un ciclo for.
Acumular y contar solo las notas ≥ 70.
Calcular el promedio correspondiente.
Salida esperada:
Ingrese número de calificaciones: 5  
Notas: 65, 80, 90, 50, 75  
Promedio de notas ≥ 70: 81.67
*/
function promedioNotas () {
    let n = parseInt (prompt ("¿Cuántas calificaciones desea ingresar?"));
    let acu = 0;
    let promedio = 0;
    let contador = 0;
    for (let i = 0; i < n; i++) {
        let calificaciones = parseFloat (prompt(`Ingrese la calificación ${i+1}: `));
        if (calificaciones >= 70){
        acu = acu + calificaciones;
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