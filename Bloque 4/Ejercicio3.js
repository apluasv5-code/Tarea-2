/* 
3. Promedio de edades: mayores vs menores de edad
Descripción:
Dada una lista con edades de personas, obtener el promedio de los mayores de edad (≥ 18) y de los menores de edad (< 18).
Entrada:
edades = [17, 20, 35, 15, 18]
Proceso:
Recorrer la lista con un ciclo for.
Separar acumuladores y contadores para mayores y menores.
Calcular los promedios correspondientes.
Salida esperada:
Promedio de mayores de edad: 24.33  
Promedio de menores de edad: 16.00
*/
function mayoresYmenores () {
    let n = parseInt (prompt ("¿Cuántos números desea ingresar?"));
    let mayores = 0;
    let menores = 0;
    let acuMayores = 0;
    let acuMenores = 0;
    let numero = [];
    for (let i = 0; i < n; i++) {
        numero[i] = parseFloat (prompt (`Ingrese número ${i+1}:`));
        if (numero[i] >= 18 ) {
            mayores += numero[i];
            acuMayores ++;
        } else {
            menores += numero[i];
            acuMenores++;
        }
    }
    let promedioMayores = mayores/acuMayores;
    let promedioMenores = menores/acuMenores;
    alert (`Promedio de mayores de edad: ${promedioMayores.toFixed(2)}`);
    alert (`Promedio de menores de edad: ${promedioMenores.toFixed(2)}`);

}
mayoresYmenores ();