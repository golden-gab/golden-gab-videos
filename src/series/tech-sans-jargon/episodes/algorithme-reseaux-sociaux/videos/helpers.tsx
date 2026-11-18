/**
 * Aides communes aux plans de l'épisode « Comment fonctionne l'algorithme de
 * TikTok ? » : l'horloge des mots et les objets dessinés avec les tokens
 * uniquement : carte vidéo (miniature abstraite, barre de lecture), cœur, bulle
 * de commentaire, flèche de partage, note, étoile, cuisinier, assiette, carte
 * recette, liste d'étapes, ampoule, entonnoir, dé, fiche de profil, domino,
 * traits de vitesse. Aucune marque : « TikTok » n'est qu'un mot, le téléphone
 * et les vidéos sont génériques.
 *
 * Réutilisés d'autres épisodes : `At`, `Overlay`, `Veto`, `EqualSign`,
 * `Reload`. Les objets créés ici sont candidats à la promotion dans le kit de
 * la série (règle 46) dès qu'un autre épisode les utilise.
 */

import React from "react";

import { BrandText } from "../../../../../components/common/BrandText";
import { lit, PhoneMock, punch, useWordClock, type Beat } from "../../../../../components/motion";
import { colors, radius, strokeWidths } from "../../../../../config";
import type { Scene } from "../../../../../scenes/types";
import { withAlpha } from "../../../../../utils/color";
import { algorithmeTranscript } from "../data/transcript.ts";

export { At, EqualSign, Overlay, Reload, Veto, Warning } from "../../cache/videos/helpers";

export type BeatProps = { readonly scene: Scene };

export const useClock = (scene: Scene) => useWordClock(scene, algorithmeTranscript);

/** Vrai dès que le mot est prononcé : allume un élément (jamais d'apparition). */
export const on = (clock: Beat, word: string, nth = 0): boolean => lit(clock, clock.at(word, nth), 0.2) > 0.5;

/** Petit « coup » d'échelle quand le mot est prononcé. */
export const pop = (clock: Beat, word: string, amplitude = 0.1, nth = 0): number => punch(clock, clock.at(word, nth), amplitude, 0.4);

/** Progression 0 → 1 d'une animation qui démarre au mot. */
export const since = (clock: Beat, word: string, seconds = 0.5, nth = 0): number => clock.p(clock.at(word, nth), seconds, (t) => t);

export const clamp01 = (value: number): number => Math.max(0, Math.min(1, value));

/** Sortie douce d'une progression linéaire. */
export const easeOut = (t: number): number => 1 - (1 - t) * (1 - t);

const col = (active: boolean | number): string => (active === true || (typeof active === "number" && active > 0.5) ? colors.accent : colors.inkInverse);

/* -------------------------------------------------------------------------- */
/*  La carte vidéo                                                             */
/* -------------------------------------------------------------------------- */

/**
 * Carte vidéo verticale : miniature abstraite (`glyph` 0 → 3), triangle de
 * lecture et barre de lecture qui se remplit avec `progress`. `on` l'allume en
 * corail, `dim` l'éteint (vidéo qui ne plaît pas).
 */
