const express = require("express");
const app = express();

//función que simula el proceso Sincrono

function esperarSincrono(ms) {
    const inicio = Date.now();
    //bucle "ocupado" hasta alcanzar el tiempo solicitado
    while (Date.now() - inicio < ms) {
        //no hacemos nada; solo consumimos CPU
    }
}

//función que simula esperar Asincrono

function esperarAsincrono(ms) {
    return new Promise((resolver) => {
        setTimeout(() => resolver(), ms);
    });
}

//protocolo HTTP
//tipo: GET, POST, PUT, DELETE
//GET http://localhost:3000

app.get("/", (req, res) => {
    res.send("Hola mundo, viva la marijuana amen");
})

//API que llama a la funcion esperarasincrona
//el signo de interrogacion especifica un parametro
//GET http://localhost:3000/sincrona?ms=2000
app.get("/sincrona", (req, res) => {
    //leer el tiempo en ms dedsde la query; si no envian usamnos 2000 ms
    //obtenemos el parametro ms de la URL
    //si recepta un valor lo capta, y si ese valo no es el que deberia, lo convierte a 2000
    const ms = Number(req.query.ms ?? 2000);
    const t0 = Date.now();
    esperarSincrono(ms); //BLOQUEO pq es sincrono, solo una petición a la vez
    const transcurrido = Date.now() - t0; // captura el tiempo transcurrido 
    res.json({
        endpoint: "/sincrona",
        descriptcion: "Simulación SINCRONA: bloquea el servidor el tiempo indicado en la solicitud",
        solicitudms: ms,
        transcurrido_ms: transcurrido,
        nota: "Mientras esto se ejecuta, otras peticiones deben esperar, Prueba llamar a a la raiz (/) en otra pestaña del navegador para comprobarlo"
    });

})

//API que llama a la funcion esperarAsincrono
//GET http://localhost:3000/asincrona?ms=2000
//las palabras reservadas ASYNC y AWAIT para asincrona
app.get("/asincrona", async (req, res) => { 
    const ms = Number(req.query.ms ?? 2000); //si esta variable no trae nada le asigna por defecto 2000
    const t0 = Date.now();
    await esperarAsincrono(ms); //no bloquea el servidor, permite atender otras peticiones
    const transcurrido = Date.now() - t0; // captura el tiempo transcurrido 
res.json({
        endpoint: "/asincrona",
        descriptcion: "Simulación ASINCRONA: No bloquea el servidor el tiempo indicado en la solicitud",
        solicitudms: ms,
        transcurrido_ms: transcurrido,
        nota: "Mientras esto se ejecuta, otras peticiones pueden ejecutarse, Prueba llamar a a la raiz (/) en otra pestaña del navegador para comprobarlo"
    });

})

//declaramos el puerto que vamos a usar
const PORT = 3000

//levantar el servicio
app.listen(PORT, () => {
    console.log(`El servidor se corre en http://localhost:${PORT}`)
})