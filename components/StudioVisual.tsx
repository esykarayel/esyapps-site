type Labels = {
  label: string;
  idea: string;
  script: string;
  voice: string;
  video: string;
  training: string;
  stories: string;
  caption: string;
};

// Original decorative artwork. The paths describe product themes, not user data.
export function ProductGraphic({
  kind,
}: {
  kind: "video" | "training" | "travel" | "story";
}) {
  return (
    <div className={`product-art art-${kind}`} aria-hidden="true">
      <svg viewBox="0 0 360 170" fill="none" focusable="false">
        {kind === "video" ? (
          <>
            <path
              d="M0 34H360M0 85H360M0 136H360M60 0V170M180 0V170M300 0V170"
              stroke="currentColor"
              opacity=".08"
            />
            <rect
              x="43"
              y="37"
              width="135"
              height="91"
              rx="7"
              fill="#373D46"
              stroke="#59616E"
              transform="rotate(-9 43 37)"
            />
            <rect
              x="108"
              y="30"
              width="146"
              height="100"
              rx="8"
              fill="#F0F2F5"
            />
            <path d="M167 59L198 80L167 101V59Z" fill="#DD6420" />
            <path
              d="M134 113H177M183 113H227"
              stroke="#A7AFBA"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <rect x="237" y="68" width="86" height="75" rx="7" fill="#DF6827" />
            {[18, 30, 44, 25, 38, 16].map((h, i) => (
              <path
                key={i}
                d={`M${254 + i * 10} ${105 - h / 2}v${h}`}
                stroke="#FFF"
                strokeWidth="3"
                strokeLinecap="round"
              />
            ))}
            <path
              className="graphic-trace"
              d="M28 142H90L103 153H206L219 142H331"
              stroke="#F68B4A"
              strokeWidth="2"
            />
          </>
        ) : kind === "training" ? (
          <>
            <path
              d="M110 17H250C326 17 326 153 250 153H110C34 153 34 17 110 17Z"
              stroke="#BCC3CB"
            />
            <path
              d="M113 37H247C298 37 298 133 247 133H113C62 133 62 37 113 37Z"
              stroke="#AAB2BD"
            />
            <path
              d="M116 57H244C275 57 275 113 244 113H116C85 113 85 57 116 57Z"
              stroke="#C6CCD3"
            />
            <path
              className="graphic-trace"
              d="M26 86H104L120 69L136 102L155 44L176 124L194 74L207 86H334"
              stroke="#C95110"
              strokeWidth="3"
              strokeLinejoin="round"
            />
            <circle
              cx="273"
              cy="47"
              r="9"
              fill="#242830"
              stroke="#F0F2F5"
              strokeWidth="4"
            />
            <circle cx="96" cy="134" r="6" fill="#DA6220" />
          </>
        ) : kind === "travel" ? (
          <>
            <circle cx="180" cy="85" r="62" stroke="#737C89" />
            <ellipse cx="180" cy="85" rx="30" ry="62" stroke="#626C79" />
            <path d="M118 85H242M126 55H234M126 115H234" stroke="#626C79" />
            <ellipse
              cx="180"
              cy="85"
              rx="114"
              ry="32"
              transform="rotate(-25 180 85)"
              stroke="#F58B49"
              strokeWidth="2"
            />
            <circle cx="274" cy="39" r="7" fill="#F58B49" />
            <circle cx="148" cy="67" r="4" fill="#F3F4F6" />
            <circle cx="206" cy="106" r="4" fill="#F3F4F6" />
          </>
        ) : (
          <>
            <path
              d="M59 48Q121 21 180 52Q239 21 301 48V132Q239 108 180 140Q121 108 59 132V48Z"
              fill="#ECEFF3"
              stroke="#B8C0CA"
              strokeWidth="2"
            />
            <path
              d="M180 52V140M83 69Q121 55 155 70M83 89Q121 75 155 90M83 109Q121 95 155 110"
              stroke="#9DA7B4"
              strokeWidth="2"
            />
            <path d="M221 36V92L238 82L255 92V36" fill="#D56120" />
            <path
              d="M293 22V34M287 28H299M51 145V157M45 151H57"
              stroke="#D56120"
              strokeWidth="2"
            />
          </>
        )}
      </svg>
    </div>
  );
}

export default function StudioVisual({
  labels,
  brand,
}: {
  labels: Labels;
  brand: string;
}) {
  return (
    <figure className="studio-visual" aria-label={labels.label}>
      <div className="visual-heading">
        <span className="visual-dot" />
        {labels.idea}
        <span className="visual-cross" aria-hidden="true">
          +
        </span>
      </div>
      <div className="creative-canvas" aria-hidden="true">
        <svg
          className="canvas-connectors"
          viewBox="0 0 560 420"
          fill="none"
          focusable="false"
        >
          <path
            d="M280 30V390M30 210H530"
            stroke="#58616E"
            strokeDasharray="3 9"
            opacity=".35"
          />
          <circle cx="280" cy="210" r="151" stroke="#5E6774" opacity=".25" />
          <circle cx="280" cy="210" r="99" stroke="#5E6774" opacity=".35" />
          <path
            className="orbit-line"
            d="M153 82C233 9 392 83 415 161S398 315 338 336"
            stroke="#F08440"
            strokeWidth="2"
          />
          <path
            className="orbit-line orbit-second"
            d="M416 332C336 411 155 345 136 271S155 127 211 100"
            stroke="#F08440"
            strokeWidth="2"
          />
          <path
            d="M148 117L239 182M350 100L296 181M411 279L321 231M177 325L259 244"
            stroke="#8892A1"
            strokeWidth="1.5"
          />
          <circle cx="152" cy="84" r="5" fill="#F08440" />
          <circle cx="416" cy="332" r="5" fill="#F08440" />
        </svg>
        <div className="canvas-brand">
          <span>{brand}</span>
          <i />
        </div>
        <div className="canvas-card canvas-video">
          <span className="canvas-label">{labels.video}</span>
          <svg viewBox="0 0 148 92" fill="none">
            <rect x="10" y="9" width="128" height="74" rx="5" fill="#E8ECF0" />
            <path d="M64 28L92 46L64 64V28Z" fill="#D45B1A" />
            <path d="M24 72H57M63 72H122" stroke="#A3ABB6" strokeWidth="2" />
          </svg>
        </div>
        <div className="canvas-card canvas-voice">
          <span className="canvas-label">{labels.voice}</span>
          <div className="sound-bars">
            {[17, 29, 47, 34, 62, 42, 25, 53, 31, 16].map((h, i) => (
              <i key={i} style={{ height: h, animationDelay: `${i * 90}ms` }} />
            ))}
          </div>
        </div>
        <div className="canvas-card canvas-training">
          <span className="canvas-label">{labels.training}</span>
          <svg viewBox="0 0 155 62" fill="none">
            <path
              d="M0 36H35L48 23L62 49L80 8L97 57L113 30L126 36H155"
              stroke="#F58B49"
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
          </svg>
        </div>
        <div className="canvas-card canvas-story">
          <span className="canvas-label">{labels.stories}</span>
          <div className="story-lines">
            <i />
            <i />
            <i />
          </div>
          <span className="story-corner" />
        </div>
      </div>
      <figcaption>
        <span>{labels.caption}</span>
        <span aria-hidden="true">↗</span>
      </figcaption>
    </figure>
  );
}
