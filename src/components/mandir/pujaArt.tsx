import { Image, Text, View } from 'react-native';
import Svg, { Circle, Defs, Ellipse, G, LinearGradient, Path, RadialGradient, Rect, Stop } from 'react-native-svg';
import type { FlowerDef, OfferingArt } from '@/content/mandir';
import { fonts } from '@/theme';
import { FlowerHead } from './effects';

/**
 * Full-colour artwork for the Mandir's puja buttons, in place of flat glyphs.
 * Original drawings (48 x 48 viewBox) of the real objects used in puja.
 * Gradient ids are prefixed per drawing so they never collide on web.
 */

const DIYA = require('../../../assets/mandir/thali_brass_diya.png');

/** The real brass diya artwork used for Aarti. */
export function DiyaArt({ size = 44 }: { size?: number }) {
  return <Image source={DIYA} style={{ width: size, height: size * 0.92 }} resizeMode="contain" />;
}

/** The chosen flower (marigold, rose or jasmine), drawn as on the altar. */
export function FlowerArt({ def, size = 40 }: { def: FlowerDef; size?: number }) {
  return <FlowerHead def={def} size={size} />;
}

/** White conch (shankh): spiral spire, banded body and a pink flared mouth. */
export function ShankhArt({ size = 42 }: { size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 48 48">
      <Defs>
        <LinearGradient id="sk_body" x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0" stopColor="#FFFFFF" />
          <Stop offset="0.55" stopColor="#F5E6C8" />
          <Stop offset="1" stopColor="#D4B583" />
        </LinearGradient>
        <LinearGradient id="sk_mouth" x1="0" y1="0" x2="1" y2="1">
          <Stop offset="0" stopColor="#FFC9B5" />
          <Stop offset="1" stopColor="#D9674B" />
        </LinearGradient>
      </Defs>
      <G transform="rotate(-18 24 24)">
        {/* body */}
        <Path d="M3 23 C9 14 21 8 33 10 C42 11.5 46.5 18 44.5 26 C42.5 34 34 40 23 38 C13 36 7 30 3 23 Z" fill="url(#sk_body)" stroke="#9C7448" strokeWidth={1.3} />
        {/* flared mouth */}
        <Path d="M17 29 C23 39 39 39 45 26 C40 31.5 29 33 17 29 Z" fill="url(#sk_mouth)" stroke="#9C7448" strokeWidth={1} />
        {/* spiral bands */}
        <Path d="M9 16.5 C11.5 21 11.5 26 8.5 29.5 M15.5 12.5 C19 19 19 27 15 33.5 M23 10 C27.5 18 27.5 28 22.5 36.5 M31 10 C35 17 35 24 32 30" stroke="#B48B5A" strokeWidth={1.2} strokeLinecap="round" fill="none" />
        {/* spire knobs */}
        <Circle cx="3.5" cy="23" r="1.6" fill="#E6D0A6" stroke="#9C7448" strokeWidth={0.8} />
        <Ellipse cx="30" cy="15" rx="7" ry="2.2" fill="#FFFFFF" opacity={0.85} />
      </G>
    </Svg>
  );
}

/** Wall calendar with today's date. */
export function CalendarArt({ size = 40 }: { size?: number }) {
  const day = new Date().getDate();
  return (
    <View style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }}>
      <View style={{ width: size * 0.86, height: size * 0.86, borderRadius: size * 0.14, backgroundColor: '#FFFFFF', overflow: 'hidden', borderWidth: 1, borderColor: '#D9C29A' }}>
        <View style={{ height: size * 0.26, backgroundColor: '#C8401B', alignItems: 'center', justifyContent: 'center' }}>
          <View style={{ flexDirection: 'row', gap: size * 0.3 }}>
            <View style={{ width: size * 0.07, height: size * 0.07, borderRadius: size, backgroundColor: '#FFE08A' }} />
            <View style={{ width: size * 0.07, height: size * 0.07, borderRadius: size, backgroundColor: '#FFE08A' }} />
          </View>
        </View>
        <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
          <Text
            allowFontScaling={false}
            style={{ fontFamily: fonts.ui.bold, fontSize: size * 0.36, lineHeight: size * 0.5, color: '#7A1F2B', includeFontPadding: false }}
          >
            {day}
          </Text>
        </View>
      </View>
    </View>
  );
}

