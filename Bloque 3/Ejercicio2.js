/* 2. Contar cuántos números negativos se ingresan
Descripción:
Ingresar n números y contar cuántos son negativos.
Entrada / Proceso:
Leer n.
Usar un ciclo for o while para pedir los números.
Contar los valores menores a 0.
Salida esperada:
Ingrese cuántos números desea ingresar: 6  
Valores: 3, -5, 0, 7, -1, -8  
Cantidad de negativos: 3
*/
function contar () {
    let n = parseInt (prompt ("¿Cuántos números desea ingresar?"));
    let negativos = 0;

    for (let i = 0; i < n; i++) {
        let numeros = parseFloat (prompt(`Ingrese numero ${i+1}: `));
        if (numeros < 0) {
            negativos ++;
        }
    }
        
    if (negativos > 0) {
        alert(`Cantidad de números negativos: ${negativos}`);
    } else {
        alert("No hay números negativos.");
    
    }
    
}
contar ();