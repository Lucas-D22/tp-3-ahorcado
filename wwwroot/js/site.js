let intentosRestantes = 10;
document.getElementById("intentos").innerHTML = "Intentos restantes: " + intentosRestantes;
let mensaje = document.getElementById("mensaje")
 let vacio = document.getElementById("vacio")
 const aleatorio = document.getElementById("aleatorio")
 for(let i = 0; i < aleatorio.length; i++)
 {
      vacio.innerHTML = vacio + "-"
 }
function adivinarPalabra()
{
 const aleatorio = document.getElementById("aleatorio")
    console.log("ASD")
let mensaje = document.getElementById("mensaje")
 let palabraAdivinada = document.getElementById("palabraAdivinada")
 if(aleatorio == palabraAdivinada)
 {
   mensaje.innerHTML = "Acertaste!!! ganaste el ahorcado"
 }
 else
{
mensaje.innerHTML= "perdiste, la palabra era" + aleatorio
}
}
function adivinarLetra()
{
    
}