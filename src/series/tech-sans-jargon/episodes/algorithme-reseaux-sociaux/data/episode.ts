/**
 * Épisode La tech sans jargon · 7 · « Comment fonctionne l'algorithme de
 * TikTok ? » (les algorithmes des réseaux sociaux, en général).
 *
 * 68 beats audio-driven de 0,6 à 2,0 secondes, un message par plan.
 * L'audio est la source de vérité temporelle (81,74 s) : chaque plan est défini
 * par l'indice de son premier mot dans le transcript ; ses bornes et son texte
 * en sont déduits (aucune frontière ne peut tomber hors d'un mot).
 * Fil rouge visuel : on ne connaît pas la recette exacte de TikTok, mais le
 * principe est simple. Un algorithme = une recette (suite d'instructions) ; un
 * cuisinier regarde ce qu'on mange (termine, reprend, laisse) ; le réseau
 * regarde ce qu'on regarde (jusqu'au bout, revoit, passe en deux secondes,
 * aime, commente, partage), en tire des indices, choisit les prochaines vidéos
 * et chaque vidéo regardée influence les suivantes. Aucune marque dessinée :
 * « TikTok » n'est qu'un mot, le téléphone est générique.
 * Données pures : aucun import React/Remotion.
 */

import type { CaptionPosition } from "../../../../../captions/types";
import type { MascotAttitude, MascotPose } from "../../../../../components/mascot/types";
import type { Scene, SceneSfx, SceneType, Episode } from "../../../../../scenes/types";
import { algorithmeAudio, algorithmeTranscript } from "./transcript.ts";

type BeatInput = {
  /** Indice, dans le transcript, du premier mot du plan. */
  readonly first: number;
  readonly type: SceneType;
  readonly lane: CaptionPosition;
  readonly objective: string;
  readonly mascot?: { readonly pose: MascotPose; readonly attitude: MascotAttitude };
  readonly sfx?: readonly SceneSfx[];
};