/** Rudraksha mala: a loop of beads with the guru bead and a saffron tassel. */
export function MalaArt({ size = 42 }: { size?: number }) {
  const beads = Array.from({ length: 18 }, (_, i) => {
    const a = (i / 18) * Math.PI * 2 - Math.PI / 2;
    return { x: 24 + Math.cos(a) * 14, y: 21 + Math.sin(a) * 14, key: i };
  });
  return (
    <Svg width={size} height={size} viewBox="0 0 48 48">
      <Defs>
        <RadialGradient id="ml_bead" cx="35%" cy="35%" r="70%">
          <Stop offset="0" stopColor="#C98A55" />
          <Stop offset="0.6" stopColor="#7A3E16" />
          <Stop offset="1" stopColor="#4A2108" />
        </RadialGradient>
      </Defs>
      <Path d="M24 35 L22 46 M24 35 L26 46 M24 35 L24 46" stroke="#F0662F" strokeWidth={1.6} strokeLinecap="round" />
      <Circle cx="24" cy="21" r="14" stroke="#B8752E" strokeWidth={0.8} fill="none" />
      {beads.map((b) => (
        <Circle key={b.key} cx={b.x} cy={b.y} r={3.1} fill="url(#ml_bead)" />
      ))}
      <Circle cx="24" cy="36.5" r="3.6" fill="#C99331" stroke="#8E6418" strokeWidth={0.8} />
    </Svg>
  );
}

/** Open pothi on a red cloth. */
export function PothiArt({ size = 42 }: { size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 48 48">
      <Path d="M3 36 L24 40 L45 36 L45 40 L24 44 L3 40 Z" fill="#A8174A" />
      <Path d="M5 12 C12 9 19 10 24 14 L24 39 C19 35 12 34 5 37 Z" fill="#FFF8E6" stroke="#C99331" strokeWidth={1} />
      <Path d="M43 12 C36 9 29 10 24 14 L24 39 C29 35 36 34 43 37 Z" fill="#FFF1D6" stroke="#C99331" strokeWidth={1} />
      <G stroke="#C8401B" strokeWidth={1.1} strokeLinecap="round" opacity={0.75}>
        <Path d="M9 18 C13 16.5 17 16.8 20.5 18.5 M9 23 C13 21.5 17 21.8 20.5 23.5 M9 28 C13 26.5 17 26.8 20.5 28.5" fill="none" />
        <Path d="M27.5 18.5 C31 16.8 35 16.5 39 18 M27.5 23.5 C31 21.8 35 21.5 39 23 M27.5 28.5 C31 26.8 35 26.5 39 28" fill="none" />
      </G>
      <Path d="M24 14 L24 39" stroke="#C99331" strokeWidth={1.2} />
    </Svg>
  );
}

// ---------------------------------------------------------------- per-deity offerings

function Belpatra() {
  const leaf = (rot: number, len: number) => (
    <Path
      key={rot}
      d={`M24 30 C${24 - 7} ${30 - len * 0.45} ${24 - 5} ${30 - len * 0.9} 24 ${30 - len} C${24 + 5} ${30 - len * 0.9} ${24 + 7} ${30 - len * 0.45} 24 30 Z`}
      fill="url(#bp_leaf)"
      stroke="#2E6B30"
      strokeWidth={0.8}
      transform={`rotate(${rot} 24 30)`}
    />
  );
  return (
    <>
      <Defs>
        <LinearGradient id="bp_leaf" x1="0" y1="0" x2="1" y2="1">
          <Stop offset="0" stopColor="#8FD16A" />
          <Stop offset="1" stopColor="#2F7D32" />
        </LinearGradient>
      </Defs>
      <Path d="M24 30 L24 45" stroke="#4E7A2A" strokeWidth={2} strokeLinecap="round" />
      {leaf(-62, 20)}
      {leaf(62, 20)}
      {leaf(0, 25)}
      <Path d="M24 29 L24 9 M24 30 L8 21 M24 30 L40 21" stroke="#E8F5D0" strokeWidth={0.7} opacity={0.8} />
    </>
  );
}

