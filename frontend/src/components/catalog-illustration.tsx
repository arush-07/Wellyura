type CatalogKind = "universities" | "programmes" | "countries";

const content = {
  universities: { labels: ["LEARN", "RESEARCH", "CAMPUS", "GROW"], tagline: "MORE THAN A DEGREE.", description: "University building representing learning, research, campus life and growth" },
  programmes: { labels: ["SUBJECT", "SKILLS", "PATH", "FUTURE"], tagline: "SHAPE YOUR STUDY PATH.", description: "Open book and graduation cap representing academic pathways" },
  countries: { labels: ["LIVE", "EXPLORE", "STUDY", "BELONG"], tagline: "FIND YOUR NEXT DESTINATION.", description: "Symbolic connected globe representing international study destinations" },
} as const;

function UniversityArt() {
  return (
    <g stroke="#11162b" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round">
      <g className="catalog-art-stage catalog-art-step-1">
        <rect x="150" y="218" width="160" height="10" rx="1" fill="#eebda8" />
        <rect x="142" y="228" width="176" height="7" rx="1" fill="#d4e7ae" />
        <path d="M142 235 H318" fill="none" />
      </g>
      <g className="catalog-art-stage catalog-art-step-2">
        {[162, 201, 240, 279].map((x) => (
          <rect key={x} x={x} y="144" width="19" height="74" rx="2" fill="#fffaf1" />
        ))}
        <rect x="151" y="132" width="158" height="12" fill="#eebda8" />
      </g>
      <g className="catalog-art-stage catalog-art-step-3">
        <path d="M141 132 L230 72 L319 132 Z" fill="#11162b" />
        <path d="M161 124 L230 88 L299 124 Z" fill="#fffaf1" />
        <circle cx="230" cy="110" r="9" fill="#f0c4ae" />
        <path d="M230 72 V46 L266 53 L230 62" fill="#f46b49" />
      </g>
    </g>
  );
}

function ProgrammeArt() {
  return (
    <g stroke="#11162b" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round">
      <g className="catalog-art-stage catalog-art-step-1">
        <path d="M230 168 Q189 143 145 157 V218 Q190 209 230 236 Q270 209 315 218 V157 Q271 143 230 168 Z" fill="#fffaf1" />
        <path d="M230 168 V236" fill="none" />
        <path d="M158 175 Q188 168 216 186 M158 190 Q188 183 216 201 M244 186 Q272 168 302 175 M244 201 Q272 183 302 190" fill="none" stroke="#92948d" strokeWidth="1.6" />
      </g>
      <g className="catalog-art-stage catalog-art-step-2">
        <path d="M193 95 V127 Q230 149 267 127 V95" fill="#d4e7ae" />
        <path d="M163 85 L230 54 L297 85 L230 116 Z" fill="#11162b" />
        <path d="M297 85 V127" fill="none" />
        <circle cx="297" cy="132" r="5" fill="#f46b49" />
      </g>
      <g className="catalog-art-stage catalog-art-step-3">
        <circle cx="132" cy="145" r="11" fill="#eebda8" />
        <path d="M127 145 H137 M132 140 V150" fill="none" />
        <circle cx="328" cy="145" r="11" fill="#d4e7ae" />
        <path d="M323 145 L327 149 L333 141" fill="none" />
      </g>
    </g>
  );
}

function CountryArt() {
  return (
    <g strokeLinejoin="round" strokeLinecap="round">
      <g className="catalog-art-stage catalog-art-step-1">
        <circle cx="230" cy="152" r="90" fill="#fffaf1" stroke="#11162b" strokeWidth="2.5" />
        <g stroke="#11162b" strokeWidth="1.2" fill="none" opacity=".42">
          <ellipse cx="230" cy="152" rx="42" ry="90" />
          <path d="M140 152 H320 M153 106 Q230 138 307 106 M153 198 Q230 166 307 198 M230 62 V242" />
        </g>
      </g>
      <g className="catalog-art-stage catalog-art-step-2" fill="#d4e7ae" stroke="#11162b" strokeWidth="1.5">
        <path d="M161 102 L180 87 L199 91 L216 113 L199 130 L203 144 L187 147 L173 125 Z" />
        <path d="M201 153 L223 164 L221 190 L209 219 L198 194 L192 171 Z" />
        <path d="M243 96 L268 82 L294 100 L309 121 L294 140 L270 132 L252 151 L237 130 L229 115 Z" />
        <path d="M244 147 L265 148 L274 170 L259 201 L242 179 L234 160 Z" />
        <path d="M279 194 L298 184 L311 201 L297 216 L280 211 Z" />
      </g>
      <g className="catalog-art-stage catalog-art-step-3">
        <g stroke="#f46b49" strokeWidth="2" strokeDasharray="4 4" fill="none">
          <path d="M184 109 Q213 42 255 106 M255 106 Q333 109 297 198 M184 109 Q135 186 203 189" />
        </g>
        {[[184,109],[255,106],[297,198],[203,189]].map(([x,y]) => (
          <g key={x}>
            <circle cx={x} cy={y} r="7" fill="#fffaf1" stroke="#11162b" strokeWidth="1.5" />
            <circle cx={x} cy={y} r="3.5" fill="#f46b49" />
          </g>
        ))}
      </g>
    </g>
  );
}

export function CatalogIllustration({ kind }: { kind: CatalogKind }) {
  const { labels, tagline, description } = content[kind];
  return (
    <svg className="catalog-illustration" viewBox="0 0 460 350" role="img" aria-label={description}>
      <circle cx="230" cy="152" r="105" fill="#e8e5da" />
      <circle cx="230" cy="152" r="125" fill="none" stroke="#c9c6ba" strokeDasharray="3 6" />
      {kind === "universities" ? <UniversityArt /> : kind === "programmes" ? <ProgrammeArt /> : <CountryArt />}
      <g className="catalog-art-stage catalog-art-step-4" stroke="#92948d" strokeDasharray="3 4" strokeWidth="1.2" fill="none">
        <path d="M140 151 H48 V129 M320 151 H412 V129 M149 210 H48 V231 M311 210 H412 V231" />
      </g>
      <g className="catalog-art-stage catalog-art-step-5" fill="#11162b" fontSize="10.5" fontWeight="700" letterSpacing="1.2" textAnchor="middle">
        <text x="48" y="118">{labels[0]}</text>
        <text x="412" y="118">{labels[1]}</text>
        <text x="48" y="246">{labels[2]}</text>
        <text x="412" y="246">{labels[3]}</text>
      </g>
      <g className="catalog-art-stage catalog-art-step-6">
        <path d="M215 302 H245" stroke="#f46b49" strokeWidth="3" strokeLinecap="round" />
        <text x="230" y="327" fill="#11162b" fontSize="11.5" fontWeight="700" letterSpacing="1.7" textAnchor="middle">{tagline}</text>
      </g>
    </svg>
  );
}