const beats: readonly BeatInput[] = [
  { first: 0, type: "hero", lane: "low", objective: "Un engrenage et un « ? » : l'engrenage s'emballe sur « fonctionne »", sfx: [{ at: { frame: 0 }, name: "pop", volume: 0.5 }] },
  { first: 4, type: "hero", lane: "top", objective: "Un téléphone générique et un « ? » qui claque sur « TikTok »" },
  { first: 5, type: "explanation", lane: "low", objective: "Mascotte pensive appelée par « Imagine » ; une personne et un œil qui l'observe sur « observe »", mascot: { pose: "thinking", attitude: "curious" } },
  { first: 9, type: "callout", lane: "top", objective: "Un téléphone et un fil de cartes vidéo, un œil au-dessus : l'œil s'allume sur « regardes »" },
  { first: 15, type: "callout", lane: "low", objective: "Un œil immense qui se tourne vers la carte vidéo sur « remarque »" },
  { first: 17, type: "callout", lane: "top", objective: "Une carte vidéo dont la barre de lecture atteint le bout, une coche sur « bout »" },
  { first: 23, type: "callout", lane: "low", objective: "Une carte vidéo et une flèche de relecture qui tourne sur « revois »" },
  { first: 27, type: "callout", lane: "top", objective: "Trois cartes vidéo identiques empilées, trois points qui s'allument sur « plusieurs fois »" },
  { first: 29, type: "callout", lane: "low", objective: "Une carte vidéo balayée vers le haut sur « passes »", sfx: [{ at: { wordIndex: 33 }, name: "whoosh", volume: 0.3 }] },
  { first: 34, type: "callout", lane: "top", objective: "Une carte vidéo dont la barre de lecture reste presque vide sur « seulement »" },
  { first: 36, type: "callout", lane: "low", objective: "Un chronomètre qui s'arrête à « 2 » sur « deux secondes »" },
  { first: 38, type: "diagram", lane: "top", objective: "Trois barres qui grandissent marche par marche : « petit à petit »" },
  { first: 41, type: "diagram", lane: "low", objective: "Une fiche de profil dont les goûts (cœur, note, étoile) s'allument sur « goûts »" },
  { first: 47, type: "diagram", lane: "top", objective: "Des cartes vidéo qui glissent vers le téléphone sur « proposer »" },
  { first: 52, type: "callout", lane: "low", objective: "Une cible qui se verrouille sur une carte vidéo sur « exactement »" },
  { first: 56, type: "callout", lane: "top", objective: "Un cœur qui claque au-dessus d'une carte vidéo sur « t'intéresse »" },
  { first: 59, type: "explanation", lane: "low", objective: "Mascotte qui explique appelée par « Eh bien » ; un téléphone et son fil de vidéos", mascot: { pose: "explaining", attitude: "confident" } },
  { first: 65, type: "diagram", lane: "top", objective: "Un engrenage qui tourne derrière un téléphone, les cartes défilent sur « fonctionne »" },
  { first: 69, type: "hero", lane: "low", objective: "Un grand téléphone générique : tout s'allume sur « TikTok »", sfx: [{ at: { wordIndex: 69 }, name: "ding", volume: 0.4 }] },
  { first: 70, type: "callout", lane: "top", objective: "Un disque « 1 » qui claque sur « d'abord »" },
  { first: 72, type: "callout", lane: "low", objective: "Une loupe sur un engrenage, un « ? » qui claque sur « algorithme »" },
  { first: 76, type: "callout", lane: "top", objective: "Une carte recette (titre, ingrédients, étapes) qui s'allume sur « recette »" },
  { first: 80, type: "diagram", lane: "low", objective: "Trois étapes numérotées qui s'allument une à une : « une suite d'instructions »" },
  { first: 83, type: "diagram", lane: "top", objective: "Un ordinateur portable qui suit la liste d'étapes sur « ordinateur », « suit »" },
  { first: 86, type: "diagram", lane: "low", objective: "Une bifurcation : une coche d'un côté, une croix de l'autre sur « décisions »" },
  { first: 90, type: "diagram", lane: "top", objective: "Une flèche qui entre dans une boîte sur « obtenir »" },
  { first: 93, type: "callout", lane: "low", objective: "La boîte s'ouvre sur une coche et des étincelles sur « résultat »", sfx: [{ at: { wordIndex: 93 }, name: "ding", volume: 0.4 }] },
  { first: 94, type: "explanation", lane: "top", objective: "Mascotte qui désigne appelée par « Honnêtement » ; une carte recette fermée par un cadenas", mascot: { pose: "point", attitude: "confident" } },
  { first: 96, type: "diagram", lane: "low", objective: "Une personne dehors, un téléphone derrière un mur : un « ? » sur « dehors »" },
  { first: 100, type: "callout", lane: "top", objective: "La carte recette, cadenas qui se ferme sur « recette », une secousse sur « exacte »" },
  { first: 105, type: "callout", lane: "low", objective: "Une ampoule qui s'allume sur « simple »" },
  { first: 111, type: "hero", lane: "top", objective: "Un cuisinier (toque) qui claque sur « cuisinier »" },
  { first: 114, type: "diagram", lane: "low", objective: "Le cuisinier, un œil et une assiette posée devant une personne : « regarde manger »" },
  { first: 118, type: "callout", lane: "top", objective: "Trois assiettes pleines et un œil qui passe de l'une à l'autre sur « plats »" },
  { first: 124, type: "callout", lane: "low", objective: "Une assiette vide qui reçoit une coche sur « termines », puis se remplit sur « reprends »" },
  { first: 129, type: "callout", lane: "top", objective: "Trois points qui s'allument, une assiette qui revient sur « plusieurs fois »" },
  { first: 132, type: "callout", lane: "low", objective: "Une assiette repoussée vers la gauche sur « laisses »" },
  { first: 136, type: "callout", lane: "top", objective: "Une assiette pleine, intacte, barrée d'une croix sur « assiette »" },
  { first: 139, type: "comparison", lane: "low", objective: "Cuisinier = téléphone : le signe égal claque sur « même »" },
  { first: 145, type: "callout", lane: "top", objective: "Le téléphone et un œil au-dessus : un fil de cartes vidéo sur « vidéos »" },
  { first: 148, type: "callout", lane: "low", objective: "Une personne devant un téléphone qui lit une vidéo sur « regardes »" },
  { first: 153, type: "callout", lane: "top", objective: "La barre de lecture atteint le bout, une coche sur « bout »" },
  { first: 155, type: "callout", lane: "low", objective: "La flèche de relecture tourne sur « revois »" },
  { first: 159, type: "callout", lane: "top", objective: "Un cœur sur « aimes », une bulle de commentaire sur « commentes »" },
  { first: 163, type: "callout", lane: "low", objective: "Une flèche de partage qui part sur « partages »" },
  { first: 165, type: "diagram", lane: "top", objective: "Des signaux (cœur, relecture, bulle) qui tombent dans un carnet sur « indices »" },
  { first: 170, type: "callout", lane: "low", objective: "Une fiche de profil dont les goûts s'allument sur « t'intéresse »" },
  { first: 174, type: "callout", lane: "top", objective: "Une coche qui bascule en croix sur « l'inverse »" },
  { first: 176, type: "callout", lane: "low", objective: "Une carte vidéo balayée très vite avec des traits de vitesse sur « rapidement »", sfx: [{ at: { wordIndex: 179 }, name: "whoosh", volume: 0.3 }] },
  { first: 180, type: "callout", lane: "top", objective: "Une croix qui file vers le carnet sur « montres »" },
  { first: 185, type: "callout", lane: "low", objective: "Une carte vidéo qui s'éteint et se grise sur « contenu »" },
  { first: 188, type: "callout", lane: "top", objective: "Un cœur barré d'un cercle qui se trace sur « pas »", sfx: [{ at: { wordIndex: 191 }, name: "error", volume: 0.4 }] },
  { first: 192, type: "callout", lane: "low", objective: "Un chronomètre qui tourne vite sur « temps »" },
  { first: 195, type: "diagram", lane: "top", objective: "Des signaux qui tombent dans un entonnoir sur « indices »" },
  { first: 200, type: "callout", lane: "low", objective: "Un cadre de sélection qui saute entre quatre cartes vidéo sur « choisir »" },
  { first: 205, type: "diagram", lane: "top", objective: "Une carte vidéo qui glisse vers le téléphone sur « proposer »" },
  { first: 208, type: "comparison", lane: "low", objective: "Deux personnes côte à côte sur « deux personnes »" },
  { first: 214, type: "comparison", lane: "top", objective: "Deux téléphones et une horloge commune sur « même moment »" },
  { first: 220, type: "comparison", lane: "low", objective: "Deux téléphones aux fils de vidéos très différents sur « pages »" },
  { first: 225, type: "comparison", lane: "top", objective: "Le signe différent claque entre les deux téléphones sur « différentes »" },
  { first: 227, type: "explanation", lane: "low", objective: "Mascotte surprise appelée par « fou » ; une carte vidéo qui rayonne", mascot: { pose: "surprised", attitude: "surprised" } },
  { first: 231, type: "callout", lane: "top", objective: "Une carte vidéo avec sa barre de lecture sur « vidéo »" },
  { first: 235, type: "callout", lane: "low", objective: "Un œil posé sur la carte vidéo sur « regardes »" },
  { first: 238, type: "diagram", lane: "top", objective: "Une flèche relie la carte à une chaîne de cartes sur « influencer »" },
  { first: 241, type: "diagram", lane: "low", objective: "Une rangée de cartes qui tombent comme des dominos sur « prochaines »" },
  { first: 243, type: "explanation", lane: "top", objective: "Mascotte pensive appelée par « Alors » ; une personne et un « ? »", mascot: { pose: "thinking", attitude: "curious" } },
  { first: 247, type: "callout", lane: "low", objective: "Des cartes vidéo qui se mélangent au hasard sur « choisissait »" },
  { first: 251, type: "conclusion", lane: "top", objective: "Un dé barré d'un grand cercle qui se trace sur « hasard »", sfx: [{ at: { wordIndex: 252 }, name: "pop", volume: 0.4 }] },
];

