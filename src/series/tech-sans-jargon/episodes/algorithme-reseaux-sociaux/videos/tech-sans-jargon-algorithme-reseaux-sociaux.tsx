/**
 * Vidéo « Comment fonctionne l'algorithme de TikTok ? » — Série La tech sans jargon, épisode 7
 *
 * 68 plans rythmés calés sur la narration de 82 secondes.
 * Assemble le fond de marque, l'audio, les scènes et les captions `highlight`.
 */

import React from "react";
import { AbsoluteFill } from "remotion";

import { BrandBackground } from "../../../../../components/brand/BrandBackground";
import { EpisodeRenderer } from "../../../../../scenes";
import { algorithmeEpisode } from "../data/episode";
import { AlgorithmeScene } from "./algorithme-scene";

export const TechSansJargonAlgorithmeVideo: React.FC = () => {
  return (
    <AbsoluteFill>
      <BrandBackground variant="dark" motif motifOpacity={0.12} bottomScrim />
      <EpisodeRenderer
        episode={algorithmeEpisode}
        captions={{ style: "highlight" }}
        sceneShell={false}
        renderScene={(scene) => <AlgorithmeScene scene={scene} />}
      />
    </AbsoluteFill>
  );
};
