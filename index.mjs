import { input } from './utils.mjs'

const letrasValidas = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ'
const intentosMaximos = 15

function elegirLetraSecreta() {
  let posicion = Math.floor(Math.random() * letrasValidas.length)
  return letrasValidas[posicion]
}

function calcularPuntos(intento) {
    if(intento == 1){
        return 100
    }
    let puntos = 100 - ((intento - 1) * 7)
    
    if(puntos <= 0) {
       return 1
    }
    return puntos
}

function obtenerRango(puntos) {
  if(puntos >= 80){
      return "Adivinador CRACK MASIVO"
  }
  if(puntos >= 60) {
      return "Adivinador PRO"  
  }
  if(puntos >= 40){
    return "Adivinador Noob"
  }
  if(puntos >= 1) {
      return "Adivinador ULTRA NOOB"
  }
  return "No pudiste"
}

async function jugarAlJuego() {
    console.log("\n========================================")
    console.log("     ADIVINA LA LETRA CAPO")
    console.log("========================================\n")
    
    console.log("Las reglas son estas, prestá atención:")
    console.log("- Tenés que adivinar la letra que estoy pensando")
    console.log("- Tenés 15 intentos nomás, después cagaste")  
    console.log("- OJO que 'a' y 'A' son diferentes eh")
    console.log("- No vale la ñ ni la ll \n")
    
    let letraSecreta = elegirLetraSecreta()
    
    let gano = false
    let intentoActual = 0
    let letrasQueYaDijo = []
    
    console.log("Dale elegí una letra... Dale que no tengo todo el día\n")
    
    while(intentoActual < intentosMaximos && gano == false) {
       intentoActual = intentoActual + 1
        
        console.log("------------------------")
        console.log("Intento número " + intentoActual)
        console.log("------------------------")
        
        if(letrasQueYaDijo.length > 0){
            console.log("Ya probaste estas: " + letrasQueYaDijo.join(", "))
        }
        
        let letraDelUsuario = await input("Dale, tirame una letra: ")
        
        if(letraDelUsuario.length != 1) {
            console.log("\nEh amigo, dije UNA letra, no un super texto\n")
            intentoActual = intentoActual - 1
            continue
        }
        
        if(!letrasValidas.includes(letraDelUsuario)) {
            console.log("\nEsa letra no vale maestro, lee las reglas\n")
            intentoActual = intentoActual - 1
            continue
        }
        
        if(letrasQueYaDijo.includes(letraDelUsuario)){
            console.log("\nEsa ya la dijiste capo, despertate\n")
            intentoActual = intentoActual - 1
            continue
        }
        
        letrasQueYaDijo.push(letraDelUsuario)
        
        if(letraDelUsuario == letraSecreta){
            gano = true
            console.log("\n¡¡¡LE PEGASTE GENIO!!!\n")
        }
        else {
            let letraSecretaMinuscula = letraSecreta.toLowerCase()
            let letraUsuarioMinuscula = letraDelUsuario.toLowerCase()
            
            if(letraUsuarioMinuscula < letraSecretaMinuscula) {
                console.log("\nMmmm no... La letra que busco está más adelante en el abecedario")
            }
            else if(letraUsuarioMinuscula > letraSecretaMinuscula) {
                console.log("\nNop... La letra que busco está más atrás en el abecedario")  
            }
            else {
                if(letraDelUsuario == letraDelUsuario.toLowerCase()) {
                    console.log("\nCasi che! Pero la mía es MAYÚSCULA")
                }
                else {
                    console.log("\nCasi che! Pero la mía es minúscula")
                }
            }
            
            let intentosQueLeFaltan = intentosMaximos - intentoActual
            if(intentosQueLeFaltan > 0) {
                console.log("Te quedan " + intentosQueLeFaltan + " intentos\n")
            }
        }
    }
    
    console.log("\n========================================")
    console.log("         RESULTADOS")  
    console.log("========================================\n")
    
    if(gano == true) {
        let puntos = calcularPuntos(intentoActual)
        let rango = obtenerRango(puntos)
        
        console.log("¡Bien ahí! La letra era la '" + letraSecreta + "'")
        console.log("Lo lograste en " + intentoActual + " intento(s)")
        console.log("Tu puntaje: " + puntos + " puntos")
        console.log("Tu rango: " + rango)
        
        if(puntos >= 80){
            console.log("\n¡Sos un crack adivinando!")
        }
        else if(puntos >= 40) {
            console.log("\n¡Bien ahí, no está mal!")
        }
        else {
            console.log("\n¡Por lo menos le pegaste!")
        }
    }
    else {
        console.log("¡Perdiste capo!")
        console.log("La letra era: '" + letraSecreta + "'")
        console.log("Tu puntaje: 0 puntos")  
        console.log("Tu rango: No adivinador")
        console.log("\nMás suerte la próxima...")
    }
    
    console.log("\n========================================\n")
    
    let respuesta = await input("¿Querés jugar de nuevo? (s/n): ")
    if(respuesta.toLowerCase() == 's') {
        await jugarAlJuego()
    }
    else {
        console.log("\nBueno chau, volvé cuando quieras\n")
    }
}

jugarAlJuego().catch(error => {
    console.log("Algo se rompió, maldita sea: " + error)
})