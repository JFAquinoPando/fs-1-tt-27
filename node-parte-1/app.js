import { default as axios } from "axios";
import { writeFile, readFile } from "node:fs/promises";
import { createServer } from 'node:http';

const contenido = await readFile("datos.json", "utf8")
if (contenido == "") {
    const articulos = await axios
                    .get("https://www.nasa.gov/wp-json/wp/v2/posts")
    const articulosResumen = articulos.data.map(function (articulo) {
        return {
            "id": articulo.id,
            "url": articulo.guid.rendered,
            "titulo": articulo.title.rendered,
            "resumen": articulo.excerpt.rendered
        }
    })
    
    console.log(articulosResumen);
    await writeFile("datos.json", JSON.stringify(articulosResumen), "utf8")
}




const contenido2 = await readFile("datos.json", "utf8")
/* console.log("mostrando información del archivo", contenido2); */



const server = createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'application/json' });
  res.end(contenido2);
});
// starts a simple http server locally on port 3000
server.listen(3000, '127.0.0.1', () => {
  console.log('Escuchando en 127.0.0.1:3000');
});