const mainRoute = ["M95 141H134", "M260 141H304", "M376 141H411", "M484 131H493V230"];
const failureRoute = ["M456 277H358Q338 277 338 299V314H273", "M192 314H119"];

function Station({ x, y, height = 32 }: { x: number; y: number; height?: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path className="map-cut" d="M-39 1L0-21 39 1 0 23Z M-39 1V9L0 31 39 9V1 M0 23V31" />
      <path className="map-solid" d={`M-22 0V${-height}L0 ${-height - 13} 22 ${-height}V0L0 13Z`} />
      <path d={`M-22 ${-height}L0 ${-height + 13} 22 ${-height} M0 ${-height + 13}V13 M-17 -1L-17 ${-height + 7} M-11 3V${-height + 10} M6 6V${-height + 13} M13 2V${-height + 9}`} />
    </g>
  );
}

export function FluxMap() {
  return (
    <figure className="flux-map">
      <svg className="desktop-map" viewBox="0 0 565 388" role="img" aria-labelledby="map-title map-description">
        <title id="map-title">FluxGuard event pipeline</title>
        <desc id="map-description">The Order API writes the order and transactional outbox together in PostgreSQL. The publisher reads the outbox and sends the event to Redpanda. The consumer processes it. Failed events go to quarantine and then investigation.</desc>
        <defs>
          <pattern id="map-grid" width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M20 0H0V20" fill="none" stroke="#aa9567" strokeOpacity=".16" />
          </pattern>
          <pattern id="map-hatch" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(35)">
            <path d="M0 0V5" stroke="#bea571" strokeOpacity=".45" />
          </pattern>
          <marker id="route-tip" markerWidth="6" markerHeight="8" refX="5" refY="4" orient="auto">
            <path d="M0 1L5 4 0 7" fill="none" stroke="#d3b47b" />
          </marker>
        </defs>
        <path fill="url(#map-grid)" d="M9 9H556V379H9Z" />
        <g className="engraving">
          <path className="map-frame" d="M2 22V2H22M543 2H563V22M563 366V386H543M22 386H2V366 M10 10H555V378H10Z" />
          <g className="contours">
            {[0, 1, 2, 3, 4, 5].map(line => (
              <path key={line} transform={`translate(${line * 8} ${line * -5})`} d="M14 230C56 204 58 181 103 195S165 237 208 220 254 170 305 187 369 236 411 212 467 178 519 186" />
            ))}
            <circle cx="502" cy="53" r="26" /><circle cx="502" cy="53" r="19" />
            <path d="M502 20V86M469 53H535M489 40L515 66M489 66L515 40M502 29L507 53 502 77 497 53Z" />
          </g>
          <path className="main-route-bed" d={mainRoute.join(" ")} />
          {mainRoute.map(route => <path key={route} className="route" d={route} markerEnd="url(#route-tip)" />)}
          {failureRoute.map(route => <path key={route} className="route failed-route" d={route} markerEnd="url(#route-tip)" />)}
          <Station x={61} y={131} height={35} />
          <rect className="transaction" x="140" y="66" width="120" height="120" rx="2" />
          <g transform="translate(200 108)">
            <path className="map-solid" d="M-29 0V28C-29 42 29 42 29 28V0Z" />
            <ellipse className="map-cut" rx="29" ry="11" />
            <ellipse rx="21" ry="6" />
            <path d="M-29 10C-29 23 29 23 29 10M-29 19C-29 32 29 32 29 19" />
          </g>
          <Station x={338} y={133} height={30} />
          <g transform="translate(453 127)">
            <Station x={-12} y={0} height={28} />
            <Station x={12} y={-10} height={42} />
          </g>
          <Station x={493} y={266} height={28} />
          <Station x={232} y={305} height={24} />
          <Station x={79} y={305} height={33} />
        </g>
        <g className="map-labels" textAnchor="middle">
          <text x="61" y="181">Order API</text>
          <text x="200" y="88">PostgreSQL</text>
          <text x="200" y="155">Order +</text>
          <text x="200" y="171">Transactional outbox</text>
          <text x="338" y="181">Publisher</text>
          <text x="453" y="181">Redpanda</text>
          <text x="493" y="319">Consumer</text>
          <text x="232" y="354">Quarantine</text>
          <text x="79" y="354">Investigation</text>
        </g>
      </svg>
      <div className="mobile-map">
        <ol>
          <li>Order API</li>
          <li>PostgreSQL <span>Order + Transactional outbox</span></li>
          <li>Publisher</li>
          <li>Redpanda</li>
          <li>
            Consumer
            <ol className="mobile-failure" aria-label="Failed events">
              <li>Quarantine</li>
              <li>Investigation</li>
            </ol>
          </li>
        </ol>
      </div>
      <figcaption>FluxGuard event pipeline</figcaption>
    </figure>
  );
}
