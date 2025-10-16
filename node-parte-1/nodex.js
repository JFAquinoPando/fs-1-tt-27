console.log("inicio");

const respuesta = await fetch("https://www.nasa.gov/wp-json/wp/v2/posts")
const publicaciones = await respuesta.json()

console.log("intermedio...");


const articulos = publicaciones.map(function (articulo) {
    return {
        "id": articulo.id,
        "url": articulo.guid.rendered,
        "titulo": articulo.title.rendered,
        "resumen": articulo.excerpt.rendered
    }
})


console.log(articulos);
console.log("fin");
