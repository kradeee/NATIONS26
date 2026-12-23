// Appearance and physique of each footballer. Face, neck, arms and legs all
// take their colour from the single `tone` below, so they always agree.
// tone | hair colour | cut | beard 0-9 | height cm | extra pace (optional)
export const tones = {
  a: "#efb78d", b: "#e3b18a", c: "#d99b6f", d: "#c7875a",
  e: "#ba7451", f: "#8e553d", g: "#824932", h: "#663d2d",
};
const hairs = { k: "#15161a", d: "#2e2119", b: "#4a3222", l: "#75482f", y: "#b98d55" };
const cuts = { s: "short02", m: "short04", t: "short01", c: "afro01", z: "buzz" };
const table = `
Donnarumma a d m 5 196|Dimarco a b s 5 175|Bastoni a b s 3 190|Calafiori a b t 5 188 1|Palestra a b m 1 186 2|Tonali a d t 4 181 1|Ricci a b s 2 175|Barella a d s 3 172 1|Cambiaghi a b s 2 175 2|Scamacca a d s 6 195|Zaniolo a b s 5 190 1
Carnesecchi a l m 3 191|Vicario a b s 6 194|Ahanor g k z 0 184 1|Gatti a b s 5 190|Ghilardi a b m 1 189|Kayode g k z 1 179 2|Scalvini a b m 1 194|Doumbia g k z 1 187|Fagioli a b m 2 178|Frattesi a d s 5 178 1|Pisilli a b m 1 180|Cissé g k z 0 180 1|P. Esposito a d s 3 191|S. Esposito a d s 4 185|Koleosho g k c 0 178 2|Liberali a b m 0 176|Vergara a d s 2 178
Maignan h k z 6 191|Truffert a b s 1 176 1|Upamecano h k z 3 186 1|Konaté h k z 4 194 1|Gusto f k z 2 179 1|Camavinga h k c 1 182 1|Tchouaméni h k z 3 188|Cherki d d s 4 177|Barcola f k c 1 182 3|Mbappé f k z 1 178 4|Olise e d c 1 184 1
Risser a b s 1 193|Restes a b s 1 185|Diouf h k z 1 187|Jacquet g k z 1 188|Kalulu g k z 3 184 1|Yoro g k z 1 190 1|Da Cunha a d s 4 178|Rabiot a b t 3 191|Zaïre-Emery g k z 1 178 1|Doué g k c 1 181 2|Thuram g k z 3 192 2|Pagis a b s 2 180
Unai Simón a d s 4 190|Cucurella a b c 5 173|Cubarsí a b m 0 184|Huijsen a l m 0 197|Porro a d s 4 176 1|Pedri a d m 2 174|Zubimendi a b s 3 181|Fabián Ruiz a b s 3 189|N. Williams g y c 1 181 3|Oyarzabal a b s 4 181|Yamal e k c 0 180 2
Raya a d s 5 183|Joan Garcia a b s 2 191|Valles a b s 4 192|Laporte a b s 5 189|Pubill a b s 2 190 1|J. Ramón a b s 1 196|Grimaldo a d s 5 171|Merino a b s 5 189|Fermín a l m 0 174 1|Baena a b s 3 174|Barrios a d s 1 181|Roca a b s 2 184|Ferran Torres a d s 4 184 1|R. Fernández a d s 2 186|Barrenetxea a b s 2 177 1|Yeremy Pino c k c 1 172 2
Ter Stegen a y s 3 187|Mittelstädt a l s 3 180|Schlotterbeck a y m 2 191|Tah h k z 5 195|Baku g k z 3 176 1|Pavlović a b m 1 188|Kimmich a b s 4 177|Wirtz a l m 1 177 1|El Mala d k c 0 187 2|Füllkrug a y s 6 189|Havertz a b s 2 193
Nübel a b s 3 193|Urbig a l s 1 191|Brown e k z 1 180 2|Jeltsch a l m 0 188|Thiaw f k z 3 194 1|Treu a l s 1 173|Bischof a l m 0 183|Gruda a d m 1 178 1|Karl a b m 0 168 1|Nmecha g k z 3 190|Scherhant g k z 1 183 2|Ebnoutalib d k s 2 188
Caprile a d s 3 191|Mina g k z 1 195|Obert a b s 1 187|Sugawara b k m 0 179 1|Adopo h k z 1 187|Winks a b s 2 178|Fazzini a b m 1 178|Maldini a b s 3 188|Kevin Carlos g k z 1 187|Fadera h k z 1 183 2|Radunović a b s 4 194|Zé Pedro a d s 3 184|J. Rodríguez a d s 2 185|Kofler a l s 1 185|Aurelio a d s 3 184 1|Deiola a b s 5 190|Gagliardini a b s 5 188|Liteta g k z 0 180|Felici a b m 2 178 1|Ciervo a d s 1 178 1|Nzola h k z 2 185|Trepy g k z 0 182 1|Mendy h k z 0 185
Provedel a d s 5 194|Akanji f k z 3 188 1|Spence g k z 2 184 3|Çalhanoğlu a d s 4 178|Zieliński a b s 2 180|L. Martínez b k s 4 174 1|J. Martínez a b s 3 191|Di Gennaro a b s 4 187|Stones a b s 3 188|Pavard a d c 3 186|Bisseck g k z 2 196 1|C. Augusto a b s 4 184 1|A. Stanković a b m 1 186|Sučić a b s 1 185|C. Jones e k z 2 185|Mkhitaryan a d s 5 177|L. Henrique d k s 1 182 2|Bonny g k z 1 189 1
Bartesaghi a b m 0 193 1|S. Pavlović a d s 3 194|Gabbia a b s 4 185|Saelemaekers a b s 3 180 1|Modrić a l t 1 172|Jashari a d s 2 181|Moreira f k c 1 179 3|G. Ramos a d s 3 185|Pulisic a b s 3 178 2|P. Terracciano a d s 5 193|Torriani a b m 0 191|Estupiñán f k z 2 175 2|De Winter c k m 1 191|Tomori g k z 2 185 2|Gila a b s 3 185 1|F. Terracciano a b m 1 186|Loftus-Cheek g k z 2 191 1|Musah g k c 1 178 1|Comotto a b m 0 180|Hutchinson g k c 1 174 2|Chukwueze h k z 1 172 3|Camarda a b m 0 184
Cambiaso a b s 2 182 1|Bremer f k z 3 188 1|Lucumí f k z 2 187|K. Thuram g k z 2 192 1|Locatelli a b s 4 185|McKennie f k z 3 183|Yıldız a b m 1 185 1|Woltemade a l m 1 198|F. Conceição b d s 2 170 2|Grabara a b s 3 195|Pinsoglio a d s 4 194|Çelik a d s 4 180|Kelly f k z 2 190 1|Rugani a b s 3 190|Cabal b d s 1 186 1|Koopmeiners a l s 2 184|D. Luiz d k s 3 175|P. M. Sarr h k z 1 185 1|Alajbegović a b m 0 184 1|Boga g k z 2 172 2|Zhegrova a d s 3 181 1|N. González b d s 4 180 1|Kolo Muani h k z 2 187 2|Milik a b s 3 186
Courtois a b s 4 200|Militão e k z 3 186 2|Alexander-Arnold e k z 3 180 1|Bellingham e k z 2 186 1|Vinícius Jr g k z 1 176 4|Valverde a b s 2 182 2|Lunin a l s 1 191|Asencio b d s 2 184 1|Rüdiger h k z 3 190 2|Carreras a b s 1 186 1|F. Mendy g k z 3 180 2|Dumfries f k z 2 188 2|Güler a b m 0 175|B. Silva a d s 4 173|Pitarch a d m 0 180|B. Díaz c k s 3 171 1|Rodrygo e k z 1 174 2|Diomande g k z 0 180 3|Endrick f k z 0 173 2|C. Espí a b s 0 194
Balde f k z 1 175 3|E. García a b s 3 182|Koundé f k t 2 180 2|Rodri a b s 3 191|F. de Jong a y s 1 180|Raphinha c d s 3 176 2|G. Jesus e k z 3 175 1|Szczęsny a b s 4 196|Livaković a d s 4 188|Cancelo c d s 4 182 1|Espart a b m 0 181|Christensen a y s 2 187|G. Martín a b s 2 186|Gavi a b m 0 173|Olmo a b s 3 179|Bernal a b m 0 191|Gordon a y s 1 183 3|Adeyemi e k z 1 180 4|Bardghji c k s 0 178 1
Aït-Nouri c k c 3 180 2|Guéhi g k z 1 182 1|R. Dias a d s 4 187|M. Nunes d k s 3 183 2|E. Fernández a b s 3 178|Anderson a b s 1 179|Doku g k z 1 173 3|Haaland a y t 1 195 3|Foden a b s 1 171 1|Rulli a b s 4 189|Bettinelli a b s 4 193|Gvardiol a d s 4 185 1|Khusanov b k s 0 186 3|V. Reis f k z 0 186|R. Lewis b k s 0 170|O'Reilly e k c 1 193 1|Kovačić a l s 2 177|Bouaddi d k c 0 185|Semenyo h k z 1 185 2|I. Ndiaye g k z 1 180 1
Neuer a y s 1 193|A. Davies h k z 1 183 4|Laimer a l s 2 180 1|Musiala e k s 0 184 1|L. Díaz d k s 1 178 2|Kane a l s 4 188|Ulreich a b s 4 192|Kim Min-jae b k s 0 190 2|Itō b k s 1 188|Stanišić a b s 1 187|Boey h k z 1 178 1|Saibari d k s 2 185 1|B. Ndiaye h k z 0 186|Gnabry e k z 3 176 1`;
const known = new Map(
  table.trim().split(/[|\n]/).map((row) => {
    const [, name, tone, hair, cut, beard, height, pace] = row.match(/^(.+) ([a-h]) ([kdbly]) ([smtcz]) (\d) (\d+)(?: (\d))?$/);
    return [name, { tone, skin: tones[tone], hair: hairs[hair], cut: cuts[cut], beard: +beard / 9, height: +height, pace: +(pace || 0) }];
  }),
);
export const recognised = (name) => known.has(name);
export function look(name) {
  // Players without a reliable description get a neutral one, always the same.
  return known.get(name) || { tone: "b", skin: tones.b, hair: hairs.d, cut: "short02", beard: 0.1, height: 183, pace: 0 };
}
