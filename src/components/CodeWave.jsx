import './CodeWave.css';

const lanes = [
  { x: 65, bend: 397, end: 523, color: '#416dff', fine: true },
  { x: 96, bend: 421, end: 552, color: '#4794ff' },
  { x: 127, bend: 444, end: 575, color: '#416dff', fine: true },
  { x: 160, bend: 460, end: 598, color: '#28cfaa' },
  { x: 194, bend: 477, end: 620, color: '#4794ff' },
  { x: 230, bend: 495, end: 641, color: '#416dff', fine: true },
  { x: 264, bend: 510, end: 659, color: '#c8f26a' },
  { x: 298, bend: 523, end: 678, color: '#4794ff', fine: true },
  { x: 333, bend: 539, end: 698, color: '#ffae24' },
  { x: 370, bend: 555, end: 717, color: '#28cfaa' },
  { x: 406, bend: 574, end: 740, color: '#416dff', fine: true },
  { x: 446, bend: 586, end: 768, color: '#4794ff' },
  { x: 490, bend: 608, end: 817, color: '#28cfaa', fine: true },
  { x: 538, bend: 635, end: 858, color: '#4794ff' },
];

const codeColumns = [
  { x: 481, offset: 12, tokens: ['const', '{', 'await', '()', 'return', '}'] },
  { x: 552, offset: 98, tokens: ['let', '=', '[]', '=>', 'map()', ';'] },
  { x: 624, offset: 46, tokens: ['{', 'async', '()', '=>', '</>', '}'] },
  { x: 715, offset: 178, tokens: ['const', '[]', 'map()', '=>', '()', ';'] },
  { x: 790, offset: 70, tokens: ['let', '{', 'await', '</>', 'return', '}'] },
];

export default function CodeWave() {
  return (
    <svg className="code-wave" viewBox="0 0 1280 760" preserveAspectRatio="none" aria-hidden="true">
      {[false, true].map((mirror) => (
        <g key={String(mirror)} transform={mirror ? 'translate(1280 0) scale(-1 1)' : undefined}>
          {lanes.map(({ x, bend, end, color, fine }, index) => {
            const path = `M ${x} -26 V ${bend} C ${x} ${end - 24}, ${x * 0.58} ${end}, -48 ${end}`;
            const delay = (index * 173 + (mirror ? 310 : 0)) % 740;

            return (
              <g
                key={x}
                className={fine ? 'code-wave__fine' : undefined}
                style={{
                  '--trail-color': color,
                  '--trail-delay': `${delay}ms`,
                  '--trail-duration': `${2800 + index * 190 + (mirror ? 140 : 0)}ms`,
                }}
              >
                <path className="code-wave__rail" d={path} />
                <path className="code-wave__light" d={path} pathLength="1" />
              </g>
            );
          })}
        </g>
      ))}
      <g className="code-wave__code">
        {codeColumns.map(({ x, offset, tokens }, index) => (
          <g key={x} style={{ '--code-delay': `${index * -2}s` }}>
            {[...tokens, ...tokens, ...tokens].map((token, row) => (
              <text key={row} x={x} y={offset + row * 46 - 276}>{token}</text>
            ))}
          </g>
        ))}
      </g>
    </svg>
  );
}
