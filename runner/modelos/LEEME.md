# Personajes propios para La Gran Huida

Podés reemplazar a cualquiera de los dos personajes por un modelo 3D tuyo.

## Pasos

1. Exportá tu personaje desde Blender como **.glb** (ver abajo).
2. Subí el archivo a esta carpeta (`runner/modelos/`). En GitHub: entrá a la carpeta, *Add file → Upload files*.
3. Abrí `modelos.js` y poné el nombre del archivo:

   ```js
   corredor: { archivo: 'gato.glb', alto: 2, girarY: 180 },
   perseguidor: { archivo: 'raton.glb', alto: 1.2, girarY: 180 },
   ```

   - `corredor` es el que escapa y `perseguidor` el que persigue.
   - `alto` es la altura en el juego, en metros (el personaje actual mide 2).
   - Si el archivo no existe o falla, el juego usa el personaje de bloques.

## Cómo armar el modelo en Blender

- **Mirando al frente:** el personaje tiene que mirar hacia la vista *Front* de Blender (tecla `1` del teclado numérico; o sea, mirando hacia -Y). Así el juego lo pone de espaldas a la cámara. Si queda al revés o de costado, cambiá `girarY` a `0`, `90` o `-90`.
- **Pies en el suelo:** no importa el tamaño ni dónde esté; el juego lo escala a la altura de `alto`, lo centra y apoya los pies en la calle.
- **Liviano:** tratá de que el .glb pese menos de 5 MB para que cargue rápido en el celular (pocas caras y texturas de 1024 px o menos).

## Animaciones

Hacelas como *Actions* en Blender. El juego las busca por nombre (mayúsculas no importan):

| Nombre de la acción | Cuándo se usa |
|---|---|
| `correr` (o `run`) | Siempre que corre. Hacela en bucle. Si no hay ninguna con ese nombre, usa la primera animación que encuentre. |
| `saltar` (o `jump`) | Mientras está en el aire. Opcional. |
| `deslizar` (o `slide`) | Mientras se desliza por abajo. Opcional: si no está, el juego inclina el modelo hacia atrás. |

Para que se exporten todas, en el NLA Editor dejá cada acción en su propia pista (*Push Down*) o activá *Fake User* en cada una.

## Exportar

*File → Export → glTF 2.0 (.glb/.gltf)* con estas opciones:

- **Format:** glTF Binary (.glb)
- **Include → Limit to:** Selected Objects (seleccioná el personaje y su armature antes de exportar)
- **Transform → +Y Up:** activado (viene así por defecto)
- **Data → Mesh → Apply Modifiers:** activado
- **Animation:** activado, con *Mode: Actions* para que salga cada acción por separado

Después de subirlo, recargá el juego con Ctrl+F5.
