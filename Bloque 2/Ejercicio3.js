/*
3. Invertir los nombres de varios productos
Dado un arreglo con nombres de productos, mostrar cada uno invertido.
Entrada:
["Laptop", "Celular", "Tablet"]
Salida:
"Laptop" → "potpaL"  
"Celular" → "raluleC"  
"Tablet" → "telbaT"
*/
function invertir () {
    let nombres = ["Laptop", "Celular", "Tablet"];

    for (let i=0; i < nombres.length; i++) {
        let invertido = "";
        let nombre = nombres [i];
        for (let c = nombre.length-1; c >= 0; c--){
            invertido += nombre [c];
        }
        alert (`"${nombres[i]}" → "${invertido}"`)
    }
}
invertir ();