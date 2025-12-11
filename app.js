import PromptSync from "prompt-sync";
const prompt = PromptSync()


  let numero1 = parseInt(prompt("Ingrese el numero 1: "));
  let numero2 = parseInt(prompt("Ingrese el numero 2: "));
  console.log("menu");
  console.log("1. suma");
  console.log("2. resta");
  console.log("3. multiplicacion");
  console.log("4. division");
  let opcion = parseInt(prompt("Seleccione una de las operaciones a realizar con los dos numeros: "));
  
  function validar(numero1, numero2, opcion)  {
    return new Promise((resolve, reject) => {
      if (isNaN(numero1) || isNaN(numero2)) {
        reject(new Error("Los datos ingresados no son numeros"));
      }
      if (opcion == 4 && numero2 == 0) {
        reject (new Error("La division por cero no se puede realizar"));

      }
      if (opcion !== 1 && opcion !== 2 && opcion !== 3 && opcion !== 4) {
        reject (new Error("La operacion seleccionada no es valida"));
      }
      let respuesta;
      switch (opcion) {
        case 1:
          respuesta = numero1 + numero2
          console.log(`El resultado de la suma es: ${respuesta}`);
          break;
        case 2:
          respuesta = numero1 - numero2
          console.log(`El resultado de la resta es: ${respuesta}`);
          break;
        case 3:
          respuesta = numero1 * numero2
          console.log(`El resultado de la multiplicacion es: ${respuesta}`);
          break;
        case 4:
          respuesta = numero1 / numero2
          console.log(`El resultado de la division es: ${respuesta}`);
          break;
      }
      resolve(respuesta)

})

  };
async function respuesta() {
  try {
    let a = await validar(numero1, numero2, opcion)
    console.log(a);
    //   .then((a) => {
    //     console.log(a);
    //   })
    //   .catch((e) => {
    //   console.log(e);
    // })
  } catch (error) {
    console.error("Error."+ error.message)
  }
}
respuesta();
