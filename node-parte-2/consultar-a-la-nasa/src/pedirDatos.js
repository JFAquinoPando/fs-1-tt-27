import mia from "axios";

export async function datosDeNasa(){
    const resultado = await mia.get("http://127.0.0.1:3000/nasa")
    return resultado.data
}