function Sindoor() {
  return (
    <>
      <Defs>
        <LinearGradient id="sd_bowl" x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0" stopColor="#F3D27A" />
          <Stop offset="1" stopColor="#A6761C" />
        </LinearGradient>
        <RadialGradient id="sd_pow" cx="45%" cy="30%" r="70%">
          <Stop offset="0" stopColor="#FF8A50" />
          <Stop offset="1" stopColor="#D32F12" />
        </RadialGradient>
      </Defs>
      <Path d="M10 27 C10 18 17 12 24 12 C31 12 38 18 38 27 Z" fill="url(#sd_pow)" />
      <Path d="M5 27 L43 27 C42 37 34 42 24 42 C14 42 6 37 5 27 Z" fill="url(#sd_bowl)" stroke="#8E6418" strokeWidth={1} />
      <Ellipse cx="24" cy="27" rx="19" ry="2.2" fill="#C99331" />
      <Ellipse cx="20" cy="17" rx="4" ry="2" fill="#FFB38A" opacity={0.7} />
    </>
  );
}

function Modak() {
  const one = (x: number, s: number) => (
    <G key={x} transform={`translate(${x} 0) scale(${s}) translate(${-24} 0)`}>
      <Path d="M24 6 C26 12 36 20 36 30 C36 37 30 40 24 40 C18 40 12 37 12 30 C12 20 22 12 24 6 Z" fill="url(#md_body)" stroke="#C9A060" strokeWidth={0.8} />
      <Path d="M24 8 L24 39 M24 9 C21 18 17 26 17 39 M24 9 C27 18 31 26 31 39" stroke="#D9B072" strokeWidth={0.9} fill="none" />
    </G>
  );
  return (
    <>
      <Defs>
        <LinearGradient id="md_body" x1="0" y1="0" x2="1" y2="1">
          <Stop offset="0" stopColor="#FFF8E6" />
          <Stop offset="1" stopColor="#F2D49A" />
        </LinearGradient>
      </Defs>
      <Ellipse cx="24" cy="42" rx="21" ry="4" fill="#C99331" />
      {one(15, 0.7)}
      {one(33, 0.7)}
      {one(24, 0.92)}
    </>
  );
}

function Chunari() {
  return (
    <>
      <Defs>
        <LinearGradient id="ch_cloth" x1="0" y1="0" x2="1" y2="1">
          <Stop offset="0" stopColor="#F2394F" />
          <Stop offset="1" stopColor="#A8102A" />
        </LinearGradient>
      </Defs>
      <Path d="M6 10 C16 6 32 6 42 10 L38 40 C30 44 18 44 10 40 Z" fill="url(#ch_cloth)" />
      <Path d="M10 40 C18 44 30 44 38 40 L37 36 C29 40 19 40 11 36 Z" fill="#F5B53D" />
      <Path d="M6 10 C16 6 32 6 42 10 L41.5 14 C32 10 16 10 6.5 14 Z" fill="#F5B53D" />
      <G fill="#FFE08A">
        {[
          [16, 20],
          [24, 18],
          [32, 20],
          [20, 27],
          [28, 27],
          [24, 33],
          [14, 31],
          [34, 31],
        ].map(([x, y]) => (
          <Circle key={`${x}_${y}`} cx={x} cy={y} r={1.3} />
        ))}
      </G>
      <Path d="M24 12 C22 22 22 32 24 41" stroke="#7A0F20" strokeWidth={0.8} opacity={0.5} fill="none" />
    </>
  );
}

