/* 
4. Mostrar tablas de multiplicar de varios números
Descripción:
Dada una lista de números, mostrar la tabla de multiplicar del 1 al 10 para cada uno.
Entrada:
numeros = [3, 5]
Proceso:
Ciclo externo: recorrer cada número.
Ciclo interno: multiplicar del 1 al 10.
Salida esperada:
Tabla del 3:
3, 6, 9, 12, 15, 18, 21, 24, 27, 30

Tabla del 5:
5, 10, 15, 20, 25, 30, 35, 40, 45, 50
*/
function tablaMultiplicar() {
    let n = parseInt (prompt ("¿Cuántos números desea ingresar?")); 
    let numero = [];
    for (let i = 0; i < n; i++) {
        numero[i] = parseInt(prompt(`Ingrese número ${i+1}: `));
        let resultado = `Tabla del ${numero[i]}:\n`; 
        
        for (let c = 1; c <= 10; c++) {
            let producto = numero[i] * c;
            resultado += `${numero[i]} × ${c} = ${producto}\n`;
        }
        alert(resultado);
    }
}

tablaMultiplicar();