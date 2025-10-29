/* 
2. Contar apariciones de una vocal en cada título
Dado un arreglo de títulos y una vocal específica, contar cuántas veces aparece esa vocal en cada título.
Entrada:
["Programación avanzada", "Desarrollo web", "Análisis de datos"]
vocal = 'a'
Salida:
"Programación avanzada" → 5 veces la 'a'  
"Desarrollo web" → 1 vez la 'a'  
"Análisis de datos" → 4 veces la 'a'
*/
function contarVocal () {
    let titulos = ["Programación avanzada", "Desarrollo web", "Análisis de datos"];
    
    for (let i = 0; i < titulos.length; i++) {
        let titulo = titulos [i];
        let contar=0;
        for (let c = 0; c < titulo.length; c++) {
            if (titulo [c] === "a" || titulo [c] === "A" || titulo [c] === "á" || titulo [c] === "Á" ) {
            contar ++;
            }
        }
        alert (`"${titulos [i]}" → ${contar} la 'a'`);
    }
}
contarVocal ();
