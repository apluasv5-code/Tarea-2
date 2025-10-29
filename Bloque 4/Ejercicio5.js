/*
5. Promedio de números pares e impares
Descripción:
Dada una lista de números, calcular el promedio de los pares y de los impares.
Entrada:
numeros = [2, 5, 8, 9, 4, 7]
Proceso:
Recorrer el arreglo con un ciclo for.
Sumar y contar pares e impares por separado.
Calcular los promedios respectivos.
Salida esperada:
Promedio de pares: 4.67  
Promedio de impares: 7.00
*/
function paresEimpares () {
    let n = parseInt (prompt ("¿Cuántos números desea ingresar?"));
    let pares = 0;
    let impares = 0;
    let acuPares = 0;
    let acuImpares = 0;
    let numero = [];
    for (let i = 0; i < n; i++) {
        numero[i] = parseFloat (prompt (`Ingrese número ${i+1}:`));
        if (numero[i] % 2 == 0 ) {
            pares += numero[i];
            acuPares ++;
        } else {6
            impares += numero[i];
            acuImpares++;
        }
    }
    let promedioPares = pares/acuPares;
    let promedioImpares = impares/acuImpares;
    alert (`Promedio de pares: ${promedioPares.toFixed(2)}`);
    alert (`Promedio de impares: ${promedioImpares.toFixed(2)}`);

}
paresEimpares ();