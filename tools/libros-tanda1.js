// Cierre de la tanda 1 de Libros (22/12/2026): portadas y títulos en español verificados en Buscalibre AR.
// Uso: node tools/libros-tanda1.js   (edita script.js y libros-autores.js)
const fs = require('fs');
const path = require('path');
const raiz = path.join(__dirname, '..');
let js = fs.readFileSync(path.join(raiz, 'script.js'), 'utf8');
let pop = fs.readFileSync(path.join(raiz, 'libros-autores.js'), 'utf8');

const B = 'https://images.cdn';
// [título viejo completo, título nuevo completo, clave vieja popularidad, clave nueva, portada, editorial nueva|null]
const cambios = [
  ['Stephen King (1978): Ronda nocturna', 'Stephen King (1978): El umbral de la noche', 'Ronda nocturna', 'El umbral de la noche', B + '2.buscalibre.com/fit-in/400x400/bd/c3/bdc3eb2285ab31371ef221674d769200.jpg', null],
  ['Stephen King (1998): Bag of Bones', 'Stephen King (1998): Un saco de huesos', 'Bag of Bones', 'Un saco de huesos', 'https://image.cdn0.buscalibre.com/5b5ac5be17e4737d388b4569.__RS400x400__.jpg', null],
  ['Stephen King (2021): Más tarde', 'Stephen King (2021): Después', 'Más tarde', 'Después', B + '2.buscalibre.com/fit-in/400x400/5f/91/5f91c91aa73814efb4d3a3a0816bd3ad.jpg', null],
  ['George R. R. Martin (1981): Windhaven (con Lisa Tuttle)', 'George R. R. Martin (1981): Windhaven (novela gráfica, con Lisa Tuttle)', 'Windhaven (con Lisa Tuttle)', 'Windhaven (novela gráfica, con Lisa Tuttle)', B + '1.buscalibre.com/fit-in/400x400/49/d1/49d16bdbe04fe76f5f8fd462faacb73c.jpg', 'planeta'],
  ['George R. R. Martin (1985): Portraits of His Children', 'George R. R. Martin (1985): Retratos de sus hijos', 'Portraits of His Children', 'Retratos de sus hijos', B + '1.buscalibre.com/fit-in/400x400/b1/5a/b15acdb94fd92c6e57a3058a76ea042c.jpg', null],
  ["George R. R. Martin (2007): Hunter's Run (con Gardner Dozois y Daniel Abraham)", 'George R. R. Martin (2007): La huida del cazador (con Gardner Dozois y Daniel Abraham)', "Hunter's Run (con Gardner Dozois y Daniel Abraham)", 'La huida del cazador (con Gardner Dozois y Daniel Abraham)', B + '2.buscalibre.com/fit-in/400x400/9a/bc/9abc5c9d370dd00cf76ae6896442207f.jpg', null],
];

for (const [viejo, nuevo, kViejo, kNuevo, poster, editorial] of cambios) {
  const re = new RegExp('(\\{ titulo: ")' + viejo.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '(", categoria: "libros", editorial: ")([a-z-]+)(", tipo: "Libro", poster: ")[^"]*(")');
  if (!re.test(js)) throw new Error('No encontrado en script.js: ' + viejo);
  js = js.replace(re, (m, a, b, ed, c, d) => a + nuevo + b + (editorial || ed) + c + poster + d);
  const rk = new RegExp('"' + kViejo.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '":');
  if (!rk.test(pop)) throw new Error('No encontrado en popularidad: ' + kViejo);
  pop = pop.replace(rk, '"' + kNuevo + '":');
}

// Entradas nuevas: Strike 3 y 4, Maldiciones y mitos, La profecía del rayo y las estrellas
function insertarDespues(tituloPrevio, linea) {
  const idx = js.indexOf('{ titulo: "' + tituloPrevio + '"');
  if (idx < 0) throw new Error('No encontrado: ' + tituloPrevio);
  const fin = js.indexOf('\n', idx);
  js = js.slice(0, fin + 1) + linea + '\n' + js.slice(fin + 1);
}
const e = (t, ed, p) => `    { titulo: "${t}", categoria: "libros", editorial: "${ed}", tipo: "Libro", poster: "${p}" },`;
insertarDespues('J.K. Rowling (2014): El gusano de seda (Robert Galbraith)',
  e('J.K. Rowling (2015): El oficio del mal (Robert Galbraith)', 'salamandra', B + '3.buscalibre.com/fit-in/400x400/42/72/4272e1918055304be3e27ed1dd45626c.jpg') + '\n' +
  e('J.K. Rowling (2018): Blanco letal (Robert Galbraith)', 'salamandra', B + '3.buscalibre.com/fit-in/400x400/68/09/6809565cac47e38a454a2ed068debad4.jpg'));
insertarDespues('Rick Riordan (2020): La maldición del Campamento Júpiter',
  e('Rick Riordan (2021): Maldiciones y mitos', 'montena', B + '1.buscalibre.com/fit-in/400x400/5f/af/5fafa6b68ea27dd3b07da72bf6da0afe.jpg') + '\n' +
  e('Rick Riordan (2023): La profecía del rayo y las estrellas (Nico di Angelo 1)', 'montena', B + '3.buscalibre.com/fit-in/400x400/0f/d5/0fd5e3b7477f4f50499d7988068c5675.jpg'));

// Popularidad (calificaciones Goodreads, 22/12/2026)
pop = pop.replace('"La tumba veloz (Robert Galbraith)": 120916', '"La tumba veloz (Robert Galbraith)": 120916,\n            "El oficio del mal (Robert Galbraith)": 237862,\n            "Blanco letal (Robert Galbraith)": 194810');
pop = pop.replace('"La corte de la muerte (Nico di Angelo 2)": 13798', '"La corte de la muerte (Nico di Angelo 2)": 13798,\n            "Maldiciones y mitos": 2104,\n            "La profecía del rayo y las estrellas (Nico di Angelo 1)": 73470');

fs.writeFileSync(path.join(raiz, 'script.js'), js);
fs.writeFileSync(path.join(raiz, 'libros-autores.js'), pop);
console.log('ok');
