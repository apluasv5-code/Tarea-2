/* 
1. Contar caracteres de varias frases publicitarias
Dado un arreglo con frases publicitarias, contar cuántos caracteres tiene cada una.
Entrada:
["La tecnología avanza", "Innovar para crecer", "Calidad garantizada"]
Salida:
"La tecnología avanza" → 19 caracteres  
"Innovar para crecer" → 20 caracteres  
"Calidad garantizada" → 21 caracteres
*/
function contar () {
    let frases = ["La tecnología avanza", "Innovar para crecer", "Calidad garantizada"]

    for (let i = 0; i < frases.length; i++) {
        let frase = frases [i];
        let cantidad = frase.length;
        alert (`"${frase}" → ${cantidad} caracteres`);
    }
}
contar ();
