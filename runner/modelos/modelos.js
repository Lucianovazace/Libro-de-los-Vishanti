// Personajes propios. Poné tus archivos .glb en esta carpeta (runner/modelos/)
// y escribí el nombre del archivo abajo. Si lo dejás en null, se usa el personaje de bloques.
//
//   archivo: nombre del .glb, por ejemplo 'gato.glb'
//   alto:    altura en metros dentro del juego (2 es la altura del personaje actual)
//   girarY:  grados para girarlo si queda mirando para el lado equivocado (0, 90, 180, -90)
//
// Ver LEEME.md en esta carpeta para exportar desde Blender.

export const MODELOS = {
  // El que escapa (hoy Chuy)
  corredor: { archivo: null, alto: 2, girarY: 180 },
  // El que persigue (hoy el agente)
  perseguidor: { archivo: null, alto: 2, girarY: 180 },
};
