/** Draws the homepage house once; it is shown as a plan and as the finished building. */
export function scene(cls: "plan" | "built"): string {
const P=(d: string,f: string,k='')=>`<path d="${d}" fill="${f}" ${k}/>`,R=(x: number,y: number,w: number,h: number,f: string,k='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" ${k}/>`;
const win=(x: number,y: number,w: number,h: number)=>R(x-7,y-7,w+14,h+14,'#fffdf6')+R(x,y,w,h,'url(#gl)')+P(`M${x} ${y+h*.75}L${x+w*.6} ${y}H${x+w*.85}L${x} ${y+h}Z`,'#fff','opacity=".25" class="fx"')+R(x+w/2-2,y,4,h,'#fffdf6')+R(x-12,y+h+7,w+24,8,'#d9cdb4');
const palm=(x: number,y: number,s: number,o: string)=>{const f=([a, l]: readonly [number, number])=>`<g transform="rotate(${a})">${P(`M0 0Q${l*.5} ${-l*.34} ${l} ${l*.12}Q${l*.52} ${-l*.1} 0 0Z`,o)}</g>`;return `<g transform="translate(${x} ${y}) scale(${s})">${P('M-7 0Q-2 -130 20 -262L31 -260Q14 -130 11 0Z','#7d6248')}${P('M3 0Q8 -130 26 -261L31 -260Q14 -130 11 0Z','#5e4833','class="fx"')}<g transform="translate(25 -262)">${[[-8,120] as const,[28,112] as const,[-48,104] as const,[62,88] as const,[-96,84] as const].map(a=>f(a)).join('')}<g transform="scale(-1 1)">${[[-4,122] as const,[30,110] as const,[-42,106] as const,[64,86] as const].map(a=>f(a)).join('')}</g></g></g>`};
  let blocks='';for(let r=0;r<11;r++)for(let c=0;c<3;c++)blocks+=R(592+c*21,292+r*22,15,16,'#6f5a45');
  let bal='';for(let x=346;x<520;x+=14)bal+=R(x,350,4,40,'#fffdf6');
  let ribs='';for(let i=1;i<12;i++){ribs+=P(`M${385+i*21.5} 158L${318+i*33} 246`,'none','stroke="#8f0c1f" stroke-width="2" class="fx"')}
  let pan='';for(let i=0;i<4;i++)pan+=P(`M${440+i*42} 178h36l10 44h-38Z`,'#0c1f4e','stroke="#c9d6f8" stroke-width="2"')+P(`M${444+i*42} 200h36`,'none','stroke="#c9d6f8" stroke-width="1.5"');
const D=(x1: number,y1: number,x2: number,y2: number,t: string,tx: number,ty: number,rot='')=>`<path d="M${x1} ${y1}L${x2} ${y2}" stroke="#fff" stroke-width="1.6"/>${x1===x2?`<path d="M${x1-8} ${y1+8}l16 -16M${x2-8} ${y2+8}l16 -16" stroke="#fff" stroke-width="2"/>`:`<path d="M${x1-8} ${y1+8}l16 -16M${x2-8} ${y2+8}l16 -16" stroke="#fff" stroke-width="2"/>`}<text x="${tx}" y="${ty}" ${rot} fill="#fff" font-size="19" font-weight="600" text-anchor="middle" font-family="inherit">${t}</text>`;
return `<svg class="${cls}" viewBox="0 0 900 720" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><defs>
<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2f86d6"/><stop offset="1" stop-color="#d5ecf7"/></linearGradient>
<linearGradient id="gl" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#7fb4dc"/><stop offset="1" stop-color="#24507f"/></linearGradient>
<linearGradient id="gr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c9683c"/><stop offset="1" stop-color="#a24a26"/></linearGradient></defs>
<g class="fx">${R(0,-300,900,1100,'url(#sky)')}${P('M60 150q10-42 58-36q26-46 76-22q44-14 54 26q44 0 44 32Z','#fff','opacity=".9"')}${P('M640 96q8-26 40-22q20-32 56-14q36-8 40 20q30 2 30 16Z','#fff','opacity=".8"')}
${P('M0 520Q120 440 260 486T560 470T900 452V600H0Z','#8fbf9a')}${P('M0 548Q180 492 380 528T900 506V620H0Z','#5b9a68')}</g>
<g class="fill">${palm(120,572,1.12,'#2f7d46')}${palm(210,566,.8,'#3f9355')}
${P('M752 566L768 330M846 566L830 330M756 510L842 420M760 420L842 510M762 420H836','none','stroke="#56606e" stroke-width="8" class="k"')}${R(752,318,94,14,'#56606e')}${P('M758 318V232Q758 218 772 216L790 206H808L826 216Q840 218 840 232V318Z','#23272f')}${P('M758 246H840M758 270H840M758 294H840','none','stroke="#4c5463" stroke-width="4"')}${P('M766 316V236Q766 224 776 222V316Z','#5d6677','class="fx"')}
${R(180,404,156,162,'#e2cfae')}${R(164,388,172,18,'#fffdf6')}${win(214,446,80,62)}
${R(330,240,372,326,'#f6e8cb')}${P('M702 240H640V566H702Z','#dcc69f','class="fx"')}${R(330,246,372,20,'#7d6248','opacity=".35" class="fx"')}
${R(584,284,72,250,'#b79b74')}${blocks}
${win(364,292,58,58)}${R(446,282,62,108,'#fffdf6')}${R(452,288,50,102,'url(#gl)')}
${R(330,390,240,176,'#a58a63','opacity=".32" class="fx"')}
${win(362,438,70,66)}${R(462,428,74,138,'#fffdf6')}${R(470,436,58,130,'#7a3a1f')}${R(478,448,18,48,'#93502f')}${R(502,448,18,48,'#93502f')}${R(478,506,42,50,'#93502f')}
${bal}${R(340,342,184,9,'#fffdf6')}${R(330,390,244,16,'#fffdf6')}${R(330,406,244,8,'#7d6248','opacity=".4" class="fx"')}${R(336,406,15,160,'#fffdf6')}${R(552,406,15,160,'#fffdf6')}${R(562,406,5,160,'#d3c5a7','class="fx"')}
${P('M302 246L386 158H646L730 246Z','#d6152d')}${P('M646 158L730 246H664L600 158Z','#a90f23','class="fx"')}${ribs}${P('M386 158H646V165H380Z','#f0596b','class="fx"')}${R(298,243,436,13,'#fffdf6')}${pan}
${R(440,566,118,10,'#e9dfca')}${R(428,576,142,12,'#d3c5a7')}
${P('M900 498H676V570H900Z','#efe0c1')}${R(668,488,232,12,'#fffdf6')}${R(664,480,26,92,'#fffdf6')}
</g>
<g class="fx">${P('M0 566H900V800H0Z','#5f9d4c')}${P('M0 566H900V582Q500 600 0 584Z','#477f3a')}${P('M428 588H570L720 800H250Z','url(#gr)')}${P('M676 570H900V590L690 584Z','#2f5f2c','opacity=".6"')}${P('M180 574q22-34 48-14q24-30 48 0q30-22 50 14Z','#2f7d46')}${P('M592 578q14-30 38-14q26-24 40 14Z','#2f7d46')}</g>
<g class="dim"><path d="M0 588H900" stroke="#c9d6f8" stroke-width="2"/>${D(180,622,702,622,'19.6 m',300,650)}${D(150,404,150,566,'3.2 m',134,485,'transform="rotate(-90 134 485)"')}<path d="M302 246H60" stroke="#c9d6f8" stroke-dasharray="9 7" stroke-width="1.5"/><text x="290" y="234" text-anchor="end" fill="#fff" font-size="18" font-weight="600" font-family="inherit">Eaves level</text></g></svg>`}
