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
//
// Hay un bloque por modo: LINES (Mexicano), LINES_DINERO (Dinero) y LINES_PIBE (Pibe).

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

// ---------- Modo Dinero ----------
// Mismo formato que arriba. Acá 'runner' es Don Billete (el disfrazado de plata)
// y 'agent' es el Recaudador de impuestos. "taco" es cuando junta monedas.
export const LINES_DINERO = {
  start: [
    ['agent', '¡Alto! ¡Usted no declaró ese disfraz!'],
    ['runner', 'Es de cotillón, jefe. ¡No tiene valor fiscal!'],
  ],
  taco: [
    ['runner', '¡Monedita! Esta no la ve el fisco.'],
    ['runner', 'Una más y me compro... con la inflación, nada.'],
    ['agent', '¡Eso tiene que tributar!'],
    ['runner', 'Ahorro para la jubilación. O sea, para un café.'],
    ['agent', '¡El 35 % de esa moneda es mío!'],
  ],
  stumble: [
    ['agent', '¡Je! ¡Vamos con el embargo!'],
    ['runner', '¡Ay! Perdí valor, como siempre.'],
    ['agent', 'Tropezar no lo exime de la multa.'],
  ],
  close: [
    ['agent', '¡Tengo un formulario con su nombre!'],
    ['runner', '¡Me dijo mi contador que corra!'],
    ['agent', '¡Firme acá, acá y acá!'],
  ],
  escape: [
    ['agent', '*jadeo* ...esto no lo cubre el viático...'],
    ['runner', '¡La plata vuela, recaudador!'],
    ['agent', 'Lo voy a encontrar... en la próxima moratoria.'],
  ],
  jump: [
    ['runner', '¡Subo como el dólar!'],
    ['runner', '¡Hip, hip, hiperinflación!'],
  ],
  slide: [
    ['runner', 'Por abajo, como los sueldos.'],
  ],
  random: [
    ['runner', '¿Sabe cuánto valgo? Cada día menos.'],
    ['agent', 'Correr no es deducible, ¿eh?'],
    ['runner', '¡Soy un billete de cien corriendo un maratón!'],
  ],
  gun: [
    ['runner', '¡Cuidado, tira multas!'],
  ],
  caught: [
    'Recaudador: "Queda embargado." · Don Billete: "Por lo menos me dan un recibo, ¿no?"',
    'Recaudador: "Ahora vamos a ver esos intereses punitorios..."',
    'Don Billete: "Tranquilo, el año que viene valgo la mitad."',
  ],
};

// ---------- Modo Pibe ----------
// 'runner' es Nico (el pibe de la gorra y la mochila) y 'agent' es el Señor Naranja.
// "taco" es cuando junta estrellas.
export const LINES_PIBE = {
  start: [
    ['agent', '¡Esa pared la pintaste vos! ¡Tremendo crimen, el peor de la historia!'],
    ['runner', '¡Era un dibujo de usted, señor! ¡Le puse más pelo!'],
  ],
  taco: [
    ['runner', '¡Estrellita! Ya tengo más que su hotel.'],
    ['agent', '¡Esas estrellas son mías! ¡Todas! ¡Las mejores estrellas!'],
    ['runner', 'Una más y me compro una gorra que no diga nada.'],
    ['agent', '¡Le pongo un arancel del 200 % a cada estrella!'],
  ],
  stumble: [
    ['agent', '¡Ja! ¡Nadie tropieza mejor que vos, nadie!'],
    ['runner', '¡Ay! ¿Quién puso esto? ¿Fue usted?'],
    ['agent', 'Muy triste. Muy, muy triste. Para vos.'],
  ],
  close: [
    ['agent', '¡Te tengo! ¡Va a ser hermoso, la mejor atrapada!'],
    ['runner', '¡Mi mamá dice que no hable con señores naranjas!'],
    ['agent', '¡Nadie corre más rápido que yo, lo dice todo el mundo!'],
  ],
  escape: [
    ['agent', '*jadeo* ...esto es fake news... yo voy ganando...'],
    ['runner', '¡Chau, señor! ¡Póngase protector solar!'],
    ['agent', '¡Voy a construir un muro y vos lo vas a pagar!'],
  ],
  jump: [
    ['runner', '¡Wiii!'],
    ['runner', '¡Más alto que su peinado!'],
  ],
  slide: [
    ['runner', '¡Por abajo, como en el recreo!'],
  ],
  random: [
    ['agent', '¡Esta persecución tiene el mejor rating de la historia!'],
    ['runner', '¿Usted es de verdad ese color o es un filtro?'],
    ['agent', '¡Tengo los mejores zapatos para correr! Me aprietan.'],
  ],
  gun: [
    ['runner', '¡Cuidado, tira aranceles!'],
  ],
  caught: [
    'Señor Naranja: "¡Gané! ¡Gané por muchísimo!" · Nico: "Fue un empate y usted lo sabe."',
    'Señor Naranja: "Ahora vas a limpiar esa pared. Y la mía, que es más grande."',
    'Nico: "Mañana pinto otra. Con más naranja."',
  ],
};
