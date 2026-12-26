type CatalogKind = "universities" | "programmes" | "countries" | "accommodation" | "london" | "referral";

const content = {
  accommodation: { labels: ["REST", "STUDY", "LIVE", "BELONG"], tagline: "MAKE YOURSELF AT HOME.", description: "Student home with bedroom, study and living spaces" },
  london: { labels: ["STUDY", "EXPLORE", "LIVE", "BELONG"], tagline: "MAKE LONDON YOUR HOME.", description: "London skyline with Big Ben and the London Eye" },
  referral: { labels: ["SHARE", "CONNECT", "INVITE", "REWARD"], tagline: "GOOD THINGS ARE BETTER SHARED.", description: "Gift representing the referral programme" },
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

function HomeArt() {
  return (
    <g stroke="#11162b" strokeWidth="2.8" strokeLinejoin="round" strokeLinecap="round">
      <g className="catalog-art-stage catalog-art-step-1">
        <path d="M150 133 H310 V235 H150 Z" fill="#fffaf1" />
        <path d="M215 133 V235 M150 184 H310 M140 235 H320" fill="none" />
        <path d="M265 94 V64 H283 V110" fill="#eebda8" />
        <path d="M132 134 L230 55 L328 134 L315 144 L230 75 L145 144 Z" fill="#11162b" />
        <circle cx="230" cy="111" r="12" fill="#eebda8" />
        <path d="M218 111 H242 M230 99 V123" fill="none" />
      </g>
      <g className="catalog-art-stage catalog-art-step-2">
        <rect x="158" y="147" width="48" height="24" rx="3" fill="#d4e7ae" />
        <rect x="161" y="150" width="17" height="10" rx="2" fill="#fffaf1" />
        <path d="M158 171 H206 M158 171 V178 M206 171 V178" fill="none" />
        <rect x="240" y="145" width="33" height="20" rx="2" fill="#eebda8" />
        <path d="M256 165 V171 M230 171 H289 M234 171 V180 M285 171 V180" fill="none" />
      </g>
      <g className="catalog-art-stage catalog-art-step-3">
        <rect x="159" y="194" width="45" height="31" rx="3" fill="#e7e5da" />
        <circle cx="171" cy="204" r="5" fill="#fffaf1" /><circle cx="191" cy="204" r="5" fill="#fffaf1" />
        <path d="M165 215 H198" />
        <rect x="235" y="195" width="52" height="26" rx="8" fill="#d4e7ae" />
        <path d="M233 205 H290 V222 H233 Z M261 205 V222 M240 222 V228 M283 222 V228" fill="#d4e7ae" />
      </g>
    </g>
  );
}

function LondonArt() {
  return (
    <g stroke="#11162b" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round">
      <g className="catalog-art-stage catalog-art-step-1">
        <path d="M162 230 V130 H200 V230 M158 130 H204 L181 96 Z" fill="#fffaf1" />
        <path d="M172 96 V84 H190 V96 M181 84 V68" fill="#f46b49" />
        <rect x="165" y="130" width="32" height="28" fill="#eebda8" />
        <circle cx="181" cy="144" r="10" fill="#fffaf1" />
        <path d="M181 138 V144 L186 147 M171 169 V220 M181 169 V220 M191 169 V220" fill="none" />
      </g>
      <g className="catalog-art-stage catalog-art-step-2" stroke="#4056ef" strokeWidth="2" fill="none">
        <circle cx="279" cy="113" r="38" />
        <path d="M241 113 H317 M279 75 V151 M252 86 L306 140 M306 86 L252 140 M279 113 L257 185 M279 113 L301 185" />
        {Array.from({ length: 8 }, (_, i) => i * Math.PI / 4).map((a, i) => (
          <rect key={i} x={279 + 38 * Math.cos(a) - 4} y={113 + 38 * Math.sin(a) - 3} width="8" height="6" rx="2" fill="#fffaf1" />
        ))}
        <circle cx="279" cy="113" r="4" fill="#f46b49" />
      </g>
      <g className="catalog-art-stage catalog-art-step-3">
        <path d="M200 230 V192 H221 V176 L244 163 L267 176 V192 H302 V230 Z" fill="#fffaf1" />
        <path d="M216 192 H285 M229 182 H259 M212 203 V218 M225 203 V218 M263 203 V218 M277 203 V218 M290 203 V218" fill="none" />
        <path d="M234 230 V212 Q244 198 254 212 V230" fill="#d4e7ae" />
        <path d="M147 230 H315 M149 240 Q162 235 175 240 T201 240 T227 240 T253 240 T279 240 T305 240" fill="none" />
      </g>
    </g>
  );
}

function ReferralArt() {
  return (
    <g stroke="#11162b" strokeWidth="2.8" strokeLinejoin="round" strokeLinecap="round">
      <g className="catalog-art-stage catalog-art-step-1">
        <rect x="164" y="150" width="132" height="83" rx="4" fill="#d4e7ae" />
        <rect x="152" y="118" width="156" height="34" rx="4" fill="#f46b49" />
        <path d="M218 118 H242 V233 H218 Z" fill="#eebda8" />
      </g>
      <g className="catalog-art-stage catalog-art-step-2">
        <path d="M230 118 Q168 113 181 78 Q198 52 230 118 Z M230 118 Q292 113 279 78 Q262 52 230 118 Z" fill="#eebda8" />
      </g>
      <g className="catalog-art-stage catalog-art-step-3" stroke="#4056ef" fill="none">
        <path d="M151 87 V101 M144 94 H158 M309 178 V192 M302 185 H316 M295 67 L304 58" />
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
      <g transform="translate(230 152) scale(.80) translate(-230 -152)">
        {kind === "universities" ? <UniversityArt /> : kind === "programmes" ? <ProgrammeArt /> : kind === "countries" ? <CountryArt /> : kind === "accommodation" ? <HomeArt /> : kind === "london" ? <LondonArt /> : <ReferralArt />}
      </g>
      <g className="catalog-art-stage catalog-art-step-4" stroke="#92948d" strokeDasharray="3 4" strokeWidth="1.2" fill="none">
        <path d="M96 151 H48 V129 M364 151 H412 V129 M96 210 H48 V231 M364 210 H412 V231" />
      </g>
      <g className="catalog-art-stage catalog-art-step-5" fill="#11162b" fontSize="10" fontWeight="700" letterSpacing=".8" textAnchor="middle">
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
