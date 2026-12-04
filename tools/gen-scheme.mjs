// Generates the Material 3 colour tokens used in index.html.
// Usage: npm i @material/material-color-utilities esbuild && npx esbuild tools/gen-scheme.mjs --bundle --platform=node --format=esm --outfile=/tmp/g.mjs && node /tmp/g.mjs '#594c40'
import {argbFromHex,hexFromArgb,Hct,SchemeTonalSpot,MaterialDynamicColors as M,Blend,TonalPalette} from '@material/material-color-utilities';
const seed=process.argv[2]||'#594c40';
const roles=['primary','onPrimary','primaryContainer','onPrimaryContainer','secondary','onSecondary','secondaryContainer','onSecondaryContainer','tertiary','onTertiary','tertiaryContainer','onTertiaryContainer','error','onError','errorContainer','onErrorContainer','surface','onSurface','surfaceVariant','onSurfaceVariant','surfaceDim','surfaceBright','surfaceContainerLowest','surfaceContainerLow','surfaceContainer','surfaceContainerHigh','surfaceContainerHighest','outline','outlineVariant','inverseSurface','inverseOnSurface','inversePrimary','scrim','shadow','primaryFixed','primaryFixedDim','onPrimaryFixed','onPrimaryFixedVariant','secondaryFixed','secondaryFixedDim','onSecondaryFixed','onSecondaryFixedVariant','tertiaryFixed','tertiaryFixedDim','onTertiaryFixed','onTertiaryFixedVariant','surfaceTint'];
const kebab=s=>s.replace(/[A-Z]/g,m=>'-'+m.toLowerCase());
const out={};
for(const dark of [false,true]){
  const s=new SchemeTonalSpot(Hct.fromInt(argbFromHex(seed)),dark,0);
  out[dark?'dark':'light']=roles.map(r=>`--md-sys-color-${kebab(r)}:${hexFromArgb(M[r].getArgb(s))}`).join(';');
}
// custom colors (harmonized): name -> hex
const custom={success:'#2e7d32',warning:'#c77c02',breakfast:'#f2b33d',lunch:'#e5533d',snacks:'#2e9e6a',dinner:'#5b5bd6',love:'#e0475b'};
const noHarmonize=new Set(['breakfast','lunch','snacks','dinner','love']);
const src=argbFromHex(seed);
for(const dark of [false,true]){
  let css=[];
  for(const [n,h] of Object.entries(custom)){
    const hv=noHarmonize.has(n)?argbFromHex(h):Blend.harmonize(argbFromHex(h),src);
    const hc=Hct.fromInt(hv);const p=TonalPalette.fromHueAndChroma(hc.hue,Math.min(hc.chroma,n==='love'?90:32));
    const t=dark?[80,20,30,90]:[40,100,90,10];
    css.push(`--md-custom-${n}:${hexFromArgb(p.tone(t[0]))}`,`--md-custom-on-${n}:${hexFromArgb(p.tone(t[1]))}`,`--md-custom-${n}-container:${hexFromArgb(p.tone(t[2]))}`,`--md-custom-on-${n}-container:${hexFromArgb(p.tone(t[3]))}`);
  }
  out[dark?'dark':'light']+=';'+css.join(';');
}
console.log(JSON.stringify(out,null,1));
