/**
 * Plans 24 à 46 — « Comment fonctionne l'algorithme de TikTok ? »
 *
 * Bloc 2 (suite) : l'ordinateur suit les étapes, décide, obtient un résultat ;
 * personne ne connaît la recette exacte de TikTok (cadenas) mais le principe
 * est simple (ampoule). Bloc 3 : le cuisinier qui regarde ce qu'on mange
 * (assiette terminée, reprise, laissée), TikTok fait pareil avec les vidéos,
 * et les signaux (jusqu'au bout, revoit, aime, commente, partage) deviennent
 * des indices dans un carnet.
 *
 * Règles de la série : un message par plan, 3 mots maximum à l'écran, tout est
 * visible dès le début du plan (un mot prononcé déclenche une *réaction*, pas
 * l'apparition) et chaque plan déclare son gabarit de zones.
 */

import React from "react";

import { Art, lerp, punch, shake, Sparkle, ZoneMascot } from "../../../../../components/motion";
import { colors, radius, strokeWidths } from "../../../../../config";
import { withAlpha } from "../../../../../utils/color";
import { Arrow, CheckMark, CrossMark, Gear, Padlock, Shot } from "../../../../web-story/kit";
import { EyeIcon, Laptop, Notebook, PersonIcon } from "../../../kit";
import {
  At,
  Bulb,
  Chef,
  Chip,
  CommentBubble,
  EqualSign,
  Heart,
  Overlay,
  PhoneScreen,
  Plate,
  Query,
  RecipeCard,
  Reload,
  ShareArrow,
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

/** Boîte de sortie : le « résultat » de l'algorithme. */
const OutBox: React.FC<{ readonly w: number; readonly h: number; readonly on?: boolean; readonly children?: React.ReactNode }> = ({ w, h, on: active = false, children }) => (
  <div
    style={{
      width: w,
      height: h,
      borderRadius: radius.lg,
      backgroundColor: withAlpha(colors.ink, 0.92),
      border: `${strokeWidths.thick}px solid ${active ? colors.accent : withAlpha(colors.inkInverse, 0.45)}`,
      boxShadow: `0 ${h * 0.05}px ${h * 0.12}px ${withAlpha(colors.ink, 0.4)}`,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
    }}
  >
    {children}
  </div>
);

/* 24 · « qu'un ordinateur suit » */
export const Beat24: React.FC<BeatProps> = ({ scene }) => {
  const clock = useClock(scene);
  const lit = Math.min(3, clock.p(clock.at("ordinateur"), clock.duration * 0.7, lin) * 3.2);

  return (
    <Shot scene={scene} layout="art">
      <Art w={ART_W} h={ART_H}>
        <At x={30} y={140} w={420} h={302} scale={pop(clock, "ordinateur", 0.06)}>
          <Laptop size={420} on={lit} />
        </At>
        <At x={560} y={140} w={330} h={330}>
          <StepsList w={330} lit={lit} />
        </At>
        <Overlay w={ART_W} h={ART_H}>
          <Arrow x1={460} y1={300} x2={550} y2={300} progress={since(clock, "suit", 0.4)} />
        </Overlay>
      </Art>
    </Shot>
  );
};

/* 25 · « pour prendre des décisions » */
export const Beat25: React.FC<BeatProps> = ({ scene }) => {
  const clock = useClock(scene);
  const decide = since(clock, "décisions", 0.5);

  return (
    <Shot scene={scene} layout="art">
      <Art w={ART_W} h={ART_H}>
        <Overlay w={ART_W} h={ART_H}>
          <path d="M240 320 H360 L600 170 M360 320 L600 470" fill="none" stroke={colors.inkInverse} strokeOpacity={0.55} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" />
        </Overlay>
        <At x={70} y={245} w={170} h={150} scale={pop(clock, "décisions", 0.08)}>
          <Chip size={150} on>
            <Gear size={90} angle={clock.frame * 2} />
          </Chip>
        </At>
        <At x={620} y={90} w={170} h={170} scale={1 + 0.14 * Math.sin(Math.PI * decide)}>
          <Chip size={170} on={decide > 0.4}>
            <CheckMark size={100} color={decide > 0.4 ? colors.accent : colors.inkInverse} />
          </Chip>
        </At>
        <At x={620} y={390} w={170} h={170}>
          <Chip size={170}>
            <CrossMark size={100} />
          </Chip>
        </At>
      </Art>
    </Shot>
  );
};

/* 26 · « et obtenir un » */
export const Beat26: React.FC<BeatProps> = ({ scene }) => {
  const clock = useClock(scene);

  return (
    <Shot scene={scene} layout="art">
      <Art w={ART_W} h={ART_H}>
        <At x={60} y={230} w={210} h={180}>
          <Chip size={180} on>
            <Gear size={100} angle={clock.frame * 2} />
          </Chip>
        </At>
        <At x={560} y={170} w={330} h={300} scale={pop(clock, "obtenir", 0.07)}>
          <OutBox w={330} h={300} on={on(clock, "obtenir")} />
        </At>
        <Overlay w={ART_W} h={ART_H}>
          <Arrow x1={290} y1={320} x2={540} y2={320} progress={since(clock, "obtenir", 0.5)} />
        </Overlay>
      </Art>
    </Shot>
  );
};

/* 27 · « résultat. » */
export const Beat27: React.FC<BeatProps> = ({ scene }) => {
  const clock = useClock(scene);
  const word = clock.at("résultat");

  return (
    <Shot scene={scene} layout="art">
      <Art w={ART_W} h={ART_H}>
        <At x={238} y={120} w={460} h={400} scale={punch(clock, word, 0.1, 0.5)}>
          <OutBox w={460} h={400} on={on(clock, "résultat")}>
            <CheckMark size={240} progress={since(clock, "résultat", 0.45)} />
          </OutBox>
        </At>
        <Sparkle x={150} y={150} size={120} progress={clock.p(word, 0.6)} color={colors.accent} />
        <Sparkle x={770} y={190} size={110} progress={clock.p(word + 0.1, 0.6)} color={colors.inkInverse} />
      </Art>
    </Shot>
  );
};

/* 28 · « Honnêtement, personne » (mascotte) */
export const Beat28: React.FC<BeatProps> = ({ scene }) => {
  const clock = useClock(scene);

  return (
    <Shot scene={scene} layout="side-left">
      <Art w={SIDE_W} h={SIDE_H}>
        <At x={56} y={120} w={400} h={420} scale={pop(clock, "honnêtement", 0.05)}>
          <RecipeCard w={400} h={420} lit={0} />
        </At>
        <At x={226} y={400} w={230} h={230} scale={pop(clock, "personne", 0.1)}>
          <Padlock size={230} open={1 - since(clock, "personne", 0.4)} />
        </At>
      </Art>
      <ZoneMascot scene={scene} pose="point" attitude="confident" mirrored halo="accent" />
    </Shot>
  );
};

/* 29 · « en dehors de TikTok » */
export const Beat29: React.FC<BeatProps> = ({ scene }) => {
  const clock = useClock(scene);
  const word = clock.at("dehors");

  return (
    <Shot scene={scene} layout="art">
      <Art w={ART_W} h={ART_H}>
        <At x={80} y={220} w={260} h={260} scale={pop(clock, "dehors", 0.08)}>
          <PersonIcon size={260} on={on(clock, "dehors")} />
        </At>
        <At x={190} y={90} w={150} h={150} scale={punch(clock, word, 0.2, 0.5)}>
          <Query size={150} />
        </At>
        <div
          style={{
            position: "absolute",
            left: 470,
            top: 40,
            width: 420,
            height: 560,
            borderRadius: radius.lg,
            border: `${strokeWidths.thick}px dashed ${withAlpha(colors.inkInverse, 0.6)}`,
          }}
        />
        <At x={540} y={80} w={280} h={480}>
          <PhoneScreen w={280} h={480}>
            <VideoCard w={170} h={272} on />
          </PhoneScreen>
        </At>
      </Art>
    </Shot>
  );
};

/* 30 · « ne connaît sa recette exacte. » */
export const Beat30: React.FC<BeatProps> = ({ scene }) => {
  const clock = useClock(scene);
  const lock = since(clock, "recette", 0.4);

  return (
    <Shot scene={scene} layout="art">
      <Art w={ART_W} h={ART_H}>
        <At x={70} y={90} w={420} h={440} scale={pop(clock, "recette", 0.05)}>
          <RecipeCard w={420} h={440} lit={0} />
        </At>
        <At x={420} y={250} w={250} h={250} scale={pop(clock, "recette", 0.12)}>
          <Padlock size={250} open={1 - lock} />
        </At>
        <At x={730} y={90} w={150} h={150} rotate={shake(clock, clock.at("exacte"), 8, 0.6)} scale={punch(clock, clock.at("exacte"), 0.15, 0.5)}>
          <Query size={150} />
        </At>
      </Art>
    </Shot>
  );
};

/* 31 · « Mais son principe est assez simple. » */
export const Beat31: React.FC<BeatProps> = ({ scene }) => {
  const clock = useClock(scene);
  const word = clock.at("simple");

  return (
    <Shot scene={scene} layout="art">
      <Art w={ART_W} h={ART_H}>
        <At x={258} y={80} w={420} h={420} scale={punch(clock, word, 0.1, 0.5)}>
          <Bulb size={420} on={on(clock, "simple")} />
        </At>
        <Sparkle x={150} y={150} size={110} progress={clock.p(word, 0.6)} color={colors.accent} />
        <Sparkle x={760} y={140} size={120} progress={clock.p(word + 0.1, 0.6)} color={colors.inkInverse} />
      </Art>
    </Shot>
  );
};

/* 32 · « Imagine un cuisinier » */
export const Beat32: React.FC<BeatProps> = ({ scene }) => {
  const clock = useClock(scene);
  const word = clock.at("cuisinier");

  return (
    <Shot scene={scene} layout="art">
      <Art w={ART_W} h={ART_H}>
        <At x={228} y={60} w={480} h={480} scale={punch(clock, word, 0.12, 0.5)}>
          <Chef size={480} on={on(clock, "cuisinier")} />
        </At>
        <Sparkle x={160} y={120} size={120} progress={clock.p(word, 0.6)} color={colors.accent} />
        <Sparkle x={760} y={170} size={100} progress={clock.p(word + 0.1, 0.6)} color={colors.inkInverse} />
      </Art>
    </Shot>
  );
};

/* 33 · « qui te regarde manger. » */
export const Beat33: React.FC<BeatProps> = ({ scene }) => {
  const clock = useClock(scene);
  const eat = since(clock, "manger", 0.7);

  return (
    <Shot scene={scene} layout="art">
      <Art w={ART_W} h={ART_H}>
        <At x={20} y={170} w={290} h={290}>
          <Chef size={290} on look={1} />
        </At>
        <At x={330} y={120} w={240} h={144}>
          <EyeIcon size={240} look={1} />
        </At>
        <At x={650} y={60} w={200} h={200}>
          <PersonIcon size={200} on={on(clock, "manger")} />
        </At>
        <At x={580} y={300} w={300} h={300} scale={pop(clock, "regarde", 0.05)}>
          <Plate size={300} food={1 - 0.75 * eat} on={on(clock, "regarde")} />
        </At>
      </Art>
    </Shot>
  );
};

/* 34 · « Il remarque les plats » */
export const Beat34: React.FC<BeatProps> = ({ scene }) => {
  const clock = useClock(scene);
  const look = lerp(-1, 1, easeOut(clock.p(0, clock.duration * 0.9, lin)));

  return (
    <Shot scene={scene} layout="art">
      <Art w={ART_W} h={ART_H}>
        <At x={338} y={20} w={260} h={156} scale={pop(clock, "remarque", 0.08)}>
          <EyeIcon size={260} look={look} />
        </At>
        {[0, 1, 2].map((index) => (
          <At key={index} x={30 + index * 300} y={290} w={250} h={250} scale={1 + 0.1 * Math.sin(Math.PI * clock.p(clock.at("plats") + index * 0.1, 0.4, lin))}>
            <Plate size={250} food={1} on={on(clock, "plats")} />
          </At>
        ))}
      </Art>
    </Shot>
  );
};

/* 35 · « termines, ceux que tu reprends » */
export const Beat35: React.FC<BeatProps> = ({ scene }) => {
  const clock = useClock(scene);
  const refill = easeOut(since(clock, "reprends", 0.6));

  return (
    <Shot scene={scene} layout="art">
      <Art w={ART_W} h={ART_H}>
        <At x={60} y={250} w={330} h={330} scale={pop(clock, "termines", 0.06)}>
          <Plate size={330} food={0} on={on(clock, "termines")} />
        </At>
        <At x={150} y={60} w={150} h={150} scale={pop(clock, "termines", 0.15)}>
          <CheckMark size={150} progress={since(clock, "termines", 0.4)} />
        </At>
        <At x={540} y={250} w={330} h={330}>
          <Plate size={330} food={0.15 + 0.85 * refill} on={refill > 0.5} />
        </At>
        <At x={630} y={60} w={150} h={150}>
          <Reload size={150} angle={refill * 360} on={refill > 0.2} />
        </At>
      </Art>
    </Shot>
  );
};

/* 36 · « plusieurs fois et » */
export const Beat36: React.FC<BeatProps> = ({ scene }) => {
  const clock = useClock(scene);
  const many = clock.at("plusieurs");

  return (
    <Shot scene={scene} layout="art">
      <Art w={ART_W} h={ART_H}>
        <At x={278} y={280} w={340} h={340}>
          <Plate size={340} food={1} on={on(clock, "plusieurs")} />
        </At>
        <At x={368} y={30} w={200} h={200}>
          <Reload size={200} angle={clock.p(many, 0.8, easeOut) * 360} on={on(clock, "plusieurs")} />
        </At>
        {[0, 1, 2].map((index) => (
          <At key={index} x={720} y={120 + index * 120} w={90} h={90} scale={1 + 0.25 * Math.sin(Math.PI * clock.p(many + index * 0.15, 0.3, lin))}>
            <Chip size={90} on={clock.p(many + index * 0.15, 0.1, lin) > 0.5}>
              <Reload size={48} on={clock.p(many + index * 0.15, 0.1, lin) > 0.5} />
            </Chip>
          </At>
        ))}
      </Art>
    </Shot>
  );
};

/* 37 · « ceux que tu laisses » */
export const Beat37: React.FC<BeatProps> = ({ scene }) => {
  const clock = useClock(scene);
  const push = easeOut(since(clock, "laisses", 0.6));

  return (
    <Shot scene={scene} layout="art">
      <Art w={ART_W} h={ART_H}>
        <At x={lerp(430, 60, push)} y={150} w={380} h={380}>
          <Plate size={380} food={1} />
        </At>
        <At x={760} y={190} w={140} h={140}>
          <PersonIcon size={140} on={push > 0.5} />
        </At>
        <Overlay w={ART_W} h={ART_H}>
          <Arrow x1={640} y1={540} x2={300} y2={540} progress={since(clock, "laisses", 0.5)} />
        </Overlay>
      </Art>
    </Shot>
  );
};

/* 38 · « dans ton assiette. » */
export const Beat38: React.FC<BeatProps> = ({ scene }) => {
  const clock = useClock(scene);
  const word = clock.at("assiette");

  return (
    <Shot scene={scene} layout="art">
      <Art w={ART_W} h={ART_H}>
        <At x={60} y={120} w={440} h={440} scale={pop(clock, "assiette", 0.05)}>
          <Plate size={440} food={1} />
        </At>
        <At x={620} y={200} w={230} h={230} scale={punch(clock, word, 0.18, 0.5)}>
          <Chip size={230} on={on(clock, "assiette")}>
            <CrossMark size={130} color={on(clock, "assiette") ? colors.accent : colors.inkInverse} />
          </Chip>
        </At>
      </Art>
    </Shot>
  );
};

/* 39 · « TikTok fait presque la même chose » */
export const Beat39: React.FC<BeatProps> = ({ scene }) => {
  const clock = useClock(scene);
  const word = clock.at("même");

  return (
    <Shot scene={scene} layout="art">
      <Art w={ART_W} h={ART_H}>
        <At x={20} y={170} w={320} h={320}>
          <Chef size={320} on look={1} />
        </At>
        <At x={388} y={235} w={160} h={160} scale={punch(clock, word, 0.25, 0.5)}>
          <EqualSign size={160} on={on(clock, "même")} />
        </At>
        <At x={600} y={60} w={280} h={520}>
          <PhoneScreen w={280} h={520}>
            <VideoCard w={176} h={282} glyph={1} on={on(clock, "même")} />
          </PhoneScreen>
        </At>
      </Art>
    </Shot>
  );
};

/* 40 · « avec les vidéos. » */
export const Beat40: React.FC<BeatProps> = ({ scene }) => {
  const clock = useClock(scene);

  return (
    <Shot scene={scene} layout="art">
      <Art w={ART_W} h={ART_H}>
        <At x={110} y={20} w={300} h={590} scale={pop(clock, "vidéos", 0.05)}>
          <PhoneScreen w={300} h={590}>
            <VideoCard w={190} h={304} glyph={0} on={on(clock, "vidéos")} progress={0.6} />
          </PhoneScreen>
        </At>
        <At x={500} y={190} w={330} h={198}>
          <EyeIcon size={330} look={-1} />
        </At>
      </Art>
    </Shot>
  );
};

/* 41 · « Quand tu regardes une vidéo » */
export const Beat41: React.FC<BeatProps> = ({ scene }) => {
  const clock = useClock(scene);

  return (
    <Shot scene={scene} layout="art">
      <Art w={ART_W} h={ART_H}>
        <At x={40} y={190} w={300} h={300}>
          <PersonIcon size={300} on={on(clock, "regardes")} />
        </At>
        <At x={480} y={20} w={320} h={600} scale={pop(clock, "vidéo", 0.05)}>
          <PhoneScreen w={320} h={600}>
            <VideoCard w={210} h={336} glyph={2} on={on(clock, "vidéo")} progress={clock.p(0, clock.duration, lin) * 0.6} />
          </PhoneScreen>
        </At>
        <At x={340} y={260} w={110} h={110}>
          <EyeIcon size={110} look={1} />
        </At>
      </Art>
    </Shot>
  );
};

/* 42 · « jusqu'au bout, » */
export const Beat42: React.FC<BeatProps> = ({ scene }) => {
  const clock = useClock(scene);
  const bout = clock.at("bout");
  const fill = clamp01(clock.frame / clock.fps / Math.max(0.1, bout));

  return (
    <Shot scene={scene} layout="art">
      <Art w={ART_W} h={ART_H}>
        <div style={{ position: "absolute", left: 60, top: 270, width: 640, height: 70, borderRadius: radius.pill, backgroundColor: withAlpha(colors.inkInverse, 0.28) }}>
          <div style={{ width: `${(0.08 + 0.92 * fill) * 100}%`, height: "100%", borderRadius: radius.pill, backgroundColor: colors.accent }} />
        </div>
        <At x={730} y={205} w={190} h={190} scale={pop(clock, "bout", 0.15)}>
          <CheckMark size={190} progress={since(clock, "bout", 0.4)} />
        </At>
      </Art>
    </Shot>
  );
};

/* 43 · « que tu la revois, » */
export const Beat43: React.FC<BeatProps> = ({ scene }) => {
  const clock = useClock(scene);

  return (
    <Shot scene={scene} layout="art">
      <Art w={ART_W} h={ART_H}>
        <At x={238} y={70} w={460} h={460}>
          <Reload size={460} angle={easeOut(since(clock, "revois", 1)) * 360} on={on(clock, "revois")} />
        </At>
        <At x={383} y={190} w={170} h={272} scale={pop(clock, "revois", 0.08)}>
          <VideoCard w={170} h={272} progress={1} on={on(clock, "revois")} />
        </At>
      </Art>
    </Shot>
  );
};

/* 44 · « que tu aimes, commentes » */
export const Beat44: React.FC<BeatProps> = ({ scene }) => {
  const clock = useClock(scene);

  return (
    <Shot scene={scene} layout="art">
      <Art w={ART_W} h={ART_H}>
        <At x={90} y={170} w={300} h={300} scale={pop(clock, "aimes", 0.2)}>
          <Heart size={300} on={on(clock, "aimes")} />
        </At>
        <At x={520} y={170} w={320} h={320} scale={pop(clock, "commentes", 0.2)}>
          <CommentBubble size={320} on={on(clock, "commentes")} />
        </At>
      </Art>
    </Shot>
  );
};

/* 45 · « ou partages, » */
export const Beat45: React.FC<BeatProps> = ({ scene }) => {
  const clock = useClock(scene);
  const word = clock.at("partages");
  const fly = easeOut(since(clock, "partages", 0.5));

  return (
    <Shot scene={scene} layout="art">
      <Art w={ART_W} h={ART_H}>
        <At x={lerp(210, 330, fly)} y={lerp(160, 130, fly)} w={400} h={400} scale={punch(clock, word, 0.15, 0.5)}>
          <ShareArrow size={400} on={on(clock, "partages")} />
        </At>
        <Sparkle x={780} y={120} size={110} progress={clock.p(word, 0.6)} color={colors.accent} />
      </Art>
    </Shot>
  );
};

/* 46 · « tu lui donnes des indices » */
export const Beat46: React.FC<BeatProps> = ({ scene }) => {
  const clock = useClock(scene);
  const drop = easeOut(since(clock, "indices", 0.7));

  return (
    <Shot scene={scene} layout="art">
      <Art w={ART_W} h={ART_H}>
        <At x={560} y={80} w={330} h={460} scale={pop(clock, "indices", 0.05)}>
          <Notebook w={330} h={460} />
        </At>
        {[0, 1, 2].map((index) => (
          <At key={index} x={lerp(40 + index * 150, 600 + index * 40, drop)} y={lerp(140 + index * 110, 230 + index * 60, drop)} w={130} h={130} scale={lerp(1, 0.75, drop)}>
            <Chip size={130} on>
              {index === 0 ? <Heart size={70} on /> : index === 1 ? <Reload size={70} on /> : <CommentBubble size={70} on />}
            </Chip>
          </At>
        ))}
      </Art>
    </Shot>
  );
};