function Lotus() {
  const petal = (rot: number, fill: string, len = 20) => (
    <Path key={`${rot}_${fill}`} d={`M24 34 C18 ${34 - len * 0.5} 20 ${34 - len * 0.9} 24 ${34 - len} C28 ${34 - len * 0.9} 30 ${34 - len * 0.5} 24 34 Z`} fill={fill} stroke="#C2185B" strokeWidth={0.6} transform={`rotate(${rot} 24 34)`} />
  );
  return (
    <>
      <Ellipse cx="24" cy="38" rx="18" ry="5" fill="#3E8E41" />
      <Ellipse cx="24" cy="37" rx="15" ry="3.5" fill="#66BB6A" />
      {[-70, 70].map((r) => petal(r, '#F8BBD0', 17))}
      {[-42, 42].map((r) => petal(r, '#F48FB1', 21))}
      {[-16, 16].map((r) => petal(r, '#F06292', 24))}
      {petal(0, '#EC407A', 26)}
      <Circle cx="24" cy="31" r="2.2" fill="#FFD54F" />
    </>
  );
}

function Makhan() {
  return (
    <>
      <Defs>
        <RadialGradient id="mk_pot" cx="40%" cy="35%" r="75%">
          <Stop offset="0" stopColor="#D9784A" />
          <Stop offset="1" stopColor="#7A3414" />
        </RadialGradient>
      </Defs>
      <Path d="M8 28 C8 18 15 15 24 15 C33 15 40 18 40 28 C40 38 33 44 24 44 C15 44 8 38 8 28 Z" fill="url(#mk_pot)" />
      <Path d="M10 26 C16 29 32 29 38 26" stroke="#F5B53D" strokeWidth={1.6} fill="none" />
      <Rect x="15" y="10" width="18" height="6" rx="3" fill="#8A3C18" />
      <Path d="M14 12 C14 4 34 4 34 12 C30 9 18 9 14 12 Z" fill="#FFFDF2" stroke="#E8DCC0" strokeWidth={0.8} />
      <Path d="M20 6 C22 3 27 3 29 6" stroke="#FFFFFF" strokeWidth={1.5} strokeLinecap="round" fill="none" />
    </>
  );
}

function Bhog() {
  const laddoo = (x: number, y: number, r = 6) => (
    <Circle key={`${x}_${y}`} cx={x} cy={y} r={r} fill="url(#bh_lad)" stroke="#D97C00" strokeWidth={0.6} />
  );
  return (
    <>
      <Defs>
        <RadialGradient id="bh_lad" cx="35%" cy="30%" r="75%">
          <Stop offset="0" stopColor="#FFD54F" />
          <Stop offset="1" stopColor="#F28C00" />
        </RadialGradient>
      </Defs>
      <Ellipse cx="24" cy="38" rx="21" ry="6" fill="#C99331" stroke="#8E6418" strokeWidth={1} />
      <Ellipse cx="24" cy="37" rx="17" ry="4" fill="#E9C46A" />
      {laddoo(15, 32)}
      {laddoo(33, 32)}
      {laddoo(24, 33)}
      {laddoo(19.5, 23.5)}
      {laddoo(28.5, 23.5)}
      {laddoo(24, 15)}
      <Path d="M30 12 C33 10 36 12 38 9" stroke="#7CB342" strokeWidth={2} strokeLinecap="round" fill="none" />
    </>
  );
}

function Tulsi() {
  const pair = (y: number, s: number) => (
    <G key={y}>
      <Ellipse cx={24 - 6 * s} cy={y} rx={6 * s} ry={3 * s} fill="#43A047" stroke="#2E7D32" strokeWidth={0.6} transform={`rotate(-25 ${24 - 6 * s} ${y})`} />
      <Ellipse cx={24 + 6 * s} cy={y} rx={6 * s} ry={3 * s} fill="#66BB6A" stroke="#2E7D32" strokeWidth={0.6} transform={`rotate(25 ${24 + 6 * s} ${y})`} />
    </G>
  );
  return (
    <>
      <Path d="M24 45 L24 8" stroke="#6D4C7D" strokeWidth={2} strokeLinecap="round" />
      {pair(36, 1.25)}
      {pair(27, 1.05)}
      {pair(19, 0.85)}
      <Path d="M24 6 L24 15" stroke="#8E5BA8" strokeWidth={3.2} strokeLinecap="round" strokeDasharray="1.6 1.2" />
    </>
  );
}

