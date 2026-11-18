/**
 * Plans 1 à 23 — « Comment fonctionne l'algorithme de TikTok ? »
 *
 * Bloc 1 : la promesse (un engrenage, un « ? »), puis ce que le réseau
 * observe : les vidéos regardées jusqu'au bout, revues, passées en deux
 * secondes ; il apprend les goûts et propose le même genre de vidéos. Bloc 2 :
 * « c'est quoi un algorithme ? » : une recette, une suite d'instructions.
 *
 * Règles de la série : un message par plan, 3 mots maximum à l'écran, tout est
 * visible dès le début du plan (un mot prononcé déclenche une *réaction*, pas
 * l'apparition) et chaque plan déclare son gabarit de zones.
 */

import React from "react";

import { Art, lerp, punch, Sparkle, ZoneMascot } from "../../../../../components/motion";
import { colors } from "../../../../../config";
import { Arrow, CheckMark, CrossMark, Gear, Shot } from "../../../../web-story/kit";
import { Disc, EyeIcon, Loupe, PersonIcon, Stopwatch } from "../../../kit";
import {
  At,
  Chip,
  ClipArt,
  Heart,
  ProfileCard,
  Query,
  RecipeCard,
  Reload,
  PhoneScreen,
  Overlay,
  SpeedLines,
  StepsList,
  VideoCard,
  clamp01,
  easeOut,
  on,
  pop,
  since,
  type BeatProps,
  useClock,
} from "./helpers";

const ART_W = 936;
const ART_H = 640;
const SIDE_W = 512;
const SIDE_H = 720;

const lin = (t: number): number => t;

/* 01 · « Comment fonctionne l'algorithme de » */
export const Beat01: React.FC<BeatProps> = ({ scene }) => {
  const clock = useClock(scene);
  const fast = clock.p(clock.at("fonctionne"), 0.5, lin);

  return (
    <Shot scene={scene} layout="art">
      <Art w={ART_W} h={ART_H}>
        <At x={90} y={110} w={420} h={420}>
          <Gear size={420} angle={clock.frame * (1.2 + 4 * fast)} />
        </At>
        <At x={600} y={140} w={250} h={250} scale={punch(clock, clock.at("fonctionne"), 0.14, 0.5)}>
          <Query size={250} />
        </At>
        <Sparkle x={820} y={90} size={110} progress={clock.p(clock.at("fonctionne"), 0.6)} color={colors.accent} />
      </Art>
    </Shot>
  );
};

/* 02 · « TikTok ? » */
export const Beat02: React.FC<BeatProps> = ({ scene }) => {
  const clock = useClock(scene);
  const word = clock.at("tiktok");

  return (
    <Shot scene={scene} layout="art">
      <Art w={ART_W} h={ART_H}>
        <At x={190} y={20} w={320} h={600}>
          <PhoneScreen w={320} h={600}>
            <VideoCard w={220} h={352} on={on(clock, "tiktok")} />
          </PhoneScreen>
        </At>
        <At x={590} y={150} w={260} h={260} scale={punch(clock, word, 0.2, 0.5)}>
          <Query size={260} />
        </At>
        <Sparkle x={820} y={100} size={110} progress={clock.p(word, 0.6)} color={colors.accent} />
      </Art>
    </Shot>
  );
};

/* 03 · « Imagine que quelqu'un observe » (mascotte) */
export const Beat03: React.FC<BeatProps> = ({ scene }) => {
  const clock = useClock(scene);
  const look = Math.sin(clock.frame / 9) * 0.5;

  return (
    <Shot scene={scene} layout="side-left">
      <Art w={SIDE_W} h={SIDE_H}>
        <At x={86} y={60} w={340} h={204} scale={pop(clock, "observe", 0.1)}>
          <EyeIcon size={340} look={look} />
        </At>
        <At x={126} y={330} w={260} h={260}>
          <PersonIcon size={260} on={on(clock, "observe")} />
        </At>
      </Art>
      <ZoneMascot scene={scene} pose="thinking" attitude="curious" mirrored halo="accent" />
    </Shot>
  );
};

