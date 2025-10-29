/* 
5. Promedio de números pares e impares
Descripción:
Ingresar n números y calcular el promedio de los números pares y de los números impares por separado.
Entrada / Proceso:
Ingresar n.
Leer cada número dentro de un ciclo for.
Acumular por separado los pares (n % 2 == 0) y los impares (n % 2 != 0).
Calcular los promedios respectivos.
Salida esperada:
Ingrese cantidad de números: 6  
Valores: 2, 5, 8, 9, 4, 7  
Promedio de pares: 4.67  
Promedio de impares: 7.00
 */
function paresEimpares () {
    let n = parseInt (prompt ("¿Cuántos números desea ingresar?"));
    let pares = 0;
    let impares = 0;
    let acuPares = 0;
    let acuImpares = 0;
    for (let i = 0; i < n; i++) {
        let numero = parseFloat (prompt (`Ingrese número ${i+1}:`));
        if (numero % 2 == 0 ) {
            pares += numero;
            acuPares ++;
        } else {
            impares += numero;
            acuImpares++;
        }
    }
    let promedioPares = pares/acuPares;
    let promedioImpares = impares/acuImpares;
    alert (`Promedio de pares: ${promedioPares.toFixed(2)}`);
    alert (`Promedio de impares: ${promedioImpares.toFixed(2)}`);

}
paresEimpares ();