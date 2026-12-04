// Generates the Material 3 colour tokens embedded in index.html (:root and html[data-theme=dark]).
// Usage: npm i @material/material-color-utilities esbuild
//        npx esbuild tools/gen-scheme.mjs --bundle --platform=node --format=esm --outfile=/tmp/g.mjs
//        node /tmp/g.mjs <accent> <accentChroma> <neutralHex> <neutralChroma> <tertiaryChroma>
// Current theme (Amber): node /tmp/g.mjs '#9a6a1f' 40 '#9a6a1f' 4 24
// Output is JSON {light, dark}; paste the --md-sys-color-* values into the token blocks in index.html.
import {argbFromHex,hexFromArgb,Hct,DynamicScheme,Variant,TonalPalette,MaterialDynamicColors as M,Blend} from '@material/material-color-utilities';
const seed=process.argv[2]; const pc=+(process.argv[3]||40); const nHex=process.argv[4]; const nc=+(process.argv[5]||2);
const roles=['primary','onPrimary','primaryContainer','onPrimaryContainer','secondary','onSecondary','secondaryContainer','onSecondaryContainer','tertiary','onTertiary','tertiaryContainer','onTertiaryContainer','error','onError','errorContainer','onErrorContainer','surface','onSurface','surfaceVariant','onSurfaceVariant','surfaceDim','surfaceBright','surfaceContainerLowest','surfaceContainerLow','surfaceContainer','surfaceContainerHigh','surfaceContainerHighest','outline','outlineVariant','inverseSurface','inverseOnSurface','inversePrimary','scrim','shadow','surfaceTint'];
const kebab=s=>s.replace(/[A-Z]/g,m=>'-'+m.toLowerCase());
const h=Hct.fromInt(argbFromHex(seed)); const hue=h.hue;
const out={};
for(const dark of [false,true]){
  const s=new DynamicScheme({sourceColorHct:h,variant:Variant.TONAL_SPOT,contrastLevel:0,isDark:dark,
    primaryPalette:TonalPalette.fromHueAndChroma(hue,Math.min(h.chroma,pc)),
    secondaryPalette:TonalPalette.fromHueAndChroma(hue,16),
    tertiaryPalette:TonalPalette.fromHueAndChroma((hue+60)%360,process.argv[6]?+process.argv[6]:24),
    neutralPalette:TonalPalette.fromHueAndChroma(nHex?Hct.fromInt(argbFromHex(nHex)).hue:hue,nc),
    neutralVariantPalette:TonalPalette.fromHueAndChroma(nHex?Hct.fromInt(argbFromHex(nHex)).hue:hue,nc+3)});
  out[dark?'dark':'light']=roles.map(r=>`--md-sys-color-${kebab(r)}:${hexFromArgb(M[r].getArgb(s))}`).join(';');
}
const src=argbFromHex(seed);
for(const dark of [false,true]){
  const css=[];
  for(const [n,hx,ch] of [['success','#2e7d32',32],['warning','#c77c02',32],['love','#e0475b',90]]){
    const hv=n==='love'?argbFromHex(hx):Blend.harmonize(argbFromHex(hx),src); const hc=Hct.fromInt(hv);
    const p=TonalPalette.fromHueAndChroma(hc.hue,Math.min(hc.chroma,ch)); const t=dark?[80,20,30,90]:[40,100,90,10];
    css.push(`--md-custom-${n}:${hexFromArgb(p.tone(t[0]))}`,`--md-custom-on-${n}:${hexFromArgb(p.tone(t[1]))}`,`--md-custom-${n}-container:${hexFromArgb(p.tone(t[2]))}`,`--md-custom-on-${n}-container:${hexFromArgb(p.tone(t[3]))}`);
  }
  out[dark?'dark':'light']+=';'+css.join(';');
}
console.log(JSON.stringify(out));
