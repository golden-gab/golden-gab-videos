/**
 * Série `tech-sans-jargon` — « La tech sans jargon ».
 *
 * Déclare les compositions Remotion de la série : la tech et les outils du
 * quotidien vulgarisés pour tout le monde (vrai ou faux, arnaques, mots
 * expliqués avec une image). Ajoutée uniquement dans `src/series/index.ts`
 * (règle 14).
 */

import React from "react";
import { Composition, Folder } from "remotion";

import { videoFormat } from "../../config/video";
import { getEpisodeDurationFrames } from "../../scenes";
import type { SeriesDefinition } from "../types";
import { algorithmeEpisode } from "./episodes/algorithme-reseaux-sociaux/data/episode";
import { TechSansJargonAlgorithmeVideo } from "./episodes/algorithme-reseaux-sociaux/videos/tech-sans-jargon-algorithme-reseaux-sociaux";
import { cacheEpisode } from "./episodes/cache/data/episode";
import { designSystemEpisode } from "./episodes/design-system-vs-system-design/data/episode";
import { TechSansJargonDesignSystemVideo } from "./episodes/design-system-vs-system-design/videos/tech-sans-jargon-design-system-vs-system-design";
import { TechSansJargonCacheVideo } from "./episodes/cache/videos/tech-sans-jargon-cache";
import { nomDeDomaineEpisode } from "./episodes/nom-de-domaine/data/episode";
import { TechSansJargonNomDeDomaineVideo } from "./episodes/nom-de-domaine/videos/tech-sans-jargon-nom-de-domaine";
import { phishingEpisode } from "./episodes/phishing/data/episode";
import { TechSansJargonPhishingVideo } from "./episodes/phishing/videos/tech-sans-jargon-phishing";
import { navigationPriveeEpisode } from "./episodes/navigation-privee/data/episode";
import { TechSansJargonNavigationPriveeVideo } from "./episodes/navigation-privee/videos/tech-sans-jargon-navigation-privee";
import { piraterWhatsappEpisode } from "./episodes/pirater-whatsapp/data/episode";
import { TechSansJargonPiraterWhatsappVideo } from "./episodes/pirater-whatsapp/videos/tech-sans-jargon-pirater-whatsapp";

export const TECH_SANS_JARGON_ID = "tech-sans-jargon";

const navigationPriveeDurationInFrames = getEpisodeDurationFrames(
  navigationPriveeEpisode,
  videoFormat.fps,
);

const piraterWhatsappDurationInFrames = getEpisodeDurationFrames(
  piraterWhatsappEpisode,
  videoFormat.fps,
);

const cacheDurationInFrames = getEpisodeDurationFrames(cacheEpisode, videoFormat.fps);

const designSystemDurationInFrames = getEpisodeDurationFrames(designSystemEpisode, videoFormat.fps);

const nomDeDomaineDurationInFrames = getEpisodeDurationFrames(nomDeDomaineEpisode, videoFormat.fps);

const phishingDurationInFrames = getEpisodeDurationFrames(phishingEpisode, videoFormat.fps);

const algorithmeDurationInFrames = getEpisodeDurationFrames(algorithmeEpisode, videoFormat.fps);

const TechSansJargonFolder: React.FC = () => {
  return (
    <Folder name={TECH_SANS_JARGON_ID}>
      <Composition
        id="tech-sans-jargon-navigation-privee"
        component={TechSansJargonNavigationPriveeVideo}
        durationInFrames={navigationPriveeDurationInFrames}
        fps={videoFormat.fps}
        width={videoFormat.width}
        height={videoFormat.height}
      />
      <Composition
        id="tech-sans-jargon-pirater-whatsapp"
        component={TechSansJargonPiraterWhatsappVideo}
        durationInFrames={piraterWhatsappDurationInFrames}
        fps={videoFormat.fps}
        width={videoFormat.width}
        height={videoFormat.height}
      />
      <Composition
        id="tech-sans-jargon-cache"
        component={TechSansJargonCacheVideo}
        durationInFrames={cacheDurationInFrames}
        fps={videoFormat.fps}
        width={videoFormat.width}
        height={videoFormat.height}
      />
      <Composition
        id="tech-sans-jargon-design-system-vs-system-design"
        component={TechSansJargonDesignSystemVideo}
        durationInFrames={designSystemDurationInFrames}
        fps={videoFormat.fps}
        width={videoFormat.width}
        height={videoFormat.height}
      />
      <Composition
        id="tech-sans-jargon-nom-de-domaine"
        component={TechSansJargonNomDeDomaineVideo}
        durationInFrames={nomDeDomaineDurationInFrames}
        fps={videoFormat.fps}
        width={videoFormat.width}
        height={videoFormat.height}
      />
      <Composition
        id="tech-sans-jargon-phishing"
        component={TechSansJargonPhishingVideo}
        durationInFrames={phishingDurationInFrames}
        fps={videoFormat.fps}
        width={videoFormat.width}
        height={videoFormat.height}
      />
      <Composition
        id="tech-sans-jargon-algorithme-reseaux-sociaux"
        component={TechSansJargonAlgorithmeVideo}
        durationInFrames={algorithmeDurationInFrames}
        fps={videoFormat.fps}
        width={videoFormat.width}
        height={videoFormat.height}
      />
    </Folder>
  );
};

export const techSansJargonSeries: SeriesDefinition = {
  id: TECH_SANS_JARGON_ID,
  title: "La tech sans jargon",
  description: "La tech et les outils du quotidien expliqués simplement, sans jargon, pour tout le monde.",
  Folder: TechSansJargonFolder,
};
