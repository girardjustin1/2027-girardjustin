// Liniqo illustration "barcode-scanner-2" (liniqo.com, paid library), converted for the "What I do" cards
// (Dec 13 2026, Justin's pick): Liniqo's classes became currentColor lines, the brand green accent (the scan line) and
// the card colour for faces; title, styles, ids and size removed. The drawing floats over its dashed floor
// (what-i-do-art.css), as in Liniqo's "float" animation; the viewBox is 4:3 around the drawing.
// Path data is Liniqo's, unchanged. Licence notes: src/content/what-i-do-art.ts.

type Props = { className?: string };

export function BarcodeScanner({ className }: Props) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="-65 101 1130 848" aria-hidden="true" focusable="false" className={className}>
      <g fill="none" strokeLinejoin="round" strokeLinecap="round">
        <path stroke="currentColor" strokeOpacity={0.5} d="M547.3,531.6 L141.8,734.3 M858.2,687 L452.7,889.8 M412.1,531.6 L858.2,754.6 M141.8,666.7 L587.9,889.8" strokeWidth="2.1" strokeDasharray="3 9" data-role="decor" />
        <g data-float="">
          <path stroke="currentColor" d="M271.4,501.9 L272.8,498.2 L277,495.1 L466.2,400.5 L472.4,398.4 L479.7,397.7 L487.1,398.4 L493.2,400.5 L723,515.4 L727.2,518.5 L728.6,522.1 L728.6,720.8 L727.2,724.5 L723,727.5 L533.8,822.2 L527.6,824.3 L520.3,825 L512.9,824.3 L506.8,822.2 L277,707.3 L272.8,704.2 L271.4,700.5 Z" strokeWidth="2.1" style={{ fill: 'var(--hairline-surface, #121214)' }} />
          <path stroke="currentColor" strokeOpacity={0.28} d="M717.2,522.1 L716.6,523.6 L714.9,524.8 L525.7,619.5 L523.2,620.3 L520.3,620.6 L517.3,620.3 L514.9,619.5 L285.1,504.6 L283.4,503.3 L282.8,501.9" strokeWidth="2.1" />
          <path stroke="currentColor" strokeOpacity={0.5} d="M473,451.2 L378.4,498.5 M483.8,456.6 L389.2,503.9 M490.5,460 L395.9,507.3 M505.4,467.4 L410.8,514.7 M513.5,471.5 L418.9,518.8 M521.6,475.5 L427,522.8 M537.8,483.6 L443.2,530.9 M544.6,487 L450,534.3 M558.1,493.8 L463.5,541.1 M573,501.2 L478.4,548.5 M581.1,505.2 L486.5,552.6 M590.6,510 L495.9,557.3 M605.4,517.4 L510.8,564.7 M614.9,522.1 L520.3,569.4 M623,526.2 L528.4,573.5" strokeWidth="2.1" />
          <path d="M405.4,464.3 L601.4,562.3" strokeWidth="2.1" style={{ stroke: 'var(--color-brand, #21bd78)' }} />
          <path stroke="currentColor" strokeOpacity={0.5} d="M554.1,323.8 L398.6,460.5 M554.1,323.8 L601.4,561.9" strokeWidth="2.1" strokeDasharray="3 9" />
          <path stroke="currentColor" d="M372.4,374.1 L374,367.9 L428,245.9 L431.7,240.7 L437.2,236.8 L444.3,234.4 L452.4,233.8 L460.9,235 L469.4,237.8 L477.2,242.2 L483.8,247.8 L488.7,254.2 L491.6,261 L492.4,267.8 L490.9,274 L436.8,395.9 L433.2,401.2 L427.6,405.2 L420.6,407.5 L412.5,408.1 L403.9,406.9 L395.4,404.1 L387.6,399.7 L381.1,394.1 L376.1,387.7 L373.2,380.9 Z" strokeWidth="2.1" style={{ fill: 'var(--hairline-surface, #121214)' }} />
          <path stroke="currentColor" d="M405.4,208.8 L473,175 L608.1,250.9 L608.1,333.6 L540.5,367.4 L405.4,283.3 Z" strokeWidth="2.1" style={{ fill: 'var(--hairline-surface, #121214)' }} />
          <path stroke="currentColor" strokeOpacity={0.28} d="M601.4,328.7 L547.3,355.8 L547.3,289.5 L601.4,262.5 Z" strokeWidth="2.1" />
          <path stroke="currentColor" strokeOpacity={0.28} d="M432.4,255.4 L486.5,286.6" strokeWidth="2.1" />
        </g>
      </g>
    </svg>
  );
}
