/*
3. Promedio de edades: mayores vs menores de edad
Descripción:
Dadas las edades de un grupo de personas, obtener el promedio de los mayores de edad (≥ 18 años) y de los menores de edad (< 18 años).
Entrada / Proceso:
Ingresar el número de personas n.
Leer las edades una por una con un ciclo.
Mantener contadores y acumuladores separados para mayores y menores.
Calcular los promedios respectivos.
Salida esperada:
Ingrese número de personas: 5  
Edades: 17, 20, 35, 15, 18  
Promedio de mayores de edad: 24.33  
Promedio de menores de edad: 16.00
*/
function mayoresYmenores () {
    let n = parseInt (prompt ("¿Cuántos números desea ingresar?"));
    let mayores = 0;
    let menores = 0;
    let acuMayores = 0;
    let acuMenores = 0;
    for (let i = 0; i < n; i++) {
        let numero = parseFloat (prompt (`Ingrese número ${i+1}:`));
        if (numero >= 18 ) {
            mayores += numero;
            acuMayores ++;
        } else {
            menores += numero;
            acuMenores++;
        }
    }
    let promedioMayores = mayores/acuMayores;
    let promedioMenores = menores/acuMenores;
    alert (`Promedio de mayores de edad: ${promedioMayores.toFixed(2)}`);
    alert (`Promedio de menores de edad: ${promedioMenores.toFixed(2)}`);

}
mayoresYmenores ();