// ============================================================
// STARFIRE (Koriand'r; DC) - RUN EN USA. Usa construirEntradasRun() de flash-data.js (cargar después).
// Los títulos generados (nombre + numero) son claves del progreso del usuario: NO renombrar una vez publicados.
// Antes de cargar se chequeó título por título contra listaMedia y todos los *-data.js: no había nada de la serie propia de Starfire cargado.
// NO SE DUPLICA lo ya cargado: Tales of the New Teen Titans #1-4 (1982) está en teen-titans-data.js; Red Hood and the Outlaws (Starfire, 2011-15)
// en red-hood-data.js y Justice League Odyssey (2018-20) en justice-league-data.js.
// Cargado (Whakoom: existencia, numeración y portadas), orden de publicación:
//   Starfire Vol. 1 (1976-77, Mike Grell / Doc Dorn, la princesa guerrera "Starfire" de Mike Grell; no es Koriand'r) #1-8;
//   Starfire Vol. 2 (2015-16, Amanda Conner / Jimmy Palmiotti, DC You) #1-12;
//   Teen Titans: Starfire (2024, novela gráfica original de Kami Garcia / Gabriel Picolo, DC Ink) 1 tomo.
// Criterio de complemento: la serie propia de Koriand'r son solo 12 números; se sumó la novela gráfica original de 2024 (hermana de Teen Titans: Raven,
// que ya está en eventos-dc-data.js) por ser una obra propia del personaje y no estar en ningún run.
// NO CARGADO: no existe un "Starfire Vol. 3 / Dawn of DC" en Whakoom (el pedido lo mencionaba; no hay serie 2024 de Starfire, solo la novela gráfica).
// Tomos (Starfire: Welcome Home, Starfire by Conner and Palmiotti Complete Collection, I Am Not Starfire) no se cargan.
// Eras: Vol. 1 = pre-crisis; Vol. 2 (DC You, 2015-16) = nuevos-52 (criterio de los otros runs 2015-16); novela gráfica = dawn-of-dc.
// Alias: ambos volúmenes usan el alias por defecto ("Starfire", desambiguado por año); la novela gráfica va soloNombre.
// Fuentes: Whakoom (portadas y numeración), Wikipedia / Comic Vine, dic. 2026.
// ============================================================
const STARFIRE_PORTADAS = {
    "sf-v1": {"#1":"05/02/e3cc2c7fde774b1fa896442b2161585a","#2":"01/22/1086622b562e4490bdef9d69b9e158a6","#3":"07/0a/33436b2ed4cc4f25a3d710e1d09451d8","#4":"29/25/5a04822bae30451785f695453cd6fe29","#5":"05/02/05d62b683cf74e869d2981566d460cc1","#6":"12/3c/3ff877d977564893832ce8986b2fedc9","#7":"0d/3a/86b23a0caeff42aaae307060391ca480","#8":"1c/26/20fd27e4bd634ef49772d1448598ad60"},
    "sf-v2": {"#1":"17/14/620f895a924647918986ca5d4ace60e3","#2":"21/03/a0aaacc078ed4180a0bde01d362658d0","#3":"2e/0d/e818c1f177d14fe8ba062c261d998c9c","#4":"2e/31/441ceeef7d68473cbae4859a53c74eec","#5":"23/05/0a1591da06034ee699da24e5065b1ca3","#6":"15/1e/9e19c8e8f9254abcb1745a1027fc4cb8","#7":"04/2c/98ea68068d2c404bb74276af43db8c03","#8":"2b/05/f9706e84812045489e103cc7d33e0bf3","#9":"11/05/7429579ffb424b97a4d2a00264d93ca5","#10":"23/00/ecce25cc43ee4271b411a868b06c0348","#11":"22/13/600df702c00b423fb5e2515a0dec0c8e","#12":"30/08/0a99c305d3dc4e5784dd7107b3808751"},
    "sf-ogn": {"#1":"0b/1b/9b17044ffbaf4a01b0547413a4291aea"}
};
const STARFIRE_SERIES = [
    { vol: "sf-v1", nombre: "Starfire Vol. 1", anios: "1976-1977", era: "pre-crisis", rangos: [[1, 8]], verificado: true },
    { vol: "sf-v2", nombre: "Starfire Vol. 2", anios: "2015-2016", era: "nuevos-52", rangos: [[1, 12]], verificado: true },
    { vol: "sf-ogn", nombre: "Teen Titans: Starfire", anios: "2024", era: "dawn-of-dc", rangos: [[1, 1]], unico: true, soloNombre: true, verificado: false },
];
STARFIRE_SERIES.forEach(s => { s.portadas = STARFIRE_PORTADAS[s.vol]; });
const STARFIRE_ENTRADAS = construirEntradasRun(STARFIRE_SERIES, "starfire-run-usa");
poblarBotonesVolumenRun("starfire-run-usa", STARFIRE_SERIES);
