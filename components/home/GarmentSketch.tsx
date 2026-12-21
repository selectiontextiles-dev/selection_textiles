const fabrics = {
  double: '#233556',
  single: '#494747',
  bandhgala: '#182740',
  shirt: '#fffefa',
  modi: '#792e37',
  sherwani: '#1f5444',
};

export type Cut = keyof typeof fabrics;

// Small, front-on tailoring drawings. Each style has its own collar, placket and hem.
export function GarmentSketch({ cut }: { cut: Cut }) {
  const shirt = cut === 'shirt';
  const waistcoat = cut === 'modi';
  const long = cut === 'sherwani';
  const suit = cut === 'double' || cut === 'single';
  const cloth = fabrics[cut];
  const trim = shirt ? '#747c79' : '#e1d3b7';
  const buttons = long || waistcoat ? '#e4be73' : trim;

  return (
    <svg viewBox="0 0 80 88" aria-hidden="true" fill={cloth} stroke={shirt ? '#868b88' : '#192c30'}
      strokeWidth="1" strokeLinejoin="round" strokeLinecap="round"
      className="h-[3.25rem] w-auto transition-transform duration-300 motion-safe:group-hover:-translate-y-1 md:h-16 xl:h-[4.7rem]">
      <g transform={long ? 'translate(4 0) scale(.9 1)' : 'translate(0 4)'}>
        {!waistcoat && (
          <path d="M18 14Q13 15 12 23L6 68L16 70L23 29H57L64 70L74 68L68 23Q67 15 62 14L40 7Z" />
        )}
        <path d={waistcoat
          ? 'M30 9L19 14Q25 30 19 37L18 65L34 72L40 65L46 72L62 65L61 37Q55 30 61 14L50 9Z'
          : 'M30 9L17 14Q22 26 21 43L' + (long ? '16 84L38 82L40 60L42 82L64 84' :
            shirt ? '18 68Q38 78 62 68' : '18 69Q36 74 40 68Q44 74 62 69') + 'L59 43Q58 26 63 14L50 9Z'} />
        <g stroke={trim} strokeWidth=".75" fill="none">
          {!waistcoat && <path d={shirt ? 'M7 61L17 63M63 63L73 61' : 'M7 65L16 67M64 67L73 65'} />}
          {!shirt && <path d="M23 50L34 51V54L23 53ZM46 51L57 50V53L46 54Z" />}
          {shirt ? <path d="M46 29H56V38L51 40L46 38Z" /> : <>
            <path d="M47 30L57 28" />
            <path fill="#e1d3b7" d="M48 29L52 25L53 27L56 25V28Z" />
          </>}
          {suit ? <>
            <path fill="#fffdf4" d="M30 9L40 35L50 9L44 6H36Z" />
            <path fill={cloth} d="M36 10H44L41 14L43 26L40 34L37 26L39 14Z" />
            <path d="M31 8L25 19L30 20L24 22L40 41L56 22L50 20L55 19L49 8M30 9L40 36L50 9" />
            <path d={cut === 'double' ? 'M31 28L46 46V70' : 'M40 41V68'} />
          </> : <>
            <path d="M40 12V65" />
            {Array.from({ length: 6 }, (_, i) => (
              <circle key={i} cx="40" cy={18 + 8 * i} r="1.25" fill={buttons} stroke={cloth} strokeWidth=".4" />
            ))}
          </>}
          {long && <>
            <path stroke={buttons} d="M29 10L20 15M51 10L60 15M37 14V79L17 81M43 14V79L63 81" />
            <path stroke={buttons} strokeWidth="1.6" strokeDasharray="1 7" d="M28 23V47M33 19V47M47 33V47M52 33V47M25 60V79M32 56V79M48 56V79M55 60V79" />
          </>}
        </g>
        {shirt ? <path d="M30 9L34 4H46L50 9L46 19L40 12L34 19ZM34 5L40 12L46 5M38 16V72" />
          : suit ? (cut === 'double' ? [34,46] : [40]).map(x => (
            <g key={x} stroke="none" fill={buttons}>
              <circle cx={x} cy="45" r="1.25"/><circle cx={x} cy="54" r="1.25"/>
            </g>
          )) : <path stroke={trim} strokeWidth=".85" d="M30 10L31 4Q40 2 49 4L50 10L42 13L40 10L38 13ZM31 5L40 10L49 5" />}
      </g>
    </svg>
  );
}