export const VideoCard: React.FC<{
  readonly w: number;
  readonly h: number;
  readonly progress?: number;
  readonly on?: boolean;
  readonly dim?: boolean;
  readonly glyph?: 0 | 1 | 2 | 3;
  readonly play?: boolean;
}> = ({ w, h, progress = 0, on: active = false, dim = false, glyph = 0, play = true }) => {
  const tone = active ? colors.accent : withAlpha(colors.inkInverse, 0.6);
  const barH = Math.max(8, h * 0.035);

  return (
    <div
      style={{
        position: "relative",
        width: w,
        height: h,
        borderRadius: radius.lg,
        backgroundColor: withAlpha(colors.ink, 0.92),
        border: `${strokeWidths.thick}px solid ${active ? colors.accent : withAlpha(colors.inkInverse, 0.4)}`,
        boxShadow: `0 ${h * 0.05}px ${h * 0.12}px ${withAlpha(colors.ink, 0.4)}`,
        overflow: "hidden",
        opacity: dim ? 0.38 : 1,
      }}
    >
      <svg width={w} height={h} viewBox="0 0 100 160" preserveAspectRatio="none" aria-hidden="true" style={{ position: "absolute", left: 0, top: 0 }}>
        {glyph === 0 ? <circle cx="50" cy="56" r="26" fill={tone} opacity={0.5} /> : null}
        {glyph === 1 ? [0, 1, 2].map((i) => <rect key={i} x={18 + i * 26} y={92 - i * 18} width="18" height={44 + i * 18} rx="5" fill={tone} opacity={0.5} />) : null}
        {glyph === 2 ? <path d="M50 24 L82 62 L50 100 L18 62 Z" fill={tone} opacity={0.5} /> : null}
        {glyph === 3 ? <path d="M10 70 Q30 30 50 70 T90 70 V110 H10 Z" fill={tone} opacity={0.5} /> : null}
      </svg>
      {play ? (
        <svg
          width={w * 0.34}
          height={w * 0.34}
          viewBox="0 0 100 100"
          aria-hidden="true"
          style={{ position: "absolute", left: w * 0.33, top: h * 0.36 }}
        >
          <circle cx="50" cy="50" r="46" fill={withAlpha(colors.ink, 0.7)} stroke={colors.inkInverse} strokeWidth={5} />
          <path d="M40 30 L72 50 L40 70 Z" fill={colors.inkInverse} />
        </svg>
      ) : null}
      <div style={{ position: "absolute", left: w * 0.1, right: w * 0.1, bottom: h * 0.07, height: barH, borderRadius: radius.pill, backgroundColor: withAlpha(colors.inkInverse, 0.3) }}>
        <div style={{ width: `${clamp01(progress) * 100}%`, height: "100%", borderRadius: radius.pill, backgroundColor: colors.accent }} />
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/*  Les signaux : cœur, commentaire, partage, note, étoile                     */
/* -------------------------------------------------------------------------- */

export const Heart: React.FC<{ readonly size: number; readonly on?: boolean }> = ({ size, on: active = false }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" aria-hidden="true">
    <path d="M50 88 C10 58 4 30 26 18 C38 12 50 20 50 30 C50 20 62 12 74 18 C96 30 90 58 50 88 Z" fill={col(active)} stroke={colors.ink} strokeWidth={4} strokeOpacity={0.35} strokeLinejoin="round" />
  </svg>
);

export const CommentBubble: React.FC<{ readonly size: number; readonly on?: boolean }> = ({ size, on: active = false }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" aria-hidden="true">
    <path d="M14 18 H86 a8 8 0 0 1 8 8 V62 a8 8 0 0 1 -8 8 H46 L26 90 V70 H14 a8 8 0 0 1 -8 -8 V26 a8 8 0 0 1 8 -8 Z" fill={col(active)} stroke={colors.ink} strokeWidth={4} strokeOpacity={0.35} strokeLinejoin="round" />
    {[30, 50, 70].map((x) => (
      <circle key={x} cx={x} cy="44" r="6" fill={colors.ink} />
    ))}
  </svg>
);

export const ShareArrow: React.FC<{ readonly size: number; readonly on?: boolean }> = ({ size, on: active = false }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" aria-hidden="true">
    <path d="M14 78 V56 C14 38 28 30 46 30 H74" fill="none" stroke={col(active)} strokeWidth={13} strokeLinecap="round" strokeLinejoin="round" />
    <path d="M58 10 L84 30 L58 50" fill="none" stroke={col(active)} strokeWidth={13} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const NoteIcon: React.FC<{ readonly size: number; readonly on?: boolean }> = ({ size, on: active = false }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" aria-hidden="true">
    <path d="M38 76 V18 L78 10 V66" fill="none" stroke={col(active)} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" />
    <ellipse cx="28" cy="78" rx="14" ry="11" fill={col(active)} />
    <ellipse cx="68" cy="68" rx="14" ry="11" fill={col(active)} />
  </svg>
);

export const StarIcon: React.FC<{ readonly size: number; readonly on?: boolean }> = ({ size, on: active = false }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" aria-hidden="true">
    <path d="M50 8 L62 38 L94 40 L69 60 L78 92 L50 74 L22 92 L31 60 L6 40 L38 38 Z" fill={col(active)} stroke={colors.ink} strokeWidth={4} strokeOpacity={0.35} strokeLinejoin="round" />
  </svg>
);

/** Pastille ronde qui porte un signal (cœur, relecture, bulle…). */
export const Chip: React.FC<{
  readonly size: number;
  readonly on?: boolean;
  readonly children: React.ReactNode;
}> = ({ size, on: active = false, children }) => (
  <div
    style={{
      width: size,
      height: size,
      borderRadius: radius.pill,
      backgroundColor: withAlpha(colors.ink, 0.9),
      border: `${strokeWidths.thick}px solid ${active ? colors.accent : withAlpha(colors.inkInverse, 0.4)}`,
      boxShadow: `0 ${size * 0.1}px ${size * 0.25}px ${withAlpha(colors.ink, 0.4)}`,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
    }}
  >
    {children}
  </div>
);

/* -------------------------------------------------------------------------- */
/*  Le cuisinier et l'assiette                                                 */
/* -------------------------------------------------------------------------- */

/** Cuisinier : toque, visage, sourire ; `on` allume la toque en corail. */
export const Chef: React.FC<{ readonly size: number; readonly on?: boolean; readonly look?: number }> = ({ size, on: active = false, look = 0 }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" aria-hidden="true">
    <path d="M26 44 C10 42 8 18 28 16 C32 4 52 2 58 14 C74 6 92 20 80 36 C84 40 80 44 74 44 Z" fill={col(active)} stroke={colors.ink} strokeWidth={4} strokeOpacity={0.35} strokeLinejoin="round" />
    <rect x="26" y="42" width="48" height="12" rx="5" fill={col(active)} stroke={colors.ink} strokeWidth={4} strokeOpacity={0.35} />
    <circle cx="50" cy="72" r="24" fill={colors.inkInverse} stroke={colors.ink} strokeWidth={4} strokeOpacity={0.35} />
    <circle cx={41 + look * 3} cy="70" r="3.6" fill={colors.ink} />
    <circle cx={59 + look * 3} cy="70" r="3.6" fill={colors.ink} />
    <path d="M40 82 Q50 92 60 82" fill="none" stroke={colors.ink} strokeWidth={4} strokeLinecap="round" />
  </svg>
);

/**
 * Assiette vue de dessus avec fourchette et couteau : `food` (0 → 1) règle la
 * quantité (0 = vide et propre), `on` allume le contour en corail.
 */
export const Plate: React.FC<{ readonly size: number; readonly food?: number; readonly on?: boolean }> = ({ size, food = 1, on: active = false }) => {
  const f = clamp01(food);

  return (
    <svg width={size} height={size} viewBox="0 0 100 100" aria-hidden="true" style={{ overflow: "visible" }}>
      <path d="M5 22 V40 M11 22 V40 M17 22 V40 M5 40 Q11 50 17 40 M11 48 V80" fill="none" stroke={withAlpha(colors.inkInverse, 0.7)} strokeWidth={4} strokeLinecap="round" />
      <path d="M94 22 Q101 38 94 54 V80 M94 22 V54" fill="none" stroke={withAlpha(colors.inkInverse, 0.7)} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="50" cy="50" r="33" fill={withAlpha(colors.ink, 0.9)} stroke={col(active)} strokeWidth={5} />
      <circle cx="50" cy="50" r="22" fill="none" stroke={withAlpha(colors.inkInverse, 0.35)} strokeWidth={3} />
      {f > 0.05 ? (
        <g opacity={Math.min(1, f * 2)}>
          <ellipse cx="48" cy="52" rx={5 + f * 15} ry={4 + f * 11} fill={colors.accent} transform="rotate(-25 48 52)" />
          <ellipse cx="62" cy="38" rx={2 + f * 4} ry={1.5 + f * 2.5} fill={colors.inkInverse} transform="rotate(35 62 38)" />
          <ellipse cx="36" cy="63" rx={2 + f * 4} ry={1.5 + f * 2.5} fill={colors.inkInverse} transform="rotate(-50 36 63)" />
        </g>
      ) : (
        <path d="M32 44 Q36 38 44 36" fill="none" stroke={withAlpha(colors.inkInverse, 0.55)} strokeWidth={3.5} strokeLinecap="round" />
      )}
    </svg>
  );
};

/* -------------------------------------------------------------------------- */
/*  La recette : carte et étapes                                               */
/* -------------------------------------------------------------------------- */

/** Liste d'étapes numérotées : `lit` (0 → 3) allume les lignes une à une. */
export const StepsList: React.FC<{ readonly w: number; readonly lit?: number }> = ({ w, lit: count = 0 }) => {
  const row = w * 0.24;

  return (
    <div style={{ width: w, display: "flex", flexDirection: "column", gap: row * 0.22 }}>
      {[1, 2, 3].map((n) => {
        const active = count >= n - 0.01;

        return (
          <div key={n} style={{ display: "flex", alignItems: "center", gap: row * 0.3, height: row }}>
            <div
              style={{
                width: row,
                height: row,
                borderRadius: radius.pill,
                backgroundColor: active ? colors.accent : withAlpha(colors.ink, 0.9),
                border: `${strokeWidths.medium}px solid ${withAlpha(colors.inkInverse, 0.5)}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}
            >
              <BrandText role="display" color={colors.inkInverse} style={{ fontSize: row * 0.62, lineHeight: 1 }}>
                {String(n)}
              </BrandText>
            </div>
            <div style={{ flex: 1, height: row * 0.3, borderRadius: radius.pill, backgroundColor: active ? withAlpha(colors.accent, 0.85) : withAlpha(colors.inkInverse, 0.3) }} />
          </div>
        );
      })}
    </div>
  );
};

/** Carte recette : titre fantôme, toque, puis étapes ; `lit` allume les étapes. */
export const RecipeCard: React.FC<{ readonly w: number; readonly h: number; readonly lit?: number; readonly on?: boolean }> = ({ w, h, lit: count = 0, on: active = false }) => (
  <div
    style={{
      position: "relative",
      width: w,
      height: h,
      borderRadius: radius.lg,
      backgroundColor: withAlpha(colors.ink, 0.92),
      border: `${strokeWidths.thick}px solid ${active ? colors.accent : withAlpha(colors.inkInverse, 0.45)}`,
      boxShadow: `0 ${h * 0.05}px ${h * 0.12}px ${withAlpha(colors.ink, 0.4)}`,
      padding: w * 0.08,
      display: "flex",
      flexDirection: "column",
      gap: h * 0.06,
    }}
  >
    <div style={{ display: "flex", alignItems: "center", gap: w * 0.06, height: h * 0.2 }}>
      <Chef size={h * 0.2} on={active} />
      <div style={{ flex: 1, height: h * 0.07, borderRadius: radius.pill, backgroundColor: withAlpha(colors.inkInverse, 0.45) }} />
    </div>
    <StepsList w={Math.min(w * 0.84, (h * 0.74 - w * 0.16) / 0.83)} lit={count} />
  </div>
);

/* -------------------------------------------------------------------------- */
/*  Ampoule, entonnoir, dé, fiche de profil, domino                            */
/* -------------------------------------------------------------------------- */

/** Ampoule : `on` l'allume (rayons). */
export const Bulb: React.FC<{ readonly size: number; readonly on?: boolean }> = ({ size, on: active = false }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" aria-hidden="true" style={{ overflow: "visible" }}>
    {active
      ? [-60, -30, 0, 30, 60].map((deg) => (
          <path key={deg} d="M50 2 V12" stroke={colors.accent} strokeWidth={6} strokeLinecap="round" transform={`rotate(${deg} 50 42)`} />
        ))
      : null}
    <path d="M50 14 C30 14 22 30 24 44 C26 56 36 60 36 72 H64 C64 60 74 56 76 44 C78 30 70 14 50 14 Z" fill={active ? colors.accent : withAlpha(colors.inkInverse, 0.7)} stroke={colors.ink} strokeWidth={4} strokeOpacity={0.35} strokeLinejoin="round" />
    <rect x="36" y="76" width="28" height="8" rx="4" fill={colors.inkInverse} />
    <rect x="40" y="86" width="20" height="7" rx="3.5" fill={colors.inkInverse} />
  </svg>
);

/** Entonnoir : les signaux tombent par le haut, un seul filet sort. */
export const Funnel: React.FC<{ readonly size: number; readonly on?: boolean }> = ({ size, on: active = false }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" aria-hidden="true">
    <path d="M8 14 H92 L60 60 V90 H40 V60 Z" fill={withAlpha(colors.ink, 0.9)} stroke={col(active)} strokeWidth={6} strokeLinejoin="round" />
    <path d="M30 28 H70" stroke={withAlpha(colors.inkInverse, 0.4)} strokeWidth={5} strokeLinecap="round" />
  </svg>
);

/** Dé à cinq points. */
export const Dice: React.FC<{ readonly size: number; readonly on?: boolean }> = ({ size, on: active = false }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" aria-hidden="true">
    <rect x="10" y="10" width="80" height="80" rx="16" fill={col(active)} stroke={colors.ink} strokeWidth={4} strokeOpacity={0.35} />
    {[[30, 30], [70, 30], [50, 50], [30, 70], [70, 70]].map(([x, y]) => (
      <circle key={`${x}-${y}`} cx={x} cy={y} r="8" fill={colors.ink} />
    ))}
  </svg>
);

/**
 * Fiche de profil : un avatar et trois centres d'intérêt (cœur, note, étoile) ;
 * `lit` (0 → 3) les allume un à un.
 */
export const ProfileCard: React.FC<{ readonly w: number; readonly lit?: number }> = ({ w, lit: count = 0 }) => {
  const icon = w * 0.2;

  return (
    <div
      style={{
        width: w,
        borderRadius: radius.lg,
        backgroundColor: withAlpha(colors.ink, 0.92),
        border: `${strokeWidths.thick}px solid ${withAlpha(colors.inkInverse, 0.45)}`,
        padding: w * 0.07,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: w * 0.06,
      }}
    >
      <svg width={w * 0.34} height={w * 0.34} viewBox="0 0 100 100" aria-hidden="true">
        <circle cx="50" cy="32" r="17" fill={colors.inkInverse} />
        <path d="M18 88 a32 28 0 0 1 64 0 Z" fill={colors.inkInverse} />
      </svg>
      <div style={{ display: "flex", gap: w * 0.07 }}>
        <Chip size={icon * 1.5} on={count >= 0.99}>
          <Heart size={icon} on={count >= 0.99} />
        </Chip>
        <Chip size={icon * 1.5} on={count >= 1.99}>
          <NoteIcon size={icon} on={count >= 1.99} />
        </Chip>
        <Chip size={icon * 1.5} on={count >= 2.99}>
          <StarIcon size={icon} on={count >= 2.99} />
        </Chip>
      </div>
    </div>
  );
};

/** Domino : une plaque debout (la rotation vient de l'appelant). */
export const Domino: React.FC<{ readonly w: number; readonly h: number; readonly on?: boolean }> = ({ w, h, on: active = false }) => (
  <div
    style={{
      width: w,
      height: h,
      borderRadius: radius.md,
      backgroundColor: active ? colors.accent : withAlpha(colors.ink, 0.92),
      border: `${strokeWidths.thick}px solid ${active ? withAlpha(colors.inkInverse, 0.6) : withAlpha(colors.inkInverse, 0.45)}`,
      boxShadow: `0 ${h * 0.06}px ${h * 0.14}px ${withAlpha(colors.ink, 0.4)}`,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
    }}
  >
    <svg width={w * 0.5} height={w * 0.5} viewBox="0 0 100 100" aria-hidden="true">
      <path d="M32 18 L82 50 L32 82 Z" fill={colors.inkInverse} />
    </svg>
  </div>
);

/** Traits de vitesse à gauche d'un objet qui file vers la droite. */
export const SpeedLines: React.FC<{ readonly w: number; readonly h: number; readonly amount: number }> = ({ w, h, amount }) => (
  <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} aria-hidden="true" style={{ overflow: "visible", opacity: amount > 0.02 ? 1 : 0 }}>
    {[0.2, 0.4, 0.6, 0.8].map((y, i) => (
      <line key={y} x1={w * (0.9 - amount * 0.4)} y1={h * y} x2={w * (0.9 - amount * 0.4 - 0.25 - i * 0.04)} y2={h * y} stroke={colors.inkInverse} strokeOpacity={0.6} strokeWidth={8} strokeLinecap="round" />
    ))}
  </svg>
);

/** Un « ? » rond (disque corail). */
export const Query: React.FC<{ readonly size: number }> = ({ size }) => (
  <div style={{ width: size, height: size, borderRadius: radius.pill, backgroundColor: colors.accent, border: `${strokeWidths.thick}px solid ${withAlpha(colors.inkInverse, 0.5)}`, boxShadow: `0 20px 50px ${withAlpha(colors.accent, 0.4)}`, display: "flex", alignItems: "center", justifyContent: "center" }}>
    <BrandText role="display" color={colors.inkInverse} style={{ fontSize: size * 0.62, lineHeight: 1 }}>
      ?
    </BrandText>
  </div>
);

/** Téléphone générique dont l'écran centre son contenu. */
export const PhoneScreen: React.FC<{
  readonly w: number;
  readonly h: number;
  readonly children?: React.ReactNode;
}> = ({ w, h, children }) => (
  <PhoneMock width={w} height={h}>
    <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden" }}>{children}</div>
  </PhoneMock>
);

/** Rogne ce qui sort de la zone d'illustration (cartes qui entrent ou sortent). */
export const ClipArt: React.FC<{
  readonly w: number;
  readonly h: number;
  readonly children: React.ReactNode;
}> = ({ w, h, children }) => (
  <div style={{ position: "absolute", left: 0, top: 0, width: w, height: h, overflow: "hidden" }}>{children}</div>
);
