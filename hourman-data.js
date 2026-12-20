// ============================================================
// HOURMAN (Rex Tyler / Rick Tyler / Matthew Tyler; DC) - RUN EN USA. Usa construirEntradasRun() de flash-data.js (cargar después).
// Los títulos generados (nombre + numero) son claves del progreso del usuario: NO renombrar una vez publicados.
// Antes de cargar se chequeó título por título contra listaMedia y todos los *-data.js: no había nada de Hourman cargado
// (ni Adventure Comics #48-83, ni Sandman Mystery Theatre; JSA Classified ya está completo en jsa-data.js y no se repite).
// Cargado (Whakoom: existencia, numeración y portadas; fechas DCU Guide), orden de publicación:
//   Adventure Comics #48-83 (1940-43; primera aparición de Hourman, Rex Tyler, desde el #48; DCU Guide lo lista en cada número hasta el #83, febrero 1943);
//   Sandman Mystery Theatre #29-32 (1995; arco "The Hourman", Rex Tyler);
//   Hourman (1999-2001, Tom Peyer / Rags Morales; Rick Tyler) #1-25 (abril 1999 - abril 2001). La serie propia no tuvo Annual (Whakoom no lo lista).
// CRITERIO DE COMPLEMENTO: la serie propia es chica (25 números), así que se sumaron los arcos de Hourman no cargados en ningún run:
//   el feature de Adventure Comics #48-83 y el arco de Sandman Mystery Theatre #29-32 (Whakoom titula los cuatro "The Hourman"; DCU Guide: aparece en #29-32).
// NO CARGADO: apariciones de Hourman en JLA #12 (Matthew Tyler), Starman Vol. 2 #77-79, JSA, JSA: Strange Adventures, JSA All-Stars, Cry for Justice, etc. (no son su serie);
// JSA: Classified #17-18 ya está en jsa-data.js; tomos (Showcase Presents, Hourman: Time Heroes) y miniseries nuevas: no hay ninguna confirmada en Whakoom/DCU Guide.
// Alias: Hourman usa el alias por defecto ("Hourman", desambiguado por año); Adventure Comics (Hourman) usa el alias por defecto ("Adventure Comics", desambiguado por año y por números);
// Sandman Mystery Theatre va soloNombre.
// Eras: Adventure = pre-crisis; Sandman Mystery Theatre y Hourman 1999 = post-crisis.
// Fuentes: Whakoom (portadas y numeración), DCU Guide (Hourman Title Index y Hourman (Rex Tyler) Chronology), dic. 2026.
// ============================================================
const HOURMAN_PORTADAS = {
    "hm-adv": {"#48":"0c/2f/63c78397b2a84f7cbf669d2d5b66d1ed","#49":"1a/3c/bb08011f0d6445f6a5cb69ffacdb5bec","#50":"1a/36/b1f93952e3a54db1bc5829fd43657e5e","#51":"2a/2f/54f81b020ca74bf78dde3d42b2358fb7","#52":"11/2d/b306333c34514227a393be97a63bde06","#53":"05/18/e00b05f6899646a18241494451a0e1ef","#54":"19/21/8119d95e5a324cf38776ac6b9bb35bad","#55":"32/3c/5cdd1e46fcc04ad6ba388fc97e5a4d77","#56":"2d/09/1b4ad62df50d4436bd8f4dfbaf3d1558","#57":"08/0e/7eeeedc7b4f64eee9b44f69eb6d6330f","#58":"3f/2c/b553fb7c608546bfbaa25c592b0d72e7","#59":"0f/34/727742ed711846ac9f8e8453bf460ff3","#60":"0f/08/79a70fc204aa4e559ddbeb8296599f44","#61":"08/39/558cf5ed07db4a47bd5fb545bc559953","#62":"22/18/0284edb763b14dcd97833bd4bb97afc1","#63":"3f/39/d794c12479af4bfa927e469632939d0c","#64":"29/37/84030d3a59274511b6151d3b622e01ba","#65":"3d/28/bb003138773c49ebb63c5046dd61e64f","#66":"1b/02/98ccfc50fc6148f099d5ef4684540b3b","#67":"34/12/5a372d862cc544238cb32c4baa607793","#68":"1d/15/2f192850c1444564aeebf02f2549242e","#69":"17/2c/169cb87c10c54fe9bdbb401bee8a797c","#70":"17/20/982c7746e0d6425eabe8b40372e5aade","#71":"25/25/81f3f7f2a9674c848b14424d745c6796","#72":"18/26/9dbb81fb642a4bde99363dff8b86b903","#73":"18/2c/9275728f9dfb4d5c8ac0fa1e22ea1899","#74":"2b/25/14b565d63cc2409badb1f37784a9c0ff","#75":"3e/2d/4e885dbf29a547afb8239ef466ca4372","#76":"23/3d/8a95560ba0464e9696ed82662f76a0d5","#77":"0f/28/a44e2696357e4735957b740432c1b8fc","#78":"05/01/17c9e6b7a8df4009890d9bbd13d8959e","#79":"2e/12/ab414a69f2744c20a121e67126e2f45f","#80":"27/12/972a2408c3ce4342ba483cac0af055d9","#81":"15/07/6905296964594ec3a6aee7bb4ba89f0b","#82":"09/06/4b1098d4157d48de8a9948f6477bdc66","#83":"01/03/ffc924969fb34573b9f28880fcf2786c"},
    "hm-smt": {"#29":"10/1a/e3fd5716c5784739b387c7ef6eef7b02","#30":"33/1b/8877fa86665d4bd79ca31c36b90d16dc","#31":"00/3c/b37aa5712545437e9ab358d5858ae93a","#32":"1c/39/6303f9201c7141ca92ddd94b10637461"},
    "hm-v1": {"#1":"04/2c/4709c3b8ff284ba288ffb2c51bca1c54","#2":"06/38/dc02e7156ff2407e97f342cd3801ffd7","#3":"13/3d/896e86be68694e5a954f2ca56862f01f","#4":"2a/2a/7423dc4932bd426dbfceb0d4db50a123","#5":"30/05/1ee46e862af34c49a4838fece1198c51","#6":"0e/0e/697ee98730e942c0a32c4c390b1daea9","#7":"25/04/045353de81964ad197976cc57dd154d1","#8":"3d/0c/313e65dd431741af967c7f261018a387","#9":"32/05/e12937338bbb4639aba143d240eb48f9","#10":"2d/0a/4402ce39143544419f88084a73248170","#11":"18/3e/49d29530798a4a0a88fffd363c6b4b7e","#12":"14/24/298853e4df9c4a01a4800611e7523008","#13":"02/39/98ae9c75fde141018b844fa0d1018ee9","#14":"3c/1e/a10bbaeb39ed48349319f36c14983035","#15":"1c/3c/fa301e57c2cf4b6bb68522064e6afc1f","#16":"07/20/a7dcad85a08f460896052db63f488739","#17":"1e/03/62cb0b283cb84c489ebf3a71dbe848fe","#18":"1a/37/ecf2c978990445e4ac0c32778638f386","#19":"0b/39/793788dfccb44518bb0730152dbeb1a9","#20":"28/3c/e5a198c505294e9db477518a5f8f9006","#21":"0b/2c/94b5e1bbb89e48c291d9d6432e799204","#22":"05/35/8357e658777b42cbb3c78a2f7ee3d59b","#23":"1d/34/9dedd358d09f4ce79abdfb612f23fc00","#24":"17/11/c81b5818b0f04be9a98da0f2167f1114","#25":"15/1d/34533683b61841c1949448d91d7eb73e"}
};
const HOURMAN_SERIES = [
    { vol: "hm-adv", nombre: "Adventure Comics (Hourman)", anios: "1940-1943", era: "pre-crisis", rangos: [[48, 83]], verificado: false },
    { vol: "hm-smt", nombre: "Sandman Mystery Theatre", anios: "1995", era: "post-crisis", rangos: [[29, 32]], soloNombre: true, verificado: true },
    { vol: "hm-v1", nombre: "Hourman", anios: "1999-2001", era: "post-crisis", rangos: [[1, 25]], verificado: true },
];
HOURMAN_SERIES.forEach(s => { s.portadas = HOURMAN_PORTADAS[s.vol]; });
const HOURMAN_ENTRADAS = construirEntradasRun(HOURMAN_SERIES, "hourman-run-usa");
poblarBotonesVolumenRun("hourman-run-usa", HOURMAN_SERIES);
