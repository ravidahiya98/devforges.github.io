/**
 * Shared SVG filters, referenced from CSS/SVG as url(#id).
 * Apply them only to elements whose content does not change every frame:
 * a filter on a moving ancestor is re-rendered on each frame.
 */
const InkDefs = () => (
  <svg aria-hidden="true" width="0" height="0" style={{ position: 'absolute' }}>
    <defs>
      {/* Slightly ragged edges, for brush shapes and text-sized strokes */}
      <filter id="ink-rough" x="-5%" y="-20%" width="110%" height="140%">
        <feTurbulence type="fractalNoise" baseFrequency="0.06" numOctaves="2" seed="3" result="noise" />
        <feDisplacementMap in="SourceGraphic" in2="noise" scale="4" xChannelSelector="R" yChannelSelector="G" />
      </filter>

      {/* Heavier bleed, for the sun and large ink washes */}
      <filter id="ink-bleed" x="-10%" y="-10%" width="120%" height="120%">
        <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="3" seed="8" result="noise" />
        <feDisplacementMap in="SourceGraphic" in2="noise" scale="14" xChannelSelector="R" yChannelSelector="G" />
      </filter>

      {/* Deckled paper edge */}
      <filter id="paper-edge" x="-2%" y="-4%" width="104%" height="108%">
        <feTurbulence type="fractalNoise" baseFrequency="0.045" numOctaves="4" seed="2" result="noise" />
        <feDisplacementMap in="SourceGraphic" in2="noise" scale="12" xChannelSelector="R" yChannelSelector="G" />
      </filter>
    </defs>
  </svg>
);

export default InkDefs;