function YellowFlowers() {
  const def: FlowerDef = { id: 'genda', label: { hi: '', en: '' }, price: 0, petals: ['#FFD600', '#FFEA00', '#FFC400', '#FFE57F'], edge: '#F9A825', center: '#E65100' };
  return (
    <View style={{ width: 44, height: 44 }}>
      <View style={{ position: 'absolute', left: 0, top: 12 }}>
        <FlowerHead def={def} size={24} />
      </View>
      <View style={{ position: 'absolute', right: 0, top: 14 }}>
        <FlowerHead def={def} size={22} />
      </View>
      <View style={{ position: 'absolute', left: 9, top: 0 }}>
        <FlowerHead def={def} size={28} />
      </View>
    </View>
  );
}

function Hibiscus() {
  return (
    <>
      <Defs>
        <RadialGradient id="hb_pet" cx="50%" cy="50%" r="60%">
          <Stop offset="0" stopColor="#8B0000" />
          <Stop offset="0.35" stopColor="#D32F2F" />
          <Stop offset="1" stopColor="#FF5252" />
        </RadialGradient>
      </Defs>
      <G>
        {[0, 72, 144, 216, 288].map((r) => (
          <Path key={r} d="M24 24 C14 18 14 4 24 3 C34 4 34 18 24 24 Z" fill="url(#hb_pet)" stroke="#B71C1C" strokeWidth={0.6} transform={`rotate(${r} 24 24)`} />
        ))}
      </G>
      <Path d="M24 24 L34 12" stroke="#FFCDD2" strokeWidth={1.4} strokeLinecap="round" />
      {[0, 1, 2, 3].map((i) => (
        <Circle key={i} cx={31 + i * 1.2} cy={15 - i * 1.4} r={1.1} fill="#FFD54F" />
      ))}
    </>
  );
}

function Lota() {
  return (
    <>
      <Defs>
        <LinearGradient id="lt_cu" x1="0" y1="0" x2="1" y2="0">
          <Stop offset="0" stopColor="#8A3B12" />
          <Stop offset="0.45" stopColor="#E08A4E" />
          <Stop offset="1" stopColor="#7A2F0C" />
        </LinearGradient>
      </Defs>
      <Path d="M30 14 C36 16 40 24 40 34" stroke="#4FC3F7" strokeWidth={3} strokeLinecap="round" fill="none" opacity={0.9} />
      <Ellipse cx="40" cy="40" rx="5" ry="1.6" fill="#81D4FA" />
      <Path d="M16 8 L30 8 L28 14 C36 18 37 26 34 32 C31 38 15 38 12 32 C9 26 10 18 18 14 Z" fill="url(#lt_cu)" stroke="#6A260A" strokeWidth={0.8} />
      <Ellipse cx="23" cy="8" rx="8" ry="2" fill="#C8642E" stroke="#6A260A" strokeWidth={0.8} />
      <Path d="M13 25 C18 27 28 27 33 25" stroke="#F5B53D" strokeWidth={1.2} fill="none" />
      <Ellipse cx="17" cy="22" rx="2" ry="5" fill="#FFFFFF" opacity={0.25} />
    </>
  );
}

