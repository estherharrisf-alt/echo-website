/** Drawing for the clearing and forwarding page. Illustrative only: it shows no real vessel or port. */
const BOX = 46;
const colours = { r: "#d6152d", n: "#1b439c", w: "#f6e8cb", o: "#e0a030", t: "#2f7d7a" };
const stacks = ["rnw", "wro", "nrtr", "own", "rwnr", "tnr", "nwo"];

export function PortArt() {
  return (
    <svg viewBox="0 0 700 440" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Drawing of a container ship at a port crane">
      <defs>
        <linearGradient id="port-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2f86d6" /><stop offset="1" stopColor="#d5ecf7" /></linearGradient>
        <linearGradient id="port-sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2a78a8" /><stop offset="1" stopColor="#0f4a78" /></linearGradient>
      </defs>
      <rect width="700" height="440" fill="url(#port-sky)" />
      <path d="M60 92q8-32 44-26q22-36 62-16q36-10 44 22q32 2 32 20Z" fill="#fff" opacity=".9" />
      <path d="M0 290Q90 248 200 274T430 262T700 250V330H0Z" fill="#8fbf9a" />
      <path d="M0 304Q150 272 320 294T700 280V340H0Z" fill="#5b9a68" />
      <rect y="312" width="700" height="128" fill="url(#port-sea)" />
      {stacks.map((s, i) => [...s].map((c, j) => {
        const x = 150 + i * (BOX + 3);
        const y = 274 - (j + 1) * 27;
        return (
          <g key={`${i}-${j}`}>
            <rect x={x} y={y} width={BOX} height="26" fill={colours[c as keyof typeof colours]} />
            <path d={`M${x + 8} ${y + 4}v18M${x + 16} ${y + 4}v18M${x + 24} ${y + 4}v18M${x + 32} ${y + 4}v18`} stroke="#000" strokeOpacity=".16" strokeWidth="3" />
            <path d={`M${x} ${y + 23}h${BOX}v3h-${BOX}Z`} fill="#000" opacity=".2" />
          </g>
        );
      }))}
      <path d="M62 274V166H128V274Z" fill="#fffdf6" /><path d="M108 166H128V274H108Z" fill="#d9cdb4" />
      <path d="M50 152H140V168H50Z" fill="#fffdf6" /><path d="M56 172H122V188H56Z" fill="#24507f" />
      <path d="M74 206h12v10H74ZM96 206h12v10H96ZM74 230h12v10H74ZM96 230h12v10H96Z" fill="#24507f" />
      <path d="M80 152V116H108V152Z" fill="#d6152d" /><path d="M80 126H108V134H80Z" fill="#fff" />
      <path d="M22 270H540L500 356H58Z" fill="#07266e" /><path d="M22 270H540L536 279H26Z" fill="#fff" />
      <path d="M46 332H511L500 356H58Z" fill="#a90f23" />
      <path d="M0 352q18-9 36 0t36 0t36 0t36 0t36 0t36 0t36 0t36 0t36 0t36 0t36 0t36 0t36 0t36 0t36 0t36 0t36 0t36 0t36 0t36 0V440H0Z" fill="#1b6494" />
      <path d="M556 344H700V440H556Z" fill="#c9c2b2" /><path d="M556 344H700V356H556Z" fill="#e6e0d2" />
      <path d="M584 344V96M660 344V96M584 220L660 150M584 150L660 220M584 344L660 250" fill="none" stroke="#e0a030" strokeWidth="12" />
      <path d="M330 90H700V108H330Z" fill="#e0a030" /><path d="M330 103H700V108H330Z" fill="#b57c1c" />
      <path d="M622 90V34L380 90M622 34L700 74" fill="none" stroke="#b57c1c" strokeWidth="6" />
      <rect x="592" y="108" width="60" height="30" fill="#fffdf6" /><path d="M598 114h22v14h-22Z" fill="#24507f" />
      <path d="M378 108V146M424 108V146" stroke="#23272f" strokeWidth="3" /><rect x="374" y="146" width="54" height="7" fill="#23272f" />
      <rect x="378" y="153" width={BOX} height="26" fill="#d6152d" /><path d="M386 157v18M394 157v18M402 157v18M410 157v18" stroke="#000" strokeOpacity=".16" strokeWidth="3" />
    </svg>
  );
}
