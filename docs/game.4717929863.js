var Ri={up:{name:"Su",group:"Movimento",when:"both",keys:["ArrowUp","KeyW"]},down:{name:"Gi\xF9",group:"Movimento",when:"both",keys:["ArrowDown","KeyS"]},left:{name:"Sinistra",group:"Movimento",when:"both",keys:["ArrowLeft","KeyA"]},right:{name:"Destra",group:"Movimento",when:"both",keys:["ArrowRight","KeyD"]},sprint:{name:"Scatto",group:"Movimento",when:"both",keys:["ShiftLeft","ShiftRight"]},pass:{name:"Passaggio",group:"Attacco",when:"attack",keys:["KeyX","Mouse0"]},shoot:{name:"Tiro (tieni per caricare)",group:"Attacco",when:"attack",keys:["KeyC","Mouse2"]},long:{name:"Filtrante / Cross",group:"Attacco",when:"attack",keys:["KeyZ","Mouse1"]},switch:{name:"Cambio (tieni per pressare)",group:"Difesa",when:"defend",keys:["Space","Mouse0"]},press:{name:"Pressing",group:"Difesa",when:"defend",keys:["KeyE",""]},tackle:{name:"Contrasto",group:"Difesa",when:"defend",keys:["KeyC","Mouse2"]},slide:{name:"Scivolata",group:"Difesa",when:"defend",keys:["KeyV","Mouse1"]},camera:{name:"Cambia telecamera",group:"Partita",when:"both",keys:["KeyT",""]},pause:{name:"Pausa",group:"Partita",when:"both",keys:["KeyP",""]}},d0=["up","down","left","right","sprint","press"],oi=Object.keys(Ri),qa=()=>Object.fromEntries(oi.map(i=>[i,[...Ri[i].keys]])),Mh={Space:"Spazio",Enter:"Invio",Tab:"Tab",Backspace:"Backspace",Delete:"Canc",Insert:"Ins",Home:"Inizio",End:"Fine",PageUp:"Pag \u2191",PageDown:"Pag \u2193",CapsLock:"Bloc Maiusc",ArrowUp:"\u2191",ArrowDown:"\u2193",ArrowLeft:"\u2190",ArrowRight:"\u2192",ShiftLeft:"Shift sx",ShiftRight:"Shift dx",ControlLeft:"Ctrl sx",ControlRight:"Ctrl dx",AltLeft:"Alt",AltRight:"Alt Gr",MetaLeft:"Win / Cmd sx",MetaRight:"Win / Cmd dx",ContextMenu:"Menu",NumpadEnter:"Num Invio",NumpadAdd:"Num +",NumpadSubtract:"Num \u2212",NumpadMultiply:"Num \xD7",NumpadDivide:"Num \xF7",NumpadDecimal:"Num ,",Mouse0:"Mouse sx",Mouse1:"Mouse centro",Mouse2:"Mouse dx",Mouse3:"Mouse 4",Mouse4:"Mouse 5",WheelUp:"Rotella \u2191",WheelDown:"Rotella \u2193",IntlBackslash:"<",Escape:"Esc","":"\u2014"},Pf=null;function Df(i){Pf=i}function wh(i=""){if(i in Mh&&i!=="IntlBackslash")return Mh[i];let t=Pf?.get(i);return t?.trim()?t.toUpperCase():Mh[i]||i.replace(/^Key|^Digit/,"").replace(/^Numpad/,"Num ").replace(/^Mouse(\d+)/,(e,n)=>"Mouse "+(+n+1))}var zf=(i,t)=>wh(i[t].find(Boolean)||""),Rr=(i,t)=>!!i&&i!=="Escape"&&i!=="Unidentified"&&!(i.startsWith("Wheel")&&d0.includes(t)),Sh=(i,t)=>{let e=Ri[i].when,n=Ri[t].when;return e===n||e==="both"||n==="both"};function Lf(i){let t=qa();if(!i||typeof i!="object")return t;if(typeof i.pass=="string"){let n={pass:["pass"],shoot:["shoot","tackle"],long:["long"],switch:["switch"],sprint:["sprint"]};for(let[s,r]of Object.entries(n))if(Rr(i[s],r[0]))for(let o of r)Th(t,o,0,i[s]);return t}for(let n of oi)Array.isArray(i[n])&&(t[n]=[0,1].map(s=>Rr(i[n][s],n)?i[n][s]:""));return oi.some((n,s)=>t[n].some((r,o)=>r&&(t[n].indexOf(r)!==o||oi.slice(s+1).some(a=>Sh(n,a)&&t[a].includes(r)))))||oi.slice(0,5).some(n=>!t[n].some(Boolean))?qa():t}var Ir=(i,t,e)=>e==="Touch"+t||i[t].includes(e);function Uf(i,t,e){if(!t)return;let n=e?"attack":"defend",s=oi.filter(o=>Ir(i,o,t)),r=s.find(o=>Ri[o].when==="both"||Ri[o].when===n);return r||e?r:{pass:"switch",shoot:"tackle",long:"slide"}[s[0]]}function Th(i,t,e,n){if(!Rr(n,t)||!(t in i))return!1;let s=i[t][e];if(s===n)return!0;let r=!0;i[t][1-e]===n&&(i[t][1-e]=s);for(let o of oi){if(o===t||!Sh(t,o))continue;let a=i[o].indexOf(n);if(a<0)continue;let l=Rr(s,o)&&oi.every(c=>c===o||c===t||!Sh(c,o)||!i[c].includes(s))&&!i[o].includes(s);i[o][a]=l&&r===!0?s:"",r=o}return i[t][e]=n,r}function Ff(i,t,e){return i[t][1-e]?(i[t][e]="",!0):!1}var Ya=["4-3-3","4-4-2","4-2-3-1","3-5-2","3-4-3","5-3-2"],$n=(i,t,e,n,s,r,o,a)=>({name:i,code:t,colors:e,shirt:n,shorts:s,socks:r,trim:o,form:0,mind:1,list:a.trim().split(/\s*\|\s*/).map(l=>{let[c,u,h,...f]=l.split(" ");return{n:+c,r:u,v:+h,name:f.join(" ")}})}),vs=(i,t)=>Object.assign(i,t,{club:!0}),Je=[$n("Italia","ITA","90deg,#00975a 33%,white 33% 67%,#e12840 67%","#0860ed","#f6f7ff","#0958da","#ffda7f",`
1 POR 91 Donnarumma|3 TS 86 Dimarco|23 DC 89 Bastoni|5 DC 84 Calafiori|2 TD 81 Palestra|8 CC 86 Tonali|6 MED 81 Ricci|18 CC 87 Barella|11 AS 79 Cambiaghi|9 ATT 82 Scamacca|10 AD 81 Zaniolo|
12 POR 84 Carnesecchi|21 POR 83 Vicario|13 DC 77 Ahanor|4 DC 80 Gatti|14 DC 77 Ghilardi|15 TD 81 Kayode|24 DC 74 Palma|19 DC 83 Scalvini|25 CC 75 Cassano|26 CC 78 Doumbia|7 CC 81 Fagioli|16 CC 82 Frattesi|27 CC 73 Lontani|20 CC 80 Pisilli|28 MED 75 Romano|29 AS 76 Ciss\xE9|22 ATT 81 P. Esposito|17 ATT 79 S. Esposito|30 AS 77 Koleosho|31 TRQ 77 Liberali|32 AD 79 Vergara`),$n("Francia","FRA","90deg,#153f97 33%,white 33% 67%,#ec2645 67%","#101d52","#17295c","#e12639","#f7ca60",`
16 POR 88 Maignan|3 TS 80 Truffert|4 DC 88 Upamecano|15 DC 86 Konat\xE9|2 TD 83 Gusto|6 CC 85 Camavinga|8 MED 87 Tchouam\xE9ni|18 TRQ 86 Cherki|20 AS 85 Barcola|10 ATT 93 Mbapp\xE9|11 AD 90 Olise|
1 POR 79 Risser|23 POR 80 Restes|12 TS 78 Diouf|5 DC 80 Jacquet|21 TD 82 Kalulu|17 DC 82 Yoro|13 CC 79 Da Cunha|14 CC 83 Rabiot|19 CC 84 Za\xEFre-Emery|7 AD 87 Dou\xE9|9 ATT 85 Thuram|22 ATT 78 Pagis`),$n("Spagna","ESP","0deg,#c61528 25%,#ffca19 25% 75%,#c61528 75%","#e0192b","#112451","#d11525","#ffd239",`
23 POR 86 Unai Sim\xF3n|24 TS 85 Cucurella|4 DC 85 Cubars\xED|5 DC 86 Huijsen|2 TD 84 Porro|20 CC 89 Pedri|18 MED 87 Zubimendi|8 CC 85 Fabi\xE1n Ruiz|17 AS 86 N. Williams|21 ATT 84 Oyarzabal|10 AD 93 Yamal|
1 POR 87 Raya|13 POR 84 Joan Garcia|26 POR 80 Valles|14 DC 82 Laporte|3 TD 80 Pubill|12 DC 79 J. Ram\xF3n|6 TS 85 Grimaldo|15 CC 84 Merino|11 TRQ 84 Ferm\xEDn|16 CC 83 Baena|25 CC 83 Barrios|27 MED 80 Roca|7 ATT 84 Ferran Torres|9 ATT 79 R. Fern\xE1ndez|19 AS 81 Barrenetxea|22 AD 81 Yeremy Pino`),$n("Germania","GER","0deg,#ffc12b 33%,#da1929 33% 67%,#111 67%","#f4f6fb","#121926","#f4f6fb","#1b2029",`
1 POR 85 Ter Stegen|18 TS 82 Mittelst\xE4dt|15 DC 86 Schlotterbeck|4 DC 85 Tah|3 TD 80 Baku|5 MED 84 Pavlovi\u0107|6 CC 88 Kimmich|17 TRQ 89 Wirtz|20 AS 81 El Mala|9 ATT 82 F\xFCllkrug|7 AD 85 Havertz|
21 POR 82 N\xFCbel|12 POR 80 Urbig|11 TS 81 Brown|16 DC 78 Jeltsch|2 DC 83 Thiaw|13 TD 78 Treu|14 CC 81 Bischof|10 AD 81 Gruda|22 TRQ 83 Karl|24 TRQ 76 Mohya|8 CC 84 Nmecha|19 AS 79 Scherhant|23 ATT 79 Ebnoutalib`),vs($n("Cagliari","CAG","90deg,#a3122f 50%,#152a66 50%","#a3122f","#152a66","#152a66","#ffffff",`
1 POR 82 Caprile|3 TS 78 Idrissi|26 DC 81 Mina|33 DC 78 Obert|28 TD 78 Sugawara|8 CC 79 Adopo|6 MED 80 Winks|10 CC 80 Fazzini|
70 AS 79 Maldini|9 ATT 78 Kevin Carlos|39 AD 78 Fadera|12 POR 72 Sherri|23 POR 73 Radunovi\u0107|2 DC 77 Z\xE9 Pedro|15 DC 76 J. Rodr\xEDguez|22 DC 74 Kofler|
24 TS 74 Aurelio|14 CC 78 Deiola|21 CC 77 Gagliardini|4 CC 75 Romano|27 CC 73 Liteta|79 TRQ 76 Massolin|17 AS 76 Felici|20 AD 75 Ciervo|
18 ATT 77 Nzola|19 AS 74 Trepy|31 ATT 73 Mendy`),{shirt2:"#152a66",pattern:2,light:!1,away:{shirt:"#f4f6fa",shorts:"#f4f6fa",socks:"#f4f6fa",trim:"#a3122f",light:!0}}),vs($n("Inter","INT","90deg,#0b57c0 50%,#0a0d14 50%","#0b57c0","#0a0d14","#0a0d14","#f2f4f8",`
49 POR 85 Provedel|32 TS 87 Dimarco|95 DC 89 Bastoni|25 DC 86 Akanji|99 TD 82 Spence|23 CC 87 Barella|20 MED 88 \xC7alhano\u011Flu|7 CC 85 Zieli\u0144ski|
94 AS 84 P. Esposito|10 ATT 91 L. Mart\xEDnez|9 AD 87 Thuram|1 POR 81 J. Mart\xEDnez|12 POR 72 Di Gennaro|6 DC 83 Stones|28 DC 85 Pavard|31 DC 85 Bisseck|
30 TS 83 C. Augusto|5 MED 80 A. Stankovi\u0107|8 CC 83 Su\u010Di\u0107|21 CC 83 C. Jones|22 CC 82 Mkhitaryan|17 CC 79 Diouf|11 AD 81 L. Henrique|14 ATT 82 Bonny`),{shirt2:"#0a0d14",pattern:1,light:!1,away:{shirt:"#f2f4f8",shorts:"#f2f4f8",socks:"#f2f4f8",trim:"#0b57c0",light:!0}}),vs($n("Milan","MIL","90deg,#c8102e 50%,#0d0d10 50%","#c8102e","#f4f4f6","#0d0d10","#f4f4f6",`
16 POR 88 Maignan|33 TS 81 Bartesaghi|31 DC 84 S. Pavlovi\u0107|46 DC 83 Gabbia|56 TD 82 Saelemaekers|12 CC 85 Rabiot|14 MED 87 Modri\u0107|30 CC 81 Jashari|
22 AS 80 Moreira|9 ATT 85 G. Ramos|11 AD 87 Pulisic|1 POR 78 P. Terracciano|96 POR 75 Torriani|2 TS 80 Estupi\xF1\xE1n|5 DC 80 De Winter|23 DC 83 Tomori|
34 DC 82 Gila|42 TD 74 F. Terracciano|8 CC 82 Loftus-Cheek|80 CC 79 Musah|28 CC 74 Comotto|20 TRQ 81 Hutchinson|21 AD 81 Chukwueze|70 AS 76 Ciss\xE9|
73 ATT 77 Camarda`),{shirt2:"#0d0d10",pattern:1,light:!1,away:{shirt:"#f4f4f6",shorts:"#f4f4f6",socks:"#f4f4f6",trim:"#c8102e",light:!0}}),vs($n("Juventus","JUV","90deg,#f6f6f8 50%,#101114 50%","#f6f6f8","#f6f6f8","#f6f6f8","#101114",`
25 POR 83 Vicario|20 TS 83 Cambiaso|3 DC 87 Bremer|26 DC 82 Lucum\xED|15 TD 82 Kalulu|19 CC 85 K. Thuram|5 MED 84 Locatelli|22 CC 84 McKennie|
10 AS 88 Y\u0131ld\u0131z|27 ATT 84 Woltemade|7 AD 84 F. Concei\xE7\xE3o|1 POR 81 Grabara|23 POR 70 Pinsoglio|2 TD 80 \xC7elik|4 DC 80 Gatti|6 DC 82 Kelly|
24 DC 77 Rugani|32 TS 78 Cabal|8 CC 81 Koopmeiners|12 CC 80 D. Luiz|29 CC 82 P. M. Sarr|17 AS 80 Alajbegovi\u0107|13 AS 80 Boga|11 AD 80 Zhegrova|
31 AS 82 N. Gonz\xE1lez|9 ATT 83 Kolo Muani|14 ATT 76 Milik`),{shirt2:"#101114",pattern:1,light:!0,away:{shirt:"#1d3f8f",shorts:"#1d3f8f",socks:"#1d3f8f",trim:"#f0d24a"}}),vs($n("Real Madrid","RMA","90deg,#fbfbfd 60%,#d9b04a 60%","#f8f8fb","#f8f8fb","#f8f8fb","#c9a23c",`
1 POR 90 Courtois|17 TS 86 Cucurella|16 DC 87 Konat\xE9|3 DC 87 Milit\xE3o|12 TD 87 Alexander-Arnold|6 CC 86 Camavinga|14 MED 88 Tchouam\xE9ni|5 CC 91 Bellingham|
7 AS 91 Vin\xEDcius Jr|10 ATT 93 Mbapp\xE9|8 AD 90 Valverde|13 POR 81 Lunin|2 DC 82 Asencio|4 DC 86 Huijsen|22 DC 85 R\xFCdiger|18 TS 83 Carreras|
23 TS 80 F. Mendy|24 TD 85 Dumfries|15 TRQ 86 G\xFCler|20 CC 85 B. Silva|27 CC 77 Pitarch|21 AD 84 B. D\xEDaz|11 AS 86 Rodrygo|25 AD 84 Diomande|
9 ATT 82 Endrick|19 ATT 79 C. Esp\xED`),{shirt2:"#f8f8fb",pattern:0,light:!0,away:{shirt:"#1c2350",shorts:"#1c2350",socks:"#1c2350",trim:"#d9b04a"}}),vs($n("Barcellona","BAR","90deg,#0f3a8c 50%,#a3123f 50%","#0f3a8c","#0f2c6c","#0f2c6c","#ffce2b",`
1 POR 87 Joan Garcia|3 TS 85 Balde|5 DC 87 Cubars\xED|24 DC 84 E. Garc\xEDa|23 TD 86 Kound\xE9|8 CC 90 Pedri|16 MED 89 Rodri|21 CC 87 F. de Jong|
11 AS 90 Raphinha|9 ATT 82 G. Jesus|10 AD 93 Yamal|13 POR 82 Szcz\u0119sny|25 POR 80 Livakovi\u0107|2 TD 84 Cancelo|12 TD 75 Espart|15 DC 81 Christensen|
18 DC 81 G. Mart\xEDn|6 CC 85 Gavi|7 TRQ 86 Ferm\xEDn|20 TRQ 86 Olmo|22 MED 81 Bernal|17 AS 84 Gordon|14 ATT 83 Adeyemi|19 AD 79 Bardghji`),{shirt2:"#a3123f",pattern:1,light:!1,away:{shirt:"#f3c61e",shorts:"#f3c61e",socks:"#f3c61e",trim:"#0f3a8c",light:!0}}),vs($n("Man City","MCI","90deg,#6cabdd 70%,#ffffff 70%","#6cabdd","#f7f9fc","#6cabdd","#ffffff",`
1 POR 91 Donnarumma|21 TS 84 A\xEFt-Nouri|6 DC 86 Gu\xE9hi|3 DC 88 R. Dias|27 TD 83 M. Nunes|17 CC 87 E. Fern\xE1ndez|5 MED 85 Anderson|10 CC 87 Cherki|
11 AS 87 Doku|9 ATT 93 Haaland|47 AD 87 Foden|28 POR 82 Rulli|13 POR 72 Bettinelli|24 DC 87 Gvardiol|45 DC 82 Khusanov|22 DC 79 V. Reis|
82 TD 81 R. Lewis|33 CC 84 O'Reilly|8 CC 82 Kova\u010Di\u0107|32 MED 81 Bouaddi|42 AS 85 Semenyo|7 AD 84 I. Ndiaye|37 ATT 78 Allan`),{shirt2:"#6cabdd",pattern:0,light:!1,away:{shirt:"#17191f",shorts:"#17191f",socks:"#17191f",trim:"#d8f23c"}}),vs($n("Bayern","BAY","90deg,#dc052d 50%,#ffffff 50%","#dc052d","#dc052d","#dc052d","#ffffff",`
1 POR 86 Neuer|19 TS 86 A. Davies|2 DC 88 Upamecano|4 DC 87 Tah|27 TD 84 Laimer|45 CC 86 Pavlovi\u0107|6 MED 89 Kimmich|10 CC 90 Musiala|
14 AS 88 L. D\xEDaz|9 ATT 92 Kane|17 AD 91 Olise|40 POR 82 Urbig|26 POR 74 Ulreich|3 DC 84 Kim Min-jae|21 DC 82 It\u014D|44 TD 83 Stani\u0161i\u0107|
11 TS 82 Brown|23 TD 79 Boey|8 CC 81 Bischof|34 CC 82 Saibari|42 TRQ 84 Karl|47 CC 72 Daiber|39 CC 74 B. Ndiaye|7 AD 84 Gnabry`),{shirt2:"#dc052d",pattern:0,light:!1,away:{shirt:"#22262e",shorts:"#22262e",socks:"#22262e",trim:"#dc052d"}})];function Uo(i){let t=Ya[i].split("-").map(Number),e=[[-49,0,0]];return t.forEach((n,s)=>{for(let r=0;r<n;r++){let o=s/(t.length-1),a=n>2&&(r==0||r==n-1);e.push([-28+49*o+(a?s==0?4:s==t.length-1?-3:1:0),(r-(n-1)/2)*[0,0,13,s==0?12:18,13,11][n],o+1])}}),e}var Pr=[{name:"Nazionali",ids:Je.map((i,t)=>t).filter(i=>!Je[i].club)},{name:"Club",ids:Je.map((i,t)=>t).filter(i=>Je[i].club)}];function kf({colors:i}){let t=i.match(/#\w+|white/g);return[t.length<3?[t[0],t[0]===t[1]?t[0]:t[1],t[1]]:t.slice(0,3),i.startsWith("0deg")?1:0]}var Nf=i=>(i=i.slice(1),i.length===3&&(i=i.replace(/./g,"$&$&")),[0,2,4].map(t=>parseInt(i.slice(t,t+2),16)/255)),Ah=i=>{let t=Nf(i.shirt),e=Nf(i.shirt2&&i.pattern?i.shirt2:i.shirt);return t.map((n,s)=>(n+e[s])/2)},Xa=(i,t)=>{let e=Ah(i),n=Ah(t);return Math.hypot(...e.map((s,r)=>s-n[r]))};function Bf(i,t){if(Xa(i,t)>.68)return{};let e={pattern:0,shirt2:"",light:!1},n={...e,shirt:"#fafafa",shorts:"#f4f4ff",socks:"#efefff",trim:Ah(t)[0]>.9?"#101928":t.shirt,light:!0},s={...e,shirt:"#15223f",shorts:"#15223f",socks:"#15223f",trim:"#f4d35e"};return[t.away?{...e,...t.away}:n,n,s].reduce((o,a)=>Xa(i,o)>.5?o:Xa(i,a)>Xa(i,o)?a:o)}var Sd=0,uu=1,wd=2;var fu=1,$l=2,Di=3,Ki=0,rn=1,xe=2,ts=0,js=1,Ds=2,du=3,pu=4,Td=5,As=100,Ad=101,Ed=102,Cd=103,Rd=104,Id=200,Pd=201,Dd=202,zd=203,Sl=204,wl=205,Ld=206,Ud=207,Fd=208,Nd=209,kd=210,Bd=211,Od=212,Gd=213,Vd=214,Kl=0,jl=1,Ql=2,Qs=3,tc=4,ec=5,nc=6,ic=7,sc=0,Hd=1,Wd=2,es=0,qd=1,Xd=2,Yd=3,Zd=4,Jd=5,$d=6,Kd=7,eu="attached",jd="detached",mu=300,or=301,ar=302,rc=303,oc=304,ya=306,tr=1e3,Ts=1001,Tl=1002,En=1003,Qd=1004;var _a=1005;var ui=1006,ac=1007;var zi=1008;var mi=1009,gu=1010,xu=1011,uo=1012,lc=1013,zs=1014,ei=1015,ns=1016,cc=1017,hc=1018,fo=1020,vu=35902,yu=35899,_u=1021,bu=1022,Gn=1023,Kr=1026,po=1027,uc=1028,fc=1029,Mu=1030,dc=1031;var pc=1033,ba=33776,Ma=33777,Sa=33778,wa=33779,mc=35840,gc=35841,xc=35842,vc=35843,yc=36196,_c=37492,bc=37496,Mc=37808,Sc=37809,wc=37810,Tc=37811,Ac=37812,Ec=37813,Cc=37814,Rc=37815,Ic=37816,Pc=37817,Dc=37818,zc=37819,Lc=37820,Uc=37821,Fc=36492,Nc=36494,kc=36495,Bc=36283,Oc=36284,Gc=36285,Vc=36286;var Xo=2300,Al=2301,bl=2302,nu=2400,iu=2401,su=2402;var tp=3200,ep=3201;var Hc=0,np=1,is="",Oe="srgb",er="srgb-linear",Yo="linear",be="srgb";var Ks=7680;var ru=519,ip=512,sp=513,rp=514,Su=515,op=516,ap=517,lp=518,cp=519,El=35044,wu=35048;var Tu="300 es",hi=2e3,Zo=2001;var ji=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},hn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Eh=Math.PI/180,Cl=180/Math.PI;function Ji(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(hn[i&255]+hn[i>>8&255]+hn[i>>16&255]+hn[i>>24&255]+"-"+hn[t&255]+hn[t>>8&255]+"-"+hn[t>>16&15|64]+hn[t>>24&255]+"-"+hn[e&63|128]+hn[e>>8&255]+"-"+hn[e>>16&255]+hn[e>>24&255]+hn[n&255]+hn[n>>8&255]+hn[n>>16&255]+hn[n>>24&255]).toLowerCase()}function fe(i,t,e){return Math.max(t,Math.min(e,i))}function p0(i,t){return(i%t+t)%t}function Ch(i,t,e){return(1-e)*i+e*t}function Ii(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ee(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Ht=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=fe(this.x,t.x,e.x),this.y=fe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=fe(this.x,t,e),this.y=fe(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(fe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(fe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},fi=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],u=n[s+2],h=n[s+3],f=r[o+0],p=r[o+1],m=r[o+2],x=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h;return}if(a===1){t[e+0]=f,t[e+1]=p,t[e+2]=m,t[e+3]=x;return}if(h!==x||l!==f||c!==p||u!==m){let g=1-a,d=l*f+c*p+u*m+h*x,M=d>=0?1:-1,y=1-d*d;if(y>Number.EPSILON){let S=Math.sqrt(y),b=Math.atan2(S,d*M);g=Math.sin(g*b)/S,a=Math.sin(a*b)/S}let v=a*M;if(l=l*g+f*v,c=c*g+p*v,u=u*g+m*v,h=h*g+x*v,g===1-a){let S=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=S,c*=S,u*=S,h*=S}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],u=n[s+3],h=r[o],f=r[o+1],p=r[o+2],m=r[o+3];return t[e]=a*m+u*h+l*p-c*f,t[e+1]=l*m+u*f+c*h-a*p,t[e+2]=c*m+u*p+a*f-l*h,t[e+3]=u*m-a*h-l*f-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(s/2),h=a(r/2),f=l(n/2),p=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=f*u*h+c*p*m,this._y=c*p*h-f*u*m,this._z=c*u*m+f*p*h,this._w=c*u*h-f*p*m;break;case"YXZ":this._x=f*u*h+c*p*m,this._y=c*p*h-f*u*m,this._z=c*u*m-f*p*h,this._w=c*u*h+f*p*m;break;case"ZXY":this._x=f*u*h-c*p*m,this._y=c*p*h+f*u*m,this._z=c*u*m+f*p*h,this._w=c*u*h-f*p*m;break;case"ZYX":this._x=f*u*h-c*p*m,this._y=c*p*h+f*u*m,this._z=c*u*m-f*p*h,this._w=c*u*h+f*p*m;break;case"YZX":this._x=f*u*h+c*p*m,this._y=c*p*h+f*u*m,this._z=c*u*m-f*p*h,this._w=c*u*h-f*p*m;break;case"XZY":this._x=f*u*h-c*p*m,this._y=c*p*h-f*u*m,this._z=c*u*m+f*p*h,this._w=c*u*h+f*p*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],u=e[6],h=e[10],f=n+a+h;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(u-l)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(n>a&&n>h){let p=2*Math.sqrt(1+n-a-h);this._w=(u-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(a>h){let p=2*Math.sqrt(1+a-n-h);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+u)/p}else{let p=2*Math.sqrt(1+h-n-a);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(fe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-s*a,this._w=o*u-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let p=1-e;return this._w=p*o+e*this._w,this._x=p*n+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,a),h=Math.sin((1-e)*u)/c,f=Math.sin(e*u)/c;return this._w=o*h+this._w*f,this._x=n*h+this._x*f,this._y=s*h+this._y*f,this._z=r*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Of.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Of.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),u=2*(a*e-r*s),h=2*(r*n-o*e);return this.x=e+l*c+o*h-a*u,this.y=n+l*u+a*c-r*h,this.z=s+l*h+r*u-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=fe(this.x,t.x,e.x),this.y=fe(this.y,t.y,e.y),this.z=fe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=fe(this.x,t,e),this.y=fe(this.y,t,e),this.z=fe(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(fe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Rh.copy(this).projectOnVector(t),this.sub(Rh)}reflect(t){return this.sub(Rh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(fe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Rh=new H,Of=new fi,se=class i{constructor(t,e,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],h=n[7],f=n[2],p=n[5],m=n[8],x=s[0],g=s[3],d=s[6],M=s[1],y=s[4],v=s[7],S=s[2],b=s[5],E=s[8];return r[0]=o*x+a*M+l*S,r[3]=o*g+a*y+l*b,r[6]=o*d+a*v+l*E,r[1]=c*x+u*M+h*S,r[4]=c*g+u*y+h*b,r[7]=c*d+u*v+h*E,r[2]=f*x+p*M+m*S,r[5]=f*g+p*y+m*b,r[8]=f*d+p*v+m*E,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8];return e*o*u-e*a*c-n*r*u+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],h=u*o-a*c,f=a*l-u*r,p=c*r-o*l,m=e*h+n*f+s*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return t[0]=h*x,t[1]=(s*c-u*n)*x,t[2]=(a*n-s*o)*x,t[3]=f*x,t[4]=(u*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=p*x,t[7]=(n*l-c*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Ih.makeScale(t,e)),this}rotate(t){return this.premultiply(Ih.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ih.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Ih=new se;function Au(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function jr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function hp(){let i=jr("canvas");return i.style.display="block",i}var Gf={};function Qr(i){i in Gf||(Gf[i]=!0,console.warn(i))}function up(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Vf=new se().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Hf=new se().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function m0(){let i={enabled:!0,workingColorSpace:er,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===be&&(s.r=$i(s.r),s.g=$i(s.g),s.b=$i(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===be&&(s.r=$r(s.r),s.g=$r(s.g),s.b=$r(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===is?Yo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Qr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Qr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[er]:{primaries:t,whitePoint:n,transfer:Yo,toXYZ:Vf,fromXYZ:Hf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Oe},outputColorSpaceConfig:{drawingBufferColorSpace:Oe}},[Oe]:{primaries:t,whitePoint:n,transfer:be,toXYZ:Vf,fromXYZ:Hf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Oe}}}),i}var ge=m0();function $i(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function $r(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Dr,Rl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Dr===void 0&&(Dr=jr("canvas")),Dr.width=t.width,Dr.height=t.height;let s=Dr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Dr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=jr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=$i(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor($i(e[n]/255)*255):e[n]=$i(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},g0=0,to=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:g0++}),this.uuid=Ji(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ph(s[o].image)):r.push(Ph(s[o]))}else r=Ph(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Ph(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Rl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var x0=0,Dh=new H,pn=class i extends ji{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Ts,s=Ts,r=ui,o=zi,a=Gn,l=mi,c=i.DEFAULT_ANISOTROPY,u=is){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:x0++}),this.uuid=Ji(),this.name="",this.source=new to(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ht(0,0),this.repeat=new Ht(1,1),this.center=new Ht(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new se,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Dh).x}get height(){return this.source.getSize(Dh).y}get depth(){return this.source.getSize(Dh).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==mu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case tr:t.x=t.x-Math.floor(t.x);break;case Ts:t.x=t.x<0?0:1;break;case Tl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case tr:t.y=t.y-Math.floor(t.y);break;case Ts:t.y=t.y<0?0:1;break;case Tl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};pn.DEFAULT_IMAGE=null;pn.DEFAULT_MAPPING=mu;pn.DEFAULT_ANISOTROPY=1;var _e=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],u=l[4],h=l[8],f=l[1],p=l[5],m=l[9],x=l[2],g=l[6],d=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+x)<.1&&Math.abs(m+g)<.1&&Math.abs(c+p+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(c+1)/2,v=(p+1)/2,S=(d+1)/2,b=(u+f)/4,E=(h+x)/4,P=(m+g)/4;return y>v&&y>S?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=b/n,r=E/n):v>S?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=b/s,r=P/s):S<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),n=E/r,s=P/r),this.set(n,s,r,e),this}let M=Math.sqrt((g-m)*(g-m)+(h-x)*(h-x)+(f-u)*(f-u));return Math.abs(M)<.001&&(M=1),this.x=(g-m)/M,this.y=(h-x)/M,this.z=(f-u)/M,this.w=Math.acos((c+p+d-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=fe(this.x,t.x,e.x),this.y=fe(this.y,t.y,e.y),this.z=fe(this.z,t.z,e.z),this.w=fe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=fe(this.x,t,e),this.y=fe(this.y,t,e),this.z=fe(this.z,t,e),this.w=fe(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(fe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Il=class extends ji{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ui,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new _e(0,0,t,e),this.scissorTest=!1,this.viewport=new _e(0,0,t,e);let s={width:t,height:e,depth:n.depth},r=new pn(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:ui,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new to(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Fn=class extends Il{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Jo=class extends pn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=En,this.minFilter=En,this.wrapR=Ts,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Pl=class extends pn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=En,this.minFilter=En,this.wrapR=Ts,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var di=class{constructor(t=new H(1/0,1/0,1/0),e=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ai.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ai.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ai.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,ai):ai.fromBufferAttribute(r,o),ai.applyMatrix4(t.matrixWorld),this.expandByPoint(ai);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Za.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Za.copy(n.boundingBox)),Za.applyMatrix4(t.matrixWorld),this.union(Za)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ai),ai.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Fo),Ja.subVectors(this.max,Fo),zr.subVectors(t.a,Fo),Lr.subVectors(t.b,Fo),Ur.subVectors(t.c,Fo),ys.subVectors(Lr,zr),_s.subVectors(Ur,Lr),Ys.subVectors(zr,Ur);let e=[0,-ys.z,ys.y,0,-_s.z,_s.y,0,-Ys.z,Ys.y,ys.z,0,-ys.x,_s.z,0,-_s.x,Ys.z,0,-Ys.x,-ys.y,ys.x,0,-_s.y,_s.x,0,-Ys.y,Ys.x,0];return!zh(e,zr,Lr,Ur,Ja)||(e=[1,0,0,0,1,0,0,0,1],!zh(e,zr,Lr,Ur,Ja))?!1:($a.crossVectors(ys,_s),e=[$a.x,$a.y,$a.z],zh(e,zr,Lr,Ur,Ja))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ai).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ai).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Hi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Hi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Hi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Hi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Hi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Hi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Hi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Hi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Hi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Hi=[new H,new H,new H,new H,new H,new H,new H,new H],ai=new H,Za=new di,zr=new H,Lr=new H,Ur=new H,ys=new H,_s=new H,Ys=new H,Fo=new H,Ja=new H,$a=new H,Zs=new H;function zh(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Zs.fromArray(i,r);let a=s.x*Math.abs(Zs.x)+s.y*Math.abs(Zs.y)+s.z*Math.abs(Zs.z),l=t.dot(Zs),c=e.dot(Zs),u=n.dot(Zs);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var v0=new di,No=new H,Lh=new H,Mn=class{constructor(t=new H,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):v0.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;No.subVectors(t,this.center);let e=No.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(No,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Lh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(No.copy(t.center).add(Lh)),this.expandByPoint(No.copy(t.center).sub(Lh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Wi=new H,Uh=new H,Ka=new H,bs=new H,Fh=new H,ja=new H,Nh=new H,Es=class{constructor(t=new H,e=new H(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Wi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Wi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Wi.copy(this.origin).addScaledVector(this.direction,e),Wi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Uh.copy(t).add(e).multiplyScalar(.5),Ka.copy(e).sub(t).normalize(),bs.copy(this.origin).sub(Uh);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Ka),a=bs.dot(this.direction),l=-bs.dot(Ka),c=bs.lengthSq(),u=Math.abs(1-o*o),h,f,p,m;if(u>0)if(h=o*l-a,f=o*a-l,m=r*u,h>=0)if(f>=-m)if(f<=m){let x=1/u;h*=x,f*=x,p=h*(h+o*f+2*a)+f*(o*h+f+2*l)+c}else f=r,h=Math.max(0,-(o*f+a)),p=-h*h+f*(f+2*l)+c;else f=-r,h=Math.max(0,-(o*f+a)),p=-h*h+f*(f+2*l)+c;else f<=-m?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-l),r),p=-h*h+f*(f+2*l)+c):f<=m?(h=0,f=Math.min(Math.max(-r,-l),r),p=f*(f+2*l)+c):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-l),r),p=-h*h+f*(f+2*l)+c);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),p=-h*h+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Uh).addScaledVector(Ka,f),p}intersectSphere(t,e){Wi.subVectors(t.center,this.origin);let n=Wi.dot(this.direction),s=Wi.dot(Wi)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),u>=0?(r=(t.min.y-f.y)*u,o=(t.max.y-f.y)*u):(r=(t.max.y-f.y)*u,o=(t.min.y-f.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(t.min.z-f.z)*h,l=(t.max.z-f.z)*h):(a=(t.max.z-f.z)*h,l=(t.min.z-f.z)*h),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Wi)!==null}intersectTriangle(t,e,n,s,r){Fh.subVectors(e,t),ja.subVectors(n,t),Nh.crossVectors(Fh,ja);let o=this.direction.dot(Nh),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;bs.subVectors(this.origin,t);let l=a*this.direction.dot(ja.crossVectors(bs,ja));if(l<0)return null;let c=a*this.direction.dot(Fh.cross(bs));if(c<0||l+c>o)return null;let u=-a*bs.dot(Nh);return u<0?null:this.at(u/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ie=class i{constructor(t,e,n,s,r,o,a,l,c,u,h,f,p,m,x,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,u,h,f,p,m,x,g)}set(t,e,n,s,r,o,a,l,c,u,h,f,p,m,x,g){let d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=s,d[1]=r,d[5]=o,d[9]=a,d[13]=l,d[2]=c,d[6]=u,d[10]=h,d[14]=f,d[3]=p,d[7]=m,d[11]=x,d[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Fr.setFromMatrixColumn(t,0).length(),r=1/Fr.setFromMatrixColumn(t,1).length(),o=1/Fr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let f=o*u,p=o*h,m=a*u,x=a*h;e[0]=l*u,e[4]=-l*h,e[8]=c,e[1]=p+m*c,e[5]=f-x*c,e[9]=-a*l,e[2]=x-f*c,e[6]=m+p*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*u,p=l*h,m=c*u,x=c*h;e[0]=f+x*a,e[4]=m*a-p,e[8]=o*c,e[1]=o*h,e[5]=o*u,e[9]=-a,e[2]=p*a-m,e[6]=x+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*u,p=l*h,m=c*u,x=c*h;e[0]=f-x*a,e[4]=-o*h,e[8]=m+p*a,e[1]=p+m*a,e[5]=o*u,e[9]=x-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*u,p=o*h,m=a*u,x=a*h;e[0]=l*u,e[4]=m*c-p,e[8]=f*c+x,e[1]=l*h,e[5]=x*c+f,e[9]=p*c-m,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,p=o*c,m=a*l,x=a*c;e[0]=l*u,e[4]=x-f*h,e[8]=m*h+p,e[1]=h,e[5]=o*u,e[9]=-a*u,e[2]=-c*u,e[6]=p*h+m,e[10]=f-x*h}else if(t.order==="XZY"){let f=o*l,p=o*c,m=a*l,x=a*c;e[0]=l*u,e[4]=-h,e[8]=c*u,e[1]=f*h+x,e[5]=o*u,e[9]=p*h-m,e[2]=m*h-p,e[6]=a*u,e[10]=x*h+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(y0,t,_0)}lookAt(t,e,n){let s=this.elements;return zn.subVectors(t,e),zn.lengthSq()===0&&(zn.z=1),zn.normalize(),Ms.crossVectors(n,zn),Ms.lengthSq()===0&&(Math.abs(n.z)===1?zn.x+=1e-4:zn.z+=1e-4,zn.normalize(),Ms.crossVectors(n,zn)),Ms.normalize(),Qa.crossVectors(zn,Ms),s[0]=Ms.x,s[4]=Qa.x,s[8]=zn.x,s[1]=Ms.y,s[5]=Qa.y,s[9]=zn.y,s[2]=Ms.z,s[6]=Qa.z,s[10]=zn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],h=n[5],f=n[9],p=n[13],m=n[2],x=n[6],g=n[10],d=n[14],M=n[3],y=n[7],v=n[11],S=n[15],b=s[0],E=s[4],P=s[8],w=s[12],A=s[1],I=s[5],D=s[9],C=s[13],L=s[2],k=s[6],N=s[10],J=s[14],G=s[3],Q=s[7],Y=s[11],tt=s[15];return r[0]=o*b+a*A+l*L+c*G,r[4]=o*E+a*I+l*k+c*Q,r[8]=o*P+a*D+l*N+c*Y,r[12]=o*w+a*C+l*J+c*tt,r[1]=u*b+h*A+f*L+p*G,r[5]=u*E+h*I+f*k+p*Q,r[9]=u*P+h*D+f*N+p*Y,r[13]=u*w+h*C+f*J+p*tt,r[2]=m*b+x*A+g*L+d*G,r[6]=m*E+x*I+g*k+d*Q,r[10]=m*P+x*D+g*N+d*Y,r[14]=m*w+x*C+g*J+d*tt,r[3]=M*b+y*A+v*L+S*G,r[7]=M*E+y*I+v*k+S*Q,r[11]=M*P+y*D+v*N+S*Y,r[15]=M*w+y*C+v*J+S*tt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],u=t[2],h=t[6],f=t[10],p=t[14],m=t[3],x=t[7],g=t[11],d=t[15];return m*(+r*l*h-s*c*h-r*a*f+n*c*f+s*a*p-n*l*p)+x*(+e*l*p-e*c*f+r*o*f-s*o*p+s*c*u-r*l*u)+g*(+e*c*h-e*a*p-r*o*h+n*o*p+r*a*u-n*c*u)+d*(-s*a*u-e*l*h+e*a*f+s*o*h-n*o*f+n*l*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],h=t[9],f=t[10],p=t[11],m=t[12],x=t[13],g=t[14],d=t[15],M=h*g*c-x*f*c+x*l*p-a*g*p-h*l*d+a*f*d,y=m*f*c-u*g*c-m*l*p+o*g*p+u*l*d-o*f*d,v=u*x*c-m*h*c+m*a*p-o*x*p-u*a*d+o*h*d,S=m*h*l-u*x*l-m*a*f+o*x*f+u*a*g-o*h*g,b=e*M+n*y+s*v+r*S;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/b;return t[0]=M*E,t[1]=(x*f*r-h*g*r-x*s*p+n*g*p+h*s*d-n*f*d)*E,t[2]=(a*g*r-x*l*r+x*s*c-n*g*c-a*s*d+n*l*d)*E,t[3]=(h*l*r-a*f*r-h*s*c+n*f*c+a*s*p-n*l*p)*E,t[4]=y*E,t[5]=(u*g*r-m*f*r+m*s*p-e*g*p-u*s*d+e*f*d)*E,t[6]=(m*l*r-o*g*r-m*s*c+e*g*c+o*s*d-e*l*d)*E,t[7]=(o*f*r-u*l*r+u*s*c-e*f*c-o*s*p+e*l*p)*E,t[8]=v*E,t[9]=(m*h*r-u*x*r-m*n*p+e*x*p+u*n*d-e*h*d)*E,t[10]=(o*x*r-m*a*r+m*n*c-e*x*c-o*n*d+e*a*d)*E,t[11]=(u*a*r-o*h*r-u*n*c+e*h*c+o*n*p-e*a*p)*E,t[12]=S*E,t[13]=(u*x*s-m*h*s+m*n*f-e*x*f-u*n*g+e*h*g)*E,t[14]=(m*a*s-o*x*s-m*n*l+e*x*l+o*n*g-e*a*g)*E,t[15]=(o*h*s-u*a*s+u*n*l-e*h*l-o*n*f+e*a*f)*E,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+n,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,u=o+o,h=a+a,f=r*c,p=r*u,m=r*h,x=o*u,g=o*h,d=a*h,M=l*c,y=l*u,v=l*h,S=n.x,b=n.y,E=n.z;return s[0]=(1-(x+d))*S,s[1]=(p+v)*S,s[2]=(m-y)*S,s[3]=0,s[4]=(p-v)*b,s[5]=(1-(f+d))*b,s[6]=(g+M)*b,s[7]=0,s[8]=(m+y)*E,s[9]=(g-M)*E,s[10]=(1-(f+x))*E,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Fr.set(s[0],s[1],s[2]).length(),o=Fr.set(s[4],s[5],s[6]).length(),a=Fr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],li.copy(this);let c=1/r,u=1/o,h=1/a;return li.elements[0]*=c,li.elements[1]*=c,li.elements[2]*=c,li.elements[4]*=u,li.elements[5]*=u,li.elements[6]*=u,li.elements[8]*=h,li.elements[9]*=h,li.elements[10]*=h,e.setFromRotationMatrix(li),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=hi,l=!1){let c=this.elements,u=2*r/(e-t),h=2*r/(n-s),f=(e+t)/(e-t),p=(n+s)/(n-s),m,x;if(l)m=r/(o-r),x=o*r/(o-r);else if(a===hi)m=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Zo)m=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=hi,l=!1){let c=this.elements,u=2/(e-t),h=2/(n-s),f=-(e+t)/(e-t),p=-(n+s)/(n-s),m,x;if(l)m=1/(o-r),x=o/(o-r);else if(a===hi)m=-2/(o-r),x=-(o+r)/(o-r);else if(a===Zo)m=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=h,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Fr=new H,li=new ie,y0=new H(0,0,0),_0=new H(1,1,1),Ms=new H,Qa=new H,zn=new H,Wf=new ie,qf=new fi,jn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],h=s[2],f=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(fe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-fe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(fe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-fe(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(fe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-fe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Wf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Wf,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return qf.setFromEuler(this),this.setFromQuaternion(qf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};jn.DEFAULT_ORDER="XYZ";var eo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},b0=0,Xf=new H,Nr=new fi,qi=new ie,tl=new H,ko=new H,M0=new H,S0=new fi,Yf=new H(1,0,0),Zf=new H(0,1,0),Jf=new H(0,0,1),$f={type:"added"},w0={type:"removed"},kr={type:"childadded",child:null},kh={type:"childremoved",child:null},Ie=class i extends ji{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:b0++}),this.uuid=Ji(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new H,e=new jn,n=new fi,s=new H(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ie},normalMatrix:{value:new se}}),this.matrix=new ie,this.matrixWorld=new ie,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new eo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Nr.setFromAxisAngle(t,e),this.quaternion.multiply(Nr),this}rotateOnWorldAxis(t,e){return Nr.setFromAxisAngle(t,e),this.quaternion.premultiply(Nr),this}rotateX(t){return this.rotateOnAxis(Yf,t)}rotateY(t){return this.rotateOnAxis(Zf,t)}rotateZ(t){return this.rotateOnAxis(Jf,t)}translateOnAxis(t,e){return Xf.copy(t).applyQuaternion(this.quaternion),this.position.add(Xf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Yf,t)}translateY(t){return this.translateOnAxis(Zf,t)}translateZ(t){return this.translateOnAxis(Jf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(qi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?tl.copy(t):tl.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ko.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?qi.lookAt(ko,tl,this.up):qi.lookAt(tl,ko,this.up),this.quaternion.setFromRotationMatrix(qi),s&&(qi.extractRotation(s.matrixWorld),Nr.setFromRotationMatrix(qi),this.quaternion.premultiply(Nr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent($f),kr.child=t,this.dispatchEvent(kr),kr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(w0),kh.child=t,this.dispatchEvent(kh),kh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),qi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),qi.multiply(t.parent.matrixWorld)),t.applyMatrix4(qi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent($f),kr.child=t,this.dispatchEvent(kr),kr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ko,t,M0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ko,S0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(t.shapes,h)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),u=o(t.images),h=o(t.shapes),f=o(t.skeletons),p=o(t.animations),m=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Ie.DEFAULT_UP=new H(0,1,0);Ie.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ie.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ci=new H,Xi=new H,Bh=new H,Yi=new H,Br=new H,Or=new H,Kf=new H,Oh=new H,Gh=new H,Vh=new H,Hh=new _e,Wh=new _e,qh=new _e,Zi=class i{constructor(t=new H,e=new H,n=new H){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ci.subVectors(t,e),s.cross(ci);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){ci.subVectors(s,e),Xi.subVectors(n,e),Bh.subVectors(t,e);let o=ci.dot(ci),a=ci.dot(Xi),l=ci.dot(Bh),c=Xi.dot(Xi),u=Xi.dot(Bh),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;let f=1/h,p=(c*l-a*u)*f,m=(o*u-a*l)*f;return r.set(1-p-m,m,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Yi)===null?!1:Yi.x>=0&&Yi.y>=0&&Yi.x+Yi.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Yi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Yi.x),l.addScaledVector(o,Yi.y),l.addScaledVector(a,Yi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Hh.setScalar(0),Wh.setScalar(0),qh.setScalar(0),Hh.fromBufferAttribute(t,e),Wh.fromBufferAttribute(t,n),qh.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Hh,r.x),o.addScaledVector(Wh,r.y),o.addScaledVector(qh,r.z),o}static isFrontFacing(t,e,n,s){return ci.subVectors(n,e),Xi.subVectors(t,e),ci.cross(Xi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ci.subVectors(this.c,this.b),Xi.subVectors(this.a,this.b),ci.cross(Xi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Br.subVectors(s,n),Or.subVectors(r,n),Oh.subVectors(t,n);let l=Br.dot(Oh),c=Or.dot(Oh);if(l<=0&&c<=0)return e.copy(n);Gh.subVectors(t,s);let u=Br.dot(Gh),h=Or.dot(Gh);if(u>=0&&h<=u)return e.copy(s);let f=l*h-u*c;if(f<=0&&l>=0&&u<=0)return o=l/(l-u),e.copy(n).addScaledVector(Br,o);Vh.subVectors(t,r);let p=Br.dot(Vh),m=Or.dot(Vh);if(m>=0&&p<=m)return e.copy(r);let x=p*c-l*m;if(x<=0&&c>=0&&m<=0)return a=c/(c-m),e.copy(n).addScaledVector(Or,a);let g=u*m-p*h;if(g<=0&&h-u>=0&&p-m>=0)return Kf.subVectors(r,s),a=(h-u)/(h-u+(p-m)),e.copy(s).addScaledVector(Kf,a);let d=1/(g+x+f);return o=x*d,a=f*d,e.copy(n).addScaledVector(Br,o).addScaledVector(Or,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},fp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ss={h:0,s:0,l:0},el={h:0,s:0,l:0};function Xh(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Tt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Oe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ge.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ge.workingColorSpace){return this.r=t,this.g=e,this.b=n,ge.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ge.workingColorSpace){if(t=p0(t,1),e=fe(e,0,1),n=fe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Xh(o,r,t+1/3),this.g=Xh(o,r,t),this.b=Xh(o,r,t-1/3)}return ge.colorSpaceToWorking(this,s),this}setStyle(t,e=Oe){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Oe){let n=fp[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=$i(t.r),this.g=$i(t.g),this.b=$i(t.b),this}copyLinearToSRGB(t){return this.r=$r(t.r),this.g=$r(t.g),this.b=$r(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Oe){return ge.workingToColorSpace(un.copy(this),t),Math.round(fe(un.r*255,0,255))*65536+Math.round(fe(un.g*255,0,255))*256+Math.round(fe(un.b*255,0,255))}getHexString(t=Oe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ge.workingColorSpace){ge.workingToColorSpace(un.copy(this),e);let n=un.r,s=un.g,r=un.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=ge.workingColorSpace){return ge.workingToColorSpace(un.copy(this),e),t.r=un.r,t.g=un.g,t.b=un.b,t}getStyle(t=Oe){ge.workingToColorSpace(un.copy(this),t);let e=un.r,n=un.g,s=un.b;return t!==Oe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ss),this.setHSL(Ss.h+t,Ss.s+e,Ss.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ss),t.getHSL(el);let n=Ch(Ss.h,el.h,e),s=Ch(Ss.s,el.s,e),r=Ch(Ss.l,el.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},un=new Tt;Tt.NAMES=fp;var T0=0,Nn=class extends ji{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:T0++}),this.uuid=Ji(),this.name="",this.type="Material",this.blending=js,this.side=Ki,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Sl,this.blendDst=wl,this.blendEquation=As,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Tt(0,0,0),this.blendAlpha=0,this.depthFunc=Qs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ru,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ks,this.stencilZFail=Ks,this.stencilZPass=Ks,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==js&&(n.blending=this.blending),this.side!==Ki&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Sl&&(n.blendSrc=this.blendSrc),this.blendDst!==wl&&(n.blendDst=this.blendDst),this.blendEquation!==As&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Qs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ru&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ks&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ks&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ks&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},De=class extends Nn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Tt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jn,this.combine=sc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Xe=new H,nl=new Ht,A0=0,Fe=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:A0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=El,this.updateRanges=[],this.gpuType=ei,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)nl.fromBufferAttribute(this,e),nl.applyMatrix3(t),this.setXY(e,nl.x,nl.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.applyMatrix3(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.applyMatrix4(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.applyNormalMatrix(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.transformDirection(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Ii(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ee(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ii(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ee(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ii(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ee(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ii(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ee(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ii(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ee(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ee(e,this.array),n=Ee(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Ee(e,this.array),n=Ee(n,this.array),s=Ee(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Ee(e,this.array),n=Ee(n,this.array),s=Ee(s,this.array),r=Ee(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==El&&(t.usage=this.usage),t}};var $o=class extends Fe{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ko=class extends Fe{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Wt=class extends Fe{constructor(t,e,n){super(new Float32Array(t),e,n)}},E0=0,Kn=new ie,Yh=new Ie,Gr=new H,Ln=new di,Bo=new di,Qe=new H,ue=class i extends ji{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:E0++}),this.uuid=Ji(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Au(t)?Ko:$o)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new se().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Kn.makeRotationFromQuaternion(t),this.applyMatrix4(Kn),this}rotateX(t){return Kn.makeRotationX(t),this.applyMatrix4(Kn),this}rotateY(t){return Kn.makeRotationY(t),this.applyMatrix4(Kn),this}rotateZ(t){return Kn.makeRotationZ(t),this.applyMatrix4(Kn),this}translate(t,e,n){return Kn.makeTranslation(t,e,n),this.applyMatrix4(Kn),this}scale(t,e,n){return Kn.makeScale(t,e,n),this.applyMatrix4(Kn),this}lookAt(t){return Yh.lookAt(t),Yh.updateMatrix(),this.applyMatrix4(Yh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Gr).negate(),this.translate(Gr.x,Gr.y,Gr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Wt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new di);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Ln.setFromBufferAttribute(r),this.morphTargetsRelative?(Qe.addVectors(this.boundingBox.min,Ln.min),this.boundingBox.expandByPoint(Qe),Qe.addVectors(this.boundingBox.max,Ln.max),this.boundingBox.expandByPoint(Qe)):(this.boundingBox.expandByPoint(Ln.min),this.boundingBox.expandByPoint(Ln.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Mn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(t){let n=this.boundingSphere.center;if(Ln.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Bo.setFromBufferAttribute(a),this.morphTargetsRelative?(Qe.addVectors(Ln.min,Bo.min),Ln.expandByPoint(Qe),Qe.addVectors(Ln.max,Bo.max),Ln.expandByPoint(Qe)):(Ln.expandByPoint(Bo.min),Ln.expandByPoint(Bo.max))}Ln.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Qe.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Qe));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Qe.fromBufferAttribute(a,c),l&&(Gr.fromBufferAttribute(t,c),Qe.add(Gr)),s=Math.max(s,n.distanceToSquared(Qe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Fe(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let P=0;P<n.count;P++)a[P]=new H,l[P]=new H;let c=new H,u=new H,h=new H,f=new Ht,p=new Ht,m=new Ht,x=new H,g=new H;function d(P,w,A){c.fromBufferAttribute(n,P),u.fromBufferAttribute(n,w),h.fromBufferAttribute(n,A),f.fromBufferAttribute(r,P),p.fromBufferAttribute(r,w),m.fromBufferAttribute(r,A),u.sub(c),h.sub(c),p.sub(f),m.sub(f);let I=1/(p.x*m.y-m.x*p.y);isFinite(I)&&(x.copy(u).multiplyScalar(m.y).addScaledVector(h,-p.y).multiplyScalar(I),g.copy(h).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(I),a[P].add(x),a[w].add(x),a[A].add(x),l[P].add(g),l[w].add(g),l[A].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let P=0,w=M.length;P<w;++P){let A=M[P],I=A.start,D=A.count;for(let C=I,L=I+D;C<L;C+=3)d(t.getX(C+0),t.getX(C+1),t.getX(C+2))}let y=new H,v=new H,S=new H,b=new H;function E(P){S.fromBufferAttribute(s,P),b.copy(S);let w=a[P];y.copy(w),y.sub(S.multiplyScalar(S.dot(w))).normalize(),v.crossVectors(b,w);let I=v.dot(l[P])<0?-1:1;o.setXYZW(P,y.x,y.y,y.z,I)}for(let P=0,w=M.length;P<w;++P){let A=M[P],I=A.start,D=A.count;for(let C=I,L=I+D;C<L;C+=3)E(t.getX(C+0)),E(t.getX(C+1)),E(t.getX(C+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Fe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let s=new H,r=new H,o=new H,a=new H,l=new H,c=new H,u=new H,h=new H;if(t)for(let f=0,p=t.count;f<p;f+=3){let m=t.getX(f+0),x=t.getX(f+1),g=t.getX(f+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,g),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),a.add(u),l.add(u),c.add(u),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,p=e.count;f<p;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Qe.fromBufferAttribute(t,e),Qe.normalize(),t.setXYZ(e,Qe.x,Qe.y,Qe.z)}toNonIndexed(){function t(a,l){let c=a.array,u=a.itemSize,h=a.normalized,f=new c.constructor(l.length*u),p=0,m=0;for(let x=0,g=l.length;x<g;x++){a.isInterleavedBufferAttribute?p=l[x]*a.data.stride+a.offset:p=l[x]*u;for(let d=0;d<u;d++)f[m++]=c[p++]}return new Fe(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,h=c.length;u<h;u++){let f=c[u],p=t(f,n);l.push(p)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){let p=c[h];u.push(p.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],h=r[c];for(let f=0,p=h.length;f<p;f++)u.push(h[f].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},jf=new ie,Js=new Es,il=new Mn,Qf=new H,sl=new H,rl=new H,ol=new H,Zh=new H,al=new H,td=new H,ll=new H,ce=class extends Ie{constructor(t=new ue,e=new De){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){al.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=a[l],h=r[l];u!==0&&(Zh.fromBufferAttribute(h,t),o?al.addScaledVector(Zh,u):al.addScaledVector(Zh.sub(e),u))}e.add(al)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),il.copy(n.boundingSphere),il.applyMatrix4(r),Js.copy(t.ray).recast(t.near),!(il.containsPoint(Js.origin)===!1&&(Js.intersectSphere(il,Qf)===null||Js.origin.distanceToSquared(Qf)>(t.far-t.near)**2))&&(jf.copy(r).invert(),Js.copy(t.ray).applyMatrix4(jf),!(n.boundingBox!==null&&Js.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Js)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=f.length;m<x;m++){let g=f[m],d=o[g.materialIndex],M=Math.max(g.start,p.start),y=Math.min(a.count,Math.min(g.start+g.count,p.start+p.count));for(let v=M,S=y;v<S;v+=3){let b=a.getX(v),E=a.getX(v+1),P=a.getX(v+2);s=cl(this,d,t,n,c,u,h,b,E,P),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,p.start),x=Math.min(a.count,p.start+p.count);for(let g=m,d=x;g<d;g+=3){let M=a.getX(g),y=a.getX(g+1),v=a.getX(g+2);s=cl(this,o,t,n,c,u,h,M,y,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,x=f.length;m<x;m++){let g=f[m],d=o[g.materialIndex],M=Math.max(g.start,p.start),y=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let v=M,S=y;v<S;v+=3){let b=v,E=v+1,P=v+2;s=cl(this,d,t,n,c,u,h,b,E,P),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let g=m,d=x;g<d;g+=3){let M=g,y=g+1,v=g+2;s=cl(this,o,t,n,c,u,h,M,y,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function C0(i,t,e,n,s,r,o,a){let l;if(t.side===rn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Ki,a),l===null)return null;ll.copy(a),ll.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(ll);return c<e.near||c>e.far?null:{distance:c,point:ll.clone(),object:i}}function cl(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,sl),i.getVertexPosition(l,rl),i.getVertexPosition(c,ol);let u=C0(i,t,e,n,sl,rl,ol,td);if(u){let h=new H;Zi.getBarycoord(td,sl,rl,ol,h),s&&(u.uv=Zi.getInterpolatedAttribute(s,a,l,c,h,new Ht)),r&&(u.uv1=Zi.getInterpolatedAttribute(r,a,l,c,h,new Ht)),o&&(u.normal=Zi.getInterpolatedAttribute(o,a,l,c,h,new H),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new H,materialIndex:0};Zi.getNormal(sl,rl,ol,f.normal),u.face=f,u.barycoord=h}return u}var tn=class i extends ue{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],h=[],f=0,p=0;m("z","y","x",-1,-1,n,e,t,o,r,0),m("z","y","x",1,-1,n,e,-t,o,r,1),m("x","z","y",1,1,t,n,e,s,o,2),m("x","z","y",1,-1,t,n,-e,s,o,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Wt(c,3)),this.setAttribute("normal",new Wt(u,3)),this.setAttribute("uv",new Wt(h,2));function m(x,g,d,M,y,v,S,b,E,P,w){let A=v/E,I=S/P,D=v/2,C=S/2,L=b/2,k=E+1,N=P+1,J=0,G=0,Q=new H;for(let Y=0;Y<N;Y++){let tt=Y*I-C;for(let ut=0;ut<k;ut++){let wt=ut*A-D;Q[x]=wt*M,Q[g]=tt*y,Q[d]=L,c.push(Q.x,Q.y,Q.z),Q[x]=0,Q[g]=0,Q[d]=b>0?1:-1,u.push(Q.x,Q.y,Q.z),h.push(ut/E),h.push(1-Y/P),J+=1}}for(let Y=0;Y<P;Y++)for(let tt=0;tt<E;tt++){let ut=f+tt+k*Y,wt=f+tt+k*(Y+1),Nt=f+(tt+1)+k*(Y+1),_t=f+(tt+1)+k*Y;l.push(ut,wt,_t),l.push(wt,Nt,_t),G+=6}a.addGroup(p,G,w),p+=G,f+=J}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function lr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function mn(i){let t={};for(let e=0;e<i.length;e++){let n=lr(i[e]);for(let s in n)t[s]=n[s]}return t}function R0(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Eu(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ge.workingColorSpace}var dp={clone:lr,merge:mn},I0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,P0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,kn=class extends Nn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=I0,this.fragmentShader=P0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=lr(t.uniforms),this.uniformsGroups=R0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},jo=class extends Ie{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ie,this.projectionMatrix=new ie,this.projectionMatrixInverse=new ie,this.coordinateSystem=hi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ws=new H,ed=new Ht,nd=new Ht,fn=class extends jo{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Cl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Eh*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Cl*2*Math.atan(Math.tan(Eh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ws.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ws.x,ws.y).multiplyScalar(-t/ws.z),ws.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ws.x,ws.y).multiplyScalar(-t/ws.z)}getViewSize(t,e){return this.getViewBounds(t,ed,nd),e.subVectors(nd,ed)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Eh*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Vr=-90,Hr=1,Dl=class extends Ie{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new fn(Vr,Hr,t,e);s.layers=this.layers,this.add(s);let r=new fn(Vr,Hr,t,e);r.layers=this.layers,this.add(r);let o=new fn(Vr,Hr,t,e);o.layers=this.layers,this.add(o);let a=new fn(Vr,Hr,t,e);a.layers=this.layers,this.add(a);let l=new fn(Vr,Hr,t,e);l.layers=this.layers,this.add(l);let c=new fn(Vr,Hr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===hi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Zo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,h=t.getRenderTarget(),f=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,u),t.setRenderTarget(h,f,p),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Qo=class extends pn{constructor(t=[],e=or,n,s,r,o,a,l,c,u){super(t,e,n,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},zl=class extends Fn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Qo(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new tn(5,5,5),r=new kn({name:"CubemapFromEquirect",uniforms:lr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:rn,blending:ts});r.uniforms.tEquirect.value=e;let o=new ce(s,r),a=e.minFilter;return e.minFilter===zi&&(e.minFilter=ui),new Dl(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},dn=class extends Ie{constructor(){super(),this.isGroup=!0,this.type="Group"}},D0={type:"move"},no=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new dn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new dn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new dn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,n),d=this._getHandJoint(c,x);g!==null&&(d.matrix.fromArray(g.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=g.radius),d.visible=g!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),p=.02,m=.005;c.inputState.pinching&&f>p+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=p-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(D0)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new dn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},ta=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Tt(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var nr=class extends Ie{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new jn,this.environmentIntensity=1,this.environmentRotation=new jn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},ea=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=El,this.updateRanges=[],this.version=0,this.uuid=Ji()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ji()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ji()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},bn=new H,io=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)bn.fromBufferAttribute(this,e),bn.applyMatrix4(t),this.setXYZ(e,bn.x,bn.y,bn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)bn.fromBufferAttribute(this,e),bn.applyNormalMatrix(t),this.setXYZ(e,bn.x,bn.y,bn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)bn.fromBufferAttribute(this,e),bn.transformDirection(t),this.setXYZ(e,bn.x,bn.y,bn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Ii(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ee(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=Ee(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Ee(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Ee(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Ee(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Ii(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Ii(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Ii(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Ii(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ee(e,this.array),n=Ee(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ee(e,this.array),n=Ee(n,this.array),s=Ee(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ee(e,this.array),n=Ee(n,this.array),s=Ee(s,this.array),r=Ee(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Fe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},so=class extends Nn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Tt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Wr,Oo=new H,qr=new H,Xr=new H,Yr=new Ht,Go=new Ht,pp=new ie,hl=new H,Vo=new H,ul=new H,id=new Ht,Jh=new Ht,sd=new Ht,na=class extends Ie{constructor(t=new so){if(super(),this.isSprite=!0,this.type="Sprite",Wr===void 0){Wr=new ue;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new ea(e,5);Wr.setIndex([0,1,2,0,2,3]),Wr.setAttribute("position",new io(n,3,0,!1)),Wr.setAttribute("uv",new io(n,2,3,!1))}this.geometry=Wr,this.material=t,this.center=new Ht(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),qr.setFromMatrixScale(this.matrixWorld),pp.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Xr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&qr.multiplyScalar(-Xr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;fl(hl.set(-.5,-.5,0),Xr,o,qr,s,r),fl(Vo.set(.5,-.5,0),Xr,o,qr,s,r),fl(ul.set(.5,.5,0),Xr,o,qr,s,r),id.set(0,0),Jh.set(1,0),sd.set(1,1);let a=t.ray.intersectTriangle(hl,Vo,ul,!1,Oo);if(a===null&&(fl(Vo.set(-.5,.5,0),Xr,o,qr,s,r),Jh.set(0,1),a=t.ray.intersectTriangle(hl,ul,Vo,!1,Oo),a===null))return;let l=t.ray.origin.distanceTo(Oo);l<t.near||l>t.far||e.push({distance:l,point:Oo.clone(),uv:Zi.getInterpolation(Oo,hl,Vo,ul,id,Jh,sd,new Ht),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function fl(i,t,e,n,s,r){Yr.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Go.x=r*Yr.x-s*Yr.y,Go.y=s*Yr.x+r*Yr.y):Go.copy(Yr),i.copy(t),i.x+=Go.x,i.y+=Go.y,i.applyMatrix4(pp)}var rd=new H,od=new _e,ad=new _e,z0=new H,ld=new ie,dl=new H,$h=new Mn,cd=new ie,Kh=new Es,ia=class extends ce{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=eu,this.bindMatrix=new ie,this.bindMatrixInverse=new ie,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new di),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,dl),this.boundingBox.expandByPoint(dl)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Mn),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,dl),this.boundingSphere.expandByPoint(dl)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),$h.copy(this.boundingSphere),$h.applyMatrix4(s),t.ray.intersectsSphere($h)!==!1&&(cd.copy(s).invert(),Kh.copy(t.ray).applyMatrix4(cd),!(this.boundingBox!==null&&Kh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Kh)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new _e,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===eu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===jd?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;od.fromBufferAttribute(s.attributes.skinIndex,t),ad.fromBufferAttribute(s.attributes.skinWeight,t),rd.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){let o=ad.getComponent(r);if(o!==0){let a=od.getComponent(r);ld.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(z0.copy(rd).applyMatrix4(ld),o)}}return e.applyMatrix4(this.bindMatrixInverse)}},ro=class extends Ie{constructor(){super(),this.isBone=!0,this.type="Bone"}},sa=class extends pn{constructor(t=null,e=1,n=1,s,r,o,a,l,c=En,u=En,h,f){super(null,o,a,l,c,u,s,r,h,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},hd=new ie,L0=new ie,ra=class i{constructor(t=[],e=[]){this.uuid=Ji(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new ie)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new ie;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=t.length;r<o;r++){let a=t[r]?t[r].matrixWorld:L0;hd.multiplyMatrices(a,e[r]),hd.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new sa(e,t,t,Gn,ei);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],o=e[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new ro),this.bones.push(o),this.boneInverses.push(new ie().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let o=e[s];t.bones.push(o.uuid);let a=n[s];t.boneInverses.push(a.toArray())}return t}},Qn=class extends Fe{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Zr=new ie,ud=new ie,pl=[],fd=new di,U0=new ie,Ho=new ce,Wo=new Mn,Cn=class extends ce{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Qn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,U0)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new di),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Zr),fd.copy(t.boundingBox).applyMatrix4(Zr),this.boundingBox.union(fd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Mn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Zr),Wo.copy(t.boundingSphere).applyMatrix4(Zr),this.boundingSphere.union(Wo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Ho.geometry=this.geometry,Ho.material=this.material,Ho.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Wo.copy(this.boundingSphere),Wo.applyMatrix4(n),t.ray.intersectsSphere(Wo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Zr),ud.multiplyMatrices(n,Zr),Ho.matrixWorld=ud,Ho.raycast(t,pl);for(let o=0,a=pl.length;o<a;o++){let l=pl[o];l.instanceId=r,l.object=this,e.push(l)}pl.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Qn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new sa(new Float32Array(s*this.count),s,this.count,uc,ei));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},jh=new H,F0=new H,N0=new se,Un=class{constructor(t=new H(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=jh.subVectors(n,e).cross(F0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(jh),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||N0.getNormalMatrix(t),s=this.coplanarPoint(jh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},$s=new Mn,k0=new Ht(.5,.5),ml=new H,Cs=class{constructor(t=new Un,e=new Un,n=new Un,s=new Un,r=new Un,o=new Un){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=hi,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],h=r[5],f=r[6],p=r[7],m=r[8],x=r[9],g=r[10],d=r[11],M=r[12],y=r[13],v=r[14],S=r[15];if(s[0].setComponents(c-o,p-u,d-m,S-M).normalize(),s[1].setComponents(c+o,p+u,d+m,S+M).normalize(),s[2].setComponents(c+a,p+h,d+x,S+y).normalize(),s[3].setComponents(c-a,p-h,d-x,S-y).normalize(),n)s[4].setComponents(l,f,g,v).normalize(),s[5].setComponents(c-l,p-f,d-g,S-v).normalize();else if(s[4].setComponents(c-l,p-f,d-g,S-v).normalize(),e===hi)s[5].setComponents(c+l,p+f,d+g,S+v).normalize();else if(e===Zo)s[5].setComponents(l,f,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),$s.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),$s.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere($s)}intersectsSprite(t){$s.center.set(0,0,0);let e=k0.distanceTo(t.center);return $s.radius=.7071067811865476+e,$s.applyMatrix4(t.matrixWorld),this.intersectsSphere($s)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(ml.x=s.normal.x>0?t.max.x:t.min.x,ml.y=s.normal.y>0?t.max.y:t.min.y,ml.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ml)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var oo=class extends Nn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Tt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Ll=new H,Ul=new H,dd=new ie,qo=new Es,gl=new Mn,Qh=new H,pd=new H,Fl=class extends Ie{constructor(t=new ue,e=new oo){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Ll.fromBufferAttribute(e,s-1),Ul.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Ll.distanceTo(Ul);t.setAttribute("lineDistance",new Wt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),gl.copy(n.boundingSphere),gl.applyMatrix4(s),gl.radius+=r,t.ray.intersectsSphere(gl)===!1)return;dd.copy(s).invert(),qo.copy(t.ray).applyMatrix4(dd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){let p=Math.max(0,o.start),m=Math.min(u.count,o.start+o.count);for(let x=p,g=m-1;x<g;x+=c){let d=u.getX(x),M=u.getX(x+1),y=xl(this,t,qo,l,d,M,x);y&&e.push(y)}if(this.isLineLoop){let x=u.getX(m-1),g=u.getX(p),d=xl(this,t,qo,l,x,g,m-1);d&&e.push(d)}}else{let p=Math.max(0,o.start),m=Math.min(f.count,o.start+o.count);for(let x=p,g=m-1;x<g;x+=c){let d=xl(this,t,qo,l,x,x+1,x);d&&e.push(d)}if(this.isLineLoop){let x=xl(this,t,qo,l,m-1,p,m-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function xl(i,t,e,n,s,r,o){let a=i.geometry.attributes.position;if(Ll.fromBufferAttribute(a,s),Ul.fromBufferAttribute(a,r),e.distanceSqToSegment(Ll,Ul,Qh,pd)>n)return;Qh.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Qh);if(!(c<t.near||c>t.far))return{distance:c,point:pd.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var md=new H,gd=new H,oa=class extends Fl{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)md.fromBufferAttribute(e,s),gd.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+md.distanceTo(gd);t.setAttribute("lineDistance",new Wt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var ao=class extends Nn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Tt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},xd=new ie,ou=new Es,vl=new Mn,yl=new H,aa=class extends Ie{constructor(t=new ue,e=new ao){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),vl.copy(n.boundingSphere),vl.applyMatrix4(s),vl.radius+=r,t.ray.intersectsSphere(vl)===!1)return;xd.copy(s).invert(),ou.copy(t.ray).applyMatrix4(xd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,h=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let m=f,x=p;m<x;m++){let g=c.getX(m);yl.fromBufferAttribute(h,g),vd(yl,g,l,s,t,e,this)}}else{let f=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let m=f,x=p;m<x;m++)yl.fromBufferAttribute(h,m),vd(yl,m,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function vd(i,t,e,n,s,r,o){let a=ou.distanceSqToPoint(i);if(a<e){let l=new H;ou.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var ti=class extends pn{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},la=class extends pn{constructor(t,e,n=zs,s,r,o,a=En,l=En,c,u=Kr,h=1){if(u!==Kr&&u!==po)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:h};super(f,s,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new to(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},ca=class extends pn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ir=class i extends ue{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],u=e/2,h=Math.PI/2*t,f=e,p=2*h+f,m=n*2+r,x=s+1,g=new H,d=new H;for(let M=0;M<=m;M++){let y=0,v=0,S=0,b=0;if(M<=n){let w=M/n,A=w*Math.PI/2;v=-u-t*Math.cos(A),S=t*Math.sin(A),b=-t*Math.cos(A),y=w*h}else if(M<=n+r){let w=(M-n)/r;v=-u+w*e,S=t,b=0,y=h+w*f}else{let w=(M-n-r)/n,A=w*Math.PI/2;v=u+t*Math.sin(A),S=t*Math.cos(A),b=t*Math.sin(A),y=h+f+w*h}let E=Math.max(0,Math.min(1,y/p)),P=0;M===0?P=.5/s:M===m&&(P=-.5/s);for(let w=0;w<=s;w++){let A=w/s,I=A*Math.PI*2,D=Math.sin(I),C=Math.cos(I);d.x=-S*C,d.y=v,d.z=S*D,a.push(d.x,d.y,d.z),g.set(-S*C,b,S*D),g.normalize(),l.push(g.x,g.y,g.z),c.push(A+P,E)}if(M>0){let w=(M-1)*x;for(let A=0;A<s;A++){let I=w+A,D=w+A+1,C=M*x+A,L=M*x+A+1;o.push(I,D,C),o.push(D,L,C)}}}this.setIndex(o),this.setAttribute("position",new Wt(a,3)),this.setAttribute("normal",new Wt(l,3)),this.setAttribute("uv",new Wt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Pi=class i extends ue{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new H,u=new Ht;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,f=3;h<=e;h++,f+=3){let p=n+h/e*s;c.x=t*Math.cos(p),c.y=t*Math.sin(p),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[f]/t+1)/2,u.y=(o[f+1]/t+1)/2,l.push(u.x,u.y)}for(let h=1;h<=e;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new Wt(o,3)),this.setAttribute("normal",new Wt(a,3)),this.setAttribute("uv",new Wt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Ye=class i extends ue{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],f=[],p=[],m=0,x=[],g=n/2,d=0;M(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(u),this.setAttribute("position",new Wt(h,3)),this.setAttribute("normal",new Wt(f,3)),this.setAttribute("uv",new Wt(p,2));function M(){let v=new H,S=new H,b=0,E=(e-t)/n;for(let P=0;P<=r;P++){let w=[],A=P/r,I=A*(e-t)+t;for(let D=0;D<=s;D++){let C=D/s,L=C*l+a,k=Math.sin(L),N=Math.cos(L);S.x=I*k,S.y=-A*n+g,S.z=I*N,h.push(S.x,S.y,S.z),v.set(k,E,N).normalize(),f.push(v.x,v.y,v.z),p.push(C,1-A),w.push(m++)}x.push(w)}for(let P=0;P<s;P++)for(let w=0;w<r;w++){let A=x[w][P],I=x[w+1][P],D=x[w+1][P+1],C=x[w][P+1];(t>0||w!==0)&&(u.push(A,I,C),b+=3),(e>0||w!==r-1)&&(u.push(I,D,C),b+=3)}c.addGroup(d,b,0),d+=b}function y(v){let S=m,b=new Ht,E=new H,P=0,w=v===!0?t:e,A=v===!0?1:-1;for(let D=1;D<=s;D++)h.push(0,g*A,0),f.push(0,A,0),p.push(.5,.5),m++;let I=m;for(let D=0;D<=s;D++){let L=D/s*l+a,k=Math.cos(L),N=Math.sin(L);E.x=w*N,E.y=g*A,E.z=w*k,h.push(E.x,E.y,E.z),f.push(0,A,0),b.x=k*.5+.5,b.y=N*.5*A+.5,p.push(b.x,b.y),m++}for(let D=0;D<s;D++){let C=S+D,L=I+D;v===!0?u.push(L,L+1,C):u.push(L+1,L,C),P+=3}c.addGroup(d,P,v===!0?1:2),d+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Rs=class i extends Ye{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Nl=class i extends ue{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),c(n),u(),this.setAttribute("position",new Wt(r,3)),this.setAttribute("normal",new Wt(r.slice(),3)),this.setAttribute("uv",new Wt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(M){let y=new H,v=new H,S=new H;for(let b=0;b<e.length;b+=3)p(e[b+0],y),p(e[b+1],v),p(e[b+2],S),l(y,v,S,M)}function l(M,y,v,S){let b=S+1,E=[];for(let P=0;P<=b;P++){E[P]=[];let w=M.clone().lerp(v,P/b),A=y.clone().lerp(v,P/b),I=b-P;for(let D=0;D<=I;D++)D===0&&P===b?E[P][D]=w:E[P][D]=w.clone().lerp(A,D/I)}for(let P=0;P<b;P++)for(let w=0;w<2*(b-P)-1;w++){let A=Math.floor(w/2);w%2===0?(f(E[P][A+1]),f(E[P+1][A]),f(E[P][A])):(f(E[P][A+1]),f(E[P+1][A+1]),f(E[P+1][A]))}}function c(M){let y=new H;for(let v=0;v<r.length;v+=3)y.x=r[v+0],y.y=r[v+1],y.z=r[v+2],y.normalize().multiplyScalar(M),r[v+0]=y.x,r[v+1]=y.y,r[v+2]=y.z}function u(){let M=new H;for(let y=0;y<r.length;y+=3){M.x=r[y+0],M.y=r[y+1],M.z=r[y+2];let v=g(M)/2/Math.PI+.5,S=d(M)/Math.PI+.5;o.push(v,1-S)}m(),h()}function h(){for(let M=0;M<o.length;M+=6){let y=o[M+0],v=o[M+2],S=o[M+4],b=Math.max(y,v,S),E=Math.min(y,v,S);b>.9&&E<.1&&(y<.2&&(o[M+0]+=1),v<.2&&(o[M+2]+=1),S<.2&&(o[M+4]+=1))}}function f(M){r.push(M.x,M.y,M.z)}function p(M,y){let v=M*3;y.x=t[v+0],y.y=t[v+1],y.z=t[v+2]}function m(){let M=new H,y=new H,v=new H,S=new H,b=new Ht,E=new Ht,P=new Ht;for(let w=0,A=0;w<r.length;w+=9,A+=6){M.set(r[w+0],r[w+1],r[w+2]),y.set(r[w+3],r[w+4],r[w+5]),v.set(r[w+6],r[w+7],r[w+8]),b.set(o[A+0],o[A+1]),E.set(o[A+2],o[A+3]),P.set(o[A+4],o[A+5]),S.copy(M).add(y).add(v).divideScalar(3);let I=g(S);x(b,A+0,M,I),x(E,A+2,y,I),x(P,A+4,v,I)}}function x(M,y,v,S){S<0&&M.x===1&&(o[y]=M.x-1),v.x===0&&v.z===0&&(o[y]=S/2/Math.PI+.5)}function g(M){return Math.atan2(M.z,-M.x)}function d(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var Qi=class i extends Nl{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var $e=class i extends ue{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,u=l+1,h=t/a,f=e/l,p=[],m=[],x=[],g=[];for(let d=0;d<u;d++){let M=d*f-o;for(let y=0;y<c;y++){let v=y*h-r;m.push(v,-M,0),x.push(0,0,1),g.push(y/a),g.push(1-d/l)}}for(let d=0;d<l;d++)for(let M=0;M<a;M++){let y=M+c*d,v=M+c*(d+1),S=M+1+c*(d+1),b=M+1+c*d;p.push(y,v,b),p.push(v,S,b)}this.setIndex(p),this.setAttribute("position",new Wt(m,3)),this.setAttribute("normal",new Wt(x,3)),this.setAttribute("uv",new Wt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},lo=class i extends ue{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],u=[],h=t,f=(e-t)/s,p=new H,m=new Ht;for(let x=0;x<=s;x++){for(let g=0;g<=n;g++){let d=r+g/n*o;p.x=h*Math.cos(d),p.y=h*Math.sin(d),l.push(p.x,p.y,p.z),c.push(0,0,1),m.x=(p.x/e+1)/2,m.y=(p.y/e+1)/2,u.push(m.x,m.y)}h+=f}for(let x=0;x<s;x++){let g=x*(n+1);for(let d=0;d<n;d++){let M=d+g,y=M,v=M+n+1,S=M+n+2,b=M+1;a.push(y,v,b),a.push(v,S,b)}}this.setIndex(a),this.setAttribute("position",new Wt(l,3)),this.setAttribute("normal",new Wt(c,3)),this.setAttribute("uv",new Wt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var pi=class i extends ue{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],h=new H,f=new H,p=[],m=[],x=[],g=[];for(let d=0;d<=n;d++){let M=[],y=d/n,v=0;d===0&&o===0?v=.5/e:d===n&&l===Math.PI&&(v=-.5/e);for(let S=0;S<=e;S++){let b=S/e;h.x=-t*Math.cos(s+b*r)*Math.sin(o+y*a),h.y=t*Math.cos(o+y*a),h.z=t*Math.sin(s+b*r)*Math.sin(o+y*a),m.push(h.x,h.y,h.z),f.copy(h).normalize(),x.push(f.x,f.y,f.z),g.push(b+v,1-y),M.push(c++)}u.push(M)}for(let d=0;d<n;d++)for(let M=0;M<e;M++){let y=u[d][M+1],v=u[d][M],S=u[d+1][M],b=u[d+1][M+1];(d!==0||o>0)&&p.push(y,v,b),(d!==n-1||l<Math.PI)&&p.push(v,S,b)}this.setIndex(p),this.setAttribute("position",new Wt(m,3)),this.setAttribute("normal",new Wt(x,3)),this.setAttribute("uv",new Wt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ha=class i extends ue{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],l=[],c=[],u=new H,h=new H,f=new H;for(let p=0;p<=n;p++)for(let m=0;m<=s;m++){let x=m/s*r,g=p/n*Math.PI*2;h.x=(t+e*Math.cos(g))*Math.cos(x),h.y=(t+e*Math.cos(g))*Math.sin(x),h.z=e*Math.sin(g),a.push(h.x,h.y,h.z),u.x=t*Math.cos(x),u.y=t*Math.sin(x),f.subVectors(h,u).normalize(),l.push(f.x,f.y,f.z),c.push(m/s),c.push(p/n)}for(let p=1;p<=n;p++)for(let m=1;m<=s;m++){let x=(s+1)*p+m-1,g=(s+1)*(p-1)+m-1,d=(s+1)*(p-1)+m,M=(s+1)*p+m;o.push(x,g,M),o.push(g,d,M)}this.setIndex(o),this.setAttribute("position",new Wt(a,3)),this.setAttribute("normal",new Wt(l,3)),this.setAttribute("uv",new Wt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var ua=class extends Nn{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Tt(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};var Bn=class extends Nn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Tt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Tt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Hc,this.normalScale=new Ht(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var fa=class extends Nn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Tt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Tt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Hc,this.normalScale=new Ht(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jn,this.combine=sc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},kl=class extends Nn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=tp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Bl=class extends Nn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function _l(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function B0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var sr=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ol=class extends sr{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:nu,endingEnd:nu}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case iu:r=t,a=2*e-n;break;case su:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case iu:o=t,l=2*n-e;break;case su:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,u=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,p=this._weightNext,m=(n-e)/(s-e),x=m*m,g=x*m,d=-f*g+2*f*x-f*m,M=(1+f)*g+(-1.5-2*f)*x+(-.5+f)*m+1,y=(-1-p)*g+(1.5+p)*x+.5*m,v=p*g-p*x;for(let S=0;S!==a;++S)r[S]=d*o[u+S]+M*o[c+S]+y*o[l+S]+v*o[h+S];return r}},Gl=class extends sr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=(n-e)/(s-e),h=1-u;for(let f=0;f!==a;++f)r[f]=o[c+f]*h+o[l+f]*u;return r}},Vl=class extends sr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},On=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=_l(e,this.TimeBufferType),this.values=_l(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:_l(t.times,Array),values:_l(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Vl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Gl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ol(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Xo:e=this.InterpolantFactoryMethodDiscrete;break;case Al:e=this.InterpolantFactoryMethodLinear;break;case bl:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Xo;case this.InterpolantFactoryMethodLinear:return Al;case this.InterpolantFactoryMethodSmooth:return bl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&B0(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===bl,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],u=t[a+1];if(c!==u&&(a!==1||c!==t[0]))if(s)l=!0;else{let h=a*n,f=h-n,p=h+n;for(let m=0;m!==n;++m){let x=e[h+m];if(x!==e[f+m]||x!==e[p+m]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let h=a*n,f=o*n;for(let p=0;p!==n;++p)e[f+p]=e[h+p]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};On.prototype.ValueTypeName="";On.prototype.TimeBufferType=Float32Array;On.prototype.ValueBufferType=Float32Array;On.prototype.DefaultInterpolation=Al;var Is=class extends On{constructor(t,e,n){super(t,e,n)}};Is.prototype.ValueTypeName="bool";Is.prototype.ValueBufferType=Array;Is.prototype.DefaultInterpolation=Xo;Is.prototype.InterpolantFactoryMethodLinear=void 0;Is.prototype.InterpolantFactoryMethodSmooth=void 0;var Hl=class extends On{constructor(t,e,n,s){super(t,e,n,s)}};Hl.prototype.ValueTypeName="color";var Wl=class extends On{constructor(t,e,n,s){super(t,e,n,s)}};Wl.prototype.ValueTypeName="number";var ql=class extends sr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let u=c+a;c!==u;c+=4)fi.slerpFlat(r,0,o,c-a,o,c,l);return r}},da=class extends On{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new ql(this.times,this.values,this.getValueSize(),t)}};da.prototype.ValueTypeName="quaternion";da.prototype.InterpolantFactoryMethodSmooth=void 0;var Ps=class extends On{constructor(t,e,n){super(t,e,n)}};Ps.prototype.ValueTypeName="string";Ps.prototype.ValueBufferType=Array;Ps.prototype.DefaultInterpolation=Xo;Ps.prototype.InterpolantFactoryMethodLinear=void 0;Ps.prototype.InterpolantFactoryMethodSmooth=void 0;var Xl=class extends On{constructor(t,e,n,s){super(t,e,n,s)}};Xl.prototype.ValueTypeName="vector";var Ml={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Yl=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=c.length;h<f;h+=2){let p=c[h],m=c[h+1];if(p.global&&(p.lastIndex=0),p.test(u))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},mp=new Yl,co=class{constructor(t){this.manager=t!==void 0?t:mp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};co.DEFAULT_MATERIAL_NAME="__DEFAULT";var Jr=new WeakMap,Zl=class extends co{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=Ml.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let h=Jr.get(o);h===void 0&&(h=[],Jr.set(o,h)),h.push({onLoad:e,onError:s})}return o}let a=jr("img");function l(){u(),e&&e(this);let h=Jr.get(this)||[];for(let f=0;f<h.length;f++){let p=h[f];p.onLoad&&p.onLoad(this)}Jr.delete(this),r.manager.itemEnd(t)}function c(h){u(),s&&s(h),Ml.remove(`image:${t}`);let f=Jr.get(this)||[];for(let p=0;p<f.length;p++){let m=f[p];m.onError&&m.onError(h)}Jr.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Ml.add(`image:${t}`,a),r.manager.itemStart(t),a.src=t,a}};var pa=class extends co{constructor(t){super(t)}load(t,e,n,s){let r=new pn,o=new Zl(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},ma=class extends Ie{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Tt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},ga=class extends ma{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ie.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Tt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},tu=new ie,yd=new H,_d=new H,au=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ht(512,512),this.mapType=mi,this.map=null,this.mapPass=null,this.matrix=new ie,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Cs,this._frameExtents=new Ht(1,1),this._viewportCount=1,this._viewports=[new _e(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;yd.setFromMatrixPosition(t.matrixWorld),e.position.copy(yd),_d.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(_d),e.updateMatrixWorld(),tu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(tu,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(tu)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var rr=class extends jo{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},lu=class extends au{constructor(){super(new rr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ho=class extends ma{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ie.DEFAULT_UP),this.updateMatrix(),this.target=new Ie,this.shadow=new lu}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var xa=class extends ue{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Jl=class extends fn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var Cu="\\[\\]\\.:\\/",O0=new RegExp("["+Cu+"]","g"),Ru="[^"+Cu+"]",G0="[^"+Cu.replace("\\.","")+"]",V0=/((?:WC+[\/:])*)/.source.replace("WC",Ru),H0=/(WCOD+)?/.source.replace("WCOD",G0),W0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ru),q0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ru),X0=new RegExp("^"+V0+H0+W0+q0+"$"),Y0=["material","materials","bones","map"],cu=class{constructor(t,e,n){let s=n||Ue.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ue=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(O0,"")}static parseTrackName(t){let e=X0.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Y0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ue.Composite=cu;Ue.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ue.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ue.prototype.GetterByBindingType=[Ue.prototype._getValue_direct,Ue.prototype._getValue_array,Ue.prototype._getValue_arrayElement,Ue.prototype._getValue_toArray];Ue.prototype.SetterByBindingTypeAndVersioning=[[Ue.prototype._setValue_direct,Ue.prototype._setValue_direct_setNeedsUpdate,Ue.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ue.prototype._setValue_array,Ue.prototype._setValue_array_setNeedsUpdate,Ue.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ue.prototype._setValue_arrayElement,Ue.prototype._setValue_arrayElement_setNeedsUpdate,Ue.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ue.prototype._setValue_fromArray,Ue.prototype._setValue_fromArray_setNeedsUpdate,Ue.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var j_=new Float32Array(1);var bd=new ie,va=class{constructor(t,e,n=0,s=1/0){this.ray=new Es(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new eo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return bd.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(bd),this}intersectObject(t,e=!0,n=[]){return hu(t,this,n,e),n.sort(Md),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)hu(t[s],this,n,e);return n.sort(Md),n}};function Md(i,t){return i.distance-t.distance}function hu(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)hu(r[o],t,e,!0)}}function Iu(i,t,e,n){let s=Z0(n);switch(e){case _u:return i*t;case uc:return i*t/s.components*s.byteLength;case fc:return i*t/s.components*s.byteLength;case Mu:return i*t*2/s.components*s.byteLength;case dc:return i*t*2/s.components*s.byteLength;case bu:return i*t*3/s.components*s.byteLength;case Gn:return i*t*4/s.components*s.byteLength;case pc:return i*t*4/s.components*s.byteLength;case ba:case Ma:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Sa:case wa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case gc:case vc:return Math.max(i,16)*Math.max(t,8)/4;case mc:case xc:return Math.max(i,8)*Math.max(t,8)/2;case yc:case _c:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case bc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Mc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Sc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case wc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Tc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Ac:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ec:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Cc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Rc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Ic:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Pc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Dc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case zc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Lc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Uc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Fc:case Nc:case kc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Bc:case Oc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Gc:case Vc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Z0(i){switch(i){case mi:case gu:return{byteLength:1,components:1};case uo:case xu:case ns:return{byteLength:2,components:1};case cc:case hc:return{byteLength:2,components:4};case zs:case lc:case ei:return{byteLength:4,components:1};case vu:case yu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Bp(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Q0(i){let t=new WeakMap;function e(a,l){let c=a.array,u=a.usage,h=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,u),a.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,l,c){let u=l.array,h=l.updateRanges;if(i.bindBuffer(c,a),h.length===0)i.bufferSubData(c,0,u);else{h.sort((p,m)=>p.start-m.start);let f=0;for(let p=1;p<h.length;p++){let m=h[f],x=h[p];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++f,h[f]=x)}h.length=f+1;for(let p=0,m=h.length;p<m;p++){let x=h[p];i.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var tg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,eg=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,ng=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ig=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,sg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,rg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,og=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,ag=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,lg=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,cg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,hg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ug=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,fg=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,dg=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,pg=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,mg=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,gg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,xg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,vg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,yg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,_g=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,bg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Mg=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Sg=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,wg=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Tg=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Ag=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Eg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Cg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Rg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ig="gl_FragColor = linearToOutputTexel( gl_FragColor );",Pg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Dg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,zg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Lg=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Ug=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Fg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Ng=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,kg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Bg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Og=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Gg=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Vg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Hg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Wg=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,qg=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,Xg=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Yg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Zg=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Jg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,$g=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Kg=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,jg=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Qg=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,t1=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,e1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,n1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,i1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,s1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,r1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,o1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,a1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,l1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,c1=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,h1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,u1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,f1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,d1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,p1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,m1=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,g1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,x1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,v1=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,y1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,b1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,M1=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,S1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,w1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,T1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,A1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,E1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,C1=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,R1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,I1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,P1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,D1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,z1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,L1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,U1=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,F1=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,N1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,k1=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,B1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,O1=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,G1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,V1=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,H1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,W1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,q1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,X1=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Y1=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Z1=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,J1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,$1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,K1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,j1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Q1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,tx=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ex=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,nx=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ix=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rx=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,ox=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,ax=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,lx=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,cx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,hx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ux=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,fx=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,dx=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,px=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,mx=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,gx=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,xx=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,vx=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,yx=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,_x=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,bx=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Mx=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Sx=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,wx=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Tx=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ax=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ex=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Cx=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Rx=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ix=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Px=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Dx=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,oe={alphahash_fragment:tg,alphahash_pars_fragment:eg,alphamap_fragment:ng,alphamap_pars_fragment:ig,alphatest_fragment:sg,alphatest_pars_fragment:rg,aomap_fragment:og,aomap_pars_fragment:ag,batching_pars_vertex:lg,batching_vertex:cg,begin_vertex:hg,beginnormal_vertex:ug,bsdfs:fg,iridescence_fragment:dg,bumpmap_pars_fragment:pg,clipping_planes_fragment:mg,clipping_planes_pars_fragment:gg,clipping_planes_pars_vertex:xg,clipping_planes_vertex:vg,color_fragment:yg,color_pars_fragment:_g,color_pars_vertex:bg,color_vertex:Mg,common:Sg,cube_uv_reflection_fragment:wg,defaultnormal_vertex:Tg,displacementmap_pars_vertex:Ag,displacementmap_vertex:Eg,emissivemap_fragment:Cg,emissivemap_pars_fragment:Rg,colorspace_fragment:Ig,colorspace_pars_fragment:Pg,envmap_fragment:Dg,envmap_common_pars_fragment:zg,envmap_pars_fragment:Lg,envmap_pars_vertex:Ug,envmap_physical_pars_fragment:Xg,envmap_vertex:Fg,fog_vertex:Ng,fog_pars_vertex:kg,fog_fragment:Bg,fog_pars_fragment:Og,gradientmap_pars_fragment:Gg,lightmap_pars_fragment:Vg,lights_lambert_fragment:Hg,lights_lambert_pars_fragment:Wg,lights_pars_begin:qg,lights_toon_fragment:Yg,lights_toon_pars_fragment:Zg,lights_phong_fragment:Jg,lights_phong_pars_fragment:$g,lights_physical_fragment:Kg,lights_physical_pars_fragment:jg,lights_fragment_begin:Qg,lights_fragment_maps:t1,lights_fragment_end:e1,logdepthbuf_fragment:n1,logdepthbuf_pars_fragment:i1,logdepthbuf_pars_vertex:s1,logdepthbuf_vertex:r1,map_fragment:o1,map_pars_fragment:a1,map_particle_fragment:l1,map_particle_pars_fragment:c1,metalnessmap_fragment:h1,metalnessmap_pars_fragment:u1,morphinstance_vertex:f1,morphcolor_vertex:d1,morphnormal_vertex:p1,morphtarget_pars_vertex:m1,morphtarget_vertex:g1,normal_fragment_begin:x1,normal_fragment_maps:v1,normal_pars_fragment:y1,normal_pars_vertex:_1,normal_vertex:b1,normalmap_pars_fragment:M1,clearcoat_normal_fragment_begin:S1,clearcoat_normal_fragment_maps:w1,clearcoat_pars_fragment:T1,iridescence_pars_fragment:A1,opaque_fragment:E1,packing:C1,premultiplied_alpha_fragment:R1,project_vertex:I1,dithering_fragment:P1,dithering_pars_fragment:D1,roughnessmap_fragment:z1,roughnessmap_pars_fragment:L1,shadowmap_pars_fragment:U1,shadowmap_pars_vertex:F1,shadowmap_vertex:N1,shadowmask_pars_fragment:k1,skinbase_vertex:B1,skinning_pars_vertex:O1,skinning_vertex:G1,skinnormal_vertex:V1,specularmap_fragment:H1,specularmap_pars_fragment:W1,tonemapping_fragment:q1,tonemapping_pars_fragment:X1,transmission_fragment:Y1,transmission_pars_fragment:Z1,uv_pars_fragment:J1,uv_pars_vertex:$1,uv_vertex:K1,worldpos_vertex:j1,background_vert:Q1,background_frag:tx,backgroundCube_vert:ex,backgroundCube_frag:nx,cube_vert:ix,cube_frag:sx,depth_vert:rx,depth_frag:ox,distanceRGBA_vert:ax,distanceRGBA_frag:lx,equirect_vert:cx,equirect_frag:hx,linedashed_vert:ux,linedashed_frag:fx,meshbasic_vert:dx,meshbasic_frag:px,meshlambert_vert:mx,meshlambert_frag:gx,meshmatcap_vert:xx,meshmatcap_frag:vx,meshnormal_vert:yx,meshnormal_frag:_x,meshphong_vert:bx,meshphong_frag:Mx,meshphysical_vert:Sx,meshphysical_frag:wx,meshtoon_vert:Tx,meshtoon_frag:Ax,points_vert:Ex,points_frag:Cx,shadow_vert:Rx,shadow_frag:Ix,sprite_vert:Px,sprite_frag:Dx},Et={common:{diffuse:{value:new Tt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new se},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new se}},envmap:{envMap:{value:null},envMapRotation:{value:new se},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new se}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new se}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new se},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new se},normalScale:{value:new Ht(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new se},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new se}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new se}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new se}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Tt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Tt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0},uvTransform:{value:new se}},sprite:{diffuse:{value:new Tt(16777215)},opacity:{value:1},center:{value:new Ht(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new se},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0}}},Li={basic:{uniforms:mn([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.fog]),vertexShader:oe.meshbasic_vert,fragmentShader:oe.meshbasic_frag},lambert:{uniforms:mn([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new Tt(0)}}]),vertexShader:oe.meshlambert_vert,fragmentShader:oe.meshlambert_frag},phong:{uniforms:mn([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new Tt(0)},specular:{value:new Tt(1118481)},shininess:{value:30}}]),vertexShader:oe.meshphong_vert,fragmentShader:oe.meshphong_frag},standard:{uniforms:mn([Et.common,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.roughnessmap,Et.metalnessmap,Et.fog,Et.lights,{emissive:{value:new Tt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:oe.meshphysical_vert,fragmentShader:oe.meshphysical_frag},toon:{uniforms:mn([Et.common,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.gradientmap,Et.fog,Et.lights,{emissive:{value:new Tt(0)}}]),vertexShader:oe.meshtoon_vert,fragmentShader:oe.meshtoon_frag},matcap:{uniforms:mn([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,{matcap:{value:null}}]),vertexShader:oe.meshmatcap_vert,fragmentShader:oe.meshmatcap_frag},points:{uniforms:mn([Et.points,Et.fog]),vertexShader:oe.points_vert,fragmentShader:oe.points_frag},dashed:{uniforms:mn([Et.common,Et.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:oe.linedashed_vert,fragmentShader:oe.linedashed_frag},depth:{uniforms:mn([Et.common,Et.displacementmap]),vertexShader:oe.depth_vert,fragmentShader:oe.depth_frag},normal:{uniforms:mn([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,{opacity:{value:1}}]),vertexShader:oe.meshnormal_vert,fragmentShader:oe.meshnormal_frag},sprite:{uniforms:mn([Et.sprite,Et.fog]),vertexShader:oe.sprite_vert,fragmentShader:oe.sprite_frag},background:{uniforms:{uvTransform:{value:new se},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:oe.background_vert,fragmentShader:oe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new se}},vertexShader:oe.backgroundCube_vert,fragmentShader:oe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:oe.cube_vert,fragmentShader:oe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:oe.equirect_vert,fragmentShader:oe.equirect_frag},distanceRGBA:{uniforms:mn([Et.common,Et.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:oe.distanceRGBA_vert,fragmentShader:oe.distanceRGBA_frag},shadow:{uniforms:mn([Et.lights,Et.fog,{color:{value:new Tt(0)},opacity:{value:1}}]),vertexShader:oe.shadow_vert,fragmentShader:oe.shadow_frag}};Li.physical={uniforms:mn([Li.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new se},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new se},clearcoatNormalScale:{value:new Ht(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new se},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new se},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new se},sheen:{value:0},sheenColor:{value:new Tt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new se},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new se},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new se},transmissionSamplerSize:{value:new Ht},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new se},attenuationDistance:{value:0},attenuationColor:{value:new Tt(0)},specularColor:{value:new Tt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new se},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new se},anisotropyVector:{value:new Ht},anisotropyMap:{value:null},anisotropyMapTransform:{value:new se}}]),vertexShader:oe.meshphysical_vert,fragmentShader:oe.meshphysical_frag};var Wc={r:0,b:0,g:0},cr=new jn,zx=new ie;function Lx(i,t,e,n,s,r,o){let a=new Tt(0),l=r===!0?0:1,c,u,h=null,f=0,p=null;function m(y){let v=y.isScene===!0?y.background:null;return v&&v.isTexture&&(v=(y.backgroundBlurriness>0?e:t).get(v)),v}function x(y){let v=!1,S=m(y);S===null?d(a,l):S&&S.isColor&&(d(S,1),v=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?n.buffers.color.setClear(0,0,0,1,o):b==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(y,v){let S=m(v);S&&(S.isCubeTexture||S.mapping===ya)?(u===void 0&&(u=new ce(new tn(1,1,1),new kn({name:"BackgroundCubeMaterial",uniforms:lr(Li.backgroundCube.uniforms),vertexShader:Li.backgroundCube.vertexShader,fragmentShader:Li.backgroundCube.fragmentShader,side:rn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(b,E,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),cr.copy(v.backgroundRotation),cr.x*=-1,cr.y*=-1,cr.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(cr.y*=-1,cr.z*=-1),u.material.uniforms.envMap.value=S,u.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(zx.makeRotationFromEuler(cr)),u.material.toneMapped=ge.getTransfer(S.colorSpace)!==be,(h!==S||f!==S.version||p!==i.toneMapping)&&(u.material.needsUpdate=!0,h=S,f=S.version,p=i.toneMapping),u.layers.enableAll(),y.unshift(u,u.geometry,u.material,0,0,null)):S&&S.isTexture&&(c===void 0&&(c=new ce(new $e(2,2),new kn({name:"BackgroundMaterial",uniforms:lr(Li.background.uniforms),vertexShader:Li.background.vertexShader,fragmentShader:Li.background.fragmentShader,side:Ki,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=S,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=ge.getTransfer(S.colorSpace)!==be,S.matrixAutoUpdate===!0&&S.updateMatrix(),c.material.uniforms.uvTransform.value.copy(S.matrix),(h!==S||f!==S.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,h=S,f=S.version,p=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function d(y,v){y.getRGB(Wc,Eu(i)),n.buffers.color.setClear(Wc.r,Wc.g,Wc.b,v,o)}function M(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,v=1){a.set(y),l=v,d(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,d(a,l)},render:x,addToRenderList:g,dispose:M}}function Ux(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(A,I,D,C,L){let k=!1,N=h(C,D,I);r!==N&&(r=N,c(r.object)),k=p(A,C,D,L),k&&m(A,C,D,L),L!==null&&t.update(L,i.ELEMENT_ARRAY_BUFFER),(k||o)&&(o=!1,v(A,I,D,C),L!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(L).buffer))}function l(){return i.createVertexArray()}function c(A){return i.bindVertexArray(A)}function u(A){return i.deleteVertexArray(A)}function h(A,I,D){let C=D.wireframe===!0,L=n[A.id];L===void 0&&(L={},n[A.id]=L);let k=L[I.id];k===void 0&&(k={},L[I.id]=k);let N=k[C];return N===void 0&&(N=f(l()),k[C]=N),N}function f(A){let I=[],D=[],C=[];for(let L=0;L<e;L++)I[L]=0,D[L]=0,C[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:D,attributeDivisors:C,object:A,attributes:{},index:null}}function p(A,I,D,C){let L=r.attributes,k=I.attributes,N=0,J=D.getAttributes();for(let G in J)if(J[G].location>=0){let Y=L[G],tt=k[G];if(tt===void 0&&(G==="instanceMatrix"&&A.instanceMatrix&&(tt=A.instanceMatrix),G==="instanceColor"&&A.instanceColor&&(tt=A.instanceColor)),Y===void 0||Y.attribute!==tt||tt&&Y.data!==tt.data)return!0;N++}return r.attributesNum!==N||r.index!==C}function m(A,I,D,C){let L={},k=I.attributes,N=0,J=D.getAttributes();for(let G in J)if(J[G].location>=0){let Y=k[G];Y===void 0&&(G==="instanceMatrix"&&A.instanceMatrix&&(Y=A.instanceMatrix),G==="instanceColor"&&A.instanceColor&&(Y=A.instanceColor));let tt={};tt.attribute=Y,Y&&Y.data&&(tt.data=Y.data),L[G]=tt,N++}r.attributes=L,r.attributesNum=N,r.index=C}function x(){let A=r.newAttributes;for(let I=0,D=A.length;I<D;I++)A[I]=0}function g(A){d(A,0)}function d(A,I){let D=r.newAttributes,C=r.enabledAttributes,L=r.attributeDivisors;D[A]=1,C[A]===0&&(i.enableVertexAttribArray(A),C[A]=1),L[A]!==I&&(i.vertexAttribDivisor(A,I),L[A]=I)}function M(){let A=r.newAttributes,I=r.enabledAttributes;for(let D=0,C=I.length;D<C;D++)I[D]!==A[D]&&(i.disableVertexAttribArray(D),I[D]=0)}function y(A,I,D,C,L,k,N){N===!0?i.vertexAttribIPointer(A,I,D,L,k):i.vertexAttribPointer(A,I,D,C,L,k)}function v(A,I,D,C){x();let L=C.attributes,k=D.getAttributes(),N=I.defaultAttributeValues;for(let J in k){let G=k[J];if(G.location>=0){let Q=L[J];if(Q===void 0&&(J==="instanceMatrix"&&A.instanceMatrix&&(Q=A.instanceMatrix),J==="instanceColor"&&A.instanceColor&&(Q=A.instanceColor)),Q!==void 0){let Y=Q.normalized,tt=Q.itemSize,ut=t.get(Q);if(ut===void 0)continue;let wt=ut.buffer,Nt=ut.type,_t=ut.bytesPerElement,rt=Nt===i.INT||Nt===i.UNSIGNED_INT||Q.gpuType===lc;if(Q.isInterleavedBufferAttribute){let j=Q.data,gt=j.stride,ct=Q.offset;if(j.isInstancedInterleavedBuffer){for(let xt=0;xt<G.locationSize;xt++)d(G.location+xt,j.meshPerAttribute);A.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let xt=0;xt<G.locationSize;xt++)g(G.location+xt);i.bindBuffer(i.ARRAY_BUFFER,wt);for(let xt=0;xt<G.locationSize;xt++)y(G.location+xt,tt/G.locationSize,Nt,Y,gt*_t,(ct+tt/G.locationSize*xt)*_t,rt)}else{if(Q.isInstancedBufferAttribute){for(let j=0;j<G.locationSize;j++)d(G.location+j,Q.meshPerAttribute);A.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let j=0;j<G.locationSize;j++)g(G.location+j);i.bindBuffer(i.ARRAY_BUFFER,wt);for(let j=0;j<G.locationSize;j++)y(G.location+j,tt/G.locationSize,Nt,Y,tt*_t,tt/G.locationSize*j*_t,rt)}}else if(N!==void 0){let Y=N[J];if(Y!==void 0)switch(Y.length){case 2:i.vertexAttrib2fv(G.location,Y);break;case 3:i.vertexAttrib3fv(G.location,Y);break;case 4:i.vertexAttrib4fv(G.location,Y);break;default:i.vertexAttrib1fv(G.location,Y)}}}}M()}function S(){P();for(let A in n){let I=n[A];for(let D in I){let C=I[D];for(let L in C)u(C[L].object),delete C[L];delete I[D]}delete n[A]}}function b(A){if(n[A.id]===void 0)return;let I=n[A.id];for(let D in I){let C=I[D];for(let L in C)u(C[L].object),delete C[L];delete I[D]}delete n[A.id]}function E(A){for(let I in n){let D=n[I];if(D[A.id]===void 0)continue;let C=D[A.id];for(let L in C)u(C[L].object),delete C[L];delete D[A.id]}}function P(){w(),o=!0,r!==s&&(r=s,c(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:w,dispose:S,releaseStatesOfGeometry:b,releaseStatesOfProgram:E,initAttributes:x,enableAttribute:g,disableUnusedAttributes:M}}function Fx(i,t,e){let n;function s(c){n=c}function r(c,u){i.drawArrays(n,c,u),e.update(u,n,1)}function o(c,u,h){h!==0&&(i.drawArraysInstanced(n,c,u,h),e.update(u,n,h))}function a(c,u,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,h);let p=0;for(let m=0;m<h;m++)p+=u[m];e.update(p,n,1)}function l(c,u,h,f){if(h===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<c.length;m++)o(c[m],u[m],f[m]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,u,0,f,0,h);let m=0;for(let x=0;x<h;x++)m+=u[x]*f[x];e.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Nx(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let E=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(E){return!(E!==Gn&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){let P=E===ns&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==mi&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==ei&&!P)}function l(E){if(E==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=m>0,b=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:d,maxVertexUniforms:M,maxVaryings:y,maxFragmentUniforms:v,vertexTextures:S,maxSamples:b}}function kx(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Un,a=new se,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let p=h.length!==0||f||n!==0||s;return s=f,n=h.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){e=u(h,f,0)},this.setState=function(h,f,p){let m=h.clippingPlanes,x=h.clipIntersection,g=h.clipShadows,d=i.get(h);if(!s||m===null||m.length===0||r&&!g)r?u(null):c();else{let M=r?0:n,y=M*4,v=d.clippingState||null;l.value=v,v=u(m,f,y,p);for(let S=0;S!==y;++S)v[S]=e[S];d.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(h,f,p,m){let x=h!==null?h.length:0,g=null;if(x!==0){if(g=l.value,m!==!0||g===null){let d=p+x*4,M=f.matrixWorldInverse;a.getNormalMatrix(M),(g===null||g.length<d)&&(g=new Float32Array(d));for(let y=0,v=p;y!==x;++y,v+=4)o.copy(h[y]).applyMatrix4(M,a),o.normal.toArray(g,v),g[v+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function Bx(i){let t=new WeakMap;function e(o,a){return a===rc?o.mapping=or:a===oc&&(o.mapping=ar),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===rc||a===oc)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new zl(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var go=4,gp=[.125,.215,.35,.446,.526,.582],fr=20,Pu=new rr,xp=new Tt,Du=null,zu=0,Lu=0,Uu=!1,ur=(1+Math.sqrt(5))/2,mo=1/ur,vp=[new H(-ur,mo,0),new H(ur,mo,0),new H(-mo,0,ur),new H(mo,0,ur),new H(0,ur,-mo),new H(0,ur,mo),new H(-1,1,-1),new H(1,1,-1),new H(-1,1,1),new H(1,1,1)],Ox=new H,Yc=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=Ox}=r;Du=this._renderer.getRenderTarget(),zu=this._renderer.getActiveCubeFace(),Lu=this._renderer.getActiveMipmapLevel(),Uu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=bp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=_p(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Du,zu,Lu),this._renderer.xr.enabled=Uu,t.scissorTest=!1,qc(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===or||t.mapping===ar?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Du=this._renderer.getRenderTarget(),zu=this._renderer.getActiveCubeFace(),Lu=this._renderer.getActiveMipmapLevel(),Uu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:ui,minFilter:ui,generateMipmaps:!1,type:ns,format:Gn,colorSpace:er,depthBuffer:!1},s=yp(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=yp(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Gx(r)),this._blurMaterial=Vx(r,t,e)}return s}_compileMaterial(t){let e=new ce(this._lodPlanes[0],t);this._renderer.compile(e,Pu)}_sceneToCubeUV(t,e,n,s,r){let l=new fn(90,1,e,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,p=h.toneMapping;h.getClearColor(xp),h.toneMapping=es,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null));let x=new De({name:"PMREM.Background",side:rn,depthWrite:!1,depthTest:!1}),g=new ce(new tn,x),d=!1,M=t.background;M?M.isColor&&(x.color.copy(M),t.background=null,d=!0):(x.color.copy(xp),d=!0);for(let y=0;y<6;y++){let v=y%3;v===0?(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[y],r.y,r.z)):v===1?(l.up.set(0,0,c[y]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[y],r.z)):(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[y]));let S=this._cubeSize;qc(s,v*S,y>2?S:0,S,S),h.setRenderTarget(s),d&&h.render(g,l),h.render(t,l)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=p,h.autoClear=f,t.background=M}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===or||t.mapping===ar;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=bp()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=_p());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new ce(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;qc(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,Pu)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=vp[(s-r-1)%vp.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new ce(this._lodPlanes[s],c),f=c.uniforms,p=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*fr-1),x=r/m,g=isFinite(r)?1+Math.floor(u*x):fr;g>fr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${fr}`);let d=[],M=0;for(let E=0;E<fr;++E){let P=E/x,w=Math.exp(-P*P/2);d.push(w),E===0?M+=w:E<g&&(M+=2*w)}for(let E=0;E<d.length;E++)d[E]=d[E]/M;f.envMap.value=t.texture,f.samples.value=g,f.weights.value=d,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:y}=this;f.dTheta.value=m,f.mipInt.value=y-n;let v=this._sizeLods[s],S=3*v*(s>y-go?s-y+go:0),b=4*(this._cubeSize-v);qc(e,S,b,3*v,2*v),l.setRenderTarget(e),l.render(h,Pu)}};function Gx(i){let t=[],e=[],n=[],s=i,r=i-go+1+gp.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>i-go?l=gp[o-i+go-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),u=-c,h=1+c,f=[u,u,h,u,h,h,u,u,h,h,u,h],p=6,m=6,x=3,g=2,d=1,M=new Float32Array(x*m*p),y=new Float32Array(g*m*p),v=new Float32Array(d*m*p);for(let b=0;b<p;b++){let E=b%3*2/3-1,P=b>2?0:-1,w=[E,P,0,E+2/3,P,0,E+2/3,P+1,0,E,P,0,E+2/3,P+1,0,E,P+1,0];M.set(w,x*m*b),y.set(f,g*m*b);let A=[b,b,b,b,b,b];v.set(A,d*m*b)}let S=new ue;S.setAttribute("position",new Fe(M,x)),S.setAttribute("uv",new Fe(y,g)),S.setAttribute("faceIndex",new Fe(v,d)),t.push(S),s>go&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function yp(i,t,e){let n=new Fn(i,t,e);return n.texture.mapping=ya,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function qc(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Vx(i,t,e){let n=new Float32Array(fr),s=new H(0,1,0);return new kn({name:"SphericalGaussianBlur",defines:{n:fr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:qu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:ts,depthTest:!1,depthWrite:!1})}function _p(){return new kn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:qu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:ts,depthTest:!1,depthWrite:!1})}function bp(){return new kn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:qu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ts,depthTest:!1,depthWrite:!1})}function qu(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Hx(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===rc||l===oc,u=l===or||l===ar;if(c||u){let h=t.get(a),f=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new Yc(i)),h=c?e.fromEquirectangular(a,h):e.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),h.texture;if(h!==void 0)return h.texture;{let p=a.image;return c&&p&&p.height>0||u&&p&&s(p)?(e===null&&(e=new Yc(i)),h=c?e.fromEquirectangular(a):e.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let l=0,c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Wx(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Qr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function qx(i,t,e,n){let s={},r=new WeakMap;function o(h){let f=h.target;f.index!==null&&t.remove(f.index);for(let m in f.attributes)t.remove(f.attributes[m]);f.removeEventListener("dispose",o),delete s[f.id];let p=r.get(f);p&&(t.remove(p),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(h,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function l(h){let f=h.attributes;for(let p in f)t.update(f[p],i.ARRAY_BUFFER)}function c(h){let f=[],p=h.index,m=h.attributes.position,x=0;if(p!==null){let M=p.array;x=p.version;for(let y=0,v=M.length;y<v;y+=3){let S=M[y+0],b=M[y+1],E=M[y+2];f.push(S,b,b,E,E,S)}}else if(m!==void 0){let M=m.array;x=m.version;for(let y=0,v=M.length/3-1;y<v;y+=3){let S=y+0,b=y+1,E=y+2;f.push(S,b,b,E,E,S)}}else return;let g=new(Au(f)?Ko:$o)(f,1);g.version=x;let d=r.get(h);d&&t.remove(d),r.set(h,g)}function u(h){let f=r.get(h);if(f){let p=h.index;p!==null&&f.version<p.version&&c(h)}else c(h);return r.get(h)}return{get:a,update:l,getWireframeAttribute:u}}function Xx(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,p){i.drawElements(n,p,r,f*o),e.update(p,n,1)}function c(f,p,m){m!==0&&(i.drawElementsInstanced(n,p,r,f*o,m),e.update(p,n,m))}function u(f,p,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,f,0,m);let g=0;for(let d=0;d<m;d++)g+=p[d];e.update(g,n,1)}function h(f,p,m,x){if(m===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let d=0;d<f.length;d++)c(f[d]/o,p[d],x[d]);else{g.multiDrawElementsInstancedWEBGL(n,p,0,r,f,0,x,0,m);let d=0;for(let M=0;M<m;M++)d+=p[M]*x[M];e.update(d,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function Yx(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Zx(i,t,e){let n=new WeakMap,s=new _e;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,f=n.get(a);if(f===void 0||f.count!==h){let w=function(){E.dispose(),n.delete(a),a.removeEventListener("dispose",w)};f!==void 0&&f.texture.dispose();let p=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],y=0;p===!0&&(y=1),m===!0&&(y=2),x===!0&&(y=3);let v=a.attributes.position.count*y,S=1;v>t.maxTextureSize&&(S=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let b=new Float32Array(v*S*4*h),E=new Jo(b,v,S,h);E.type=ei,E.needsUpdate=!0;let P=y*4;for(let A=0;A<h;A++){let I=g[A],D=d[A],C=M[A],L=v*S*4*A;for(let k=0;k<I.count;k++){let N=k*P;p===!0&&(s.fromBufferAttribute(I,k),b[L+N+0]=s.x,b[L+N+1]=s.y,b[L+N+2]=s.z,b[L+N+3]=0),m===!0&&(s.fromBufferAttribute(D,k),b[L+N+4]=s.x,b[L+N+5]=s.y,b[L+N+6]=s.z,b[L+N+7]=0),x===!0&&(s.fromBufferAttribute(C,k),b[L+N+8]=s.x,b[L+N+9]=s.y,b[L+N+10]=s.z,b[L+N+11]=C.itemSize===4?s.w:1)}}f={count:h,texture:E,size:new Ht(v,S)},n.set(a,f),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let p=0;for(let x=0;x<c.length;x++)p+=c[x];let m=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Jx(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,u=l.geometry,h=t.get(l,u);if(s.get(h)!==c&&(t.update(h),s.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return h}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var Op=new pn,Mp=new la(1,1),Gp=new Jo,Vp=new Pl,Hp=new Qo,Sp=[],wp=[],Tp=new Float32Array(16),Ap=new Float32Array(9),Ep=new Float32Array(4);function vo(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Sp[s];if(r===void 0&&(r=new Float32Array(s),Sp[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Ke(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function je(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Jc(i,t){let e=wp[t];e===void 0&&(e=new Int32Array(t),wp[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function $x(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Kx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;i.uniform2fv(this.addr,t),je(e,t)}}function jx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ke(e,t))return;i.uniform3fv(this.addr,t),je(e,t)}}function Qx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;i.uniform4fv(this.addr,t),je(e,t)}}function tv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ke(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),je(e,t)}else{if(Ke(e,n))return;Ep.set(n),i.uniformMatrix2fv(this.addr,!1,Ep),je(e,n)}}function ev(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ke(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),je(e,t)}else{if(Ke(e,n))return;Ap.set(n),i.uniformMatrix3fv(this.addr,!1,Ap),je(e,n)}}function nv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ke(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),je(e,t)}else{if(Ke(e,n))return;Tp.set(n),i.uniformMatrix4fv(this.addr,!1,Tp),je(e,n)}}function iv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function sv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;i.uniform2iv(this.addr,t),je(e,t)}}function rv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ke(e,t))return;i.uniform3iv(this.addr,t),je(e,t)}}function ov(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;i.uniform4iv(this.addr,t),je(e,t)}}function av(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function lv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;i.uniform2uiv(this.addr,t),je(e,t)}}function cv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ke(e,t))return;i.uniform3uiv(this.addr,t),je(e,t)}}function hv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;i.uniform4uiv(this.addr,t),je(e,t)}}function uv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Mp.compareFunction=Su,r=Mp):r=Op,e.setTexture2D(t||r,s)}function fv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Vp,s)}function dv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Hp,s)}function pv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Gp,s)}function mv(i){switch(i){case 5126:return $x;case 35664:return Kx;case 35665:return jx;case 35666:return Qx;case 35674:return tv;case 35675:return ev;case 35676:return nv;case 5124:case 35670:return iv;case 35667:case 35671:return sv;case 35668:case 35672:return rv;case 35669:case 35673:return ov;case 5125:return av;case 36294:return lv;case 36295:return cv;case 36296:return hv;case 35678:case 36198:case 36298:case 36306:case 35682:return uv;case 35679:case 36299:case 36307:return fv;case 35680:case 36300:case 36308:case 36293:return dv;case 36289:case 36303:case 36311:case 36292:return pv}}function gv(i,t){i.uniform1fv(this.addr,t)}function xv(i,t){let e=vo(t,this.size,2);i.uniform2fv(this.addr,e)}function vv(i,t){let e=vo(t,this.size,3);i.uniform3fv(this.addr,e)}function yv(i,t){let e=vo(t,this.size,4);i.uniform4fv(this.addr,e)}function _v(i,t){let e=vo(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function bv(i,t){let e=vo(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Mv(i,t){let e=vo(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Sv(i,t){i.uniform1iv(this.addr,t)}function wv(i,t){i.uniform2iv(this.addr,t)}function Tv(i,t){i.uniform3iv(this.addr,t)}function Av(i,t){i.uniform4iv(this.addr,t)}function Ev(i,t){i.uniform1uiv(this.addr,t)}function Cv(i,t){i.uniform2uiv(this.addr,t)}function Rv(i,t){i.uniform3uiv(this.addr,t)}function Iv(i,t){i.uniform4uiv(this.addr,t)}function Pv(i,t,e){let n=this.cache,s=t.length,r=Jc(e,s);Ke(n,r)||(i.uniform1iv(this.addr,r),je(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Op,r[o])}function Dv(i,t,e){let n=this.cache,s=t.length,r=Jc(e,s);Ke(n,r)||(i.uniform1iv(this.addr,r),je(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Vp,r[o])}function zv(i,t,e){let n=this.cache,s=t.length,r=Jc(e,s);Ke(n,r)||(i.uniform1iv(this.addr,r),je(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Hp,r[o])}function Lv(i,t,e){let n=this.cache,s=t.length,r=Jc(e,s);Ke(n,r)||(i.uniform1iv(this.addr,r),je(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Gp,r[o])}function Uv(i){switch(i){case 5126:return gv;case 35664:return xv;case 35665:return vv;case 35666:return yv;case 35674:return _v;case 35675:return bv;case 35676:return Mv;case 5124:case 35670:return Sv;case 35667:case 35671:return wv;case 35668:case 35672:return Tv;case 35669:case 35673:return Av;case 5125:return Ev;case 36294:return Cv;case 36295:return Rv;case 36296:return Iv;case 35678:case 36198:case 36298:case 36306:case 35682:return Pv;case 35679:case 36299:case 36307:return Dv;case 35680:case 36300:case 36308:case 36293:return zv;case 36289:case 36303:case 36311:case 36292:return Lv}}var Nu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=mv(e.type)}},ku=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Uv(e.type)}},Bu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Fu=/(\w+)(\])?(\[|\.)?/g;function Cp(i,t){i.seq.push(t),i.map[t.id]=t}function Fv(i,t,e){let n=i.name,s=n.length;for(Fu.lastIndex=0;;){let r=Fu.exec(n),o=Fu.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Cp(e,c===void 0?new Nu(a,i,t):new ku(a,i,t));break}else{let h=e.map[a];h===void 0&&(h=new Bu(a),Cp(e,h)),e=h}}}var xo=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Fv(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Rp(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Nv=37297,kv=0;function Bv(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Ip=new se;function Ov(i){ge._getMatrix(Ip,ge.workingColorSpace,i);let t=`mat3( ${Ip.elements.map(e=>e.toFixed(4))} )`;switch(ge.getTransfer(i)){case Yo:return[t,"LinearTransferOETF"];case be:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Pp(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Bv(i.getShaderSource(t),a)}else return r}function Gv(i,t){let e=Ov(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Vv(i,t){let e;switch(t){case qd:e="Linear";break;case Xd:e="Reinhard";break;case Yd:e="Cineon";break;case Zd:e="ACESFilmic";break;case $d:e="AgX";break;case Kd:e="Neutral";break;case Jd:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Xc=new H;function Hv(){ge.getLuminanceCoefficients(Xc);let i=Xc.x.toFixed(4),t=Xc.y.toFixed(4),e=Xc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Wv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ta).join(`
`)}function qv(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Xv(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Ta(i){return i!==""}function Dp(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function zp(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Yv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ou(i){return i.replace(Yv,Jv)}var Zv=new Map;function Jv(i,t){let e=oe[t];if(e===void 0){let n=Zv.get(t);if(n!==void 0)e=oe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Ou(e)}var $v=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Lp(i){return i.replace($v,Kv)}function Kv(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Up(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function jv(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===fu?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===$l?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Di&&(t="SHADOWMAP_TYPE_VSM"),t}function Qv(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case or:case ar:t="ENVMAP_TYPE_CUBE";break;case ya:t="ENVMAP_TYPE_CUBE_UV";break}return t}function ty(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===ar&&(t="ENVMAP_MODE_REFRACTION"),t}function ey(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case sc:t="ENVMAP_BLENDING_MULTIPLY";break;case Hd:t="ENVMAP_BLENDING_MIX";break;case Wd:t="ENVMAP_BLENDING_ADD";break}return t}function ny(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function iy(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=jv(e),c=Qv(e),u=ty(e),h=ey(e),f=ny(e),p=Wv(e),m=qv(r),x=s.createProgram(),g,d,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Ta).join(`
`),g.length>0&&(g+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Ta).join(`
`),d.length>0&&(d+=`
`)):(g=[Up(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ta).join(`
`),d=[Up(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==es?"#define TONE_MAPPING":"",e.toneMapping!==es?oe.tonemapping_pars_fragment:"",e.toneMapping!==es?Vv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",oe.colorspace_pars_fragment,Gv("linearToOutputTexel",e.outputColorSpace),Hv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ta).join(`
`)),o=Ou(o),o=Dp(o,e),o=zp(o,e),a=Ou(a),a=Dp(a,e),a=zp(a,e),o=Lp(o),a=Lp(a),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,g=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,d=["#define varying in",e.glslVersion===Tu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Tu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let y=M+g+o,v=M+d+a,S=Rp(s,s.VERTEX_SHADER,y),b=Rp(s,s.FRAGMENT_SHADER,v);s.attachShader(x,S),s.attachShader(x,b),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function E(I){if(i.debug.checkShaderErrors){let D=s.getProgramInfoLog(x)||"",C=s.getShaderInfoLog(S)||"",L=s.getShaderInfoLog(b)||"",k=D.trim(),N=C.trim(),J=L.trim(),G=!0,Q=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(G=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,S,b);else{let Y=Pp(s,S,"vertex"),tt=Pp(s,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+k+`
`+Y+`
`+tt)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):(N===""||J==="")&&(Q=!1);Q&&(I.diagnostics={runnable:G,programLog:k,vertexShader:{log:N,prefix:g},fragmentShader:{log:J,prefix:d}})}s.deleteShader(S),s.deleteShader(b),P=new xo(s,x),w=Xv(s,x)}let P;this.getUniforms=function(){return P===void 0&&E(this),P};let w;this.getAttributes=function(){return w===void 0&&E(this),w};let A=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=s.getProgramParameter(x,Nv)),A},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=kv++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=S,this.fragmentShader=b,this}var sy=0,Gu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Vu(t),e.set(t,n)),n}},Vu=class{constructor(t){this.id=sy++,this.code=t,this.usedTimes=0}};function ry(i,t,e,n,s,r,o){let a=new eo,l=new Gu,c=new Set,u=[],h=s.logarithmicDepthBuffer,f=s.vertexTextures,p=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(w){return c.add(w),w===0?"uv":`uv${w}`}function g(w,A,I,D,C){let L=D.fog,k=C.geometry,N=w.isMeshStandardMaterial?D.environment:null,J=(w.isMeshStandardMaterial?e:t).get(w.envMap||N),G=J&&J.mapping===ya?J.image.height:null,Q=m[w.type];w.precision!==null&&(p=s.getMaxPrecision(w.precision),p!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",p,"instead."));let Y=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,tt=Y!==void 0?Y.length:0,ut=0;k.morphAttributes.position!==void 0&&(ut=1),k.morphAttributes.normal!==void 0&&(ut=2),k.morphAttributes.color!==void 0&&(ut=3);let wt,Nt,_t,rt;if(Q){let Qt=Li[Q];wt=Qt.vertexShader,Nt=Qt.fragmentShader}else wt=w.vertexShader,Nt=w.fragmentShader,l.update(w),_t=l.getVertexShaderID(w),rt=l.getFragmentShaderID(w);let j=i.getRenderTarget(),gt=i.state.buffers.depth.getReversed(),ct=C.isInstancedMesh===!0,xt=C.isBatchedMesh===!0,Pt=!!w.map,Kt=!!w.matcap,U=!!J,jt=!!w.aoMap,Lt=!!w.lightMap,vt=!!w.bumpMap,ht=!!w.normalMap,re=!!w.displacementMap,Ut=!!w.emissiveMap,Zt=!!w.metalnessMap,Pe=!!w.roughnessMap,K=w.anisotropy>0,T=w.clearcoat>0,_=w.dispersion>0,z=w.iridescence>0,W=w.sheen>0,et=w.transmission>0,X=K&&!!w.anisotropyMap,ft=T&&!!w.clearcoatMap,at=T&&!!w.clearcoatNormalMap,St=T&&!!w.clearcoatRoughnessMap,nt=z&&!!w.iridescenceMap,lt=z&&!!w.iridescenceThicknessMap,dt=W&&!!w.sheenColorMap,Dt=W&&!!w.sheenRoughnessMap,Ct=!!w.specularMap,pt=!!w.specularColorMap,Vt=!!w.specularIntensityMap,B=et&&!!w.transmissionMap,yt=et&&!!w.thicknessMap,F=!!w.gradientMap,V=!!w.alphaMap,O=w.alphaTest>0,$=!!w.alphaHash,ot=!!w.extensions,bt=es;w.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(bt=i.toneMapping);let At={shaderID:Q,shaderType:w.type,shaderName:w.name,vertexShader:wt,fragmentShader:Nt,defines:w.defines,customVertexShaderID:_t,customFragmentShaderID:rt,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:p,batching:xt,batchingColor:xt&&C._colorsTexture!==null,instancing:ct,instancingColor:ct&&C.instanceColor!==null,instancingMorph:ct&&C.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:j===null?i.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:er,alphaToCoverage:!!w.alphaToCoverage,map:Pt,matcap:Kt,envMap:U,envMapMode:U&&J.mapping,envMapCubeUVHeight:G,aoMap:jt,lightMap:Lt,bumpMap:vt,normalMap:ht,displacementMap:f&&re,emissiveMap:Ut,normalMapObjectSpace:ht&&w.normalMapType===np,normalMapTangentSpace:ht&&w.normalMapType===Hc,metalnessMap:Zt,roughnessMap:Pe,anisotropy:K,anisotropyMap:X,clearcoat:T,clearcoatMap:ft,clearcoatNormalMap:at,clearcoatRoughnessMap:St,dispersion:_,iridescence:z,iridescenceMap:nt,iridescenceThicknessMap:lt,sheen:W,sheenColorMap:dt,sheenRoughnessMap:Dt,specularMap:Ct,specularColorMap:pt,specularIntensityMap:Vt,transmission:et,transmissionMap:B,thicknessMap:yt,gradientMap:F,opaque:w.transparent===!1&&w.blending===js&&w.alphaToCoverage===!1,alphaMap:V,alphaTest:O,alphaHash:$,combine:w.combine,mapUv:Pt&&x(w.map.channel),aoMapUv:jt&&x(w.aoMap.channel),lightMapUv:Lt&&x(w.lightMap.channel),bumpMapUv:vt&&x(w.bumpMap.channel),normalMapUv:ht&&x(w.normalMap.channel),displacementMapUv:re&&x(w.displacementMap.channel),emissiveMapUv:Ut&&x(w.emissiveMap.channel),metalnessMapUv:Zt&&x(w.metalnessMap.channel),roughnessMapUv:Pe&&x(w.roughnessMap.channel),anisotropyMapUv:X&&x(w.anisotropyMap.channel),clearcoatMapUv:ft&&x(w.clearcoatMap.channel),clearcoatNormalMapUv:at&&x(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:St&&x(w.clearcoatRoughnessMap.channel),iridescenceMapUv:nt&&x(w.iridescenceMap.channel),iridescenceThicknessMapUv:lt&&x(w.iridescenceThicknessMap.channel),sheenColorMapUv:dt&&x(w.sheenColorMap.channel),sheenRoughnessMapUv:Dt&&x(w.sheenRoughnessMap.channel),specularMapUv:Ct&&x(w.specularMap.channel),specularColorMapUv:pt&&x(w.specularColorMap.channel),specularIntensityMapUv:Vt&&x(w.specularIntensityMap.channel),transmissionMapUv:B&&x(w.transmissionMap.channel),thicknessMapUv:yt&&x(w.thicknessMap.channel),alphaMapUv:V&&x(w.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(ht||K),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!k.attributes.uv&&(Pt||V),fog:!!L,useFog:w.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:w.flatShading===!0&&w.wireframe===!1,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:gt,skinning:C.isSkinnedMesh===!0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:tt,morphTextureStride:ut,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:bt,decodeVideoTexture:Pt&&w.map.isVideoTexture===!0&&ge.getTransfer(w.map.colorSpace)===be,decodeVideoTextureEmissive:Ut&&w.emissiveMap.isVideoTexture===!0&&ge.getTransfer(w.emissiveMap.colorSpace)===be,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===xe,flipSided:w.side===rn,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:ot&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ot&&w.extensions.multiDraw===!0||xt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return At.vertexUv1s=c.has(1),At.vertexUv2s=c.has(2),At.vertexUv3s=c.has(3),c.clear(),At}function d(w){let A=[];if(w.shaderID?A.push(w.shaderID):(A.push(w.customVertexShaderID),A.push(w.customFragmentShaderID)),w.defines!==void 0)for(let I in w.defines)A.push(I),A.push(w.defines[I]);return w.isRawShaderMaterial===!1&&(M(A,w),y(A,w),A.push(i.outputColorSpace)),A.push(w.customProgramCacheKey),A.join()}function M(w,A){w.push(A.precision),w.push(A.outputColorSpace),w.push(A.envMapMode),w.push(A.envMapCubeUVHeight),w.push(A.mapUv),w.push(A.alphaMapUv),w.push(A.lightMapUv),w.push(A.aoMapUv),w.push(A.bumpMapUv),w.push(A.normalMapUv),w.push(A.displacementMapUv),w.push(A.emissiveMapUv),w.push(A.metalnessMapUv),w.push(A.roughnessMapUv),w.push(A.anisotropyMapUv),w.push(A.clearcoatMapUv),w.push(A.clearcoatNormalMapUv),w.push(A.clearcoatRoughnessMapUv),w.push(A.iridescenceMapUv),w.push(A.iridescenceThicknessMapUv),w.push(A.sheenColorMapUv),w.push(A.sheenRoughnessMapUv),w.push(A.specularMapUv),w.push(A.specularColorMapUv),w.push(A.specularIntensityMapUv),w.push(A.transmissionMapUv),w.push(A.thicknessMapUv),w.push(A.combine),w.push(A.fogExp2),w.push(A.sizeAttenuation),w.push(A.morphTargetsCount),w.push(A.morphAttributeCount),w.push(A.numDirLights),w.push(A.numPointLights),w.push(A.numSpotLights),w.push(A.numSpotLightMaps),w.push(A.numHemiLights),w.push(A.numRectAreaLights),w.push(A.numDirLightShadows),w.push(A.numPointLightShadows),w.push(A.numSpotLightShadows),w.push(A.numSpotLightShadowsWithMaps),w.push(A.numLightProbes),w.push(A.shadowMapType),w.push(A.toneMapping),w.push(A.numClippingPlanes),w.push(A.numClipIntersection),w.push(A.depthPacking)}function y(w,A){a.disableAll(),A.supportsVertexTextures&&a.enable(0),A.instancing&&a.enable(1),A.instancingColor&&a.enable(2),A.instancingMorph&&a.enable(3),A.matcap&&a.enable(4),A.envMap&&a.enable(5),A.normalMapObjectSpace&&a.enable(6),A.normalMapTangentSpace&&a.enable(7),A.clearcoat&&a.enable(8),A.iridescence&&a.enable(9),A.alphaTest&&a.enable(10),A.vertexColors&&a.enable(11),A.vertexAlphas&&a.enable(12),A.vertexUv1s&&a.enable(13),A.vertexUv2s&&a.enable(14),A.vertexUv3s&&a.enable(15),A.vertexTangents&&a.enable(16),A.anisotropy&&a.enable(17),A.alphaHash&&a.enable(18),A.batching&&a.enable(19),A.dispersion&&a.enable(20),A.batchingColor&&a.enable(21),A.gradientMap&&a.enable(22),w.push(a.mask),a.disableAll(),A.fog&&a.enable(0),A.useFog&&a.enable(1),A.flatShading&&a.enable(2),A.logarithmicDepthBuffer&&a.enable(3),A.reversedDepthBuffer&&a.enable(4),A.skinning&&a.enable(5),A.morphTargets&&a.enable(6),A.morphNormals&&a.enable(7),A.morphColors&&a.enable(8),A.premultipliedAlpha&&a.enable(9),A.shadowMapEnabled&&a.enable(10),A.doubleSided&&a.enable(11),A.flipSided&&a.enable(12),A.useDepthPacking&&a.enable(13),A.dithering&&a.enable(14),A.transmission&&a.enable(15),A.sheen&&a.enable(16),A.opaque&&a.enable(17),A.pointsUvs&&a.enable(18),A.decodeVideoTexture&&a.enable(19),A.decodeVideoTextureEmissive&&a.enable(20),A.alphaToCoverage&&a.enable(21),w.push(a.mask)}function v(w){let A=m[w.type],I;if(A){let D=Li[A];I=dp.clone(D.uniforms)}else I=w.uniforms;return I}function S(w,A){let I;for(let D=0,C=u.length;D<C;D++){let L=u[D];if(L.cacheKey===A){I=L,++I.usedTimes;break}}return I===void 0&&(I=new iy(i,A,w,r),u.push(I)),I}function b(w){if(--w.usedTimes===0){let A=u.indexOf(w);u[A]=u[u.length-1],u.pop(),w.destroy()}}function E(w){l.remove(w)}function P(){l.dispose()}return{getParameters:g,getProgramCacheKey:d,getUniforms:v,acquireProgram:S,releaseProgram:b,releaseShaderCache:E,programs:u,dispose:P}}function oy(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function ay(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Fp(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Np(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(h,f,p,m,x,g){let d=i[t];return d===void 0?(d={id:h.id,object:h,geometry:f,material:p,groupOrder:m,renderOrder:h.renderOrder,z:x,group:g},i[t]=d):(d.id=h.id,d.object=h,d.geometry=f,d.material=p,d.groupOrder=m,d.renderOrder=h.renderOrder,d.z=x,d.group=g),t++,d}function a(h,f,p,m,x,g){let d=o(h,f,p,m,x,g);p.transmission>0?n.push(d):p.transparent===!0?s.push(d):e.push(d)}function l(h,f,p,m,x,g){let d=o(h,f,p,m,x,g);p.transmission>0?n.unshift(d):p.transparent===!0?s.unshift(d):e.unshift(d)}function c(h,f){e.length>1&&e.sort(h||ay),n.length>1&&n.sort(f||Fp),s.length>1&&s.sort(f||Fp)}function u(){for(let h=t,f=i.length;h<f;h++){let p=i[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:u,sort:c}}function ly(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Np,i.set(n,[o])):s>=r.length?(o=new Np,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function cy(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new H,color:new Tt};break;case"SpotLight":e={position:new H,direction:new H,color:new Tt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new H,color:new Tt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new H,skyColor:new Tt,groundColor:new Tt};break;case"RectAreaLight":e={color:new Tt,position:new H,halfWidth:new H,halfHeight:new H};break}return i[t.id]=e,e}}}function hy(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ht};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ht};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ht,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var uy=0;function fy(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function dy(i){let t=new cy,e=hy(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new H);let s=new H,r=new ie,o=new ie;function a(c){let u=0,h=0,f=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let p=0,m=0,x=0,g=0,d=0,M=0,y=0,v=0,S=0,b=0,E=0;c.sort(fy);for(let w=0,A=c.length;w<A;w++){let I=c[w],D=I.color,C=I.intensity,L=I.distance,k=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)u+=D.r*C,h+=D.g*C,f+=D.b*C;else if(I.isLightProbe){for(let N=0;N<9;N++)n.probe[N].addScaledVector(I.sh.coefficients[N],C);E++}else if(I.isDirectionalLight){let N=t.get(I);if(N.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let J=I.shadow,G=e.get(I);G.shadowIntensity=J.intensity,G.shadowBias=J.bias,G.shadowNormalBias=J.normalBias,G.shadowRadius=J.radius,G.shadowMapSize=J.mapSize,n.directionalShadow[p]=G,n.directionalShadowMap[p]=k,n.directionalShadowMatrix[p]=I.shadow.matrix,M++}n.directional[p]=N,p++}else if(I.isSpotLight){let N=t.get(I);N.position.setFromMatrixPosition(I.matrixWorld),N.color.copy(D).multiplyScalar(C),N.distance=L,N.coneCos=Math.cos(I.angle),N.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),N.decay=I.decay,n.spot[x]=N;let J=I.shadow;if(I.map&&(n.spotLightMap[S]=I.map,S++,J.updateMatrices(I),I.castShadow&&b++),n.spotLightMatrix[x]=J.matrix,I.castShadow){let G=e.get(I);G.shadowIntensity=J.intensity,G.shadowBias=J.bias,G.shadowNormalBias=J.normalBias,G.shadowRadius=J.radius,G.shadowMapSize=J.mapSize,n.spotShadow[x]=G,n.spotShadowMap[x]=k,v++}x++}else if(I.isRectAreaLight){let N=t.get(I);N.color.copy(D).multiplyScalar(C),N.halfWidth.set(I.width*.5,0,0),N.halfHeight.set(0,I.height*.5,0),n.rectArea[g]=N,g++}else if(I.isPointLight){let N=t.get(I);if(N.color.copy(I.color).multiplyScalar(I.intensity),N.distance=I.distance,N.decay=I.decay,I.castShadow){let J=I.shadow,G=e.get(I);G.shadowIntensity=J.intensity,G.shadowBias=J.bias,G.shadowNormalBias=J.normalBias,G.shadowRadius=J.radius,G.shadowMapSize=J.mapSize,G.shadowCameraNear=J.camera.near,G.shadowCameraFar=J.camera.far,n.pointShadow[m]=G,n.pointShadowMap[m]=k,n.pointShadowMatrix[m]=I.shadow.matrix,y++}n.point[m]=N,m++}else if(I.isHemisphereLight){let N=t.get(I);N.skyColor.copy(I.color).multiplyScalar(C),N.groundColor.copy(I.groundColor).multiplyScalar(C),n.hemi[d]=N,d++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Et.LTC_FLOAT_1,n.rectAreaLTC2=Et.LTC_FLOAT_2):(n.rectAreaLTC1=Et.LTC_HALF_1,n.rectAreaLTC2=Et.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;let P=n.hash;(P.directionalLength!==p||P.pointLength!==m||P.spotLength!==x||P.rectAreaLength!==g||P.hemiLength!==d||P.numDirectionalShadows!==M||P.numPointShadows!==y||P.numSpotShadows!==v||P.numSpotMaps!==S||P.numLightProbes!==E)&&(n.directional.length=p,n.spot.length=x,n.rectArea.length=g,n.point.length=m,n.hemi.length=d,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=v+S-b,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=E,P.directionalLength=p,P.pointLength=m,P.spotLength=x,P.rectAreaLength=g,P.hemiLength=d,P.numDirectionalShadows=M,P.numPointShadows=y,P.numSpotShadows=v,P.numSpotMaps=S,P.numLightProbes=E,n.version=uy++)}function l(c,u){let h=0,f=0,p=0,m=0,x=0,g=u.matrixWorldInverse;for(let d=0,M=c.length;d<M;d++){let y=c[d];if(y.isDirectionalLight){let v=n.directional[h];v.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),h++}else if(y.isSpotLight){let v=n.spot[p];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),p++}else if(y.isRectAreaLight){let v=n.rectArea[m];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(g),o.identity(),r.copy(y.matrixWorld),r.premultiply(g),o.extractRotation(r),v.halfWidth.set(y.width*.5,0,0),v.halfHeight.set(0,y.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),m++}else if(y.isPointLight){let v=n.point[f];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(g),f++}else if(y.isHemisphereLight){let v=n.hemi[x];v.direction.setFromMatrixPosition(y.matrixWorld),v.direction.transformDirection(g),x++}}}return{setup:a,setupView:l,state:n}}function kp(i){let t=new dy(i),e=[],n=[];function s(u){c.camera=u,e.length=0,n.length=0}function r(u){e.push(u)}function o(u){n.push(u)}function a(){t.setup(e)}function l(u){t.setupView(e,u)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function py(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new kp(i),t.set(s,[a])):r>=o.length?(a=new kp(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var my=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,gy=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function xy(i,t,e){let n=new Cs,s=new Ht,r=new Ht,o=new _e,a=new kl({depthPacking:ep}),l=new Bl,c={},u=e.maxTextureSize,h={[Ki]:rn,[rn]:Ki,[xe]:xe},f=new kn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ht},radius:{value:4}},vertexShader:my,fragmentShader:gy}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new ue;m.setAttribute("position",new Fe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ce(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=fu;let d=this.type;this.render=function(b,E,P){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||b.length===0)return;let w=i.getRenderTarget(),A=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),D=i.state;D.setBlending(ts),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let C=d!==Di&&this.type===Di,L=d===Di&&this.type!==Di;for(let k=0,N=b.length;k<N;k++){let J=b[k],G=J.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let Q=G.getFrameExtents();if(s.multiply(Q),r.copy(G.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/Q.x),s.x=r.x*Q.x,G.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/Q.y),s.y=r.y*Q.y,G.mapSize.y=r.y)),G.map===null||C===!0||L===!0){let tt=this.type!==Di?{minFilter:En,magFilter:En}:{};G.map!==null&&G.map.dispose(),G.map=new Fn(s.x,s.y,tt),G.map.texture.name=J.name+".shadowMap",G.camera.updateProjectionMatrix()}i.setRenderTarget(G.map),i.clear();let Y=G.getViewportCount();for(let tt=0;tt<Y;tt++){let ut=G.getViewport(tt);o.set(r.x*ut.x,r.y*ut.y,r.x*ut.z,r.y*ut.w),D.viewport(o),G.updateMatrices(J,tt),n=G.getFrustum(),v(E,P,G.camera,J,this.type)}G.isPointLightShadow!==!0&&this.type===Di&&M(G,P),G.needsUpdate=!1}d=this.type,g.needsUpdate=!1,i.setRenderTarget(w,A,I)};function M(b,E){let P=t.update(x);f.defines.VSM_SAMPLES!==b.blurSamples&&(f.defines.VSM_SAMPLES=b.blurSamples,p.defines.VSM_SAMPLES=b.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new Fn(s.x,s.y)),f.uniforms.shadow_pass.value=b.map.texture,f.uniforms.resolution.value=b.mapSize,f.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(E,null,P,f,x,null),p.uniforms.shadow_pass.value=b.mapPass.texture,p.uniforms.resolution.value=b.mapSize,p.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(E,null,P,p,x,null)}function y(b,E,P,w){let A=null,I=P.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(I!==void 0)A=I;else if(A=P.isPointLight===!0?l:a,i.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){let D=A.uuid,C=E.uuid,L=c[D];L===void 0&&(L={},c[D]=L);let k=L[C];k===void 0&&(k=A.clone(),L[C]=k,E.addEventListener("dispose",S)),A=k}if(A.visible=E.visible,A.wireframe=E.wireframe,w===Di?A.side=E.shadowSide!==null?E.shadowSide:E.side:A.side=E.shadowSide!==null?E.shadowSide:h[E.side],A.alphaMap=E.alphaMap,A.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,A.map=E.map,A.clipShadows=E.clipShadows,A.clippingPlanes=E.clippingPlanes,A.clipIntersection=E.clipIntersection,A.displacementMap=E.displacementMap,A.displacementScale=E.displacementScale,A.displacementBias=E.displacementBias,A.wireframeLinewidth=E.wireframeLinewidth,A.linewidth=E.linewidth,P.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let D=i.properties.get(A);D.light=P}return A}function v(b,E,P,w,A){if(b.visible===!1)return;if(b.layers.test(E.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&A===Di)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,b.matrixWorld);let C=t.update(b),L=b.material;if(Array.isArray(L)){let k=C.groups;for(let N=0,J=k.length;N<J;N++){let G=k[N],Q=L[G.materialIndex];if(Q&&Q.visible){let Y=y(b,Q,w,A);b.onBeforeShadow(i,b,E,P,C,Y,G),i.renderBufferDirect(P,null,C,Y,b,G),b.onAfterShadow(i,b,E,P,C,Y,G)}}}else if(L.visible){let k=y(b,L,w,A);b.onBeforeShadow(i,b,E,P,C,k,null),i.renderBufferDirect(P,null,C,k,b,null),b.onAfterShadow(i,b,E,P,C,k,null)}}let D=b.children;for(let C=0,L=D.length;C<L;C++)v(D[C],E,P,w,A)}function S(b){b.target.removeEventListener("dispose",S);for(let P in c){let w=c[P],A=b.target.uuid;A in w&&(w[A].dispose(),delete w[A])}}}var vy={[Kl]:jl,[Ql]:nc,[tc]:ic,[Qs]:ec,[jl]:Kl,[nc]:Ql,[ic]:tc,[ec]:Qs};function yy(i,t){function e(){let B=!1,yt=new _e,F=null,V=new _e(0,0,0,0);return{setMask:function(O){F!==O&&!B&&(i.colorMask(O,O,O,O),F=O)},setLocked:function(O){B=O},setClear:function(O,$,ot,bt,At){At===!0&&(O*=bt,$*=bt,ot*=bt),yt.set(O,$,ot,bt),V.equals(yt)===!1&&(i.clearColor(O,$,ot,bt),V.copy(yt))},reset:function(){B=!1,F=null,V.set(-1,0,0,0)}}}function n(){let B=!1,yt=!1,F=null,V=null,O=null;return{setReversed:function($){if(yt!==$){let ot=t.get("EXT_clip_control");$?ot.clipControlEXT(ot.LOWER_LEFT_EXT,ot.ZERO_TO_ONE_EXT):ot.clipControlEXT(ot.LOWER_LEFT_EXT,ot.NEGATIVE_ONE_TO_ONE_EXT),yt=$;let bt=O;O=null,this.setClear(bt)}},getReversed:function(){return yt},setTest:function($){$?j(i.DEPTH_TEST):gt(i.DEPTH_TEST)},setMask:function($){F!==$&&!B&&(i.depthMask($),F=$)},setFunc:function($){if(yt&&($=vy[$]),V!==$){switch($){case Kl:i.depthFunc(i.NEVER);break;case jl:i.depthFunc(i.ALWAYS);break;case Ql:i.depthFunc(i.LESS);break;case Qs:i.depthFunc(i.LEQUAL);break;case tc:i.depthFunc(i.EQUAL);break;case ec:i.depthFunc(i.GEQUAL);break;case nc:i.depthFunc(i.GREATER);break;case ic:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}V=$}},setLocked:function($){B=$},setClear:function($){O!==$&&(yt&&($=1-$),i.clearDepth($),O=$)},reset:function(){B=!1,F=null,V=null,O=null,yt=!1}}}function s(){let B=!1,yt=null,F=null,V=null,O=null,$=null,ot=null,bt=null,At=null;return{setTest:function(Qt){B||(Qt?j(i.STENCIL_TEST):gt(i.STENCIL_TEST))},setMask:function(Qt){yt!==Qt&&!B&&(i.stencilMask(Qt),yt=Qt)},setFunc:function(Qt,me,ae){(F!==Qt||V!==me||O!==ae)&&(i.stencilFunc(Qt,me,ae),F=Qt,V=me,O=ae)},setOp:function(Qt,me,ae){($!==Qt||ot!==me||bt!==ae)&&(i.stencilOp(Qt,me,ae),$=Qt,ot=me,bt=ae)},setLocked:function(Qt){B=Qt},setClear:function(Qt){At!==Qt&&(i.clearStencil(Qt),At=Qt)},reset:function(){B=!1,yt=null,F=null,V=null,O=null,$=null,ot=null,bt=null,At=null}}}let r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap,u={},h={},f=new WeakMap,p=[],m=null,x=!1,g=null,d=null,M=null,y=null,v=null,S=null,b=null,E=new Tt(0,0,0),P=0,w=!1,A=null,I=null,D=null,C=null,L=null,k=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,J=0,G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(G)[1]),N=J>=1):G.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),N=J>=2);let Q=null,Y={},tt=i.getParameter(i.SCISSOR_BOX),ut=i.getParameter(i.VIEWPORT),wt=new _e().fromArray(tt),Nt=new _e().fromArray(ut);function _t(B,yt,F,V){let O=new Uint8Array(4),$=i.createTexture();i.bindTexture(B,$),i.texParameteri(B,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(B,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ot=0;ot<F;ot++)B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY?i.texImage3D(yt,0,i.RGBA,1,1,V,0,i.RGBA,i.UNSIGNED_BYTE,O):i.texImage2D(yt+ot,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,O);return $}let rt={};rt[i.TEXTURE_2D]=_t(i.TEXTURE_2D,i.TEXTURE_2D,1),rt[i.TEXTURE_CUBE_MAP]=_t(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),rt[i.TEXTURE_2D_ARRAY]=_t(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),rt[i.TEXTURE_3D]=_t(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),j(i.DEPTH_TEST),o.setFunc(Qs),vt(!1),ht(uu),j(i.CULL_FACE),jt(ts);function j(B){u[B]!==!0&&(i.enable(B),u[B]=!0)}function gt(B){u[B]!==!1&&(i.disable(B),u[B]=!1)}function ct(B,yt){return h[B]!==yt?(i.bindFramebuffer(B,yt),h[B]=yt,B===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=yt),B===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=yt),!0):!1}function xt(B,yt){let F=p,V=!1;if(B){F=f.get(yt),F===void 0&&(F=[],f.set(yt,F));let O=B.textures;if(F.length!==O.length||F[0]!==i.COLOR_ATTACHMENT0){for(let $=0,ot=O.length;$<ot;$++)F[$]=i.COLOR_ATTACHMENT0+$;F.length=O.length,V=!0}}else F[0]!==i.BACK&&(F[0]=i.BACK,V=!0);V&&i.drawBuffers(F)}function Pt(B){return m!==B?(i.useProgram(B),m=B,!0):!1}let Kt={[As]:i.FUNC_ADD,[Ad]:i.FUNC_SUBTRACT,[Ed]:i.FUNC_REVERSE_SUBTRACT};Kt[Cd]=i.MIN,Kt[Rd]=i.MAX;let U={[Id]:i.ZERO,[Pd]:i.ONE,[Dd]:i.SRC_COLOR,[Sl]:i.SRC_ALPHA,[kd]:i.SRC_ALPHA_SATURATE,[Fd]:i.DST_COLOR,[Ld]:i.DST_ALPHA,[zd]:i.ONE_MINUS_SRC_COLOR,[wl]:i.ONE_MINUS_SRC_ALPHA,[Nd]:i.ONE_MINUS_DST_COLOR,[Ud]:i.ONE_MINUS_DST_ALPHA,[Bd]:i.CONSTANT_COLOR,[Od]:i.ONE_MINUS_CONSTANT_COLOR,[Gd]:i.CONSTANT_ALPHA,[Vd]:i.ONE_MINUS_CONSTANT_ALPHA};function jt(B,yt,F,V,O,$,ot,bt,At,Qt){if(B===ts){x===!0&&(gt(i.BLEND),x=!1);return}if(x===!1&&(j(i.BLEND),x=!0),B!==Td){if(B!==g||Qt!==w){if((d!==As||v!==As)&&(i.blendEquation(i.FUNC_ADD),d=As,v=As),Qt)switch(B){case js:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ds:i.blendFunc(i.ONE,i.ONE);break;case du:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case pu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}else switch(B){case js:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ds:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case du:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case pu:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}M=null,y=null,S=null,b=null,E.set(0,0,0),P=0,g=B,w=Qt}return}O=O||yt,$=$||F,ot=ot||V,(yt!==d||O!==v)&&(i.blendEquationSeparate(Kt[yt],Kt[O]),d=yt,v=O),(F!==M||V!==y||$!==S||ot!==b)&&(i.blendFuncSeparate(U[F],U[V],U[$],U[ot]),M=F,y=V,S=$,b=ot),(bt.equals(E)===!1||At!==P)&&(i.blendColor(bt.r,bt.g,bt.b,At),E.copy(bt),P=At),g=B,w=!1}function Lt(B,yt){B.side===xe?gt(i.CULL_FACE):j(i.CULL_FACE);let F=B.side===rn;yt&&(F=!F),vt(F),B.blending===js&&B.transparent===!1?jt(ts):jt(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),o.setFunc(B.depthFunc),o.setTest(B.depthTest),o.setMask(B.depthWrite),r.setMask(B.colorWrite);let V=B.stencilWrite;a.setTest(V),V&&(a.setMask(B.stencilWriteMask),a.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),a.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),Ut(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?j(i.SAMPLE_ALPHA_TO_COVERAGE):gt(i.SAMPLE_ALPHA_TO_COVERAGE)}function vt(B){A!==B&&(B?i.frontFace(i.CW):i.frontFace(i.CCW),A=B)}function ht(B){B!==Sd?(j(i.CULL_FACE),B!==I&&(B===uu?i.cullFace(i.BACK):B===wd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):gt(i.CULL_FACE),I=B}function re(B){B!==D&&(N&&i.lineWidth(B),D=B)}function Ut(B,yt,F){B?(j(i.POLYGON_OFFSET_FILL),(C!==yt||L!==F)&&(i.polygonOffset(yt,F),C=yt,L=F)):gt(i.POLYGON_OFFSET_FILL)}function Zt(B){B?j(i.SCISSOR_TEST):gt(i.SCISSOR_TEST)}function Pe(B){B===void 0&&(B=i.TEXTURE0+k-1),Q!==B&&(i.activeTexture(B),Q=B)}function K(B,yt,F){F===void 0&&(Q===null?F=i.TEXTURE0+k-1:F=Q);let V=Y[F];V===void 0&&(V={type:void 0,texture:void 0},Y[F]=V),(V.type!==B||V.texture!==yt)&&(Q!==F&&(i.activeTexture(F),Q=F),i.bindTexture(B,yt||rt[B]),V.type=B,V.texture=yt)}function T(){let B=Y[Q];B!==void 0&&B.type!==void 0&&(i.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function _(){try{i.compressedTexImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function z(){try{i.compressedTexImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function W(){try{i.texSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function et(){try{i.texSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function X(){try{i.compressedTexSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ft(){try{i.compressedTexSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function at(){try{i.texStorage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function St(){try{i.texStorage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function nt(){try{i.texImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function lt(){try{i.texImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function dt(B){wt.equals(B)===!1&&(i.scissor(B.x,B.y,B.z,B.w),wt.copy(B))}function Dt(B){Nt.equals(B)===!1&&(i.viewport(B.x,B.y,B.z,B.w),Nt.copy(B))}function Ct(B,yt){let F=c.get(yt);F===void 0&&(F=new WeakMap,c.set(yt,F));let V=F.get(B);V===void 0&&(V=i.getUniformBlockIndex(yt,B.name),F.set(B,V))}function pt(B,yt){let V=c.get(yt).get(B);l.get(yt)!==V&&(i.uniformBlockBinding(yt,V,B.__bindingPointIndex),l.set(yt,V))}function Vt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},Q=null,Y={},h={},f=new WeakMap,p=[],m=null,x=!1,g=null,d=null,M=null,y=null,v=null,S=null,b=null,E=new Tt(0,0,0),P=0,w=!1,A=null,I=null,D=null,C=null,L=null,wt.set(0,0,i.canvas.width,i.canvas.height),Nt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:j,disable:gt,bindFramebuffer:ct,drawBuffers:xt,useProgram:Pt,setBlending:jt,setMaterial:Lt,setFlipSided:vt,setCullFace:ht,setLineWidth:re,setPolygonOffset:Ut,setScissorTest:Zt,activeTexture:Pe,bindTexture:K,unbindTexture:T,compressedTexImage2D:_,compressedTexImage3D:z,texImage2D:nt,texImage3D:lt,updateUBOMapping:Ct,uniformBlockBinding:pt,texStorage2D:at,texStorage3D:St,texSubImage2D:W,texSubImage3D:et,compressedTexSubImage2D:X,compressedTexSubImage3D:ft,scissor:dt,viewport:Dt,reset:Vt}}function _y(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ht,u=new WeakMap,h,f=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(T,_){return p?new OffscreenCanvas(T,_):jr("canvas")}function x(T,_,z){let W=1,et=K(T);if((et.width>z||et.height>z)&&(W=z/Math.max(et.width,et.height)),W<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let X=Math.floor(W*et.width),ft=Math.floor(W*et.height);h===void 0&&(h=m(X,ft));let at=_?m(X,ft):h;return at.width=X,at.height=ft,at.getContext("2d").drawImage(T,0,0,X,ft),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+X+"x"+ft+")."),at}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),T;return T}function g(T){return T.generateMipmaps}function d(T){i.generateMipmap(T)}function M(T){return T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?i.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(T,_,z,W,et=!1){if(T!==null){if(i[T]!==void 0)return i[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let X=_;if(_===i.RED&&(z===i.FLOAT&&(X=i.R32F),z===i.HALF_FLOAT&&(X=i.R16F),z===i.UNSIGNED_BYTE&&(X=i.R8)),_===i.RED_INTEGER&&(z===i.UNSIGNED_BYTE&&(X=i.R8UI),z===i.UNSIGNED_SHORT&&(X=i.R16UI),z===i.UNSIGNED_INT&&(X=i.R32UI),z===i.BYTE&&(X=i.R8I),z===i.SHORT&&(X=i.R16I),z===i.INT&&(X=i.R32I)),_===i.RG&&(z===i.FLOAT&&(X=i.RG32F),z===i.HALF_FLOAT&&(X=i.RG16F),z===i.UNSIGNED_BYTE&&(X=i.RG8)),_===i.RG_INTEGER&&(z===i.UNSIGNED_BYTE&&(X=i.RG8UI),z===i.UNSIGNED_SHORT&&(X=i.RG16UI),z===i.UNSIGNED_INT&&(X=i.RG32UI),z===i.BYTE&&(X=i.RG8I),z===i.SHORT&&(X=i.RG16I),z===i.INT&&(X=i.RG32I)),_===i.RGB_INTEGER&&(z===i.UNSIGNED_BYTE&&(X=i.RGB8UI),z===i.UNSIGNED_SHORT&&(X=i.RGB16UI),z===i.UNSIGNED_INT&&(X=i.RGB32UI),z===i.BYTE&&(X=i.RGB8I),z===i.SHORT&&(X=i.RGB16I),z===i.INT&&(X=i.RGB32I)),_===i.RGBA_INTEGER&&(z===i.UNSIGNED_BYTE&&(X=i.RGBA8UI),z===i.UNSIGNED_SHORT&&(X=i.RGBA16UI),z===i.UNSIGNED_INT&&(X=i.RGBA32UI),z===i.BYTE&&(X=i.RGBA8I),z===i.SHORT&&(X=i.RGBA16I),z===i.INT&&(X=i.RGBA32I)),_===i.RGB&&(z===i.UNSIGNED_INT_5_9_9_9_REV&&(X=i.RGB9_E5),z===i.UNSIGNED_INT_10F_11F_11F_REV&&(X=i.R11F_G11F_B10F)),_===i.RGBA){let ft=et?Yo:ge.getTransfer(W);z===i.FLOAT&&(X=i.RGBA32F),z===i.HALF_FLOAT&&(X=i.RGBA16F),z===i.UNSIGNED_BYTE&&(X=ft===be?i.SRGB8_ALPHA8:i.RGBA8),z===i.UNSIGNED_SHORT_4_4_4_4&&(X=i.RGBA4),z===i.UNSIGNED_SHORT_5_5_5_1&&(X=i.RGB5_A1)}return(X===i.R16F||X===i.R32F||X===i.RG16F||X===i.RG32F||X===i.RGBA16F||X===i.RGBA32F)&&t.get("EXT_color_buffer_float"),X}function v(T,_){let z;return T?_===null||_===zs||_===fo?z=i.DEPTH24_STENCIL8:_===ei?z=i.DEPTH32F_STENCIL8:_===uo&&(z=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===zs||_===fo?z=i.DEPTH_COMPONENT24:_===ei?z=i.DEPTH_COMPONENT32F:_===uo&&(z=i.DEPTH_COMPONENT16),z}function S(T,_){return g(T)===!0||T.isFramebufferTexture&&T.minFilter!==En&&T.minFilter!==ui?Math.log2(Math.max(_.width,_.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?_.mipmaps.length:1}function b(T){let _=T.target;_.removeEventListener("dispose",b),P(_),_.isVideoTexture&&u.delete(_)}function E(T){let _=T.target;_.removeEventListener("dispose",E),A(_)}function P(T){let _=n.get(T);if(_.__webglInit===void 0)return;let z=T.source,W=f.get(z);if(W){let et=W[_.__cacheKey];et.usedTimes--,et.usedTimes===0&&w(T),Object.keys(W).length===0&&f.delete(z)}n.remove(T)}function w(T){let _=n.get(T);i.deleteTexture(_.__webglTexture);let z=T.source,W=f.get(z);delete W[_.__cacheKey],o.memory.textures--}function A(T){let _=n.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),n.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let W=0;W<6;W++){if(Array.isArray(_.__webglFramebuffer[W]))for(let et=0;et<_.__webglFramebuffer[W].length;et++)i.deleteFramebuffer(_.__webglFramebuffer[W][et]);else i.deleteFramebuffer(_.__webglFramebuffer[W]);_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer[W])}else{if(Array.isArray(_.__webglFramebuffer))for(let W=0;W<_.__webglFramebuffer.length;W++)i.deleteFramebuffer(_.__webglFramebuffer[W]);else i.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&i.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let W=0;W<_.__webglColorRenderbuffer.length;W++)_.__webglColorRenderbuffer[W]&&i.deleteRenderbuffer(_.__webglColorRenderbuffer[W]);_.__webglDepthRenderbuffer&&i.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let z=T.textures;for(let W=0,et=z.length;W<et;W++){let X=n.get(z[W]);X.__webglTexture&&(i.deleteTexture(X.__webglTexture),o.memory.textures--),n.remove(z[W])}n.remove(T)}let I=0;function D(){I=0}function C(){let T=I;return T>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+s.maxTextures),I+=1,T}function L(T){let _=[];return _.push(T.wrapS),_.push(T.wrapT),_.push(T.wrapR||0),_.push(T.magFilter),_.push(T.minFilter),_.push(T.anisotropy),_.push(T.internalFormat),_.push(T.format),_.push(T.type),_.push(T.generateMipmaps),_.push(T.premultiplyAlpha),_.push(T.flipY),_.push(T.unpackAlignment),_.push(T.colorSpace),_.join()}function k(T,_){let z=n.get(T);if(T.isVideoTexture&&Zt(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&z.__version!==T.version){let W=T.image;if(W===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(W.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{rt(z,T,_);return}}else T.isExternalTexture&&(z.__webglTexture=T.sourceTexture?T.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,z.__webglTexture,i.TEXTURE0+_)}function N(T,_){let z=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&z.__version!==T.version){rt(z,T,_);return}e.bindTexture(i.TEXTURE_2D_ARRAY,z.__webglTexture,i.TEXTURE0+_)}function J(T,_){let z=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&z.__version!==T.version){rt(z,T,_);return}e.bindTexture(i.TEXTURE_3D,z.__webglTexture,i.TEXTURE0+_)}function G(T,_){let z=n.get(T);if(T.version>0&&z.__version!==T.version){j(z,T,_);return}e.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+_)}let Q={[tr]:i.REPEAT,[Ts]:i.CLAMP_TO_EDGE,[Tl]:i.MIRRORED_REPEAT},Y={[En]:i.NEAREST,[Qd]:i.NEAREST_MIPMAP_NEAREST,[_a]:i.NEAREST_MIPMAP_LINEAR,[ui]:i.LINEAR,[ac]:i.LINEAR_MIPMAP_NEAREST,[zi]:i.LINEAR_MIPMAP_LINEAR},tt={[ip]:i.NEVER,[cp]:i.ALWAYS,[sp]:i.LESS,[Su]:i.LEQUAL,[rp]:i.EQUAL,[lp]:i.GEQUAL,[op]:i.GREATER,[ap]:i.NOTEQUAL};function ut(T,_){if(_.type===ei&&t.has("OES_texture_float_linear")===!1&&(_.magFilter===ui||_.magFilter===ac||_.magFilter===_a||_.magFilter===zi||_.minFilter===ui||_.minFilter===ac||_.minFilter===_a||_.minFilter===zi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(T,i.TEXTURE_WRAP_S,Q[_.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,Q[_.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,Q[_.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,Y[_.magFilter]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,Y[_.minFilter]),_.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,tt[_.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===En||_.minFilter!==_a&&_.minFilter!==zi||_.type===ei&&t.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||n.get(_).__currentAnisotropy){let z=t.get("EXT_texture_filter_anisotropic");i.texParameterf(T,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy}}}function wt(T,_){let z=!1;T.__webglInit===void 0&&(T.__webglInit=!0,_.addEventListener("dispose",b));let W=_.source,et=f.get(W);et===void 0&&(et={},f.set(W,et));let X=L(_);if(X!==T.__cacheKey){et[X]===void 0&&(et[X]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,z=!0),et[X].usedTimes++;let ft=et[T.__cacheKey];ft!==void 0&&(et[T.__cacheKey].usedTimes--,ft.usedTimes===0&&w(_)),T.__cacheKey=X,T.__webglTexture=et[X].texture}return z}function Nt(T,_,z){return Math.floor(Math.floor(T/z)/_)}function _t(T,_,z,W){let X=T.updateRanges;if(X.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,_.width,_.height,z,W,_.data);else{X.sort((lt,dt)=>lt.start-dt.start);let ft=0;for(let lt=1;lt<X.length;lt++){let dt=X[ft],Dt=X[lt],Ct=dt.start+dt.count,pt=Nt(Dt.start,_.width,4),Vt=Nt(dt.start,_.width,4);Dt.start<=Ct+1&&pt===Vt&&Nt(Dt.start+Dt.count-1,_.width,4)===pt?dt.count=Math.max(dt.count,Dt.start+Dt.count-dt.start):(++ft,X[ft]=Dt)}X.length=ft+1;let at=i.getParameter(i.UNPACK_ROW_LENGTH),St=i.getParameter(i.UNPACK_SKIP_PIXELS),nt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,_.width);for(let lt=0,dt=X.length;lt<dt;lt++){let Dt=X[lt],Ct=Math.floor(Dt.start/4),pt=Math.ceil(Dt.count/4),Vt=Ct%_.width,B=Math.floor(Ct/_.width),yt=pt,F=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Vt),i.pixelStorei(i.UNPACK_SKIP_ROWS,B),e.texSubImage2D(i.TEXTURE_2D,0,Vt,B,yt,F,z,W,_.data)}T.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,at),i.pixelStorei(i.UNPACK_SKIP_PIXELS,St),i.pixelStorei(i.UNPACK_SKIP_ROWS,nt)}}function rt(T,_,z){let W=i.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(W=i.TEXTURE_2D_ARRAY),_.isData3DTexture&&(W=i.TEXTURE_3D);let et=wt(T,_),X=_.source;e.bindTexture(W,T.__webglTexture,i.TEXTURE0+z);let ft=n.get(X);if(X.version!==ft.__version||et===!0){e.activeTexture(i.TEXTURE0+z);let at=ge.getPrimaries(ge.workingColorSpace),St=_.colorSpace===is?null:ge.getPrimaries(_.colorSpace),nt=_.colorSpace===is||at===St?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,nt);let lt=x(_.image,!1,s.maxTextureSize);lt=Pe(_,lt);let dt=r.convert(_.format,_.colorSpace),Dt=r.convert(_.type),Ct=y(_.internalFormat,dt,Dt,_.colorSpace,_.isVideoTexture);ut(W,_);let pt,Vt=_.mipmaps,B=_.isVideoTexture!==!0,yt=ft.__version===void 0||et===!0,F=X.dataReady,V=S(_,lt);if(_.isDepthTexture)Ct=v(_.format===po,_.type),yt&&(B?e.texStorage2D(i.TEXTURE_2D,1,Ct,lt.width,lt.height):e.texImage2D(i.TEXTURE_2D,0,Ct,lt.width,lt.height,0,dt,Dt,null));else if(_.isDataTexture)if(Vt.length>0){B&&yt&&e.texStorage2D(i.TEXTURE_2D,V,Ct,Vt[0].width,Vt[0].height);for(let O=0,$=Vt.length;O<$;O++)pt=Vt[O],B?F&&e.texSubImage2D(i.TEXTURE_2D,O,0,0,pt.width,pt.height,dt,Dt,pt.data):e.texImage2D(i.TEXTURE_2D,O,Ct,pt.width,pt.height,0,dt,Dt,pt.data);_.generateMipmaps=!1}else B?(yt&&e.texStorage2D(i.TEXTURE_2D,V,Ct,lt.width,lt.height),F&&_t(_,lt,dt,Dt)):e.texImage2D(i.TEXTURE_2D,0,Ct,lt.width,lt.height,0,dt,Dt,lt.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){B&&yt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,V,Ct,Vt[0].width,Vt[0].height,lt.depth);for(let O=0,$=Vt.length;O<$;O++)if(pt=Vt[O],_.format!==Gn)if(dt!==null)if(B){if(F)if(_.layerUpdates.size>0){let ot=Iu(pt.width,pt.height,_.format,_.type);for(let bt of _.layerUpdates){let At=pt.data.subarray(bt*ot/pt.data.BYTES_PER_ELEMENT,(bt+1)*ot/pt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,O,0,0,bt,pt.width,pt.height,1,dt,At)}_.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,O,0,0,0,pt.width,pt.height,lt.depth,dt,pt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,O,Ct,pt.width,pt.height,lt.depth,0,pt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else B?F&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,O,0,0,0,pt.width,pt.height,lt.depth,dt,Dt,pt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,O,Ct,pt.width,pt.height,lt.depth,0,dt,Dt,pt.data)}else{B&&yt&&e.texStorage2D(i.TEXTURE_2D,V,Ct,Vt[0].width,Vt[0].height);for(let O=0,$=Vt.length;O<$;O++)pt=Vt[O],_.format!==Gn?dt!==null?B?F&&e.compressedTexSubImage2D(i.TEXTURE_2D,O,0,0,pt.width,pt.height,dt,pt.data):e.compressedTexImage2D(i.TEXTURE_2D,O,Ct,pt.width,pt.height,0,pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):B?F&&e.texSubImage2D(i.TEXTURE_2D,O,0,0,pt.width,pt.height,dt,Dt,pt.data):e.texImage2D(i.TEXTURE_2D,O,Ct,pt.width,pt.height,0,dt,Dt,pt.data)}else if(_.isDataArrayTexture)if(B){if(yt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,V,Ct,lt.width,lt.height,lt.depth),F)if(_.layerUpdates.size>0){let O=Iu(lt.width,lt.height,_.format,_.type);for(let $ of _.layerUpdates){let ot=lt.data.subarray($*O/lt.data.BYTES_PER_ELEMENT,($+1)*O/lt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,$,lt.width,lt.height,1,dt,Dt,ot)}_.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,lt.width,lt.height,lt.depth,dt,Dt,lt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Ct,lt.width,lt.height,lt.depth,0,dt,Dt,lt.data);else if(_.isData3DTexture)B?(yt&&e.texStorage3D(i.TEXTURE_3D,V,Ct,lt.width,lt.height,lt.depth),F&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,lt.width,lt.height,lt.depth,dt,Dt,lt.data)):e.texImage3D(i.TEXTURE_3D,0,Ct,lt.width,lt.height,lt.depth,0,dt,Dt,lt.data);else if(_.isFramebufferTexture){if(yt)if(B)e.texStorage2D(i.TEXTURE_2D,V,Ct,lt.width,lt.height);else{let O=lt.width,$=lt.height;for(let ot=0;ot<V;ot++)e.texImage2D(i.TEXTURE_2D,ot,Ct,O,$,0,dt,Dt,null),O>>=1,$>>=1}}else if(Vt.length>0){if(B&&yt){let O=K(Vt[0]);e.texStorage2D(i.TEXTURE_2D,V,Ct,O.width,O.height)}for(let O=0,$=Vt.length;O<$;O++)pt=Vt[O],B?F&&e.texSubImage2D(i.TEXTURE_2D,O,0,0,dt,Dt,pt):e.texImage2D(i.TEXTURE_2D,O,Ct,dt,Dt,pt);_.generateMipmaps=!1}else if(B){if(yt){let O=K(lt);e.texStorage2D(i.TEXTURE_2D,V,Ct,O.width,O.height)}F&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,dt,Dt,lt)}else e.texImage2D(i.TEXTURE_2D,0,Ct,dt,Dt,lt);g(_)&&d(W),ft.__version=X.version,_.onUpdate&&_.onUpdate(_)}T.__version=_.version}function j(T,_,z){if(_.image.length!==6)return;let W=wt(T,_),et=_.source;e.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+z);let X=n.get(et);if(et.version!==X.__version||W===!0){e.activeTexture(i.TEXTURE0+z);let ft=ge.getPrimaries(ge.workingColorSpace),at=_.colorSpace===is?null:ge.getPrimaries(_.colorSpace),St=_.colorSpace===is||ft===at?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,St);let nt=_.isCompressedTexture||_.image[0].isCompressedTexture,lt=_.image[0]&&_.image[0].isDataTexture,dt=[];for(let $=0;$<6;$++)!nt&&!lt?dt[$]=x(_.image[$],!0,s.maxCubemapSize):dt[$]=lt?_.image[$].image:_.image[$],dt[$]=Pe(_,dt[$]);let Dt=dt[0],Ct=r.convert(_.format,_.colorSpace),pt=r.convert(_.type),Vt=y(_.internalFormat,Ct,pt,_.colorSpace),B=_.isVideoTexture!==!0,yt=X.__version===void 0||W===!0,F=et.dataReady,V=S(_,Dt);ut(i.TEXTURE_CUBE_MAP,_);let O;if(nt){B&&yt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,V,Vt,Dt.width,Dt.height);for(let $=0;$<6;$++){O=dt[$].mipmaps;for(let ot=0;ot<O.length;ot++){let bt=O[ot];_.format!==Gn?Ct!==null?B?F&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,ot,0,0,bt.width,bt.height,Ct,bt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,ot,Vt,bt.width,bt.height,0,bt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):B?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,ot,0,0,bt.width,bt.height,Ct,pt,bt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,ot,Vt,bt.width,bt.height,0,Ct,pt,bt.data)}}}else{if(O=_.mipmaps,B&&yt){O.length>0&&V++;let $=K(dt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,V,Vt,$.width,$.height)}for(let $=0;$<6;$++)if(lt){B?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,dt[$].width,dt[$].height,Ct,pt,dt[$].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,Vt,dt[$].width,dt[$].height,0,Ct,pt,dt[$].data);for(let ot=0;ot<O.length;ot++){let At=O[ot].image[$].image;B?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,ot+1,0,0,At.width,At.height,Ct,pt,At.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,ot+1,Vt,At.width,At.height,0,Ct,pt,At.data)}}else{B?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,Ct,pt,dt[$]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,Vt,Ct,pt,dt[$]);for(let ot=0;ot<O.length;ot++){let bt=O[ot];B?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,ot+1,0,0,Ct,pt,bt.image[$]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,ot+1,Vt,Ct,pt,bt.image[$])}}}g(_)&&d(i.TEXTURE_CUBE_MAP),X.__version=et.version,_.onUpdate&&_.onUpdate(_)}T.__version=_.version}function gt(T,_,z,W,et,X){let ft=r.convert(z.format,z.colorSpace),at=r.convert(z.type),St=y(z.internalFormat,ft,at,z.colorSpace),nt=n.get(_),lt=n.get(z);if(lt.__renderTarget=_,!nt.__hasExternalTextures){let dt=Math.max(1,_.width>>X),Dt=Math.max(1,_.height>>X);et===i.TEXTURE_3D||et===i.TEXTURE_2D_ARRAY?e.texImage3D(et,X,St,dt,Dt,_.depth,0,ft,at,null):e.texImage2D(et,X,St,dt,Dt,0,ft,at,null)}e.bindFramebuffer(i.FRAMEBUFFER,T),Ut(_)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,W,et,lt.__webglTexture,0,re(_)):(et===i.TEXTURE_2D||et>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,W,et,lt.__webglTexture,X),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ct(T,_,z){if(i.bindRenderbuffer(i.RENDERBUFFER,T),_.depthBuffer){let W=_.depthTexture,et=W&&W.isDepthTexture?W.type:null,X=v(_.stencilBuffer,et),ft=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,at=re(_);Ut(_)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,at,X,_.width,_.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,at,X,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,X,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ft,i.RENDERBUFFER,T)}else{let W=_.textures;for(let et=0;et<W.length;et++){let X=W[et],ft=r.convert(X.format,X.colorSpace),at=r.convert(X.type),St=y(X.internalFormat,ft,at,X.colorSpace),nt=re(_);z&&Ut(_)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,nt,St,_.width,_.height):Ut(_)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,nt,St,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,St,_.width,_.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function xt(T,_){if(_&&_.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,T),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let W=n.get(_.depthTexture);W.__renderTarget=_,(!W.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),k(_.depthTexture,0);let et=W.__webglTexture,X=re(_);if(_.depthTexture.format===Kr)Ut(_)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,et,0,X):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,et,0);else if(_.depthTexture.format===po)Ut(_)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,et,0,X):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,et,0);else throw new Error("Unknown depthTexture format")}function Pt(T){let _=n.get(T),z=T.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==T.depthTexture){let W=T.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),W){let et=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,W.removeEventListener("dispose",et)};W.addEventListener("dispose",et),_.__depthDisposeCallback=et}_.__boundDepthTexture=W}if(T.depthTexture&&!_.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");let W=T.texture.mipmaps;W&&W.length>0?xt(_.__webglFramebuffer[0],T):xt(_.__webglFramebuffer,T)}else if(z){_.__webglDepthbuffer=[];for(let W=0;W<6;W++)if(e.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[W]),_.__webglDepthbuffer[W]===void 0)_.__webglDepthbuffer[W]=i.createRenderbuffer(),ct(_.__webglDepthbuffer[W],T,!1);else{let et=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,X=_.__webglDepthbuffer[W];i.bindRenderbuffer(i.RENDERBUFFER,X),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,X)}}else{let W=T.texture.mipmaps;if(W&&W.length>0?e.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=i.createRenderbuffer(),ct(_.__webglDepthbuffer,T,!1);else{let et=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,X=_.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,X),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,X)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Kt(T,_,z){let W=n.get(T);_!==void 0&&gt(W.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),z!==void 0&&Pt(T)}function U(T){let _=T.texture,z=n.get(T),W=n.get(_);T.addEventListener("dispose",E);let et=T.textures,X=T.isWebGLCubeRenderTarget===!0,ft=et.length>1;if(ft||(W.__webglTexture===void 0&&(W.__webglTexture=i.createTexture()),W.__version=_.version,o.memory.textures++),X){z.__webglFramebuffer=[];for(let at=0;at<6;at++)if(_.mipmaps&&_.mipmaps.length>0){z.__webglFramebuffer[at]=[];for(let St=0;St<_.mipmaps.length;St++)z.__webglFramebuffer[at][St]=i.createFramebuffer()}else z.__webglFramebuffer[at]=i.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){z.__webglFramebuffer=[];for(let at=0;at<_.mipmaps.length;at++)z.__webglFramebuffer[at]=i.createFramebuffer()}else z.__webglFramebuffer=i.createFramebuffer();if(ft)for(let at=0,St=et.length;at<St;at++){let nt=n.get(et[at]);nt.__webglTexture===void 0&&(nt.__webglTexture=i.createTexture(),o.memory.textures++)}if(T.samples>0&&Ut(T)===!1){z.__webglMultisampledFramebuffer=i.createFramebuffer(),z.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let at=0;at<et.length;at++){let St=et[at];z.__webglColorRenderbuffer[at]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,z.__webglColorRenderbuffer[at]);let nt=r.convert(St.format,St.colorSpace),lt=r.convert(St.type),dt=y(St.internalFormat,nt,lt,St.colorSpace,T.isXRRenderTarget===!0),Dt=re(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,Dt,dt,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.RENDERBUFFER,z.__webglColorRenderbuffer[at])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(z.__webglDepthRenderbuffer=i.createRenderbuffer(),ct(z.__webglDepthRenderbuffer,T,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(X){e.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture),ut(i.TEXTURE_CUBE_MAP,_);for(let at=0;at<6;at++)if(_.mipmaps&&_.mipmaps.length>0)for(let St=0;St<_.mipmaps.length;St++)gt(z.__webglFramebuffer[at][St],T,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+at,St);else gt(z.__webglFramebuffer[at],T,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+at,0);g(_)&&d(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(ft){for(let at=0,St=et.length;at<St;at++){let nt=et[at],lt=n.get(nt),dt=i.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(dt=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(dt,lt.__webglTexture),ut(dt,nt),gt(z.__webglFramebuffer,T,nt,i.COLOR_ATTACHMENT0+at,dt,0),g(nt)&&d(dt)}e.unbindTexture()}else{let at=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(at=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(at,W.__webglTexture),ut(at,_),_.mipmaps&&_.mipmaps.length>0)for(let St=0;St<_.mipmaps.length;St++)gt(z.__webglFramebuffer[St],T,_,i.COLOR_ATTACHMENT0,at,St);else gt(z.__webglFramebuffer,T,_,i.COLOR_ATTACHMENT0,at,0);g(_)&&d(at),e.unbindTexture()}T.depthBuffer&&Pt(T)}function jt(T){let _=T.textures;for(let z=0,W=_.length;z<W;z++){let et=_[z];if(g(et)){let X=M(T),ft=n.get(et).__webglTexture;e.bindTexture(X,ft),d(X),e.unbindTexture()}}}let Lt=[],vt=[];function ht(T){if(T.samples>0){if(Ut(T)===!1){let _=T.textures,z=T.width,W=T.height,et=i.COLOR_BUFFER_BIT,X=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ft=n.get(T),at=_.length>1;if(at)for(let nt=0;nt<_.length;nt++)e.bindFramebuffer(i.FRAMEBUFFER,ft.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+nt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,ft.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+nt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,ft.__webglMultisampledFramebuffer);let St=T.texture.mipmaps;St&&St.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ft.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ft.__webglFramebuffer);for(let nt=0;nt<_.length;nt++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(et|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(et|=i.STENCIL_BUFFER_BIT)),at){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ft.__webglColorRenderbuffer[nt]);let lt=n.get(_[nt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,lt,0)}i.blitFramebuffer(0,0,z,W,0,0,z,W,et,i.NEAREST),l===!0&&(Lt.length=0,vt.length=0,Lt.push(i.COLOR_ATTACHMENT0+nt),T.depthBuffer&&T.resolveDepthBuffer===!1&&(Lt.push(X),vt.push(X),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,vt)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Lt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),at)for(let nt=0;nt<_.length;nt++){e.bindFramebuffer(i.FRAMEBUFFER,ft.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+nt,i.RENDERBUFFER,ft.__webglColorRenderbuffer[nt]);let lt=n.get(_[nt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,ft.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+nt,i.TEXTURE_2D,lt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ft.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&l){let _=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[_])}}}function re(T){return Math.min(s.maxSamples,T.samples)}function Ut(T){let _=n.get(T);return T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function Zt(T){let _=o.render.frame;u.get(T)!==_&&(u.set(T,_),T.update())}function Pe(T,_){let z=T.colorSpace,W=T.format,et=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||z!==er&&z!==is&&(ge.getTransfer(z)===be?(W!==Gn||et!==mi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),_}function K(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=C,this.resetTextureUnits=D,this.setTexture2D=k,this.setTexture2DArray=N,this.setTexture3D=J,this.setTextureCube=G,this.rebindTextures=Kt,this.setupRenderTarget=U,this.updateRenderTargetMipmap=jt,this.updateMultisampleRenderTarget=ht,this.setupDepthRenderbuffer=Pt,this.setupFrameBufferTexture=gt,this.useMultisampledRTT=Ut}function by(i,t){function e(n,s=is){let r,o=ge.getTransfer(s);if(n===mi)return i.UNSIGNED_BYTE;if(n===cc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===hc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===vu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===yu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===gu)return i.BYTE;if(n===xu)return i.SHORT;if(n===uo)return i.UNSIGNED_SHORT;if(n===lc)return i.INT;if(n===zs)return i.UNSIGNED_INT;if(n===ei)return i.FLOAT;if(n===ns)return i.HALF_FLOAT;if(n===_u)return i.ALPHA;if(n===bu)return i.RGB;if(n===Gn)return i.RGBA;if(n===Kr)return i.DEPTH_COMPONENT;if(n===po)return i.DEPTH_STENCIL;if(n===uc)return i.RED;if(n===fc)return i.RED_INTEGER;if(n===Mu)return i.RG;if(n===dc)return i.RG_INTEGER;if(n===pc)return i.RGBA_INTEGER;if(n===ba||n===Ma||n===Sa||n===wa)if(o===be)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ba)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===wa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ba)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ma)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Sa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===wa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===mc||n===gc||n===xc||n===vc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===mc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===gc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===xc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===vc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===yc||n===_c||n===bc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===yc||n===_c)return o===be?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===bc)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Mc||n===Sc||n===wc||n===Tc||n===Ac||n===Ec||n===Cc||n===Rc||n===Ic||n===Pc||n===Dc||n===zc||n===Lc||n===Uc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Mc)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Sc)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===wc)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Tc)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ac)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ec)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Cc)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Rc)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ic)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Pc)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Dc)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===zc)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Lc)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Uc)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Fc||n===Nc||n===kc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Fc)return o===be?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Nc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===kc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Bc||n===Oc||n===Gc||n===Vc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Bc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Oc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Gc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Vc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===fo?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var My=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Sy=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Hu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new ca(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new kn({vertexShader:My,fragmentShader:Sy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ce(new $e(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Wu=class extends ji{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,f=null,p=null,m=null,x=typeof XRWebGLBinding<"u",g=new Hu,d={},M=e.getContextAttributes(),y=null,v=null,S=[],b=[],E=new Ht,P=null,w=new fn;w.viewport=new _e;let A=new fn;A.viewport=new _e;let I=[w,A],D=new Jl,C=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(rt){let j=S[rt];return j===void 0&&(j=new no,S[rt]=j),j.getTargetRaySpace()},this.getControllerGrip=function(rt){let j=S[rt];return j===void 0&&(j=new no,S[rt]=j),j.getGripSpace()},this.getHand=function(rt){let j=S[rt];return j===void 0&&(j=new no,S[rt]=j),j.getHandSpace()};function k(rt){let j=b.indexOf(rt.inputSource);if(j===-1)return;let gt=S[j];gt!==void 0&&(gt.update(rt.inputSource,rt.frame,c||o),gt.dispatchEvent({type:rt.type,data:rt.inputSource}))}function N(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",N),s.removeEventListener("inputsourceschange",J);for(let rt=0;rt<S.length;rt++){let j=b[rt];j!==null&&(b[rt]=null,S[rt].disconnect(j))}C=null,L=null,g.reset();for(let rt in d)delete d[rt];t.setRenderTarget(y),p=null,f=null,h=null,s=null,v=null,_t.stop(),n.isPresenting=!1,t.setPixelRatio(P),t.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(rt){r=rt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(rt){a=rt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(rt){c=rt},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(rt){if(s=rt,s!==null){if(y=t.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",N),s.addEventListener("inputsourceschange",J),M.xrCompatible!==!0&&await e.makeXRCompatible(),P=t.getPixelRatio(),t.getSize(E),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let gt=null,ct=null,xt=null;M.depth&&(xt=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,gt=M.stencil?po:Kr,ct=M.stencil?fo:zs);let Pt={colorFormat:e.RGBA8,depthFormat:xt,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(Pt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),v=new Fn(f.textureWidth,f.textureHeight,{format:Gn,type:mi,depthTexture:new la(f.textureWidth,f.textureHeight,ct,void 0,void 0,void 0,void 0,void 0,void 0,gt),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let gt={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,gt),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),v=new Fn(p.framebufferWidth,p.framebufferHeight,{format:Gn,type:mi,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),_t.setContext(s),_t.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function J(rt){for(let j=0;j<rt.removed.length;j++){let gt=rt.removed[j],ct=b.indexOf(gt);ct>=0&&(b[ct]=null,S[ct].disconnect(gt))}for(let j=0;j<rt.added.length;j++){let gt=rt.added[j],ct=b.indexOf(gt);if(ct===-1){for(let Pt=0;Pt<S.length;Pt++)if(Pt>=b.length){b.push(gt),ct=Pt;break}else if(b[Pt]===null){b[Pt]=gt,ct=Pt;break}if(ct===-1)break}let xt=S[ct];xt&&xt.connect(gt)}}let G=new H,Q=new H;function Y(rt,j,gt){G.setFromMatrixPosition(j.matrixWorld),Q.setFromMatrixPosition(gt.matrixWorld);let ct=G.distanceTo(Q),xt=j.projectionMatrix.elements,Pt=gt.projectionMatrix.elements,Kt=xt[14]/(xt[10]-1),U=xt[14]/(xt[10]+1),jt=(xt[9]+1)/xt[5],Lt=(xt[9]-1)/xt[5],vt=(xt[8]-1)/xt[0],ht=(Pt[8]+1)/Pt[0],re=Kt*vt,Ut=Kt*ht,Zt=ct/(-vt+ht),Pe=Zt*-vt;if(j.matrixWorld.decompose(rt.position,rt.quaternion,rt.scale),rt.translateX(Pe),rt.translateZ(Zt),rt.matrixWorld.compose(rt.position,rt.quaternion,rt.scale),rt.matrixWorldInverse.copy(rt.matrixWorld).invert(),xt[10]===-1)rt.projectionMatrix.copy(j.projectionMatrix),rt.projectionMatrixInverse.copy(j.projectionMatrixInverse);else{let K=Kt+Zt,T=U+Zt,_=re-Pe,z=Ut+(ct-Pe),W=jt*U/T*K,et=Lt*U/T*K;rt.projectionMatrix.makePerspective(_,z,W,et,K,T),rt.projectionMatrixInverse.copy(rt.projectionMatrix).invert()}}function tt(rt,j){j===null?rt.matrixWorld.copy(rt.matrix):rt.matrixWorld.multiplyMatrices(j.matrixWorld,rt.matrix),rt.matrixWorldInverse.copy(rt.matrixWorld).invert()}this.updateCamera=function(rt){if(s===null)return;let j=rt.near,gt=rt.far;g.texture!==null&&(g.depthNear>0&&(j=g.depthNear),g.depthFar>0&&(gt=g.depthFar)),D.near=A.near=w.near=j,D.far=A.far=w.far=gt,(C!==D.near||L!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),C=D.near,L=D.far),D.layers.mask=rt.layers.mask|6,w.layers.mask=D.layers.mask&3,A.layers.mask=D.layers.mask&5;let ct=rt.parent,xt=D.cameras;tt(D,ct);for(let Pt=0;Pt<xt.length;Pt++)tt(xt[Pt],ct);xt.length===2?Y(D,w,A):D.projectionMatrix.copy(w.projectionMatrix),ut(rt,D,ct)};function ut(rt,j,gt){gt===null?rt.matrix.copy(j.matrixWorld):(rt.matrix.copy(gt.matrixWorld),rt.matrix.invert(),rt.matrix.multiply(j.matrixWorld)),rt.matrix.decompose(rt.position,rt.quaternion,rt.scale),rt.updateMatrixWorld(!0),rt.projectionMatrix.copy(j.projectionMatrix),rt.projectionMatrixInverse.copy(j.projectionMatrixInverse),rt.isPerspectiveCamera&&(rt.fov=Cl*2*Math.atan(1/rt.projectionMatrix.elements[5]),rt.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(rt){l=rt,f!==null&&(f.fixedFoveation=rt),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=rt)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(D)},this.getCameraTexture=function(rt){return d[rt]};let wt=null;function Nt(rt,j){if(u=j.getViewerPose(c||o),m=j,u!==null){let gt=u.views;p!==null&&(t.setRenderTargetFramebuffer(v,p.framebuffer),t.setRenderTarget(v));let ct=!1;gt.length!==D.cameras.length&&(D.cameras.length=0,ct=!0);for(let U=0;U<gt.length;U++){let jt=gt[U],Lt=null;if(p!==null)Lt=p.getViewport(jt);else{let ht=h.getViewSubImage(f,jt);Lt=ht.viewport,U===0&&(t.setRenderTargetTextures(v,ht.colorTexture,ht.depthStencilTexture),t.setRenderTarget(v))}let vt=I[U];vt===void 0&&(vt=new fn,vt.layers.enable(U),vt.viewport=new _e,I[U]=vt),vt.matrix.fromArray(jt.transform.matrix),vt.matrix.decompose(vt.position,vt.quaternion,vt.scale),vt.projectionMatrix.fromArray(jt.projectionMatrix),vt.projectionMatrixInverse.copy(vt.projectionMatrix).invert(),vt.viewport.set(Lt.x,Lt.y,Lt.width,Lt.height),U===0&&(D.matrix.copy(vt.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),ct===!0&&D.cameras.push(vt)}let xt=s.enabledFeatures;if(xt&&xt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){h=n.getBinding();let U=h.getDepthInformation(gt[0]);U&&U.isValid&&U.texture&&g.init(U,s.renderState)}if(xt&&xt.includes("camera-access")&&x){t.state.unbindTexture(),h=n.getBinding();for(let U=0;U<gt.length;U++){let jt=gt[U].camera;if(jt){let Lt=d[jt];Lt||(Lt=new ca,d[jt]=Lt);let vt=h.getCameraImage(jt);Lt.sourceTexture=vt}}}}for(let gt=0;gt<S.length;gt++){let ct=b[gt],xt=S[gt];ct!==null&&xt!==void 0&&xt.update(ct,j,c||o)}wt&&wt(rt,j),j.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:j}),m=null}let _t=new Bp;_t.setAnimationLoop(Nt),this.setAnimationLoop=function(rt){wt=rt},this.dispose=function(){}}},hr=new jn,wy=new ie;function Ty(i,t){function e(g,d){g.matrixAutoUpdate===!0&&g.updateMatrix(),d.value.copy(g.matrix)}function n(g,d){d.color.getRGB(g.fogColor.value,Eu(i)),d.isFog?(g.fogNear.value=d.near,g.fogFar.value=d.far):d.isFogExp2&&(g.fogDensity.value=d.density)}function s(g,d,M,y,v){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(g,d):d.isMeshToonMaterial?(r(g,d),h(g,d)):d.isMeshPhongMaterial?(r(g,d),u(g,d)):d.isMeshStandardMaterial?(r(g,d),f(g,d),d.isMeshPhysicalMaterial&&p(g,d,v)):d.isMeshMatcapMaterial?(r(g,d),m(g,d)):d.isMeshDepthMaterial?r(g,d):d.isMeshDistanceMaterial?(r(g,d),x(g,d)):d.isMeshNormalMaterial?r(g,d):d.isLineBasicMaterial?(o(g,d),d.isLineDashedMaterial&&a(g,d)):d.isPointsMaterial?l(g,d,M,y):d.isSpriteMaterial?c(g,d):d.isShadowMaterial?(g.color.value.copy(d.color),g.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(g,d){g.opacity.value=d.opacity,d.color&&g.diffuse.value.copy(d.color),d.emissive&&g.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(g.map.value=d.map,e(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,e(d.alphaMap,g.alphaMapTransform)),d.bumpMap&&(g.bumpMap.value=d.bumpMap,e(d.bumpMap,g.bumpMapTransform),g.bumpScale.value=d.bumpScale,d.side===rn&&(g.bumpScale.value*=-1)),d.normalMap&&(g.normalMap.value=d.normalMap,e(d.normalMap,g.normalMapTransform),g.normalScale.value.copy(d.normalScale),d.side===rn&&g.normalScale.value.negate()),d.displacementMap&&(g.displacementMap.value=d.displacementMap,e(d.displacementMap,g.displacementMapTransform),g.displacementScale.value=d.displacementScale,g.displacementBias.value=d.displacementBias),d.emissiveMap&&(g.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,g.emissiveMapTransform)),d.specularMap&&(g.specularMap.value=d.specularMap,e(d.specularMap,g.specularMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest);let M=t.get(d),y=M.envMap,v=M.envMapRotation;y&&(g.envMap.value=y,hr.copy(v),hr.x*=-1,hr.y*=-1,hr.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(hr.y*=-1,hr.z*=-1),g.envMapRotation.value.setFromMatrix4(wy.makeRotationFromEuler(hr)),g.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=d.reflectivity,g.ior.value=d.ior,g.refractionRatio.value=d.refractionRatio),d.lightMap&&(g.lightMap.value=d.lightMap,g.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,g.lightMapTransform)),d.aoMap&&(g.aoMap.value=d.aoMap,g.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,g.aoMapTransform))}function o(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,d.map&&(g.map.value=d.map,e(d.map,g.mapTransform))}function a(g,d){g.dashSize.value=d.dashSize,g.totalSize.value=d.dashSize+d.gapSize,g.scale.value=d.scale}function l(g,d,M,y){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.size.value=d.size*M,g.scale.value=y*.5,d.map&&(g.map.value=d.map,e(d.map,g.uvTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,e(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function c(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.rotation.value=d.rotation,d.map&&(g.map.value=d.map,e(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,e(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function u(g,d){g.specular.value.copy(d.specular),g.shininess.value=Math.max(d.shininess,1e-4)}function h(g,d){d.gradientMap&&(g.gradientMap.value=d.gradientMap)}function f(g,d){g.metalness.value=d.metalness,d.metalnessMap&&(g.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,g.metalnessMapTransform)),g.roughness.value=d.roughness,d.roughnessMap&&(g.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,g.roughnessMapTransform)),d.envMap&&(g.envMapIntensity.value=d.envMapIntensity)}function p(g,d,M){g.ior.value=d.ior,d.sheen>0&&(g.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),g.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(g.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,g.sheenColorMapTransform)),d.sheenRoughnessMap&&(g.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,g.sheenRoughnessMapTransform))),d.clearcoat>0&&(g.clearcoat.value=d.clearcoat,g.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(g.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,g.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(g.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===rn&&g.clearcoatNormalScale.value.negate())),d.dispersion>0&&(g.dispersion.value=d.dispersion),d.iridescence>0&&(g.iridescence.value=d.iridescence,g.iridescenceIOR.value=d.iridescenceIOR,g.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(g.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,g.iridescenceMapTransform)),d.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),d.transmission>0&&(g.transmission.value=d.transmission,g.transmissionSamplerMap.value=M.texture,g.transmissionSamplerSize.value.set(M.width,M.height),d.transmissionMap&&(g.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,g.transmissionMapTransform)),g.thickness.value=d.thickness,d.thicknessMap&&(g.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=d.attenuationDistance,g.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(g.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(g.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=d.specularIntensity,g.specularColor.value.copy(d.specularColor),d.specularColorMap&&(g.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,g.specularColorMapTransform)),d.specularIntensityMap&&(g.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,d){d.matcap&&(g.matcap.value=d.matcap)}function x(g,d){let M=t.get(d).light;g.referencePosition.value.setFromMatrixPosition(M.matrixWorld),g.nearDistance.value=M.shadow.camera.near,g.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Ay(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,y){let v=y.program;n.uniformBlockBinding(M,v)}function c(M,y){let v=s[M.id];v===void 0&&(m(M),v=u(M),s[M.id]=v,M.addEventListener("dispose",g));let S=y.program;n.updateUBOMapping(M,S);let b=t.render.frame;r[M.id]!==b&&(f(M),r[M.id]=b)}function u(M){let y=h();M.__bindingPointIndex=y;let v=i.createBuffer(),S=M.__size,b=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,S,b),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,v),v}function h(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(M){let y=s[M.id],v=M.uniforms,S=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let b=0,E=v.length;b<E;b++){let P=Array.isArray(v[b])?v[b]:[v[b]];for(let w=0,A=P.length;w<A;w++){let I=P[w];if(p(I,b,w,S)===!0){let D=I.__offset,C=Array.isArray(I.value)?I.value:[I.value],L=0;for(let k=0;k<C.length;k++){let N=C[k],J=x(N);typeof N=="number"||typeof N=="boolean"?(I.__data[0]=N,i.bufferSubData(i.UNIFORM_BUFFER,D+L,I.__data)):N.isMatrix3?(I.__data[0]=N.elements[0],I.__data[1]=N.elements[1],I.__data[2]=N.elements[2],I.__data[3]=0,I.__data[4]=N.elements[3],I.__data[5]=N.elements[4],I.__data[6]=N.elements[5],I.__data[7]=0,I.__data[8]=N.elements[6],I.__data[9]=N.elements[7],I.__data[10]=N.elements[8],I.__data[11]=0):(N.toArray(I.__data,L),L+=J.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,D,I.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(M,y,v,S){let b=M.value,E=y+"_"+v;if(S[E]===void 0)return typeof b=="number"||typeof b=="boolean"?S[E]=b:S[E]=b.clone(),!0;{let P=S[E];if(typeof b=="number"||typeof b=="boolean"){if(P!==b)return S[E]=b,!0}else if(P.equals(b)===!1)return P.copy(b),!0}return!1}function m(M){let y=M.uniforms,v=0,S=16;for(let E=0,P=y.length;E<P;E++){let w=Array.isArray(y[E])?y[E]:[y[E]];for(let A=0,I=w.length;A<I;A++){let D=w[A],C=Array.isArray(D.value)?D.value:[D.value];for(let L=0,k=C.length;L<k;L++){let N=C[L],J=x(N),G=v%S,Q=G%J.boundary,Y=G+Q;v+=Q,Y!==0&&S-Y<J.storage&&(v+=S-Y),D.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=v,v+=J.storage}}}let b=v%S;return b>0&&(v+=S-b),M.__size=v,M.__cache={},this}function x(M){let y={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(y.boundary=4,y.storage=4):M.isVector2?(y.boundary=8,y.storage=8):M.isVector3||M.isColor?(y.boundary=16,y.storage=12):M.isVector4?(y.boundary=16,y.storage=16):M.isMatrix3?(y.boundary=48,y.storage=48):M.isMatrix4?(y.boundary=64,y.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),y}function g(M){let y=M.target;y.removeEventListener("dispose",g);let v=o.indexOf(y.__bindingPointIndex);o.splice(v,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function d(){for(let M in s)i.deleteBuffer(s[M]);o=[],s={},r={}}return{bind:l,update:c,dispose:d}}var Zc=class{constructor(t={}){let{canvas:e=hp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let m=new Uint32Array(4),x=new Int32Array(4),g=null,d=null,M=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=es,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let v=this,S=!1;this._outputColorSpace=Oe;let b=0,E=0,P=null,w=-1,A=null,I=new _e,D=new _e,C=null,L=new Tt(0),k=0,N=e.width,J=e.height,G=1,Q=null,Y=null,tt=new _e(0,0,N,J),ut=new _e(0,0,N,J),wt=!1,Nt=new Cs,_t=!1,rt=!1,j=new ie,gt=new H,ct=new _e,xt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Pt=!1;function Kt(){return P===null?G:1}let U=n;function jt(R,q){return e.getContext(R,q)}try{let R={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",F,!1),e.addEventListener("webglcontextrestored",V,!1),e.addEventListener("webglcontextcreationerror",O,!1),U===null){let q="webgl2";if(U=jt(q,R),U===null)throw jt(q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let Lt,vt,ht,re,Ut,Zt,Pe,K,T,_,z,W,et,X,ft,at,St,nt,lt,dt,Dt,Ct,pt,Vt;function B(){Lt=new Wx(U),Lt.init(),Ct=new by(U,Lt),vt=new Nx(U,Lt,t,Ct),ht=new yy(U,Lt),vt.reversedDepthBuffer&&f&&ht.buffers.depth.setReversed(!0),re=new Yx(U),Ut=new oy,Zt=new _y(U,Lt,ht,Ut,vt,Ct,re),Pe=new Bx(v),K=new Hx(v),T=new Q0(U),pt=new Ux(U,T),_=new qx(U,T,re,pt),z=new Jx(U,_,T,re),lt=new Zx(U,vt,Zt),at=new kx(Ut),W=new ry(v,Pe,K,Lt,vt,pt,at),et=new Ty(v,Ut),X=new ly,ft=new py(Lt),nt=new Lx(v,Pe,K,ht,z,p,l),St=new xy(v,z,vt),Vt=new Ay(U,re,vt,ht),dt=new Fx(U,Lt,re),Dt=new Xx(U,Lt,re),re.programs=W.programs,v.capabilities=vt,v.extensions=Lt,v.properties=Ut,v.renderLists=X,v.shadowMap=St,v.state=ht,v.info=re}B();let yt=new Wu(v,U);this.xr=yt,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let R=Lt.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=Lt.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(R){R!==void 0&&(G=R,this.setSize(N,J,!1))},this.getSize=function(R){return R.set(N,J)},this.setSize=function(R,q,it=!0){if(yt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}N=R,J=q,e.width=Math.floor(R*G),e.height=Math.floor(q*G),it===!0&&(e.style.width=R+"px",e.style.height=q+"px"),this.setViewport(0,0,R,q)},this.getDrawingBufferSize=function(R){return R.set(N*G,J*G).floor()},this.setDrawingBufferSize=function(R,q,it){N=R,J=q,G=it,e.width=Math.floor(R*it),e.height=Math.floor(q*it),this.setViewport(0,0,R,q)},this.getCurrentViewport=function(R){return R.copy(I)},this.getViewport=function(R){return R.copy(tt)},this.setViewport=function(R,q,it,st){R.isVector4?tt.set(R.x,R.y,R.z,R.w):tt.set(R,q,it,st),ht.viewport(I.copy(tt).multiplyScalar(G).round())},this.getScissor=function(R){return R.copy(ut)},this.setScissor=function(R,q,it,st){R.isVector4?ut.set(R.x,R.y,R.z,R.w):ut.set(R,q,it,st),ht.scissor(D.copy(ut).multiplyScalar(G).round())},this.getScissorTest=function(){return wt},this.setScissorTest=function(R){ht.setScissorTest(wt=R)},this.setOpaqueSort=function(R){Q=R},this.setTransparentSort=function(R){Y=R},this.getClearColor=function(R){return R.copy(nt.getClearColor())},this.setClearColor=function(){nt.setClearColor(...arguments)},this.getClearAlpha=function(){return nt.getClearAlpha()},this.setClearAlpha=function(){nt.setClearAlpha(...arguments)},this.clear=function(R=!0,q=!0,it=!0){let st=0;if(R){let Z=!1;if(P!==null){let Mt=P.texture.format;Z=Mt===pc||Mt===dc||Mt===fc}if(Z){let Mt=P.texture.type,It=Mt===mi||Mt===zs||Mt===uo||Mt===fo||Mt===cc||Mt===hc,Ot=nt.getClearColor(),Bt=nt.getClearAlpha(),$t=Ot.r,ee=Ot.g,Xt=Ot.b;It?(m[0]=$t,m[1]=ee,m[2]=Xt,m[3]=Bt,U.clearBufferuiv(U.COLOR,0,m)):(x[0]=$t,x[1]=ee,x[2]=Xt,x[3]=Bt,U.clearBufferiv(U.COLOR,0,x))}else st|=U.COLOR_BUFFER_BIT}q&&(st|=U.DEPTH_BUFFER_BIT),it&&(st|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(st)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",F,!1),e.removeEventListener("webglcontextrestored",V,!1),e.removeEventListener("webglcontextcreationerror",O,!1),nt.dispose(),X.dispose(),ft.dispose(),Ut.dispose(),Pe.dispose(),K.dispose(),z.dispose(),pt.dispose(),Vt.dispose(),W.dispose(),yt.dispose(),yt.removeEventListener("sessionstart",ae),yt.removeEventListener("sessionend",yn),Ve.stop()};function F(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function V(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;let R=re.autoReset,q=St.enabled,it=St.autoUpdate,st=St.needsUpdate,Z=St.type;B(),re.autoReset=R,St.enabled=q,St.autoUpdate=it,St.needsUpdate=st,St.type=Z}function O(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function $(R){let q=R.target;q.removeEventListener("dispose",$),ot(q)}function ot(R){bt(R),Ut.remove(R)}function bt(R){let q=Ut.get(R).programs;q!==void 0&&(q.forEach(function(it){W.releaseProgram(it)}),R.isShaderMaterial&&W.releaseShaderCache(R))}this.renderBufferDirect=function(R,q,it,st,Z,Mt){q===null&&(q=xt);let It=Z.isMesh&&Z.matrixWorld.determinant()<0,Ot=a0(R,q,it,st,Z);ht.setMaterial(st,It);let Bt=it.index,$t=1;if(st.wireframe===!0){if(Bt=_.getWireframeAttribute(it),Bt===void 0)return;$t=2}let ee=it.drawRange,Xt=it.attributes.position,he=ee.start*$t,Ae=(ee.start+ee.count)*$t;Mt!==null&&(he=Math.max(he,Mt.start*$t),Ae=Math.min(Ae,(Mt.start+Mt.count)*$t)),Bt!==null?(he=Math.max(he,0),Ae=Math.min(Ae,Bt.count)):Xt!=null&&(he=Math.max(he,0),Ae=Math.min(Ae,Xt.count));let Be=Ae-he;if(Be<0||Be===1/0)return;pt.setup(Z,st,Ot,it,Bt);let Le,Re=dt;if(Bt!==null&&(Le=T.get(Bt),Re=Dt,Re.setIndex(Le)),Z.isMesh)st.wireframe===!0?(ht.setLineWidth(st.wireframeLinewidth*Kt()),Re.setMode(U.LINES)):Re.setMode(U.TRIANGLES);else if(Z.isLine){let Jt=st.linewidth;Jt===void 0&&(Jt=1),ht.setLineWidth(Jt*Kt()),Z.isLineSegments?Re.setMode(U.LINES):Z.isLineLoop?Re.setMode(U.LINE_LOOP):Re.setMode(U.LINE_STRIP)}else Z.isPoints?Re.setMode(U.POINTS):Z.isSprite&&Re.setMode(U.TRIANGLES);if(Z.isBatchedMesh)if(Z._multiDrawInstances!==null)Qr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Re.renderMultiDrawInstances(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount,Z._multiDrawInstances);else if(Lt.get("WEBGL_multi_draw"))Re.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let Jt=Z._multiDrawStarts,Ne=Z._multiDrawCounts,ve=Z._multiDrawCount,Pn=Bt?T.get(Bt).bytesPerElement:1,Cr=Ut.get(st).currentProgram.getUniforms();for(let Dn=0;Dn<ve;Dn++)Cr.setValue(U,"_gl_DrawID",Dn),Re.render(Jt[Dn]/Pn,Ne[Dn])}else if(Z.isInstancedMesh)Re.renderInstances(he,Be,Z.count);else if(it.isInstancedBufferGeometry){let Jt=it._maxInstanceCount!==void 0?it._maxInstanceCount:1/0,Ne=Math.min(it.instanceCount,Jt);Re.renderInstances(he,Be,Ne)}else Re.render(he,Be)};function At(R,q,it){R.transparent===!0&&R.side===xe&&R.forceSinglePass===!1?(R.side=rn,R.needsUpdate=!0,Er(R,q,it),R.side=Ki,R.needsUpdate=!0,Er(R,q,it),R.side=xe):Er(R,q,it)}this.compile=function(R,q,it=null){it===null&&(it=R),d=ft.get(it),d.init(q),y.push(d),it.traverseVisible(function(Z){Z.isLight&&Z.layers.test(q.layers)&&(d.pushLight(Z),Z.castShadow&&d.pushShadow(Z))}),R!==it&&R.traverseVisible(function(Z){Z.isLight&&Z.layers.test(q.layers)&&(d.pushLight(Z),Z.castShadow&&d.pushShadow(Z))}),d.setupLights();let st=new Set;return R.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let Mt=Z.material;if(Mt)if(Array.isArray(Mt))for(let It=0;It<Mt.length;It++){let Ot=Mt[It];At(Ot,it,Z),st.add(Ot)}else At(Mt,it,Z),st.add(Mt)}),d=y.pop(),st},this.compileAsync=function(R,q,it=null){let st=this.compile(R,q,it);return new Promise(Z=>{function Mt(){if(st.forEach(function(It){Ut.get(It).currentProgram.isReady()&&st.delete(It)}),st.size===0){Z(R);return}setTimeout(Mt,10)}Lt.get("KHR_parallel_shader_compile")!==null?Mt():setTimeout(Mt,10)})};let Qt=null;function me(R){Qt&&Qt(R)}function ae(){Ve.stop()}function yn(){Ve.start()}let Ve=new Bp;Ve.setAnimationLoop(me),typeof self<"u"&&Ve.setContext(self),this.setAnimationLoop=function(R){Qt=R,yt.setAnimationLoop(R),R===null?Ve.stop():Ve.start()},yt.addEventListener("sessionstart",ae),yt.addEventListener("sessionend",yn),this.render=function(R,q){if(q!==void 0&&q.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),yt.enabled===!0&&yt.isPresenting===!0&&(yt.cameraAutoUpdate===!0&&yt.updateCamera(q),q=yt.getCamera()),R.isScene===!0&&R.onBeforeRender(v,R,q,P),d=ft.get(R,y.length),d.init(q),y.push(d),j.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),Nt.setFromProjectionMatrix(j,hi,q.reversedDepth),rt=this.localClippingEnabled,_t=at.init(this.clippingPlanes,rt),g=X.get(R,M.length),g.init(),M.push(g),yt.enabled===!0&&yt.isPresenting===!0){let Mt=v.xr.getDepthSensingMesh();Mt!==null&&sn(Mt,q,-1/0,v.sortObjects)}sn(R,q,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(Q,Y),Pt=yt.enabled===!1||yt.isPresenting===!1||yt.hasDepthSensing()===!1,Pt&&nt.addToRenderList(g,R),this.info.render.frame++,_t===!0&&at.beginShadows();let it=d.state.shadowsArray;St.render(it,R,q),_t===!0&&at.endShadows(),this.info.autoReset===!0&&this.info.reset();let st=g.opaque,Z=g.transmissive;if(d.setupLights(),q.isArrayCamera){let Mt=q.cameras;if(Z.length>0)for(let It=0,Ot=Mt.length;It<Ot;It++){let Bt=Mt[It];qs(st,Z,R,Bt)}Pt&&nt.render(R);for(let It=0,Ot=Mt.length;It<Ot;It++){let Bt=Mt[It];Ci(g,R,Bt,Bt.viewport)}}else Z.length>0&&qs(st,Z,R,q),Pt&&nt.render(R),Ci(g,R,q);P!==null&&E===0&&(Zt.updateMultisampleRenderTarget(P),Zt.updateRenderTargetMipmap(P)),R.isScene===!0&&R.onAfterRender(v,R,q),pt.resetDefaultState(),w=-1,A=null,y.pop(),y.length>0?(d=y[y.length-1],_t===!0&&at.setGlobalState(v.clippingPlanes,d.state.camera)):d=null,M.pop(),M.length>0?g=M[M.length-1]:g=null};function sn(R,q,it,st){if(R.visible===!1)return;if(R.layers.test(q.layers)){if(R.isGroup)it=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(q);else if(R.isLight)d.pushLight(R),R.castShadow&&d.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||Nt.intersectsSprite(R)){st&&ct.setFromMatrixPosition(R.matrixWorld).applyMatrix4(j);let It=z.update(R),Ot=R.material;Ot.visible&&g.push(R,It,Ot,it,ct.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||Nt.intersectsObject(R))){let It=z.update(R),Ot=R.material;if(st&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),ct.copy(R.boundingSphere.center)):(It.boundingSphere===null&&It.computeBoundingSphere(),ct.copy(It.boundingSphere.center)),ct.applyMatrix4(R.matrixWorld).applyMatrix4(j)),Array.isArray(Ot)){let Bt=It.groups;for(let $t=0,ee=Bt.length;$t<ee;$t++){let Xt=Bt[$t],he=Ot[Xt.materialIndex];he&&he.visible&&g.push(R,It,he,it,ct.z,Xt)}}else Ot.visible&&g.push(R,It,Ot,it,ct.z,null)}}let Mt=R.children;for(let It=0,Ot=Mt.length;It<Ot;It++)sn(Mt[It],q,it,st)}function Ci(R,q,it,st){let Z=R.opaque,Mt=R.transmissive,It=R.transparent;d.setupLightsView(it),_t===!0&&at.setGlobalState(v.clippingPlanes,it),st&&ht.viewport(I.copy(st)),Z.length>0&&In(Z,q,it),Mt.length>0&&In(Mt,q,it),It.length>0&&In(It,q,it),ht.buffers.depth.setTest(!0),ht.buffers.depth.setMask(!0),ht.buffers.color.setMask(!0),ht.setPolygonOffset(!1)}function qs(R,q,it,st){if((it.isScene===!0?it.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[st.id]===void 0&&(d.state.transmissionRenderTarget[st.id]=new Fn(1,1,{generateMipmaps:!0,type:Lt.has("EXT_color_buffer_half_float")||Lt.has("EXT_color_buffer_float")?ns:mi,minFilter:zi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ge.workingColorSpace}));let Mt=d.state.transmissionRenderTarget[st.id],It=st.viewport||I;Mt.setSize(It.z*v.transmissionResolutionScale,It.w*v.transmissionResolutionScale);let Ot=v.getRenderTarget(),Bt=v.getActiveCubeFace(),$t=v.getActiveMipmapLevel();v.setRenderTarget(Mt),v.getClearColor(L),k=v.getClearAlpha(),k<1&&v.setClearColor(16777215,.5),v.clear(),Pt&&nt.render(it);let ee=v.toneMapping;v.toneMapping=es;let Xt=st.viewport;if(st.viewport!==void 0&&(st.viewport=void 0),d.setupLightsView(st),_t===!0&&at.setGlobalState(v.clippingPlanes,st),In(R,it,st),Zt.updateMultisampleRenderTarget(Mt),Zt.updateRenderTargetMipmap(Mt),Lt.has("WEBGL_multisampled_render_to_texture")===!1){let he=!1;for(let Ae=0,Be=q.length;Ae<Be;Ae++){let Le=q[Ae],Re=Le.object,Jt=Le.geometry,Ne=Le.material,ve=Le.group;if(Ne.side===xe&&Re.layers.test(st.layers)){let Pn=Ne.side;Ne.side=rn,Ne.needsUpdate=!0,Wa(Re,it,st,Jt,Ne,ve),Ne.side=Pn,Ne.needsUpdate=!0,he=!0}}he===!0&&(Zt.updateMultisampleRenderTarget(Mt),Zt.updateRenderTargetMipmap(Mt))}v.setRenderTarget(Ot,Bt,$t),v.setClearColor(L,k),Xt!==void 0&&(st.viewport=Xt),v.toneMapping=ee}function In(R,q,it){let st=q.isScene===!0?q.overrideMaterial:null;for(let Z=0,Mt=R.length;Z<Mt;Z++){let It=R[Z],Ot=It.object,Bt=It.geometry,$t=It.group,ee=It.material;ee.allowOverride===!0&&st!==null&&(ee=st),Ot.layers.test(it.layers)&&Wa(Ot,q,it,Bt,ee,$t)}}function Wa(R,q,it,st,Z,Mt){R.onBeforeRender(v,q,it,st,Z,Mt),R.modelViewMatrix.multiplyMatrices(it.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),Z.onBeforeRender(v,q,it,st,R,Mt),Z.transparent===!0&&Z.side===xe&&Z.forceSinglePass===!1?(Z.side=rn,Z.needsUpdate=!0,v.renderBufferDirect(it,q,st,Z,R,Mt),Z.side=Ki,Z.needsUpdate=!0,v.renderBufferDirect(it,q,st,Z,R,Mt),Z.side=xe):v.renderBufferDirect(it,q,st,Z,R,Mt),R.onAfterRender(v,q,it,st,Z,Mt)}function Er(R,q,it){q.isScene!==!0&&(q=xt);let st=Ut.get(R),Z=d.state.lights,Mt=d.state.shadowsArray,It=Z.state.version,Ot=W.getParameters(R,Z.state,Mt,q,it),Bt=W.getProgramCacheKey(Ot),$t=st.programs;st.environment=R.isMeshStandardMaterial?q.environment:null,st.fog=q.fog,st.envMap=(R.isMeshStandardMaterial?K:Pe).get(R.envMap||st.environment),st.envMapRotation=st.environment!==null&&R.envMap===null?q.environmentRotation:R.envMapRotation,$t===void 0&&(R.addEventListener("dispose",$),$t=new Map,st.programs=$t);let ee=$t.get(Bt);if(ee!==void 0){if(st.currentProgram===ee&&st.lightsStateVersion===It)return If(R,Ot),ee}else Ot.uniforms=W.getUniforms(R),R.onBeforeCompile(Ot,v),ee=W.acquireProgram(Ot,Bt),$t.set(Bt,ee),st.uniforms=Ot.uniforms;let Xt=st.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Xt.clippingPlanes=at.uniform),If(R,Ot),st.needsLights=c0(R),st.lightsStateVersion=It,st.needsLights&&(Xt.ambientLightColor.value=Z.state.ambient,Xt.lightProbe.value=Z.state.probe,Xt.directionalLights.value=Z.state.directional,Xt.directionalLightShadows.value=Z.state.directionalShadow,Xt.spotLights.value=Z.state.spot,Xt.spotLightShadows.value=Z.state.spotShadow,Xt.rectAreaLights.value=Z.state.rectArea,Xt.ltc_1.value=Z.state.rectAreaLTC1,Xt.ltc_2.value=Z.state.rectAreaLTC2,Xt.pointLights.value=Z.state.point,Xt.pointLightShadows.value=Z.state.pointShadow,Xt.hemisphereLights.value=Z.state.hemi,Xt.directionalShadowMap.value=Z.state.directionalShadowMap,Xt.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,Xt.spotShadowMap.value=Z.state.spotShadowMap,Xt.spotLightMatrix.value=Z.state.spotLightMatrix,Xt.spotLightMap.value=Z.state.spotLightMap,Xt.pointShadowMap.value=Z.state.pointShadowMap,Xt.pointShadowMatrix.value=Z.state.pointShadowMatrix),st.currentProgram=ee,st.uniformsList=null,ee}function Rf(R){if(R.uniformsList===null){let q=R.currentProgram.getUniforms();R.uniformsList=xo.seqWithValue(q.seq,R.uniforms)}return R.uniformsList}function If(R,q){let it=Ut.get(R);it.outputColorSpace=q.outputColorSpace,it.batching=q.batching,it.batchingColor=q.batchingColor,it.instancing=q.instancing,it.instancingColor=q.instancingColor,it.instancingMorph=q.instancingMorph,it.skinning=q.skinning,it.morphTargets=q.morphTargets,it.morphNormals=q.morphNormals,it.morphColors=q.morphColors,it.morphTargetsCount=q.morphTargetsCount,it.numClippingPlanes=q.numClippingPlanes,it.numIntersection=q.numClipIntersection,it.vertexAlphas=q.vertexAlphas,it.vertexTangents=q.vertexTangents,it.toneMapping=q.toneMapping}function a0(R,q,it,st,Z){q.isScene!==!0&&(q=xt),Zt.resetTextureUnits();let Mt=q.fog,It=st.isMeshStandardMaterial?q.environment:null,Ot=P===null?v.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:er,Bt=(st.isMeshStandardMaterial?K:Pe).get(st.envMap||It),$t=st.vertexColors===!0&&!!it.attributes.color&&it.attributes.color.itemSize===4,ee=!!it.attributes.tangent&&(!!st.normalMap||st.anisotropy>0),Xt=!!it.morphAttributes.position,he=!!it.morphAttributes.normal,Ae=!!it.morphAttributes.color,Be=es;st.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(Be=v.toneMapping);let Le=it.morphAttributes.position||it.morphAttributes.normal||it.morphAttributes.color,Re=Le!==void 0?Le.length:0,Jt=Ut.get(st),Ne=d.state.lights;if(_t===!0&&(rt===!0||R!==A)){let _n=R===A&&st.id===w;at.setState(st,R,_n)}let ve=!1;st.version===Jt.__version?(Jt.needsLights&&Jt.lightsStateVersion!==Ne.state.version||Jt.outputColorSpace!==Ot||Z.isBatchedMesh&&Jt.batching===!1||!Z.isBatchedMesh&&Jt.batching===!0||Z.isBatchedMesh&&Jt.batchingColor===!0&&Z.colorTexture===null||Z.isBatchedMesh&&Jt.batchingColor===!1&&Z.colorTexture!==null||Z.isInstancedMesh&&Jt.instancing===!1||!Z.isInstancedMesh&&Jt.instancing===!0||Z.isSkinnedMesh&&Jt.skinning===!1||!Z.isSkinnedMesh&&Jt.skinning===!0||Z.isInstancedMesh&&Jt.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&Jt.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&Jt.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&Jt.instancingMorph===!1&&Z.morphTexture!==null||Jt.envMap!==Bt||st.fog===!0&&Jt.fog!==Mt||Jt.numClippingPlanes!==void 0&&(Jt.numClippingPlanes!==at.numPlanes||Jt.numIntersection!==at.numIntersection)||Jt.vertexAlphas!==$t||Jt.vertexTangents!==ee||Jt.morphTargets!==Xt||Jt.morphNormals!==he||Jt.morphColors!==Ae||Jt.toneMapping!==Be||Jt.morphTargetsCount!==Re)&&(ve=!0):(ve=!0,Jt.__version=st.version);let Pn=Jt.currentProgram;ve===!0&&(Pn=Er(st,q,Z));let Cr=!1,Dn=!1,Lo=!1,ke=Pn.getUniforms(),Zn=Jt.uniforms;if(ht.useProgram(Pn.program)&&(Cr=!0,Dn=!0,Lo=!0),st.id!==w&&(w=st.id,Dn=!0),Cr||A!==R){ht.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),ke.setValue(U,"projectionMatrix",R.projectionMatrix),ke.setValue(U,"viewMatrix",R.matrixWorldInverse);let An=ke.map.cameraPosition;An!==void 0&&An.setValue(U,gt.setFromMatrixPosition(R.matrixWorld)),vt.logarithmicDepthBuffer&&ke.setValue(U,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(st.isMeshPhongMaterial||st.isMeshToonMaterial||st.isMeshLambertMaterial||st.isMeshBasicMaterial||st.isMeshStandardMaterial||st.isShaderMaterial)&&ke.setValue(U,"isOrthographic",R.isOrthographicCamera===!0),A!==R&&(A=R,Dn=!0,Lo=!0)}if(Z.isSkinnedMesh){ke.setOptional(U,Z,"bindMatrix"),ke.setOptional(U,Z,"bindMatrixInverse");let _n=Z.skeleton;_n&&(_n.boneTexture===null&&_n.computeBoneTexture(),ke.setValue(U,"boneTexture",_n.boneTexture,Zt))}Z.isBatchedMesh&&(ke.setOptional(U,Z,"batchingTexture"),ke.setValue(U,"batchingTexture",Z._matricesTexture,Zt),ke.setOptional(U,Z,"batchingIdTexture"),ke.setValue(U,"batchingIdTexture",Z._indirectTexture,Zt),ke.setOptional(U,Z,"batchingColorTexture"),Z._colorsTexture!==null&&ke.setValue(U,"batchingColorTexture",Z._colorsTexture,Zt));let Jn=it.morphAttributes;if((Jn.position!==void 0||Jn.normal!==void 0||Jn.color!==void 0)&&lt.update(Z,it,Pn),(Dn||Jt.receiveShadow!==Z.receiveShadow)&&(Jt.receiveShadow=Z.receiveShadow,ke.setValue(U,"receiveShadow",Z.receiveShadow)),st.isMeshGouraudMaterial&&st.envMap!==null&&(Zn.envMap.value=Bt,Zn.flipEnvMap.value=Bt.isCubeTexture&&Bt.isRenderTargetTexture===!1?-1:1),st.isMeshStandardMaterial&&st.envMap===null&&q.environment!==null&&(Zn.envMapIntensity.value=q.environmentIntensity),Dn&&(ke.setValue(U,"toneMappingExposure",v.toneMappingExposure),Jt.needsLights&&l0(Zn,Lo),Mt&&st.fog===!0&&et.refreshFogUniforms(Zn,Mt),et.refreshMaterialUniforms(Zn,st,G,J,d.state.transmissionRenderTarget[R.id]),xo.upload(U,Rf(Jt),Zn,Zt)),st.isShaderMaterial&&st.uniformsNeedUpdate===!0&&(xo.upload(U,Rf(Jt),Zn,Zt),st.uniformsNeedUpdate=!1),st.isSpriteMaterial&&ke.setValue(U,"center",Z.center),ke.setValue(U,"modelViewMatrix",Z.modelViewMatrix),ke.setValue(U,"normalMatrix",Z.normalMatrix),ke.setValue(U,"modelMatrix",Z.matrixWorld),st.isShaderMaterial||st.isRawShaderMaterial){let _n=st.uniformsGroups;for(let An=0,bh=_n.length;An<bh;An++){let Xs=_n[An];Vt.update(Xs,Pn),Vt.bind(Xs,Pn)}}return Pn}function l0(R,q){R.ambientLightColor.needsUpdate=q,R.lightProbe.needsUpdate=q,R.directionalLights.needsUpdate=q,R.directionalLightShadows.needsUpdate=q,R.pointLights.needsUpdate=q,R.pointLightShadows.needsUpdate=q,R.spotLights.needsUpdate=q,R.spotLightShadows.needsUpdate=q,R.rectAreaLights.needsUpdate=q,R.hemisphereLights.needsUpdate=q}function c0(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(R,q,it){let st=Ut.get(R);st.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,st.__autoAllocateDepthBuffer===!1&&(st.__useRenderToTexture=!1),Ut.get(R.texture).__webglTexture=q,Ut.get(R.depthTexture).__webglTexture=st.__autoAllocateDepthBuffer?void 0:it,st.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,q){let it=Ut.get(R);it.__webglFramebuffer=q,it.__useDefaultFramebuffer=q===void 0};let h0=U.createFramebuffer();this.setRenderTarget=function(R,q=0,it=0){P=R,b=q,E=it;let st=!0,Z=null,Mt=!1,It=!1;if(R){let Bt=Ut.get(R);if(Bt.__useDefaultFramebuffer!==void 0)ht.bindFramebuffer(U.FRAMEBUFFER,null),st=!1;else if(Bt.__webglFramebuffer===void 0)Zt.setupRenderTarget(R);else if(Bt.__hasExternalTextures)Zt.rebindTextures(R,Ut.get(R.texture).__webglTexture,Ut.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let Xt=R.depthTexture;if(Bt.__boundDepthTexture!==Xt){if(Xt!==null&&Ut.has(Xt)&&(R.width!==Xt.image.width||R.height!==Xt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Zt.setupDepthRenderbuffer(R)}}let $t=R.texture;($t.isData3DTexture||$t.isDataArrayTexture||$t.isCompressedArrayTexture)&&(It=!0);let ee=Ut.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(ee[q])?Z=ee[q][it]:Z=ee[q],Mt=!0):R.samples>0&&Zt.useMultisampledRTT(R)===!1?Z=Ut.get(R).__webglMultisampledFramebuffer:Array.isArray(ee)?Z=ee[it]:Z=ee,I.copy(R.viewport),D.copy(R.scissor),C=R.scissorTest}else I.copy(tt).multiplyScalar(G).floor(),D.copy(ut).multiplyScalar(G).floor(),C=wt;if(it!==0&&(Z=h0),ht.bindFramebuffer(U.FRAMEBUFFER,Z)&&st&&ht.drawBuffers(R,Z),ht.viewport(I),ht.scissor(D),ht.setScissorTest(C),Mt){let Bt=Ut.get(R.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+q,Bt.__webglTexture,it)}else if(It){let Bt=q;for(let $t=0;$t<R.textures.length;$t++){let ee=Ut.get(R.textures[$t]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+$t,ee.__webglTexture,it,Bt)}}else if(R!==null&&it!==0){let Bt=Ut.get(R.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Bt.__webglTexture,it)}w=-1},this.readRenderTargetPixels=function(R,q,it,st,Z,Mt,It,Ot=0){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Bt=Ut.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&It!==void 0&&(Bt=Bt[It]),Bt){ht.bindFramebuffer(U.FRAMEBUFFER,Bt);try{let $t=R.textures[Ot],ee=$t.format,Xt=$t.type;if(!vt.textureFormatReadable(ee)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!vt.textureTypeReadable(Xt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=R.width-st&&it>=0&&it<=R.height-Z&&(R.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Ot),U.readPixels(q,it,st,Z,Ct.convert(ee),Ct.convert(Xt),Mt))}finally{let $t=P!==null?Ut.get(P).__webglFramebuffer:null;ht.bindFramebuffer(U.FRAMEBUFFER,$t)}}},this.readRenderTargetPixelsAsync=async function(R,q,it,st,Z,Mt,It,Ot=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Bt=Ut.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&It!==void 0&&(Bt=Bt[It]),Bt)if(q>=0&&q<=R.width-st&&it>=0&&it<=R.height-Z){ht.bindFramebuffer(U.FRAMEBUFFER,Bt);let $t=R.textures[Ot],ee=$t.format,Xt=$t.type;if(!vt.textureFormatReadable(ee))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!vt.textureTypeReadable(Xt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let he=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,he),U.bufferData(U.PIXEL_PACK_BUFFER,Mt.byteLength,U.STREAM_READ),R.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Ot),U.readPixels(q,it,st,Z,Ct.convert(ee),Ct.convert(Xt),0);let Ae=P!==null?Ut.get(P).__webglFramebuffer:null;ht.bindFramebuffer(U.FRAMEBUFFER,Ae);let Be=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await up(U,Be,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,he),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,Mt),U.deleteBuffer(he),U.deleteSync(Be),Mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,q=null,it=0){let st=Math.pow(2,-it),Z=Math.floor(R.image.width*st),Mt=Math.floor(R.image.height*st),It=q!==null?q.x:0,Ot=q!==null?q.y:0;Zt.setTexture2D(R,0),U.copyTexSubImage2D(U.TEXTURE_2D,it,0,0,It,Ot,Z,Mt),ht.unbindTexture()};let u0=U.createFramebuffer(),f0=U.createFramebuffer();this.copyTextureToTexture=function(R,q,it=null,st=null,Z=0,Mt=null){Mt===null&&(Z!==0?(Qr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Mt=Z,Z=0):Mt=0);let It,Ot,Bt,$t,ee,Xt,he,Ae,Be,Le=R.isCompressedTexture?R.mipmaps[Mt]:R.image;if(it!==null)It=it.max.x-it.min.x,Ot=it.max.y-it.min.y,Bt=it.isBox3?it.max.z-it.min.z:1,$t=it.min.x,ee=it.min.y,Xt=it.isBox3?it.min.z:0;else{let Jn=Math.pow(2,-Z);It=Math.floor(Le.width*Jn),Ot=Math.floor(Le.height*Jn),R.isDataArrayTexture?Bt=Le.depth:R.isData3DTexture?Bt=Math.floor(Le.depth*Jn):Bt=1,$t=0,ee=0,Xt=0}st!==null?(he=st.x,Ae=st.y,Be=st.z):(he=0,Ae=0,Be=0);let Re=Ct.convert(q.format),Jt=Ct.convert(q.type),Ne;q.isData3DTexture?(Zt.setTexture3D(q,0),Ne=U.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(Zt.setTexture2DArray(q,0),Ne=U.TEXTURE_2D_ARRAY):(Zt.setTexture2D(q,0),Ne=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,q.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,q.unpackAlignment);let ve=U.getParameter(U.UNPACK_ROW_LENGTH),Pn=U.getParameter(U.UNPACK_IMAGE_HEIGHT),Cr=U.getParameter(U.UNPACK_SKIP_PIXELS),Dn=U.getParameter(U.UNPACK_SKIP_ROWS),Lo=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,Le.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Le.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,$t),U.pixelStorei(U.UNPACK_SKIP_ROWS,ee),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Xt);let ke=R.isDataArrayTexture||R.isData3DTexture,Zn=q.isDataArrayTexture||q.isData3DTexture;if(R.isDepthTexture){let Jn=Ut.get(R),_n=Ut.get(q),An=Ut.get(Jn.__renderTarget),bh=Ut.get(_n.__renderTarget);ht.bindFramebuffer(U.READ_FRAMEBUFFER,An.__webglFramebuffer),ht.bindFramebuffer(U.DRAW_FRAMEBUFFER,bh.__webglFramebuffer);for(let Xs=0;Xs<Bt;Xs++)ke&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ut.get(R).__webglTexture,Z,Xt+Xs),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ut.get(q).__webglTexture,Mt,Be+Xs)),U.blitFramebuffer($t,ee,It,Ot,he,Ae,It,Ot,U.DEPTH_BUFFER_BIT,U.NEAREST);ht.bindFramebuffer(U.READ_FRAMEBUFFER,null),ht.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(Z!==0||R.isRenderTargetTexture||Ut.has(R)){let Jn=Ut.get(R),_n=Ut.get(q);ht.bindFramebuffer(U.READ_FRAMEBUFFER,u0),ht.bindFramebuffer(U.DRAW_FRAMEBUFFER,f0);for(let An=0;An<Bt;An++)ke?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Jn.__webglTexture,Z,Xt+An):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Jn.__webglTexture,Z),Zn?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,_n.__webglTexture,Mt,Be+An):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,_n.__webglTexture,Mt),Z!==0?U.blitFramebuffer($t,ee,It,Ot,he,Ae,It,Ot,U.COLOR_BUFFER_BIT,U.NEAREST):Zn?U.copyTexSubImage3D(Ne,Mt,he,Ae,Be+An,$t,ee,It,Ot):U.copyTexSubImage2D(Ne,Mt,he,Ae,$t,ee,It,Ot);ht.bindFramebuffer(U.READ_FRAMEBUFFER,null),ht.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Zn?R.isDataTexture||R.isData3DTexture?U.texSubImage3D(Ne,Mt,he,Ae,Be,It,Ot,Bt,Re,Jt,Le.data):q.isCompressedArrayTexture?U.compressedTexSubImage3D(Ne,Mt,he,Ae,Be,It,Ot,Bt,Re,Le.data):U.texSubImage3D(Ne,Mt,he,Ae,Be,It,Ot,Bt,Re,Jt,Le):R.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,Mt,he,Ae,It,Ot,Re,Jt,Le.data):R.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,Mt,he,Ae,Le.width,Le.height,Re,Le.data):U.texSubImage2D(U.TEXTURE_2D,Mt,he,Ae,It,Ot,Re,Jt,Le);U.pixelStorei(U.UNPACK_ROW_LENGTH,ve),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Pn),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Cr),U.pixelStorei(U.UNPACK_SKIP_ROWS,Dn),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Lo),Mt===0&&q.generateMipmaps&&U.generateMipmap(Ne),ht.unbindTexture()},this.initRenderTarget=function(R){Ut.get(R).__webglFramebuffer===void 0&&Zt.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?Zt.setTextureCube(R,0):R.isData3DTexture?Zt.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?Zt.setTexture2DArray(R,0):Zt.setTexture2D(R,0),ht.unbindTexture()},this.resetState=function(){b=0,E=0,P=null,ht.reset(),pt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return hi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ge._getDrawingBufferColorSpace(t),e.unpackColorSpace=ge._getUnpackColorSpace()}};var{min:rs,max:os,abs:Sn,hypot:ss,sin:as,cos:Ui,exp:yo}=Math,_o=(i=0,t=0)=>({x:i,z:t,y:.115,vx:0,vy:0,vz:0,side:0,top:0,roll:1,qx:0,qy:0,qz:0,qw:1});function Xu(i,t,e=i.vx*t,n=i.vz*t){let s=n*i.roll/.115,r=i.side*t,o=-e*i.roll/.115,a=ss(s,r,o);if(a<1e-10)return;let l=a*.5,c=as(l)/a,u=s*c,h=r*c,f=o*c,p=Ui(l),{qx:m,qy:x,qz:g,qw:d}=i;i.qx=p*m+u*d+h*g-f*x,i.qy=p*x+h*d+f*m-u*g,i.qz=p*g+f*d+u*x-h*m,i.qw=p*d-u*m-h*x-f*g}function Ls(i,t,e=!1){let n=ss(i.vx,i.vz),s=i.y>.115+1e-5||i.vy>0,r=0;if(s){let l=i.side*.009*t,c=yo(-.009*n*t),u=i.vx,h=i.vz;i.vx=(u*Ui(l)-h*as(l))*c,i.vz=(h*Ui(l)+u*as(l))*c,i.side*=yo(-t*.52);let f=9.81+(i.top||0)*.009*n;if(i.top=(i.top||0)*yo(-t*.4),i.y+=i.vy*t-.5*f*t*t,i.vy-=f*t,i.y<=.115){i.y=.115,r=-i.vy,i.vy=r>1.18?r*os(.42,.6-.014*r):0;let p=1-rs(.15,r*.015);i.vx*=p,i.vz*=p,i.roll+=(1-i.roll)*.58;let m=os(-1.4,rs(1.4,i.side*.018*rs(1,r/4)));n>1&&m&&(i.vx+=-h/n*m,i.vz+=u/n*m,i.side*=.55),i.top*=.35}}else{i.y=.115,i.vy=0;let l=n?os(0,1-t*(1.55+.012*n*n)/n):0;i.vx*=l,i.vz*=l,i.side*=yo(-5*t),i.roll+=(1-i.roll)*rs(1,9*t)}let o=i.x,a=i.z;return i.x+=i.vx*t,i.z+=i.vz*t,e&&(i.roll=1),Xu(i,t,i.x-o,i.z-a),r}function Yu(i){if(Sn(Sn(i.x)-52.5)>.115+.076||i.y>2.65||Sn(i.z)>3.86)return!1;let t=Math.sign(i.x)*52.5,e=Math.sign(i.z||1)*3.66,n=Sn(i.z)<=3.66&&Sn(2.44-i.y)<Sn(Sn(i.z)-3.66),s=i.x-t,r=n?i.y-2.44:os(0,i.y-2.44),o=n?Sn(i.z)>3.66?i.z-e:0:i.z-e,a=ss(s,r,o),l=.115+.073;if(a>=l||a<1e-8)return!1;s/=a,r/=a,o/=a,i.x+=s*(l-a),i.y+=r*(l-a),i.z+=o*(l-a);let c=i.vx*s+i.vy*r+i.vz*o;return c>=0?!1:(i.vx=.92*i.vx-1.68*c*s,i.vy=.92*i.vy-1.68*c*r,i.vz=.92*i.vz-1.68*c*o,i.side*=.5,!0)}function Wp(i,t,e,n){let s=ss(t.vx,t.vz),r=as(t.rot),o=Ui(t.rot),a=(i.x-t.x)*r+(i.z-t.z)*o,l=(i.x-t.x)*o-(i.z-t.z)*r,c=Math.max(0,Math.min(1,(s-5.8)/2.8)),u=ss(a,l),h=ss(i.vx-t.vx,i.vz-t.vz),f=Sn(l)>.32||a<.15||a>1.13+c*.27||h>3.4,p=t.touchFoot||1,m=p;t.touchDelay=(t.touchDelay||0)-e;let x=!1;if((t.touchDelay<=0||f)&&(s>.6||h>.28||f||a>.59)){let M=f||n<.12,y=M?.13:.32+.091*c,v=s<.6?.38:M?.39:.48+.37*c;t.touchDelay<=0&&s>1.6&&(p=Sn(l)>.19?Math.sign(l):t.step==null?-m:as(t.step)<0?1:-1,t.touchFoot=p,t.touch=.999,x=!0);let S=(v-a)/y,b=t.vx+r*S+o*(p*.096-l)/y,E=t.vz+o*S-r*(p*.096-l)/y,P=rs(1,(M?67:88)*e+.23);i.vx+=(b-i.vx)*P,i.vz+=(E-i.vz)*P,x&&c>.5&&i.y<=.115+.005&&(i.vy=.52*c),t.touchDelay=y,!M&&s>1.8?(i.vx+=r*(1.89+1.03*c),i.vz+=o*(1.89+1.03*c),t.skid=y):t.skid=0}if(s<.6&&u<.61&&!f&&(i.vx*=yo(-18*e),i.vz*=yo(-18*e)),t.skid>0){let M=ss(i.vx,i.vz),y=(10.2+1.7*c)*e,v=os(0,1-y/os(M,.01));i.vx*=v,i.vz*=v,t.skid-=e}let g=rs(12.1,os(5.5,s+3.2)),d=rs(1,g/os(.01,ss(i.vx,i.vz)));return i.vx*=d,i.vz*=d,Ls(i,e,!0),x}function Zu(i,t,e){Ls(i,e);let n=54.75-.65*i.y/2.44-.115,s=!1;return i.x*t>n&&(i.x=t*n,i.vx=-t*Sn(i.vx)*.125,i.vz*=.3,i.vy*=.32,s=!0),Sn(i.z)>3.66-.115&&(i.z=Math.sign(i.z)*(3.66-.115),i.vz*=-.19,i.vx*=.66),i.y>2.44-.115&&(i.y=2.44-.115,i.vy=-Sn(i.vy)*.21),i.x*t<52.5+.115&&(i.x=t*(52.5+.115),i.vx=0),s}function $c(i,t,e,n=0,s=0){let r=t.x-i.x,o=t.z-i.z,a=ss(r,o),l=Math.atan2(o,r),c=Math.asin(rs(.7,9.81*a/(2*e*e)))+(t.y-.115)/a,u,h=Math.sign(r)||1;for(let f=0;f<14;f++){let p={..._o(i.x,i.z),side:n,top:s};p.vx=e*Ui(c)*Ui(l),p.vz=e*Ui(c)*as(l),p.vy=e*as(c),u=[];let m=p;for(let M=0;M<400&&(t.x-p.x)*h>0&&(m={...p},p.y<.5&&p.vy<0&&(p.y+=20),Ls(p,1/120),p.y>15&&(p.y-=20),u.push([p.x,p.y,p.z]),!(p.vx*h<1));M++);let x=p.x===m.x?1:(t.x-m.x)/(p.x-m.x),g=m.z+(p.z-m.z)*x,d=m.y+(p.y-m.y)*x;if(Sn(g-t.z)+Sn(d-t.y)<.02)break;l-=(g-t.z)/a*h*.9,c=os(-.05,rs(.95,c-(d-t.y)/a*.8))}return{vx:e*Ui(c)*Ui(l),vz:e*Ui(c)*as(l),vy:e*as(c),path:u}}var{sin:Y2,cos:Z2,PI:J2,abs:Ey,max:Cy,min:Ry,hypot:Iy}=Math,Kc=(...i)=>new H(...i),Aa=(i,t)=>new Wt(i,t);function qp(){let i=new Qi(1,0),t=[],e=[],n=[],s=h=>{let f=t.findIndex(p=>p.distanceToSquared(h)<1e-8);return f<0&&(f=t.length,t.push(h),n.push(new Set)),f},r=(h,f)=>t[h].clone().lerp(t[f],1/3).normalize();for(let h=0;h<i.attributes.position.count;h+=3){let f=[0,1,2].map(m=>s(Kc().fromBufferAttribute(i.attributes.position,h+m))),p=[];for(let m=0;m<3;m++){let x=f[m],g=f[(m+1)%3];n[x].add(g),n[g].add(x),p.push(r(x,g),r(g,x))}e.push(p)}t.forEach((h,f)=>{let p=Kc(0,1,0).cross(h).normalize(),m=h.clone().cross(p),x=g=>Math.atan2(g.dot(m),g.dot(p));e.push([...n[f]].map(g=>r(f,g)).sort((g,d)=>x(g)-x(d)))}),i.dispose();let o=[],a=[],l=[],c=[];for(let h of e){let f=h.reduce((M,y)=>M.add(y),Kc()).normalize(),p=f.dot(Kc(.32,.79,.52).normalize()),m=new Tt(h.length===5?p>.43?"#ff521a":"#07132a":p<-.75?"#0367cc":"#fffdf4"),x=[0,.29,.58,.82,.91,.959,.983,.997,1],g=h.length*8,d=o.length/3;x.forEach((M,y)=>{for(let v=0;v<g;v++){let S=v>>3,b=h[S].clone().lerp(h[(S+1)%h.length],v%8/8).normalize(),E=f.clone().lerp(b,M).normalize(),P=Cy(0,(M-.938)/.062),w=E.clone().addScaledVector(b.clone().sub(f),P*2.7).normalize();l.push(...w.toArray()),o.push(...E.multiplyScalar(.115*(1-.021*P*P)).toArray());let A=h.length===5&&y===2?new Tt(p>.43?"#ffae25":"#17589a"):h.length===6&&y===3&&p<-.75?new Tt("#091937"):m;a.push(...A.clone().multiplyScalar(1-.8*P*P).toArray());let I=d+y*g+v,D=d+y*g+(v+1)%g;y&&c.push(I-g,I,D),y>1&&c.push(I-g,D,D-g)}})}let u=new ue;return u.setAttribute("position",Aa(o,3)),u.setAttribute("normal",Aa(l,3)),u.setAttribute("color",Aa(a,3)),u.setIndex(c),new ce(u,new Bn({roughness:.48,vertexColors:!0,side:xe}))}function Xp(){let i=[],t=[],e=new Tt,n=37421,s=()=>(n=Math.imul(n,1664525)+1013904223>>>0,n/4294967296);for(let o=0;o<48500;o++){let a=(s()-.5)*3.1,l=(s()-.62)*4.2,c=(.009+.022*s())*Ry(1,Math.hypot(a,l)*11),u=.001+s()*.0015,h=Ey(a)<.066||Iy(a,l)<.198;e.set(h?"#f1f5de":s()<.5?"#519e37":"#428837");let f=.63+.6*s();for(let p of[.51,.75,1.58])t.push(e.r*p*f,e.g*p*f,e.b*p*f);i.push(a-u,0,l,a+u,0,l,a+(s()-.5)*c,c,l-c*.3)}let r=new ue;return r.setAttribute("position",Aa(i,3)),r.setAttribute("color",Aa(t,3)),new ce(r,new De({vertexColors:!0,side:xe}))}var Ju=await fetch("./players.04af818b0d.bin");if(!Ju.ok)throw Error("players "+Ju.status);var Yp=new Uint8Array(await Ju.arrayBuffer());var Zp="./skin_light.23ee43cb6d.webp";var Jp="./skin_dark.d21359216d.webp";var $p="./hair_short01.7d6d06b8df.webp";var Kp="./hair_short02.31f5cde29b.webp";var jp="./hair_short04.04bb2cacd8.webp";var Qp="./hair_afro01.628dea96c5.webp";var ni=Uint8Array,bo=Uint16Array,Py=Int32Array,tm=new ni([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),em=new ni([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),Dy=new ni([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),nm=function(i,t){for(var e=new bo(31),n=0;n<31;++n)e[n]=t+=1<<i[n-1];for(var s=new Py(e[30]),n=1;n<30;++n)for(var r=e[n];r<e[n+1];++r)s[r]=r-e[n]<<5|n;return{b:e,r:s}},im=nm(tm,2),sm=im.b,zy=im.r;sm[28]=258,zy[258]=28;var rm=nm(em,0),Ly=rm.b,sS=rm.r,ju=new bo(32768);for(ye=0;ye<32768;++ye)cs=(ye&43690)>>1|(ye&21845)<<1,cs=(cs&52428)>>2|(cs&13107)<<2,cs=(cs&61680)>>4|(cs&3855)<<4,ju[ye]=((cs&65280)>>8|(cs&255)<<8)>>1;var cs,ye,Ea=(function(i,t,e){for(var n=i.length,s=0,r=new bo(t);s<n;++s)i[s]&&++r[i[s]-1];var o=new bo(t);for(s=1;s<t;++s)o[s]=o[s-1]+r[s-1]<<1;var a;if(e){a=new bo(1<<t);var l=15-t;for(s=0;s<n;++s)if(i[s])for(var c=s<<4|i[s],u=t-i[s],h=o[i[s]-1]++<<u,f=h|(1<<u)-1;h<=f;++h)a[ju[h]>>l]=c}else for(a=new bo(n),s=0;s<n;++s)i[s]&&(a[s]=ju[o[i[s]-1]++]>>15-i[s]);return a}),Ca=new ni(288);for(ye=0;ye<144;++ye)Ca[ye]=8;var ye;for(ye=144;ye<256;++ye)Ca[ye]=9;var ye;for(ye=256;ye<280;++ye)Ca[ye]=7;var ye;for(ye=280;ye<288;++ye)Ca[ye]=8;var ye,om=new ni(32);for(ye=0;ye<32;++ye)om[ye]=5;var ye;var Uy=Ea(Ca,9,1);var Fy=Ea(om,5,1),$u=function(i){for(var t=i[0],e=1;e<i.length;++e)i[e]>t&&(t=i[e]);return t},gi=function(i,t,e){var n=t/8|0;return(i[n]|i[n+1]<<8)>>(t&7)&e},Ku=function(i,t){var e=t/8|0;return(i[e]|i[e+1]<<8|i[e+2]<<16)>>(t&7)},Ny=function(i){return(i+7)/8|0},ky=function(i,t,e){return(t==null||t<0)&&(t=0),(e==null||e>i.length)&&(e=i.length),new ni(i.subarray(t,e))};var By=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],xi=function(i,t,e){var n=new Error(t||By[i]);if(n.code=i,Error.captureStackTrace&&Error.captureStackTrace(n,xi),!e)throw n;return n},Oy=function(i,t,e,n){var s=i.length,r=n?n.length:0;if(!s||t.f&&!t.l)return e||new ni(0);var o=!e,a=o||t.i!=2,l=t.i;o&&(e=new ni(s*3));var c=function(Pt){var Kt=e.length;if(Pt>Kt){var U=new ni(Math.max(Kt*2,Pt));U.set(e),e=U}},u=t.f||0,h=t.p||0,f=t.b||0,p=t.l,m=t.d,x=t.m,g=t.n,d=s*8;do{if(!p){u=gi(i,h,1);var M=gi(i,h+1,3);if(h+=3,M)if(M==1)p=Uy,m=Fy,x=9,g=5;else if(M==2){var b=gi(i,h,31)+257,E=gi(i,h+10,15)+4,P=b+gi(i,h+5,31)+1;h+=14;for(var w=new ni(P),A=new ni(19),I=0;I<E;++I)A[Dy[I]]=gi(i,h+I*3,7);h+=E*3;for(var D=$u(A),C=(1<<D)-1,L=Ea(A,D,1),I=0;I<P;){var k=L[gi(i,h,C)];h+=k&15;var y=k>>4;if(y<16)w[I++]=y;else{var N=0,J=0;for(y==16?(J=3+gi(i,h,3),h+=2,N=w[I-1]):y==17?(J=3+gi(i,h,7),h+=3):y==18&&(J=11+gi(i,h,127),h+=7);J--;)w[I++]=N}}var G=w.subarray(0,b),Q=w.subarray(b);x=$u(G),g=$u(Q),p=Ea(G,x,1),m=Ea(Q,g,1)}else xi(1);else{var y=Ny(h)+4,v=i[y-4]|i[y-3]<<8,S=y+v;if(S>s){l&&xi(0);break}a&&c(f+v),e.set(i.subarray(y,S),f),t.b=f+=v,t.p=h=S*8,t.f=u;continue}if(h>d){l&&xi(0);break}}a&&c(f+131072);for(var Y=(1<<x)-1,tt=(1<<g)-1,ut=h;;ut=h){var N=p[Ku(i,h)&Y],wt=N>>4;if(h+=N&15,h>d){l&&xi(0);break}if(N||xi(2),wt<256)e[f++]=wt;else if(wt==256){ut=h,p=null;break}else{var Nt=wt-254;if(wt>264){var I=wt-257,_t=tm[I];Nt=gi(i,h,(1<<_t)-1)+sm[I],h+=_t}var rt=m[Ku(i,h)&tt],j=rt>>4;rt||xi(3),h+=rt&15;var Q=Ly[j];if(j>3){var _t=em[j];Q+=Ku(i,h)&(1<<_t)-1,h+=_t}if(h>d){l&&xi(0);break}a&&c(f+131072);var gt=f+Nt;if(f<Q){var ct=r-Q,xt=Math.min(Q,gt);for(ct+f<0&&xi(3);f<xt;++f)e[f]=n[ct+f]}for(;f<gt;++f)e[f]=e[f-Q]}}t.l=p,t.p=ut,t.b=f,t.f=u,p&&(u=1,t.m=x,t.d=m,t.n=g)}while(!u);return f!=e.length&&o?ky(e,0,f):e.subarray(0,f)};var Gy=new ni(0);var Vy=function(i,t){return((i[0]&15)!=8||i[0]>>4>7||(i[0]<<8|i[1])%31)&&xi(6,"invalid zlib data"),(i[1]>>5&1)==+!t&&xi(6,"invalid zlib data: "+(i[1]&32?"need":"unexpected")+" dictionary"),(i[1]>>3&4)+2};function am(i,t){return Oy(i.subarray(Vy(i,t&&t.dictionary),-4),{i:2},t&&t.out,t&&t.dictionary)}var Hy=typeof TextDecoder<"u"&&new TextDecoder,Wy=0;try{Hy.decode(Gy,{stream:!0}),Wy=1}catch{}var qy={Int8Array,Uint8Array,Int16Array,Uint16Array};function lm(i){let t=am(i),e=new DataView(t.buffer,t.byteOffset).getUint32(0,!0),n=JSON.parse(new TextDecoder().decode(t.subarray(4,4+e))),s=4+e,r=([u,h,f])=>{let p=qy[f],m=p.BYTES_PER_ELEMENT,x=new Uint8Array(h*m);for(let g=0;g<m;g++)for(let d=0;d<h;d++)x[d*m+g]=t[s+u+g*h+d];return new p(x.buffer)},o=(u,h,f=1)=>{let p=r(u),m=p.length/h,x=new Float32Array(p.length),g=32-8*p.BYTES_PER_ELEMENT;for(let d=0;d<h;d++){let M=0;for(let y=0;y<m;y++)M=M+p[d*m+y]<<g>>g,x[y*h+d]=M/f}return x},a={},l={},c=n.skeleton.bones.length;for(let[u,h]of Object.entries(n.meshes)){let f=o(h.p,3,8192);a[u]={p:f,normal:o(h.normal,3,127),uv:o(h.uv,2,4096),i:Uint8Array.from(o(h.i,4)),w:r(h.w),part:o(h.part,1),alt:h.alt.map(p=>({p:o(p.p,3,8192).map((m,x)=>m+f[x]),normal:o(p.normal,3,127)})),lod:h.lod.map(r)}}for(let[u,h]of Object.entries(n.clips))l[u]={...h,q:o(h.q,c*4,16e3),p:o(h.p,3,8192)};return{meshes:a,clips:l,skeleton:n.skeleton}}var Ra=[0,1.83,2.96,3.76,8.6,9.8],Qu=[1.15,1.83,2.37,2.76,4.5,4.9];function Xy(i){let t=1;for(;t<Ra.length-1&&Ra[t]<i;)t++;return Qu[t-1]+(Qu[t]-Qu[t-1])*Math.min(1,(i-Ra[t-1])/(Ra[t]-Ra[t-1]))}var Yy=1.49;function pr(i,t=0){let e=Math.abs(i),n=Math.abs(t),s=2*Math.PI;return n>e?Math.min(15,s*Math.hypot(n,e)/Math.max(.8,Yy*Math.min(1.15,.45+n*.2))):Math.sign(i)*s*Math.hypot(e,n)/Xy(e)}function jc(i){let t=(s,r)=>{let o=Math.max(0,Math.min(1,(i-s)/(r-s)));return o*o*(3-2*o)},e=t(0,.55),n=t(.62,1);return[1.2+.82*e+.06*n,.34-.52*e+.62*n+.16*Math.sin(Math.PI*e)]}var{sin:ln,cos:th,min:eh,max:Fi,abs:ii,sqrt:um,hypot:Fs,PI:hs,sign:Qc,exp:Mo,atan2:tf,floor:cm}=Math,en=(i,t,e)=>Fi(t,eh(e,i)),Yt=(i,t,e)=>{let n=en((e-i)/(t-i),0,1);return n*n*(3-2*n)},an=(i,t,e)=>i+(t-i)*e,Vn=(i,t)=>[i[0]-t[0],i[1]-t[1],i[2]-t[2]],Ge=(i,t,e=1)=>[i[0]+t[0]*e,i[1]+t[1]*e,i[2]+t[2]*e],fm=(i,t)=>i[0]*t[0]+i[1]*t[1]+i[2]*t[2],mr=i=>Fs(i[0],i[1],i[2]),on=(i,t,e)=>[an(i[0],t[0],e),an(i[1],t[1],e),an(i[2],t[2],e)],gr=i=>{let t=mr(i)||1;return[i[0]/t,i[1]/t,i[2]/t]},de=(i,t)=>[i[3]*t[0]+i[0]*t[3]+i[1]*t[2]-i[2]*t[1],i[3]*t[1]-i[0]*t[2]+i[1]*t[3]+i[2]*t[0],i[3]*t[2]+i[0]*t[1]-i[1]*t[0]+i[2]*t[3],i[3]*t[3]-i[0]*t[0]-i[1]*t[1]-i[2]*t[2]],He=(i,t)=>{let[e,n,s,r]=i,o=2*(n*t[2]-s*t[1]),a=2*(s*t[0]-e*t[2]),l=2*(e*t[1]-n*t[0]);return[t[0]+r*o+n*l-s*a,t[1]+r*a+s*o-e*l,t[2]+r*l+e*a-n*o]},pe=(i,t,e,n)=>{let s=ln(n/2);return[i*s,t*s,e*s,th(n/2)]},hm=(i,t)=>{i=gr(i),t=gr(t);let e=[i[1]*t[2]-i[2]*t[1],i[2]*t[0]-i[0]*t[2],i[0]*t[1]-i[1]*t[0],1+fm(i,t)],n=Fs(...e);return n<1e-6?[1,0,0,0]:e.map(s=>s/n)},Us=(i,t,e)=>{let n=i[0]*t[0]+i[1]*t[1]+i[2]*t[2]+i[3]*t[3]<0?-e:e,s=1-e,r=i[0]*s+t[0]*n,o=i[1]*s+t[1]*n,a=i[2]*s+t[2]*n,l=i[3]*s+t[3]*n,c=um(r*r+o*o+a*a+l*l);return[r/c,o/c,a/c,l/c]},Zy=(i,t,e)=>{let n=ln(t*7+e*9),s=(r,o,a,...l)=>[[r,o,a],[-r,o,a],l,[-l[0],l[1],l[2]]];return i==="plane"?[[.74,1.4+.2*ln(t*2.1),.02],[-.74,1.4-.2*ln(t*2.1),.02],[0,-.3,-1],[0,-.3,-1]]:i==="wide"?s(.64,1.3+.04*n,.24,.3,-.7,-.6):i==="sky"?s(.24,2.02,.16,1,0,.1):i==="ear"?[[.6,1.16,.12],[-.13,1.66,.08],[.6,-.4,-.8],[-1,.1,.1]]:i==="shush"?[[.34,1.02,.1],[-.015,1.57,.23],[.8,0,-.8],[-.8,-.7,.2]]:i==="heart"?s(.055,1.4,.36,1,-.15,.1):i==="badge"?[[.1,1.33,.19+.05*Fi(0,n)],[-.52,1.5,.3],[.8,-.6,.1],[-.4,-.8,-.2]]:i==="clap"?s(.05+.11*ii(n),1.3,.36,1,-.5,0):i==="head"?s(.09,1.77,0,1,.35,.3):i==="face"?s(.055,1.62,.17,.8,-.6,.3):i==="hips"?s(.215,1.05,.03,1,0,-.45):i==="hug"?s(.3,1.4,.42,.9,-.2,0):i==="arms"?s(.33,1.95+.06*n,.1,1,0,-.1):i==="pump"?[[.3,1.12,.28],[-.27,1.42+.2*Fi(0,n),.34],[.9,-.3,-.5],[-.6,-.9,0]]:i==="point"?[[.3,1.08,.12],[-.3,1.5,.62],[.9,0,-.6],[-.3,-.9,0]]:i==="fists"?s(.3,1.36+.09*n,.34,.7,-.8,-.2):i==="knees"?s(.17,.62,.32,.8,0,-.4):null},Jy=i=>{let t=i[3]<0?-1:1,e=Fs(i[0],i[1],i[2]),n=2*tf(e,i[3]*t)*t;return e<1e-7?[0,0,0]:[i[0]*n/e,i[1]*n/e,i[2]*n/e]},$y=i=>{let t=mr(i);return t<1e-7?[0,0,0,1]:pe(i[0]/t,i[1]/t,i[2]/t,t)},ef=()=>({q:null,gw:0,gn:null,gp:null,show:0,knee:0,halt:0,send:0,v:[0,0],a:[0,0],kick:null,last:null,dive:null,was:0,ready:0,gaze:[0,0],cheer:0,sad:0,tall:0,bored:0,wall:0,nod:0,grip:0,throw:0,foot:0,duel:0}),nh=class{constructor({clips:t,skeleton:e}){this.clips=t,this.names=e.bones,this.parent=e.parent,this.rest=e.joints,this.n=this.names.length,this.id=Object.fromEntries(this.names.map((n,s)=>[n,s])),this.swap=this.names.map(n=>/[LR]$/.test(n)?this.id[n.slice(0,-1)+(n.endsWith("L")?"R":"L")]:this.id[n]),this.off=this.rest.map((n,s)=>s?Vn(n,this.rest[this.parent[s]]):n),this.palm={L:Vn(e.hand.L,this.rest[this.id.handL]),R:Vn(e.hand.R,this.rest[this.id.handR])},this.soft=[["spine",9],["chest",7.5],["neck",8],["clavL",8],["clavR",8],["armL",5.6],["armR",5.6],["foreL",5],["foreR",5],["handL",4.6],["handR",4.6]].map(([n,s])=>[this.id[n],s*2*hs]),this.axis={L:gr(this.off[this.id.handL]),R:gr(this.off[this.id.handR])},this.sole=this.rest[this.id.footL][1]-e.sole}sample(t,e,n=!1,s=!1){let r=this.clips[t],o=s?en(e/r.dur*r.n,0,r.n-1.001):(e-cm(e))*r.n,a=cm(o),l=s?a+1:(a+1)%r.n,c=o-a,u=[],h=this.n*4;for(let p=0;p<this.n;p++){let m=(n?this.swap[p]:p)*4,x=a*h+m,g=l*h+m,d=Us([r.q[x],r.q[x+1],r.q[x+2],r.q[x+3]],[r.q[g],r.q[g+1],r.q[g+2],r.q[g+3]],c);u.push(n?[d[0],-d[1],-d[2],d[3]]:d)}let f=[0,1,2].map(p=>an(r.p[a*3+p],r.p[l*3+p],c));return n&&(f[0]=-f[0]),{q:u,p:f}}blend(t,e,n){return n<=0?t:n>=1?e:{q:t.q.map((s,r)=>Us(s,e.q[r],n)),p:on(t.p,e.p,n)}}gait(t,e){let n=[["walk",1.83],["jog",2.96],["run",3.76],["sprint",8.6]],s=0;for(;s<2&&t>n[s+1][1];)s++;return this.blend(this.sample(n[s][0],e),this.sample(n[s+1][0],e),en((t-n[s][1])/(n[s+1][1]-n[s][1]),0,1))}loosen(t,e,n){if(!t.q||n<=0||n>.12){!t.q||n>.12?t.q=this.soft.map(([o])=>({q:e[o],w:[0,0,0]})):this.soft.forEach(([o],a)=>e[o]=t.q[a].q);return}let s=Fi(1,Math.ceil(n/.009)),r=n/s;this.soft.forEach(([o,a],l)=>{let c=t.q[l],u=c.goal||e[o];for(let h=1;h<=s;h++){let f=s>1?Us(u,e[o],h/s):e[o],p=Jy(de(f,[-c.q[0],-c.q[1],-c.q[2],c.q[3]]));for(let x=0;x<3;x++)c.w[x]+=(a*a*p[x]-2*.62*a*c.w[x])*r;c.q=de($y([c.w[0]*r,c.w[1]*r,c.w[2]*r]),c.q);let m=Fs(...c.q);c.q=c.q.map(x=>x/m)}c.goal=e[o],e[o]=c.q})}limb(t,e,n,s,r,o,a){let l=e[n],c=mr(this.off[s]),u=mr(this.off[r]),h=Vn(o,l),f=mr(h),p=(c+u)*.998;f>p&&(o=Ge(l,h,p/f),h=Vn(o,l),f=p),f=Fi(f,ii(c-u)+.02);let m=gr(h),x=(c*c-u*u+f*f)/(2*f),g=Ge(a,m,-fm(a,m));g=mr(g)<1e-4?[0,0,1]:gr(g);let d=Ge(Ge(l,m,x),g,um(Fi(0,c*c-x*x)));t[n]=de(hm(Vn(e[s],l),Vn(d,l)),t[n]),t[s]=de(hm(Vn(e[r],e[s]),Vn(o,d)),t[s]),e[s]=d,e[r]=o}pose(t,e,n){let{id:s}=this,{t:r,dt:o,ball:a}=n,l=n.owner===e,c=e.scale||1,u=e.idx===0,h=ln(e.rot),f=th(e.rot);if(t.last&&o>0){let F=(e.x-t.last[0])/o,V=(e.z-t.last[1])/o;Fs(F,V)>16&&(F=V=0,Object.assign(t,ef()));let O=1-Mo(-o*14),$=[...t.v];t.v=[an(t.v[0],F,O),an(t.v[1],V,O)];let ot=1-Mo(-o*7);t.a=t.a.map((bt,At)=>an(bt,en((t.v[At]-$[At])/o,-14,14),ot))}t.last=[e.x,e.z];let p=(t.v[0]*h+t.v[1]*f)/c,m=(t.v[0]*f-t.v[1]*h)/c,x=Fs(p,m),g=t.a[0]*h+t.a[1]*f,d=t.a[0]*f-t.a[1]*h,M=a.x-e.x,y=a.z-e.z,v=[(M*f-y*h)/c,a.y/c,(M*h+y*f)/c],S=Fs(M,y),b=((e.step||0)+hs/2)/(2*hs),E=((e.idx||0)*.37+(e.team||0)*.61)%1,P=(F,V,O)=>t[V]=an(t[V],O,o>0?1-Mo(-o*F):1),w=e.ref?0:e.holding?P(5,"ready",0):P(4,"ready",n.live?u?Yt(34,16,S):.75*Yt(15,6,S):0),A=P(1.5,"bored",!e.ref&&(e.idx||0)%3===2&&(S>26||e.sad>.5)?1:0),I=this.blend(this.blend(this.sample("idle",r/3.1+E,e.idx%2===1),this.sample("rest",r/4+E),A),this.sample("wait",r/4+E,e.idx%3===1),w),D=Yt(.22,1.15,x);if(D>0){let F=this.gait(Fi(ii(p),x*.55),b),V=Yt(.55,.85,ii(m)/(x||1))*(u||e.facing!=null?1:0);V&&(F=this.blend(F,this.sample("slide",b,m<0),V)),I=this.blend(I,F,D)}let C=e.kick||0;if(e.act==="head"&&C>.8&&C>t.was+.2)t.nod=.001;else if(e.act==="throw"&&C>.8&&C>t.was+.2)t.throw=.001;else if(C>.8&&C>t.was+.2&&!t.dive){let F=e.act||"pass",V=v[0]>.1||v[0]>-.03&&E>.82;t.kick={t:0,type:F,left:V,clip:F==="shot"?E>.5?"shot":"volley":"pass"}}t.was=C;let L=0;if(e.windup!=null){let F=this.clips.shot;I=this.blend(I,this.sample("shot",en(F.at+e.windup,0,F.at),!1,!0),Yt(-.4,-.28,e.windup)),t.kick={t:0,type:"shot",left:!1,clip:"shot"}}else if(t.kick){let F=t.kick,V=F.type==="shot"?.62:F.type==="pass"?.42:.36,O=this.clips[F.clip];F.t+=o,L=Yt(-.05,.03,F.t)*Yt(V,V*.45,F.t)*(F.type==="shot"?1:F.type==="pass"?.86:.7),I=this.blend(I,this.sample(F.clip,O.at+.03+F.t,F.left,!0),L),F.t>V&&(t.kick=null)}if(!t.halt&&D>.4&&x>2.4&&g<-7.5&&!u&&!e.lunge&&!e.slide&&!e.fall&&(t.halt=.001),t.halt){t.halt+=o;let F=Yt(0,.12,t.halt)*Yt(.75,.4,t.halt)*.6*(1-L);I=this.blend(I,this.sample("stop",.12+t.halt*.8,E>.5,!0),F),t.halt>.75&&(t.halt=0)}(e.sad||0)>.5&&x<2.2&&(I=this.blend(I,this.sample("mope",b),.75*D));let k=e.show&&this.clips[e.show.name]?e.show:null;if(t.show=0,k){let F=this.clips[k.name].dur,V=k.loop?1e9:F;t.show=Yt(0,.14,k.t)*Yt(V,V-.22,k.t),I=this.blend(I,k.loop?this.sample(k.name,k.t/F,k.mirror):this.sample(k.name,k.t,k.mirror,!0),t.show)}let N=k?t.show:0;I={q:[...I.q],p:I.p};let J=F=>(E*(13+F*7.3)+(e.number||0)*.137*F)%1*2-1,G=1-N;for(let[F,V]of[["L",1],["R",-1]]){let O=s["arm"+F],$=s["fore"+F],ot=s["hand"+F],bt=(.7-.38*D)*G*(1-L*.5);I.q[O]=de(pe(0,0,1,-V*(.1+.05*J(1))*G*(1-.6*w)),I.q[O]),I.q[O]=de(I.q[O],pe(1,0,0,.07*J(2)*D*G)),I.q[$]=de(I.q[$],pe(...this.axis[F],V*bt*.45)),I.q[ot]=de(I.q[ot],pe(...this.axis[F],V*bt*.55)),I.q[$]=de(pe(1,0,0,-(.1*(1-D)+.13*J(3)*D+.07*D)*G),I.q[$])}this.loosen(t,I.q,o);let Q={},Y=[0,0,0,1],tt=tf(v[0],v[2]);ii(tt)>2.3&&(tt=Qc(tt)*Fi(0,4.6-2*ii(tt))*.5);let ut=P(3,"sad",e.sad||0),wt=P(8,"cheer",e.cheer||0),Nt=n.gaze===!1||e.mood?0:(1-N)*(1-wt)*(1-ut)*(1-.6*L),_t=en(tf(1.6-v[1],Fi(.6,S)),-.5,.62)*(S<9?1:.3),rt=1-Mo(-o*7);t.gaze=[an(t.gaze[0],en(tt,-1.25,1.25)*Nt,rt),an(t.gaze[1],(_t*.62-.1)*Nt+ut*.55-wt*.16,rt)];let j=1-(e.energy??1),gt=ln(r*(2.3+2.6*j)+E*9)*(1+1.8*j),ct=Yt(3,8,x)*(1-N),xt=e.send,Pt=xt?xt.t/xt.T:0,Kt=xt?.kind==="throw"?-.55*Yt(0,.5,Pt)+1*Yt(.55,1,Pt):0,U=xt?.kind==="roll"?.62*Yt(.1,.7,Pt):0;Q[s.chest]=de(pe(0,1,0,t.gaze[0]*.16+(e.turn||0)*.1+Kt),pe(1,0,0,U+(.035+.05*J(4))*ct+.012*gt+.1*w*(1-D)+.05*ut)),Q[s.neck]=pe(0,1,0,t.gaze[0]*.3);let jt=de(pe(0,1,0,t.gaze[0]*.82),pe(1,0,0,t.gaze[1]));if(t.nod){t.nod+=o;let F=t.nod,V=-.32*Yt(0,.05,F)*Yt(.12,.06,F)+.55*Yt(.06,.14,F)*Yt(.6,.25,F);Q[s.chest]=de(Q[s.chest],pe(1,0,0,V)),jt=de(jt,pe(1,0,0,V)),F>.6&&(t.nod=0)}let Lt=e.hands;if(t.throw&&(t.throw+=o)>.4&&(t.throw=0),Lt!=null||t.throw){let F=Lt??1,V=-.42*Yt(.05,.55,F)+.72*Yt(.62,1,F);Q[s.chest]=de(Q[s.chest],pe(1,0,0,V*(t.throw?Yt(.4,.1,t.throw):1)))}let vt=[],ht=[],re=[...I.p],Ut=l?1:0,Zt=u?.055*w*(1-D):.02*w+.022*Ut*D,Pe=t.dive?0:Yt(1.5,5,Fs(g,d))*.045*D,K=Zt+Pe-.024*(1-D)*(1-w)*(1-L);re[1]-=K+(U?.26*Yt(.1,.7,Pt):0),((F=0)=>{for(let V=F;V<this.n;V++){let O=this.parent[V];vt[V]=O<0?I.q[V]:de(vt[O],I.q[V]),ht[V]=O<0?re:Ge(ht[O],He(vt[O],this.off[V])),Q[V]&&(vt[V]=de(Q[V],vt[V])),V===s.head&&(vt[V]=Us(vt[V],jt,.72*(1-N)))}})();let _=[0,0];if(e.touch>0||l&&e.touchDelay<.13&&x>1.2){let F=ii(v[0])>.19?Qc(v[0]):ln(e.step)<0?1:-1,V=e.touch>0?e.touchFoot:F;_[V>0?0:1]=e.touch>0?Yt(0,.8,e.touch):Yt(.13,.01,e.touchDelay)}for(let[F,V]of[[0,"L"],[1,"R"]]){let O=s["thigh"+V],$=s["shin"+V],ot=s["foot"+V],bt=s["toe"+V],At=[ht[ot][0],ht[ot][1],ht[ot][2]];if(At[1]+=K,_[F]&&!t.dive&&!L){let Ci=[v[0]*.85,.12,v[2]-.2],qs=Vn(Ci,At),In=mr(qs);At=Ge(At,qs,_[F]*.85*eh(1,.42/(In||1)))}let Qt=-He(vt[ot],[0,0,1])[1],me=Fi(0,Qt)*Yt(.32,.1,At[1])*.75;vt[bt]=me>.02?de(vt[ot],pe(1,0,0,-me)):vt[ot];let ae=He(vt[ot],[0,-this.sole,-.06])[1],yn=Ge(Vn(ht[bt],ht[ot]),He(vt[bt],[0,-.045,.03]))[1],Ve=At[1]+eh(ae,yn);Ve<0&&(At[1]-=Ve);let sn=Ge(Vn(ht[$],ht[O]),[0,0,.12]);this.limb(vt,ht,O,$,ot,At,sn),ht[bt]=Ge(ht[ot],He(vt[ot],this.off[bt]))}let z=(F,V,O,$)=>{if(O<=.001)return;let ot=F>0?"L":"R",bt=s["arm"+ot],At=s["fore"+ot],Qt=s["hand"+ot],me=on(gr(Vn(ht[At],on(ht[bt],ht[Qt],.5))),$,O),ae=de([-vt[At][0],-vt[At][1],-vt[At][2],vt[At][3]],vt[Qt]);this.limb(vt,ht,bt,At,Qt,on(ht[Qt],V,O),me),vt[Qt]=de(vt[At],ae)},W=(1-Yt(.05,.35,wt))*(1-L),et=P(9,"wall",e.wall?1:0),X=!u&&e.jump>.02?Yt(0,.18,e.jump):0;if(et>.01)for(let F of[1,-1])z(F,[F*.055,.88,.25],et,[F,.1,.05]);if(X&&!e.wall)for(let F of[1,-1])z(F,[F*.52,1.36,.1],X*.85,[F,-.2,-.5]);if(e.stumble>0)for(let F of[1,-1])z(F,[F*.62,1.28,.12-F*.1],Yt(0,.25,e.stumble)*.8,[F*.3,-.3,-1]);if(Lt!=null||t.throw){let[F,V]=jc(Lt??1),O=t.throw?Yt(.4,.08,t.throw):1;for(let $ of[1,-1])z($,[$*.125,F-.02,V-.05],O,[$*.7,-.4,Lt>.3?.5:-.5])}let ft=P(12,"duel",e.duel||0);if(ii(ft)>.05&&!e.lunge){let F=Qc(ft),V=eh(1,ii(ft)*1.3)*D;z(F,[F*.5,1.12,.06],V*.75,[F*.5,.2,-1]),z(-F,[-F*.55,1.22,.05],V*.45,[-F,-.2,-.6])}if(e.holding&&!t.dive){let F=P(14,"grip",1),V=ht[s.chest][0],O=ht[s.chest][2],$=ht[s.chest][1]-.04;if(xt?.kind==="throw"){let ot=Yt(.05,.5,Pt),bt=Yt(.55,1,Pt),At=on(on([-.16+V,1.28,.34+O],[-.5,1.62,-.3],ot),[-.2,1.86,.46],bt);z(-1,At,F,[-.8,-.2+.5*ot,-.6]),z(1,on([.12+V,1.2,.34+O],on([.3,1.5,.56],[.36,1.1,.05],bt),ot),F,[.8,-.5,0])}else if(xt?.kind==="roll"){let ot=Yt(.05,.5,Pt),bt=Yt(.52,1,Pt),At=ht[s.hips][1];z(-1,on(on([-.14+V,1.2,.34+O],[-.34,At-.02,-.42],ot),[-.2,.24,.62],bt),F,[-.5,0,-1]),z(1,on([.12+V,1.18,.34+O],[.4,At+.1,.1],ot),F,[1,0,-.3])}else if(xt?.kind==="punt"){let ot=Yt(.1,.45,Pt),bt=Yt(.5,.9,Pt);for(let At of[1,-1])z(At,on(on([At*.12+V,1.16,.36+O],[At*.125,1.02,.52],ot),[At*.6,1.22,-.05*At],bt),F*(1-.3*bt),[At,-.5,-.4])}else{let ot=.012*gt;z(1,[.12+V,$+ot,.31+O],F,[.9,-.75,-.1]),z(-1,[-.12+V,$+.05+ot,.31+O],F,[-1,-.6,-.1])}}else t.grip=0;let at=e.mood?Zy(e.mood,r,E):null;if(P(7,"gw",at?1-N:0),at){let F=t.gn&&o>0?1-Mo(-o*11):1;t.gn=t.gn?t.gn.map((V,O)=>on(V,at[O],F)):at}else t.gw<.02&&(t.gn=null);if(t.gn&&t.gw>.01){let F=.95-ht[s.hips][1];for(let[V,O]of[[0,1],[1,-1]])z(O,[t.gn[V][0],t.gn[V][1]-(e.mood==="knees"?0:F),t.gn[V][2]+ht[s.chest][2]*.5],t.gw*.97,t.gn[V+2])}e.card&&z(-1,[-.24,2.02,.2],1,[-1,0,-.1]);let St=ht[s.chest];if(u&&!t.dive&&!e.holding){let F=n.live&&v[2]>-.2&&v[2]<2.4&&ii(v[0])<1.1&&!l&&n.speed>7?Yt(2.4,.9,v[2]):0;t.tall=an(t.tall,F,1-Mo(-o*22));let V=w*W*.85;for(let O of[1,-1])z(O,[O*.34+St[0],1+.03*gt,.36+St[2]],V,[O*.8,-.5,-.5]),z(O,[v[0]+O*.11,en(v[1],.35,2.35),en(v[2],.3,.6)],t.tall,[O,-.4,-.3])}if(wt>.01&&!e.ref&&!e.mood&&!N){let F=e.star?0:1+(e.idx||0)%3,V=ln(r*8+E*9);for(let O of[1,-1])F===0?z(O,[O*.74,1.47+O*.1*ln(r*3),.05],wt*.95,[0,-.3,-1]):F===1?z(O,[O*.3,1.98+.05*V,.12],wt,[O,0,-.2]):(O>0==e.idx%2>0||F===3)&&z(O,[O*.26,1.72+.12*V,.24],wt,[O,-.3,0])}if(ut>.01&&!e.mood){let F=(e.idx||0)%3;for(let V of[1,-1])F===0?z(V,[V*.09,1.76,0],ut*(1-D),[V,.35,.3]):F===1&&z(V,[V*.215,1.05,.03],ut*(1-D),[V,0,-.45])}e.toss!==void 0&&z(-1,[-.2,1.08+e.toss*.22,.34],1,[-.5,-1,-.2]);let nt=pe(0,0,1,en(-d*.045,-.3,.3)*D);nt=de(nt,pe(1,0,0,en(g*.03,-.24,.3)+(u?.05*w:0)));let lt=[0,0,0];if(ii(e.dive||0)>.22&&!t.dive&&u&&(t.dive={t:0,s:Qc(e.dive),h:en(v[1],.25,1.9)}),t.dive){let F=t.dive;F.t+=o;let V=Yt(0,.3,F.t),O=Yt(.95,1.65,F.t),$=V*(1-O),ot=-F.s,bt=ln(hs*en(F.t/.42,0,1))*(.12+.3*F.h),At=ht[0],Qt=an(.27,.2,Yt(.35,.5,F.t));for(let Ve of[1,-1]){let sn=Ve===ot?.05:.16;z(Ve,[At[0]+ot*.1+Ve*sn,At[1]+1.02,At[2]+.2],Yt(.02,.2,F.t)*(1-O),[Ve,0,-.2]);let Ci=s[Ve>0?"thighL":"thighR"],qs=Ci+1,In=Ci+2,Wa=Ve!==ot,Er=on(ht[In],Ge(At,Wa?[Ve*.16,-.58,.32]:[Ve*.06,-.84,-.14]),$);this.limb(vt,ht,Ci,qs,In,Er,[0,0,1]),ht[In+1]=Ge(ht[In],He(vt[In],this.off[In+1]))}let me=-ot*1.46*$;nt=pe(0,0,1,me);let ae=He(nt,At),yn=an(At[1],Qt+bt,$)-.32*ln(hs*O);lt=[ot*.42*$-ae[0],yn-ae[1],0],F.t>1.65&&(t.dive=null)}let dt=(F,V)=>Ge(ht[0],He([-V[0],-V[1],-V[2],V[3]],F)),Dt=(F,V,O,$)=>{let ot=s[F>0?"thighL":"thighR"],bt=ot+2;this.limb(vt,ht,ot,ot+1,bt,on(ht[bt],V,O),$),ht[bt+1]=Ge(ht[bt],He(vt[bt],this.off[bt+1]))};if(ii(ft)>.05&&(nt=de(pe(0,0,1,-.2*ft*D),nt)),e.stumble>0&&!e.fall&&!e.slide){let F=Yt(0,.2,e.stumble)*.34,V=(e.fallDir||0)-e.rot;nt=de(de(pe(1,0,0,th(V)*F),pe(0,0,1,-ln(V)*F)),nt)}if(e.lunge>0){let F=e.lunge,V=Yt(0,.12,F)*(1-Yt(.34,.6,F));(F<.05||!t.foot)&&(t.foot=v[0]>=0?1:-1);let O=t.foot,$=an(ht[0][1],.71,V);nt=de(pe(0,0,1,O*.16*V),pe(1,0,0,-.2*V));let ot=en(v[0],-.3,.3)*.7+O*.05,bt=.1*ln(hs*en(F/.16,0,1)),At=[-nt[0],-nt[1],-nt[2],nt[3]];for(let[me,ae]of[[O,-.32],[-O,.55]]){let yn=s[me>0?"footL":"footR"];vt[yn]=Us(vt[yn],de(At,de(pe(0,1,0,me*.2),pe(1,0,0,ae))),V),vt[yn+1]=Us(vt[yn+1],de(At,pe(1,0,0,me===O?ae:.05)),V)}Dt(O,dt([ot,.11+bt-$,.64],nt),V,[O*.2,.3,1]),Dt(-O,dt([-O*.2,.1-$,-.3],nt),V,[-O*.35,0,1]),z(O,dt([O*.52,.42,-.25],nt),V*.9,[O*.4,0,-1]),z(-O,dt([-O*.5,.5,.28],nt),V*.9,[-O,-.3,0]);let Qt=He(nt,ht[0]);lt=[-Qt[0]*V,$-Qt[1],-Qt[2]*V]}else t.foot=0;if(P(9,"knee",e.knee?1:0),t.knee>.01&&!e.slide){let F=t.knee,V=-.3*en(x/5,0,1)-.06;nt=de(pe(1,0,0,V*F),nt);let O=[-nt[0],-nt[1],-nt[2],nt[3]];for(let ot of[1,-1]){let bt=s[ot>0?"footL":"footR"],At=de(O,de(pe(0,1,0,ot*.12),pe(1,0,0,1.35)));vt[bt]=Us(vt[bt],At,F),vt[bt+1]=Us(vt[bt+1],At,F),Dt(ot,dt([ot*.15,-.39,-.4],nt),F,He(O,[ot*.25,-.5,1]))}let $=He(nt,ht[0]);lt=[-$[0]*F,an(ht[0][1],.5,F)-$[1],-$[2]*F]}if(e.slide>0){let F=e.slide,V=Yt(0,.17,F)*(1-Yt(.74,1.12,F)),O=E>.5?1:-1;nt=de(pe(0,0,1,O*.28*V),pe(1,0,0,-.98*V));let $=He([-nt[0],-nt[1],-nt[2],nt[3]],[-O*.7,.55,.6]);Dt(O,dt([O*.06,-.07,.86],nt),V,[0,0,1]),Dt(-O,dt([-O*.24,-.06,.34],nt),V,$),z(-O,dt([-O*.42,-.1,-.42],nt),V,[-O,0,-.6]),z(O,dt([O*.56,.62,.06],nt),V*.9,[O,-.4,-.3]);let ot=He(nt,ht[0]);lt=[-ot[0]*V,an(ht[0][1],.125,V)-ot[1],-ot[2]*V]}if(e.fall>0){let F=e.fall,V=Yt(0,.42,F),O=Yt(1.35,2.05,F),$=V*(1-O),ot=e.fallDir-e.rot,bt=ln(ot)>=0?1:-1,At=th(ot)>-.5?1:-1,Qt=bt*(.35*V+1.15*Yt(.42,.95,F))*(1-O);nt=de(pe(1,0,0,At*1.46*$),pe(0,1,0,Qt));let me=ht[0],ae=ln(hs*en((F-.1)/1.2,0,1))*.2;for(let sn of[1,-1]){Dt(sn,Ge(me,[sn*.13,-.8+ae+(sn===bt?.16:0),(sn===bt?.3:-.1)+ae*.5]),$,[0,0,1]);let Ci=Yt(.8,1.1,F)*(sn===bt?1:0);z(sn,on(Ge(me,[sn*.3,.72,.36]),Ge(me,[sn*.1,-.12,.4]),Ci),Yt(.02,.2,F)*(1-O),[sn,-.2,-.3])}let yn=He(nt,me),Ve=an(me[1],.19,Yt(.08,.42,F)*(1-O))+.1*ln(hs*en(F/.4,0,1))-.1*ln(hs*O);lt=[-yn[0]*$,Ve-yn[1],-yn[2]*$]}let Ct=pe(0,1,0,e.rot),pt=de(Ct,nt),Vt=Ge([e.x,t.dive||e.fall||e.slide?0:e.jump||0,e.z],He(Ct,lt),c),B=t.m||=new Float32Array(this.n*16);for(let F=0;F<this.n;F++){let[V,O,$,ot]=de(pt,vt[F]),bt=F*16,At=this.rest[F],Qt=Ge(Vt,He(pt,ht[F]),c),me=[1-2*(O*O+$*$),2*(V*O+ot*$),2*(V*$-ot*O),2*(V*O-ot*$),1-2*(V*V+$*$),2*(O*$+ot*V),2*(V*$+ot*O),2*(O*$-ot*V),1-2*(V*V+O*O)];for(let ae=0;ae<3;ae++)B[bt+ae*4]=me[ae*3]*c,B[bt+ae*4+1]=me[ae*3+1]*c,B[bt+ae*4+2]=me[ae*3+2]*c,B[bt+ae*4+3]=0,B[bt+12+ae]=Qt[ae]-c*(me[ae]*At[0]+me[3+ae]*At[1]+me[6+ae]*At[2]);B[bt+15]=1}let yt=F=>Ge(Vt,He(pt,Ge(ht[s["hand"+F]],He(vt[s["hand"+F]],this.palm[F]))),c);return t.hands={L:yt("L"),R:yt("R")},t.handTurn=de(pt,vt[s.handR]),t.feet=[ht[s.footL],ht[s.footR]].map(F=>Ge(Vt,He(pt,F),c)),t.center=Ge(Vt,He(pt,ht[0]),c),B}};var dm={"#efb78d":{mix:0,tint:"#fff4ea",head:0},"#e3b18a":{mix:0,tint:"#fff0e2",head:0},"#d99b6f":{mix:.1,tint:"#fbe2c6",head:2},"#c7875a":{mix:.22,tint:"#fbdcbc",head:0},"#ba7451":{mix:.5,tint:"#ffe2c4",head:3},"#824932":{mix:.86,tint:"#ffdcc4",head:1},"#8e553d":{mix:.8,tint:"#ffdfc8",head:3},"#663d2d":{mix:1,tint:"#e2c3b2",head:1}},Ky=`
varying vec3 vBind; varying vec3 vBindN; varying float vPart;
float band(float v, float c, float w){ float e=max(fwidth(v),1e-4); return 1.-smoothstep(w-e,w+e,abs(v-c)); }
float over(float v, float c){ float e=max(fwidth(v),1e-4); return smoothstep(c-e,c+e,v); }
float hash(vec3 p){ p=fract(p*.3183099+.1); p*=17.; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }
float noise(vec3 x){ vec3 i=floor(x), f=fract(x); f=f*f*(3.-2.*f);
  return mix(mix(mix(hash(i),hash(i+vec3(1,0,0)),f.x),mix(hash(i+vec3(0,1,0)),hash(i+vec3(1,1,0)),f.x),f.y),
    mix(mix(hash(i+vec3(0,0,1)),hash(i+vec3(1,0,1)),f.x),mix(hash(i+vec3(0,1,1)),hash(i+vec3(1,1,1)),f.x),f.y),f.z); }
vec3 crease(vec3 pos, vec3 n, float h){
  vec3 sx=dFdx(pos), sy=dFdy(pos), r1=cross(sy,n), r2=cross(n,sx);
  float det=dot(sx,r1); vec3 g=sign(det)*(dFdx(h)*r1+dFdy(h)*r2);
  return normalize(abs(det)*n-g);
}`;function sf(i,t,e,n,s="",r=""){return i.onBeforeCompile=o=>{Object.assign(o.uniforms,t),o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
attribute float part; varying vec3 vBind; varying vec3 vBindN; varying float vPart;
uniform float uTime, uWind, uBulk;${t.uFace?"uniform vec4 uFace;":""}${t.uGlove?"uniform float uGloves;":""}`).replace("#include <begin_vertex>",`#include <begin_vertex>
vBind=position; vBindN=normal; vPart=part;
${e}`);let l=Object.keys(t).filter(c=>!["uTime","uWind","uBulk","uFace"].includes(c)).map(c=>{let u=t[c].value;return`uniform ${u?.isTexture?"sampler2D":u?.isColor?"vec3":u?.isVector2?"vec2":u?.isVector4?"vec4":"float"} ${c};`}).join(`
`);o.fragmentShader=o.fragmentShader.replace("#include <common>",`#include <common>
`+l+Ky).replace("#include <map_fragment>",n).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
`+s).replace("#include <opaque_fragment>",r+`
#include <opaque_fragment>`)},i}var mm=`
{ float y=position.y, x=abs(position.x), z=position.z, headzone=smoothstep(1.555,1.60,y);
  transformed.x*=1.+uFace.x*headzone*smoothstep(1.70,1.61,y);
  transformed.x*=1.+uFace.w*exp(-pow((y-1.665)/.026,2.))*step(.0,z);
  float nose=exp(-pow(x/.017,2.)-pow((y-1.662)/.024,2.))*smoothstep(.09,.125,z);
  transformed.z+=nose*uFace.y; transformed.x*=1.+nose*uFace.y*22.;
  float chin=exp(-pow(x/.036,2.)-pow((y-1.594)/.018,2.))*smoothstep(.05,.09,z);
  transformed.z+=chin*uFace.z; transformed.y-=chin*uFace.z*.7; }`,jy="transformed+=normal*uBulk;";function Qy(i){return sf(new Bn({roughness:.56,metalness:0}),i,`
if(part<.5){ transformed+=normal*uBulk*smoothstep(1.58,1.45,position.y);
  float g=uGloves*smoothstep(.485,.50,abs(position.x)); transformed+=normal*g*.0065; }${mm}`,`
vec3 skin;
if(vPart>5.5){
  float d=min(distance(vMapUv,vec2(.707,.702)),distance(vMapUv,vec2(.293,.29)));
  skin=mix(vec3(.62,.57,.53),uEye*(.55+.9*smoothstep(.04,.11,d)),1.-smoothstep(.108,.124,d));
  skin*=mix(.03,1.,smoothstep(.036,.046,d)); skin*=mix(1.,.35,smoothstep(.096,.116,d)*(1.-smoothstep(.116,.13,d)));
} else {
  vec3 a=texture2D(map,vMapUv).rgb, b=texture2D(uDark,vMapUv).rgb;
  skin=mix(a,b*1.12,uMix)*uTint;
  vec3 q=vBind; float x=abs(q.x);
  // Hairline runs from the forehead over the ear to the nape.
  float line=mix(1.632,1.690,smoothstep(-.06,.0,q.z)); line=mix(line,1.748,smoothstep(.045,.115,q.z)); line+=.012*smoothstep(.02,.07,x)*step(.05,q.z)-.02*smoothstep(.055,.075,x)*smoothstep(.09,.05,q.z)*step(0.,q.z);
  float scalp=smoothstep(-.006,.012,q.y-line);
  float grain=.86+.14*sin(q.x*2300.)*sin(q.y*2100.+q.z*1900.);
  skin=mix(skin,uHair*.55*grain,scalp*uScalp);
  float jaw=smoothstep(1.655,1.63,q.y+.16*max(0.,.105-q.z))*smoothstep(1.565,1.585,q.y)*smoothstep(.015,.05,q.z);
  float bx=(x-.036)/.021, brow=(1.-smoothstep(.6,1.,abs(bx)))*(1.-smoothstep(.0,.0072,abs(q.y-1.710-.004*(1.-bx*bx)+.003*bx)))*step(.09,q.z);
  skin=mix(skin,uHair*.6,brow*.62);
  float lip=smoothstep(.022,.03,x)+smoothstep(1.618,1.612,q.y)+smoothstep(1.634,1.638,q.y);
  float tache=smoothstep(1.652,1.646,q.y)*smoothstep(1.632,1.637,q.y)*smoothstep(.036,.026,x)*step(.1,q.z);
  skin=mix(skin,mix(skin,uHair*.75,.86)*grain,clamp(max(jaw*clamp(lip,0.,1.),tache),0.,1.)*uBeard);
  skin*=1.-.42*smoothstep(1.60,1.545,q.y)*smoothstep(1.40,1.5,q.y)*step(x,.14);
  if(uGloves>.5){ float g=over(x,.487); skin=mix(skin,mix(uGlove,uGlove2,over(x,.56)),g); }
}
diffuseColor.rgb=skin;`,"",`
{ float nv=clamp(dot(normal,normalize(vViewPosition)),0.,1.); outgoingLight+=diffuseColor.rgb*vec3(.20,.085,.05)*(.35+pow(1.-nv,2.5)); }`)}function t_(i){return sf(new Bn({roughness:.84,metalness:0,side:xe}),i,`
${jy}
{ float hem=part<1.5?smoothstep(1.16,.86,position.y)*step(abs(position.x),.26):part<2.5?smoothstep(.86,.62,position.y):0.;
  float sl=part<1.5?smoothstep(.27,.38,abs(position.x)):0.;
  float w=sin(uTime*17.+position.y*23.+position.x*9.)*.6+sin(uTime*26.-position.y*31.+position.z*17.)*.4;
  transformed+=normal*(w*.009+.003)*uWind*max(hem,sl*.7); }`,`
int part=int(vPart+.5); vec3 q=vBind, kit=uShirt; float x=abs(q.x), rough=.84, fold=0.;
if(part==1){
  float s=((x-.194)*.172+(1.441-q.y)*.197)/.0684, seam=((x-.194)*.197-(1.441-q.y)*.172)/.2615;
  float torso=1.-smoothstep(.12,.3,s)*(1.-smoothstep(.10,.13,abs(seam)));
  // Woven stripes or halves, with a plain panel behind the number.
  if(uPattern>.5){
    float second=uPattern>1.5?over(q.x,0.):over(abs(fract(q.x/.104+.25)-.5),.25);
    if(uPattern<1.5){ second=mix(over(abs(fract(seam/.052+.25)-.5),.25),second,torso);
      if(vBindN.z<-.02) second*=1.-step(x,.145)*step(1.085,q.y)*step(q.y,1.42); }
    kit=mix(uShirt,uShirt2,second);
  }
  vec3 cloth=kit;
  kit=mix(kit,cloth*.88,torso*over(x,.148+.05*smoothstep(1.35,1.0,q.y))*step(q.y,1.36));
  kit=mix(kit,uTrim,over(s,uCuff)*(1.-torso));
  float neck=length(vec2(q.x,q.z)); kit=mix(kit,uTrim,over(q.y+.374*q.z,1.537)*step(length(vec2(x,q.z-.03)),.108));
  kit=mix(kit,uTrim,band(q.z,-.004,.006)*step(1.44,q.y+.35*max(0.,x-.17))*step(.0,vBindN.y)*step(.085,neck)*step(s,uCuff));
  kit*=1.-.16*band(q.y,.925,.0016)*step(x,.3);
  // Name and number are printed on the cloth, so they bend with it.
  if(uInk.a>.5){
    bool back=vBindN.z<-.05; vec4 box=back?vec4(0.,1.215,.265,.25):vec4(0.,1.215,.125,.125);
    vec2 g=vec2((q.x-box.x)/box.z*(back?-1.:1.),(q.y-box.y)/box.w)+.5, cell=(uCell+g)/10., dx=dFdx(cell), dy=dFdy(cell);
    if(x<.16&&(back||uFront>.5)&&abs(vBindN.z)>.05&&all(greaterThan(g,vec2(.02)))&&all(lessThan(g,vec2(.98)))) kit=mix(kit,uInk.rgb,textureGrad(uNumbers,cell,dx,dy).a);
    vec2 n=vec2(-q.x/.30,(q.y-1.372)/.075)+.5, c2=(uName+n)/vec2(4.,8.), ex=dFdx(c2), ey=dFdy(c2);
    if(back&&all(greaterThan(n,vec2(.01)))&&all(lessThan(n,vec2(.99)))) kit=mix(kit,uInk.rgb,textureGrad(uNames,c2,ex,ey).a);
  }
  vec2 f=vec2(q.x-.083,q.y-1.345); 
  if(vBindN.z>.2&&uBadge.a>.5&&abs(f.x)<.026&&abs(f.y)<.02){ float k=uBadge.b>.5?-f.y/.04+.5:f.x/.052+.5; kit=k<.333?uFlag1:k<.667?uFlag2:uFlag3; if(abs(f.x)>.0235||abs(f.y)>.0175) kit=uTrim; }
  if(vBindN.z>.2&&uBadge.a<.5&&abs(f.x)<.034&&abs(f.y+.02)<.042) kit=vec3(.012,.02,.035)+.25*band(length(f+vec2(0.,.02)),.018,.003);
  if(uBand>.5&&q.x>0.) kit=mix(kit,vec3(1.,.55,.0),band(s,.45,.1)*(1.-torso));
  // Diagonal drag from the armpits, softer bunching at the waist.
  float ax=sqrt(q.x*q.x+.003); vec3 d=vec3(q.x*7.,(q.y-ax*.9)*21.,q.z*8.), e=vec3(q.x*9.,(q.y+ax*.7)*17.,q.z*10.);
  fold=torso*(.0120*noise(d)*smoothstep(1.0,1.3,q.y)+.0110*noise(e+7.)*smoothstep(1.32,1.0,q.y)+.004*noise(e*2.3));
  fold+=.010*(1.-torso)*noise(vec3(s*8.,seam*5.+q.z*22.,sign(q.x)*2.+q.z*9.));
  kit*=1.-.30*torso*smoothstep(.13,.19,x)*smoothstep(1.24,1.36,q.y)*smoothstep(1.43,1.37,q.y);
} else if(part==2){
  float side=band(q.z,.0,.014)*step(.14,x)*step(q.y,.98); kit=mix(uShorts,uTrim,side);
  kit=mix(kit,uTrim,over(-q.y+.15*(x-.155),-.643+.0));
  if(uInk.a>.5){ vec2 g=vec2((q.x+.165)/.075,(q.y-.74)/.075)+.5, cell=(uCell+g)/10., dx=dFdx(cell), dy=dFdy(cell);
    if(vBindN.z>.1&&all(greaterThan(g,vec2(.03)))&&all(lessThan(g,vec2(.97)))) kit=mix(kit,uShortInk,textureGrad(uNumbers,cell,dx,dy).a); }
  fold=.013*noise(vec3(q.x*19.+q.y*5.,q.y*9.,q.z*17.))+.004*noise(q*vec3(46.,20.,40.));
  kit*=1.-.45*smoothstep(.935,.99,q.y); kit*=1.-.42*smoothstep(.055,.0,x)*smoothstep(.9,.8,q.y);
} else if(part==3){
  kit=mix(uSocks,uTrim,max(band(q.y,.424,.007),band(q.y,.400,.004))); kit*=.93+.07*sin(atan(q.z-.02,x-.17)*46.); rough=.92;
  kit*=1.-.3*smoothstep(.15,.10,q.y);
} else {
  bool plate=part==5||q.y<.004; vec2 f=vec2(x-.2,q.z);
  kit=uBoot; float lace=smoothstep(.028,.02,abs(f.x+.008+.05*q.z))*step(.03,q.z)*step(q.z,.125);
  kit=mix(kit,uBoot*.55+.02,lace); kit=mix(kit,vec3(.9),lace*band(fract(q.z*68.),.5,.17));
  kit=mix(kit,uTrim,band(q.y+q.z*.55,.075,.007)*step(q.z,.07)*step(-.05,q.z)); kit=mix(kit,uTrim,band(q.y+q.z*.55,.098,.004)*step(q.z,.07)*step(-.05,q.z));
  rough=.38; if(plate){ kit=vec3(.018,.022,.03); rough=.6; }
}
if(!gl_FrontFacing) kit*=.38;
diffuseColor.rgb=kit;`,"roughnessFactor=rough; { float px=length(fwidth(vBind)); normal=crease(-vViewPosition,normal,fold*(1.-smoothstep(.004,.014,px))); }",`
if(part<3){ float nv=clamp(abs(dot(normal,normalize(vViewPosition))),0.,1.); outgoingLight+=kit*.16*pow(1.-nv,2.); }`)}function e_(i){return sf(new Bn({roughness:.62,side:xe,alphaTest:.42}),i,mm,`
vec4 h=texture2D(map,vMapUv); diffuseColor.a=h.a; diffuseColor.rgb=uHair*(.22+1.55*h.r*h.r); if(!gl_FrontFacing) diffuseColor.rgb*=.4;`)}var nf=class extends ra{constructor(t){super(Array.from({length:t},()=>new ro))}update(){this.boneTexture&&(this.boneTexture.needsUpdate=!0)}},pm=(i,t)=>{let e=document.createElement("canvas");e.width=i,e.height=t;let n=new ti(e);return n.colorSpace=Oe,n.anisotropy=8,[e.getContext("2d"),n]};function gm(i){let t=lm(Yp),e=new nh(t),n=new Tt("#fff"),s=D=>{let C=new pa().load(D);return C.colorSpace=Oe,C.anisotropy=4,C},r={light:s(Zp),dark:s(Jp),short01:s($p),short02:s(Kp),short04:s(jp),afro01:s(Qp)},o={};function a(D,C){let L=D+C;if(o[L])return o[L];let k=t.meshes[D],N=o[D]||={uv:new Fe(k.uv,2),part:new Fe(k.part,1),skinIndex:new Fe(k.i,4),skinWeight:new Fe(k.w,4,!0),lod:k.lod.map(Y=>new Fe(Y,1))},J=C?k.alt[C-1]:k,G=new Fe(J.p,3),Q=new Fe(J.normal,3);return o[L]=N.lod.map(Y=>{let tt=new ue;for(let ut of["uv","part","skinIndex","skinWeight"])tt.setAttribute(ut,N[ut]);return tt.setAttribute("position",G),tt.setAttribute("normal",Q),tt.setIndex(Y),tt.boundingSphere=new Mn(new H(0,1,0),3),tt})}let[l,c]=pm(2048,2048);l.fillStyle="#fff",l.textAlign="center",l.textBaseline="middle",l.font="184px Anton, 'Arial Narrow', Arial";let u=()=>{l.clearRect(0,0,2048,2048);for(let D=0;D<100;D++)l.fillText(D,(D%10+.5)*204.8,(Math.floor(D/10)+.523)*204.8,189);c.needsUpdate=!0};u();let[h,f]=pm(2048,1024),p=[],m=(D,C)=>{let L=D%4,k=Math.floor(D/4);h.clearRect(L*512,k*128,512,128),h.fillStyle="#fff",h.font="88px Anton, 'Arial Narrow', Arial",h.textAlign="center",h.textBaseline="middle",h.fillText(C.toUpperCase(),L*512+256,k*128+68,490),f.needsUpdate=!0,p[D]=C};document.fonts?.load("80px Anton").then(()=>{u(),p.forEach((D,C)=>D&&m(C,D))}).catch(()=>{});let x=D=>({value:D}),g=D=>({value:new Tt(D)}),d=x(0),M=[];function y(){let D={uTime:d,uWind:x(0),uBulk:x(0)},C={...D,uDark:x(r.dark),uMix:x(0),uTint:g("#fff"),uHair:g("#222"),uScalp:x(0),uBeard:x(0),uEye:g("#40210f"),uFace:x(new _e),uGloves:x(0),uGlove:g("#e8f4ff"),uGlove2:g("#19c3ff")},L={...D,uShirt:g("#fff"),uShirt2:g("#fff"),uPattern:x(0),uFront:x(1),uTrim:g("#fff"),uShorts:g("#fff"),uSocks:g("#fff"),uBoot:g("#fff"),uInk:x(new _e),uShortInk:g("#fff"),uCell:x(new Ht),uName:x(new Ht),uNumbers:x(c),uNames:x(f),uBadge:x(new _e),uFlag1:g("#fff"),uFlag2:g("#fff"),uFlag3:g("#fff"),uBand:x(0),uCuff:x(.635)},k={...D,uHair:C.uHair,uFace:C.uFace},N=new nf(e.n),J=[Qy(C),t_(L),e_(k)].map((G,Q)=>{Q!==1&&(G.map=Q?r.short02:r.light);let Y=new ia(a("kit",0)[2],G);return Y.bind(N,new ie),Y.frustumCulled=!1,Y.receiveShadow=Q<2,Y.castShadow=!0,Y.visible=!1,i.add(Y),Y});return N.computeBoneTexture(),{u:D,skin:C,kit:L,bones:N,meshes:J,state:ef(),key:""}}function v(D,C){let L=C.kit,k=dm[C.skin]||dm["#d99b6f"],N=(C.team||0)*11+(C.idx||0),J=[C.skin,C.hair,C.look?.cut,L.shirt,L.shirt2,C.number,C.player?.name,C.boot].join();if(D.key===J)return;D.key=J,D.cut=C.look?C.look.cut:["short04","buzz","short02"][(C.ref||1)-1],D.face=k.head,D.keeper=C.idx===0,D.u.uBulk.value=C.mass?(C.mass-.95)*.022:.001;let G=D.skin,Q=D.kit;G.uMix.value=k.mix,G.uTint.value.set(k.tint),G.uHair.value.set(C.hair),G.uScalp.value=D.cut==="buzz"?.8:.96,G.uBeard.value=Math.sqrt(C.look?C.look.beard:.2)*.95;let Y=7;for(let j of C.player?.name||"ref"+C.ref)Y=Y*31+j.charCodeAt(0)>>>0;let tt=j=>(Y>>>j*7)%101/50-1;G.uFace.value.set(tt(0)*.085,tt(1)*.0055+.001,tt(2)*.007,tt(3)*.05),G.uEye.value.set(k.mix<.05&&N%3===0?"#39607c":"#3b1c0c"),G.uGloves.value=D.keeper?1:0;for(let[j,gt]of[["uShirt",L.shirt],["uShirt2",L.shirt2||L.shirt],["uTrim",L.trim],["uShorts",L.shorts],["uSocks",L.socks],["uBoot",C.boot||"#161923"]])Q[j].value.set(gt);Q.uPattern.value=L.shirt2&&L.pattern||0,Q.uFront.value=L.pattern===1&&L.light?0:1;let ut=new Tt(L.light?"#101928":"#ffffff"),wt=C.number||0;Q.uInk.value.set(ut.r,ut.g,ut.b,C.ref?0:1);let Nt=Q.uShorts.value;Q.uShortInk.value.set(Nt.r*.3+Nt.g*.6+Nt.b*.1>.4?"#101928":"#ffffff"),Q.uCell.value.set(wt%10,9-Math.floor(wt/10));let _t=C.badge||[["#fff","#fff","#fff"],0];Q.uBadge.value.set(0,0,_t[1],C.ref?0:1),_t[0].forEach((j,gt)=>Q["uFlag"+(gt+1)].value.set(j)),Q.uBand.value=C.captain?1:0,Q.uCuff.value=D.keeper?1.9:.635,C.ref||(Q.uName.value.set(N%4,7-Math.floor(N/4)),p[N]!==C.player.name&&m(N,C.player.name));let rt=D.meshes[2].material;D.cut!=="buzz"&&(rt.map=r[D.cut])}let S=new Ye(.007,.007,.62,8).translate(0,-.27,0),b=new $e(.34,.3,6,4).translate(.17,-.42,0),E=[0,1].map(()=>{let D=new dn;return D.add(new ce(S,new Bn({color:"#20283a"})),new ce(b,new Bn({color:"#ff5a22",side:xe,roughness:.8}))),D.visible=!1,D.traverse(C=>C.castShadow=!0),i.add(D),D}),P=new ce(new $e(.085,.12).translate(0,.07,0),new De({side:xe}));P.visible=!1,i.add(P);let w=new Cs,A=new ie,I=new Mn(new H,2.2);return{rig:e,maps:r,actors:M,draw(D,C,L,k,N,J,G,Q,Y){d.value=C%1e3,N.updateMatrixWorld(),w.setFromProjectionMatrix(A.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse)),E[0].visible=E[1].visible=P.visible=!1,D.forEach((tt,ut)=>{let wt=M[ut]||=y();I.center.set(tt.x,1,tt.z);let Nt=!tt.hide&&w.intersectsSphere(I);wt.meshes.forEach(gt=>gt.visible=Nt);let _t=e.pose(wt.state,tt,{...Q,t:C,dt:L,ball:k});if(!Nt)return;v(wt,tt),wt.bones.boneMatrices.set(_t),wt.u.uWind.value=Math.min(1,.12+Math.hypot(...wt.state.v)*.12);let rt=1.8*G/(2*N.position.distanceTo(I.center)*Math.tan(N.fov*Math.PI/360)),j=rt>[900,300,210][J]?0:rt>[150,62,40][J]?1:2;if(wt.meshes[0].geometry=a("skin",wt.face)[j],wt.meshes[1].geometry=a(wt.keeper?"keeper":"kit",0)[j],wt.cut==="buzz"?wt.meshes[2].visible=!1:wt.meshes[2].geometry=a("hair_"+wt.cut,wt.face)[j],tt.ref>1){let gt=E[tt.ref-2],ct=wt.state.hands.R;gt.visible=!0,gt.position.set(...ct),gt.rotation.set(.25,tt.rot+Math.PI/2,.12+.1*Math.sin(C*5),"YXZ")}tt.card&&(P.visible=!0,P.material.color.set(tt.card==="red"?"#f0142a":"#ffe000"),P.position.set(...wt.state.hands.R),P.quaternion.copy(N.quaternion)),tt.holding&&(tt.grip=["L","R"].map(gt=>wt.state.hands[gt])),tt.toss!==void 0&&(tt.palm=new H(...wt.state.hands.R)),Y(tt,wt.state)})}}}function ih(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new ue,c=0;for(let u=0;u<i.length;++u){let h=i[u],f=0;if(e!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in h.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(h.attributes[p]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in h.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[p]===void 0&&(o[p]=[]),o[p].push(h.morphAttributes[p])}if(t){let p;if(e)p=h.index.count;else if(h.attributes.position!==void 0)p=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,u),c+=p}}if(e){let u=0,h=[];for(let f=0;f<i.length;++f){let p=i[f].index;for(let m=0;m<p.count;++m)h.push(p.getX(m)+u);u+=i[f].attributes.position.count}l.setIndex(h)}for(let u in r){let h=xm(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,h)}for(let u in o){let h=o[u][0].length;if(h===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let f=0;f<h;++f){let p=[];for(let x=0;x<o[u].length;++x)p.push(o[u][x][f]);let m=xm(p);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(m)}}return l}function xm(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let u=i[c];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*e}let o=new t(r),a=new Fe(o,e,n),l=0;for(let c=0;c<i.length;++c){let u=i[c];if(u.isInterleavedBufferAttribute){let h=l/e;for(let f=0,p=u.count;f<p;f++)for(let m=0;m<e;m++){let x=u.getComponent(f,m);a.setComponent(f+h,m,x)}}else o.set(u.array,l);l+=u.count*e}return s!==void 0&&(a.gpuType=s),a}var SS=Math.PI*2,{cos:rf,sin:sh,abs:Ia}=Math,Ns=[{name:"Arena Europa",square:8,tiers:[{y:1.6,d:0,rise:9.3,run:14},{y:12.6,d:13,rise:9.3,run:14},{y:23.6,d:26,rise:9.3,run:14}],fascia:"///    NATIONS   26       \u2022       ARENA  EUROPA    ///",band:["#0d2b63","#e8f4ff"],seat:(i,t,e)=>(t+e)%7===3?["#c9d4e6","#dce6f4"]:["#1f56a8","#2b6bc8"],screens:{x:71.7,y:31},lamps:34.7},{name:"San Siro",square:13,tiers:[{y:1.6,d:0,rise:7.4,run:14.5},{y:11.8,d:12.5,rise:10,run:13},{y:25.6,d:22.5,rise:13.6,run:15,open:!0}],fascia:"SAN SIRO     \u2022     MILANO     \u2022     SAN SIRO     \u2022     MILANO",band:["#8f1d1f","#fff3e6"],seat:i=>{let t=rf(i),e=sh(i);return Ia(e)>Ia(t)*.82?e<0?["#a8262b","#cf3a3c"]:["#c2601b","#e8812c"]:t>0?["#1c7a43","#2b9c58"]:["#1d4fa3","#2f6fd0"]},screens:{x:73.5,y:38.5},lamps:43.2,roof:46}],Me=Ns[0],vm=i=>Me=Ns[i]||Ns[0],nn=(i,t)=>{let e=Me.square,n=rf(i),s=sh(i),r=(Ia(n)**e+Ia(s)**e)**(-1/e);return[(61.5+t)*r*n,(42.5+t)*r*s]},Pa=(i,t)=>!!i.open&&sh(t)>0&&sh(t)>Ia(rf(t))*.74;var xr=[{name:"Giorno",sky:["#2f74c9","#6fa9e6","#cfe5f7"],fog:[11849964,.0032],hemi:[16775935,8818844,1.65],sun:[16774890,2.05,[-15,26,10]],back:[10931967,2],shadow:.46,turf:[1.06,1.06,1],stand:[1,1,1],pool:0,lamp:0,beam:0},{name:"Tramonto",sky:["#27305f","#a4577a","#ffb067"],fog:[13208184,.0036],hemi:[16768203,8023942,1.25],sun:[16757878,2.5,[-25,15,7]],back:[13212632,1.7],shadow:.42,turf:[1.04,.86,.72],stand:[.86,.64,.58],pool:.18,lamp:.55,beam:.25},{name:"Notte",sky:["#01030a","#040a1c","#101d3a"],fog:[330264,.0042],hemi:[14412031,4151890,1.12],sun:[15923199,2.45,[-13,24,12]],back:[14083839,2.9],shadow:.36,turf:[.7,.88,.96],stand:[.22,.26,.4],pool:1,lamp:1,beam:1}];var ks=Math.PI*2,{sin:AS,cos:ES,abs:CS,hypot:n_,min:i_,max:s_,floor:Ni,random:Hn}=Math,ki=17,oh=28,rh=12,of=(i,t,e)=>{let n=document.createElement("canvas");n.width=i,n.height=t;let s=n.getContext("2d"),r=new ti(n);return e?.(s,i,t),r.colorSpace=Oe,r.anisotropy=4,[r,s]};function r_(i,t){let e=Me.tiers[i],{y:n,d:s}=e,r=e.rise/ki,o=e.run/ki,a=[],l=[],c=[],u=oh*rh,h=new Tt,f=(m,x,g,d,M,y,v,S)=>{let b=a.length/3;for(let[E,P,w]of[[m,g,d],[m,M,y],[x,g,d],[x,M,y]]){let[A,I]=nn(E,w);a.push(A,P,I),h.set(v).multiplyScalar(S),l.push(h.r,h.g,h.b)}c.push(b,b+1,b+2,b+2,b+1,b+3)};for(let m=0;m<ki;m++){let x=n+m*r,g=s+m*o,d=1-.55*(m/ki)**1.6;for(let M=0;M<u;M++){let y=M*ks/u,v=(M+1)*ks/u,S=M%rh===0;if(Pa(e,(y+v)/2))continue;let[b,E]=Me.seat((y+v)/2,Ni(M/rh),i);f(y,v,x,g,x,g+o,S?"#8d97a6":"#39455c",d),S&&f(y,v,x+r,g+o-.05,x+r+.004,g+o+.02,"#e8c33a",d),f(y,v,x,g+o,x+r,g+o,S?"#76808f":b,d*.8),S||f(y,v,x+.12,g+o*.62,x+.5,g+o*.74,E,d)}}let p=new ue;return p.setAttribute("position",new Wt(a,3)),p.setAttribute("color",new Wt(l,3)),p.setIndex(c),new ce(p,new De({color:t,vertexColors:!0,side:xe}))}function o_(i){let t=[],e=(n,s)=>{n=n.index?n.toNonIndexed():n,n.deleteAttribute("uv"),n.setAttribute("kind",new Wt(new Array(n.attributes.position.count).fill(s),1)),t.push(n)};if(i){let n=new Ye(.2,.17,.62,6,1,!0).scale(1,1,.62).translate(0,.86,0);e(n,0),e(new Rs(.2,.1,6,1,!0).scale(1,1,.62).translate(0,1.22,0),0),e(new Ye(.17,.15,.5,5,1,!0).scale(1,1,.7).translate(0,.3,0),3),e(new Qi(.115,1).scale(.88,1.15,1).translate(0,1.4,.01),1),e(new pi(.124,6,3,0,ks,0,1.55).scale(.92,1.12,1).translate(0,1.42,-.018),3);for(let s of[-1,1])e(new Ye(.045,.05,.56,4,1,!0).translate(s*.25,.92,.04),2)}else e(new $e(.42,.72).translate(0,.86,0),0),e(new Pi(.13,6).scale(.88,1.15,1).translate(0,1.36,.02),1),e(new Pi(.135,5,0,Math.PI).translate(0,1.39,.03),3);return ih(t)}var Da={uTime:{value:0},uJoy:{value:new Ht},uNight:{value:0}};function a_(i){let t=new De({color:i,side:xe});return t.onBeforeCompile=e=>{Object.assign(e.uniforms,Da),e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
attribute float kind; attribute vec4 aLook; attribute vec3 aSkin; uniform float uTime; uniform vec2 uJoy; uniform float uNight; varying vec3 vTone; varying float vFlash;`).replace("#include <begin_vertex>",`#include <begin_vertex>
float seed=aLook.x, joy=mix(uJoy.x,uJoy.y,aLook.y)*aLook.w, beat=uTime*(5.5+seed*2.5)+seed*40.;
if(kind>1.5&&kind<2.5){ float up=max(joy,step(.94,seed)*.9); float h=(transformed.y-1.18);
  transformed.y=mix(transformed.y,1.18-h,up); transformed.x*=1.+up*.35*abs(h)*2.*(.7+.3*sin(beat)); }
transformed.x+=sin(uTime*(.6+seed)+seed*30.)*.025*transformed.y;
transformed.y+=abs(sin(beat))*.24*joy-.30*(1.-joy)*step(seed,.8);
vec3 hairs=mix(vec3(.02,.016,.015),vec3(.16,.08,.03),fract(seed*7.3));
vTone=kind<.5?instanceColor:kind<1.5?aSkin:kind<2.5?mix(instanceColor,aSkin,step(.5,fract(seed*13.))):hairs;
vec3 wn=normalize(mat3(instanceMatrix)*normal); vTone*=aLook.z*(.62+.38*abs(wn.y)+.22*wn.x*sign(wn.x))*(.82+.18*smoothstep(.4,1.3,position.y));
// After dark a few phones and cameras flash, more of them after a goal.
float spark=fract(sin(floor(uTime*7.)*.137+seed*913.7)*4375.5); vFlash=uNight*step(.9988-.004*joy,spark)*step(.5,kind)*step(kind,1.5);`).replace("#include <project_vertex>",`#include <project_vertex>
// Nobody stands up right in front of the television camera.
if(distance(cameraPosition,instanceMatrix[3].xyz)<13.) gl_Position=vec4(2.,2.,2.,1.);`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vTone; varying float vFlash;`).replace("#include <color_fragment>","diffuseColor.rgb=mix(vTone*diffuse,vec3(2.6),vFlash);")},t}var af=["#e8b794","#d9a17c","#c68b62","#a86d49","#7c4a30","#5a3423","#efc3a2","#dba684"].map(i=>new Tt(i)),l_=["#1b2438","#303846","#e9edf2","#7b8796","#8b2f34","#27583e","#20314f","#42546f"].map(i=>new Tt(i));function c_(i,t,e){let n=Me.tiers[t],{y:s,d:r}=n,o=n.rise/ki,a=n.run/ki,l=Array.from({length:8},()=>[]);for(let f=0;f<ki-(t?0:1);f++){let p=r+f*a+.3,m=s+f*o,x=1400,[g,d]=nn(0,p),M=0;for(let y=1;y<=x;y++){let v=y*ks/x,[S,b]=nn(v,p);if(M+=n_(S-g,b-d),g=S,d=b,M<.6)continue;M=0;let E=v/ks*oh;if(Pa(n,v)||E%1*rh<1.15||Hn()<.05)continue;let P=Ni(E)>=17&&Ni(E)<=20;l[i_(7,Ni(v/ks*8))].push({x:S,y:m,z:b,away:P,k:1-.5*(f/ki)**1.6})}}let c=o_(t===0),u=[],h=new Ie;for(let f of l){for(let d=f.length-1;d>0;d--){let M=Ni(Hn()*(d+1));[f[d],f[M]]=[f[M],f[d]]}let p=c.clone(),m=new Cn(p,e,f.length),x=new Float32Array(f.length*4),g=new Float32Array(f.length*3);f.forEach((d,M)=>{let y=.93+Hn()*.14;h.position.set(d.x,d.y,d.z),h.rotation.set(0,Math.atan2(-d.x*.75,-d.z),0),h.scale.set(y,y,y),h.updateMatrix(),m.setMatrixAt(M,h.matrix),x.set([Hn(),d.away?1:0,d.k,.55+Hn()*.45],M*4),af[Ni(Hn()*af.length)].toArray(g,M*3),d.pick=Hn()}),p.setAttribute("aLook",new Qn(x,4)),p.setAttribute("aSkin",new Qn(g,3)),m.instanceColor=new Qn(new Float32Array(f.length*3).fill(1),3),m.computeBoundingSphere(),m.userData={list:f,total:f.length},i.add(m),u.push(m)}return u}function ym(i,t){let e=new dn,n=(o,a,l,c,u,h={})=>{let f=new ce(o,new fa({color:a,...h}));return f.position.set(l,c,u),e.add(f),f},s=new Ye(1.5,1.5,9,14,1,!0,0,Math.PI*.62).rotateZ(Math.PI/2);n(s,"#9fd2ff",0,.42,.35,{transparent:!0,opacity:.32,side:xe,depthWrite:!1}).rotation.x=-.15-Math.PI/2;for(let o of[-4.5,-1.5,1.5,4.5])n(new ha(1.5,.035,6,14,Math.PI*.62).rotateY(Math.PI/2),"#dfe8f2",o,.42,.35).rotation.x=-Math.PI/2+.2;n(new tn(9,.1,1.9),"#26334a",0,.05,-.1);for(let o=0;o<11;o++){let a=-4.1+o*.82;n(new tn(.62,.12,.55),"#12192a",a,.5,-.35),n(new tn(.62,.85,.1),"#1a2540",a,.95,-.66).rotation.x=-.14}let r=[];for(let o=0;o<9;o++){let a=-4.1+(o+(o>4?2:0))*.82,l=o<6?"coat":"suit",c=new ir(.19,.34,3,8);n(c,"#ffffff",a,.86,-.34).userData[l]=1,n(new pi(.115,10,8),"#"+af[o*3%8].getHexString(),a,1.32,-.3),n(new pi(.121,10,6,0,ks,0,1.5),"#1b1512",a,1.34,-.32);for(let u of[-.09,.09])n(new tn(.14,.14,.44),"#10182a",a+u,.6,-.08),n(new tn(.11,.46,.12),"#10182a",a+u,.34,.12)}return e.traverse(o=>o.userData.coat&&r.push(o.material)),e.position.set(t,0,-36.1),i.add(e),r}function _m(i,t){let e=new Tt(...t.stand),n=new dn,s=[],r=a_(e);Da.uNight.value=t.lamp===1?1:0,i.add(n);for(let y=0;y<3;y++)n.add(r_(y,e)),s.push(...c_(n,y,r));let o=[ym(i,-13),ym(i,13)],[a,l]=of(1024,448);for(let y of[-1,1]){let v=new ce(new tn(.8,8,17.6),new De({color:"#0b1220"})),S=new ce(new $e(16.8,7.35),new De({map:a}));v.position.set(y*Me.screens.x,Me.screens.y,0),S.position.set(y*(Me.screens.x-.45),Me.screens.y,0),v.rotation.z=y*.2,S.rotation.set(0,-y*Math.PI/2,0),S.rotateX(.2),i.add(v,S)}let c=(y,v=16777215)=>{let S=new De({map:y,color:v,side:xe});return S.onBeforeCompile=b=>{Object.assign(b.uniforms,Da),b.vertexShader=b.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime; varying float vFold;`).replace("#include <begin_vertex>",`#include <begin_vertex>
float ph=instanceMatrix[3].x*1.7+instanceMatrix[3].z, w=position.x*3.1-uTime*6.+ph; float amp=.13*position.x;
transformed.z+=sin(w)*amp; transformed.y+=sin(uTime*1.7+ph)*.35*position.x*.5; vFold=cos(w)*min(1.,position.x);`),b.fragmentShader=b.fragmentShader.replace("#include <common>",`#include <common>
varying float vFold;`).replace("#include <map_fragment>",`#include <map_fragment>
diffuseColor.rgb*=.78+.2*vFold;`)},S},u=[0,1].map(y=>{let[v,S]=of(192,128),b=y?16:64,E=new $e(1.9,1.25,10,3).translate(.95,0,0),P=new Cn(E,c(v,e.clone().lerp(new Tt(1,1,1),.35)),b),w=new Ie,A=new Cn(new Ye(.02,.025,2.6,5).translate(0,-.65,0),new De({color:"#d8dde4"}),b);for(let I=0;I<b;I++){let D=y?17+Hn()*3.8:(21.3+Hn()*23.4)%oh,C=Hn()<.62?0:1,L=2+Ni(Hn()*13),[k,N]=nn(D/oh*ks,Me.tiers[C].d+L*Me.tiers[C].run/ki+.3);w.position.set(k,Me.tiers[C].y+L*Me.tiers[C].rise/ki+3,N),w.rotation.set(0,Math.atan2(-k,-N)+(Hn()-.5)*.9,(Hn()-.5)*.3),w.updateMatrix(),P.setMatrixAt(I,w.matrix),A.setMatrixAt(I,w.matrix)}return P.frustumCulled=A.frustumCulled=!1,n.add(P,A),[v,S]}),h=new Cn(new $e(.42,.3,8,2).translate(.21,0,0),c(of(8,8,y=>{y.fillStyle="#ff4a18",y.fillRect(0,0,8,8)})[0]),4);[[-1,-1],[-1,1],[1,-1],[1,1]].forEach(([y,v],S)=>h.setMatrixAt(S,new ie().makeTranslation(52.5*y,1.42,34*v))),h.frustumCulled=!1,i.add(h);let f=(y,v,S,b,E,P=0,w=0)=>{let A=S.startsWith("0deg"),I=S.replace(/^\d+deg,/,"").split(",").map(C=>C.trim().split(/\s+/)),D=0;I.forEach(([C,L,k],N)=>{let J=N===I.length-1?1:parseFloat(k||L)/100;y.fillStyle=C,A?y.fillRect(P,w+E*(1-J),b,E*(J-D)+1):y.fillRect(P+b*D,w,b*(J-D)+1,E),D=J}),v&&(v.needsUpdate=!0)},p="",m="",x=-1,g=new Tt;function d(y){let v=y.sides.map(b=>b.code+b.shirt+(b.shirt2||"")).join();if(v===p)return;p=v,y.sides.forEach((b,E)=>{f(u[E][1],u[E][0],b.colors,192,128),o[E].forEach(P=>P.color.set(E?"#d8dde6":b.shirt))});let S=y.sides.map(b=>[b.shirt,b.pattern?b.shirt2:b.shirt,b.shirt,"#f3f5f8",b.shirt,b.socks].map(E=>new Tt(E)));for(let b of s)b.userData.list.forEach((E,P)=>{let w=E.pick*1,A=S[E.away?1:0];g.copy(w<.68?A[Ni(w/.68*6)]:l_[Ni((w-.68)/.32*8)]),g.multiplyScalar(.72+w*97%1*.28),b.setColorAt(P,g)}),b.instanceColor.needsUpdate=!0}function M(y){let v=y.mode==="goal"||y.mode==="replay",S=y.mode==="foul"&&y.offence.card,b=[y.score.join(),y.stamp(),y.pen,y.added,v,S].join("|")+p;if(b===m)return;m=b;let E=l,P=y.sides;E.fillStyle=v?"#0c2f7a":"#071226",E.fillRect(0,0,1024,448),E.textAlign="center",E.textBaseline="alphabetic",v?(E.fillStyle="#cdff0c",E.font="190px Anton, Arial Narrow, Arial",E.fillText("GOOOL!",512,230),E.fillStyle="#fff",E.font="84px Anton, Arial Narrow, Arial",E.fillText(y.scorer.player.name.toUpperCase(),512,370,960)):([140,884].forEach((w,A)=>{f(E,null,P[A].colors,170,112,w-85,84),E.fillStyle="#fff",E.font="78px Anton, Arial Narrow, Arial",E.fillText(P[A].code,w,290)}),E.fillStyle="#fff",E.font="200px Anton, Arial Narrow, Arial",E.fillText(y.score.join(" - "),512,270),E.fillStyle=S?S==="red"?"#ff3b46":"#ffe000":"#cdff0c",E.font="62px Anton, Arial Narrow, Arial",E.fillText(S?"CARTELLINO "+(S==="red"?"ROSSO":"GIALLO"):y.pen?"RIGORI  "+y.pen.join(" - "):y.stamp()+"'"+(y.added&&!y.stamp().includes("+")?"   +"+y.added:""),512,390)),a.needsUpdate=!0}return(y,v,S,b)=>{if(b!==x){x=b,n.visible=b>0;for(let I of s)I.count=Ni(I.userData.total*[0,.7,1][b])}d(y),M(y),Da.uTime.value=v%1e3;let E=Da.uJoy.value,P=y.mode==="close"&&y.winner!=null,w=P||y.mode==="goal"||y.mode==="replay",A=1-Math.exp(-S*3);return[0,1].forEach(I=>{let D=y.mode==="play"&&y.last===I?s_(0,(y.dir[I]*y.orb.x-26)/26)*.35:0,C=w?(P?y.winner:y.winnerGoal)===I?1:0:y.mode==="intro"?.45:D;E.setComponent(I,E.getComponent(I)+(C-E.getComponent(I))*A)}),n.visible}}var{sin:gn,cos:us,abs:si,hypot:ah,floor:So,max:bm,min:DS,PI:ri}=Math,To=ri*2,h_=`
float oh(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
float on(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(oh(i),oh(i+vec2(1,0)),f.x),mix(oh(i+vec2(0,1)),oh(i+vec2(1,1)),f.x),f.y); }
float ofbm(vec2 p){ float a=.5,s=0.; for(int i=0;i<5;i++){ s+=a*on(p); p=p*2.03+17.3; a*=.5; } return s; }`,u_=i=>()=>{i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296},wo=[215,190],lh=84;function Mm(i,t){let e={uTime:{value:0},uNight:{value:t.lamp},uSun:{value:new H(...t.sun[2]).normalize()}},n=new Tt(...t.stand),s=t.lamp>.3,r=new dn,o=u_(26+Me.square),a=new Tt(t.fog[0]);i.add(r);let l=(K,T,_)=>{let z=new De(K);return z.onBeforeCompile=W=>{Object.assign(W.uniforms,e),W.vertexShader=W.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime; uniform vec3 uSun; varying vec3 vAt,vFace,vSize; varying float vDice;`+(T[0]||"")).replace("#include <begin_vertex>",`#include <begin_vertex>
`+T[1]),W.fragmentShader=W.fragmentShader.replace("#include <common>",`#include <common>
uniform float uTime,uNight; uniform vec3 uSun; varying vec3 vAt,vFace,vSize; varying float vDice;`+h_).replace("#include <color_fragment>",`#include <color_fragment>
`+_)},z.customProgramCacheKey=()=>_+T.join(),z},c="vAt=(modelMatrix*vec4(transformed,1.)).xyz; vFace=normal; vSize=vec3(1.); vDice=0.;",u="vec4 oAt=instanceMatrix*vec4(transformed,1.); vAt=oAt.xyz; vec3 oScale=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz)); vFace=normalize(mat3(instanceMatrix)*(normal/(oScale*oScale))); vSize=oScale; vDice=fract(sin(dot(instanceMatrix[3].xz,vec2(12.9898,78.233)))*43758.5453);",h=(K,T,_)=>{let z=_?new Cn(K,T,_):new ce(K,T);return _&&(z.frustumCulled=!1),r.add(z),z},f=t.sky.map(K=>new Tt(K)),p=K=>`vec3(${[K.r,K.g,K.b].map(T=>T.toFixed(4))})`,m=new ce(new pi(980,40,28),l({side:rn,fog:!1,depthWrite:!1},["",c.replace("(modelMatrix*vec4(transformed,1.)).xyz","normalize(position)")],`
vec3 d=normalize(vAt); float h=d.y;
vec3 k=mix(${p(f[2])},${p(f[1])},smoothstep(-.02,.26,h)); k=mix(k,${p(f[0])},smoothstep(.2,.85,h));
float s=max(0.,dot(d,normalize(uSun*vec3(1.,${t.lamp>0&&t.lamp<1?".32":"1."},1.))));
if(uNight<.9){ k+=vec3(1.,.72,.42)*(pow(s,900.)*3.+pow(s,24.)*.22+pow(s,5.)*.1); }
else {
  vec2 q=vec2(atan(d.x,d.z)*90.,h*150.), i=floor(q); float r=oh(i);
  k+=vec3(.8,.88,1.)*step(.982,r)*smoothstep(.45,.05,length(fract(q)-.5-(vec2(oh(i+3.),oh(i+7.))-.5)*.5))*(.35+.65*oh(i+11.))*smoothstep(.03,.25,h);
  float m=dot(d,normalize(vec3(-.55,.42,-.72))); k+=vec3(.9,.95,1.)*(smoothstep(.99962,.99975,m)*(.75+.25*on(d.xy*160.))+pow(max(m,0.),260.)*.16);
  k+=vec3(.16,.11,.06)*exp(-max(h,0.)*11.); // The glow of the city.
}
if(h>.015){ vec2 q=d.xz/(h+.12)*1.15+uTime*vec2(.0035,.0012); float n=ofbm(q+ofbm(q*1.7)*.55), a=smoothstep(.5,.8,n)*smoothstep(.015,.2,h), up=ofbm(q+uSun.xz*.12);
  vec3 lit=mix(vec3(1.02),vec3(.66,.72,.8),smoothstep(.4,.75,up)); lit=mix(lit,mix(vec3(1.1,.62,.42),vec3(.42,.26,.38),smoothstep(.4,.72,up)),step(.01,uNight)); lit=mix(lit,vec3(.045,.055,.09),step(.9,uNight));
  k=mix(k,lit,a*.86); }
diffuseColor.rgb=k;`));m.renderOrder=9,i.add(m);let x=h(new Pi(960,64).rotateX(-ri/2),l({color:n},["",c],`
vec2 p=vAt.xz, a=abs(p), R=vec2(215.,190.); float px=length(fwidth(p)), soft=1.-smoothstep(.15,1.2,px), e=length(p/vec2(152.,130.));
vec2 cell=mix(R/3.,vec2(84.),step(R,a)), q=abs(mod(mix(a,a-R,step(R,a))+cell*.5,cell)-cell*.5); float box=max(a.x-R.x,a.y-R.y), n=ofbm(p*.045), fine=on(p*2.4)*soft;
vec3 g=mix(vec3(.10,.19,.07),vec3(.17,.26,.09),n)*(.86+.28*fine), asphalt=vec3(.075,.08,.09)*(.9+.25*n+.12*fine), stone=vec3(.36,.355,.34);
if(e<1.){ float r=length(p), t=atan(p.y,p.x); vec2 tile=abs(fract(p/3.)-.5); g=stone*(.82+.26*n+.1*fine); g*=1.-.3*soft*step(.485,max(tile.x,tile.y)); g=mix(g,vec3(.22,.24,.28),.55*step(.88,abs(sin(t*28.)))*step(e,.97)); g=mix(g,vec3(.5,.49,.46),step(.975,e)); }
else if(box<-9.){ // Car parks on the short sides, lawns with paths on the long ones.
  if(a.x>158.&&a.x<203.&&a.y<160.){ g=asphalt; float bay=mod(a.x-158.,15.); g=mix(g,vec3(.62),soft*step(bay,10.2)*step(.2,bay)*(1.-step(.09,abs(mod(p.y,2.8)-1.4)))); g=mix(g,vec3(.62),soft*(1.-step(.1,abs(bay-5.1)))); }
  else { float path=min(abs(sin(p.x*.021+p.y*.034))*24.,min(a.x*1.,abs(a.x-abs(a.y-128.)*1.2-60.))); g=mix(g,stone*.85,1.-smoothstep(2.2,2.7,path)); }
}
else { float d=box<9.?abs(box):min(q.x,q.y); bool main=box<9.; float w=main?8.:4.6; if(!main) { g=mix(vec3(.17,.17,.165),g,step(.52,oh(floor((p+R)/84.)+3.)))*(.85+.3*n); g=mix(stone*.8,g,step(w+2.6,d)); }
  if(d<w){ g=asphalt; float along=main?(a.x-R.x>a.y-R.y?p.y:p.x):(q.x<q.y?p.y:p.x); float mark=main?min(abs(d-4.),abs(d-7.6)+step(7.,d)*0.):d; g=mix(g,vec3(.7),soft*step(mark,.12)*(main&&d>7.?1.:step(.5,fract(along/7.)))); } }
// Street lamps paint pools of light at night.
vec2 lp=abs(mod(p,28.)-14.); float lamps=exp(-dot(lp,lp)*.012);
diffuseColor.rgb*=g*2.1; diffuseColor.rgb+=g*vec3(1.35,.95,.55)*uNight*(e<1.?.75:.55)*lamps*2.2; diffuseColor.rgb+=stone*vec3(.5,.7,1.)*uNight*smoothstep(1.,.5,e)*.35;`));x.position.y=-.5;let g=[],d=[],M=!!Me.roof,y=(K,T,_)=>d.push([K,T,_*(.8+o()*.5)]),v=(K,T)=>{let _=[];for(let z=K;z<640;z+=lh)_.push(z+lh/2,-z-lh/2);for(let z=-K+K/6+K/6;z<K;z+=K/3)_.push(z-0);return _.map(z=>[z,si(z)>K?lh:K/3])};for(let[K,T]of v(wo[0]))for(let[_,z]of v(wo[1])){if(si(K)<wo[0]&&si(_)<wo[1]||ah(K,_)>690)continue;if(o()<.2){for(let at=0;at<16;at++)y(K+(o()-.5)*(T-22),_+(o()-.5)*(z-22),1.1);continue}let et=ah(K-130,_+400)<(M?150:230),X=(T-18)/2,ft=(z-18)/2;if(!et&&o()<.4){let at=13+o()*13,St=o();for(let nt of[-1,1])g.push([K,_+nt*(ft-6),X*2,12,at+o()*4,St,0]),o()<.75&&g.push([K+nt*(X-6),_,12,ft*2-24,at+o()*4,St,0]);for(let nt=0;nt<4;nt++)y(K+(o()-.5)*18,_+(o()-.5)*16,.9);continue}for(let at of[-1,1])for(let St of[-1,1]){if(o()<.12){y(K+at*X/2,_+St*ft/2,1.3);continue}let nt=et&&o()<.55,lt=nt?60+o()**1.6*110:et?22+o()*30:9+o()**2*30,dt=X*(nt?.6:.72+o()*.24),Dt=ft*(nt?.6:.72+o()*.24),Ct=K+at*X/2+at*1.5,pt=_+St*ft/2+St*1.5;g.push([Ct,pt,dt,Dt,lt,o(),nt?1:0]),nt?g.push([Ct,pt,dt*.72,Dt*.72,lt*(1.1+o()*.12),o(),1]):o()<.6&&g.push([Ct+(o()-.5)*dt*.4,pt,dt*.28,Dt*.3,lt+2.6,.99,2])}}let S=new Ie,b=new Tt,E=["#c8b89a","#b98f6d","#d8cfbf","#a9a7a2","#c3a28a","#8d7768","#d9c08f","#b5b9bd"],P=["#5b7f9d","#486a80","#7597a8","#3f566b"],w=h(new tn(1,1,1).translate(0,.5,0),l({color:n},["",u],`
{ bool top=vFace.y>.5; vec3 f=abs(vFace); float u=f.x>f.z?vAt.z:vAt.x, y=vAt.y+.5, px=length(fwidth(vAt)); float sunny=.62+.5*max(0.,dot(vFace,uSun))+.1*f.x;
bool office=vSize.y>42.||diffuseColor.b>diffuseColor.r; vec2 g=vec2(u/(office?2.1:3.3),y/(office?3.5:3.2)), i=floor(g), w=fract(g); float r=oh(i+vDice*91.), edge=1.-smoothstep(.25,1.4,px);
float hole=office?step(.07,w.x)*step(.16,w.y):step(.3,w.x)*step(w.x,.72)*step(.26,w.y)*step(w.y,.8);
vec3 wall=diffuseColor.rgb*sunny*(1.-.62*step(.9,uNight)), pane=(1.-.6*step(.9,uNight))*mix(vec3(.10,.14,.19),vec3(.42,.55,.68),(.25+.6*r)*(1.-uNight*.9))*mix(vec3(1.),wall*2.,office?.55:.0);
float on=step(office?.55:.6,oh(i*1.7+vDice*37.))*uNight; vec3 warm=mix(vec3(1.,.72,.38),vec3(.72,.86,1.),step(office?.35:.85,r));
if(top) diffuseColor.rgb=wall*(.8+.3*on2(vAt.xz)); else { vec3 near=mix(wall,pane,hole); near=mix(near,warm*(.55+.75*r),hole*on*.95); vec3 away=mix(wall,pane,office?.75:.24)+warm*uNight*(office?.3:.1)*step(.35,oh(floor(g*.6)+vDice*17.)); diffuseColor.rgb=mix(away,near,edge);
  if(!office&&y<3.6){ float shop=step(.08,fract(u/5.))*step(y,3.); diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(.12,.13,.15),vec3(1.,.8,.5)*(.4+.6*oh(vec2(floor(u/5.),vDice))),uNight*.8),shop); } diffuseColor.rgb*=.72+.28*smoothstep(0.,9.,y); } }`.replace("on2(vAt.xz)","oh(floor(vAt.xz*.4))")),g.length);g.forEach(([K,T,_,z,W,et,X],ft)=>{S.position.set(K,-.5,T),S.scale.set(_,W,z),S.rotation.set(0,0,0),S.updateMatrix(),w.setMatrixAt(ft,S.matrix),w.setColorAt(ft,b.set(X===1?P[So(et*4)]:X===2?"#8b8e90":E[So(et*8)]))});for(let K=-205;K<=205;K+=12)for(let T of[-1,1])y(K,T*178.5,1),si(K)<186&&y(T*206,K*.9,.95),y(K*1.03,T*201.5,1);for(let K=0;K<260;K++){let T=(o()-.5)*300,_=(o()<.5?-1:1)*(112+o()*60);ah(T/156,_/134)>1&&si(T)<152&&y(T,_,.8+o()*.7)}for(let K=0;K<46;K++){let T=K/46*To;si(gn(T*4))>.35&&y(us(T)*141,gn(T)*121,.8)}let A=new Qi(1,2),I=A.attributes.position;for(let K=0;K<I.count;K++){let[T,_,z]=[I.getX(K),I.getY(K),I.getZ(K)],W=1+.17*gn(T*5+_*3)*us(z*6-_*4)+.09*gn(_*11+T*7);I.setXYZ(K,T*W,_*W*1.12,z*W)}let C=h(A,l({color:n},["","transformed.xz+=vec2(sin(uTime*1.3+instanceMatrix[3].x),cos(uTime*1.1+instanceMatrix[3].z))*.03*max(0.,transformed.y+1.);"+u],`
{ float n=on(vAt.xz*1.9+vAt.y*2.3)*.6+on(vAt.xz*5.1-vAt.y*4.)*.4; diffuseColor.rgb*=(.5+.62*max(0.,dot(normalize(vFace),uSun))+.18*vFace.y)*(.62+.76*n); diffuseColor.rgb+=vec3(.10,.075,.03)*uNight*max(0.,-vFace.y+.35)*n; }`),d.length),L=h(new Ye(.12,.2,1,6).translate(0,.5,0),new De({color:new Tt("#54412f").multiply(n)}),d.length),k=["#4d7a34","#3e6b2f","#5f8a3a","#6d8f3c","#39603a"];d.forEach(([K,T,_],z)=>{S.rotation.set(0,o()*To,0),S.position.set(K,-.5+5.1*_,T),S.scale.set(2.5*_,3.1*_,2.5*_),S.updateMatrix(),C.setMatrixAt(z,S.matrix),C.setColorAt(z,b.set(k[So(o()*5)])),S.position.y=-.5,S.scale.set(_*1.3,3.4*_,_*1.3),S.updateMatrix(),L.setMatrixAt(z,S.matrix)});let N=new tn(1.8,1.4,4.3,1,2,6).translate(0,.95,0),J=N.attributes.position;for(let K=0;K<J.count;K++){let T=J.getY(K),_=J.getZ(K);T>1.5&&(J.setX(K,J.getX(K)*.78),J.setY(K,si(_)>2?.95:si(_)>1.4?_>0?1:1.12:1.62),J.setZ(K,si(_)>1.4?_:_*.92-.2))}N.computeVertexNormals();let G=[];for(let K of[-1,1])for(let T of[-1,1])for(let _=0;_<3;_++)for(let z of[2.6,7.7])for(let W=2.8;W<156;W+=2.8)o()<.8&&G.push([K*(158+_*15+z),T*W,K*(z<5?ri/2:-ri/2)]);let Q=120,tt=h(N,l({color:n,side:xe},["",u],`
{ float y=vAt.y+.5; float cabin=step(1.02,y)*step(y,1.5); vec3 wheel=vec3(.025); diffuseColor.rgb*=.5+.5*max(0.,dot(normalize(vFace),uSun))+.22*max(0.,vFace.y); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.05,.07,.09)*(1.+vFace.y),cabin); if(y<.45) diffuseColor.rgb=wheel; }`),G.length+Q),ut=["#d9dcdf","#1d2125","#8e959b","#a3201f","#24508f","#e8e8e6","#3c4247","#c9b27a"];S.scale.set(1,1,1),G.forEach(([K,T,_],z)=>{S.position.set(K,-.5,T),S.rotation.set(0,_,0),S.updateMatrix(),tt.setMatrixAt(z,S.matrix)});for(let K=0;K<G.length+Q;K++)tt.setColorAt(K,b.set(ut[So(o()*8)]));let wt=Array.from({length:Q},(K,T)=>({s:o()*1620,v:9+o()*5,way:T%2?1:-1,lane:T%4<2?2:5.9})),Nt=(K,T)=>{let _=wo[0]+T,z=wo[1]+T,W=[2*_,2*z,2*_,2*z],et=4*(_+z);K=(K%et+et)%et;let X=0;for(;K>W[X];)K-=W[X++];return X===0?[-_+K,-z,ri/2]:X===1?[_,-z+K,0]:X===2?[_-K,z,-ri/2]:[-_,z-K,ri]},_t=document.createElement("canvas");_t.width=_t.height=64;let rt=_t.getContext("2d"),j=rt.createRadialGradient(32,32,0,32,32,32);j.addColorStop(0,"#fff"),j.addColorStop(.2,"#ffffffaa"),j.addColorStop(1,"#ffffff00"),rt.fillStyle=j,rt.fillRect(0,0,64,64);let gt=new ti(_t),ct=(K,T)=>{let _=new ue;_.setAttribute("position",new Wt(new Float32Array(K*3),3)),_.setAttribute("color",new Wt(new Float32Array(K*3),3));let z=new aa(_,new ao({size:T,map:gt,vertexColors:!0,transparent:!0,blending:Ds,depthWrite:!1,fog:!1,opacity:t.lamp}));return z.frustumCulled=!1,r.add(z),z},xt=null,Pt=[];for(let K=-210;K<=210;K+=28)for(let T=-182;T<=185;T+=28)ah(K/122,T/104)>1&&Pt.push([K,T]);for(let K=-378;K<=380;K+=28)for(let T of[-1,1])Pt.push([K,T*200.5],[T*225.5,K]);let Kt=h(new Ye(.07,.11,8,5).translate(0,4,0),new De({color:new Tt("#6b737b").multiply(n)}),Pt.length);if(Pt.forEach(([K,T],_)=>Kt.setMatrixAt(_,S.matrix.makeTranslation(K,-.5,T))),s){let K=ct(Pt.length,9),T=K.geometry.attributes;Pt.forEach(([_,z],W)=>{T.position.setXYZ(W,_,7.6,z),T.color.setXYZ(W,1,.74,.42)}),xt=ct(Q*2,4.5)}let U=700,jt=h(new ir(.24,1.15,2,6).translate(0,.86,0),l({color:n},["","transformed.y+=abs(sin(uTime*6.+instanceMatrix[3].x*3.))*.05;"+u],`
{ float y=vAt.y+.5; diffuseColor.rgb*=.6+.5*max(0.,dot(normalize(vFace),uSun)); if(y>1.38) diffuseColor.rgb=vec3(.62,.42,.3)*(.4+.6*(1.-uNight*.6)); else if(y<.75) diffuseColor.rgb*=.3; }`),U),Lt=Array.from({length:U},()=>({a:So(o()*20)/20*To+(o()-.5)*.16,u:o(),v:.006+o()*.006,w:(o()-.5)*9}));Lt.forEach((K,T)=>jt.setColorAt(T,b.set(["#1f56a8","#d33a3c","#e9e9e6","#23272c","#d9a62e","#3a7d4a","#7a4aa0","#8d99a6"][So(o()*8)])));let vt=[],ht=[],re=[],Ut=160;for(let K=0;K<2;K++)for(let T=0;T<=Ut;T++){let _=T/Ut*To,z=930-K*90,W=bm(0,-gn(_-.2)),et=M?20+W*120:34,X=bm(6,(si(gn(_*7+K*2))*.35+si(gn(_*17+K))*.3+si(gn(_*41+2))*.2+.25)*et*(K?.5:1)),ft=vt.length/3,at=a.clone().lerp(new Tt(K?"#3d5a48":"#5c7390").multiply(n),K?.42:.3),St=M&&!K&&X>62?a.clone().lerp(new Tt("#ffffff").multiply(n),.62):at;vt.push(us(_)*z,-2,gn(_)*z,us(_)*z,X*.55,gn(_)*z,us(_)*z,X,gn(_)*z);for(let nt of[a,at,St])ht.push(nt.r,nt.g,nt.b);T&&re.push(ft-3,ft-2,ft,ft,ft-2,ft+1,ft-2,ft-1,ft+1,ft+1,ft-1,ft+2)}let Zt=new ue;Zt.setAttribute("position",new Wt(vt,3)),Zt.setAttribute("color",new Wt(ht,3)),Zt.setIndex(re),h(Zt,new De({vertexColors:!0,side:xe,fog:!1})),M||f_(h,l,u,c,n,S,b);for(let K of r.children)K.material.transparent||(K.renderOrder=K===x?8:7);let Pe=-1;return(K,T,_)=>{if(m.position.set(..._),r.visible=T,e.uTime.value=K,!T&&Pe>=0)return;Pe=K;let z=xt?.geometry.attributes;wt.forEach((W,et)=>{let[X,ft,at]=Nt(W.s+W.way*W.v*K,W.way*W.lane),St=at+(W.way>0?0:ri);if(S.position.set(X,-.5,ft),S.rotation.set(0,St,0),S.scale.set(1,1,1),S.updateMatrix(),tt.setMatrixAt(G.length+et,S.matrix),z)for(let nt of[0,1]){let lt=nt?-2.3:2.4;z.position.setXYZ(et*2+nt,X+gn(St)*lt,.25,ft+us(St)*lt),nt?z.color.setXYZ(et*2+nt,.75,.05,.03):z.color.setXYZ(et*2+nt,.95,.93,.8)}}),z&&(z.position.needsUpdate=z.color.needsUpdate=!0),tt.instanceMatrix.needsUpdate=!0,Lt.forEach((W,et)=>{let X=(W.u+K*W.v)%1,ft=1.28-X*.5,at=us(W.a)*128*ft-gn(W.a)*W.w*(1-X*.7),St=gn(W.a)*108*ft+us(W.a)*W.w*(1-X*.7);S.position.set(at,-.5,St),S.rotation.set(0,Math.atan2(-us(W.a),-gn(W.a)),0);let nt=.92+et*37%17*.01;S.scale.set(nt,nt,nt),S.updateMatrix(),jt.setMatrixAt(et,S.matrix)}),jt.instanceMatrix.needsUpdate=!0}}function f_(i,t,e,n,s,r,o){let a=[],l=[],c=[];for(let d=0;d<=240;d++){let M=d/240*To;for(let[y,v]of[[-.5,40],[5.4,40],[5.4,44],[34.4,42.5]]){let[S,b]=nn(M,v);a.push(S,y,b),l.push(d/240,y)}if(d)for(let y=0;y<3;y++){let v=d*4+y,S=v-4;c.push(S,S+1,v,v,S+1,v+1)}}let h=new ue;h.setAttribute("position",new Wt(a,3)),h.setAttribute("uv",new Wt(l,2)),h.setIndex(c),h.computeVertexNormals(),i(h,t({color:s,side:xe},["varying vec2 vWall;",n+"vWall=uv;"],`
{ vec2 w=vec2(vAt.x*.0+atan(vAt.z,vAt.x)*96.,vAt.y); vec2 g=abs(fract(vec2(w.x*.5,w.y*.29))-.5); float bars=step(.46,max(g.x,g.y)), floorLight=step(.55,oh(floor(vec2(w.x*.5,w.y*.29))));
if(w.y<5.3){ float gate=step(.35,fract(w.x/6.)); diffuseColor.rgb*=mix(vec3(.5,.52,.55),vec3(.09,.12,.17),gate); diffuseColor.rgb+=vec3(1.,.82,.55)*gate*(.06+.62*uNight)*smoothstep(-1.,4.,w.y); }
else { diffuseColor.rgb*=mix(vec3(.16,.30,.52),vec3(.46,.55,.66),bars)*(.8+.4*oh(floor(w*.5))); diffuseColor.rgb+=mix(vec3(.10,.32,.85),vec3(.5,.75,1.),floorLight)*uNight*(1.-bars)*(.25+.45*floorLight); } }`));let f=168,p=i(new tn(.35,1,2.6).translate(0,.5,0),t({color:s},["",e],`
{ float y=vAt.y; diffuseColor.rgb*=.62+.45*max(0.,dot(normalize(vFace),uSun))+.12*abs(vFace.x); float wave=.5+.5*sin(atan(vAt.z,vAt.x)*6.+y*.13-uTime*.8); diffuseColor.rgb+=mix(vec3(.03,.20,.75),vec3(.30,.75,1.),wave)*uNight*(.25+.6*wave)*smoothstep(4.,34.,y); }`),f);for(let d=0;d<f;d++){let M=(d+.5)/f*To,[y,v]=nn(M,45.6),[S,b]=nn(M+.01,45.6);r.position.set(y,4.6,v),r.rotation.set(0,Math.atan2(S-y,b-v)+ri/2,0),r.rotateZ(d%2?.16:-.16),r.scale.set(1,31.5+2*gn(M*4),1),r.updateMatrix(),p.setMatrixAt(d,r.matrix),p.setColorAt(d,o.set(d%2?"#eef3f8":"#b9cbe0"))}let m=document.createElement("canvas");m.width=1024,m.height=128;let x=m.getContext("2d");x.fillStyle="#0b1f49",x.fillRect(0,0,1024,128),x.fillStyle="#f4f9ff",x.font="900 86px Orbitron, Arial",x.textAlign="center",x.fillText("ARENA EUROPA",512,95,960);let g=new ti(m);g.colorSpace=Oe,g.anisotropy=4;for(let[d,M,y]of[[0,90.5,0],[0,-90.5,ri],[109.5,0,ri/2],[-109.5,0,-ri/2]]){let v=i(new tn(46,5.8,1),new De({map:g,color:s.clone().lerp(new Tt(1,1,1),.6)}));v.position.set(d,9.4,M),v.rotation.y=y}}function Sm(i,t){let e=new rr(-1,1,1,-1,0,1),n=new nr,s=new Ht,r=null,o=null,a=(f,p)=>new kn({uniforms:f,depthTest:!1,depthWrite:!1,toneMapped:!1,vertexShader:"varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }",fragmentShader:`varying vec2 vUv;
`+p}),l=a({tMap:{value:null},uCut:{value:t.lamp>.9?.72:.96}},`
uniform sampler2D tMap; uniform float uCut;
void main(){ vec3 c=min(texture2D(tMap,vUv).rgb,vec3(4.)); float l=max(c.r,max(c.g,c.b)); gl_FragColor=vec4(c*smoothstep(uCut,uCut+.35,l),1.); }`),c=a({tMap:{value:null},tGlow:{value:null},uNight:{value:t.lamp},uGlow:{value:t.lamp>.9?.5:t.lamp?.34:.16}},`
uniform sampler2D tMap,tGlow; uniform float uNight,uGlow;
void main(){ vec3 c=texture2D(tMap,vUv).rgb; vec3 g=textureLod(tGlow,vUv,1.).rgb*.3+textureLod(tGlow,vUv,2.5).rgb*.32+textureLod(tGlow,vUv,4.).rgb*.38;
 c+=g*uGlow;
 float l=dot(c,vec3(.2126,.7152,.0722)); c=mix(vec3(l),c,1.09);
 // Cooler shadows, warmer lights, soft shoulder instead of a hard clip.
 c*=mix(vec3(.965,.99,1.045),vec3(1.025,1.005,.97),smoothstep(.02,.55,l)); c=max(c,0.); vec3 hi=max(c-.8,0.); c=min(c,.8)+hi/(1.+hi*1.9);
 vec2 v=vUv-.5; c*=1.-dot(v,v)*mix(.26,.42,uNight);
 gl_FragColor=vec4(c,1.);
 #include <colorspace_fragment>
 gl_FragColor.rgb=mix(gl_FragColor.rgb,smoothstep(0.,1.,gl_FragColor.rgb),.16);
}`),u=new ce(new $e(2,2),c);u.frustumCulled=!1,n.add(u);let h=(f,p,m)=>{if(!m)return i.setRenderTarget(null),i.render(f,p);i.getDrawingBufferSize(s),(!r||r.width!==s.x||r.height!==s.y)&&(r?.dispose(),o?.dispose(),r=new Fn(s.x,s.y,{type:ns,samples:4}),o=new Fn(Math.max(1,s.x>>2),Math.max(1,s.y>>2),{type:ns,generateMipmaps:!0,minFilter:zi,depthBuffer:!1})),i.setRenderTarget(r),i.render(f,p),l.uniforms.tMap.value=c.uniforms.tMap.value=r.texture,c.uniforms.tGlow.value=o.texture,u.material=l,i.setRenderTarget(o),i.render(n,e),u.material=c,i.setRenderTarget(null),i.render(n,e)};return h.dispose=()=>{r?.dispose(),o?.dispose();for(let f of[l,c])f.dispose();u.geometry.dispose()},h}var Ao=11;function wm(i,t,e){let s=new xa,r=new Float32Array(42e3*4),o={uEye:{value:new Ht},uTime:{value:0},uPool:{value:e.pool},tLawn:{value:t}};s.setAttribute("position",new Wt([-.5,0,0,.5,0,0,0,1,0],3));for(let c=0;c<42e3;c++)r.set([Math.random()*Ao,Math.random()*Ao,Math.random()*6.283,Math.random()],c*4);s.setAttribute("aAt",new Qn(r,4)),s.instanceCount=42e3;let a=new De({color:new Tt(...e.turf),side:xe});a.onBeforeCompile=c=>{Object.assign(c.uniforms,o),c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 aAt; uniform vec2 uEye; uniform float uTime; flat varying vec3 vBlade; varying float vTip;`).replace("#include <begin_vertex>",`
vec2 o=mod(aAt.xy-uEye,${Ao.toFixed(1)})-${(Ao/2).toFixed(1)}+uEye; float far=length(o-uEye), fade=1.-smoothstep(${(Ao*.32).toFixed(2)},${(Ao*.5).toFixed(2)},far);
float inside=step(abs(o.x),58.)*step(abs(o.y),38.), tall=(.016+.017*aAt.w)*fade*inside, wide=.0042+.0011*far;
vec2 lean=vec2(cos(aAt.z*3.),sin(aAt.z*3.))*.55+vec2(sin(uTime*1.4+o.x*2.),0.)*.12;
if(fade<.03) o+=vec2(400.);
vec3 transformed=vec3(o.x+cos(aAt.z)*position.x*wide+lean.x*position.y*tall,position.y*tall,o.y+sin(aAt.z)*position.x*wide+lean.y*position.y*tall);
vBlade=vec3(o,aAt.w); vTip=position.y;`),c.fragmentShader=c.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D tLawn; uniform float uPool; flat varying vec3 vBlade; varying float vTip;`).replace("#include <map_fragment>",`
diffuseColor.rgb*=textureLod(tLawn,vec2(vBlade.x/136.+.5,.5-vBlade.y/94.),2.).rgb*(.7+.55*clamp(vTip,0.,1.))*(.82+.36*vBlade.z);
{ vec2 p=vec2(vBlade.x,-vBlade.y), e=vec2(abs(p.x)-52.5,abs(p.y)-34.); float out1=length(max(e,0.)), pools=.5+.5*cos(p.x*.1795)*cos(p.y*.185);
float lit=mix(1.13,.30,smoothstep(1.,10.,out1))*(.76+.42*pools)*(1.-.3*smoothstep(18.,58.,length(p*vec2(.86,1.2)))); diffuseColor.rgb*=mix(1.,lit,uPool); }`)};let l=new ce(s,a);return l.frustumCulled=!1,i.add(l),(c,u,h,f)=>{if(l.visible=f>0,!f)return;s.instanceCount=f>1?42e3:17e3;let p=u[0]-c.position.x,m=u[2]-c.position.z,x=Math.hypot(p,m)||1;o.uEye.value.set(c.position.x+p/x*4.4,c.position.z+m/x*4.4),o.uTime.value=h}}var Tm=[1,.85,.72,.6];function Am(){let i=0,t=[],e=0,n=0,s=!1;return{get scale(){return Tm[i]},reset(){i=e=n=0,t=[],s=!1},add(r){if(s||!(r>0)||r>250)return!1;if(e>0)return e--,!1;if(t.push(r),t.length<45)return!1;let o=t.sort((a,l)=>a-l)[22];return t=[],n&&o>n*.93?(i--,s=!0,!0):(n=0,o<21||i===Tm.length-1?!1:(n=o,i++,e=12,!0))}}}var wn=Math.PI,yi=2*wn,Eo=Math.sin,Co=Math.cos,Bi=Math.random,vi=(...i)=>new H(...i),_i=(i,t,e,n=0,s=0,r=0)=>{let o=new ce(t,e);return i.add(o),o.position.set(n,s,r),o},fs=(i,t,e)=>{let n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"),i,t);let s=new ti(n);return s.colorSpace=Oe,s.anisotropy=4,s},Wn=(i,t={})=>new De({color:i,...t}),Cm;function d_(){return Cm||=fs(4096,2831,(i,t,e)=>{i.fillStyle="#377b40",i.fillRect(0,0,t,e),i.translate(t/2,e/2),i.scale(4096/136,4096/136);for(let a=-13;a<13;a++)i.fillStyle=a%2?"#ffffff0d":"#001a150c",i.fillRect(a*5.25,-48,5.25,96);for(let a=-12;a<12;a++)i.fillStyle=a%2?"#cfff2b06":"#002b3808",i.fillRect(-68,a*4,136,4);let n=i.getImageData(0,0,t,e),s=n.data;for(let a=0;a<s.length;a+=4){let l=(Bi()-.5)*33;s[a]+=l,s[a+1]+=l,s[a+2]+=l}i.putImageData(n,0,0);for(let a=0;a<32e3;a++){let l=Bi()*136-68,c=Bi()*94-47;i.fillStyle=a%2?"#c3ee7330":"#003d2633",i.fillRect(l,c,.032,.03+Bi()*.1)}let r=i.createRadialGradient(0,0,12,0,0,68);r.addColorStop(0,"#baff650a"),r.addColorStop(.8,"#001c240f"),r.addColorStop(1,"#00102366"),i.fillStyle=r,i.fillRect(-68,-47,136,94),i.strokeStyle=i.fillStyle="#f8ffefed",i.lineWidth=.135;let o=(a,l,c,u=0,h=yi,f=!1)=>{i.beginPath(),i.arc(a,l,c,u,h),f?i.fill():i.stroke()};i.strokeRect(-52.5,-34,105,68),i.fillRect(-.07,-34,.14,68),o(0,0,9.15),o(0,0,.2,0,yi,!0);for(let a of[-1,1])i.save(),i.scale(a,1),i.strokeRect(-52.5,-20.16,16.5,40.32),i.strokeRect(-52.5,-9.16,5.5,18.32),o(-41.5,0,.2,0,yi,!0),o(-41.5,0,9.15,-.926,.926),o(-52.5,-34,1,0,wn/2),o(-52.5,34,1,-wn/2,0),i.restore()})}function p_(){return fs(2048,768,(i,t,e)=>{i.fillStyle="#0c172d",i.fillRect(0,0,t,e);for(let s=0;s<20;s++){let r=s*39+6;i.fillStyle="#ffffff12",i.fillRect(0,r+25,t,3);for(let o=0;o<87;o++){let a=o*24+Bi()*6,l=r+Bi()*11;if(o%43<3){i.fillStyle="#5e6572",i.fillRect(o*24,r+17,24,16);continue}let c=Bi();i.fillStyle=c<.34?"#1856a3":c<.6?"#101b38":c<.76?"#99adbf":c<.85?"#d85c52":c<.96?"#d1d8da":"#f0ab54",i.beginPath(),i.roundRect(a-11,l,22,32,7),i.fill(),Bi()<.18&&(i.fillRect(a-13,l-12,5,26),i.fillRect(a+8,l-16,5,29)),i.fillStyle=Bi()<.4?"#8f5a46":"#d0a589",i.beginPath(),i.ellipse(a,l-4,6,9,0,0,yi),i.fill(),i.fillStyle="#241e22",i.fillRect(a-6,l-13,12,6),i.fillStyle="rgba(0,8,25,"+Bi()*.63+")",i.fillRect(a-12,l-13,25,42)}}let n=i.createLinearGradient(0,0,0,e);n.addColorStop(0,"#020b22ce"),n.addColorStop(1,"#08214a30"),i.fillStyle=n,i.fillRect(0,0,t,e)})}function Em(i,t,e){return fs(2048,128,(n,s,r)=>{n.fillStyle=t,n.fillRect(0,0,s,r),n.fillStyle=e,n.font="italic 900 78px Arial",n.textAlign="center",n.fillText(i,s/2,92,s-80),n.fillStyle="#0711224a";for(let o=0;o<r;o+=4)n.fillRect(0,o,s,1)})}function m_(i,{beam:t,bar:e,LAMP:n,spots:s,ring:r,shade:o,tinted:a}){let c=Me.roof,u=o.clone().lerp(new Tt(1,1,1),.3),h=(d,M,y)=>_i(i,d,Wn(new Tt(M).multiply(u),y)),f=(d,M,y,v,S,b,E)=>{let P=Math.hypot(y-d,v-M),w=-(v-M)/P*1.7,A=(y-d)/P*1.7,I=(D,C)=>[d+(y-d)*D/E+w*C,M+(v-M)*D/E+A*C];for(let D of[-1,1]){let[C,L]=I(0,D),[k,N]=I(E,D);for(let J of[0,b])t(C,S+J,L,k,S+J,N,.42,12854828);for(let J=0;J<E;J++){let[G,Q]=I(J,D),[Y,tt]=I(J+1,D);t(G,S+(J%2?b:0),Q,Y,S+(J%2?0:b),tt,.24,12854828),t(G,S,Q,G,S+b,Q,.2,12854828)}}for(let D=0;D<=E;D++){let[C,L]=I(D,-1),[k,N]=I(D,1);for(let J of[0,b])t(C,S+J,L,k,S+J,N,.16,12854828)}};for(let d of[-1,1])f(-108,d*55.5,108,d*55.5,c-3,7,36),f(d*74.5,-55.5,d*74.5,55.5,c-2.5,5.5,18);r(c+1,41,c+.6,9,new Tt(10336178).multiply(o)).material.setValues({transparent:!0,opacity:.62,depthWrite:!1}),r(c,9,c+1.4,9,a(5989480));for(let d=0;d<72;d++){let M=d*yi/72,[y,v]=nn(M,9),[S,b]=nn(M,41);t(y,c+.3,v,S,c+.7,b,.16,5858411)}let p=(d,M,y,v,S)=>{for(let b=0;b<S;b++){let E=(b+.5)/S,P=d+(y-d)*E,w=M+(v-M)*E,A=Math.hypot(y-d,v-M);for(let I of[-1.5,-.5,.5,1.5])for(let D of[0,1.1])e(P+(y-d)/A*I,Me.lamps+D,w+(v-M)/A*I,P+(y-d)/A*I,Me.lamps+D+.75,w+(v-M)/A*I,.4,n);s.push([P*.985,Me.lamps+.7,w*.985])}};for(let d of[-1,1])p(-62,d*50.6,62,d*50.6,16),p(d*69.8,-40,d*69.8,40,8);let m=fs(1024,512,(d,M,y)=>{d.fillStyle="#262b31",d.fillRect(0,0,M,y);for(let v=-3;v<16;v++){let S=v*38;d.fillStyle="#b9b5aa",d.beginPath(),d.moveTo(0,S+38),d.lineTo(M,S),d.lineTo(M,S+21),d.lineTo(0,S+59),d.fill(),d.fillStyle="#8d897f",d.beginPath(),d.moveTo(0,S+55),d.lineTo(M,S+17),d.lineTo(M,S+21),d.lineTo(0,S+59),d.fill()}});m.wrapT=tr,r(-.4,38.5,c-3,38.5,u,m,14);let x=fs(512,1024,(d,M,y)=>{d.fillStyle="#c9c5ba",d.fillRect(0,0,M,y);for(let v=-1;v<9;v++)d.fillStyle="#3a3f45",d.beginPath(),d.moveTo(0,v*128+128),d.lineTo(M,v*128),d.lineTo(M,v*128+44),d.lineTo(0,v*128+172),d.fill()}),g=(d,M,y,v)=>{h(new Ye(y,y,v,28,1,!0),16777215,{map:x}).position.set(d,v/2-.4,M),h(new Ye(y*1.06,y*1.06,1.6,28),11183772).position.set(d,v,M)};for(let d of[-1,1])for(let M of[-1,1])g(d*108,M*55.5,6.4,c+5);for(let[d,M]of[[-62,1],[0,1],[62,1],[-62,-1],[-21,-1],[21,-1],[62,-1]])g(d,M*85,5,c-5)}function g_(i,t){let e=new Tt(...t.stand),n=t.lamp===1,s=C=>new Tt(C).multiply(e),r=_i(i,new $e(136,94),Wn(new Tt(...t.turf),{map:d_()}));r.material.onBeforeCompile=C=>{C.uniforms.uPool={value:t.pool},C.vertexShader=C.vertexShader.replace("#include <common>",`#include <common>
varying vec2 vTurf;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vTurf=position.xy;`),C.fragmentShader=C.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vTurf; uniform float uPool;
float gh(vec2 p){ p=fract(p*vec2(.1031,.1030)); p+=dot(p,p.yx+33.33); return fract((p.x+p.y)*p.x); }
float gn(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(gh(i),gh(i+vec2(1,0)),f.x),mix(gh(i+vec2(0,1)),gh(i+vec2(1,1)),f.x),f.y); }`).replace("#include <map_fragment>",`#include <map_fragment>
{ float px=length(fwidth(vTurf)), wear=gn(vTurf*.35)*.6+gn(vTurf*1.3)*.4;
  float fine=1.-smoothstep(.006,.03,px), mid=1.-smoothstep(.03,.14,px);
  float blades=gn(vTurf*vec2(95.,38.)+gn(vTurf*9.)*4.)*.6+gn(vTurf*vec2(150.,60.).yx)*.4;
  diffuseColor.rgb*=1.+(blades-.5)*.75*fine+(gn(vTurf*11.)-.5)*.22*mid+(wear-.5)*.13;
  float mouth=smoothstep(3.2,.4,length((vec2(abs(vTurf.x)-51.4,vTurf.y))*vec2(1.,.42)))*step(abs(vTurf.x),52.4);
  diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.16,.19,.07),mouth*.34*wear);
  // Floodlights: overlapping pools on the pitch, darkness past the boards, and
  // the glow of the advertising boards on the grass next to them.
  vec2 e=vec2(abs(vTurf.x)-52.5,abs(vTurf.y)-34.); float out1=length(max(e,0.));
  float pools=.5+.5*cos(vTurf.x*.1795)*cos(vTurf.y*.185);
  float lit=mix(1.13,.30,smoothstep(1.,10.,out1))*(.76+.42*pools)*(1.-.3*smoothstep(18.,58.,length(vTurf*vec2(.86,1.2))));
  diffuseColor.rgb*=mix(1.,lit,uPool);
  float near=max(smoothstep(4.5,8.2,e.x),smoothstep(2.6,6.2,e.y));
  diffuseColor.rgb+=vec3(.05,.10,.16)*near*uPool; }`)},r.rotation.x=-wn/2;let o=new Map;function a(C,L,k,N,J,G,Q,Y=16777215){let tt=vi(C,L,k),ut=vi(N,J,G),wt=ut.clone().sub(tt),Nt=tt.add(ut).multiplyScalar(.5),_t=new Ye(Q,Q,wt.length(),18);_t.applyQuaternion(new fi().setFromUnitVectors(vi(0,1,0),wt.normalize())),_t.translate(Nt.x,Nt.y,Nt.z),o.has(Y)||o.set(Y,[]),o.get(Y).push(_t)}let l=[],c=(...C)=>l.push(...C);for(let C of[-1,1]){let L=52.5*C;for(let k of[-1,1]){let N=k*3.66;a(L,0,N,L,2.44,N,.073),a(L,2.44,N,L+C*1.6,2.44,N,.035),a(L+C*1.6,2.44,N,L+2.25*C,0,N,.035);for(let J=0;J<=14;J++){let G=J/14;c(L,2.44*G,N,L+C*(2.25-.65*G),2.44*G,N),c(L+1.6*C*G,2.44,N,L+2.25*C*G,0,N)}a(L,0,34*k,L,1.58,34*k,.033,16768825)}a(L,2.44,-3.66,L,2.44,3.66,.073);for(let k=0;k<=42;k++){let N=-3.66+k*7.32/42;c(L,2.44,N,L+C*1.6,2.44,N,L+C*1.6,2.44,N,L+C*2.25,0,N)}for(let k=0;k<=14;k++){let N=k/14;for(let[J,G]of[[2.25-.65*N,2.44*N],[1.6*N,2.44]])c(L+C*J,G,-3.66,L+C*J,G,3.66)}}let u=[];for(let C=0;C<l.length;C+=6){let L=Math.hypot(l[C+3]-l[C],l[C+4]-l[C+1],l[C+5]-l[C+2]),k=Math.ceil(L/.18);for(let N=0;N<k;N++)for(let J of[N/k,(N+1)/k])for(let G=0;G<3;G++)u.push(l[C+G]+(l[C+G+3]-l[C+G])*J)}l=u;let h=new ue;h.setAttribute("position",new Wt(l,3)),i.add(new oa(h,new oo({color:16777215,transparent:!0,opacity:.43})));function f(C,L,k,N,J,G,Q=1,Y){let tt=[],ut=[],wt=[],Nt=new ue;for(let _t=0;_t<=192;_t++){let rt=yi*_t/192,[j,gt]=nn(rt,L),[ct,xt]=nn(rt,N);tt.push(j,C,gt,ct,k,xt),ut.push(Q*_t/192,0,Q*_t/192,1);let Pt=_t*2;_t&&!(Y&&Pa(Y,yi*(_t-.5)/192))&&wt.push(Pt-2,Pt-1,Pt,Pt,Pt-1,Pt+1)}return G&&(G.wrapS=tr),Nt.setAttribute("position",new Wt(tt,3)),Nt.setAttribute("uv",new Wt(ut,2)),Nt.setIndex(wt),_i(i,Nt,Wn(J,{map:G||null,side:xe}))}f(-.4,0,2,0,s(1384242));let p=f(0,-1.7,1.13,-1.5,16777215,Em("NATIONS 26     ///     CALCIO     ///     NATIONS 26","#0a1a39","#cdff0c"),18);p.material.onBeforeCompile=C=>{C.fragmentShader=C.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
if(gl_FrontFacing) diffuseColor.rgb=vec3(.012,.018,.035);`)};let m=[],x=p_();Me.tiers.forEach((C,L)=>{let k=C.y+C.rise,N=C.d+C.run,J=Me.tiers[L+1]||{y:k+1.7,d:N-1};m.push(f(C.y,C.d,k,N,e,x,20+L*4,C)),f(k,N,J.y,J.d,new Tt(10272237).multiply(e.clone().lerp(new Tt(1,1,1),n?.45:0)),Em(Me.fascia,...Me.band),16,C),f(k-.05,N-.2,k+.14,N-.2,7517695,null,1,C)}),Me.roof||(f(35,42,37,8,s(16777215),fs(128,256,(C,L,k)=>{C.fillStyle="#1a2740",C.fillRect(0,0,L,k);for(let N=0;N<4;N++)for(let J=0;J<7;J++)C.fillStyle=J<2?"#7d97b4":(N+J)%2?"#20365f":"#1b2f55",C.fillRect(N*32+2,J*32+18,28,28);C.fillStyle="#c9d6e6",C.fillRect(0,0,5,k),C.fillRect(0,k-10,L,10),C.fillRect(0,0,L,7)}),48),f(37,8,38.2,8,s(4748186)));let g=fs(128,128,C=>{let L=C.createRadialGradient(64,64,0,64,64,64);L.addColorStop(0,"#f8ffff"),L.addColorStop(.13,"#bee9ff99"),L.addColorStop(.5,"#72bfff23"),L.addColorStop(1,"#335fff00"),C.fillStyle=L,C.fillRect(0,0,128,128)}),d=new so({map:g,transparent:!0,opacity:.12+.88*t.lamp,blending:Ds,depthWrite:!1}),M=16777214,y=new Set,v=[],S=(...C)=>{y.add(C.at(-1)),a(...C)};if(Me.roof)m_(i,{beam:S,bar:a,LAMP:M,spots:v,ring:f,shade:e,tinted:s});else for(let C=0;C<96;C++){let L=C*yi/96,[k,N]=nn(L,9),[J,G]=nn(L,41),[Q,Y]=nn(L+yi/96,9);if(S(k,36.8,N,J,34.2,G,.2,3295078),S(k,35.6,N,Q,35.6,Y,.12,4809862),S(k,35.6,N,Q,37.1,Y,.11,4809862),C%3!=2){for(let tt=0;tt<5;tt++){let ut=tt/5,[wt,Nt]=nn(L+ut*yi/96,8);a(wt,34.4,Nt,wt,35.4,Nt,.32,M)}v.push([k*.96,34.7,N*.96])}}for(let C of v){let L=new na(d);L.position.set(...C),L.scale.set(21,19,1).multiplyScalar(n?1.25:1),i.add(L)}if(t.beam){let C=[],L=[],k=[];v.forEach(([G,Q,Y],tt)=>{if(tt%2)return;let ut=.5,wt=G*ut,Nt=Y*ut,_t=Math.hypot(wt-G,Nt-Y)||1,rt=-(Nt-Y)/_t,j=(wt-G)/_t,gt=C.length/3;for(let[ct,xt,Pt]of[[0,.7,1],[.22,2.4,.4],[.46,4.6,0]])for(let Kt of[-1,0,1]){C.push(G+(wt-G)*ct+rt*xt*Kt,Q*(1-ct),Y+(Nt-Y)*ct+j*xt*Kt);let U=Kt?0:Pt*.2*t.beam;L.push(U*.8,U*.92,U)}for(let ct of[0,3])for(let xt of[0,1])k.push(gt+ct+xt,gt+ct+xt+3,gt+ct+xt+1,gt+ct+xt+1,gt+ct+xt+3,gt+ct+xt+4)});let N=new ue;N.setAttribute("position",new Wt(C,3)),N.setAttribute("color",new Wt(L,3)),N.setIndex(k);let J=_i(i,N,Wn(16777215,{vertexColors:!0,transparent:!0,blending:Ds,depthWrite:!1,side:xe,fog:!1}));J.renderOrder=3}for(let[C,L]of o)_i(i,ih(L),Wn(C===M?new Tt(16777215).multiplyScalar(.55+.45*t.lamp):y.has(C)?s(C):C)),L.forEach(k=>k.dispose());i.fog=new ta(...t.fog),i.add(new ga(...t.hemi));let b=new ho(t.sun[0],t.sun[1]);b.position.set(...t.sun[2]),b.shadow.mapSize.set(2048,2048),b.shadow.camera.near=4,b.shadow.camera.far=60,b.shadow.bias=-6e-4,b.shadow.normalBias=.02,b.shadow.radius=2.5,i.add(b,b.target);let E=new ho(...t.back);E.position.set(13,10,-16),i.add(E);let P=!1,w=_m(i,t),A=Mm(i,t),I=wm(i,r.material.map,t),D=(C,L,k,N,J,G)=>{A(L,J,G),i.fog.density=t.fog[1]*(J?.42:1);let Q=w(C,L,k,N);m.forEach(Y=>Y.visible=!Q),p.material.map.offset.x=L*.035%1};return D.leaves=I,[b,function(L){let k=L.mode==="replay",N=L.netHit,J=N?k?L.elapsed*.76-(L.history.at(-1).t-L.history[0].t)-N.t:L.elapsed-N.t:-1,G=(k||L.mode==="goal")&&J>=0&&J<1.1;if(!G&&!P)return;let Q=h.attributes.position;if(!G)Q.array.set(l);else{let Y=L.dir[L.winnerGoal];for(let tt=0;tt<l.length;tt+=3){let ut=Y*l[tt]-52.5;if(ut<.05)continue;let wt=Math.hypot(l[tt+1]-N.y,l[tt+2]-N.z),Nt=J-wt*.041,_t=Nt>0?Math.exp(-Nt*4.8-wt*1.1)*Math.sin(Nt*21)*Math.min(1,ut*.69):0;Q.array[tt]=l[tt]+Y*.72*_t}}P=G,Q.needsUpdate=!0},D]}function x_(i,t,e){let n=gm(i),s=new Ie,r=new Tt("white"),o=fs(128,128,m=>{let x=m.createRadialGradient(64,64,0,64,64,64);x.addColorStop(0,"#000812cc"),x.addColorStop(.5,"#00081266"),x.addColorStop(1,"#00081200"),m.fillStyle=x,m.fillRect(0,0,128,128)}),a=new Cn(new $e(1,1).rotateX(-wn/2),Wn(16777215,{transparent:!0,map:o,depthWrite:!1,opacity:.6}),200),l=new Cn(a.geometry,Wn(16777215,{transparent:!0,map:o,depthWrite:!1,opacity:.3}),120);l.count=0,l.frustumCulled=!1,l.renderOrder=2,i.add(l);let c=[[1,-1],[-1,1],[1,1],[-1,-1]].map(([m,x])=>[m*68,x*50]);a.frustumCulled=!1,a.instanceMatrix.setUsage(wu),a.renderOrder=2,i.add(a);let u=_i(i,new $e(134,92).rotateX(-wn/2),new ua({color:"#00140f",opacity:e.shadow}),0,.012,0);u.receiveShadow=!0,u.renderOrder=1,u.material.depthWrite=!1;function h(m,x,g,d,M,y=0){a.count>=200||(s.position.set(m,x,g),s.rotation.set(0,y,0),s.scale.set(d,1,M),s.updateMatrix(),a.setMatrixAt(a.count++,s.matrix))}let f=vi(),p=vi(...e.sun[2]);return(m,x,g,d,M,y,v,S,b,E)=>{a.count=l.count=0;let P=y>0;if(t.castShadow=P,u.visible=P,P){let A=Math.max(5,Math.min(34,b)),I=t.shadow.camera,D=A/128;I.right!==A&&(I.left=I.bottom=-A,I.right=I.top=A,I.updateProjectionMatrix()),f.set(Math.round(S[0]/D)*D,0,Math.round(S[2]/D)*D),t.target.position.copy(f),t.position.copy(f).add(p),t.target.updateMatrixWorld()}n.draw(m,x,g,d,M,y,v,E,(A,I)=>{let[D,C,L]=I.center,k=1+Math.max(0,C-.9);if(h(D,.016,L,(P?.8:1.1)*k,(P?.8:.9)*k),e.lamp===1)for(let N=0;N<(P?3:4)&&l.count<120;N++){let[J,G]=c[N],Q=D-J,Y=L-G,tt=Math.hypot(Q,Y),ut=1.1+tt*.026;s.position.set(D+Q/tt*ut*.5,.015,L+Y/tt*ut*.5),s.rotation.set(0,Math.atan2(-Y,Q),0),s.scale.set(ut*1.35,1,.72),s.updateMatrix(),l.setMatrixAt(l.count++,s.matrix)}else P||h(D+.49,.014,L-.31,1.9,.6,.55);for(let N of I.feet)N[1]<.3&&h(N[0],.018,N[2],.36,.46,A.rot)});let w=.36+Math.min(.6,d.y*.14);h(d.x,.022,d.z,w,w),a.instanceMatrix.needsUpdate=l.instanceMatrix.needsUpdate=!0}}var vr;function Rm(i,{stadium:t=0,time:e=0}={}){vm(t);let n=xr[e]||xr[0],s=Me;vr||=new Zc({canvas:i,antialias:!0,powerPreference:"high-performance",alpha:!1});let r=new nr,o=new fn(42,1,.06,1400),[a,l,c]=g_(r,n);vr.shadowMap.enabled=!0,vr.shadowMap.type=$l;let u=Sm(vr,n),h,f=x_(r,a,n),p=qp(),m=new dn;p.castShadow=!0,r.add(p,m),_i(m,new Ye(.076,.076,.014,40),new Bn({color:"#ffbe24",metalness:.4,roughness:.32}));for(let Y of[-1,1]){let tt=fs(128,128,ut=>{ut.fillStyle=Y==1?"#ffde52":"#fdb635",ut.fillRect(0,0,128,128),ut.strokeStyle="#97571b",ut.lineWidth=5,ut.beginPath(),ut.arc(64,64,58,0,yi),ut.stroke(),ut.fillStyle="#92591a",ut.font="bold 69px Arial",ut.textAlign="center",ut.fillText(Y==1?"T":"C",64,89)});_i(m,new Pi(.076,40),Wn("white",{map:tt}),0,Y*.008,0).rotation.x=-Y*wn/2}let x=_i(r,new Rs(.205,.31,4),Wn(13500160));x.rotation.x=wn;let g=_i(r,new Rs(.13,.2,4),Wn(16777215));g.rotation.x=wn;let d=_i(r,new lo(.48,.53,40),Wn(13696784,{transparent:!0,opacity:.84}));d.rotation.x=-wn/2;let M=new Cn(new pi(.07,10,8),Wn(16777215,{transparent:!0,opacity:.85}),26);M.frustumCulled=!1;let y=new ce(new lo(.2,.27,32),Wn(13500160,{side:xe,transparent:!0,depthTest:!1}));y.rotation.y=wn/2,r.add(M,y);let v=new ie,S=Am(),b=-1,E=0,P="",w=vi(),A="",I=null,D=null,C=[0,0,0],L=Y=>{b!==Y&&S.reset(),b=Y;let tt=[innerWidth,innerHeight,Y,S.scale].join();P!=tt&&(P=tt,vr.setPixelRatio(Math.min(devicePixelRatio,[.75,1.25,2][Y])*S.scale),vr.setSize(innerWidth,innerHeight,!1),i.style.filter=Y===1?"contrast(1.05) saturate(1.07)":"",o.aspect=innerWidth/innerHeight)};function k(Y,tt,ut){let wt=performance.now();S.add(wt-E),E=wt,L(ut.quality);let{people:Nt,orb:_t,selected:rt,mode:j,time:gt,elapsed:ct}=Y,xt=j==="intro",Pt=j==="pens",Kt,U,jt=38,Lt=Math.max(1,1.38/o.aspect);m.visible=!1;let vt=xt&&ct>=12.5&&ct<14.5;vt&&!h&&(h=Xp(),r.add(h)),h&&(h.visible=vt),x.visible=d.visible=!xt&&!Pt&&!["goal","replay","close"].includes(j),p.position.set(_t.x,_t.y,_t.z+(xt&&ct>=4.2&&ct<12.5?1.32:0)),p.quaternion.set(_t.qx,_t.qy,_t.qz,_t.qw).normalize();let ht=xt||Pt||j==="goal"||Y.held?1:ut.cam===3?1.06:1.26;if(p.scale.setScalar(ht),p.position.y+=(ht-1)*.115,l(Y),xt&&ct<2.5){let T=ct/2.5,_=.5+T*.36,z=246-62*T;U=[Eo(_)*z,44+T*40,Co(_)*z],Kt=[0,20-T*14,0],jt=50}else if(xt&&ct<4.2){let T=ct*.19-.8;U=[Eo(T)*58,32-ct*3.2,Co(T)*49],Kt=[0,5-ct,0],jt=62}else if(xt&&ct<7.7)U=[2.6-(ct-4.2)*.7,1.18,Nt[22].z+5.25*Lt],Kt=[0,1.06,Nt[22].z],jt=36;else if(xt&&ct<12.5){let T=Math.min(1,Math.max(0,(ct-9)/1.8)),_=1.255+T*(1-T)*5.35;m.visible=ct<11.95,m.position.set(-.335,_,.429),m.rotation.x=wn*(T*10+Y.first*T)+.37;let z=Math.sin(Math.max(0,Math.min(1,(ct-8.55)/3.3))*wn);U=[-.89+.68*z+.12*(ct-8),1.62+.72*z,(4.55-2.95*z)*Lt],Kt=[-.21,_-.12,.36],jt=34}else if(vt){let T=Y.dir[Y.first],_=(ct-12.5)/2;U=[T*(.57-.56*_),.147+.108*_,(1.02+.31*_)*Lt],Kt=[-.16*T,.15+.046*_,0],jt=31}else if(j==="replay"){let T=Y.dir[Y.winnerGoal],_=52.5-T*_t.x;U=[T*59,5+Math.min(7,_*.32),T*11.5],Kt=[_t.x*.8+52.5*T*.2,1.1,_t.z*.82],jt=49}else if(Pt)U=[28,4.4,1.35],Kt=[51,1.05,0],jt=28;else{let T=[.74,1,1.32,.56][ut.cam]*Math.min(1.7,Lt),_=Math.max(-46,Math.min(46,_t.x*.94+(Y.owner?.vx??_t.vx)*.26)),z=_t.z*.95+(Y.owner?.vz??_t.vz)*.16,W=vi(_,0,z);A!==j&&!(A==="restart"&&j==="play")&&w.copy(W),w.lerp(W,1-Math.exp(-tt*5));let et=xt?Math.min(1,(14.5-ct)/2):0;if(U=[w.x*.87,17.5*T+et*11,w.z+21*T+et*13],Kt=[w.x,0,w.z],jt=40,ut.cam===3&&!xt&&(w.x=Math.min(_t.x+3.4,Math.max(_t.x-3.4,w.x)),w.z=Math.min(_t.z+2.5,Math.max(_t.z-2.5,w.z)),U=[w.x*.98,5.25,w.z+10.2*Lt],Kt=[w.x,.73,w.z],jt=47),j==="goal"){let X=Y.star,ft=Y.joy,at=ct<2.3?ft.face:(ft.side>0?0:wn)+Y.dir[X.team]*-.3+(ct<4.7?0:(ct-4.7)*.22),St=Math.max(0,ct-4.7),nt=ct<2.3?5.6:ct<4.7?6.2-(ct-2.3)*.3:6.6+St*1.3,lt=[Eo(at),Co(at)],dt=ct<2.3?1.5:0,Dt=[X.x,1.05+.35*(ct<2.3),X.z];A!==j&&(D=null),D=D&&ct>=.05&&ct<2.3==D.e<2.3&&ct<4.7==D.e<4.7?{e:ct,at:D.at.map((Ct,pt)=>Ct+(Dt[pt]-Ct)*(1-Math.exp(-tt*9)))}:{e:ct,at:Dt},U=[D.at[0]+(lt[0]*nt-lt[1]*dt)*Lt,1.35+St*1.9,D.at[2]+(lt[1]*nt+lt[0]*dt)*Lt],Kt=[D.at[0],1.02,D.at[2]],jt=ct<2.3?27:ct<4.7?28:34}}if(j==="close"){let T=Y.scene0,_=Y.after==="end"?7.2:5,z=(Dt,Ct)=>{let pt=Math.max(0,Math.min(1,(ct-Dt)/(Ct-Dt)));return pt*pt*pt*(pt*(pt*6-15)+10)};if(A!==j||!I){let Dt=Vt=>[T.x+Eo(Vt)*8.5*Lt,T.z+Co(Vt)*10*Lt],Ct=Vt=>{let[B,yt]=Dt(Vt);return Math.abs(yt)>38||Math.abs(B)>57?-1:Math.min(5,...Y.people.map(F=>Math.hypot(F.x-B,F.z-yt)))},pt=[.5,-.4,1.1,-1,1.7,-1.7].reduce((Vt,B)=>Ct(B)>Ct(Vt)+.3?B:Vt);I={eye:o.position.toArray(),look:[...C],fov:o.fov,turn:pt}}let W=z(.25,1.9),et=z(Y.after==="end"?2.9:2,_),X=I.turn-ct*.09,ft=Y.star?[Y.star.x,1.2,Y.star.z]:[T.x,1.2,T.z-2],at=[T.x+Eo(X)*8.5*Lt,1.35,Math.max(-39,Math.min(39,T.z+Co(X)*10*Lt))],St=Y.after==="end"?[T.x*.3,92,165]:[T.x*.55,25,Math.min(56,T.z*.5+33)],nt=(Dt,Ct,pt)=>Dt.map((Vt,B)=>Vt+(Ct[B]-Vt)*pt),lt=nt(I.eye,at,W),dt=Y.after==="end";U=nt(lt,St,et),dt&&(U[2]=lt[2]+(St[2]-lt[2])*et**3.6),Kt=nt(nt(I.look,ft,W),dt?[T.x*.3,0,-34]:[T.x*.4,0,T.z*.3-4],et),jt=I.fov+(42-I.fov)*W+8*et}else I=null;C=Kt;let re=j==="restart"?Y.fk:null,Ut=re&&Y.last===0&&re.t===null;if(M.visible=y.visible=!!Ut,re){let T=Y.dir[Y.last],_=T*52.5-_t.x,z=-_t.z*.8,W=Math.hypot(_,z),et=_/W,X=z/W;if(U=[_t.x-et*7.4*Lt-X*1.5,2.75,_t.z-X*7.4*Lt+et*1.5],Kt=[_t.x+et*12,1.2,_t.z+X*12],jt=40,x.visible=d.visible=!1,Ut){let ft=Math.floor(re.path.length*(re.pen?.5:.72));for(let at=0;at<26;at++){let St=re.path[Math.floor((at+1)/26*ft)]||re.path[0],nt=1-at/34;M.setMatrixAt(at,v.makeScale(nt,nt,nt).setPosition(...St))}M.instanceMatrix.needsUpdate=!0,y.position.set(T*52.4,re.y,re.z)}}if(j==="foul"){let{p:T,q:_,card:z}=Y.offence,W=z&&ct>1.1?Nt[22]:_,et=z&&ct>1.1?5.6:7.5,X=z&&ct>1.1?[(W.x+T.x)/2,1.25,(W.z+T.z)/2]:[(W.x+T.x)/2,.75,(W.z+T.z)/2],ft=T.x-W.x,at=T.z-W.z,St=Math.hypot(ft,at)||1,nt=-at/St||0,lt=ft/St||1,dt=lt<0?-1:1;U=[X[0]+nt*dt*et*Lt,z&&ct>1.1?1.75:2.3,X[2]+lt*dt*et*Lt],Kt=X,jt=34,x.visible=d.visible=!1}(re||["foul","goal","replay"].includes(j))&&(U[0]=Math.max(-58.6,Math.min(58.6,U[0])),U[2]=Math.max(-39.6,Math.min(39.6,U[2]))),xt&&ct>=12.5&&(m.visible=!1),x.scale.setScalar(ut.cam===3?.64:1),x.position.set(rt.x,ut.cam===3?2.16:2.4,rt.z),d.position.set(rt.x,.024,rt.z);let Zt=x.visible&&Y.upcoming();g.visible=!!Zt,Zt&&g.position.set(Zt.x,2.3,Zt.z),o.position.set(...U),o.fov=jt;let Pe=xt&&ct<2.5||U[1]>32;o.near=Pe?2:.06,c(Y,gt,tt,ut.quality,Pe,U),c.leaves(o,Kt,gt,U[1]<3.4&&!vt?ut.quality:0),o.updateProjectionMatrix(),o.lookAt(...Kt);let K=Math.hypot(U[0]-Kt[0],U[1]-Kt[1],U[2]-Kt[2]);if(f(Nt,gt,j==="replay"?tt*.76:tt,p.position,o,ut.quality,vr.domElement.height,Kt,K*Math.tan(jt*wn/360)*o.aspect*1.15+2,{live:j==="play"||j==="restart"||j==="foul"||j==="replay"||Pt,owner:j==="play"?Y.owner:null,speed:Math.hypot(_t.vx,_t.vz),gaze:!(xt&&ct<7.7)}),m.visible&&Nt[22].palm){let T=Nt[22].palm,_=Math.max(0,1-Math.abs(ct-9.9)/.9);m.position.lerp(vi(T.x,T.y+.04,T.z),1-Math.min(1,_*4))}if(Y.held?.grip&&Y.held.holding){let T=Y.held,[_,z]=T.grip,W=T.send&&T.send.kind!=="punt",et=T.send?T.send.t/T.send.T:0,X=W?Math.min(1,et*3.5):0,ft=Eo(T.rot),at=Co(T.rot),St=_[1]<.7&&!T.send;if(!(T.send?.kind==="punt"&&et>.5)){let nt=St?.03:T.send?.kind==="punt"?.02:-.05,lt=[0,1,2].map(dt=>(_[dt]+z[dt])/2+(z[dt]-(_[dt]+z[dt])/2)*X);p.position.set(lt[0]+ft*(nt+.13*X),Math.max(.12,lt[1]+.03*X),lt[2]+at*(nt+.13*X))}}u(r,o,ut.quality>1),A=j}let N=new va,J=new Un(vi(0,1,0),0),G=vi(),Q=(Y,tt,ut)=>(N.setFromCamera({x:Y*2-1,y:1-tt*2},o),N.ray.intersectPlane(ut,G)?{x:G.x,y:G.y,z:G.z}:null);return k.point=(Y,tt)=>Q(Y,tt,J),k.goal=(Y,tt,ut)=>Q(Y,tt,new Un(vi(1,0,0),-ut)),k.camera=o,k.place=t+"/"+e,k.dispose=()=>{r.traverse(Y=>{Y.geometry?.dispose(),Y.isInstancedMesh&&Y.dispose();for(let tt of[Y.material].flat())tt&&(tt.map&&tt.map!==Cm&&tt.map.dispose(),tt.dispose())}),a.shadow.map?.dispose(),u.dispose()},k}var Im={a:"#efb78d",b:"#e3b18a",c:"#d99b6f",d:"#c7875a",e:"#ba7451",f:"#8e553d",g:"#824932",h:"#663d2d"},Pm={k:"#15161a",d:"#2e2119",b:"#4a3222",l:"#75482f",y:"#b98d55"},v_={s:"short02",m:"short04",t:"short01",c:"afro01",z:"buzz"},y_=`
Donnarumma a d m 5 196|Dimarco a b s 5 175|Bastoni a b s 3 190|Calafiori a b t 5 188 1|Palestra a b m 1 186 2|Tonali a d t 4 181 1|Ricci a b s 2 175|Barella a d s 3 172 1|Cambiaghi a b s 2 175 2|Scamacca a d s 6 195|Zaniolo a b s 5 190 1
Carnesecchi a l m 3 191|Vicario a b s 6 194|Ahanor g k z 0 184 1|Gatti a b s 5 190|Ghilardi a b m 1 189|Kayode g k z 1 179 2|Scalvini a b m 1 194|Doumbia g k z 1 187|Fagioli a b m 2 178|Frattesi a d s 5 178 1|Pisilli a b m 1 180|Ciss\xE9 g k z 0 180 1|P. Esposito a d s 3 191|S. Esposito a d s 4 185|Koleosho g k c 0 178 2|Liberali a b m 0 176|Vergara a d s 2 178
Maignan h k z 6 191|Truffert a b s 1 176 1|Upamecano h k z 3 186 1|Konat\xE9 h k z 4 194 1|Gusto f k z 2 179 1|Camavinga h k c 1 182 1|Tchouam\xE9ni h k z 3 188|Cherki d d s 4 177|Barcola f k c 1 182 3|Mbapp\xE9 f k z 1 178 4|Olise e d c 1 184 1
Risser a b s 1 193|Restes a b s 1 185|Diouf h k z 1 187|Jacquet g k z 1 188|Kalulu g k z 3 184 1|Yoro g k z 1 190 1|Da Cunha a d s 4 178|Rabiot a b t 3 191|Za\xEFre-Emery g k z 1 178 1|Dou\xE9 g k c 1 181 2|Thuram g k z 3 192 2|Pagis a b s 2 180
Unai Sim\xF3n a d s 4 190|Cucurella a b c 5 173|Cubars\xED a b m 0 184|Huijsen a l m 0 197|Porro a d s 4 176 1|Pedri a d m 2 174|Zubimendi a b s 3 181|Fabi\xE1n Ruiz a b s 3 189|N. Williams g y c 1 181 3|Oyarzabal a b s 4 181|Yamal e k c 0 180 2
Raya a d s 5 183|Joan Garcia a b s 2 191|Valles a b s 4 192|Laporte a b s 5 189|Pubill a b s 2 190 1|J. Ram\xF3n a b s 1 196|Grimaldo a d s 5 171|Merino a b s 5 189|Ferm\xEDn a l m 0 174 1|Baena a b s 3 174|Barrios a d s 1 181|Roca a b s 2 184|Ferran Torres a d s 4 184 1|R. Fern\xE1ndez a d s 2 186|Barrenetxea a b s 2 177 1|Yeremy Pino c k c 1 172 2
Ter Stegen a y s 3 187|Mittelst\xE4dt a l s 3 180|Schlotterbeck a y m 2 191|Tah h k z 5 195|Baku g k z 3 176 1|Pavlovi\u0107 a b m 1 188|Kimmich a b s 4 177|Wirtz a l m 1 177 1|El Mala d k c 0 187 2|F\xFCllkrug a y s 6 189|Havertz a b s 2 193
N\xFCbel a b s 3 193|Urbig a l s 1 191|Brown e k z 1 180 2|Jeltsch a l m 0 188|Thiaw f k z 3 194 1|Treu a l s 1 173|Bischof a l m 0 183|Gruda a d m 1 178 1|Karl a b m 0 168 1|Nmecha g k z 3 190|Scherhant g k z 1 183 2|Ebnoutalib d k s 2 188
Caprile a d s 3 191|Mina g k z 1 195|Obert a b s 1 187|Sugawara b k m 0 179 1|Adopo h k z 1 187|Winks a b s 2 178|Fazzini a b m 1 178|Maldini a b s 3 188|Kevin Carlos g k z 1 187|Fadera h k z 1 183 2|Radunovi\u0107 a b s 4 194|Z\xE9 Pedro a d s 3 184|J. Rodr\xEDguez a d s 2 185|Kofler a l s 1 185|Aurelio a d s 3 184 1|Deiola a b s 5 190|Gagliardini a b s 5 188|Liteta g k z 0 180|Felici a b m 2 178 1|Ciervo a d s 1 178 1|Nzola h k z 2 185|Trepy g k z 0 182 1|Mendy h k z 0 185
Provedel a d s 5 194|Akanji f k z 3 188 1|Spence g k z 2 184 3|\xC7alhano\u011Flu a d s 4 178|Zieli\u0144ski a b s 2 180|L. Mart\xEDnez b k s 4 174 1|J. Mart\xEDnez a b s 3 191|Di Gennaro a b s 4 187|Stones a b s 3 188|Pavard a d c 3 186|Bisseck g k z 2 196 1|C. Augusto a b s 4 184 1|A. Stankovi\u0107 a b m 1 186|Su\u010Di\u0107 a b s 1 185|C. Jones e k z 2 185|Mkhitaryan a d s 5 177|L. Henrique d k s 1 182 2|Bonny g k z 1 189 1
Bartesaghi a b m 0 193 1|S. Pavlovi\u0107 a d s 3 194|Gabbia a b s 4 185|Saelemaekers a b s 3 180 1|Modri\u0107 a l t 1 172|Jashari a d s 2 181|Moreira f k c 1 179 3|G. Ramos a d s 3 185|Pulisic a b s 3 178 2|P. Terracciano a d s 5 193|Torriani a b m 0 191|Estupi\xF1\xE1n f k z 2 175 2|De Winter c k m 1 191|Tomori g k z 2 185 2|Gila a b s 3 185 1|F. Terracciano a b m 1 186|Loftus-Cheek g k z 2 191 1|Musah g k c 1 178 1|Comotto a b m 0 180|Hutchinson g k c 1 174 2|Chukwueze h k z 1 172 3|Camarda a b m 0 184
Cambiaso a b s 2 182 1|Bremer f k z 3 188 1|Lucum\xED f k z 2 187|K. Thuram g k z 2 192 1|Locatelli a b s 4 185|McKennie f k z 3 183|Y\u0131ld\u0131z a b m 1 185 1|Woltemade a l m 1 198|F. Concei\xE7\xE3o b d s 2 170 2|Grabara a b s 3 195|Pinsoglio a d s 4 194|\xC7elik a d s 4 180|Kelly f k z 2 190 1|Rugani a b s 3 190|Cabal b d s 1 186 1|Koopmeiners a l s 2 184|D. Luiz d k s 3 175|P. M. Sarr h k z 1 185 1|Alajbegovi\u0107 a b m 0 184 1|Boga g k z 2 172 2|Zhegrova a d s 3 181 1|N. Gonz\xE1lez b d s 4 180 1|Kolo Muani h k z 2 187 2|Milik a b s 3 186
Courtois a b s 4 200|Milit\xE3o e k z 3 186 2|Alexander-Arnold e k z 3 180 1|Bellingham e k z 2 186 1|Vin\xEDcius Jr g k z 1 176 4|Valverde a b s 2 182 2|Lunin a l s 1 191|Asencio b d s 2 184 1|R\xFCdiger h k z 3 190 2|Carreras a b s 1 186 1|F. Mendy g k z 3 180 2|Dumfries f k z 2 188 2|G\xFCler a b m 0 175|B. Silva a d s 4 173|Pitarch a d m 0 180|B. D\xEDaz c k s 3 171 1|Rodrygo e k z 1 174 2|Diomande g k z 0 180 3|Endrick f k z 0 173 2|C. Esp\xED a b s 0 194
Balde f k z 1 175 3|E. Garc\xEDa a b s 3 182|Kound\xE9 f k t 2 180 2|Rodri a b s 3 191|F. de Jong a y s 1 180|Raphinha c d s 3 176 2|G. Jesus e k z 3 175 1|Szcz\u0119sny a b s 4 196|Livakovi\u0107 a d s 4 188|Cancelo c d s 4 182 1|Espart a b m 0 181|Christensen a y s 2 187|G. Mart\xEDn a b s 2 186|Gavi a b m 0 173|Olmo a b s 3 179|Bernal a b m 0 191|Gordon a y s 1 183 3|Adeyemi e k z 1 180 4|Bardghji c k s 0 178 1
A\xEFt-Nouri c k c 3 180 2|Gu\xE9hi g k z 1 182 1|R. Dias a d s 4 187|M. Nunes d k s 3 183 2|E. Fern\xE1ndez a b s 3 178|Anderson a b s 1 179|Doku g k z 1 173 3|Haaland a y t 1 195 3|Foden a b s 1 171 1|Rulli a b s 4 189|Bettinelli a b s 4 193|Gvardiol a d s 4 185 1|Khusanov b k s 0 186 3|V. Reis f k z 0 186|R. Lewis b k s 0 170|O'Reilly e k c 1 193 1|Kova\u010Di\u0107 a l s 2 177|Bouaddi d k c 0 185|Semenyo h k z 1 185 2|I. Ndiaye g k z 1 180 1
Neuer a y s 1 193|A. Davies h k z 1 183 4|Laimer a l s 2 180 1|Musiala e k s 0 184 1|L. D\xEDaz d k s 1 178 2|Kane a l s 4 188|Ulreich a b s 4 192|Kim Min-jae b k s 0 190 2|It\u014D b k s 1 188|Stani\u0161i\u0107 a b s 1 187|Boey h k z 1 178 1|Saibari d k s 2 185 1|B. Ndiaye h k z 0 186|Gnabry e k z 3 176 1`,__=new Map(y_.trim().split(/[|\n]/).map(i=>{let[,t,e,n,s,r,o,a]=i.match(/^(.+) ([a-h]) ([kdbly]) ([smtcz]) (\d) (\d+)(?: (\d))?$/);return[t,{tone:e,skin:Im[e],hair:Pm[n],cut:v_[s],beard:+r/9,height:+o,pace:+(a||0)}]}));function Dm(i){return __.get(i)||{tone:"b",skin:Im.b,hair:Pm.d,cut:"short02",beard:.1,height:183,pace:0}}var{sin:zm,cos:Lm,min:Io,max:hf,hypot:Bs,abs:b_,PI:ch,atan2:uf}=Math,Ro=(i,t,e)=>hf(t,Io(e,i)),yr=["slide","plane","cartwheel","flip","spin","dance","chicken","ear","shush","heart","sky","badge"],M_={cartwheel:[2.43,2.88],spring:[1.07,4.56],backflip:[1.27,-.8],jump:[1.57,0],dance:[4.13,0],chicken:[2.27,0]},Um=6.4,S_=i=>[...i].reduce((t,e)=>t*31+e.charCodeAt(0)>>>0,7);function w_(i,t,e){let n=yr[S_(i.player.name)%yr.length],s=e()<.55&&n!==t?n:yr[Math.floor(e()*yr.length)];return s===t&&(s=yr[(yr.indexOf(s)+5)%yr.length]),s==="flip"&&i.scale>1.03?"slide":s}function Fm(i,t,e){let n=i.dir[t.team],s=Math.sign(t.z||1),r=29-b_(t.z),o=n*(r<7?34:44),a=s*28.5;i.joy={style:w_(t,i.lastJoy,e),x:o,z:a,face:uf(o-t.x,a-t.z),side:s,act:0,at:0,turn:0},i.lastJoy=i.joy.style}var lf=(i,t,e=!1,n=!1)=>i.show={name:t,t:0,mirror:e,loop:n};function cf(i,t){let[e,n]=M_[i.show.name],s=n/e;return i.show.t+=t,i.vx=i.vz=0,i.x=Ro(i.x+zm(i.rot)*s*t,-51,51),i.z=Ro(i.z+Lm(i.rot)*s*t,-33,33),i.show.t<e?!1:(i.show=null,!0)}var _r=(i,t,e)=>{let n=t-i.rot;i.rot+=uf(zm(n),Lm(n))*Io(1,e*7)};function T_(i,t,e){let n=i.joy,s=i.elapsed,r=n.side>0?0:ch,o=h=>i.walk(t,n.x-t.x,n.z-t.z,Io(h,Bs(n.x-t.x,n.z-t.z)*2),e),a=()=>i.walk(t,0,0,0,e),l=()=>(n.act+=1,n.at=s),c=s-n.at,u=Bs(n.x-t.x,n.z-t.z);if(n.act===0){o({slide:7.6,flip:6.4,plane:6.2}[n.style]||5.8),t.mood=n.style==="plane"?"plane":{ear:"point",shush:"point",sky:"arms",badge:"badge",slide:"wide"}[n.style]||"pump",(s>({slide:1.25,plane:3,flip:.9,cartwheel:.9}[n.style]||1.45)||u<1.5)&&l();return}if(n.style==="slide"){t.mood=c<2.7?"wide":"fists",t.knee=c<3.1?1:0;let h=Bs(t.vx,t.vz),f=hf(0,h-(c<.15?0:4.6*e));h>.01&&(t.vx*=f/h,t.vz*=f/h),t.x=Ro(t.x+t.vx*e,-51.5,51.5),t.z=Ro(t.z+t.vz*e,-33.4,33.4)}else if(n.style==="plane")a(),_r(t,r,e),t.mood="wide";else if(n.style==="cartwheel"||n.style==="flip"){let h=n.style==="flip"?["spring","backflip"]:["cartwheel"];n.act<=h.length?(t.show||lf(t,h[n.act-1]),t.mood=null,cf(t,e)&&l()):(a(),_r(t,r,e),t.mood=n.style==="flip"?"arms":"fists")}else if(n.style==="spin")if(n.act===1)a(),_r(t,r+ch,e),t.mood=null,c>.45&&l();else if(n.act===2){t.show||lf(t,"jump");let h=Ro((t.show.t-.5)/.5,0,1);t.rot=r+ch+ch*h*h*(3-2*h),t.show.t>1.02&&(t.mood="wide"),cf(t,e)&&l()}else a(),t.mood="wide";else n.style==="dance"||n.style==="chicken"?(a(),t.mood=null,_r(t,r,e),c>.35&&(t.show||lf(t,n.style),cf(t,e))):(c<2.6?i.walk(t,i.dir[t.team]*.2,n.side,1.1,e):a(),_r(t,r,e),t.mood=n.style)}function Nm(i,t){let e=i.star,n=i.elapsed,s=i.joy,r=s.style==="dance"||s.style==="chicken";T_(i,e,t);let o=i.teams[e.team].filter(l=>l.idx&&l!==e&&!l.off).sort((l,c)=>(l.joy??=Bs(l.x-e.x,l.z-e.z))-(c.joy??=Bs(c.x-e.x,c.z-e.z))),a=e.show&&!r?3:e.knee?1.5:r?1.7:s.act===0?1.2:.95;o.forEach((l,c)=>{let u=Bs(e.x-l.x,e.z-l.z),h=.12+l.idx*5%7*.09;if(r&&c<3&&s.act>0){let m=e.x+[1.35,-1.35,2.7][c],x=m-l.x,g=e.z-l.z,d=Bs(x,g);d>.35?(i.walk(l,x,g,Io(6.4,d*3),t),l.mood=null,l.show=null):(i.walk(l,0,0,0,t),_r(l,e.rot,t),l.show=e.show?{...e.show}:null);return}let f=c<6?a:a+1.1+c%3*.5,p=u<f+.45;i.walk(l,e.x-l.x,e.z-l.z,n<h?0:Io(7.5,hf(0,u-f)*3),t),p?(_r(l,uf(e.x-l.x,e.z-l.z),t),l.mood=c<6&&!e.show&&!e.knee?"hug":["clap","fists","arms"][l.idx%3],s.act>0&&l.jump<=0&&(i.time*2.3+c%2*.12)%1<t*2.4&&(l.jump=.001,l.vy=1.9)):l.mood=n<h?null:["arms","point","fists","pump"][l.idx%4]});for(let l of i.all){if(l===e||l.off||l.team===e.team&&l.idx)continue;let c=.15+l.idx*7%5*.12;if(l.team===e.team){let u=i.dir[l.team];n<2.6?i.walk(l,u,.1,n<c?0:5.2,t):i.walk(l,0,0,0,t),l.mood=n<c?null:n<2.6?"arms":"sky",l.knee=n>2.9&&n<5?1:0;continue}A_(i,l,n-c,t)}i.all.forEach(l=>i.timers(l,t))}function A_(i,t,e,n){let s=t.idx?(t.idx*5+1)%6:6;if(t.sad=Ro(e*1.4,0,1),s===0||s===6){t.knee=e>.45&&e<(s?3.4:4.2)?1:0,t.mood=e<.4?null:e<3?s?"knees":"face":"hips",i.walk(t,0,0,0,n);return}t.mood=e<.3?null:[0,"head","hips","face","wide","hips"][s],s===4&&e>1.4&&(t.mood="head"),e>1.6&&s!==2?(e>2.4&&(t.mood=s===5?"hips":null),i.walk(t,-i.dir[t.team]*.8-t.x*.02,-t.z*.05,1.05+s*.06,n)):i.walk(t,0,0,0,n)}function km(i,t,e,n){if(!(e<.4))if(t.team===i.winner)t.mood=t===i.star?"arms":["arms","fists","hug","clap","pump"][t.idx%5],t.idx%2&&Bs(t.vx,t.vz)<1&&t.jump<=0&&(i.time*2.2+t.idx*.13)%1<n*2.3&&(t.jump=.001,t.vy=2);else{t.sad=Io(1,t.sad+n*1.6);let s=t.idx%4;t.mood=["face","head","hips",null][s],t.knee=s===0&&e>.8?1:0}}var{abs:le,min:Ft,max:Gt,sin:Ce,cos:ze,hypot:kt,PI:vn}=Math,E_=2*vn,qt=()=>Math.random(),Rt=(i,t,e)=>Gt(t,Ft(e,i)),ne=(i,t)=>kt(i.x-t.x,i.z-t.z),Bm=i=>({...Je[i],list:Je[i].list.slice(),out:[],shape:Uo(Je[i].form)});function C_(i,t,e){return t?i:{shirt:e?"#ff7b12":"#25cc92",trim:"#13223f",socks:"#13223f",shorts:"#13223f",light:!0}}var La=()=>({x:0,z:0,vx:0,vz:0,rot:0,pace:0,step:0,kick:0,jump:0,dive:0,cool:0,energy:1,cheer:0,sad:0,act:"",windup:null,touch:0,touchFoot:1,touchDelay:0,turn:0,stride:0,lateral:0,vy:0,slide:0,fall:0,fallDir:0,stumble:0,lunge:0,duel:0,hands:null,holding:!1,floor:0,mood:null,show:null,knee:0,send:null,facing:null,wall:!1,card:""}),Om=1.15,Gm=2.1,ff=.62,R_=.52,fh=["Pareggio valido","Supplementari e rigori","Subito rigori","Golden gol","Silver gol","Solo rigori","Chi segna vince"],za=[45,90,105,120],hh={lunge:0,duel:0,hands:null,holding:!1,floor:0,mood:null,moodEnd:0,show:null,knee:0,send:null,joy:void 0},We=i=>i.slide>0||i.fall>0;function Vm(i,t){let e=Dm(t.name);i.player=t,i.number=t.n,i.look=e,i.skin=e.skin,i.hair=e.hair,i.scale=e.height/183,i.mass=.8+(e.height-170)*.012+(t.r[0]==="D"?.08:0),i.top=7.75+(t.v-80)*.035+e.pace*.28}var I_=i=>({...La(),team:2,idx:22+i,ref:i,skin:["","#c7875a","#8e553d","#e3b18a"][i],hair:["","#342726","#15151b","#7b624a"][i],scale:i===2?.985:1,boot:"#161923",kit:{shirt:"#fff037",trim:"#202531",shorts:"#141823",socks:"#161b2b"}}),xn=(i,t,e)=>i.reduce((n,s)=>s!==e&&(!n||ne(s,t)<ne(n,t))?s:n,null),df=[[-52,-46],[-42,-43.5],[-34,-39],[-25,-35.5],[-12,-30],[5,-23],[30,-12],[52,-6]],P_=i=>{let t=Gt(1,df.findIndex(([o])=>i<=o)),[e,n]=df[t-1],[s,r]=df[t];return n+(r-n)*Rt((i-e)/(s-e),0,1)},pf=(i,t,e)=>{let n=e.x-t.x,s=e.z-t.z,r=Rt(((i.x-t.x)*n+(i.z-t.z)*s)/(n*n+s*s||1),0,1);return kt(t.x+n*r-i.x,t.z+s*r-i.z)},uh=class{constructor(t,e,n,s,r,o){this.history=[],this.netHit=null,this.opts=n,this.notify=s,this.sfx=r,this.cup=o,this.sides=[Bm(t),Bm(e)],Object.assign(this.sides[1],Bf(this.sides[0],this.sides[1]));for(let a of this.sides)a.code==="GER"&&(a.light=!0);this.teams=this.sides.map((a,l)=>a.list.slice(0,11).map((c,u)=>{let h={...La(),team:l,idx:u,yellow:0,off:!1,kit:C_(a,u,l),captain:u==6,badge:kf(a),boot:["#ff572c","#edff3a","#f7f8ff","#111824"][u%4]};return Vm(h,c),h})),this.all=this.teams.flat(),this.refs=[1,2,3].map(I_),this.people=[...this.all,...this.refs],this.possessionId=0,this.first=qt()<.5?0:1,this.half=1,this.rule=n.rule||(o?1:0),this.stoppage=0,this.added=null,this.dir=[1,-1],this.time=0,this.minutes=0,this.score=[0,0],this.goals=[],this.stats=[0,1].map(()=>({shots:0,passes:0,pos:0,fouls:0,corners:0,cards:0})),this.orb=_o(),this.outfield=this.teams[0].slice(1),this.selected=this.teams[0][9],this.charge=0,this.last=0,this.resetField(),this.mode="intro",this.elapsed=0,this.scene(-1)}state(t){this.mode=t,this.elapsed=0,this.charge=0,this.notify(t)}stamp(){let t=za[this.half-1],e=Gt(1,Math.ceil(this.minutes));return e>t?t+"+"+(e-t):String(e)}clock(){let t=za[this.half-1],e=n=>String(Math.floor(n)).padStart(2,"0")+":"+String(Math.floor(n%1*60)).padStart(2,"0");return this.minutes>=t&&this.added!=null?[e(t),"+"+this.added,e(this.minutes-t)]:[e(this.minutes),"",""]}stoppageTime(){return this.opts.recovery===!1?0:this.half<3?Rt(Math.round(1+this.stoppage),1,9):Rt(Math.round(.4+this.stoppage*.7),1,4)}expired(){return this.added!=null&&this.minutes>=za[this.half-1]+this.added}clockRate(){let t=this.opts.duration*60/45;return(this.added!=null?Ft(1,t/Ft(8,4+t*1.5)):1)/t}timeUp(t=0){if(this.minutes<za[this.half-1]||(this.added==null&&(this.added=this.stoppageTime(),this.added&&this.sfx("board")),!this.expired()))return!1;let e=this.orb,n=this.owner,s=this.flight,r=this.final||={team:this.last,t:0,idle:0},o=this.dir[r.team];return r.t+=t,s?.type==="shot"&&s.age<2.5?!1:r.t>40||r.t>25&&o*e.x<30||this.held?!0:n?(r.idle=0,n.team!==r.team||!(o*n.x>8||o*n.x>-8&&o*n.vx>3.5)):s?.target?s.target.team!==r.team||o*s.target.x<8:(r.idle+=t,o*e.x<26||r.idle>1.6)}lastBall(){if(!this.expired()||this.elapsed<.5||this.toss||this.kind==="Rigore")return!1;let t=this.final?.team??this.last,e=this.dir[this.last]*this.orb.x>22;return!(this.last===t&&e&&["Calcio d\u2019angolo","Calcio di punizione"].includes(this.kind))}finishPeriod(){let t=this.score[0]===this.score[1],{half:e,rule:n}=this;if(e===1)return this.close("half");if(e===2&&t&&n)return this.close(n===2?"pens":"half");if(e===3&&!(n===4&&!t))return this.close("half");if(e===4&&t)return this.close("pens");this.close("end")}close(t){let e=this.mode==="pens",n=e?this.pen:this.score,s=this.orb;if(this.after=t,this.winner=t!=="end"||n[0]===n[1]?null:n[0]>n[1]?0:1,e){this.people.forEach(r=>r.hide=!1);for(let r of this.all)r!==this.striker&&r!==this.goalie&&Object.assign(r,La(),{x:14+r.idx%3*1.2,z:(r.team?1:-1)*(2+r.idx*1.1),rot:vn/2});this.refs.forEach((r,o)=>Object.assign(r,{x:36-o*4,z:9+o,rot:vn/2}))}this.scene0={x:Rt(s.x,-44,44),z:Rt(s.z,-27,27)},this.owner&&(s.vx*=.7,s.vz*=.7),this.star=this.winner==null?null:e?[this.striker,this.goalie].find(r=>r.team===this.winner):xn(this.teams[this.winner].filter(r=>!r.off),s),this.owner=this.held=this.flight=this.fk=this.toss=this.shot=null,this.all.forEach(r=>{r.windup=null,r.dive=0,r.wall=r.holding=!1,r.hands=r.facing=null}),this.park(),this.sfx(t==="end"?"fulltime":"whistle"),this.state("close")}closing(t){let e=this.elapsed,n=this.after==="end",s=this.orb;for(let r=t;r>0;r-=1/120)Ls(s,Ft(r,1/120));(le(s.x)>56||le(s.z)>37)&&(s.vx=s.vz=0);for(let r of[...this.all,this.refs[0]]){if(r.off)continue;this.timers(r,t),r.kick=Gt(0,r.kick-3.4*t),r.jump*=1-Ft(1,6*t),r.touch=0;let o=.12+(r.idx*7+(r.team||0)*5)%11*.075,a=0,l=0,c=0;if(n&&this.winner!=null&&r.team<2&&e>o+.4&&(km(this,r,e-o,t),r.knee)){this.walk(r,0,0,0,t);continue}if(e>o+.75)if(n&&this.winner==null&&r.team<2&&(r.mood=["clap","hips",null,null][r.idx%4]),this.winner!=null&&this.winner===r.team&&this.star!==r)[a,l,c]=[this.star.x-r.x,this.star.z-r.z,5.2];else if(this.winner==null){let f=this.after==="pens";a=(f?(r.team?3:-3)+r.idx%3:(r.idx%5-2)*1.6)-r.x,l=(f?r.idx*1.1-6:-34)-r.z,c=1.55+r.idx%4*.16}else this.winner!==r.team&&r.idx%3&&([a,l,c]=[-r.x,-34-r.z,1.15]);if(e<=o+.75){let f=kt(r.vx,r.vz);this.walk(r,r.vx,r.vz,Gt(0,f-(e<o?.02:.09)*f*t*60),t);continue}let u=kt(a,l),h=this.winner===r.team?1.4+r.idx%4*.4:.4;this.walk(r,a,l,Ft(c,Gt(0,u-h)*2.2),t)}this.contacts(),e>(n?7.4:5)&&this.closed()}closed(){this.after==="pens"?this.startPens():this.state(this.after)}golden(){return this.rule===6||this.rule===3&&this.half>2}afterGoal(){this.golden()?this.close("end"):this.kickoff(1-this.winnerGoal)}updateLineup(){this.stoppage+=.3,this.teams.forEach((t,e)=>{let n=this.sides[e];n.shape=Uo(n.form),t.forEach((s,r)=>{let o=n.list[r];s.player!==o&&(s.yellow=0),Vm(s,o),s.energy=this.energy?.get(o)??1})})}resetField(){this.teams.forEach((t,e)=>{let n=this.dir[e];t.forEach((s,r)=>{let[o,a]=this.sides[e].shape[r];Object.assign(s,{x:n*(r===0?-49:-17.5+o*.57),z:a*n,rot:n*vn/2,vx:0,vz:0,pace:0,cheer:0,sad:0,star:!1,windup:null,touch:0,touchFoot:1,touchDelay:0,dive:0,jump:0,kick:0,cool:0,hide:s.off,vy:0,slide:0,fall:0,stumble:0,wall:!1,...hh}),r===9&&(s.x=-n*10.4,s.z=-n*4),r===6&&(s.x=-n*16,s.z=n*4)})}),this.refs.forEach((t,e)=>Object.assign(t,{x:e==0?-5:e==1?-29:29,z:e==0?8:e==1?-34.7:34.7,rot:e==1?0:vn,pace:0,step:0,toss:void 0,card:"",hide:!1})),this.park(),this.orb=_o(),this.owner=null,this.flight=null}park(){for(let t of this.all)t.off&&Object.assign(t,{x:0,z:70,vx:0,vz:0,pace:0,hide:!0})}scene(t){let e=this.elapsed;if(!(e<4.2))if(e<7.7)for(let[n,s]of this.refs.entries())s.x=[0,-1.34,1.34][n],s.z=-6+(e-4.2)*1.48-(n?.46:0),s.rot=0,s.step=e*pr(1.48),s.pace=.45;else if(e<12.5){let[n,s,r]=this.refs;Object.assign(n,{x:0,z:0,pace:0,rot:0,toss:.22+.7*Gt(0,1-le(e-9.16)*3)+.18*Gt(0,1-le(e-10.72)*4)}),Object.assign(s,{x:-.85,z:-.68,pace:0,rot:.4}),Object.assign(r,{x:.85,z:-.68,pace:0,rot:-.4});for(let o of[0,1]){let a=this.teams[o][6];a.x=o?1.15:-1.15,a.z=.77,a.rot=o?-1.99:1.99}t<9&&e>=9&&this.sfx("coin")}else{if(t<12.5){this.resetField();let n=this.teams[this.first][9];n.x=-.48*this.dir[this.first],n.z=-.048}e>=14.5&&this.begin()}}begin(){if(this.rule===5&&!this.pen)return this.startPens();this.kickoff(this.half%2?this.first:1-this.first)}kickoff(t){this.resetField(),this.teams[1-t][9].x=10*this.dir[t],this.teams[1-t][9].z=-3;let e=this.teams[t][9];this.restart(t,0,0,"Calcio d\u2019inizio",e.off?null:e)}react(t,e,n){t.mood=e,t.moodEnd=this.time+n}restart(t,e,n,s,r=null){let o=this.flight?.type==="shot"&&this.flight.age<4?this.flight.p:null;this.history=[],this.netHit=null,this.orb=_o(e,n),this.flight=null,this.owner=null,this.last=t,this.kind=s,this.stoppage+=.04,this.manual=0,this.fk=null,this.toss=null,this.held=null,this.lost=null,this.holder=t,this.path=null,this.park(),this.taker=r||xn(this.teams[t].slice(1),this.orb);let a=this.taker,l=this.dir[t],c=this.orb;if(s==="Calcio d\u2019angolo"||s==="Rigore"){for(let f of this.all)f.idx&&f!==a&&(f.x=l*(s==="Rigore"?28-f.idx:f.idx>5||f.team!==t?38+f.idx%4*2+f.team*1.3:12),f.z=(f.idx-5)*2+(f.team?1:0));let h=this.teams[1-t][0];h.x=l*51.75,h.z=0}a.x=e-.61*l,a.z=n,a.rot=l*vn/2,le(n)>33&&(a.z=n-Math.sign(n)*.35,a.x=e,a.rot=n>0?vn:0);for(let h of this.all)h.vy=h.slide=h.fall=h.stumble=0,h.wall=!1,h.windup=null,Object.assign(h,hh),h.vx=h.vz=h.pace=h.dive=h.jump=0,h.turn=h.stride=h.lateral=h.skid=h.touch=h.kick=0,h.idx||(h.rot=this.dir[h.team]*vn/2),h.team!==t&&ne(h,c)<5&&s!=="Rimessa laterale"&&(h.x=Rt(e+l*6,-51,51));s==="Rimessa laterale"&&(this.taker=a=a.off?this.outfield[0]:a,a.z=Math.sign(n)*33.92,a.hands=0,this.carry()),(s==="Rigore"||s==="Calcio di punizione")&&this.setPiece(t,s==="Rigore"),this.park(),o&&o!==a&&s!=="Calcio d\u2019inizio"&&this.react(o,qt()<.6?"head":"face",1.9),this.selected=t===0?a:this.closestDefender(a),this.sfx("whistle"),this.state("restart")}carry(){let t=this.taker,[e,n]=jc(t.hands);Object.assign(this.orb,{x:t.x+Ce(t.rot)*n*t.scale,z:t.z+ze(t.rot)*n*t.scale,y:e*t.scale,vx:0,vy:0,vz:0})}gather(t,e){let n=this.taker,s=this.last,r=this.dir[s],o=this.kind==="Rimessa laterale",a=-Math.sign(n.z||1),l=this.teams[s].filter(u=>u.idx&&u!==n&&!u.off),c=o?[[4.5,6],[-6,9],[13,5],[1,15]]:[];if(this.runs||(this.runs=new Map),this.runs.at!==n||this.elapsed<t*1.5){this.runs=new Map,this.runs.at=n;let u=this.teams[1-s].filter(h=>h.idx&&!h.off);for(let[h,f]of c){let p={x:Rt(n.x+r*h,-50,50),z:n.z+a*f},m=xn(l,p);if(!m)continue;l.splice(l.indexOf(m),1),this.runs.set(m,p);let x=xn(u,p);u.splice(u.indexOf(x),1),this.runs.set(x,{x:p.x+r*1.9,z:p.z+a*.9})}}for(let u of this.all){if(u.off||u===n)continue;this.timers(u,t),u.kick=Gt(0,u.kick-3.4*t),u.cool-=t;let h=this.runs.get(u);if(u===this.selected&&(e.x||e.z))this.walk(u,e.x,e.z,6.2,t);else if(h){let f=h.x-u.x,p=h.z-u.z;this.walk(u,f,p,Ft(6.6,kt(f,p)*2),t),kt(f,p)<.8&&(u.rot=Math.atan2(n.x-u.x,n.z-u.z))}else this.ai(u,t)}this.contacts()}throwTick(t,e){let n=this.taker,s=this.toss;if(s)s.t+=t,n.hands=Ft(1,s.t/R_);else{if(this.last===0&&(e.x||e.z||e.aim)){let l=e.aim,c=l?Math.atan2(l.x-n.x,l.z-n.z):Math.atan2(e.x,e.z||0),u=n.z>0?vn:0,h=c-u,f=Rt(Math.atan2(Ce(h),ze(h)),-1.1,1.1),p=u+f-n.rot;n.rot+=Math.atan2(Ce(p),ze(p))*Ft(1,t*9)}this.elapsed>(this.last?1.5:7)&&(this.toss={t:0,m:this.last?null:{x:e.x,z:e.z},long:!1})}if(this.carry(),n.hands<1)return;let{m:r,long:o}=s,a=n.team;n.hands=null,this.possess(n),this.state("play"),this.pass(n,r||{x:this.dir[a]*.6,z:-Math.sign(n.z)},o,!r)}setPiece(t,e){let n=this.orb,s=this.dir[t],r=this.taker,o=kt(52.5-s*n.x,n.z);if(o>33||s*n.x>50)return;let a=Math.sign(n.z||1),l=this.fk={pen:e,z:e?-2.4:a*(o>25?1:-1)*2.6,y:e?.7:1.7,t:null,power:.5,path:[]};r.x=n.x-s*2.15,r.z=n.z-.75,r.rot=Math.atan2(n.x-r.x,n.z-r.z),l.from=[r.x,r.z];let c=this.teams[1-t].filter(h=>h.idx&&!h.off),u=this.teams[t].filter(h=>h.idx&&!h.off&&h!==r);if(e)[...u,...c].forEach((h,f)=>{h.x=s*(34.6-f%3*1.7),h.z=(f-9)*1.9});else{let h=o<21?5:o<26?4:o<30?3:2,f=a*2.3,p=[s*52.5-n.x,f-n.z],m=kt(...p),x=n.x+p[0]/m*9.15,g=n.z+p[1]/m*9.15;c.slice().sort((b,E)=>E.scale-b.scale).slice(0,h).forEach((b,E)=>{let P=(E-(h-1)/2)*.56;b.x=Ft(51.9,le(x-p[1]/m*P))*Math.sign(x||s),b.z=g+p[0]/m*P,b.rot=Math.atan2(n.x-b.x,n.z-b.z),b.wall=!0});let M=Rt(s*x+1.5,20,46);u.forEach((b,E)=>{if(E>4)b.x=s*(M-5-E%4*4),b.z=(E-5)*5-6;else return;b.idx>9&&(b.x=s*(M-8))});let y=u.slice(-5),v=c.filter(b=>!b.wall);y.forEach((b,E)=>{b.x=s*(M-.8),b.z=-a*(1+E*2.6)+a*2,kt(b.x-n.x,b.z-n.z)<5&&(b.z-=a*6);let P=v[E];P&&(P.x=b.x+s*.9,P.z=b.z+a*.5)});let S=this.teams[1-t][0];S.x=s*51.6,S.z=-a*.9}for(let h of this.all)h.idx&&h!==r&&!h.wall&&(h.rot=Math.atan2(n.x-h.x,n.z-h.z));this.trace()}spin(t=this.fk){if(t.pen)return[0,0];let e=this.dir[this.last],n=Math.sign(this.orb.z||1);return[-e*n*24*(Math.sign(t.z)===n?1:-.55),15]}trace(){let t=this.fk,e=this.dir[this.last],[n,s]=this.spin();t.speed=(t.pen?22:21)+t.power*9,t.path=$c(this.orb,{x:e*52.5,y:t.y,z:t.z},t.speed,n,s).path}aim(t,e){let n=this.fk,s=this.dir[this.last],r=this.taker,o=this.orb;if(n.t===null){if(this.last===0){let m=e.target,x=Rt(m?m.z:n.z+s*e.x*t*3.4,-4.1,4.1),g=Rt(m?m.y:n.y-e.z*t*1.7,.2,2.7);e.shoot&&(this.charge=Ft(1,this.charge+t*.95));let d=e.shoot?this.charge:.5;(x!==n.z||g!==n.y||d!==n.power)&&(Object.assign(n,{z:x,y:g,power:d}),this.trace()),this.elapsed>14&&this.strike()}else this.elapsed>2.3&&(n.z=(qt()<.5?-1:1)*(2.1+qt()*.9),n.y=.4+qt()*1.7,this.strike(.45+qt()*.3));return}if(n.t+=t,n.t<0){let m=1+n.t/.72,x=m*m*(1.6-.6*m),g=o.x-s*.42,d=o.z-.45;r.x=n.from[0]+(g-n.from[0])*x,r.z=n.from[1]+(d-n.from[1])*x,r.rot=Math.atan2(s*52.5-r.x,n.z*.5-r.z),r.step+=pr(3)*t,r.windup=n.t;return}r.windup=null;let[a,l]=this.spin(),c=Gt(0,n.power-.85)*5,u=(n.pen?.4:.95)+(90-r.player.v)*.03+c,h={x:s*52.5,z:n.z+(qt()-.5)*u*1.5,y:Gt(.15,n.y+(qt()-.4)*u)},f=$c(o,h,n.speed,a,l),p=n.pen;this.fk=null,this.possess(r),this.state("play"),this.stats[r.team].shots++,this.release(r,h.x,h.z,n.speed,f.vy,"shot",null),Object.assign(o,{vx:f.vx,vz:f.vz,vy:f.vy,side:a,top:l,roll:.2}),p&&(this.flight.guess=qt()<.12?0:qt()<.5?-1:1);for(let m of this.all)m.wall&&!m.off&&(m.vy=2.35+qt()*.4)}strike(t=Gt(.2,this.charge)){let e=this.fk;!e||e.t!==null||(e.power=t,this.trace(),e.t=-.72,this.charge=0)}ranking(t=this.owner||this.orb){let e=t===this.orb&&this.mode==="play",n=s=>{let r;if(e)r=this.intercept(s).t*7+ne(s,this.orb)*.15;else{let o=Ft(.55,ne(s,t)/9);r=kt(t.x+(t.vx||0)*o-s.x-s.vx*.15,t.z+(t.vz||0)*o-s.z-s.vz*.15)}return r+(s.off?999:0)+(We(s)?9:0)-(s===this.selected?.01:0)};return this.outfield.map(s=>({p:s,d:n(s)})).sort((s,r)=>s.d-r.d)}closestDefender(t){return this.ranking(t)[0].p}attacking(){return this.mode!=="play"?this.last===0:this.owner?this.owner.team===0:this.last===0&&!!(this.flight&&(this.flight.target||this.flight.type==="shot"))}track(){let t=this.orb,e=this.time,n=this.path;if(n&&e-n.at<.05&&e>=n.at&&le(n.vx-t.vx)+le(n.vz-t.vz)<.8&&kt(n.x-t.x,n.z-t.z)<1.5)return n;let s={...t},r=[[s.x,s.y,s.z]];for(let o=1;o<=90;o++)Ls(s,1/30),o%3===0&&r.push([Rt(s.x,-52.2,52.2),s.y,Rt(s.z,-33.8,33.8)]);return this.path={at:e,x:t.x,z:t.z,vx:t.vx,vz:t.vz,list:r}}intercept(t){let{list:e}=this.track(),n=t.top*.86,s,r;for(let o=0;o<e.length;o++)if(s=e[o][0],r=e[o][2],!(e[o][1]>1.5)&&Gt(0,kt(s-t.x-t.vx*.2,r-t.z-t.vz*.2)-.7)/n<=o*.1)return{x:s,z:r,t:o*.1};return{x:s,z:r,t:3+kt(s-t.x,r-t.z)/n}}meet(t,e,n){let s=this.intercept(t),r=s.x-t.x,o=s.z-t.z,a=kt(r,o);this.walk(t,r,o,a<.35?a*5:Ft(n,Gt(a*5,3)),e)}switchToBall(t){if(this.mode==="restart"&&this.last===1){this.selected=this.closestDefender(this.taker);return}if(this.mode!=="play"||this.owner?.team===0||!this.owner&&this.last===0&&this.flight?.target)return;let e=this.time,n=this.selected,s=t&&xn(this.outfield.filter(r=>!r.off),t);if(s&&ne(s,t)<2.5)this.selected=s;else{let r=this.following();(!this.cycle||e>this.cycle.until||this.cycle.seen.includes(r))&&(this.cycle={seen:[]}),this.cycle.seen.push(n),this.cycle.until=e+1.3,this.selected=r}this.manual=e+1.3}following(){let t=this.ranking(),e=this.cycle&&this.time<=this.cycle.until?this.cycle.seen:[],n=t.slice(0,4).filter(s=>s.d<t[0].d+16&&s.p!==this.selected).map(s=>s.p);return n.find(s=>!e.includes(s))||n[0]||t[1].p}upcoming(){return this.mode!=="play"||this.attacking()?null:this.following()}claim(t){let e=this.flight,n=e?.type==="pass"&&e.p.team===t.team&&e.p!==t&&e.p.act!=="head",r=this.dir[t.team]*t.x<-36.5&&le(t.z)<19.5,o=le(t.dive)>.35;this.possess(t),!(n||!r)&&(this.held=t,t.holding=!0,t.floor=o?1.45:0,this.sfx("catch"))}keeping(){if(this.held)return this.held;if(this.kind!=="Rinvio dal fondo")return null;let t=this.mode==="restart"?this.taker:this.owner;return t&&!t.idx?t:null}resting(t,e){let[n,s,r]=this.sides[t.team].shape[t.idx],o=this.orb.z*this.dir[t.team]*.12,a=r===1&&n>-28;if(e)return r===1?[a?-21:-33,Rt((le(s)<10?Math.sign(s)*13:s*1.4)+o,-28,28)]:r===2?[n*.5+6,s+o]:[n*.8-10,s+o];let l=(this.sides[t.team].mind-1)*3+(t.team?this.opts.level*1.5:1.5);return[(r===1?a?-7:-11:r===2?16+n*.05:4+n*.3)+l,s*.85+o]}longKick(t,e,n){let s=this.dir[t.team],r=30+45*Rt((n-.3)/.7,0,1),o=Gt(.3,e.x*s),a=e.z||0;!e.x&&!a&&(o=1);let l=kt(o,a),c=t.x+s*o/l*r,u=t.z+a/l*r;e.aim&&([c,u]=[e.aim.x,e.aim.z]),c=Rt(c,-47,47),u=Rt(u,-30,30);let h=Gt(0,this.teams[1-t.team].map(d=>s*d.x).sort((d,M)=>M-d)[1]),f=this.teams[t.team].filter(d=>d.idx&&!d.off&&!We(d)&&s*d.x<h),p=xn(f,{x:c,z:u});ne(p,{x:c,z:u})<10&&(c+=(p.x-c)*.6,u+=(p.z-u)*.6),this.charge=0;let x=kt(c-t.x,u-t.z);if(this.held===t){if(t.send)return;this.clearance(t,p,c,u,x,!0),t.send.at={x:c,z:u};return}let g=Rt(1.1+x*.026,1.5,2.7);this.stats[t.team].passes++,this.release(t,c,u,x/g*(1+.007*x),4.905*g,"pass",p),this.orb.side=this.orb.top=0,t.act="shot",t.cool=.9}cradle(t){let e=this.orb,n=Rt(t.floor/.5,0,1),s=.33*(1-n*.4),r=1-n;e.x+=(Rt(t.x+Ce(t.rot)*s,-52.2,52.2)-e.x)*(n?.12:.35),e.z+=(t.z+ze(t.rot)*s-e.z)*(n?.12:.35),e.y+=(.3+.86*r*(t.scale||1)-e.y)*.25,e.vx=t.vx,e.vz=t.vz,e.vy=0,e.side=e.top=0}clearance(t,e,n,s,r,o){let a=this.orb;if(!t.send){let c=o?"punt":r<17?"roll":"throw";t.send={t:0,T:o?.75:.58,kind:c,target:e,long:o,face:Math.atan2(n-t.x,s-t.z)};return}let{kind:l}=t.send;if(this.held=t.send=t.windup=null,t.holding=!1,this.stats[t.team].passes++,o){a.y=.55;let c=Rt(1.1+r*.026,1.5,2.7);this.release(t,n,s,r/c*(1+.007*r),4.905*c,"pass",e),t.act="shot"}else{let c=l==="roll",u=c?Rt(6.5+r*.42,8,14):Rt(8.5+r*.42,10,21),h=r/u;a.y=c?.16:1.85,this.release(t,n,s,u,c?.1:(.2-a.y+4.905*h*h)/h,"pass",e),t.act="",t.kick=0}a.side=a.top=0,t.cool=.9}sending(t,e){let n=t.send,s=this.orb,r=n.target;if(n.t+=e,n.face=Math.atan2((n.at||r).x-t.x,(n.at||r).z-t.z),n.kind==="punt"){t.windup=n.t>n.T-.4?n.t-n.T:null;let u=n.t/n.T;u>.5&&(s.x=t.x+Ce(t.rot)*.56-ze(t.rot)*.1,s.z=t.z+ze(t.rot)*.56+Ce(t.rot)*.1,s.y=1.05-.55*((u-.5)*2)**2)}if(n.t<n.T)return;if(n.at)return this.clearance(t,r,n.at.x,n.at.z,kt(n.at.x-t.x,n.at.z-t.z),!0);let o=this.dir[t.team],a=n.long?3:.6,l=Rt(r.x+o*a+r.vx*.5,-51,51),c=Rt(r.z+r.vz*.5,-33,33);this.clearance(t,r,l,c,kt(l-t.x,c-t.z),n.long)}takeOver(){let t=this.charge;this.possess(this.taker),this.charge=t,this.state("play")}possess(t){this.held&&Object.assign(this.held,{holding:!1,send:null,windup:null}),this.held=null;let e=this.mode==="restart"&&this.taker===t;if(e||(this.kind=""),this.recovery=!e&&(this.holder??this.last)!==t.team,this.owner&&this.owner!==t&&(this.owner.cool=Gt(this.owner.cool,.88)),this.possessionId++,!e&&this.holder!=null&&this.holder!==t.team&&(this.lost={team:this.holder,t:this.time}),this.holder=t.team,this.cycle=null,this.owner=t,this.last=t.team,this.hold=0,this.flight=null,this.charge=0,this.manual=0,t.team===0)this.selected=t;else{let s=this.ranking(t),r=s.find(o=>o.p===this.selected);(!r||r.d-s[0].d>1.5)&&(this.selected=s[0].p)}let n=this.orb;t.touchDelay=t.skid=0,t.touch=0,n.vx=t.vx+.14*(n.vx-t.vx),n.vz=t.vz+.14*(n.vz-t.vz),n.vy=n.y>.115+.06?-2.2:0,n.side*=.12,n.roll=1}release(t,e,n,s,r,o,a){if(this.owner!==t)return;let l=this.orb,c=e-l.x,u=n-l.z,h=kt(c,u)||1;l.vx=s*c/h,l.vz=s*u/h,l.vy=r,l.roll=r>1?-.22:.64,l.side=o==="shot"?Math.sign(n||1)*this.dir[t.team]*Ft(33,h*1.35):r>2?Math.sign(t.z)*13:0,t.touch=0,t.touchFoot=1,this.owner=null,this.last=t.team,t.kick=1,t.act=o,t.kickAngle=Math.atan2(c,u),t.cool=.33;let f=this.dir[t.team],p=this.teams[1-t.team].map(x=>x.x*f).sort((x,g)=>g-x)[1],m=o==="pass"&&!["Rimessa laterale","Calcio d\u2019angolo","Rinvio dal fondo"].includes(this.kind)?this.teams[t.team].filter(x=>x!==t&&x.x*f>Gt(0,l.x*f,p)+.28):[];this.kind="",this.flight={p:t,type:o,target:a,off:m,age:0,react:.08+qt()*.1},this.sfx(o==="shot"?"shoot":"pass"),!t.team&&a&&(this.selected=a)}pass(t,e,n=!1,s=!1,r={}){if(this.owner!==t)return;let o=s&&this.held!==t&&(this.kind==="Calcio d\u2019inizio"||this.recovery&&this.hold<1.65||!t.idx);o&&(n=!1);let a=e.x,l=e.z,c=t.team,u=this.dir[c],h=this.kind==="Calcio d\u2019angolo";!a&&!l&&(a=u,l=0);let f=e.aim;if(f&&!h){let b=kt(f.x-t.x,f.z-t.z)||1;a=(f.x-t.x)/b,l=(f.z-t.z)/b}let p=-1e9,m;for(let b of this.teams[c])if(b!==t&&!b.off&&!b.fall){let E=b.x-t.x,P=b.z-t.z,w=kt(E,P)||.01,A=(E*a+P*l)/w,I=ne(xn(this.teams[1-c],b),b),D=A*15-le(w-(this.held===t?r.lob||n?46:19:r.lob?24:n?20:12))*.36+(s?Ft(7,I)+E*u*.15+qt()*3:0)-(b.idx?0:6);s&&this.teams[1-c].some(C=>{let L=((C.x-t.x)*E+(C.z-t.z)*P)/w;return C.idx&&L>.8&&L<w-.5&&le((C.x-t.x)*P-(C.z-t.z)*E)/w<.9+L*.09})&&(D-=[2,6,10][this.opts.level]),f&&(D=A*6-kt(b.x-f.x,b.z-f.z)-(b.idx?0:6)),this.kind==="Rimessa laterale"&&(D-=Gt(0,w-(n?26:17))*3),o&&(D-=Gt(0,w-15)*2.8+w*.36),h&&(D=r.short?-w:-kt(b.x-42*u,b.z)),D>p&&(m=b,p=D)}if(o&&t.idx&&this.recovery&&ne(m,t)>22)return;if(this.held===t){if(t.send)return;let b=n||!!r.lob,E=b?3:.6,P=Rt(m.x+u*E+m.vx*.5,-51,51),w=Rt(m.z+m.vz*.5,-33,33);return this.clearance(t,m,P,w,kt(P-t.x,w-t.z),b||ne(m,t)>34)}let x=ne(m,t),g=n?5:0,d=Rt(m.x+u*g+m.vx*.29,-51.8,51.8),M=Rt(m.z+m.vz*.3,-33.5,33.5);if(s&&t.idx&&!h&&this.kind!=="Calcio d\u2019inizio"){let b=ne(xn(this.teams[1-c],t),t),E=x*(.09+(b<3?.17:0))*[1.3,.72,.45][this.opts.level];d=Rt(d+(qt()-.5)*2*E,-51.8,51.8),M=Rt(M+(qt()-.5)*2*E,-33.5,33.5)}let y=!r.short&&!r.driven&&!r.ground&&(h||!!r.lob||!o&&x>26);if(this.kind==="Rimessa laterale"){let b=this.orb,E=Ft(kt(d-b.x,M-b.z),n?27:19),P=Rt(7.5+E*.4,9,n?17:14),w=E/P;this.stats[c].passes++,this.release(t,d,M,P,((n?1.1:.45)-b.y+4.905*w*w)/w,"pass",m),b.side=b.top=0,b.roll=-.15,t.act="throw",t.cool=.75;return}let v=Rt(12+x*.53,14,30)+(n?3:0);o&&(v=Ft(v,20)),r.driven&&(v=Ft(32,v+6));let S=r.lob&&!h?Rt(.6+x*.042,.9,2.2)*(r.high?1.35:1):0;S&&(v=x/S*(1+.006*x)),r.go&&(t.runUntil=this.time+3),this.stats[c].passes++,this.release(t,d,M,v,S?4.905*S:y?Ft(9,4.85*Math.expm1(.009*x)/(.009*v)):n?r.driven?.3:.69:.36,"pass",m)}shoot(t,e,n=.46,s=""){if(this.held===t&&n<.3)return this.pass(t,e,!1,!1,{lob:!0});if(this.owner!==t)return;if(!t.idx&&this.dir[t.team]*t.x<0)return this.longKick(t,e,n<.3?.62:n);let r=this.dir[t.team],o=52.5-r*t.x,a=e.aim,l=a?r*(a.x-t.x):0,c=a&&l>.5?Rt(t.z+(a.z-t.z)*o/l,-3.3,3.3):e.z?Math.sign(e.z)*2.65:(this.teams[1-t.team][0].z>=0?-1:1)*2.1,u=(qt()-.5)*(.9+Gt(0,o-12)*.095+(90-t.player.v)*.05+Gt(0,n-.8)*6),h=21+n*12,f=Math.expm1(.009*kt(o,t.z-c))/(.009*h),p=Math.sign(c)*Ft(33,o*1.35)*.009*f*.41*o,m=.22+n*1.72+Gt(0,n-.84)*3.3;if(this.stats[t.team].shots++,s&&o>3){let x=this.orb,g={finesse:.55,chip:.7,low:.7,power:1.6}[s]??1,d=Rt(c,-3,3)+u*g,M=kt(r*52.5-x.x,d-x.z);if(this.charge=0,s==="chip"){let E=Rt(M/1.25,8,19),P=M/E;this.release(t,r*52.5,d,E,4.905*P+(1.1+n*1.1-.115)/P,"shot",null),x.side=0,x.top=-6;return}let y={finesse:17.5+n*8,low:20+n*10,power:27+n*9}[s]??h,v=s==="low"?.22:Gt(.2,.3+n*1.75+(qt()-.5)*g*.7),S=s==="finesse"?-r*Math.sign(d-t.z*.2||1)*27:0,b=$c(x,{x:r*52.5,y:v,z:d},y,S,s==="power"?10:0);this.release(t,r*52.5,d,y,b.vy,"shot",null),Object.assign(x,{vx:b.vx,vz:b.vz,vy:b.vy,side:S,top:s==="power"?10:0});return}this.release(t,r*52.8,c+u-p,h,Rt(f*4.905+m/Gt(.29,f),1.1,10),"shot",null),this.charge=0}skill(t,e){if(this.owner!==t||!t.idx||this.time<(t.trick||0)||!(e.x||e.z))return!1;let n=kt(e.x,e.z),s=e.x/n,r=e.z/n,o=Rt(kt(t.vx,t.vz)*.9,4.2,6.4),a=this.orb;t.trick=this.time+.85,this.charge=0,t.vx=t.vx*.2+s*o,t.vz=t.vz*.2+r*o,a.vx=t.vx+s*.9,a.vz=t.vz+r*.9,t.touch=.999,t.touchDelay=.12,this.sfx("touch");for(let l of this.teams[1-t.team])l.idx&&ne(t,l)<1.9&&!We(l)&&this.angle(l,t)>-.2&&qt()<(l.lunge?.9:.4)&&(l.stumble=Gt(l.stumble,.45),l.fallDir=Math.atan2(-s,-r),l.cool=Gt(l.cool,.5));return!0}knockOn(t,e){if(this.owner!==t||!t.idx||!(e.x||e.z))return!1;let n=kt(e.x,e.z),s=Rt(kt(t.vx,t.vz)+4.8,8.5,13);return this.release(t,this.orb.x+e.x/n*9,this.orb.z+e.z/n*9,s,.5,"knock",null),this.orb.side=0,t.kick=.75,t.cool=.3,this.flight=null,!0}call(t){let e=this.owner,n=this.dir[0];if(!e||e.team)return null;let r=this.outfield.filter(o=>o!==e&&!o.off&&!We(o)).reduce((o,a)=>{let l=c=>t==="run"?ne(c,e)-n*(c.x-e.x)*1.1-(c.runUntil>this.time?-30:0):ne(c,e)+(c.comeUntil>this.time?30:0);return l(a)<l(o)?a:o});return r[t==="run"?"runUntil":"comeUntil"]=this.time+(t==="run"?3:2.5),r}switchTowards(t,e){if(this.mode!=="play"||this.attacking())return;let n=this.selected,s=kt(t,e)||1,r=null,o=1e9;for(let a of this.outfield){if(a===n||a.off||We(a))continue;let l=a.x-n.x,c=a.z-n.z,u=kt(l,c)||1,h=(l*t+c*e)/(u*s);h>.35&&u*(2.4-h*1.6)<o&&([r,o]=[a,u*(2.4-h*1.6)])}r&&(this.selected=r,this.manual=this.time+1.3)}angle(t,e){let n=ne(t,e)||1;return((t.x-e.x)*Ce(e.rot)+(t.z-e.z)*ze(e.rot))/n}exposed(t=this.owner){return Rt((ne(this.orb,t)-.5)/.65,0,1)}odds(t,e,n){let s=t.team?[.32,.45,.62][this.opts.level]:.72;return s+=this.exposed(e)*.3+(t.player.v-e.player.v)*.012+(kt(e.vx,e.vz)>7?.08:0)+(t.hard?.1:0),s-=(e.shield?.34:0)+(e.trick>this.time+.2?.35:0)+(n?.18:0),Rt(s,.06,.93)}tackle(t,e=!1){if(this.held||t.cool>0||t.team===this.owner?.team||We(t)||t.lunge||!t.idx)return;if(t.hard=!1,t.kickAngle=Math.atan2(this.orb.x-t.x,this.orb.z-t.z),e){let a=Rt(kt(t.vx,t.vz)+1.1,5.6,9.2),l=Ft(.35,ne(t,this.orb)/a),c=Math.atan2(this.orb.x+this.orb.vx*l-t.x,this.orb.z+this.orb.vz*l-t.z);t.rot=c,t.vx=a*Ce(c),t.vz=a*ze(c),t.slide=.001,t.hit=!1,t.cool=Om+.25,this.sfx("slide");return}let n=this.orb,s=Ft(.2,ne(t,n)/9),r=Math.atan2(n.x+n.vx*s-t.x,n.z+n.vz*s-t.z),o=Rt((ne(t,n)-.5)/.17,1.2,6.8);t.rot=r,t.vx=o*Ce(r),t.vz=o*ze(r),t.lunge=.001,t.hit=!1,t.cool=ff+.2}lunging(t){if(t.hit||t.lunge<.09||t.lunge>.36)return;let e=this.orb,n=this.owner,s=t.x+Ce(t.rot)*.62,r=t.z+ze(t.rot)*.62;if(n&&(n.team===t.team||!n.idx))return;let o=Rt((e.x-t.x)*Ce(t.rot)+(e.z-t.z)*ze(t.rot),0,.95);if(kt(e.x-t.x-Ce(t.rot)*o,e.z-t.z-ze(t.rot)*o)>.36||e.y>.7){if(n&&t.lunge>.2&&kt(n.x-s,n.z-r)<.36){t.hit=!0;let c=this.angle(t,n)<-.45;qt()<(c?.3:.12)&&this.foul(t,n,c?.12:.04)}return}if(n&&this.hold<.18)return;if(t.hit=!0,this.sfx("tackle"),!n)return this.poke(t,null);t.cool=ff+.35;let a=this.angle(t,n),l=a<-.45;if(qt()<(l?.24:a<.3?.07:.02)*(t.hard?1.9:1))return this.foul(t,n,l?.12:.04);if(l&&qt()<(n.shield?.85:.5)-(t.hard?.2:0)){t.stumble=.35,t.fallDir=n.rot+vn;return}if(qt()>this.odds(t,n,l)){t.stumble=.55,t.fallDir=t.rot,t.cool=t.team?[2.3,1.7,1.25][this.opts.level]:1.1,this.hold=Gt(this.hold,.3);return}if(a<.2?qt()<.4:qt()<.16){this.loose(t,n,3.6);return}this.poke(t,n)}poke(t,e){let n=this.orb,s=e?Math.atan2(t.x-e.x,t.z-e.z):t.rot,r=Math.atan2(Ce(t.rot-s),ze(t.rot-s)),o=s+Rt(r,-1.25,1.25);this.owner=null,this.flight=null,this.kind="",this.last=t.team,e&&(e.cool=Gt(e.cool,.8),e.stumble=.55,e.fallDir=t.rot,e.vx*=.55,e.vz*=.55),n.vx=t.vx*.5+Ce(o)*2.4,n.vz=t.vz*.5+ze(o)*2.4,n.vy=.45,t.cool=.14}loose(t,e,n){let s=this.orb,r=t.rot+(qt()-.5)*1.3;this.owner=null,this.flight=null,this.kind="",this.last=t.team,e&&(e.cool=Gt(e.cool,.7),e.stumble=.5,e.fallDir=t.rot),s.vx=Ce(r)*n+t.vx*.3,s.vz=ze(r)*n+t.vz*.3,s.vy=.5+qt()*.9,t.cool=Gt(t.cool,.25),this.sfx("pass")}knock(t,e,n=1){t.fall=.001,t.fallDir=e,t.slide=0,t.vx=t.vx*.6+Ce(e)*1.8*n,t.vz=t.vz*.6+ze(e)*1.8*n,t.cool=Gm+.1}sliding(t){if(t.hit||t.slide<.09||t.slide>.72)return;let e=this.orb,n=t.x+Ce(t.rot)*.8,s=t.z+ze(t.rot)*.8,r=this.owner,o=kt(e.x-n,e.z-s)<.62&&e.y<.55,a=this.all.find(l=>l.team!==t.team&&!We(l)&&!l.off&&l.jump<.25&&Ft(kt(l.x-n,l.z-s),ne(l,t))<.46);if(o&&(!r||r.team!==t.team)){if(t.hit=!0,r&&!r.idx)return;if(r&&this.angle(t,r)<-.55&&a===r&&qt()<.6)return this.foul(t,r,.4);this.loose(t,r,5+qt()*2.5),r&&qt()<.45&&this.knock(r,t.rot,.8)}else if(a){if(t.hit=!0,a===r||qt()<.5)return this.foul(t,a,this.angle(t,a)<-.3?.5:.22);a.stumble=.6}}foul(t,e,n){this.stats[t.team].fouls++,this.stoppage+=.25,this.knock(e,Math.atan2(e.x-t.x,e.z-t.z),1.2),this.owner=null,this.flight=null;let s=this.dir[e.team],r=52.5-s*e.x<22&&le(e.z)<14?.15:0,o=qt()<n+r?"yellow":"";o&&(this.stats[t.team].cards++,this.stoppage+=.4,++t.yellow>1&&(o="red")),this.offence={p:t,q:e,x:e.x,z:e.z,pen:s*e.x>36&&le(e.z)<20.16,card:o},this.sfx("whistle"),this.state("foul")}resolve(){let{p:t,q:e,x:n,z:s,pen:r,card:o}=this.offence,a=this.dir[e.team];this.refs[0].card="",o==="red"&&(t.off=t.hide=!0,this.selected===t&&(this.selected=this.outfield.find(u=>!u.off)));let l=kt(52.5-a*n,s)<33,c=this.teams[e.team].filter(u=>u.idx&&!u.off).reduce((u,h)=>h.player.v>u.player.v?h:u);this.restart(e.team,r?a*41.5:Rt(n,-51,51),r?0:Rt(s,-33,33),r?"Rigore":"Calcio di punizione",r||l?c:null)}foulTick(t){let{p:e,q:n,x:s,z:r,card:o}=this.offence,a=this.refs[0],l=this.elapsed;for(let p of this.all)p.off||(this.timers(p,t),p===e&&!We(p)?this.walk(p,a.x-p.x,a.z-p.z,ne(p,a)>1.9&&l>1?1.5:0,t):this.walk(p,p.vx,p.vz,kt(p.vx,p.vz)*.5,t));this.contacts();let c=o?e:n,u=c.x-a.x,h=c.z-a.z,f=kt(u,h);this.walk(a,u,h,Ft(7,Gt(0,f-1.7)*2.5),t),f<2.6&&(a.rot=Math.atan2(u,h)),l>.5&&l<2.4&&!We(e)?e.mood="wide":e.mood=null,a.card=o&&l>1.35?o==="red"&&l<2.2?"yellow":o:"",Ls(this.orb,t),le(this.orb.x)>52.4&&(this.orb.vx=0),l>(o?3.3:1.9)&&this.resolve()}control(t,e,n={}){if(this.mode==="intro"){this.begin();return}if(this.mode==="goal"||this.mode==="replay"){this.afterGoal();return}if(this.mode==="close"){this.elapsed>.6&&this.closed();return}if(this.mode==="foul"){this.elapsed>1.2&&this.resolve();return}if(t==="switch")return this.switchToBall(e.aim);if(this.mode==="restart"&&this.last===0&&this.fk){if(t==="shoot")return this.strike();if(this.fk.t!==null||this.fk.pen)return}if(this.mode==="restart"&&this.last===0&&this.kind==="Rimessa laterale"){!this.toss&&["pass","long","shoot"].includes(t)&&(this.toss={t:0,m:{...e},long:t==="long"});return}if(this.mode==="restart"&&this.last===0&&(this.fk=null,this.takeOver()),this.mode!=="play")return;let s=this.selected;s===this.owner?((t==="pass"||t==="long")&&this.pass(s,e,t==="long",!1,n),t==="shoot"&&this.shoot(s,e,Gt(.26,this.charge),n.type),t==="skill"&&this.skill(s,e),t==="knock"&&this.knockOn(s,e)):t==="pass"?this.switchToBall(e.aim):(t==="tackle"||t==="shoot"||t==="slide")&&(this.tackle(s,t==="slide"||!!e.fast&&!n.standing),s.hard=!!n.hard)}walk(t,e,n,s,r){if(t.off)return;let o=kt(e,n)||1,a=kt(t.vx,t.vz);if(We(t)){let m=Gt(0,1-(t.slide?6.2:7.5)*r/Gt(.01,a));t.vx*=m,t.vz*=m}else if(t.lunge&&t.lunge<.3){let m=Gt(0,1-(t.lunge>.16?11:2)*r/Gt(.01,a));t.vx*=m,t.vz*=m}else{t.stumble>0&&(s*=.45),t.lunge&&(s*=.7);let m=s*e/o-t.vx,x=s*n/o-t.vz,g=kt(m,x),d=a<.3?1:Rt((m*t.vx+x*t.vz)/(g*a||1),0,1),M=t.idx?15-11.4*Ft(1,a/(t.top||8.2)):26,y=t.idx?19:28,v=Ft(1,(d*M+(1-d)*y)*r/(g||1));t.vx+=m*v,t.vz+=x*v}t.x=Rt(t.x+r*t.vx,-52.38,52.38),t.z=Rt(t.z+r*t.vz,-33.92,33.92);let l=kt(t.vx,t.vz);if(t.pace=Ft(1,l/6),We(t)||t.lunge&&t.lunge<.3)return;let c=t.idx===0,u=t.rot;if(t.send)u=t.send.face;else if(t.facing!=null)u=t.facing;else if(t.wall)u=Math.atan2(this.orb.x-t.x,this.orb.z-t.z);else if(c){let m=this.dir[t.team],x=m*(this.orb.x-t.x),g=this.owner===t?0:this.orb.z-t.z;u=m*(vn/2-Rt(Math.atan2(g,Gt(1.8,x)),-1.02,1.02))}else t.kick>=.4&&t.kickAngle!=null?u=t.kickAngle:l>.35&&(u=Math.atan2(t.vx,t.vz));let h=u-t.rot,f=Math.atan2(Ce(h),ze(h));t.rot+=f*(1-Math.exp(-r*(c?14:18))),t.turn+=(Rt(f*1.7,-1,1)-t.turn)*Ft(1,r*9);let p=c||t.facing!=null;t.lateral=p?Rt((t.vx*ze(t.rot)-t.vz*Ce(t.rot))/4,-1,1):0,t.stride=t.vx*Ce(t.rot)+t.vz*ze(t.rot),t.step+=r*(p?pr(t.stride,t.lateral*4):pr(l))/(t.scale||1)}helped(t,e,n,s){let r=this.intercept(t),o=r.x-t.x,a=r.z-t.z,l=kt(o,a),c=kt(e,n),u=this.flight;return u?.target?.team===1&&u.age<.3?!1:s?!0:c?l<5.5&&(o*e+a*n)/(l*c||1)>(l<2?-.1:.45):l<9||this.ranking()[0].p===t}ai(t,e,n){let s=t.team,r=this.dir[s],o=this.orb,a=this.last===s,[l,c,u]=this.sides[s].shape[t.idx],h=this.opts.level,f=Ft(t.top,5.8+(t.player.v-78)*.055+t.look.pace*.12+(s?(h-1)*.52:0));if(t.wall)return this.walk(t,0,0,0,e);if(t===this.owner){let d=52.5-r*t.x,M=xn(this.teams[1-s].slice(1),t),y=ne(M,t);if(this.held===t){let v=t.send||t.floor>0||r*t.x>-39?0:2.6;if(this.walk(t,r,-t.z*.04,v,e),this.hold>t.floor+(t.wait||=2+qt()*1.2)){t.wait=0;let S=this.teams[s].some(b=>b.idx&&!b.off&&ne(b,t)<30&&ne(xn(this.teams[1-s],b),b)>5);this.pass(t,{x:r,z:qt()-.5},!1,!0,{lob:!S||qt()<.3})}return}if(s===0)return;if(this.kind==="Calcio d\u2019inizio"&&this.hold>.42){this.pass(t,{x:-r,z:0},!1,!0);return}if(!t.idx&&this.hold>(this.recovery?1.06:.72)){this.pass(t,{x:r,z:0},!1,!0);return}if(t.idx&&this.hold>(this.recovery?.91:.42)&&(d<18&&le(t.z)<12||this.kind==="Rigore")){this.shoot(t,{z:qt()>.5?1:-1},.4+qt()*.24);return}if(t.idx&&!this.kind&&this.hold>(this.recovery?.91:.5)){if(d<27&&le(t.z)<15&&qt()<e*[1,1.7,2.4][h]&&!this.teams[1-s].some(E=>E.idx&&!E.off&&r*(E.x-t.x)>.4&&pf(E,t,{x:r*52.5,z:0})<.8))return this.shoot(t,{z:qt()>.5?1:-1},.52+qt()*.24);let v=this.teams[s].filter(b=>b.idx&&!b.off&&b!==t&&r*(b.x-t.x)>3&&ne(b,t)<30),S=v.find(b=>b.runUntil>this.time&&r*b.vx>4);if(S&&qt()<e*[2,3.5,5][h]){let b=ne(S,t);return this.pass(t,{x:(S.x-t.x)/b,z:(S.z-t.z)/b},!0,!0)}if(!S&&d>20&&d<52&&qt()<e*[.6,1.1,1.6][h]){let b=v.filter(E=>this.sides[s].shape[E.idx][2]>=1.5&&r*E.x<42).sort((E,P)=>r*(P.x-E.x))[0];b&&(b.runUntil=this.time+2.4)}}if(this.hold>(this.recovery?.84:.55)&&(this.kind==="Calcio d\u2019angolo"||y<3.6||this.hold>2.65||le(t.z)>27)&&(this.pass(t,{x:r*.84,z:-Math.sign(t.z)*.54},qt()<.22,!0),!this.owner))return;M.x*r<t.x*r&&y>1.6&&t.energy>.35&&(f=Ft(t.top,f+1.5),t.energy-=e*.08),this.walk(t,r,-t.z/Gt(5,d*.58)+(y<6?M.z>t.z?-.61:.61:0),t.idx?f:0,e);return}let p=l,m=c;if(t.idx===0){let d=o.x*r+52.5;p=-51.45+Rt(d*.09,0,4),m=Rt(o.z*Ft(.7,5/Gt(4,d)),-3.15,3.15)*r;let M=this.flight;if(M?.type==="shot"&&!a&&o.vx*r<0&&M.age<M.react&&!M.guess)p=t.x*r,m=t.z*r;else if(M?.type==="shot"&&!a&&o.vx*r<0){let y=(t.x-o.x)/o.vx;if(y>0&&y<.75&&(m=M.guess!=null?M.guess*2.4*r:Rt((o.z+y*o.vz)*r,-3,3),f=3.45+(s?h:1)*.56,y<.29)){let v=(m*r-t.z)*r;t.dive=le(v)<.5&&y>.02?0:Rt(v*1.4,-1,1)*.98,t.jump=Rt(o.y-.95,0,.54)}}else!a&&(d<7&&le(o.z)<5||s===0&&this.rush&&d<34)&&(p=o.x*r,m=o.z*r,this.rush&&!s&&(f=t.top))}else{if(this.flight?.target===t&&!this.owner)return this.meet(t,e,Ft(t.top,f+1.2));if(!this.owner&&this.chasers?.[s].includes(t))return this.meet(t,e,t.top);if(this.owner&&!a&&this.chasers?.[s].includes(t)){let d=this.owner,M=this.chasers[s].indexOf(t),y=this.hunting(s),v=Ft(.75,ne(t,d)/7.5),S=Math.atan2(-r*52.5-d.x,-d.z),b=M===0?ne(t,d)>3.2||this.exposed(d)>.55?0:s?[1.75,1.4,1.1][h]:1.15:M===1?2.3:3.2,E=M===2?1.5*(t.z>d.z?1:-1):0;p=(M===0&&!b?o.x+d.vx*v:d.x+d.vx*v+Ce(S+E)*b)*r,m=(M===0&&!b?o.z+d.vz*v:d.z+d.vz*v+ze(S+E)*b)*r,f=y?t.top:Ft(t.top,f+.9)}else{let d=o.x*r,M=(this.sides[s].mind-1)*5;if(p=l+d*.62+(a?7:-6)+M,!a&&u===1&&(p=Ft(P_(d)+(l+28)*.45+M*.5,Gt(-46,d-4)),t.x*r-p>3&&(f=Ft(t.top,f+1.4))),m=c*(a?1:.79)+o.z*r*.32+Ce(this.time*1.4+t.idx)*1.3,a&&u===2){let S=this.teams[1-s].map(b=>r*b.x).sort((b,E)=>E-b)[1];p=Ft(p,Gt(S-.7,d-1))}let y=this.keeping();y?([p,m]=this.resting(t,y.team===s),a&&u>1&&([p,m]=this.support(t,p,m)),kt(p*r-t.x,m*r-t.z)>5&&(f=Ft(t.top,f+1.2))):a&&u&&([p,m]=this.support(t,p,m),d>12&&kt(p*r-t.x,m*r-t.z)>4&&(f=Ft(t.top,f+1.1)));let v=!a&&!y&&this.marks?.get(t);if(v){let S=Math.atan2(-r*52.5-v.x,-v.z),b=Rt((26-r*v.x-52.5+26)/26,.35,.85)*(s?[.55,.8,1][h]:.9);p+=((v.x+v.vx*.3+Ce(S)*1.5)*r-p)*b,m+=((v.z+v.vz*.3+ze(S)*1.5)*r-m)*b,f=Ft(t.top,f+.6)}if(a&&t.runUntil>this.time){let S=this.teams[1-s].map(b=>r*b.x).sort((b,E)=>E-b)[1];p=Gt(t.x*r,Ft(Gt(S,d)-.4,t.x*r+12)),m=t.z*r*.92,f=t.top}else if(a&&t.comeUntil>this.time&&this.owner){let S=this.owner,b=ne(t,S)||1;p=(S.x+(t.x-S.x)/b*6)*r,m=(S.z+(t.z-S.z)/b*6)*r,f=Ft(t.top,f+1)}p=Rt(p,-47,47),m=Rt(m,-30,30)}}let x=p*r-t.x,g=m*r-t.z;if(this.walk(t,x,g,Ft(f,kt(x,g)*2.6),e),this.owner&&!this.held&&this.owner.team!==s&&this.hold>(t.idx&&(this.recovery||this.kind==="Calcio d\u2019inizio")?1:t.idx?.65:.43)&&ne(t,this.owner)<(t.idx?1.75:1.65)&&ne(t,o)<(t.idx?1.55:1.44)&&o.y<(t.idx?.9:2.05)&&t.cool<=0&&(t.idx?qt()<e*(s?[.4,.9,1.9][h]:1.1)*(t===n?1:.35)*(.6+2.6*this.exposed())*(this.owner.shield?.35:1)*(this.owner.trick>this.time?.2:1)&&this.tackle(t):this.claim(t)),this.owner&&!this.held&&this.owner.team!==s&&this.owner.idx&&t.idx&&t===n&&this.hold>.8&&t.cool<=0&&!We(t)){let d=ne(t,o),M=kt(this.owner.vx,this.owner.vz);d>1.2&&d<2.9&&M>4&&this.angle(t,this.owner)>-.75&&qt()<e*(t.yellow?.25:s?[.4,.8,1.4][h]:.9)&&this.tackle(t,!0)}}support(t,e,n){let s=t.team,r=this.dir[s],o=this.orb,a=o.x*r,l=o.z*r,[,,c]=this.sides[s].shape[t.idx],u=this.time,h=t.spot;if(h&&u<h.until&&h.ball===this.last&&kt(h.bx-a,h.bz-l)<5)return[h.x,h.z];let f=le(l)>15&&a>28,p=Math.sign(l||t.z*r||1);if(a>20&&c===2){let S=this.teams[s].filter(w=>w.idx&&!w.off&&this.sides[s].shape[w.idx][2]===2&&w!==this.owner).sort((w,A)=>w.z*r*p-A.z*r*p),b=S.indexOf(t),E=S.length;[e,n]=(f?[[43,-p*6],[40.5,p*.5],[45,p*4.5]]:[[41,-p*11],[42,p*11],[38,p*16]])[E===1?f?1:0:b%3],f||(e=Ft(e,Gt(a+3,34)))}else a>24&&c===1&&f&&(e=Ft(e,34));let m=this.teams[1-s].filter(S=>S.idx&&!S.off),x=this.teams[s].filter(S=>S.idx&&!S.off&&S!==t),g=Gt(a,0,this.teams[1-s].map(S=>r*S.x).sort((S,b)=>b-S)[1])-.5,d={x:a,z:l},M=[{x:52.5,z:-3.4},{x:52.5,z:3.4},{x:52.5,z:0}],y=null,v=-1e9;for(let S=0;S<13;S++){let b=S?S<7?4:8:0,E=S*E_/6+(S>6?.5:0),P={x:Rt(Ft(e+Ce(E)*b,g),-47,46.5),z:Rt(n+ze(E)*b,-31,31)},w=L=>kt(L.x*r-P.x,L.z*r-P.z),A=99,I=0,D=0;for(let L of m){A=Ft(A,w(L));let k={x:L.x*r,z:L.z*r};pf(k,d,P)<1.5&&kt(k.x-P.x,k.z-P.z)>1.5&&(D=1)}for(let L of x)I+=Gt(0,7-(L.spot&&L!==this.owner?kt(L.spot.x-P.x,L.spot.z-P.z):w(L)));let C=Ft(7,A)*.8-I*.7-D*2.4-b*.34;if(h&&(C-=kt(h.x-P.x,h.z-P.z)*.12),a>14&&!f&&P.x>a){let L=Ft(...M.map(k=>pf(P,d,k)));C-=Gt(0,3.4-L)*5}P.x>45.5&&le(P.z)<5&&(C-=8),C>v&&([y,v]=[P,C])}return t.spot={...y,bx:a,bz:l,ball:this.last,until:u+.4+t.idx%5*.05},[y.x,y.z]}mark(){if(this.marks&&this.time<this.marks.until)return;this.marks=new Map,this.marks.until=this.time+.3;let t=this.owner?1-this.owner.team:1-this.last,e=this.dir[t];if(e*this.orb.x>0||this.held)return;let n=this.teams[t].filter(r=>r.idx&&!r.off&&this.sides[t].shape[r.idx][2]<2),s=this.teams[1-t].filter(r=>r.idx&&!r.off&&r!==this.owner&&e*r.x<-18).sort((r,o)=>kt(r.x+e*52.5,r.z)-kt(o.x+e*52.5,o.z));for(let r of s.slice(0,5)){let o=xn(n,r);!o||ne(o,r)>11||(n.splice(n.indexOf(o),1),this.marks.set(o,r))}}hunting(t){return t===0&&(this.mates||this.time<(this.teamPress||0))?!0:!!this.lost&&this.lost.team===t&&this.time-this.lost.t<(t?3:3.5)}assign(t,e){this.mark(),this.chasers=[0,1].map(n=>{if(this.owner?.team===n||this.keeping())return[];let s=this.teams[n].filter(c=>c.idx&&c!==t&&!c.off&&!We(c)),r=this.orb,o=this.owner;if(!o){let c=this.flight;if(c?.type==="shot"&&c.age<.7)return[];if(c?.target?.team===n)return[];if(c?.target&&c.age<.35)return this.chasers?.[n]||[];let u=s.map(h=>({p:h,t:this.intercept(h).t})).sort((h,f)=>h.t-f.t);return t?.team===n&&e&&this.intercept(t).t<u[0].t-.15?u.filter((h,f)=>!f&&h.t<1.2&&this.hunting(n)).map(h=>h.p):u.filter((h,f)=>!f||f===1&&!c&&h.t<1.3).map(h=>h.p)}let a=this.hunting(n)?3:2,l=c=>kt(o.x+o.vx*.4-c.x,o.z+o.vz*.4-c.z)-(this.chasers?.[n].includes(c)?1:0);return s.map(c=>({p:c,d:l(c)})).sort((c,u)=>c.d-u.d).filter((c,u)=>u<a&&(!u||c.d<(a===3?17:10))).map(c=>c.p)})}timers(t,e){t.stumble=Gt(0,t.stumble-e),t.moodEnd&&this.time>t.moodEnd&&(t.mood=t.moodEnd=0),t.slide&&(t.slide+=e)>Om&&(t.slide=0),t.fall&&(t.fall+=e)>Gm&&(t.fall=0),t.lunge&&(t.lunge+=e)>ff&&(t.lunge=0),t.duel-=t.duel*Ft(1,e*7),(t.vy||t.idx&&t.jump>0)&&(t.jump+=t.vy*e-4.905*e*e,t.vy-=9.81*e,t.jump<=0&&(t.jump=t.vy=0))}contacts(){for(let t=0;t<22;t++)for(let e=t+1;e<22;e++){let n=this.all[t],s=this.all[e],r=ne(n,s);if(r<1.05&&r>.001&&n.team!==s.team&&(n===this.owner||s===this.owner)&&n.idx&&s.idx&&!We(n)&&!We(s))for(let[m,x]of[[n,s],[s,n]]){let g=((x.x-m.x)*ze(m.rot)-(x.z-m.z)*Ce(m.rot))/r;le(g)>.5&&m.pace>.3&&(m.duel+=(g-m.duel)*.22)}if(r>=.76||r<.001||We(n)||We(s)||n.wall&&s.wall)continue;let o=(n.x-s.x)/r,a=(n.z-s.z)/r,l=n.mass/(n.mass+s.mass),c=.76-r;n.x+=o*c*(1-l),n.z+=a*c*(1-l),s.x-=o*c*l,s.z-=a*c*l;let u=(n.vx-s.vx)*o+(n.vz-s.vz)*a;if(u>=0)continue;let h=-u*1.12;if(n.vx+=o*h*(1-l),n.vz+=a*h*(1-l),s.vx-=o*h*l,s.vz-=a*h*l,n.team===s.team||u>-4.2||!n.idx||!s.idx)continue;let f=qt()<l?s:n;if(f.stumble>0)continue;f.stumble=.4;let p=f===n?s:n;f.fallDir=Math.atan2(f.x-p.x,f.z-p.z),f===this.owner&&this.mode==="play"&&this.hold>.8&&p.cool<=0&&qt()<(f.shield?.05:.16)&&this.loose(p,f,2.6)}}capture(){let t={b:{...this.orb},t:this.time,pose:this.people.map(e=>[e.x,e.z,e.rot,e.pace,e.step,e.kick,e.jump,e.dive,e.touch,e.touchFoot,e.turn,e.stride,e.lateral,e.act,e.slide,e.fall,e.fallDir,e.wall,e.lunge,e.stumble,e.duel,!!e.holding,e.send&&{t:e.send.t,T:e.send.T,kind:e.send.kind},e.windup])};this.history.push(t),this.history.length>61&&this.history.shift()}playback(){let t=this.history,e=t.length-1,n=t[0].t+this.elapsed*.76;if(n>t[e].t+.48){this.afterGoal();return}let s=0;for(;s<e-1&&t[s+1].t<n;)s++;let r=t[s],o=t[s+1],a=Rt((n-r.t)/(o.t-r.t||1),0,1),l=(u,h)=>u+(h-u)*a;for(let u of["x","y","z","vx","vy","vz"])this.orb[u]=l(r.b[u],o.b[u]);let c=r.b.qx*o.b.qx+r.b.qy*o.b.qy+r.b.qz*o.b.qz+r.b.qw*o.b.qw<0?-1:1;for(let u of["qx","qy","qz","qw"])this.orb[u]=l(r.b[u],o.b[u]*c);if(n>t[e].t){Object.assign(this.orb,t[e].b);let u=n-t[e].t;this.owner&&(this.orb.vx=this.dir[this.winnerGoal]*5);for(let h=u;h>0;h-=.005)Zu(this.orb,this.dir[this.winnerGoal],Ft(.005,h))}this.people.forEach((u,h)=>{let f=r.pose[h],p=o.pose[h],m=p[2]-f[2];u.x=l(f[0],p[0]),u.z=l(f[1],p[1]),u.rot=f[2]+Math.atan2(Ce(m),ze(m))*a,u.pace=l(f[3],p[3]),u.step=l(f[4],p[4]),u.kick=l(f[5],p[5]),u.jump=l(f[6],p[6]),u.dive=l(f[7],p[7]),u.touch=l(f[8],p[8]),u.touchFoot=p[9],u.turn=l(f[10],p[10]),u.stride=l(f[11],p[11]),u.lateral=l(f[12],p[12]),u.act=p[13],u.slide=p[14]<f[14]?p[14]:l(f[14],p[14]),u.fall=p[15]<f[15]?p[15]:l(f[15],p[15]),u.fallDir=p[16],u.wall=p[17],u.lunge=p[18]<f[18]?p[18]:l(f[18],p[18]),u.stumble=p[19],u.duel=l(f[20],p[20]),u.holding=p[21],u.send=p[22],u.windup=p[23]??null,u.cheer=u.sad=u.knee=0,u.mood=u.show=null})}goal(t){this.capture(),this.score[t]++,this.stoppage+=.7,this.winnerGoal=t,this.owner&&(this.orb.vx=this.dir[t]*5),this.scorer=this.flight?.p||this.owner||this.teams[t][9],this.goals.push({name:this.scorer.player.name+(t!==this.scorer.team?" (aut.)":""),minute:this.stamp(),team:t}),this.all.forEach(e=>{e.kick=e.touch=e.turn=e.stride=e.lateral=0,e.pace=0,e.dive=0,e.jump=e.vy=e.slide=e.fall=e.stumble=0,Object.assign(e,hh),e.wall=!1}),this.star=this.scorer.team===t?this.scorer:xn(this.teams[t].slice(1),this.orb),this.star.star=!0,Fm(this,this.star,qt),this.sfx("goal"),this.state("goal")}physics(t){let e=this.orb,n=this.owner;if(n&&this.held===n){this.hold+=t,n.floor=Gt(0,n.floor-t),this.cradle(n),n.send&&this.sending(n,t),this.hold>1.3&&(this.kind="");return}if(n)this.hold+=t,Wp(e,n,t,this.hold)&&n.team===0&&this.hold>.14&&this.sfx("touch"),this.hold>1.3&&(this.kind=""),Yu(e)&&(this.sfx("post"),this.owner=null,n.cool=.28);else{let s=this.flight;s&&(s.age+=t);for(let r=t;r>0;r-=1/270)Ls(e,Ft(r,.003703703703703704))>2.3&&this.sfx("bounce"),Yu(e)&&(this.sfx("post"),this.flight=s=null);if(le(e.x)<52.55&&le(e.z)<34.05){let r=s?.type==="shot"&&kt(e.vx,e.vz)>14,o=this.all.filter(l=>l.cool<=0&&!l.off&&!We(l)&&!(s?.type==="shot"&&l.team===s.p.team&&l!==s.p)&&ne(l,e)<(l.idx?r?.42:s?.target&&l!==s.target&&kt(e.vx,e.vz)>7?.8:1:r?(s.guess!=null?.75:.72)+le(l.dive)*.8-Gt(0,e.y-1.4)*.55:1.05+le(l.dive)*.59)&&e.y<(l.idx?(r?1.8*l.scale:1.43)+l.jump:2.18+l.jump)&&e.y>(l.idx?l.jump-.1:-1)),a=xn(o,e);if(!a&&!r&&e.y>1.4&&e.y<2.45&&(!s||s.age>.25)){let l=xn(this.all.filter(h=>h.idx&&h.cool<=0&&!h.off&&!We(h)&&!h.wall&&ne(h,e)<.72),e),c=l&&52.5-this.dir[l.team]*l.x<15&&le(l.z)<11,u=l&&!c&&e.vy<1&&kt(e.vx,e.vz)<14.5&&!this.teams[1-l.team].some(h=>ne(h,l)<1.3);if(l&&!u&&!s?.off.includes(l))return this.header(l)}if(a&&s?.off.includes(a)){this.restart(1-a.team,a.x,a.z,"Fuorigioco");return}if(a){let l=kt(e.vx,e.vz),c=(l-18)/26+le(a.dive)*.22+Gt(0,ne(a,e)-.35)*.3+(e.y>1.9?.15:0),u=!a.idx&&qt()>Rt(1.12-c-(86-a.player.v)*.012,.12,.97);if(s?.type==="shot"&&a.team!==s.p.team&&l>(a.idx?16:11)&&(a.idx||u)){let h=Math.sign(e.z-a.z||e.vz||1);if(a.idx){let f=ne(a,e)||1,p=(e.x-a.x)/f,m=(e.z-a.z)/f,x=Ft(0,e.vx*p+e.vz*m);e.vx=(e.vx-1.42*x*p)*.55,e.vz=(e.vz-1.42*x*m)*.55,a.stumble=.25}else e.vx=-.2*e.vx,e.vz=e.vz*.2+h*Gt(6,l*.42);e.vy=1.6+Ft(2,le(e.vy)*.36),e.side=h*15,this.last=a.team,this.flight=null,a.cool=.38,this.sfx("pass")}else a.idx?this.possess(a):this.claim(a),a.idx&&l>9&&this.sfx("touch")}}}if(le(e.x)>52.5+.115){let s=Math.sign(e.x),r=this.dir[0]===s?0:1;if(le(e.z)<3.66-.115&&e.y<2.44-.115){this.goal(r);return}this.last===r?this.restart(1-r,s*47,0,"Rinvio dal fondo",this.teams[1-r][0]):(this.stats[r].corners++,this.restart(r,s*52.25,Math.sign(e.z||1)*33.8,"Calcio d\u2019angolo"))}else le(e.z)>34.05&&this.restart(1-this.last,Rt(e.x,-52,52),Math.sign(e.z)*33.9,"Rimessa laterale")}header(t){let e=this.orb,n=this.dir[t.team],s=52.5-n*t.x,r=s<15&&le(t.z)<11;t.vy=Gt(t.vy,1.9),t.rot=Math.atan2(n,0),this.possessionId++,this.kind="",this.owner=t,this.charge=0;let o=xn(this.teams[t.team].filter(l=>l.idx&&!l.off&&l!==t&&n*l.x>n*t.x-6),t),a=r?{x:n*52.6,z:(qt()<.5?-1:1)*2.2+(qt()-.5)*2.6,v:14+qt()*3}:o&&n*t.x>-30?{x:o.x,z:o.z,v:10}:{x:t.x+n*18,z:t.z*1.5,v:13};r&&this.stats[t.team].shots++,this.release(t,a.x,a.z,a.v,r?.6-qt()*1.8:1.4+qt()*2,r?"shot":"pass",!r&&n*t.x>-30?o:null),e.side=e.top=0,t.act="head",this.flight&&(this.flight.off=[])}tick(t,e){let n=this.elapsed;if(this.elapsed+=t,this.time+=t,this.mode==="intro"){this.scene(n);return}if(this.mode==="replay"){this.playback();return}if(this.mode==="pens"){this.penTick(t);return}if(this.mode==="goal"){let f=this.star;Nm(this,t);for(let p=0;p<22;p++)for(let m=p+1;m<22;m++){let x=this.all[p],g=this.all[m],d=ne(x,g);if(d<.62&&d>.001){let M=(.62-d)*.5/d;x!==f&&(x.x+=(x.x-g.x)*M,x.z+=(x.z-g.z)*M),g!==f&&(g.x-=(x.x-g.x)*M,g.z-=(x.z-g.z)*M)}}if(Zu(this.orb,this.dir[this.winnerGoal],t)&&!this.netHit&&(this.netHit={t:this.elapsed,z:this.orb.z,y:this.orb.y},this.sfx("net")),this.elapsed>Um)if(this.opts.replay&&this.history.length>7){for(let p of this.all)Object.assign(p,hh);this.state("replay"),this.playback()}else this.afterGoal();return}if(this.mode==="foul"){this.foulTick(t);return}if(this.mode==="close"){this.closing(t);return}if(this.mode==="restart"&&this.lastBall())return this.finishPeriod();if(this.mode==="restart"&&this.fk){this.aim(t,e);return}if(this.mode==="restart"&&this.kind==="Rimessa laterale"){this.gather(t,e),this.throwTick(t,e);return}if(this.mode==="restart"){this.kind==="Rinvio dal fondo"&&(this.gather(t,e),e.shoot&&!this.last&&(this.charge=Ft(1,this.charge+t*1.35))),this.elapsed>(this.last?.92:1.65)&&this.takeOver();return}if(this.mode!=="play")return;if(this.minutes+=t*this.clockRate(),this.timeUp(t))return this.finishPeriod();this.stats[this.last].pos+=t;let s=this.selected,r=this.orb,o=this.owner||r,a=this.flight;if(a?.target&&!this.owner&&(a.target.fall||a.age>3||a.age>.4&&r.y<.3&&kt(r.vx,r.vz)<2.2)&&(a.target=null),!this.attacking()){let f=this.ranking(o),p=f[0].p,m=(f.find(x=>x.p===s)?.d??99)-f[0].d;this.time>(this.manual||0)&&(e.press&&m>1.6||We(s)||(this.owner?ne(s,o)>9&&m>3.5:m>3))&&(s=this.selected=p)}this.mates=!!e.mates,this.rush=!!e.rush;for(let f of this.all)f.facing=null,f.shield=!1,f.kick=Gt(0,f.kick-3.4*t),f.touch=Gt(0,(f.touch||0)-t*6.2),f.cool-=t,this.timers(f,t),f.idx||(f.jump*=1-6*t),f.wall&&!this.flight&&(f.wall=!1),f.dive*=1-6*t;let l=!this.owner&&this.intercept(s);this.assign(s,l&&(!(e.x||e.z)||e.x*(l.x-s.x)+e.z*(l.z-s.z)>0));for(let f of[0,1]){let p=this.chasers[f][0];for(let m of this.teams[f])if(!m.off){if(m.slide&&(this.sliding(m),this.mode!=="play")||m.lunge&&(this.lunging(m),this.mode!=="play"))return;if(m===s&&m.idx&&!e.x&&!e.z&&!e.press&&this.keeping()?.team===1)this.ai(m,t,p);else if(m===s){let{x,z:g}=e,d=e.press&&!this.attacking()&&s.idx!==0,M=!this.held&&!this.owner&&this.flight?.target===s;if(d){let S=Ft(.18,ne(s,o)*.026);if(x=o.x+o.vx*S-s.x,g=o.z+o.vz*S-s.z,e.contain&&this.owner){let b=Math.atan2(-52.5*this.dir[0]-o.x,-o.z);x+=Ce(b)*1.7,g+=ze(b)*1.7,s.facing=Math.atan2(o.x-s.x,o.z-s.z)}}let y=(e.fast||d)&&s.energy>.03&&!!(x||g),v=y?(s.top+.35)*(.84+.16*Ft(1,s.energy*2.5))*(s===this.owner?.95:1):(e.mid?6.9:6.05)+(s.player.v-80)*.03;if(e.gait!=null&&(v*=e.gait),this.held===s){let S=this.dir[0],b=S*s.x>-37.2&&x*S>0,E=le(s.z)>19&&g*s.z>0;v=s.floor>0||s.send?0:Ft(v,3.6),b&&(x=0),E&&(g=0),!x&&!g&&(v=0),this.hold>8&&!s.send&&this.pass(s,{x:S,z:0},!1,!1,{lob:!0})}if(e.jockey)if(v=Ft(v,e.fast?5.4:3.5),s===this.owner){let S=xn(this.teams[1].slice(1),s);s.shield=!0,ne(S,s)<3&&(s.facing=Math.atan2(s.x-S.x,s.z-S.z))}else s.facing=Math.atan2(o.x-s.x,o.z-s.z);s.energy=Rt(s.energy+t*(y?-.064:.031),0,1),e.shoot&&s===this.owner&&(this.charge=Ft(1,this.charge+t*1.35)),M&&this.last===0?this.meet(s,t,s.top):!this.owner&&s.idx&&!We(s)&&this.helped(s,x,g,d)?this.meet(s,t,y?v:s.top):(this.walk(s,x,g,d?Ft(v,kt(x,g)*6):v,t),d&&!e.contain&&this.owner?.team===1&&this.hold>.3&&ne(s,r)<1.35&&this.owner.idx&&this.angle(s,this.owner)>-.4&&this.tackle(s))}else m.energy=Ft(1,m.energy+t*.022),this.ai(m,t,p);if(this.mode!=="play")return}}this.contacts();let[c,u,h]=this.refs;this.walk(c,r.x-6-c.x,r.z+(r.z>0?-7:7)-c.z,Ft(6,ne(c,r)*.7),t);for(let f of[u,h]){let p=f===u?-1:1,m=Rt(r.x,6*p*(p>0?1:8),6*p*(p>0?8:1))-f.x,x=Rt(m*1.6,-7,7);f.pace=Ft(.9,le(x)*.15),f.step+=pr(le(x))*t,f.x+=x*t,f.rot=f.pace>.3?Math.sign(m)*vn/2:p<0?0:vn}(!this.history.length||this.time-this.history.at(-1).t>=.05)&&this.capture(),this.physics(t)}second(){this.minutes=za[this.half-1],this.half++,this.dir=this.half%2?[1,-1]:[-1,1],this.stoppage=0,this.added=this.final=null;for(let t of this.all)t.energy=Ft(1,t.energy+(this.half===2?.35:.12));this.begin()}startPens(){this.pen=[0,0],this.attempts=[0,0],this.penTurn=0,this.resetPen()}resetPen(){this.shot=null,this.orb=_o(41.5,0),this.owner=null,this.people.forEach(n=>n.hide=!0);let t=this.penTurn,e=this.teams[t].filter(n=>n.idx&&!n.off).reverse();this.striker=e[this.attempts[t]%e.length],this.goalie=this.teams[1-t][0],Object.assign(this.striker,La(),{x:39.35,z:-1.05,rot:1.28,hide:!1}),Object.assign(this.goalie,La(),{x:52.1,rot:-vn/2,hide:!1}),this.state("pens")}penalty(t){if(this.shot||this.elapsed<.25)return;let e=Math.floor(qt()*3)-1;this.shot={t:-.72,aim:this.penTurn?e:t,save:this.penTurn?t:e,done:!1}}penTick(t){let e=this.shot;if(!e)return;let n=e.t;if(e.t+=t,e.t<0){let c=this.striker,u=(e.t+.72)/.72,h=u*u*(1.6-.6*u);c.x=39.35+1.73*h,c.z=-1.05+.6*h,c.rot=1.28+(vn/2-1.28)*h,c.step+=pr(3)*t,c.windup=e.t;return}n<0&&(this.striker.windup=null,this.striker.act="shot",this.sfx("shoot"));let s=Ft(1,e.t/.55),r=this.goalie,o=this.orb;this.striker.kick=Gt(0,1-e.t*3),r.z=e.save*s*2.12,r.dive=-e.save*s*1.27,r.jump=.25*Ce(s*vn);let a=o.x,l=o.z;if(o.x=41.5+s*10.35,o.y=.115+1.12*s+1.48*s*(1-s),o.z=s*e.aim*2.68,s===1&&(e.done||(e.done=!0,this.attempts[this.penTurn]++,e.aim!==e.save?(this.pen[this.penTurn]++,this.sfx("goal")):this.sfx("pass"),this.notify("pens")),o.x+=Ft(1.7,(e.t-.55)*6)*(e.aim===e.save?-1:1),o.y=Gt(.115,o.y-(e.t-.55)*2)),t>0&&(o.vx=(o.x-a)/t,o.vz=(o.z-l)/t,o.roll=-.24,Xu(o,t)),s===1&&e.t>1.85){let[c,u]=this.pen,[h,f]=this.attempts;h<=5&&f<=5&&(c>u+5-f||u>c+5-h)||h===f&&h>=5&&c!==u?this.close("end"):(this.penTurn=1-this.penTurn,this.resetPen())}}};var Wm={sprint:"RT",pass:"A",shoot:"B",long:"Y",switch:"LB",press:"RB",tackle:"B",slide:"X"},mf=[["Movimento",[["Muovi","LS"],["Scatto","RT"],["Corsa controllata","RB"],["Proteggi palla","LT"],["Finta","RS"],["Allunga il pallone","RT + RS"]]],["Attacco",[["Passaggio","A"],["Passaggio teso","RB + A"],["Passa e vai","LB + A"],["Lancio / Cross","X"],["Cross alto","LB + X"],["Cross teso","LB + RB + X"],["Cross rasoterra","X + X"],["Filtrante","Y"],["Filtrante alto","LB + Y"],["Filtrante teso","LB + RB + Y"],["Tiro","B"],["Tiro a giro","RB + B"],["Pallonetto","LB + B"],["Tiro potente","LB + RB + B"],["Tiro rasoterra","B + B"],["Finta di tiro","B poi A"],["Chiama l\u2019inserimento","LB"],["Chiama l\u2019appoggio","RB"]]],["Difesa",[["Cambia giocatore","LB"],["Cambia con la direzione","RS"],["Contrasto","B"],["Contrasto duro","RB + B"],["Scivolata","X"],["Scivolata dura","RB + X"],["Contieni","Tieni A"],["Contieni col compagno","Tieni RB"],["Passo laterale","LT"],["Passo laterale veloce","LT + RT"],["Uscita del portiere","Tieni Y"]]],["Portiere con palla",[["Lancio con le mani","A"],["Lancio lungo automatico","X"],["Lancio lungo: forza e direzione","Tieni B + LS"]]],["Calci piazzati",[["Mira","LS o RS"],["Punizione: tiro / passa / lancio","B / A / X"],["Angolo: cross / corto","X / A"],["Rimessa corta","A"],["Rimessa lunga","Tieni A o X"],["Rigore: tiro","LS e B"],["Rigore: tuffo","RS"]]],["Partita",[["Pausa","Menu"],["Telecamera","View"],["Attacco / Difesa / Normale","\u2192 poi \u2192 / \u2190 / \u2191"],["Pressing di squadra","\u2191 poi \u2190"],["Cambi","\u2193 poi \u2193"]]]],Hm=(i,t,e)=>{let n=Math.hypot(i,t);if(n<e)return[0,0,0];let s=Math.min(1,(n-e)/(.95-e));return[i/n,t/n,s]},dh=class{constructor(){this.on=[],this.was=[],this.left=[0,0,0],this.right=[0,0,0],this.flicked=!1,this.reset()}reset(){this.since=[],this.used=new Set,this.charging=null,this.waiting=null,this.combo=null,this.toss=null}read(t,e){return this.now=e,this.was=this.on,this.on=Array.from({length:17},(n,s)=>{let r=t.buttons[s];return!!r&&(s===6||s===7?r.value>.25:r.pressed)}),this.left=Hm(t.axes[0]||0,t.axes[1]||0,.18),this.right=Hm(t.axes[2]||0,t.axes[3]||0,.22),this.flick=!1,this.right[2]>.6&&!this.flicked?this.flick=this.flicked=!0:this.right[2]<.25&&(this.flicked=!1),this.on.forEach((n,s)=>{n&&!this.was[s]&&(this.since[s]=e,this.used.delete(s))}),this.on.some((n,s)=>n!==!!this.was[s])||this.left[2]>.3||this.right[2]>.3}down(t){return this.on[t]&&!this.was[t]}up(t){return!this.on[t]&&!!this.was[t]}held(t,e=0){return this.on[t]&&this.now-(this.since[t]??this.now)>=e}tap(t){return this.up(t)&&!this.used.has(t)&&this.now-(this.since[t]??-9)<.35}mods(){return this.on[4]&&this.used.add(4),this.on[5]&&this.used.add(5),{lb:this.on[4],rb:this.on[5]}}stick(){let[t,e,n]=this.left;return{x:t,z:e,gait:n?.35+.65*n:1}}play(t,e){if(this.down(9))return e("pause"),null;if(this.down(8)&&e("camera"),["intro","goal","replay","foul","close"].includes(t.mode))return this.down(0)&&t.control("skip",{x:0,z:0}),this.reset(),{x:0,z:0};if(t.mode==="pens")return this.penalties(t);this.tactics(t,e);let n=t.attacking(),s={...this.stick(),fast:this.on[7]};return t.mode==="restart"&&t.last===0?this.setPiece(t,s):(this.toss&&(this.toss=null),n?this.attack(t,s):this.defend(t,s))}attack(t,e){let n=t.selected,s=t.owner===n,r=s&&!n.idx,o={x:e.x,z:e.z};if(e.jockey=this.on[6],e.mid=this.on[5]&&!e.fast,this.waiting){let a=this.waiting,l=this.down(a.key);return a.id!==t.possessionId||!s?this.waiting=null:this.down(0)&&a.key===1?(this.waiting=null,t.charge=0,t.control("skill",o.x||o.z?o:{x:Math.sin(n.rot),z:Math.cos(n.rot)})):(l||this.now-a.at>a.wait)&&(this.waiting=null,a.key===1?t.control("shoot",a.dir,{type:l?"low":a.type}):t.control("pass",a.dir,l?{ground:!0}:a.how)),e}if(this.charging&&(this.charging.id!==t.possessionId||!s)&&(this.charging=null),this.charging){let a=this.charging;if(this.down(0)&&!r)this.charging=null,t.charge=0,t.control("skill",o.x||o.z?o:{x:Math.sin(n.rot),z:Math.cos(n.rot)});else if(!this.on[1]&&r)this.charging=null,t.control("shoot",o);else if(!this.on[1])this.charging=null,this.waiting={key:1,at:this.now,wait:.13,id:a.id,dir:o,type:a.type};else{let{lb:l,rb:c}=this.mods();a.type=l&&c?"power":l?"chip":c?"finesse":a.type,e.shoot=!0}return e}if(this.down(0)){let{lb:a,rb:l}=this.mods();t.control("pass",o,{driven:l,go:a})}else if(this.down(3)){let{lb:a,rb:l}=this.mods();t.control("long",o,{lob:a&&!l,driven:a&&l})}else if(this.down(2)){let{lb:a,rb:l}=this.mods(),c={lob:!(a&&l),high:a&&!l,driven:a&&l};s&&!r&&t.dir[0]*n.x>25&&Math.abs(n.z)>12?this.waiting={key:2,at:this.now,wait:.16,id:t.possessionId,dir:o,how:c}:t.control("pass",o,c)}else if(this.down(1)&&s){let{lb:a,rb:l}=this.mods();this.charging={id:t.possessionId,type:a&&l?"power":a?"chip":l?"finesse":""},e.shoot=!0}else if(this.flick){let a={x:this.right[0],z:this.right[1]};t.control(e.fast?"knock":"skill",a)}else this.tap(4)?t.call("run"):this.tap(5)&&t.call("support");return e}defend(t,e){return this.charging=this.waiting=null,e.jockey=this.on[6],this.down(4)&&t.control("switch",{x:0,z:0}),this.flick&&t.switchTowards(this.right[0],this.right[1]),this.down(1)&&t.control("tackle",e,{standing:!0,hard:this.on[5]}),this.down(2)&&t.control("slide",e,{hard:this.on[5]}),e.press=e.contain=this.held(0,.08),e.mates=this.held(5,.15),e.rush=this.held(3,.08),e}setPiece(t,e){let n={x:e.x,z:e.z};if(t.fk){let[s,r,o]=this.right[2]>this.left[2]?this.right:this.left;return Object.assign(e,{x:s*o,z:r*o,shoot:this.held(1)&&this.since[1]!=null}),this.up(1)&&this.since[1]!=null?t.control("shoot",e):this.down(0)?t.control("pass",n,{ground:!0}):this.down(2)&&t.control("pass",n,{lob:!0}),e}if(t.kind==="Rimessa laterale"){for(let r of[0,2])this.down(r)&&(this.toss={key:r,at:this.now});this.down(3)&&t.control("pass",n);let s=this.toss;return s&&(!this.on[s.key]||this.now-s.at>.5)&&(this.toss=null,t.control(this.now-s.at>.25?"long":"pass",n)),e}return t.kind==="Calcio d\u2019angolo"?(this.down(2)||this.down(1)?t.control("pass",n,{lob:!0}):this.down(0)&&t.control("pass",n,{short:!0}),e):t.kind==="Rinvio dal fondo"&&(this.down(1)&&(this.charging={id:t.possessionId+1,type:""}),this.charging)?(this.on[1]?e.shoot=!0:(this.charging=null,t.control("shoot",n)),e):(this.down(0)?t.control("pass",n):this.down(2)||this.down(1)?t.control("pass",n,{lob:!0}):this.down(3)&&t.control("long",n),e)}penalties(t){let e=n=>Math.abs(n)<.35?0:Math.sign(n);return t.penTurn?this.flick&&t.penalty(e(this.right[0])):this.down(1)&&t.penalty(e(this.left[0]*this.left[2])),{x:0,z:0}}tactics(t,e){let n=[12,13,14,15].find(r=>this.down(r));if(this.combo&&this.now>this.combo.until&&(this.combo=null),n==null)return;if(!this.combo){this.combo={key:n,until:this.now+2};let r={12:"Tattiche rapide:  \u2190 pressing di squadra",15:"Mentalit\xE0:  \u2192 attacco   \u2190 difesa   \u2191 normale",13:"Cambi:  \u2193 apri la formazione"}[n];r?e("note",r):this.combo=null;return}let s=this.combo.key;this.combo=null,s===15&&n!==13?(t.sides[0].mind={12:1,14:0,15:2}[n],e("note",["Mentalit\xE0 difensiva","Mentalit\xE0 equilibrata","Mentalit\xE0 offensiva"][t.sides[0].mind])):s===12&&n===14?(t.teamPress=t.time+12,e("note","Pressing di squadra")):s===13&&n===13&&e("squad")}};var Se=i=>document.querySelector(i),Oa=Se("#ui"),bi=Se("#hud"),wf=Se("#tools"),Ai=0,Ei=1,te="",mt,Os,we=null,qn=0,Mi=-1,Sr=0,ka="",Xm,wr=!1,Ga={x:0,z:0},Yn={},wi,vf,Xn,zt={cam:1,quality:1,level:1,duration:2,sound:!0,intro:!0,hints:!0,replay:!0,mouse:2,realm:0,stadium:0,time:2,rule:0,recovery:!0,rumble:!0};try{let i=JSON.parse(localStorage.getItem("n26a"));i&&(Object.assign(zt,i.opts),Je.forEach((t,e)=>{let n=i.teams?.[e];if(!n)return;let{form:s,order:r,mind:o}=n;r.length===t.list.length&&r.every(a=>t.list.some(l=>l.n===a))&&(t.list=r.map(a=>t.list.find(l=>l.n===a)),t.form=s,t.mind=o)}))}catch{}zt.bindings=Lf(zt.bindings);zt.realm=zt.realm?1:0;for(let[i,t]of[["stadium",Ns],["time",xr],["rule",fh]])t[zt[i]]||(zt[i]=0);var Ze=new dh,cn=!1,br=null,yf="",Ym=0,Oi="",Zm="",Jm=0;[Ai,Ei]=Pr[zt.realm].ids;navigator.keyboard?.getLayoutMap?.().then(Df).catch(()=>{});var qe=null,Gs=null,_f=-1,Va=null,ms=()=>{try{localStorage.setItem("n26a",JSON.stringify({opts:zt,teams:Je.map(i=>({form:i.form,order:i.list.map(t=>t.n),mind:i.mind}))}))}catch{}};function mh(){try{if(!wi){let i=wi=new AudioContext,t=vf=i.createGain();t.connect(i.destination);let e=i.createBufferSource(),n=i.createBuffer(1,i.sampleRate*5,i.sampleRate),s=n.getChannelData(0),r=0;for(let a=0;a<s.length;a++)r=r*.84+(Math.random()-.5)*.23,s[a]=r*(.8+.15*Math.sin(a/5200)+.07*Math.sin(a/580));e.buffer=n,e.loop=!0;let o=i.createBiquadFilter();o.type="bandpass",o.frequency.value=890,o.Q.value=.57,Xn=i.createGain(),Xn.gain.value=0,e.connect(o).connect(Xn).connect(t),e.start()}vf.gain.value=zt.sound?.7:0,wi.state==="suspended"&&wi.resume()}catch{}}function Tf(i){if(!wi||!zt.sound)return;let t=wi.currentTime,e=(n,s,r,o,a=0,l="sine")=>{let c=wi,u=c.createOscillator(),h=c.createGain(),f=t+a;u.type=l,u.frequency.setValueAtTime(n,f),u.frequency.exponentialRampToValueAtTime(s,f+r),h.gain.setValueAtTime(1e-4,f),h.gain.exponentialRampToValueAtTime(o,f+.009),h.gain.exponentialRampToValueAtTime(1e-4,f+r),u.connect(h).connect(vf),u.start(f),u.stop(f+r+.01)};if(i==="board")e(740,735,.16,.06),e(988,980,.3,.06,.17);else if(i==="fulltime")for(let[n,s]of[[0,.22],[.36,.22],[.72,.75]])e(3100,3600,s,.068,n),e(3270,3480,s,.045,n+.02);else if(i==="catch")e(190,70,.09,.3),e(420,160,.05,.08,.01,"triangle");else if(i==="whistle")e(3100,3600,.32,.068),e(3270,3480,.32,.045,.02);else if(i==="pass"||i==="shoot")e(168,41,.19,i==="shoot"?.63:.36),e(310,73,.105,.15,0,"triangle");else if(i==="touch"||i==="bounce")e(i==="touch"?133:118,54,.104,i==="touch"?.079:.135),e(387,125,.065,.028,0,"triangle");else if(i==="tackle")e(142,48,.13,.42),e(260,90,.07,.16,.012,"triangle");else if(i==="slide")for(let n=0;n<5;n++)e(240-28*n,90,.12,.05,.05*n,"triangle");else if(i==="post")e(619,596,.44,.12),e(961,920,.228,.088,.004),e(191,63,.13,.2);else if(i==="net")for(let n=0;n<6;n++)e(220+83*n,85,.09,.04,.019*n,"triangle");else i==="coin"?(e(1860,1650,.4,.12),e(3400,3150,.25,.06)):i==="goal"?(Xn.gain.cancelScheduledValues(t),Xn.gain.setTargetAtTime(1.7,t,.14),Xn.gain.setTargetAtTime(.23,t+1,.65)):e(490,200,.078,.115)}var B_={sound:'<path d="M3 9h4l5-4v14l-5-4H3z" fill="currentColor"/><path d="M16 8q4 4 0 8m3-11q7 7 0 14"/>',mute:'<path d="M3 9h4l5-4v14l-5-4H3z" fill="currentColor"/><path d="m16 9 6 6m0-6-6 6"/>',full:'<path d="M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6"/>',logo:'<path fill="currentColor" stroke="none" d="M0 19 105 0 84 19zm20 9 61-6-19 14zm17 12 23-3-10 10z"/>'},bf=i=>'<svg viewBox="0 0 '+(i==="logo"?"105 47":"24 24")+'" fill="none" stroke="currentColor" stroke-width="2">'+B_[i]+"</svg>",Te=(i,t,e="btn")=>'<button class="'+e+'" data-a="'+i+'">'+t+"</button>",Ti=(i,t)=>Te(i,t,"primary"),Tr=i=>'<i class="flag" style="background:linear-gradient('+i.colors+')"></i>',Rn=(i,t)=>'<div class="line"><span>'+i+"</span>"+t+"</div>",Ws=(...i)=>'<div class="actions">'+i.join("")+"</div>",gs=(i,t="")=>'<div class="top"><h1>'+i+"</h1>"+t+"</div>",Fa=i=>cn?Wm[i]:zf(zt.bindings,i),Do=()=>cn?"A":"Invio",Gi=(i,t,e)=>'<select aria-label="'+i+'" data-k="'+i+'">'+t.map((n,s)=>n&&'<option value="'+s+'" '+(s===e?"selected":"")+">"+n+"</option>").filter(Boolean).join("")+"</select>";function Tn(i){clearTimeout(Xm),Se("#note").innerText=i,Xm=setTimeout(()=>Se("#note").innerText="",2400)}function xs(i,t){te=i,wf.innerHTML="",Oa.innerHTML='<div class="layer in-'+i+'"><div class="wrap">'+t+"</div></div>"}function t0(){wf.innerHTML='<button data-a="audio" aria-label="Audio">'+bf(zt.sound?"sound":"mute")+'</button><button data-a="full" aria-label="Schermo intero">'+bf("full")+"</button>"}function Vs(){wr=!1,mt=null,we=null,te="menu",document.body.className=cn?"withpad":"",bi.innerHTML="",t0(),Xn&&(Xn.gain.cancelScheduledValues(wi.currentTime),Xn.gain.setTargetAtTime(0,wi.currentTime,.12)),Oa.innerHTML='<div class="brand">'+bf("logo")+"NATIONS<b>26</b></div><nav>"+["Gioca ora","Torneo","Formazioni","Impostazioni"].map((i,t)=>Te("main"+t,i,t===qn?"chosen":"")).join("")+'</nav><div class="legend"><kbd>\u25B2</kbd><kbd>\u25BC</kbd><span>Naviga</span><kbd>'+Do()+"</kbd>Seleziona</div>",document.querySelectorAll("nav button").forEach((i,t)=>i.onpointerenter=()=>Af(t))}function Af(i){qn=(i+4)%4,document.querySelectorAll("nav button").forEach((t,e)=>t.classList.toggle("chosen",qn===e))}var O_=["Dopo 90 minuti il pareggio resta un pareggio.","Due tempi supplementari da 15 minuti, poi i rigori.","Dopo 90 minuti si va direttamente ai rigori.","Nei supplementari il primo gol chiude la partita. Poi rigori.","Se una squadra \xE8 avanti dopo il primo supplementare, vince. Poi rigori.","Niente partita: solo la serie dei rigori.","Il primo gol, in qualsiasi momento, chiude la partita."];function Vi(){let i=we?.round===2,t=(r,o)=>{let a=Je[r];return'<div class="side"><div class="label">'+(o?"Avversario \xB7 CPU":"La tua squadra")+'</div><div class="line">'+(i?"":Te("prev"+o,"\u2039",""))+Tr(a)+(i?"":Te("next"+o,"\u203A",""))+"</div><h2>"+a.name+'</h2><span class="small">'+Ya[a.form]+" &nbsp; / &nbsp; "+["Difensiva","Equilibrata","Offensiva"][a.mind]+"</span><div>"+Te("edit"+o,"Formazione")+"</div></div>"},e=Pr[zt.realm].ids;if(we&&!i&&(!we.others||we.others.some(r=>r===Ai||r===Ei||!e.includes(r)))){let r=e.filter(o=>o!==Ai&&o!==Ei);we.others=[0,1].map(()=>r.splice(Math.floor(Math.random()*r.length),1)[0])}let n=(we?.others||[]).map(r=>Je[r]),s=i?"":'<div class="tabs">'+Pr.map((r,o)=>Te("realm"+o,r.name,o===zt.realm?"btn on":"btn")).join("")+"</div>";xs("setup",gs(we?i?"Finale":"Semifinale":"Amichevole",'<div class="small">'+Ns[zt.stadium].name+" &nbsp; \xB7 &nbsp; "+xr[zt.time].name+"</div>")+s+'<div class="pair">'+t(Ai,0)+"<h2><b>VS</b></h2>"+t(Ei,1)+"</div>"+(we?Rn(i?"Altra semifinale":"Altra semifinale \xB7 simulata",i?we.result:n.map(r=>Tr(r)+r.name).join(" &nbsp; \u2013 &nbsp; ")):"")+'<div class="opts two"><section>'+Rn("Stadio",Gi("stadium",Ns.map(r=>r.name),zt.stadium))+Rn("Orario",Gi("time",xr.map(r=>r.name),zt.time))+Rn("Difficolt\xE0",Gi("level",["Esordiente","Normale","Campione"],zt.level))+"</section><section>"+Rn("Se \xE8 pari",Gi("rule",we?[null,...fh.slice(1)]:fh,we?zt.rule||1:zt.rule))+Rn("Recupero",Gi("recovery",["No","S\xEC"],+zt.recovery))+Rn("Durata di un tempo",Gi("duration",["1 minuto","2 minuti","3 minuti","5 minuti","10 minuti"],[1,2,3,5,10].indexOf(zt.duration)))+'</section></div><div class="small">'+O_[we?zt.rule||1:zt.rule]+"</div>"+Ws(Te("back","Indietro"),Te("settings","Comandi e opzioni"),Ti("launch","Gioca &nbsp; \u25B8")))}function G_(i,t){let e=i?Ei:Ai,n=Pr[zt.realm].ids,s=n.length;do e=n[(n.indexOf(e)+t+s)%s];while(e===(i?Ai:Ei));i?Ei=e:Ai=e,Vi()}function Mr(){let i=!!mt,t=i?mt.sides[0]:Je[Sr],e=t.list,n=ka==="menu"?Gi("national",Je.map(c=>c.name),Sr):Tr(t)+t.name,s=gs("Formazione",'<div class="row">'+n+"</div>")+'<div class="top"><div class="row">'+Gi("form",Ya,t.form)+Gi("mind",["Difensiva","Equilibrata","Offensiva"],t.mind)+'</div><span class="small">'+(mt?"Cambi &nbsp; "+t.out.length+" / 5":"Convocati &nbsp; "+e.length)+"</span></div>",r='<div class="tactics"><div class="pitch"><svg viewBox="0 0 600 500" preserveAspectRatio="none" stroke="white" fill="none" stroke-width="2"><path d="M0 250h600M152 0v76h296V0M152 500v-76h296v76M227 0v27h146V0M227 500v-27h146v27"/><circle cx="300" cy="250" r="52"/></svg>',o=Uo(t.form);r+=o.map(([c,u,h],f)=>{let p=e[f],m=o.filter(d=>d[2]===h).length,x=50+u*(m===5?1.8:m===2?2.45:1.75),g=f?68-(h-1)*56:89;return'<button class="pos '+(Mi===f?"sel":"")+'" data-a="slot'+f+'" style="left:'+x+"%;top:"+g+'%"><i style="background:'+(f?t.shirt:"#ffd652")+";color:"+(!f||t.code==="GER"||t.light?"#051329":"white")+'">'+p.n+"</i><span>"+p.name+"</span>"+(mt?'<div class="bar" style="width:'+(mt.energy.get(p)??1)*100+'%"></div>':"")+"</button>"}).join(""),r+='</div><div class="bench"><div class="label">Panchina</div>'+e.slice(11).map((c,u)=>Te("slot"+(u+11),"<small>"+c.r+"</small><span>"+c.name+"</span>"+(t.out?.includes(c)?"Uscito":"<b>"+c.v+"</b>"),t.out?.includes(c)?"muted":Mi===u+11?"sel":"")).join("")+"</div></div>";let a=e[Mi],l=Se(".bench")?.scrollTop||0;xs("tactics",s+r+'<div class="top"><div>'+(a?"<b>"+a.name+" \xB7 "+a.r+" \xB7 "+a.v+"</b> &nbsp; Scegli con chi scambiarlo":"Seleziona due giocatori per scambiarli.")+"</div>"+Ti("back","Fatto")+"</div>"),Se(".bench").scrollTop=l}function V_(i){let t=mt?mt.sides[0]:Je[Sr],e=t.list;if(t.out?.includes(e[i]))return Tn("Giocatore gi\xE0 sostituito");if(Mi===-1||Mi===i)return Mi=Mi===i?-1:i,Mr();let n=Mi;if(mt&&[i,n].some(s=>mt.teams[0][s]?.off))return Tn("Un espulso non pu\xF2 essere sostituito");if(e[i].r==="POR"!=(e[n].r==="POR"))return Tn("Scegli un altro portiere");if(mt&&i<11!=n<11){if(t.out.length>=5)return Tn("Hai esaurito le cinque sostituzioni");t.out.push(e[H_(i,n)])}[e[i],e[n]]=[e[n],e[i]],Mi=-1,mt?mt.updateLineup():ms(),Mr()}var H_=Math.min,Mf;function gh(){let i=["No","S\xEC"],t=(e,n,s,r=zt[n])=>Rn(e,Gi(n,s,+r));xs("settings",gs("Impostazioni")+'<div class="opts"><section><h2>Partita</h2>'+t("Telecamera","cam",["Vicina","TV","Panoramica","Bordo campo"])+t("Grafica","quality",["Fluida","Alta","Ultra"])+t("Audio","sound",i)+t("Intro","intro",i)+t("Replay gol","replay",i)+t("Suggerimenti","hints",i)+Rn("Schermo",Te("full","Schermo intero"))+"</section><section><h2>Comandi</h2>"+Rn("Controller Xbox",Te("padview","Vedi i comandi"))+t("Vibrazione","rumble",i)+Rn("Tastiera e mouse",Te("controls","Configura"))+t("Mouse","mouse",["Spento","Solo pulsanti","Pulsanti e mira","Mira e movimento"])+'<div class="small">'+["Il mouse non fa nulla in partita.","I pulsanti del mouse funzionano come tasti.","Passaggi e tiri col mouse vanno verso il cursore. Nelle punizioni il cursore sposta il bersaglio.","Il giocatore corre verso il cursore. Passaggi e tiri vanno verso il cursore. I tasti di movimento hanno la precedenza."][zt.mouse]+"</div></section></div>"+Ws(Ti("back","Fatto")))}function Na(){let i=(n,s)=>{let r=qe?.name===n&&qe.slot===s,o=zt.bindings[n][s];return Te("bind-"+n+"-"+s,r?"Premi\u2026":wh(o),"binding"+(r?" waiting":o?"":" none"))},t=n=>"<h2>"+n+"</h2>"+oi.filter(s=>Ri[s].group===n).map(s=>Rn(Ri[s].name,'<span class="slots">'+i(s,0)+i(s,1)+"</span>")).join(""),e=Se(".wrap")?.scrollTop||0;xs("controls",gs("Comandi")+'<div class="small">'+(qe?"<b>Premi un tasto, un pulsante del mouse o gira la rotella.</b> Esc annulla."+(zt.bindings[qe.name][qe.slot]?" "+Te("unbind","Lascia vuoto","binding"):""):"Ogni azione ha due assegnazioni. Clicca su una per cambiarla. Lo stesso tasto pu\xF2 servire sia in attacco sia in difesa.")+'</div><div class="opts keys"><section>'+t("Movimento")+t("Partita")+"</section><section>"+t("Attacco")+t("Difesa")+"</section></div>"+Ws(Te("defaults","Ripristina tutto"),Ti("back","Fatto"))),Se(".wrap")&&(Se(".wrap").scrollTop=e)}function e0(){let i=e=>e.split(/( \+ | o | poi | \/ | e |Tieni )/).filter(Boolean).map(n=>/^( |Tieni)/.test(n)?n:"<kbd>"+n+"</kbd>").join(""),t=([e,n])=>"<h2>"+e+"</h2>"+n.map(([s,r])=>Rn(s,'<span class="combo">'+i(r)+"</span>")).join("");xs("padview",gs("Controller Xbox",'<span class="small">'+(br===null?"Collega il controller e premi un tasto":"Collegato")+"</span>")+'<div class="opts keys padkeys"><section>'+[0,1].map(e=>t(mf[e])).join("")+"</section><section>"+mf.slice(2).map(t).join("")+"</section></div>"+Ws(Ti("back","Fatto")))}function Ef(i){let{name:t,slot:e}=qe;if(i!=="Escape"){if(!Rr(i,t)){Tn(i.startsWith("Wheel")?"La rotella non si pu\xF2 tenere premuta. Scegli un tasto.":"Tasto non riconosciuto dal browser.");return}let n=Th(zt.bindings,t,e,i);typeof n=="string"?Tn("Tasto gi\xE0 usato: cambiato anche "+Ri[n].name):/^(Control|Alt|Meta)/.test(i)&&Tn("Attento: Ctrl, Alt e Cmd insieme ad altri tasti attivano le scorciatoie del browser"),ms()}qe=null,Na()}function W_(){vh="",Ha(),te="loading",wf.innerHTML="",Oa.innerHTML='<div class="layer"><h2>Ingresso in campo\u2026</h2></div>',setTimeout(()=>{try{Os?.place!==zt.stadium+"/"+zt.time&&(Os?.dispose(),Os=null,Os=Rm(Se("#world"),{stadium:zt.stadium,time:zt.time})),mt=new uh(Ai,Ei,zt,xh,Y_,!!we),document.body.className=cn?"live withpad":"live",Oa.innerHTML="",te="match",wr=!1,Xn&&Xn.gain.setTargetAtTime(.23,wi.currentTime,.2),Ze.reset(),zt.intro?xh("intro"):mt.begin(),Sf=performance.now(),Os(mt,0,zt)}catch(i){console.error(i),Vs(),xs("failed",gs("Grafica 3D")+"<div>WebGL 2 non \xE8 disponibile. Apri il gioco in Chrome o Edge con accelerazione grafica attiva.</div>"+Ws(Te("menu","Menu principale")))}},65)}function xh(i){let t=mt;if(i==="play"&&bi.querySelector(".banner")&&Se("#clock")){bi.querySelector(".banner").remove();return}if(i!=="play"&&Ha(),i==="half"||i==="end"){Ba();return}if(i==="pens"){let n=t.shot?.done?t.shot.aim===t.shot.save?"Parato!":"Gol!":t.penTurn?"Scegli dove tuffarti":"Scegli dove tirare";bi.innerHTML='<div class="banner">'+t.sides[0].code+" &nbsp; <b>"+t.pen.join(" \u2013 ")+"</b> &nbsp; "+t.sides[1].code+'</div><div class="introtext">Rigori &nbsp; / &nbsp; '+n+"</div>"+(cn?'<div class="skip aim">'+(t.penTurn?"<kbd>RS</kbd> tuffo":"<kbd>LS</kbd> direzione &nbsp; <kbd>B</kbd> tira")+"</div>":"")+'<div class="skip'+(cn?" gone":"")+'">'+Te("left","\u2190 Sinistra")+Te("center","\u2191 Centro")+Te("right","\u2192 Destra")+"</div>";return}if(i==="replay"||i==="goal"){let n=i==="replay"?"<b>\u25B6\uFE0E &nbsp; Replay</b> &nbsp; / &nbsp; "+t.scorer.player.name:"<b>Gol &nbsp; \xB7 &nbsp; "+t.sides[t.winnerGoal].name+"</b> &nbsp; "+t.scorer.player.name+" "+t.goals.at(-1).minute+"\u2032";bi.innerHTML='<div class="cinema"><div class="introtext">'+n+"</div>"+Te("advance","Salta &nbsp; <kbd>"+Do()+"</kbd>","skip")+"</div>";return}if(i==="close"){let n={half:["Fine primo tempo","Fine tempi regolamentari","Fine primo supplementare"][t.half-1],pens:"Si va ai rigori",end:t.golden()&&!t.pen?"Partita chiusa dal gol":"Fine partita"}[t.after];bi.innerHTML='<div class="cinema"><div class="introtext"><b>'+n+"</b> &nbsp; / &nbsp; "+t.sides[0].code+" "+t.score.join(" \u2013 ")+" "+t.sides[1].code+(t.pen?" &nbsp; ("+t.pen.join(" \u2013 ")+" d.c.r.)":"")+"</div>"+Te("advance","Salta &nbsp; <kbd>"+Do()+"</kbd>","skip")+"</div>",t.after==="end"&&Xn&&Xn.gain.setTargetAtTime(.9,wi.currentTime,.5);return}if(i==="foul"){let{p:n,q:s,card:r,pen:o}=t.offence;bi.innerHTML='<div class="cinema"><div class="introtext">'+(r?'<i class="card '+r+'"></i>':"")+"<b>"+(o?"Rigore":"Fallo")+"</b> &nbsp; / &nbsp; "+n.player.name+" su "+s.player.name+(r==="red"?" &nbsp; / &nbsp; Espulso":r?" &nbsp; / &nbsp; Ammonito":"")+"</div>"+Te("advance","Salta &nbsp; <kbd>"+Do()+"</kbd>","skip")+"</div>";return}if(i==="intro"){bi.innerHTML='<div class="cinema"><div class="introtext" id="caption"></div>'+Te("skip","Salta &nbsp; <kbd>"+Do()+"</kbd>","skip")+"</div>";return}let e=t.sides;bi.innerHTML='<div class="score"><span id="clock"></span><span>'+Tr(e[0])+e[0].code+"</span><strong>"+t.score.join(" &nbsp;\u2013&nbsp; ")+"</strong><span>"+e[1].code+" "+Tr(e[1])+'</span><span id="added"></span></div>'+Te("pause","\u2161 &nbsp; "+(cn?"Menu":"Esc"),"pause")+'<div id="who"><div id="name"></div><div id="energy"></div></div><canvas id="radar" width="320" height="196"></canvas>'+(i==="restart"?'<div class="banner">'+t.kind+" &nbsp; \xB7 &nbsp; <b>"+e[t.last].name+"</b>"+(t.fk&&t.last===0?'<div class="aim">'+$m()+": mira &nbsp; \xB7 &nbsp; Tieni <kbd>"+Fa("shoot")+"</kbd> e rilascia: tira"+(t.fk.pen?"":" &nbsp; \xB7 &nbsp; <kbd>"+Fa("pass")+"</kbd> passa")+"</div>":t.kind==="Rimessa laterale"&&t.last===0?'<div class="aim">'+$m()+": scegli il compagno &nbsp; \xB7 &nbsp; <kbd>"+Fa("pass")+"</kbd> corta &nbsp; \xB7 &nbsp; "+(cn?"tieni <kbd>A</kbd>":"<kbd>"+Fa("long")+"</kbd>")+" lunga</div>":cn&&t.kind==="Calcio d\u2019angolo"&&t.last===0?'<div class="aim"><kbd>X</kbd> cross &nbsp; \xB7 &nbsp; <kbd>A</kbd> corto</div>':"")+"</div>":i==="goal"?'<div class="banner celebrate"><h2>GOOOL!</h2><b>'+t.scorer.player.name+" &nbsp; "+t.goals.at(-1).minute+"\u2032</b></div>":"")+(zt.hints?'<div class="tip" id="tip"></div>':"")+'<div id="touch"><div id="pad"><i></i></div><section>'+["sprint","long","pass","shoot"].map(n=>'<button data-hold="'+n+'"></button>').join("")+"</section></div>",X_()}var $m=()=>cn?"<kbd>LS</kbd>":zt.mouse>1?"Direzioni o mouse":"Direzioni",vh="";function q_(){let i=mt,t=i.sides,e=i.selected;if(i.mode==="intro"){let h=i.elapsed,f=h<4.2?Ns[zt.stadium].name+" &nbsp; / &nbsp; <b>"+t[0].name+" \u2013 "+t[1].name+"</b>":h<7.7?"La terna arbitrale":h<11?"Sorteggio &nbsp; \xB7 &nbsp; "+t[0].code+" testa &nbsp; / &nbsp; "+t[1].code+" croce":(i.first?"Croce":"Testa")+" &nbsp; / &nbsp; Inizia <b>"+t[i.first].name+"</b>";vh!==f&&(Se("#caption").innerHTML=f,vh=f);return}if(!Se("#clock"))return;let[n,s,r]=i.clock();Se("#clock").textContent=n,Se("#added").textContent=s?s+"  "+(i.expired()&&i.mode==="play"?"Ultima azione":r):"",Se("#name").textContent=e.number+"  "+e.player.name+"  "+(i.dir[0]===1?"\u2192":"\u2190"),Se("#energy").style.width=100*(i.charge||e.energy)+"%",Se("#energy").style.background=i.charge?i.charge>.82?"orange":"white":"var(--lime)";let o=i.attacking(),a=Se("#touch"),l=i.held===e?"keeper":i.owner===e&&!e.idx?"feet":o?"attack":"defend";if(a.dataset.status!==l){a.dataset.status=l;let h=o?["Scatto","Filtra","Passa","Tira"]:["Scatto","Pressa","Cambia","Contrasto"];a.querySelectorAll("button").forEach((p,m)=>{p.textContent=h[m],p.dataset.hold=(o?["sprint","long","pass","shoot"]:["sprint","press","switch","shoot"])[m]});let f=Se("#tip");if(f){let p=m=>"<kbd>"+Fa(m)+"</kbd> ";f.innerHTML="<div>"+p("sprint")+" Scatto</div>"+(l==="keeper"||l==="feet"?"<div>"+p("pass")+(l==="feet"?"Passa ":"Con le mani ")+p("shoot")+"Lancio lungo (tieni: pi\xF9 forza)</div>":o?"<div>"+p("pass")+"Passa "+p("shoot")+"Tira "+p("long")+"Filtrante</div>":"<div>"+p("switch")+"Cambia (freccia bianca)"+(cn?" <kbd>A</kbd> Tieni: contieni":" \xB7 Tieni per pressare")+"</div><div>"+p("tackle")+"Contrasto "+p("slide")+"Scivolata</div>")}}Se("#who").classList.toggle("pressing",!o&&(cn?Ze.held(0,.08):ps().press)),Se("#radar").style.visibility=i.fk?"hidden":"";let u=Se("#radar").getContext("2d");u.clearRect(0,0,320,196),u.lineWidth=1.5,u.strokeStyle="#ffffff99",u.strokeRect(0,0,160,196),u.strokeRect(0,41,46,114),u.strokeRect(274,41,46,114),u.beginPath(),u.arc(160,98,25,0,Math.PI*2),u.stroke();for(let h of[...i.all.filter(f=>!f.off),i.orb])u.beginPath(),u.arc(160+h.x*2.99,98+h.z*2.8,h===e?7:4.7,0,Math.PI*2),u.fillStyle=h===i.orb?"#ffcd42":h===e?"#ceff04":h.team?"#ff5463":"#ecfeff",u.fill(),u.strokeStyle="#061521",u.stroke()}function Ba(){let i=mt,[t,e]=i.stats,n=t.pos+e.pos||1,s=Math.round(t.pos*100/n),r=i.mode==="end",o=i.mode==="half",a=(i.pen||i.score)[0]>(i.pen||i.score)[1],l=r?we?a?we.round===1?"Sei in finale!":"Campioni!":"Eliminazione":i.pen&&i.rule===5?"Fine dei rigori":i.golden()&&!i.pen?i.half>2?"Golden gol!":"Chi segna vince: finita!":i.half>2&&i.rule===4&&i.half===3?"Silver gol!":"Fine partita":o?["Intervallo","Si va ai supplementari","Intervallo dei supplementari"][i.half-1]:"Pausa",c=r?we?a&&we.round===1?Ti("final","Vai alla finale"):Ti("again","Nuovo torneo"):Ti("launch","Rivincita"):Ti("resume",o?["Secondo tempo","Primo supplementare","Secondo supplementare"][i.half-1]:"Riprendi"),u=i.sides,h=(f,p,m)=>Rn(f,'<span class="label">'+p+"</span><span>"+m+"</span>");xs(r?"end":o?"half":"pause",gs(l,'<span class="small">'+(we?we.round===1?"Semifinale":"Finale":"Amichevole")+" &nbsp; / &nbsp; "+(i.pen&&i.rule===5?"Solo rigori":i.stamp()+"\u2032")+"</span>")+'<section class="stat"><h2>'+Tr(u[0])+u[0].name+" &nbsp; <b>"+i.score.join(" \u2013 ")+"</b> &nbsp; "+u[1].name+" "+Tr(u[1])+"</h2>"+(i.pen?"<p>Rigori &nbsp; "+i.pen.join(" \u2013 ")+"</p>":"")+'<p class="small">'+i.goals.slice(-6).map(f=>u[f.team].code+" "+f.name+" "+f.minute+"\u2032").join(" &nbsp; \xB7 &nbsp; ")+"</p>"+h(s+"%","Possesso",100-s+"%")+h(t.shots,"Tiri",e.shots)+h(t.passes,"Passaggi",e.passes)+h(t.corners,"Angoli",e.corners)+h(t.fouls,"Falli",e.fouls)+h(t.cards,"Cartellini",e.cards)+"</section>"+(o?"<b>"+(i.half===2&&i.rule===3?"Golden gol: chi segna vince. ":i.half===2&&i.rule===4?"Silver gol: decide chi \xE8 avanti a fine tempo. ":"")+(i.half%2?"Ora attacchi verso sinistra \u2190":"Ora attacchi verso destra \u2192")+"</b>":"")+Ws(Te(r?"menu":"leave","Menu principale"),...r?[]:[Te("settings","Opzioni"),...["goal","replay","pens","foul"].includes(mt.mode)?[]:[Te("subs","Formazione")]],c))}function Ar(){!mt||wr||te!=="match"||["intro","close"].includes(mt.mode)||(wr=!0,Ha(),Ba())}function n0(){Oa.innerHTML="",wr=!1,te="match",Ha(),mt.mode==="half"?mt.second():xh(mt.mode)}function yh(){if(!(te==="menu"||te==="loading")){if(te==="match"){mt.mode==="intro"?mt.begin():["goal","replay","close"].includes(mt.mode)?mt.control("skip",ps()):Ar();return}if(te==="controls"||te==="padview"){qe=null,gh();return}if(te==="settings"){qe=null,Mf==="setup"?Vi():mt?Ba():Vs();return}if(te==="tactics"){Mi=-1,mt?Ba():ka==="setup"?Vi():Vs();return}if(te==="leave"){Ba();return}if(te==="pause"||te==="half"){n0();return}if(te==="setup"&&we?.round===2){xs("leaveFinal",gs("Uscire dal torneo?")+Ws(Te("menu","Esci"),Ti("returnFinal","Continua")));return}if(te==="leaveFinal")return Vi();Vs()}}function Cf(i){if(i.startsWith("bind-")){let[,t,e]=i.split("-");qe=qe?.name===t&&qe.slot===+e?null:{name:t,slot:+e},Na();return}if(i==="unbind"&&qe){Ff(zt.bindings,qe.name,qe.slot)||Tn("Serve almeno un tasto per ogni azione"),qe=null,ms(),Na();return}if(i==="defaults"){qe=null,zt.bindings=qa(),ms(),Na();return}if(i==="controls"){Na();return}if(i==="padview")return e0();if(i.startsWith("realm")){zt.realm=+i[5],[Ai,Ei]=Pr[zt.realm].ids,we&&(we={round:1}),ms(),Vi();return}if(qe=null,mh(),Tf("select"),i.startsWith("main")){qn=+i[4],qn<2?(we=qn?{round:1}:null,Vi()):qn===2?(Sr=Ai,ka="menu",Mr()):(Mf="menu",gh());return}if(i==="settings")Mf=te,gh();else if(i==="audio")zt.sound=!zt.sound,mh(),ms(),t0();else if(i==="full")try{(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()).catch(()=>Tn("Schermo intero non disponibile"))}catch{Tn("Schermo intero non disponibile")}else if(i==="back")yh();else if(i==="menu")Vs();else if(i==="leave")xs("leave",gs("Lasciare la partita?")+"Il risultato andr\xE0 perso."+Ws(Te("menu","Esci"),Ti("back","Annulla")));else if(i==="returnFinal")Vi();else if(i==="subs")ka=te,mt.energy=new Map(mt.all.map(t=>[t.player,t.energy])),Mr();else if(i.startsWith("edit"))Sr=+i[4]?Ei:Ai,ka="setup",Mr();else if(i.startsWith("slot"))V_(+i.slice(4));else if(i.startsWith("next")||i.startsWith("prev"))G_(+i[4],i.startsWith("prev")?-1:1);else if(i==="launch")W_();else if(i==="pause")Ar();else if(i==="resume")n0();else if(i==="skip")mt.begin();else if(i==="advance")mt.control("skip",ps());else if(i==="again")Vs(),qn=1,we={round:1},Vi();else if(i==="final"){let[t,e]=we.others,n=Math.floor(Math.random()*4),s=Math.floor(Math.random()*4);n===s&&(Math.random()<.5?n++:s++),we={round:2,result:Je[t].code+" "+n+" \u2013 "+s+" "+Je[e].code},Ei=n>s?t:e;let r=we;Vs(),we=r,Vi()}else["left","center","right"].includes(i)&&mt.penalty(["left","center","right"].indexOf(i)-1)}document.addEventListener("click",i=>{let t=i.target.closest("button[data-a]");t&&(t.blur(),Cf(t.dataset.a))});document.addEventListener("change",i=>{let t=i.target.dataset.k,e=+i.target.value;if(t==="national")Sr=e,Mi=-1,Mr();else if(t==="form"||t==="mind"){let n=mt?mt.sides[0]:Je[Sr];n[t]=e,mt&&mt.updateLineup(),Mr()}else zt[t]=t==="duration"?[1,2,3,5,10][e]:typeof zt[t]=="boolean"?!!e:e,mh(),t==="mouse"&&gh(),["stadium","time","rule"].includes(t)&&Vi(),t==="rumble"&&e&&s0(.4,.4,160);ms(),i.target.blur()});function Ha(){Yn={},Gs=null,Va=null,Ga={x:0,z:0},mt&&(mt.charge=0)}var ph=null,Km=0,Si={x:.5,y:.5,moved:-1e9};function ds(i){return Object.keys(Yn).some(t=>Yn[t]&&Ir(zt.bindings,i,t))}function gf(){return Os?.point(Si.x,Si.y)}function ps(i=""){let t=Ga.x+ds("right")-ds("left"),e=Ga.z+ds("down")-ds("up"),n=Math.hypot(t,e)||1,s={x:t/n,z:e/n,fast:ds("sprint"),shoot:Gs!==null&&!!Yn[Gs]&&(_f===mt.possessionId||mt.mode==="restart"&&(!!mt.fk||mt.kind==="Rinvio dal fondo")),press:Va!==null&&mt.time-Va>=.14&&(ds("switch")||ds("press"))};if(zt.mouse>1&&mt.fk&&mt.last===0&&mt.fk.t===null&&performance.now()-Si.moved<250)s.target=Os?.goal(Si.x,Si.y,52.5*mt.dir[0]);else if(zt.mouse===3&&!t&&!e&&!mt.fk&&Si.moved>0){let r=gf(),o=mt.selected,a=r?r.x-o.x:0,l=r?r.z-o.z:0,c=Math.hypot(a,l);c>1.1&&Object.assign(s,{x:a/c,z:l/c})}return zt.mouse>1&&mt.toss===null&&mt.kind==="Rimessa laterale"&&mt.mode==="restart"&&performance.now()-Si.moved<1500&&(s.aim=gf()),zt.mouse>1&&(/^(Mouse|Wheel)/.test(i)||zt.mouse===3&&i&&Si.moved>0)&&(s.aim=gf()),s}function Hs(i,t){if(!mt||te!=="match")return;Yn[i]=t;let e=mt.attacking(),n=Uf(zt.bindings,i,e);if(t&&n==="pause")return Ar();if(t&&n==="camera"){zt.cam=(zt.cam+1)%4,Tn("Telecamera: "+["Vicina","TV","Panoramica","Bordo campo"][zt.cam]),ms();return}if(["intro","goal","replay","foul","close"].includes(mt.mode)){t&&(["Space","Enter"].includes(i)||["pass","shoot"].some(s=>Ir(zt.bindings,s,i)))&&mt.control("skip",ps());return}if(mt.mode==="pens"){if(!t)return;let s=r=>Ir(zt.bindings,r,i);s("left")?mt.penalty(-1):s("right")?mt.penalty(1):(s("up")||i==="Space"||s("shoot")&&!i.startsWith("Mouse"))&&mt.penalty(0);return}if(!t&&Gs===i){Gs=null;let s=mt.mode==="restart"&&e;if(_f!==mt.possessionId+(s?1:0))return;(mt.owner===mt.selected||s)&&mt.control("shoot",ps(i));return}if(!t){ph===i&&mt.time-Km<.22&&mt.control("switch",ps()),ph===i&&(ph=null),!ds("switch")&&!ds("press")&&(Va=null);return}if(n==="switch"||n==="press"){e||(Va=mt.time-(n==="press"?.15:0));let s=ps(/^Mouse/.test(i)?i:""),r=mt.mode==="play"&&mt.selected===mt.closestDefender();n==="switch"&&r&&!(s.aim&&mt.outfield.some(o=>Math.hypot(o.x-s.aim.x,o.z-s.aim.z)<2.5))?(ph=i,Km=mt.time):(!r||n==="switch")&&mt.control("switch",s)}else n==="shoot"?(mt.owner===mt.selected||mt.mode==="restart")&&(Gs=i,_f=mt.possessionId+(mt.mode==="restart"?1:0)):["pass","long","tackle","slide"].includes(n)&&mt.control(n,ps(i))}document.addEventListener("keydown",i=>{let t=i.code;if(_h(!1),te==="controls"&&qe){i.preventDefault(),i.repeat||Ef(t);return}let e=oi.some(n=>Ir(zt.bindings,n,t));if(!((i.metaKey||i.ctrlKey||i.altKey)&&!(te==="match"&&e))){if(t==="Escape"){i.preventDefault(),i.repeat||yh();return}if(!(i.target.tagName==="SELECT"||i.target.tagName==="BUTTON"&&["Enter","Space"].includes(t))){if(te==="menu"&&["ArrowUp","ArrowDown","KeyW","KeyS","Enter","Space"].includes(t)){if(i.preventDefault(),i.repeat)return;t==="Enter"||t==="Space"?Cf("main"+qn):(Af(qn+(["ArrowUp","KeyW"].includes(t)?-1:1)),mh(),Tf("select"));return}if(te==="match")(e||!/^(Tab|F\d+)$/.test(t))&&i.preventDefault(),i.repeat||Hs(t,!0);else if(t==="Enter"&&!i.repeat){let n=Se(".primary");n&&n.click()}}}});document.addEventListener("keyup",i=>{Yn[i.code]&&Hs(i.code,!1),Yn[i.code]=!1});var zo=0;document.addEventListener("pointermove",i=>{i.pointerType==="mouse"&&(Si.x=i.clientX/innerWidth,Si.y=i.clientY/innerHeight,Si.moved=performance.now())});var i0=i=>te==="match"&&zt.mouse>0&&!i.target.closest?.("button,select,#pad");document.addEventListener("mousedown",i=>{if(_h(!1),i.sourceCapabilities?.firesTouchEvents)return;zo=0;let t="Mouse"+i.button;if(te==="controls"&&qe){if(i.target.closest?.('[data-a="unbind"]'))return;i.preventDefault(),i.stopPropagation(),zo=1/0,Ef(t)}else i0(i)&&(i.preventDefault(),Hs(t,!0))},!0);document.addEventListener("mouseup",i=>{let t="Mouse"+i.button;zo===1/0&&(zo=performance.now()+60),i.button>2&&(te==="match"||te==="controls")&&i.preventDefault(),Yn[t]&&Hs(t,!1),Yn[t]=!1},!0);for(let i of["click","auxclick"])document.addEventListener(i,t=>{performance.now()<zo?(zo=0,t.preventDefault(),t.stopPropagation()):i==="auxclick"&&te==="match"&&t.preventDefault()},!0);document.addEventListener("contextmenu",i=>{(te==="match"||te==="controls")&&i.preventDefault()});var jm=0;document.addEventListener("wheel",i=>{let t=i.deltaY<0?"WheelUp":"WheelDown",e=performance.now()-jm,n=te==="controls"&&qe;!n&&!i0(i)||(i.preventDefault(),jm=performance.now(),!(e<160||!i.deltaY)&&(n?Ef(t):(Hs(t,!0),Hs(t,!1),Yn[t]=!1)))},{passive:!1});window.addEventListener("blur",()=>{Ha(),Ar()});function X_(){let i=Se("#pad"),t=null;function e(n){if(t!==n.pointerId)return;let s=i.getBoundingClientRect(),r=n.clientX-s.left-s.width/2,o=n.clientY-s.top-s.height/2,a=Math.hypot(r,o)||1,l=Math.min(a,s.width*.31);Ga=a<5?{x:0,z:0}:{x:r/a,z:o/a},i.firstChild.style.transform="translate("+r/a*l+"px,"+o/a*l+"px)"}i.onpointerdown=n=>{i.setPointerCapture(n.pointerId),t=n.pointerId,e(n)},i.onpointermove=e,i.onlostpointercapture=()=>{Ga={x:0,z:0},t=null,i.firstChild.style.transform=""};for(let n of document.querySelectorAll("[data-hold]")){let s;n.onpointerdown=r=>{s="Touch"+n.dataset.hold,n.setPointerCapture(r.pointerId),Hs(s,!0)},n.onlostpointercapture=()=>{Yn[s]&&Hs(s,!1)}}}function _h(i){if(cn!==i){if(cn=i,document.body.classList.toggle("withpad",i),i||document.querySelectorAll(".padfocus").forEach(t=>t.classList.remove("padfocus")),te==="menu")Se(".legend kbd:last-of-type").textContent=Do();else if(te==="match"&&mt&&!["half","end"].includes(mt.mode)){let t=mt.charge,e={...Yn},n=Gs;vh="",bi.innerHTML="",xh(mt.mode),mt.charge=t,Yn=e,Gs=n,mt.mode==="play"&&bi.querySelector(".banner")?.remove()}}}function s0(i,t,e){if(!zt.rumble||!cn)return;navigator.getGamepads?.()[br]?.vibrationActuator?.playEffect?.("dual-rumble",{duration:e,strongMagnitude:i,weakMagnitude:t}).catch?.(()=>{})}function Y_(i){Tf(i);let t={shoot:[.25,.45,110],tackle:[.6,.3,140],post:[.7,.9,260],goal:[1,1,700]}[i];t&&s0(...t)}var xf=()=>[...document.querySelectorAll("#ui button, #ui select")].filter(i=>i.offsetParent&&!i.disabled),r0=i=>i.dataset.a||"k:"+i.dataset.k,Ua=i=>{let t=i.getBoundingClientRect();return[t.left+t.width/2,t.top+t.height/2]};function Po(i,t=!0){document.querySelectorAll(".padfocus").forEach(e=>e.classList.remove("padfocus")),i&&(yf=r0(i),i.classList.add("padfocus"),t&&i.scrollIntoView({block:"nearest"}))}function Z_(i){let t=xf();Zm!==te&&(Zm=te,Jm=i,yf="",Oi="wait");let e=t.find(d=>r0(d)===yf);if(te==="menu"?e=t[qn]:e||(e=Se("#ui .primary")||t[0]),e&&!e.classList.contains("padfocus")&&Po(e,te!=="padview"),["half","end"].includes(te)&&i-Jm<.6)return;if(Ze.down(1)||Ze.down(9)&&["pause","half"].includes(te))return yh();if(Ze.down(0)&&e){e.tagName==="SELECT"?cycle(e,1):e.click();return}let n=Se(".layer");if(Ze.right[2]>.3&&n&&(n.scrollTop+=Ze.right[1]*Ze.right[2]*14),Ze.down(4)||Ze.down(5)){let d=Ze.down(5)?1:-1,M=[...document.querySelectorAll(".tabs button")];if(M.length)return M[(M.findIndex(S=>S.classList.contains("on"))+d+M.length)%M.length].click();let y=document.querySelectorAll(".opts > section")[d>0?1:0],v=y&&xf().find(S=>y.contains(S));v&&Po(v);return}let[s,r,o]=Ze.left,a=Math.abs(s),l=Math.abs(r),c=Ze.on[15]?"right":Ze.on[14]?"left":Ze.on[13]?"down":Ze.on[12]?"up":"";if(!c&&o>(Oi?.3:.5)&&(c=a>l?s>0?"right":"left":r>0?"down":"up",Oi&&c!==Oi&&Math.max(a,l)<1.7*Math.min(a,l)&&(c=Oi)),!c){Oi="";return}if(Oi==="wait"||c===Oi&&i<Ym)return;Ym=i+(c===Oi?.15:.4),Oi=c;let u=c==="right"?1:c==="left"?-1:0,h=c==="down"?1:c==="up"?-1:0;if(te==="menu"){h&&Af(qn+h),Po(xf()[qn]);return}if(!e)return;if(u&&e.tagName==="SELECT")return cycle(e,u);let[f,p]=Ua(e),m=e.getBoundingClientRect();if(u){let d=t.filter(M=>Math.abs(Ua(M)[1]-p)<m.height*.6).sort((M,y)=>Ua(M)[0]-Ua(y)[0]);if(d.length>1)return Po(d[(d.indexOf(e)+u+d.length)%d.length])}let x=null,g=1e9;for(let d of t){if(d===e)continue;let[M,y]=Ua(d),v=u?(M-f)*u:(y-p)*h,S=Math.abs(u?y-p:M-f);if(v<8)continue;let b=v+S*(u?2.4:.55);b<g&&([x,g]=[d,b])}if(x)return Po(x);if(h){if(n){let d=n.scrollTop;if(n.scrollTop+=h*90,n.scrollTop!==d)return}Po(t[(t.indexOf(e)+h+t.length)%t.length])}}function J_(i){let t=null;try{let e=[...navigator.getGamepads?.()||[]].filter(n=>n?.connected&&n.buttons.length>=16);t=e.find(n=>n.index===br)||e.find(n=>n.buttons.some(s=>s.pressed))||null}catch{}return!t||(br!==t.index&&(br=t.index,Ze.on=[],Tn("Controller collegato"),te==="padview"&&e0()),Ze.read(t,i/1e3)&&_h(!0),!cn)?null:te!=="match"?(Ze.reset(),Z_(i/1e3),null):!mt||wr?null:Ze.play(mt,(e,n)=>{e==="note"?Tn(n):e==="camera"?(zt.cam=(zt.cam+1)%4,Tn("Telecamera: "+["Vicina","TV","Panoramica","Bordo campo"][zt.cam]),ms()):e==="pause"?Ar():e==="squad"&&(Ar(),te==="pause"&&Cf("subs"))})}window.addEventListener("gamepaddisconnected",i=>{i.gamepad.index===br&&(br=null,Tn("Controller scollegato"),cn&&(_h(!1),Ar()))});var Sf=performance.now();function o0(i){let t=Math.max(0,Math.min(mt?.mode==="intro"?.45:.125,(i-Sf)/1e3));Sf=i;let e=J_(i);if(mt&&te==="match"&&!wr){let n=e||ps();for(let s=t;s>0&&te==="match";s-=1/90)mt.tick(Math.min(s,1/90),n);te==="match"&&(Os(mt,t,zt),q_())}requestAnimationFrame(o0)}Vs();requestAnimationFrame(o0);