/* 04 · « toutes les vidéos que tu regardes » */
export const Beat04: React.FC<BeatProps> = ({ scene }) => {
  const clock = useClock(scene);
  const watched = on(clock, "regardes");

  return (
    <Shot scene={scene} layout="art">
      <Art w={ART_W} h={ART_H}>
        <At x={338} y={0} w={260} h={156} scale={pop(clock, "regardes", 0.1)}>
          <EyeIcon size={260} look={0} />
        </At>
        {([0, 1, 2] as const).map((index) => (
          <At key={index} x={40 + index * 270} y={200 + (index === 1 ? -26 : 0)} w={226} h={362}>
            <VideoCard w={226} h={362} glyph={index} on={watched} />
          </At>
        ))}
      </Art>
    </Shot>
  );
};

/* 05 · « Il remarque » */
export const Beat05: React.FC<BeatProps> = ({ scene }) => {
  const clock = useClock(scene);
  const look = lerp(-1, 1, easeOut(since(clock, "remarque", 0.45)));

  return (
    <Shot scene={scene} layout="art">
      <Art w={ART_W} h={ART_H}>
        <At x={30} y={150} w={560} h={336} scale={pop(clock, "remarque", 0.08)}>
          <EyeIcon size={560} look={look} />
        </At>
        <At x={690} y={150} w={190} h={304}>
          <VideoCard w={190} h={304} glyph={1} on={on(clock, "remarque")} />
        </At>
      </Art>
    </Shot>
  );
};

/* 06 · « celles que tu regardes jusqu'au bout, » */
export const Beat06: React.FC<BeatProps> = ({ scene }) => {
  const clock = useClock(scene);
  const bout = clock.at("bout");
  const progress = clamp01(clock.frame / clock.fps / Math.max(0.1, bout));

  return (
    <Shot scene={scene} layout="art">
      <Art w={ART_W} h={ART_H}>
        <At x={170} y={80} w={300} h={480}>
          <VideoCard w={300} h={480} progress={progress} on={on(clock, "bout")} />
        </At>
        <At x={560} y={190} w={240} h={240} scale={pop(clock, "bout", 0.12)}>
          <CheckMark size={240} progress={since(clock, "bout", 0.4)} />
        </At>
      </Art>
    </Shot>
  );
};

/* 07 · « celles que tu revois » */
export const Beat07: React.FC<BeatProps> = ({ scene }) => {
  const clock = useClock(scene);
  const turn = easeOut(since(clock, "revois", 0.9)) * 360;

  return (
    <Shot scene={scene} layout="art">
      <Art w={ART_W} h={ART_H}>
        <At x={150} y={80} w={300} h={480}>
          <VideoCard w={300} h={480} progress={1} on={on(clock, "revois")} />
        </At>
        <At x={540} y={170} w={290} h={290} scale={pop(clock, "revois", 0.1)}>
          <Reload size={290} angle={turn} on={on(clock, "revois")} />
        </At>
      </Art>
    </Shot>
  );
};

/* 08 · « plusieurs fois » */
export const Beat08: React.FC<BeatProps> = ({ scene }) => {
  const clock = useClock(scene);
  const many = clock.at("plusieurs");

  return (
    <Shot scene={scene} layout="art">
      <Art w={ART_W} h={ART_H}>
        {[0, 1, 2].map((index) => (
          <At key={index} x={90 + index * 78} y={150 - index * 26} w={220} h={352}>
            <VideoCard w={220} h={352} progress={1} glyph={0} on={clock.p(many + index * 0.18, 0.1, lin) > 0.5} />
          </At>
        ))}
        {[0, 1, 2].map((index) => (
          <At key={`d${index}`} x={560 + index * 112} y={250} w={96} h={96} scale={1 + 0.2 * Math.sin(Math.PI * clock.p(many + index * 0.18, 0.35, lin))}>
            <Chip size={96} on={clock.p(many + index * 0.18, 0.1, lin) > 0.5}>
              <Reload size={52} on={clock.p(many + index * 0.18, 0.1, lin) > 0.5} />
            </Chip>
          </At>
        ))}
      </Art>
    </Shot>
  );
};

