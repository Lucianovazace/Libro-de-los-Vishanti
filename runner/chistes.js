// Diálogos del juego. Edita este archivo libremente.
//
// Cada línea es ['quién', 'texto'], donde quién es 'runner' (Chuy) o 'agent' (Johnson).
// Puedes agregar o borrar líneas; el juego elige una al azar en cada momento:
//   start   -> al empezar (se usan la primera del agente y la segunda de Chuy)
//   taco    -> al juntar tacos
//   stumble -> cuando Chuy choca
//   close   -> cuando el agente está por alcanzarlo
//   escape  -> cuando Chuy se aleja
//   jump / slide -> a veces al saltar o deslizarse
//   random  -> cada tanto, al azar, mientras corren
//   gun     -> aviso cuando el agente va a disparar
//   caught  -> texto de la pantalla final (solo texto, sin quién)
// Ojo: el texto va entre comillas simples; si quieres usar un apóstrofo, escríbelo como \'

export const LINES = {
  start: [
    ['agent', '¡Alto ahí! ¡Muéstrame tus papeles!'],
    ['runner', '¿Papeles? Traigo servilletas del taco, ¿te sirven?'],
  ],
  taco: [
    ['runner', '¡Al pastor! Esto sí es un beneficio laboral.'],
    ['runner', 'Con este taco tengo energía hasta para pagar impuestos... que ya pago, por cierto.'],
    ['runner', 'Uno más y corro hasta Canadá.'],
    ['runner', 'Johnson, ¿quieres uno? Ah no, que tú comes puro sándwich de mayonesa.'],
    ['agent', '¡Deja de comer y entrégate!'],
    ['runner', 'Doble tortilla, doble velocidad.'],
  ],
  stumble: [
    ['agent', '¡Ja! ¡Ya casi eres mío!'],
    ['runner', '¡Ay! ¿Quién deja esto en medio de la calle?'],
    ['agent', 'Mi bono depende de ti, amigo.'],
    ['runner', 'Tranquilo, Johnson, que esta calle la pavimenté yo.'],
  ],
  close: [
    ['agent', '¡Te tengo!'],
    ['runner', 'Eso mismo dijiste el martes.'],
    ['agent', '¡Ríndete! ¡Tengo un formulario para ti!'],
    ['runner', 'Yo crucé un desierto, compa. Esto es un trote.'],
  ],
  escape: [
    ['agent', 'Me entrenaron para perseguir abuelitas, no atletas...'],
    ['runner', '¡Haz cardio, Johnson!'],
    ['agent', '*jadeo* ...esto no estaba en el folleto de reclutamiento...'],
    ['runner', 'Más rápido que tu trámite de asilo, ¿eh?'],
  ],
  jump: [
    ['runner', '¡Este salto es más alto que el muro!'],
    ['runner', '¡Olé!'],
  ],
  slide: [
    ['runner', 'Por abajo, como el sueldo.'],
  ],
  random: [
    ['runner', '¡Me siento como Speedy Gonzalez!'],
    ['runner', 'Estoy yendo a buscar los papeles, ese.'],
    ['runner', 'Busco los frijoles de Mamá Coco.'],
  ],
  gun: [
    ['runner', '¡Tiene un arma!'],
  ],
  caught: [
    'Johnson: "Ahora a llenar 40 formularios..." · Chuy: "Nos vemos la semana que viene, ya me sé el camino."',
    'Johnson: "¡Por fin! ...¿alguien sabe hacer los tacos que él traía?"',
    'Chuy: "Tranqui, Johnson. Mañana te toca correr de nuevo."',
  ],
};
