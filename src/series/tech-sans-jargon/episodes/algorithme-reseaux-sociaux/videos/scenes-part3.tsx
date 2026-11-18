/**
 * Plans 47 à 68 — « Comment fonctionne l'algorithme de TikTok ? »
 *
 * Bloc 4 : ce que le réseau retient (les goûts), l'inverse (la vidéo passée
 * vite, le contenu qui ne plaît pas), puis l'entonnoir des indices qui choisit
 * les prochaines vidéos. Bloc 5 : deux personnes, deux pages d'accueil
 * différentes ; chaque vidéo regardée influence les suivantes (dominos) ; la
 * question finale : au hasard ?
 *
 * Règles de la série : un message par plan, 3 mots maximum à l'écran, tout est
 * visible dès le début du plan (un mot prononcé déclenche une *réaction*, pas
 * l'apparition) et chaque plan déclare son gabarit de zones.
 */

import React from "react";

import { Art, lerp, punch, Sparkle, ZoneMascot } from "../../../../../components/motion";
import { colors } from "../../../../../config";
import { Arrow, CheckMark, CrossMark, NotEqual, Shot } from "../../../../web-story/kit";
import { Crosshair, EyeIcon, Notebook, PersonIcon, Stopwatch, Thought } from "../../../kit";
import {
  At,
  Chip,
  ClipArt,
  CommentBubble,
  Dice,
  Domino,
  Funnel,
  Heart,
  Overlay,
  PhoneScreen,
  ProfileCard,
  Query,
  Reload,
  SpeedLines,
  VideoCard,
  Veto,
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

/* 47 · « sur ce qui t'intéresse. » */
export const Beat47: React.FC<BeatProps> = ({ scene }) => {
  const clock = useClock(scene);
  const count = (on(clock, "sur") ? 1 : 0) + (on(clock, "qui") ? 1 : 0) + (on(clock, "intéresse") ? 1 : 0);

  return (
    <Shot scene={scene} layout="art">
      <Art w={ART_W} h={ART_H}>
        <At x={238} y={70} w={460} h={500} scale={pop(clock, "intéresse", 0.05)}>
          <ProfileCard w={460} lit={count} />
        </At>
        <Sparkle x={780} y={110} size={110} progress={clock.p(clock.at("intéresse"), 0.6)} color={colors.accent} />
      </Art>
    </Shot>
  );
};

/* 48 · « À l'inverse, » */
export const Beat48: React.FC<BeatProps> = ({ scene }) => {
  const clock = useClock(scene);
  const word = clock.at("inverse");
  const flip = since(clock, "inverse", 0.4);

  return (
    <Shot scene={scene} layout="art">
      <Art w={ART_W} h={ART_H}>
        <At x={90} y={200} w={240} h={240}>
          <Chip size={240} on={flip < 0.5}>
            <CheckMark size={140} color={flip < 0.5 ? colors.accent : colors.inkInverse} />
          </Chip>
        </At>
        <At x={600} y={200} w={240} h={240} scale={punch(clock, word, 0.15, 0.5)}>
          <Chip size={240} on={flip >= 0.5}>
            <CrossMark size={140} color={flip >= 0.5 ? colors.accent : colors.inkInverse} />
          </Chip>
        </At>
        <Overlay w={ART_W} h={ART_H}>
          <Arrow x1={350} y1={320} x2={580} y2={320} progress={flip} />
        </Overlay>
      </Art>
    </Shot>
  );
};

/* 49 · « quand tu passes rapidement » */
export const Beat49: React.FC<BeatProps> = ({ scene }) => {
  const clock = useClock(scene);
  const fast = easeOut(since(clock, "rapidement", 0.3));

  return (
    <Shot scene={scene} layout="art">
      <Art w={ART_W} h={ART_H}>
        <ClipArt w={ART_W} h={ART_H}>
        <At x={lerp(100, 700, fast)} y={110} w={240} h={384}>
          <VideoCard w={240} h={384} dim={fast > 0.3} glyph={1} />
        </At>
        <At x={lerp(-260, 100, fast)} y={110} w={240} h={384}>
          <VideoCard w={240} h={384} glyph={3} />
        </At>
        <At x={80} y={110} w={300} h={384}>
          <SpeedLines w={300} h={384} amount={fast} />
        </At>
        </ClipArt>
      </Art>
    </Shot>
  );
};

/* 50 · « une vidéo, tu lui montres » */
export const Beat50: React.FC<BeatProps> = ({ scene }) => {
  const clock = useClock(scene);
  const give = easeOut(since(clock, "montres", 0.5));

  return (
    <Shot scene={scene} layout="art">
      <Art w={ART_W} h={ART_H}>
        <At x={30} y={130} w={240} h={384}>
          <VideoCard w={240} h={384} dim />
        </At>
        <At x={620} y={100} w={290} h={420}>
          <Notebook w={290} h={420} />
        </At>
        <At x={lerp(290, 540, give)} y={lerp(250, 270, give)} w={150} h={150} scale={lerp(1, 0.8, give)}>
          <Chip size={150} on>
            <CrossMark size={84} color={colors.accent} />
          </Chip>
        </At>
      </Art>
    </Shot>
  );
};

/* 51 · « que ce contenu » */
export const Beat51: React.FC<BeatProps> = ({ scene }) => {
  const clock = useClock(scene);
  const dim = on(clock, "contenu");

  return (
    <Shot scene={scene} layout="art">
      <Art w={ART_W} h={ART_H}>
        <At x={218} y={70} w={320} h={512} scale={pop(clock, "contenu", 0.04)}>
          <VideoCard w={320} h={512} glyph={2} dim={dim} />
        </At>
        <At x={590} y={200} w={220} h={220}>
          <Chip size={220} on={dim}>
            <CrossMark size={120} color={dim ? colors.accent : colors.inkInverse} />
          </Chip>
        </At>
      </Art>
    </Shot>
  );
};

/* 52 · « ne t'intéresse probablement pas. » */
export const Beat52: React.FC<BeatProps> = ({ scene }) => {
  const clock = useClock(scene);
  const word = clock.at("pas");

  return (
    <Shot scene={scene} layout="art">
      <Art w={ART_W} h={ART_H}>
        <At x={318} y={150} w={300} h={300} scale={pop(clock, "probablement", 0.06)}>
          <Heart size={300} />
        </At>
        <At x={278} y={110} w={380} h={380}>
          <Veto size={380} progress={clock.p(word, 0.45, lin)} />
        </At>
      </Art>
    </Shot>
  );
};

/* 53 · « Avec le temps, » */
export const Beat53: React.FC<BeatProps> = ({ scene }) => {
  const clock = useClock(scene);
  const sweep = ((clock.frame / clock.fps) * 0.9) % 1;

  return (
    <Shot scene={scene} layout="art">
      <Art w={ART_W} h={ART_H}>
        <At x={248} y={90} w={440} h={440} scale={pop(clock, "temps", 0.06)}>
          <Stopwatch size={440} sweep={sweep} />
        </At>
        <Sparkle x={150} y={150} size={110} progress={clock.p(clock.at("temps"), 0.6)} color={colors.accent} />
      </Art>
    </Shot>
  );
};

/* 54 · « il utilise tous ces indices » */
export const Beat54: React.FC<BeatProps> = ({ scene }) => {
  const clock = useClock(scene);
  const drop = easeOut(since(clock, "utilise", 0.9));
  const icons = [0, 1, 2, 3];

  return (
    <Shot scene={scene} layout="art">
      <Art w={ART_W} h={ART_H}>
        <At x={268} y={150} w={400} h={400} scale={pop(clock, "indices", 0.04)}>
          <Funnel size={400} on={on(clock, "indices")} />
        </At>
        {icons.map((index) => (
          <At key={index} x={lerp(140 + index * 200, 400 + (index % 2) * 40, drop)} y={lerp(10, 120 + (index % 2) * 40, drop)} w={100} h={100} scale={lerp(1, 0.7, drop)}>
            <Chip size={100} on>
              {index === 0 ? <Heart size={56} on /> : index === 1 ? <Reload size={56} on /> : index === 2 ? <CommentBubble size={56} on /> : <CrossMark size={56} color={colors.accent} />}
            </Chip>
          </At>
        ))}
      </Art>
    </Shot>
  );
};

/* 55 · « pour choisir les prochaines vidéos » */
export const Beat55: React.FC<BeatProps> = ({ scene }) => {
  const clock = useClock(scene);
  const steps = [0, 1, 3, 2];
  const selected = steps[Math.min(3, Math.floor(clock.p(clock.at("choisir"), 0.9, lin) * 4))];

  return (
    <Shot scene={scene} layout="art">
      <Art w={ART_W} h={ART_H}>
        {[0, 1, 2, 3].map((index) => (
          <At key={index} x={20 + index * 230} y={150} w={200} h={320}>
            <VideoCard w={200} h={320} glyph={index as 0 | 1 | 2 | 3} on={selected === index} dim={selected !== index && clock.p(clock.at("choisir"), 0.9, lin) > 0.95} />
          </At>
        ))}
        <At x={20 + selected * 230 - 50} y={160} w={300} h={300}>
          <Crosshair size={300} lock={1} />
        </At>
      </Art>
    </Shot>
  );
};

/* 56 · « à te proposer. » */
export const Beat56: React.FC<BeatProps> = ({ scene }) => {
  const clock = useClock(scene);
  const slide = easeOut(since(clock, "proposer", 0.6));

  return (
    <Shot scene={scene} layout="art">
      <Art w={ART_W} h={ART_H}>
        <At x={lerp(40, 300, slide)} y={170} w={200} h={320}>
          <VideoCard w={200} h={320} glyph={0} on={slide > 0.6} />
        </At>
        <At x={620} y={30} w={290} h={570} scale={pop(clock, "proposer", 0.04)}>
          <PhoneScreen w={290} h={570}>
            <VideoCard w={180} h={288} glyph={0} on={slide > 0.9} />
          </PhoneScreen>
        </At>
        <Overlay w={ART_W} h={ART_H}>
          <Arrow x1={300} y1={560} x2={600} y2={560} progress={since(clock, "proposer", 0.5)} />
        </Overlay>
      </Art>
    </Shot>
  );
};

/* 57 · « C'est pour ça que deux personnes » */
export const Beat57: React.FC<BeatProps> = ({ scene }) => {
  const clock = useClock(scene);

  return (
    <Shot scene={scene} layout="art">
      <Art w={ART_W} h={ART_H}>
        <At x={110} y={170} w={290} h={290} scale={pop(clock, "deux", 0.12)}>
          <PersonIcon size={290} on={on(clock, "deux")} />
        </At>
        <At x={540} y={170} w={290} h={290} scale={pop(clock, "personnes", 0.12)}>
          <PersonIcon size={290} on={on(clock, "personnes")} />
        </At>
      </Art>
    </Shot>
  );
};

/* 58 · « qui ouvrent TikTok au même moment » */
export const Beat58: React.FC<BeatProps> = ({ scene }) => {
  const clock = useClock(scene);
  const open = on(clock, "ouvrent");

  return (
    <Shot scene={scene} layout="art">
      <Art w={ART_W} h={ART_H}>
        <At x={50} y={90} w={250} h={470}>
          <PhoneScreen w={250} h={470}>
            <VideoCard w={150} h={240} glyph={0} on={open} />
          </PhoneScreen>
        </At>
        <At x={636} y={90} w={250} h={470}>
          <PhoneScreen w={250} h={470}>
            <VideoCard w={150} h={240} glyph={3} on={open} />
          </PhoneScreen>
        </At>
        <At x={338} y={180} w={260} h={260} scale={pop(clock, "moment", 0.1)}>
          <Stopwatch size={260} sweep={on(clock, "moment") ? 0.25 : 0.05} />
        </At>
      </Art>
    </Shot>
  );
};

/* 59 · « peuvent avoir des pages d'accueil » */
export const Beat59: React.FC<BeatProps> = ({ scene }) => {
  const clock = useClock(scene);
  const second = on(clock, "pages");

  return (
    <Shot scene={scene} layout="art">
      <Art w={ART_W} h={ART_H}>
        <At x={90} y={40} w={290} h={570}>
          <PhoneScreen w={290} h={570}>
            <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
              <VideoCard w={140} h={224} glyph={0} on />
              <VideoCard w={140} h={224} glyph={1} on />
            </div>
          </PhoneScreen>
        </At>
        <At x={556} y={40} w={290} h={570} scale={pop(clock, "pages", 0.05)}>
          <PhoneScreen w={290} h={570}>
            <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
              <VideoCard w={140} h={224} glyph={2} on={second} />
              <VideoCard w={140} h={224} glyph={3} on={second} />
            </div>
          </PhoneScreen>
        </At>
      </Art>
    </Shot>
  );
};

/* 60 · « complètement différentes. » */
export const Beat60: React.FC<BeatProps> = ({ scene }) => {
  const clock = useClock(scene);
  const word = clock.at("différentes");

  return (
    <Shot scene={scene} layout="art">
      <Art w={ART_W} h={ART_H}>
        <At x={50} y={80} w={260} h={490}>
          <PhoneScreen w={260} h={490}>
            <VideoCard w={160} h={256} glyph={0} on />
          </PhoneScreen>
        </At>
        <At x={626} y={80} w={260} h={490}>
          <PhoneScreen w={260} h={490}>
            <VideoCard w={160} h={256} glyph={3} on />
          </PhoneScreen>
        </At>
        <At x={348} y={200} w={240} h={240} scale={punch(clock, word, 0.25, 0.5)}>
          <NotEqual size={240} color={on(clock, "différentes") ? colors.accent : colors.inkInverse} />
        </At>
      </Art>
    </Shot>
  );
};

/* 61 · « Et le plus fou, » (mascotte) */
export const Beat61: React.FC<BeatProps> = ({ scene }) => {
  const clock = useClock(scene);
  const word = clock.at("fou");

  return (
    <Shot scene={scene} layout="side-right">
      <Art w={SIDE_W} h={SIDE_H}>
        <At x={96} y={120} w={320} h={512} scale={punch(clock, word, 0.06, 0.5)}>
          <VideoCard w={320} h={512} glyph={1} on={on(clock, "fou")} progress={0.7} />
        </At>
        <Sparkle x={40} y={110} size={110} progress={clock.p(word, 0.6)} color={colors.accent} />
        <Sparkle x={410} y={500} size={100} progress={clock.p(word + 0.1, 0.6)} color={colors.inkInverse} />
      </Art>
      <ZoneMascot scene={scene} pose="surprised" attitude="surprised" halo="accent" />
    </Shot>
  );
};

/* 62 · « c'est que chaque vidéo » */
export const Beat62: React.FC<BeatProps> = ({ scene }) => {
  const clock = useClock(scene);
  const start = clock.at("chaque");

  return (
    <Shot scene={scene} layout="art">
      <Art w={ART_W} h={ART_H}>
        {[0, 1, 2].map((index) => (
          <At key={index} x={50 + index * 290} y={130} w={226} h={362} scale={1 + 0.08 * Math.sin(Math.PI * clock.p(start + index * 0.2, 0.4, lin))}>
            <VideoCard w={226} h={362} glyph={index as 0 | 1 | 2} on={clock.p(start + index * 0.2, 0.1, lin) > 0.5} progress={clock.p(0, clock.duration, lin)} />
          </At>
        ))}
      </Art>
    </Shot>
  );
};

/* 63 · « que tu regardes » */
export const Beat63: React.FC<BeatProps> = ({ scene }) => {
  const clock = useClock(scene);

  return (
    <Shot scene={scene} layout="art">
      <Art w={ART_W} h={ART_H}>
        <At x={40} y={190} w={260} h={260}>
          <PersonIcon size={260} on={on(clock, "regardes")} />
        </At>
        <At x={330} y={250} w={170} h={102}>
          <EyeIcon size={170} look={1} />
        </At>
        <At x={560} y={80} w={300} h={480} scale={pop(clock, "regardes", 0.05)}>
          <VideoCard w={300} h={480} on={on(clock, "regardes")} progress={clock.p(0, clock.duration, lin)} />
        </At>
      </Art>
    </Shot>
  );
};

/* 64 · « contribue à influencer » */
export const Beat64: React.FC<BeatProps> = ({ scene }) => {
  const clock = useClock(scene);
  const flow = since(clock, "influencer", 0.7);

  return (
    <Shot scene={scene} layout="art">
      <Art w={ART_W} h={ART_H}>
        {[0, 1, 2].map((index) => (
          <At key={index} x={30 + index * 320} y={170} w={200} h={320}>
            <VideoCard w={200} h={320} glyph={index as 0 | 1 | 2} on={index === 0 || flow > 0.4 + index * 0.25} />
          </At>
        ))}
        <Overlay w={ART_W} h={ART_H}>
          <Arrow x1={240} y1={330} x2={340} y2={330} progress={clamp01(flow * 2)} />
          <Arrow x1={560} y1={330} x2={660} y2={330} progress={clamp01(flow * 2 - 0.8)} />
        </Overlay>
      </Art>
    </Shot>
  );
};

/* 65 · « les prochaines. » */
export const Beat65: React.FC<BeatProps> = ({ scene }) => {
  const clock = useClock(scene);
  const start = clock.at("prochaines");

  return (
    <Shot scene={scene} layout="art">
      <Art w={ART_W} h={ART_H}>
        {[0, 1, 2, 3, 4].map((index) => {
          const fall = easeOut(clock.p(Math.max(0, start - 0.1) + index * 0.14, 0.32, lin));

          return (
            <div
              key={index}
              style={{
                position: "absolute",
                left: 60 + index * 120,
                top: 190,
                width: 90,
                height: 240,
                transformOrigin: "100% 100%",
                transform: `rotate(${fall * 62}deg)`,
              }}
            >
              <Domino w={90} h={240} on={fall > 0.2} />
            </div>
          );
        })}
      </Art>
    </Shot>
  );
};

/* 66 · « Alors, tu pensais » (mascotte) */
export const Beat66: React.FC<BeatProps> = ({ scene }) => {
  const clock = useClock(scene);

  return (
    <Shot scene={scene} layout="side-left">
      <Art w={SIDE_W} h={SIDE_H}>
        <At x={56} y={40} w={360} h={270} scale={pop(clock, "pensais", 0.06)}>
          <Thought w={340} h={200}>
            <Query size={130} />
          </Thought>
        </At>
        <At x={126} y={400} w={260} h={260}>
          <PersonIcon size={260} on={on(clock, "pensais")} />
        </At>
      </Art>
      <ZoneMascot scene={scene} pose="thinking" attitude="curious" mirrored halo="accent" />
    </Shot>
  );
};

/* 67 · « TikTok choisissait ses vidéos » */
export const Beat67: React.FC<BeatProps> = ({ scene }) => {
  const clock = useClock(scene);
  const word = clock.at("choisissait");
  const shuffle = clamp01(clock.p(word, 0.5, lin));

  return (
    <Shot scene={scene} layout="art">
      <Art w={ART_W} h={ART_H}>
        {[0, 1, 2, 3, 4, 5].map((index) => (
          <At
            key={index}
            x={60 + (index % 3) * 290 + Math.sin(clock.frame / 5 + index * 2) * 22 * shuffle}
            y={50 + Math.floor(index / 3) * 290 + Math.cos(clock.frame / 6 + index) * 16 * shuffle}
            w={150}
            h={240}
            rotate={Math.sin(clock.frame / 8 + index * 1.7) * 9 * shuffle}
          >
            <VideoCard w={150} h={240} glyph={(index % 4) as 0 | 1 | 2 | 3} on={shuffle > 0.5 && index === 2} />
          </At>
        ))}
      </Art>
    </Shot>
  );
};

/* 68 · « au hasard ? » */
export const Beat68: React.FC<BeatProps> = ({ scene }) => {
  const clock = useClock(scene);
  const word = clock.at("hasard");

  return (
    <Shot scene={scene} layout="art">
      <Art w={ART_W} h={ART_H}>
        <At x={288} y={120} w={360} h={360} scale={punch(clock, word, 0.06, 0.4)}>
          <Dice size={360} />
        </At>
        <At x={248} y={80} w={440} h={440}>
          <Veto size={440} progress={clock.p(word, 0.3, lin)} />
        </At>
      </Art>
    </Shot>
  );
};