/* 09 · « et celles que tu passes » */
export const Beat09: React.FC<BeatProps> = ({ scene }) => {
  const clock = useClock(scene);
  const swipe = easeOut(since(clock, "passes", 0.45));

  return (
    <Shot scene={scene} layout="art">
      <Art w={ART_W} h={ART_H}>
        <ClipArt w={ART_W} h={ART_H}>
        <At x={190} y={lerp(70, -360, swipe)} w={260} h={416}>
          <VideoCard w={260} h={416} glyph={0} dim={swipe > 0.3} />
        </At>
        <At x={190} y={lerp(700, 150, swipe)} w={260} h={416}>
          <VideoCard w={260} h={416} glyph={2} />
        </At>
        <At x={520} y={90} w={300} h={300}>
          <SpeedLines w={300} h={300} amount={swipe} />
        </At>
        <Overlay w={ART_W} h={ART_H}>
          <Arrow x1={640} y1={430} x2={640} y2={150} progress={since(clock, "passes", 0.45)} />
        </Overlay>
        </ClipArt>
      </Art>
    </Shot>
  );
};

/* 10 · « après seulement » */
export const Beat10: React.FC<BeatProps> = ({ scene }) => {
  const clock = useClock(scene);
  const only = since(clock, "seulement", 0.4);

  return (
    <Shot scene={scene} layout="art">
      <Art w={ART_W} h={ART_H}>
        <At x={170} y={80} w={300} h={480}>
          <VideoCard w={300} h={480} progress={0.04 + 0.06 * only} glyph={3} />
        </At>
        <At x={570} y={190} w={240} h={240} scale={pop(clock, "seulement", 0.12)}>
          <Chip size={240} on={on(clock, "seulement")}>
            <CrossMark size={130} color={on(clock, "seulement") ? colors.accent : colors.inkInverse} />
          </Chip>
        </At>
      </Art>
    </Shot>
  );
};

/* 11 · « deux secondes. » */
export const Beat11: React.FC<BeatProps> = ({ scene }) => {
  const clock = useClock(scene);
  const two = clock.at("deux");
  const sweep = 0.1 * easeOut(clock.p(two, 0.9, lin));

  return (
    <Shot scene={scene} layout="art">
      <Art w={ART_W} h={ART_H}>
        <At x={80} y={110} w={400} h={400} scale={pop(clock, "deux", 0.08)}>
          <Stopwatch size={400} sweep={sweep} />
        </At>
        <At x={560} y={170} w={260} h={260} scale={punch(clock, two, 0.2, 0.5)}>
          <Disc size={260} sign="2" />
        </At>
      </Art>
    </Shot>
  );
};

/* 12 · « Petit à petit, » */
export const Beat12: React.FC<BeatProps> = ({ scene }) => {
  const clock = useClock(scene);
  const heights = [150, 270, 390];

  return (
    <Shot scene={scene} layout="art">
      <Art w={ART_W} h={ART_H}>
        {heights.map((height, index) => {
          const grow = easeOut(clock.p(clock.at("petit", index === 2 ? 1 : 0) + (index === 1 ? 0.25 : 0), 0.45, lin));
          const h = height * (0.55 + 0.45 * grow);

          return (
            <div
              key={index}
              style={{
                position: "absolute",
                left: 150 + index * 210,
                top: 560 - h,
                width: 160,
                height: h,
                borderRadius: 24,
                backgroundColor: index === 2 && grow > 0.5 ? colors.accent : colors.inkInverse,
                opacity: 0.55 + 0.45 * grow,
              }}
            />
          );
        })}
        <Sparkle x={780} y={90} size={110} progress={clock.p(clock.at("petit", 1), 0.6)} color={colors.accent} />
      </Art>
    </Shot>
  );
};

/* 13 · « il apprend à connaître tes goûts » */
export const Beat13: React.FC<BeatProps> = ({ scene }) => {
  const clock = useClock(scene);
  const count = (on(clock, "apprend") ? 1 : 0) + (on(clock, "connaître") ? 1 : 0) + (on(clock, "goûts") ? 1 : 0);

  return (
    <Shot scene={scene} layout="art">
      <Art w={ART_W} h={ART_H}>
        <At x={60} y={60} w={400} h={470} scale={pop(clock, "apprend", 0.05)}>
          <ProfileCard w={400} lit={count} />
        </At>
        <At x={560} y={170} w={300} h={180}>
          <EyeIcon size={300} look={-1} />
        </At>
      </Art>
    </Shot>
  );
};

