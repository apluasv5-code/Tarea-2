/* 
2. Contar números negativos en una lista
Descripción:
Dada una lista de números, contar cuántos son negativos.
Entrada:
numeros = [3, -5, 0, 7, -1, -8]
Proceso:
Usar un ciclo for para recorrer la lista.
Contar los valores menores a 0.
Salida esperada:
Cantidad de números negativos: 3
*/
function contar () {
    let n = parseInt (prompt ("¿Cuántos números desea ingresar?"));
    let negativos = 0;
    let numeros = [];
    for (let i = 0; i < n; i++) {
        numeros[i] = parseFloat (prompt(`Ingrese numero ${i+1}: `));
        if (numeros[i] < 0) {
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