const pad = (value: number): string => String(value).padStart(2, "0");

const words = algorithmeTranscript.segments;

const scenes: readonly Scene[] = beats.map((beat, index) => {
  const next = beats[index + 1];
  const start = index === 0 ? 0 : words[beat.first].start;
  const end = next ? words[next.first].start : algorithmeAudio.duration;
  const lastWord = next ? next.first : words.length;
  const transcript = words
    .slice(beat.first, lastWord)
    .map((word) => word.text)
    .join(" ");

  return {
    id: `beat-${pad(index + 1)}`,
    type: beat.type,
    start,
    end,
    transcript,
    visual: { component: "AlgorithmeScene" },
    captions: { enabled: true, position: beat.lane },
    ...(beat.mascot
      ? {
          mascot: {
            enabled: true,
            pose: beat.mascot.pose,
            attitude: beat.mascot.attitude,
          },
        }
      : {}),
    ...(beat.sfx ? { sfx: beat.sfx } : {}),
    metadata: { beatNumber: index + 1, objective: beat.objective },
  };
});

export const algorithmeEpisode: Episode = {
  id: "tech-sans-jargon-algorithme-reseaux-sociaux",
  title: "Comment fonctionne l'algorithme de TikTok ?",
  description:
    "Épisode 7 de la série « La tech sans jargon » : l'algorithme des réseaux sociaux. Un algorithme est une recette (une suite d'instructions qu'un ordinateur suit pour décider). Personne en dehors de TikTok ne connaît sa recette exacte, mais le principe est simple : comme un cuisinier qui regarde ce qu'on mange, le réseau observe ce qu'on regarde jusqu'au bout, revoit, passe vite, aime, commente ou partage, et s'en sert pour choisir les prochaines vidéos.",
  audio: algorithmeAudio,
  transcript: algorithmeTranscript,
  metadata: {
    series: "tech-sans-jargon",
    subject: "L'algorithme de TikTok et des réseaux sociaux : une recette qui apprend de ce qu'on regarde",
    angle:
      "Hook « comment fonctionne l'algorithme de TikTok » puis retournement : personne en dehors de TikTok ne connaît sa recette exacte, mais le principe est simple. Définition : un algorithme est une recette, une suite d'instructions qu'un ordinateur suit pour prendre des décisions et obtenir un résultat. Image du cuisinier qui regarde ce qu'on mange (plats terminés, repris, laissés) ; le réseau fait pareil avec les vidéos (regardées jusqu'au bout, revues, passées en deux secondes, aimées, commentées, partagées). Ces indices servent à choisir les prochaines vidéos : deux personnes ont des pages d'accueil différentes, et chaque vidéo regardée influence les suivantes. Aucun chiffre ni détail technique inventé sur TikTok.",
    tags: ["algorithme", "tiktok", "reseaux-sociaux", "recommandation"],
    script:
      "Comment fonctionne l'algorithme de TikTok ? Imagine que quelqu'un observe toutes les vidéos que tu regardes. Il remarque celles que tu regardes jusqu'au bout, celles que tu revois plusieurs fois et celles que tu passes après seulement deux secondes. Petit à petit, il apprend à connaître tes goûts et commence à te proposer exactement le genre de vidéos qui t'intéresse. Eh bien, c'est en grande partie comme ça que fonctionne TikTok ! Mais d'abord, c'est quoi un algorithme ? C'est simplement une recette : une suite d'instructions qu'un ordinateur suit pour prendre des décisions et obtenir un résultat. Honnêtement, personne en dehors de TikTok ne connaît sa recette exacte. Mais son principe est assez simple. Imagine un cuisinier qui te regarde manger. Il remarque les plats que tu termines, ceux que tu reprends plusieurs fois et ceux que tu laisses dans ton assiette. TikTok fait presque la même chose avec les vidéos. Quand tu regardes une vidéo jusqu'au bout, que tu la revois, que tu aimes, commentes ou partages, tu lui donnes des indices sur ce qui t'intéresse. À l'inverse, quand tu passes rapidement une vidéo, tu lui montres que ce contenu ne t'intéresse probablement pas. Avec le temps, il utilise tous ces indices pour choisir les prochaines vidéos à te proposer. C'est pour ça que deux personnes qui ouvrent TikTok au même moment peuvent avoir des pages d'accueil complètement différentes. Et le plus fou, c'est que chaque vidéo que tu regardes contribue à influencer les prochaines. Alors, tu pensais que TikTok choisissait ses vidéos au hasard ?",
  },
  scenes,
};