function Panakam() {
  return (
    <>
      <Defs>
        <LinearGradient id="pk_cup" x1="0" y1="0" x2="1" y2="0">
          <Stop offset="0" stopColor="#A6761C" />
          <Stop offset="0.5" stopColor="#F3D27A" />
          <Stop offset="1" stopColor="#8E6418" />
        </LinearGradient>
      </Defs>
      <Path d="M11 10 L37 10 L33 42 L15 42 Z" fill="url(#pk_cup)" stroke="#6E4A0E" strokeWidth={0.8} />
      <Ellipse cx="24" cy="10" rx="13" ry="3" fill="#B8651E" />
      <Ellipse cx="24" cy="10" rx="11" ry="2" fill="#D9853A" />
      <Path d="M13 20 L35 20 M14 32 L34 32" stroke="#8E6418" strokeWidth={1} />
      <Path d="M30 4 C31 2 34 2 35 4 L32 10" stroke="#7CB342" strokeWidth={1.8} strokeLinecap="round" fill="none" />
    </>
  );
}

function MustardOil() {
  return (
    <>
      <Defs>
        <LinearGradient id="mo_oil" x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0" stopColor="#FFE082" />
          <Stop offset="1" stopColor="#E0A800" />
        </LinearGradient>
      </Defs>
      <Rect x="19" y="3" width="10" height="6" rx="1.5" fill="#C62828" />
      <Path d="M20 9 L28 9 L28 14 C35 16 37 21 37 26 L37 41 C37 43 35 45 33 45 L15 45 C13 45 11 43 11 41 L11 26 C11 21 13 16 20 14 Z" fill="#FFFFFF" opacity={0.55} stroke="#C9A060" strokeWidth={0.8} />
      <Path d="M12 24 L36 24 L36 41 C36 43 34.5 44 33 44 L15 44 C13.5 44 12 43 12 41 Z" fill="url(#mo_oil)" />
      <Rect x="14" y="29" width="20" height="9" rx="2" fill="#2E7D32" />
      <Path d="M18 33.5 L30 33.5" stroke="#FFE082" strokeWidth={1.6} strokeLinecap="round" />
      <Rect x="14" y="12" width="2" height="26" rx="1" fill="#FFFFFF" opacity={0.6} />
    </>
  );
}

function CoolBhog() {
  return (
    <>
      <Defs>
        <LinearGradient id="cb_bowl" x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0" stopColor="#B0BEC5" />
          <Stop offset="1" stopColor="#607D8B" />
        </LinearGradient>
      </Defs>
      <Path d="M9 24 C10 14 38 14 39 24 Z" fill="#FFFDF5" />
      {[
        [16, 20],
        [21, 18],
        [27, 18],
        [32, 20],
        [24, 21],
      ].map(([x, y]) => (
        <Ellipse key={`${x}_${y}`} cx={x} cy={y} rx={2.2} ry={1.2} fill="#F3E5C0" />
      ))}
      <Circle cx="30" cy="16" r="2" fill="#E53935" />
      <Path d="M5 24 L43 24 C42 35 34 41 24 41 C14 41 6 35 5 24 Z" fill="url(#cb_bowl)" stroke="#455A64" strokeWidth={0.8} />
      <Ellipse cx="24" cy="24" rx="19" ry="2" fill="#CFD8DC" />
      <Path d="M18 44 L30 44" stroke="#455A64" strokeWidth={2} strokeLinecap="round" />
    </>
  );
}

const offeringArt: Record<Exclude<OfferingArt, 'yellowFlowers'>, () => React.JSX.Element> = {
  belpatra: Belpatra,
  sindoor: Sindoor,
  modak: Modak,
  chunari: Chunari,
  lotus: Lotus,
  makhan: Makhan,
  bhog: Bhog,
  tulsi: Tulsi,
  hibiscus: Hibiscus,
  lota: Lota,
  panakam: Panakam,
  mustardOil: MustardOil,
  coolBhog: CoolBhog,
};

/** The deity's own offering, drawn in colour. */
export function OfferingArtView({ art, size = 42 }: { art: OfferingArt; size?: number }) {
  if (art === 'yellowFlowers') {
    return (
      <View style={{ transform: [{ scale: size / 44 }] }}>
        <YellowFlowers />
      </View>
    );
  }
  const Draw = offeringArt[art];
  return (
    <Svg width={size} height={size} viewBox="0 0 48 48">
      <Draw />
    </Svg>
  );
}