/* 14 · « et commence à te proposer » */
export const Beat14: React.FC<BeatProps> = ({ scene }) => {
  const clock = useClock(scene);
  const slide = easeOut(since(clock, "proposer", 0.6));

  return (
    <Shot scene={scene} layout="art">
      <Art w={ART_W} h={ART_H}>
        {[0, 1, 2].map((index) => (
          <At key={index} x={lerp(20 + index * 60, 190 + index * 60, slide)} y={170 - index * 20} w={180} h={288}>
            <VideoCard w={180} h={288} glyph={index as 0 | 1 | 2} on={slide > 0.6} />
          </At>
        ))}
        <At x={600} y={20} w={300} h={590}>
          <PhoneScreen w={300} h={590}>
            <VideoCard w={190} h={304} glyph={0} on={slide > 0.6} />
          </PhoneScreen>
        </At>
        <Overlay w={ART_W} h={ART_H}>
          <Arrow x1={470} y1={560} x2={590} y2={560} progress={since(clock, "proposer", 0.5)} />
        </Overlay>
      </Art>
    </Shot>
  );
};

/* 15 · « exactement le genre » */
export const Beat15: React.FC<BeatProps> = ({ scene }) => {
  const clock = useClock(scene);
  const lock = easeOut(since(clock, "exactement", 0.55));

  return (
    <Shot scene={scene} layout="art">
      <Art w={ART_W} h={ART_H}>
        {[0, 1, 2].map((index) => (
          <At key={index} x={50 + index * 290} y={140} w={226} h={362}>
            <VideoCard w={226} h={362} glyph={index as 0 | 1 | 2} dim={index !== 1 && lock > 0.5} on={index === 1 && lock > 0.6} />
          </At>
        ))}
        <At x={310} y={110} w={316} h={316}>
          <TargetMark lock={lock} />
        </At>
      </Art>
    </Shot>
  );
};

/* 16 · « vidéos qui t'intéresse. » */
export const Beat16: React.FC<BeatProps> = ({ scene }) => {
  const clock = useClock(scene);
  const word = clock.at("intéresse");

  return (
    <Shot scene={scene} layout="art">
      <Art w={ART_W} h={ART_H}>
        <At x={150} y={60} w={300} h={480}>
          <VideoCard w={300} h={480} progress={0.7} on={on(clock, "intéresse")} />
        </At>
        <At x={530} y={150} w={290} h={290} scale={punch(clock, word, 0.22, 0.5)}>
          <Heart size={290} on={on(clock, "intéresse")} />
        </At>
        <Sparkle x={810} y={110} size={110} progress={clock.p(word, 0.6)} color={colors.accent} />
        <Sparkle x={520} y={90} size={90} progress={clock.p(word + 0.15, 0.6)} color={colors.inkInverse} />
      </Art>
    </Shot>
  );
};

/* 17 · « Eh bien, c'est en grande partie » (mascotte) */
export const Beat17: React.FC<BeatProps> = ({ scene }) => {
  const clock = useClock(scene);
  const word = clock.at("bien");

  return (
    <Shot scene={scene} layout="side-right">
      <Art w={SIDE_W} h={SIDE_H}>
        <At x={96} y={90} w={320} h={560} scale={punch(clock, word, 0.06, 0.5)}>
          <PhoneScreen w={320} h={560}>
            <VideoCard w={210} h={336} on={on(clock, "bien")} />
          </PhoneScreen>
        </At>
        <Sparkle x={60} y={100} size={100} progress={clock.p(word, 0.6)} color={colors.accent} />
      </Art>
      <ZoneMascot scene={scene} pose="explaining" attitude="confident" halo="accent" />
    </Shot>
  );
};

/* 18 · « comme ça que fonctionne » */
export const Beat18: React.FC<BeatProps> = ({ scene }) => {
  const clock = useClock(scene);
  const word = clock.at("fonctionne");

  return (
    <Shot scene={scene} layout="art">
      <Art w={ART_W} h={ART_H}>
        <At x={20} y={120} w={420} h={420}>
          <Gear size={420} angle={clock.frame * 2.4} />
        </At>
        <At x={560} y={20} w={300} h={590} scale={punch(clock, word, 0.06, 0.5)}>
          <PhoneScreen w={300} h={590}>
            <VideoCard w={190} h={304} glyph={2} on={on(clock, "fonctionne")} progress={clock.p(0, clock.duration, lin)} />
          </PhoneScreen>
        </At>
        <Overlay w={ART_W} h={ART_H}>
          <Arrow x1={450} y1={320} x2={550} y2={320} progress={since(clock, "ça", 0.4)} />
        </Overlay>
      </Art>
    </Shot>
  );
};

