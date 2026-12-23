export const forms = ["4-3-3", "4-4-2", "4-2-3-1", "3-5-2", "3-4-3", "5-3-2"];
const make = (name, code, colors, shirt, shorts, socks, trim, data) => ({
  name,
  code,
  colors,
  shirt,
  shorts,
  socks,
  trim,
  form: 0,
  mind: 1,
  list: data
    .trim()
    .split(/\s*\|\s*/)
    .map((s) => {
      let [n, r, v, ...rest] = s.split(" ");
      return { n: +n, r, v: +v, name: rest.join(" ") };
    }),
});
// Shirts: pattern 0 plain, 1 stripes, 2 halves. `away` is worn when colours clash.
const club = (team, kit) => Object.assign(team, kit, { club: true });
export const teams = [
  make(
    "Italia",
    "ITA",
    "90deg,#00975a 33%,white 33% 67%,#e12840 67%",
    "#0860ed",
    "#f6f7ff",
    "#0958da",
    "#ffda7f",
    `
1 POR 91 Donnarumma|3 TS 86 Dimarco|23 DC 89 Bastoni|5 DC 84 Calafiori|2 TD 81 Palestra|8 CC 86 Tonali|6 MED 81 Ricci|18 CC 87 Barella|11 AS 79 Cambiaghi|9 ATT 82 Scamacca|10 AD 81 Zaniolo|
12 POR 84 Carnesecchi|21 POR 83 Vicario|13 DC 77 Ahanor|4 DC 80 Gatti|14 DC 77 Ghilardi|15 TD 81 Kayode|24 DC 74 Palma|19 DC 83 Scalvini|25 CC 75 Cassano|26 CC 78 Doumbia|7 CC 81 Fagioli|16 CC 82 Frattesi|27 CC 73 Lontani|20 CC 80 Pisilli|28 MED 75 Romano|29 AS 76 Cissé|22 ATT 81 P. Esposito|17 ATT 79 S. Esposito|30 AS 77 Koleosho|31 TRQ 77 Liberali|32 AD 79 Vergara`,
  ),
  make(
    "Francia",
    "FRA",
    "90deg,#153f97 33%,white 33% 67%,#ec2645 67%",
    "#101d52",
    "#17295c",
    "#e12639",
    "#f7ca60",
    `
16 POR 88 Maignan|3 TS 80 Truffert|4 DC 88 Upamecano|15 DC 86 Konaté|2 TD 83 Gusto|6 CC 85 Camavinga|8 MED 87 Tchouaméni|18 TRQ 86 Cherki|20 AS 85 Barcola|10 ATT 93 Mbappé|11 AD 90 Olise|
1 POR 79 Risser|23 POR 80 Restes|12 TS 78 Diouf|5 DC 80 Jacquet|21 TD 82 Kalulu|17 DC 82 Yoro|13 CC 79 Da Cunha|14 CC 83 Rabiot|19 CC 84 Zaïre-Emery|7 AD 87 Doué|9 ATT 85 Thuram|22 ATT 78 Pagis`,
  ),
  make(
    "Spagna",
    "ESP",
    "0deg,#c61528 25%,#ffca19 25% 75%,#c61528 75%",
    "#e0192b",
    "#112451",
    "#d11525",
    "#ffd239",
    `
23 POR 86 Unai Simón|24 TS 85 Cucurella|4 DC 85 Cubarsí|5 DC 86 Huijsen|2 TD 84 Porro|20 CC 89 Pedri|18 MED 87 Zubimendi|8 CC 85 Fabián Ruiz|17 AS 86 N. Williams|21 ATT 84 Oyarzabal|10 AD 93 Yamal|
1 POR 87 Raya|13 POR 84 Joan Garcia|26 POR 80 Valles|14 DC 82 Laporte|3 TD 80 Pubill|12 DC 79 J. Ramón|6 TS 85 Grimaldo|15 CC 84 Merino|11 TRQ 84 Fermín|16 CC 83 Baena|25 CC 83 Barrios|27 MED 80 Roca|7 ATT 84 Ferran Torres|9 ATT 79 R. Fernández|19 AS 81 Barrenetxea|22 AD 81 Yeremy Pino`,
  ),
  make(
    "Germania",
    "GER",
    "0deg,#ffc12b 33%,#da1929 33% 67%,#111 67%",
    "#f4f6fb",
    "#121926",
    "#f4f6fb",
    "#1b2029",
    `
1 POR 85 Ter Stegen|18 TS 82 Mittelstädt|15 DC 86 Schlotterbeck|4 DC 85 Tah|3 TD 80 Baku|5 MED 84 Pavlović|6 CC 88 Kimmich|17 TRQ 89 Wirtz|20 AS 81 El Mala|9 ATT 82 Füllkrug|7 AD 85 Havertz|
21 POR 82 Nübel|12 POR 80 Urbig|11 TS 81 Brown|16 DC 78 Jeltsch|2 DC 83 Thiaw|13 TD 78 Treu|14 CC 81 Bischof|10 AD 81 Gruda|22 TRQ 83 Karl|24 TRQ 76 Mohya|8 CC 84 Nmecha|19 AS 79 Scherhant|23 ATT 79 Ebnoutalib`,
  ),
  // Clubs: first-team squads after the summer window of 2026.
  club(
    make("Cagliari", "CAG", "90deg,#a3122f 50%,#152a66 50%", "#a3122f", "#152a66", "#152a66", "#ffffff", `
1 POR 82 Caprile|3 TS 78 Idrissi|26 DC 81 Mina|33 DC 78 Obert|28 TD 78 Sugawara|8 CC 79 Adopo|6 MED 80 Winks|10 CC 80 Fazzini|
70 AS 79 Maldini|9 ATT 78 Kevin Carlos|39 AD 78 Fadera|12 POR 72 Sherri|23 POR 73 Radunović|2 DC 77 Zé Pedro|15 DC 76 J. Rodríguez|22 DC 74 Kofler|
24 TS 74 Aurelio|14 CC 78 Deiola|21 CC 77 Gagliardini|4 CC 75 Romano|27 CC 73 Liteta|79 TRQ 76 Massolin|17 AS 76 Felici|20 AD 75 Ciervo|
18 ATT 77 Nzola|19 AS 74 Trepy|31 ATT 73 Mendy`),
    { shirt2: "#152a66", pattern: 2, light: false, away: {"shirt": "#f4f6fa", "shorts": "#f4f6fa", "socks": "#f4f6fa", "trim": "#a3122f", "light": true} },
  ),
  club(
    make("Inter", "INT", "90deg,#0b57c0 50%,#0a0d14 50%", "#0b57c0", "#0a0d14", "#0a0d14", "#f2f4f8", `
49 POR 85 Provedel|32 TS 87 Dimarco|95 DC 89 Bastoni|25 DC 86 Akanji|99 TD 82 Spence|23 CC 87 Barella|20 MED 88 Çalhanoğlu|7 CC 85 Zieliński|
94 AS 84 P. Esposito|10 ATT 91 L. Martínez|9 AD 87 Thuram|1 POR 81 J. Martínez|12 POR 72 Di Gennaro|6 DC 83 Stones|28 DC 85 Pavard|31 DC 85 Bisseck|
30 TS 83 C. Augusto|5 MED 80 A. Stanković|8 CC 83 Sučić|21 CC 83 C. Jones|22 CC 82 Mkhitaryan|17 CC 79 Diouf|11 AD 81 L. Henrique|14 ATT 82 Bonny`),
    { shirt2: "#0a0d14", pattern: 1, light: false, away: {"shirt": "#f2f4f8", "shorts": "#f2f4f8", "socks": "#f2f4f8", "trim": "#0b57c0", "light": true} },
  ),
  club(
    make("Milan", "MIL", "90deg,#c8102e 50%,#0d0d10 50%", "#c8102e", "#f4f4f6", "#0d0d10", "#f4f4f6", `
16 POR 88 Maignan|33 TS 81 Bartesaghi|31 DC 84 S. Pavlović|46 DC 83 Gabbia|56 TD 82 Saelemaekers|12 CC 85 Rabiot|14 MED 87 Modrić|30 CC 81 Jashari|
22 AS 80 Moreira|9 ATT 85 G. Ramos|11 AD 87 Pulisic|1 POR 78 P. Terracciano|96 POR 75 Torriani|2 TS 80 Estupiñán|5 DC 80 De Winter|23 DC 83 Tomori|
34 DC 82 Gila|42 TD 74 F. Terracciano|8 CC 82 Loftus-Cheek|80 CC 79 Musah|28 CC 74 Comotto|20 TRQ 81 Hutchinson|21 AD 81 Chukwueze|70 AS 76 Cissé|
73 ATT 77 Camarda`),
    { shirt2: "#0d0d10", pattern: 1, light: false, away: {"shirt": "#f4f4f6", "shorts": "#f4f4f6", "socks": "#f4f4f6", "trim": "#c8102e", "light": true} },
  ),
  club(
    make("Juventus", "JUV", "90deg,#f6f6f8 50%,#101114 50%", "#f6f6f8", "#f6f6f8", "#f6f6f8", "#101114", `
25 POR 83 Vicario|20 TS 83 Cambiaso|3 DC 87 Bremer|26 DC 82 Lucumí|15 TD 82 Kalulu|19 CC 85 K. Thuram|5 MED 84 Locatelli|22 CC 84 McKennie|
10 AS 88 Yıldız|27 ATT 84 Woltemade|7 AD 84 F. Conceição|1 POR 81 Grabara|23 POR 70 Pinsoglio|2 TD 80 Çelik|4 DC 80 Gatti|6 DC 82 Kelly|
24 DC 77 Rugani|32 TS 78 Cabal|8 CC 81 Koopmeiners|12 CC 80 D. Luiz|29 CC 82 P. M. Sarr|17 AS 80 Alajbegović|13 AS 80 Boga|11 AD 80 Zhegrova|
31 AS 82 N. González|9 ATT 83 Kolo Muani|14 ATT 76 Milik`),
    { shirt2: "#101114", pattern: 1, light: true, away: {"shirt": "#1d3f8f", "shorts": "#1d3f8f", "socks": "#1d3f8f", "trim": "#f0d24a"} },
  ),
  club(
    make("Real Madrid", "RMA", "90deg,#fbfbfd 60%,#d9b04a 60%", "#f8f8fb", "#f8f8fb", "#f8f8fb", "#c9a23c", `
1 POR 90 Courtois|17 TS 86 Cucurella|16 DC 87 Konaté|3 DC 87 Militão|12 TD 87 Alexander-Arnold|6 CC 86 Camavinga|14 MED 88 Tchouaméni|5 CC 91 Bellingham|
7 AS 91 Vinícius Jr|10 ATT 93 Mbappé|8 AD 90 Valverde|13 POR 81 Lunin|2 DC 82 Asencio|4 DC 86 Huijsen|22 DC 85 Rüdiger|18 TS 83 Carreras|
23 TS 80 F. Mendy|24 TD 85 Dumfries|15 TRQ 86 Güler|20 CC 85 B. Silva|27 CC 77 Pitarch|21 AD 84 B. Díaz|11 AS 86 Rodrygo|25 AD 84 Diomande|
9 ATT 82 Endrick|19 ATT 79 C. Espí`),
    { shirt2: "#f8f8fb", pattern: 0, light: true, away: {"shirt": "#1c2350", "shorts": "#1c2350", "socks": "#1c2350", "trim": "#d9b04a"} },
  ),
  club(
    make("Barcellona", "BAR", "90deg,#0f3a8c 50%,#a3123f 50%", "#0f3a8c", "#0f2c6c", "#0f2c6c", "#ffce2b", `
1 POR 87 Joan Garcia|3 TS 85 Balde|5 DC 87 Cubarsí|24 DC 84 E. García|23 TD 86 Koundé|8 CC 90 Pedri|16 MED 89 Rodri|21 CC 87 F. de Jong|
11 AS 90 Raphinha|9 ATT 82 G. Jesus|10 AD 93 Yamal|13 POR 82 Szczęsny|25 POR 80 Livaković|2 TD 84 Cancelo|12 TD 75 Espart|15 DC 81 Christensen|
18 DC 81 G. Martín|6 CC 85 Gavi|7 TRQ 86 Fermín|20 TRQ 86 Olmo|22 MED 81 Bernal|17 AS 84 Gordon|14 ATT 83 Adeyemi|19 AD 79 Bardghji`),
    { shirt2: "#a3123f", pattern: 1, light: false, away: {"shirt": "#f3c61e", "shorts": "#f3c61e", "socks": "#f3c61e", "trim": "#0f3a8c", "light": true} },
  ),
  club(
    make("Man City", "MCI", "90deg,#6cabdd 70%,#ffffff 70%", "#6cabdd", "#f7f9fc", "#6cabdd", "#ffffff", `
1 POR 91 Donnarumma|21 TS 84 Aït-Nouri|6 DC 86 Guéhi|3 DC 88 R. Dias|27 TD 83 M. Nunes|17 CC 87 E. Fernández|5 MED 85 Anderson|10 CC 87 Cherki|
11 AS 87 Doku|9 ATT 93 Haaland|47 AD 87 Foden|28 POR 82 Rulli|13 POR 72 Bettinelli|24 DC 87 Gvardiol|45 DC 82 Khusanov|22 DC 79 V. Reis|
82 TD 81 R. Lewis|33 CC 84 O'Reilly|8 CC 82 Kovačić|32 MED 81 Bouaddi|42 AS 85 Semenyo|7 AD 84 I. Ndiaye|37 ATT 78 Allan`),
    { shirt2: "#6cabdd", pattern: 0, light: false, away: {"shirt": "#17191f", "shorts": "#17191f", "socks": "#17191f", "trim": "#d8f23c"} },
  ),
  club(
    make("Bayern", "BAY", "90deg,#dc052d 50%,#ffffff 50%", "#dc052d", "#dc052d", "#dc052d", "#ffffff", `
1 POR 86 Neuer|19 TS 86 A. Davies|2 DC 88 Upamecano|4 DC 87 Tah|27 TD 84 Laimer|45 CC 86 Pavlović|6 MED 89 Kimmich|10 CC 90 Musiala|
14 AS 88 L. Díaz|9 ATT 92 Kane|17 AD 91 Olise|40 POR 82 Urbig|26 POR 74 Ulreich|3 DC 84 Kim Min-jae|21 DC 82 Itō|44 TD 83 Stanišić|
11 TS 82 Brown|23 TD 79 Boey|8 CC 81 Bischof|34 CC 82 Saibari|42 TRQ 84 Karl|47 CC 72 Daiber|39 CC 74 B. Ndiaye|7 AD 84 Gnabry`),
    { shirt2: "#dc052d", pattern: 0, light: false, away: {"shirt": "#22262e", "shorts": "#22262e", "socks": "#22262e", "trim": "#dc052d"} },
  ),
];
export function layout(form) {
  const rows = forms[form].split("-").map(Number),
    pos = [[-49, 0, 0]];
  rows.forEach((n, j) => {
    for (let i = 0; i < n; i++) {
      let k = j / (rows.length - 1),
        outer = n > 2 && (i == 0 || i == n - 1);
      pos.push([
        -28 +
          49 * k +
          (outer ? (j == 0 ? 4 : j == rows.length - 1 ? -3 : 1) : 0),
        (i - (n - 1) / 2) * [0, 0, 13, j == 0 ? 12 : 18, 13, 11][n],
        k + 1,
      ]);
    }
  });
  return pos;
}
export const realms = [
  { name: "Nazionali", ids: teams.map((t, i) => i).filter((i) => !teams[i].club) },
  { name: "Club", ids: teams.map((t, i) => i).filter((i) => teams[i].club) },
];
// The three bands of the small shirt badge, read from the menu flag.
export function bands({ colors }) {
  const c = colors.match(/#\w+|white/g);
  return [c.length < 3 ? [c[0], c[0] === c[1] ? c[0] : c[1], c[1]] : c.slice(0, 3), colors.startsWith("0deg") ? 1 : 0];
}
const rgb = (h) => {
  h = h.slice(1);
  if (h.length === 3) h = h.replace(/./g, "$&$&");
  return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
};
const average = (k) => {
  const a = rgb(k.shirt), b = rgb(k.shirt2 && k.pattern ? k.shirt2 : k.shirt);
  return a.map((v, i) => (v + b[i]) / 2);
};
export const contrast = (a, b) => {
  const x = average(a), y = average(b);
  return Math.hypot(...x.map((v, i) => v - y[i]));
};
// Colours of the second team, changed when the two shirts look alike.
export function changeKit(home, away) {
  if (contrast(home, away) > 0.68) return {};
  const plain = { pattern: 0, shirt2: "", light: false };
  const white = { ...plain, shirt: "#fafafa", shorts: "#f4f4ff", socks: "#efefff", trim: average(away)[0] > 0.9 ? "#101928" : away.shirt, light: true };
  const dark = { ...plain, shirt: "#15223f", shorts: "#15223f", socks: "#15223f", trim: "#f4d35e" };
  const own = away.away ? { ...plain, ...away.away } : white;
  return [own, white, dark].reduce((a, b) => (contrast(home, a) > 0.5 ? a : contrast(home, b) > contrast(home, a) ? b : a));
}
