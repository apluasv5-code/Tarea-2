/* 
3. Invertir un nombre de producto
Entrada: "Laptop"
Salida: "potpaL"
 */
function invertirTexto () {
    let texto = prompt ("Ingrese texto: ").trim ();
    let invertir = "";

    for (let i = texto.length-1; i >= 0; i++) {
        invertir += texto [i];
    }
    alert (invertir);
}
invertirTexto ();