/* 19 · « TikTok ! » */
export const Beat19: React.FC<BeatProps> = ({ scene }) => {
  const clock = useClock(scene);
  const word = clock.at("tiktok");

  return (
    <Shot scene={scene} layout="art">
      <Art w={ART_W} h={ART_H}>
        <At x={256} y={0} w={420} h={640} scale={punch(clock, word, 0.08, 0.5)}>
          <PhoneScreen w={420} h={640}>
            <VideoCard w={270} h={432} glyph={1} on progress={0.5} />
          </PhoneScreen>
        </At>
        <Sparkle x={160} y={140} size={130} progress={clock.p(word, 0.6)} color={colors.accent} />
        <Sparkle x={770} y={240} size={110} progress={clock.p(word + 0.1, 0.6)} color={colors.inkInverse} />
      </Art>
    </Shot>
  );
};

/* 20 · « Mais d'abord, » */
export const Beat20: React.FC<BeatProps> = ({ scene }) => {
  const clock = useClock(scene);
  const word = clock.at("abord");

  return (
    <Shot scene={scene} layout="art">
      <Art w={ART_W} h={ART_H}>
        <At x={288} y={110} w={360} h={360} scale={punch(clock, word, 0.2, 0.5)}>
          <Disc size={360} sign="1" />
        </At>
        <Sparkle x={730} y={110} size={120} progress={clock.p(word, 0.6)} color={colors.accent} />
      </Art>
    </Shot>
  );
};

/* 21 · « c'est quoi un algorithme ? » */
export const Beat21: React.FC<BeatProps> = ({ scene }) => {
  const clock = useClock(scene);
  const word = clock.at("algorithme");

  return (
    <Shot scene={scene} layout="art">
      <Art w={ART_W} h={ART_H}>
        <At x={60} y={150} w={360} h={360}>
          <Gear size={360} angle={clock.frame * 1.5} />
        </At>
        <At x={300} y={90} w={340} h={340} rotate={Math.sin(clock.frame / 14) * 6}>
          <Loupe size={340} />
        </At>
        <At x={640} y={120} w={230} h={230} scale={punch(clock, word, 0.2, 0.5)}>
          <Query size={230} />
        </At>
      </Art>
    </Shot>
  );
};

/* 22 · « C'est simplement une recette : » */
export const Beat22: React.FC<BeatProps> = ({ scene }) => {
  const clock = useClock(scene);

  return (
    <Shot scene={scene} layout="art">
      <Art w={ART_W} h={ART_H}>
        <At x={198} y={50} w={540} h={540} scale={pop(clock, "recette", 0.06)}>
          <RecipeCard w={540} h={540} on={on(clock, "recette")} lit={on(clock, "recette") ? 3 : 0} />
        </At>
        <Sparkle x={780} y={90} size={110} progress={clock.p(clock.at("recette"), 0.6)} color={colors.accent} />
      </Art>
    </Shot>
  );
};

/* 23 · « une suite d'instructions » */
export const Beat23: React.FC<BeatProps> = ({ scene }) => {
  const clock = useClock(scene);
  const lit = Math.min(3, clock.p(0, clock.duration * 0.85, lin) * 3.4);

  return (
    <Shot scene={scene} layout="art">
      <Art w={ART_W} h={ART_H}>
        <At x={168} y={100} w={600} h={440} scale={pop(clock, "suite", 0.04)}>
          <StepsList w={600} lit={lit} />
        </At>
      </Art>
    </Shot>
  );
};

/** Cible : anneau et viseur qui se resserrent, point central quand c'est verrouillé. */
const TargetMark: React.FC<{ readonly lock: number }> = ({ lock }) => {
  const gap = 18 * (1 - clamp01(lock));

  return (
    <svg width={316} height={316} viewBox="0 0 100 100" aria-hidden="true">
      <circle cx="50" cy="50" r="34" fill="none" stroke={colors.accent} strokeWidth={5} />
      {[0, 90, 180, 270].map((deg) => (
        <path key={deg} d={`M50 ${2 + gap} V${24 + gap}`} stroke={colors.accent} strokeWidth={6} strokeLinecap="round" transform={`rotate(${deg} 50 50)`} />
      ))}
      <circle cx="50" cy="50" r="6" fill={colors.accent} opacity={lock > 0.5 ? 1 : 0} />
    </svg>
  );
};
