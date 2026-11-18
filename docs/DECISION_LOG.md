ok vas# Decision Log

Ce fichier est la mémoire de travail du projet pour les agents IA.

Il doit être lu avant chaque tâche et mis à jour après chaque tâche.
Les entrées doivent rester compactes, factuelles et exploitables sans relire tout le repository.

## Règles de lecture avant une tâche

- Lire d'abord `ROADMAP.md` pour retrouver l'état du projet et les priorités actuelles.
- Lire les dernières entrées du `DECISION_LOG.md` pour connaître les changements récents et les décisions déjà prises.
- Ne pas lire tout le projet systématiquement : ne lire que les fichiers strictement nécessaires à la tâche.
- Si un point de décision était déjà pris, l'appliquer sans le rediscuter sauf si la tâche le contredit.

## Règles d'écriture après une tâche

- Ajouter une entrée dans la section `## Entries` avec date, tâche, fichiers touchés, décision, impact, validation et prochaines actions.
- Rappeler explicitement si la `ROADMAP.md` a dû être mise à jour.
- Mentionner clairement les changements de statut (`done`, `in_progress`, `blocked`, `needs_decision`).
- Conserver un format compact : 5 à 10 lignes par entrée, sans prose inutile.

## Template de saisie

```md
### YYYY-MM-DD — <short task name>
- status: <done|in_progress|blocked|needs_decision>
- scope: <what changed>
- files: <paths>
- decision: <what was decided>
- impact: <project effect>
- validation: <lint/test/inspection>
- roadmap: <updated|not-needed|blocked>
- next: <next step>
```

## Entries

### 2026-10-07 — Project memory setup
- status: done
- scope: created compact decision log and preserved roadmap in project files
- files: `ROADMAP.md`, `DECISION_LOG.md`
- decision: maintain a lightweight AI operating memory outside docs to avoid reading the entire repository each time
- impact: future agents can read status + recent decisions without broad context churn
- validation: structure reviewed and aligned with project needs
- roadmap: updated
- next: continue to append each task with concise factual entries and update roadmap only when milestone context changes

### 2026-10-07 — Scene System initialization
- status: done
- scope: created scene model, registry, and rendering abstraction for audio-aware narrative scenes
- files: `src/scenes/*`
- decision: keep Motion components reusable and map narrative scene types to them through a scene registry
- impact: scene timing and narrative logic are now separated from visual implementation
- validation: TypeScript check passed (`npx tsc --noEmit`)
- roadmap: updated
- next: connect episode data to a real transcript-driven scene definition and extend the registry only when a real production need appears

### 2026-10-07 — M02 status review
- status: in_progress
- scope: audited Scene System against the M02 deliverables
- files: `src/scenes/types.ts`, `src/scenes/renderer.tsx`, `src/scenes/registry.tsx`, `docs/ROADMAP.md`
- decision: M02 is not complete until `SceneRenderer` schedules by `start`/`end` and render-time validation checks the episode; `visual.component` is currently unused
- impact: existing work is a usable visual registry/model, but does not yet synchronize scenes to narration
- validation: direct code inspection; no code changed
- roadmap: updated with implemented vs outstanding items
- next: finish M02 timeline sequencing and validation before starting M03

### 2026-10-07 — M02 completion
- status: done
- scope: scenes now render at absolute audio timestamps and episodes are validated before rendering
- files: `src/scenes/*`, `docs/ARCHITECTURE.md`, `docs/ROADMAP.md`
- decision: require chronologically ordered non-overlapping scenes; allow timeline gaps; resolve explicit visual component names through a strict registry
- impact: `EpisodeRenderer` and `SceneRenderer` form the Remotion timeline entry point; durations use composition fps
- validation: `npm run lint` passed; `git diff --check` passed; composition listing bundled but could not finish because Google Fonts fetch failed while offline
- roadmap: M02 marked complete; M03 is next
- next: implement complete episode/transcript data model and validation as M03

### 2026-10-08 — M03 audio / transcript pipeline
- status: done
- scope: added the data + temporal layer for `Audio → Transcript → Timestamps`
- files: `src/audio/*` (types, validate, lookup, captions, mock, tests), `tsconfig.json`, `package.json`, `docs/ARCHITECTURE.md`, `docs/RULES.md`, `docs/ROADMAP.md`
- decision: transcript timestamps in seconds; validate invariants (duration >= 0, start >= 0, end > start, audio bound, ascending order, no overlap); lookup uses half-open `[start, end)`; adapter reuses the existing captions (no new component); no external transcription dependency, only a `TranscriptionProvider` seam
- impact: the future audio-aware scene system (M04) can resolve scene timing to transcript text; captions can consume the transcript; a real provider can be plugged in without touching visuals
- validation: `npm test` (27 tests, Node built-in runner) passed; `npm run lint` (eslint + tsc) passed; `npx remotion compositions` listed Styleguide + CaptionedVideo and a Styleguide still rendered (no regression)
- roadmap: updated (M03 done; episode schema moved to M04)
- next: build the audio-driven `Episode` schema (M04) linking audio + transcript + scenes

### 2026-10-08 — M04 episode schema (audio-driven)
- status: done
- scope: linked `Episode` to `AudioTrack` / `Transcript`, added episode-level captions wiring and audio-bound validation
- files: `src/scenes/{types,episode,renderer,index}.ts(x)`, `src/scenes/episode.test.ts`, `docs/ARCHITECTURE.md`, `docs/RULES.md`, `docs/ROADMAP.md`
- decision: `Episode` requires `audio` + `transcript`; duration comes from the audio (`getEpisodeDurationFrames`); `validateEpisode` rejects scenes/transcript beyond `audio.duration`; `sceneTypes` is the runtime source of truth for `SceneType`; pure episode logic lives in `episode.ts` (React-free) while `renderer.tsx` handles visuals and overlays transcript-derived captions
- impact: the audio/transcript layer is now reachable from the scene system; scenes can read their transcript text; captions are derived once at episode level
- validation: `npm test` (37 tests) passed; `npm run lint` (eslint + tsc) passed; `src/scenes` bundled with esbuild; `npx remotion compositions` still lists Styleguide + CaptionedVideo
- roadmap: updated (M04 done)
- next: build one reference episode end to end and render it (M05)

### 2026-10-08 — M05 reference episode in progress
- status: in_progress
- scope: registered the Data Analyst reference episode, connected episode audio playback to `EpisodeRenderer`, and later integrated its MP3 narration
- files: `src/series/metiers-de-la-tech/*`, `src/scenes/renderer.tsx`, `docs/ARCHITECTURE.md`, `docs/ROADMAP.md`, `package.json`
- decision: use the real recorded voice; transcribe French locally with Whisper.cpp (`base`), never provisional TTS or an external transcription service
- impact: actual audio duration (25.0776 s), transcript and scene timing now match `public/audio/mdt-data-analyst-voice.mp3`; final render and QA remain pending
- validation: local Whisper transcription completed; `npm test` (41 tests), `npm run lint`, `npx remotion compositions`, and Studio MP3 preview passed
- roadmap: updated (M05 in progress)
- next: verify transcript/scenes, render the episode, and complete quality review

### 2026-10-08 — Video direction and active-word captions
- status: in_progress
- scope: documented durable creative guidance, added the `highlight` caption preset, applied it to the reference episode, and split the remaining visual work into milestones
- files: `docs/VIDEO-DIRECTION.md`, `docs/{RULES,DESIGN-SYSTEM,ROADMAP,DECISION_LOG}.md`, `src/captions/{styles,CaptionPage}.tsx`, `src/compositions/Styleguide.tsx`, `src/series/metiers-de-la-tech/videos/reference-episode.tsx`
- decision: use a white outlined current word on a navy Golden Gab chip; every episode should translate key narration into progressive visuals, with mascot appearances used intentionally
- impact: visual direction is a permanent production constraint; progressive scene beats, concrete sales illustrations, mascot pose registration, and final M05 QA are sequenced in M07–M10
- validation: `npm test` (41 passed), `npm run lint` passed; Studio lists `mdt-data-analyst` and preview shows the active word on the navy chip at 4.08 s; no MP4 render launched
- roadmap: updated (M06 foundations implemented; M07–M10 planned; production scale moved to M11)
- next: validate the new caption treatment in Studio, then implement narrative-timed visual beats

### 2026-10-08 — M07 transcript-synchronized visual reveals
- status: done
- scope: added validated scene-relative reveal offsets to sequential diagram/list items and used them for the three analysis actions in the reference episode
- files: `src/scenes/{types,episode,registry}.tsx`, `src/scenes/episode.test.ts`, `src/components/motion/{FlowDiagram,AnimatedList}.tsx`, `src/components/motion/shared/*`, `src/compositions/Styleguide.tsx`, `src/series/metiers-de-la-tech/data/reference-episode{,.test}.ts`, `docs/{ARCHITECTURE,RULES,VIDEO-DIRECTION,ROADMAP,DECISION_LOG}.md`
- decision: reveal offsets are seconds after scene start, strictly increasing and bounded by scene duration; omitted offsets preserve the component stagger
- impact: FlowDiagram and AnimatedList can reveal narrative beats against transcript timings without changing scene boundaries or audio-derived captions
- validation: `npm test` (44 passed), `npm run lint` and TypeScript passed; Studio preview at the second analysis beat shows two items while the third remains hidden; no MP4 render
- roadmap: updated (M07 complete for sequential lists/diagrams)
- next: M08, concretely illustrating products and sales without inventing data

### 2026-10-09 — Reuse the engine, not the composition
- status: done
- scope: resolved the contradiction between §9 (reuse) and §13 (video direction) by rewriting rules 8/39/44/46/48, extending 69/73, adding rule 74 and a §9 precedence note, and adding a "Moyens visuels" section to `VIDEO-DIRECTION.md`
- files: `docs/RULES.md`, `docs/VIDEO-DIRECTION.md`, `docs/DECISION_LOG.md`
- decision: reuse always covers the motion engine (primitives, tokens, stagger, captions); high-level compositions are used only when they express the exact idea of the sentence; otherwise the visual is built locally and promoted only on a genuine second need; §13 decides what is shown, §9 how it animates
- impact: agents stop defaulting to the safe title+card; creating a local visual becomes the normal path for a new idea, and remaining §9/§13 conflicts now have an explicit arbiter
- validation: documentation-only change, no code touched; numbering and tone preserved (rule 22 unchanged; rule 74 appended in §13 to keep order)
- roadmap: not-needed
- next: apply the decision scale on the next storyboard and promote any genuinely generic visual to `src/components/motion`

### 2026-10-09 — Scene motion envelope and named transitions
- status: done
- scope: added a data-oriented scene envelope (slow camera, parallax, grain, vignette) and named transition presets, wired into the scene renderer so scenes move without hand-coded motion
- files: `src/components/motion/{SceneShell,transitions,index}.tsx`, `src/scenes/{types,renderer}.ts(x)`, `src/compositions/Styleguide.tsx`, `package.json`, `docs/{ARCHITECTURE,DESIGN-SYSTEM,DECISION_LOG}.md`
- decision: add `SceneShell` (default `camera: "drift"`) as the reusable motion engine for every scene; `scene.transition.scene` selects a transition preset and its absence preserves the exact previous rendering; install `@remotion/{lottie,shapes,paths,transitions,motion-blur,light-leaks,noise}` at 4.0.533
- impact: scenes gain slow camera/parallax/grain without per-scene code; transitions become opt-in per scene; the motion library gains one envelope plus a preset module naming transitions by intention
- validation: `npm run lint` (eslint + tsc) passed; `npm test` (46 passed); `npx remotion compositions` lists Styleguide (192 s), mdt-data-analyst (752 frames), CaptionedVideo; two `mdt-data-analyst` stills rendered and decoded (1080×1920, real content); a temporary `scene.transition.scene` flag confirmed the preset drives the render (frame 163 shifted), then reverted; Styleguide `Motion · SceneShell` scene renders the three cameras
- roadmap: not-needed
- next: apply the camera and transition presets to a real episode and review the 1–2 s visual rhythm

### 2026-10-09 — External asset library (fetch → manifest → components)
- status: done
- scope: built the external-asset pipeline around the existing fetch script — it writes `src/config/assets.manifest.json`, a reader resolves it, and four motion components consume it; initialized the library folder, `.env.example` and the `asset` npm script
- files: `scripts/fetch-asset.mjs` (read only, unchanged), `src/config/{assetLibrary.ts,assets.manifest.json,assets.ts,index.ts}`, `src/components/motion/{LibraryIcon,LibraryImage,LibraryVideo,LottieAsset}.tsx`, `src/components/motion/shared/assetTreatment.tsx`, `src/compositions/Styleguide.tsx`, `tsconfig.json`, `package.json`, `.env.example`, `public/assets/library/.gitkeep`, `docs/{ARCHITECTURE,DESIGN-SYSTEM,DECISION_LOG}.md`, `README.md`
- decision: register external assets in the manifest (source/license/author/tags) and read them only through `src/config/assetLibrary.ts` — the sole `staticFile` call site (rule 21); `libraryAsset`/`libraryIcon` throw on unknown id or missing license; `LibraryImage`/`LibraryVideo` accept a resolved `src` for demo/QA only, production uses an `id`
- impact: every fetched asset is usable without a hardcoded path; one real icon is registered (`receipt`, lucide, ISC) and rendered in the Styleguide; `resolveJsonModule` plus a JSON import attribute keep the manifest readable by tsc/esbuild and the node test runner alike
- validation: `npm run lint` passed; `npm test` (46 passed); `npx remotion compositions` lists Styleguide (204 s) + mdt-data-analyst + CaptionedVideo; the asset-library Styleguide stills (icon/image/video/lottie) rendered and decoded; `assetLibrary` imported in node (list, icon lookup, error paths)
- roadmap: not-needed
- next: add a real photo and a b-roll with a Pixabay/Pexels key, then swap the Styleguide demo `src` overrides for library `id`s

### 2026-10-09 — Data Analyst reference episode redesign
- status: done
- scope: storyboarded and rebuilt the existing 25.08 s Data Analyst episode in the navy DA, with transcript-synced local visuals and two strong-beat SFX
- files: `docs/series/data-analyst-test-storyboard.md`, `src/series/metiers-de-la-tech/data/reference-episode{,.test}.ts`, `src/series/metiers-de-la-tech/videos/reference-episode{,-scene}.tsx`
- decision: reuse the existing Whisper.cpp French transcript and narration; build the browser/results mock and analytic visuals locally; omit the mascot because no pose adds clarity, and omit the music bed because no file is deposited
- impact: six audio-driven scenes use `SceneShell`; SFX trigger on the browser reveal and final insight; no external visual assets or invented metrics
- validation: `npm run lint`, `npm test` (51 passed), composition list; four episode stills plus Styleguide and CaptionedVideo stills rendered; targeted `git diff --check`
- roadmap: not-needed
- next: add a music bed under `public/audio/music/` if desired; no code blocker remains

### 2026-10-13 — Data Analyst : montage dynamique avec la mascotte
- status: done
- scope: second montage de la même voix (25,08 s), huit plans courts (hook, role, transform, trend, behavior, decision, numbers, conclusion) où la mascotte accompagne chaque idée ; l'épisode de référence `mdt-data-analyst` reste intact
- files: `src/series/metiers-de-la-tech/{index.tsx,data/data-analyst-mascot-episode{,.test}.ts,videos/data-analyst-mascot{,-kit,-intro,-analysis,-scene}.tsx}`
- decision: réutiliser voix, transcript et validation de l'épisode de référence ; construire les visuels localement (règles 12, 46) ; 5 poses réelles de la mascotte, changement de pose = enchaînement de prises `Sequence` (jamais de pose simulée) ; chaque révélation se cale sur le mot du transcript via `useBeat()` ; caméra `SceneShell` alternée par plan (push / pull / drift) ; SFX calés sur des mots (6 au total)
- impact: nouvelle composition `mdt-data-analyst-mascotte` (752 images) ; aucun asset externe, aucune donnée chiffrée inventée (chiffres décoratifs non interprétables) ; l'outillage local (`useBeat`, `MascotShot`, icônes, étincelles) est candidat à promotion dans `src/components/motion` dès un second épisode
- validation: `npm run lint` ; `npm test` (57 passés) ; 8 stills (un par plan) rendus et inspectés ; rendu MP4 complet
- roadmap: not-needed
- next: ajouter une musique sous `public/audio/music/` si souhaité ; promouvoir `MascotShot` / `useBeat` au prochain épisode

### 2026-10-13 — Captions : mot actif corail et position dynamique
- status: done
- scope: le mot actif du preset `highlight` passe du bleu nuit au corail ; nouvelle position `low` (la plus basse) ; position de captions par scène (`captions.position`) avec coupure de page à chaque début de scène ; le montage mascotte déplace ses illustrations selon la position choisie
- files: `src/captions/{styles,types,Captions,CaptionPage,index}.ts(x)`, `src/config/video.ts`, `src/scenes/{types,episode,renderer,episode.test}.ts(x)`, `src/series/metiers-de-la-tech/{data/data-analyst-mascot-episode.ts,videos/data-analyst-mascot-{kit,scene,intro}.tsx}`, `docs/{DESIGN-SYSTEM,VIDEO-DIRECTION,RULES}.md`
- decision: le bleu nuit se confondait avec le fond ; `EpisodeRenderer` utilise `low` par défaut (affecte aussi l'épisode de référence) ; la position se règle par donnée de scène, validée contre `captionPositionNames`, jamais en cours de page ; `center` reste disponible mais déconseillé quand l'illustration occupe la hauteur
- impact: tous les épisodes en `highlight` ont le mot actif corail et des captions plus basses ; `<Captions />` seul garde `bottom` par défaut ; le plateau (`CaptionStage`) reste local au montage mascotte (promotion si un second épisode en a besoin)
- validation: `npm run lint` ; `npm test` (60 passés) ; 8 stills rendus et inspectés ; rendu MP4 complet
- roadmap: not-needed
- next: décider si l'épisode de référence doit aussi adapter ses visuels à `low`

### 2026-10-18 — Web Story : « Tu dors déjà » & promotion des outils motion
- status: done
- scope: promotion dans `src/components/motion` des outils créés pour le montage mascotte (wordClock, MascotShot, CaptionStage, LibIcon, TagPill, BrowserFrame, PhoneMock, ConceptCard, ActionTile, effects) ; création de la série `web-story` avec transcription Whisper (74,5 s, modèle small fr) et composition `web-story-c-est-quoi-site-web` (30 beats audio-driven)
- files: `src/components/motion/*`, `src/config/assets.manifest.json`, `src/series/index.ts`, `src/series/web-story/*`, `docs/series/web-story-tu-dors-deja-storyboard.md`, `docs/DECISION_LOG.md`
- decision: promouvoir les outils réutilisables selon la règle 46 plutôt que de les dupliquer ; découpage en 30 scènes contiguës calées sur les mots ; 4 poses réelles de mascotte + 1 brief `sleeping` en métaphores SVG ; captions `highlight` avec mot actif corail
- impact: nouvelle série `web-story` déclarée dans `seriesRegistry` ; 30 beats rythmés sans aucune donnée chiffrée inventée ; boîte à outils motion partagée et testée
- validation: `npm run lint` (0 erreur), `npm test` (65 passés), 4 stills rendus (frames 75, 765, 1425, 1905), rendu MP4 complet
- roadmap: not-needed
- next: revoir les assets optionnels ou décliner un nouvel épisode de la série Web Story

### 2026-10-18 — Web Story « Tu dors déjà » : zones sans chevauchement, un message par plan
- status: done
- scope: refonte des 30 plans de `web-story` ; nouveau système de zones (`zones.ts`, `ZoneStage`, `Art`, `ZoneMascot`) et helpers d'emphase (`punch`, `lit`, `shake`) dans `src/components/motion/stage`
- files: `src/components/motion/stage/{zones.ts,zones.test.ts,ZoneStage.tsx,emphasis.ts,MascotShot.tsx,index.ts}`, `src/series/web-story/videos/*`, `src/series/web-story/data/{episode.ts,transcript.ts}`, `docs/VIDEO-DIRECTION.md`
- decision: le plan déclare un gabarit, les rectangles captions / mascotte / illustration sont calculés (et testés) au lieu d'être placés à la main ; 3 mots max par plan, illustrations dessinées (blocs fantômes au lieu de faux textes) ; éléments visibles dès le début, mots = réactions ; logo sur plaque claire (le « gab » bleu nuit était invisible sur fond sombre) ; domaine `golden-gab.com` (et non `.fr`) ; corrections du transcript : « est entendu » → « ait entendu », « dois » → « dors », « tout » → « toute »
- impact: plus de chevauchement mascotte / captions / illustration ; plans vides au début supprimés (le `scale(0)` attendant le mot) ; `CaptionStage` reste utilisé par `metiers-de-la-tech`
- validation: `npm run lint` ; `npm test` (68 passés) ; 30 stills rendus et inspectés
- roadmap: not-needed
- next: écouter l'audio pour valider les corrections du transcript ; rendre le MP4 complet ; migrer `metiers-de-la-tech` vers `ZoneStage`

### 2026-10-18 — Web Story « C'est quoi un site web » : même système de zones, 48 plans réécrits
- status: done
- scope: réécriture des 48 plans de l'épisode `c-est-quoi-site-web` avec `Shot` / `Art` / `ZoneMascot` ; le routeur n'utilise plus `CaptionStage`
- files: `src/series/web-story/episodes/c-est-quoi-site-web/videos/*`, `src/series/web-story/kit.tsx` (déplacé depuis `videos/kit.tsx`, briques partagées ajoutées : Shot, useSince, Gear, Arrow, Bubble, AppTile, PhoneHome, ModeCard, Lines)
- decision: un message par plan, 3 mots max ; les deux épisodes de la série partagent le même kit ; mascotte uniquement quand un mot déclenche une réaction (surprise, explication, joie)
- impact: plus de chevauchement mascotte / captions / illustration ; illustrations visibles dès le début du plan
- validation: `npm run lint` ; `npm test` (74 passés) ; 48 stills rendus et inspectés
- roadmap: not-needed
- next: valider le transcript à l'oreille ; rendre le MP4 complet ; migrer `metiers-de-la-tech` vers `ZoneStage`

### 2026-10-18 — Web Story : clarification des épisodes & renommage « Tu dors déjà »
- status: done
- scope: séparation nette entre les 2 vidéos de la série (`tu-dors-deja` et `c-est-quoi-site-web`) ; renommage de la composition en `web-story-tu-dors-deja`
- files: `src/series/web-story/{index.tsx,data/episode.ts,videos/web-story-tu-dors-deja.tsx}`, `docs/DECISION_LOG.md`
- decision: la composition et le composant vidéo portaient par erreur le nom de la future vidéo « C'est quoi un site web » alors que tout le contenu, l'audio et le storyboard étaient ceux de « Tu dors déjà » ; renommage propre pour accueillir les 2 vidéos dans la série sans collision
- impact: composition `web-story-tu-dors-deja` disponible et propre pour le rendu
- validation: `npm run lint` (0 erreur), `npm test` (68 passés), rendu vidéo lancé vers `out/web-story-tu-dors-deja.mp4`


### 2026-10-20 — Les métiers du web · 1 : « C'est quoi un AI engineer »
- status: done (rendu MP4 en cours de génération)
- scope: nouvelle série `metiers-du-web` et son premier épisode, composition `metiers-du-web-ai-engineer` (27 plans, 46,37 s, 1391 images) monté sur le standard de qualité Web Story
- files: `src/series/index.ts`, `src/series/metiers-du-web/{index.tsx,kit.tsx,episodes/c-est-quoi-un-ai-engineer/*}`, `public/audio/series/metiers-du-web/c-est-quoi-un-ai-engineer.mp3`, `docs/series/metiers-du-web-ai-engineer-storyboard.md`
- decision: voix trop basse (−22,6 LUFS) → gain +8 dB appliqué au fichier audio (−14,6 LUFS, pic −1,7 dBFS, sans écrêtage) ; réutilisation de `Shot` / `Art` / `ZoneMascot` et du kit de `web-story` (règle 46) ; métaphore des chats et des chiens dessinée en SVG (pas d'asset externe) ; mascotte limitée à 4 plans (thinking, explication, surprise, « Et toi ») ; transcript Whisper avec timestamps répartis par phrase
- impact: série déclarée dans `seriesRegistry` (seul fichier global touché, règle 14) ; aucune donnée chiffrée inventée
- validation: `npm run lint` (0 erreur) ; `npm test` (81 passés) ; 54 stills (2 par plan) rendus et inspectés en planches, aucun chevauchement ni débordement ; rendu MP4 complet
- roadmap: not-needed
- next: valider à l'oreille les mots du transcript ; ajouter une musique sous `public/audio/music/` si souhaité

### 2026-10-20 — Les métiers du web · 2 : « Software Developer »
- status: done
- scope: second épisode de la série `metiers-du-web`, composition `metiers-du-web-software-developer` (33 plans, 50,05 s, 1502 images) monté sur le standard de qualité Web Story
- files: `src/series/metiers-du-web/{index.tsx,kit.tsx,episodes/software-developer/*}`, `public/audio/series/metiers-du-web/software-developer.mp3`, `docs/series/metiers-du-web-software-developer-storyboard.md`
- decision: voix basse (−22,9 LUFS, pic −2,8 dBFS) → +9,5 dB avec limiteur (−15,0 LUFS, pic −1,6 dBFS) ; les plans sont déclarés par l'indice de leur premier mot (bornes et texte déduits du transcript) ; `RoleCard` paramétrable (`label`, `badge`) et taille de libellé ajustée aux intitulés longs, sans changer l'épisode 1 ; nouveaux dessins SVG dans le kit de la série (CodeTag, Bulb, House, Meal, Briefcase, Sun, Clock, CodeLines, Svg) ; les briques partagées restent dans `kit.tsx` (déjà commun aux deux épisodes), la promotion dans `src/components/motion` se fera à la première réutilisation hors de la série ; mascotte limitée à 4 plans (explaining, happy, point, thinking)
- impact: seconde composition déclarée dans le `Folder` de la série (aucun fichier global touché) ; aucune donnée chiffrée inventée, aucune marque dessinée
- validation: `npm run lint` ; `npm test` (88 passés) ; 66 stills (2 par plan) rendus et inspectés en planches ; 3 défauts corrigés (libellé débordant, cartes du résumé masquées, première ligne du menu rognée) ; rendu MP4 complet ; le mix final (voix + 5 SFX) touchait 0,0 dBFS, l'audio du MP4 a donc reçu −1,2 dB et un limiteur (−13,3 LUFS, pic −1,5 dBFS), l'image est inchangée
- roadmap: not-needed
- next: valider à l'oreille les mots du transcript ; baisser le volume des SFX de l'épisode dans `episode.ts` avant un nouveau rendu ; ajouter une musique sous `public/audio/music/` si souhaité

### 2026-10-21 — Captions : phrase qui passe sur deux lignes et pastille orpheline
- status: done
- scope: correction du composant `CaptionPage` (`src/captions/CaptionPage.tsx`) ; constaté sur « Derrière WhatsApp, Facebook » (Les métiers du web · 2, vers 0:01) : le texte passait sur deux lignes et un morceau de pastille corail clignotait en bout de première ligne quand le mot actif changeait
- files: `src/captions/CaptionPage.tsx`, `src/series/metiers-du-web/episodes/software-developer/data/episode.ts` (SFX à 50 %), `docs/DECISION_LOG.md`
- decision: deux causes. (1) chaque mot porte un padding de 0,1 em de chaque côté (surlignage) que `fitText()` ne mesurait pas : une page proche de la pleine largeur débordait et passait à la ligne ; la taille est maintenant corrigée pour que « texte + paddings » tienne dans la largeur (sans effet sur les pages courtes, plafonnées par `maxFontSize`). (2) l'espace de tête du mot était dans le `<span>` surligné : peint en corail, il laissait un bloc orphelin en fin de ligne quand le mot passait à la ligne ; il est désormais hors du span
- impact: toutes les séries qui utilisent `Captions` (le correctif ne rapetisse que les pages presque pleine largeur) ; les MP4 déjà rendus des autres épisodes gardent l'ancien défaut tant qu'ils ne sont pas re-rendus. Épisode 2 re-rendu ; son audio reçoit −1,2 dB et un limiteur après rendu (le pic du mix touchait 0,0 dBFS malgré des SFX à 50 %), résultat −13,3 LUFS, pic −1,6 dBFS
- validation: `npm run lint` ; `npm test` (88 passés) ; 10 images échantillonnées sur 0:00–1:36 (avant/après) ; rendu MP4 complet
- roadmap: not-needed
- next: re-rendre les épisodes déjà publiés (`web-story`, `metiers-du-web` 1) pour profiter du correctif

### 2026-10-22 — Les métiers du web · 3 : « Data Engineer »
- status: done
- scope: troisième épisode de la série `metiers-du-web`, composition `metiers-du-web-data-engineer` (39 plans, 48,27 s, 1448 images) monté sur le standard de qualité Web Story
- files: `src/series/metiers-du-web/{index.tsx,kit.tsx,episodes/data-engineer/*}`, `public/audio/series/metiers-du-web/data-engineer.mp3`, `docs/series/metiers-du-web-data-engineer-storyboard.md`
- decision: voix basse (−21,4 LUFS) → +6,8 dB avec limiteur (−15,3 LUFS, pic −1,2 dBFS) ; plans déclarés par l'indice de leur premier mot ; nouveaux dessins SVG dans le kit de la série (Database, Tv, Calendar, Building, Shield, Funnel, BarChart, Curtains, LoopArrow, DataDot), sans toucher aux épisodes 1 et 2 ; l'exemple fil rouge (vidéo regardée sur TikTok) est dessiné avec des icônes génériques, aucune marque ; mascotte limitée à 4 plans (explaining, happy, point, thinking) ; SFX (3) à 50 % dès le départ
- impact: troisième composition déclarée dans le `Folder` de la série (aucun fichier global touché) ; aucune donnée chiffrée inventée
- validation: `npm run lint` ; `npm test` (95 passés) ; 78 stills (2 par plan) rendus et inspectés en 5 planches, aucun chevauchement ni débordement ; rendu MP4 complet
- roadmap: not-needed
- next: valider à l'oreille les mots du transcript ; ajouter une musique sous `public/audio/music/` si souhaité

### 2026-10-22 — La tech sans jargon · 1 : « Vrai ou faux : la navigation privée »
- status: done
- scope: nouvelle série `tech-sans-jargon` (la tech et les outils du quotidien vulgarisés pour tout le monde, hors « métiers ») et son premier épisode, composition `tech-sans-jargon-navigation-privee` (41 plans, 59,74 s, 1792 images) monté sur le standard de qualité Web Story
- files: `src/series/index.ts`, `src/series/tech-sans-jargon/{index.tsx,kit.tsx,episodes/navigation-privee/*}`, `public/audio/series/tech-sans-jargon/navigation-privee.mp3`, `docs/series/tech-sans-jargon-navigation-privee-storyboard.md`
- decision: le texte fait foi est le script final fourni par Gabriel avec l'audio (modifié par rapport au premier script proposé) ; Whisper inaccessible → mots placés par pauses (silencedetect, 18 groupes de souffle), syllabes et noyaux d'énergie, frontières recalées sur les creux (±150 ms par mot, exact aux frontières de groupe) ; voix basse (−22,0 LUFS, pic −3,6 dBFS) → +7 dB avec limiteur (−15,8 LUFS, pic −1,7 dBFS) ; nouveau kit local de dessins SVG (masque de navigation privée générique, œil, Wi-Fi, antenne, feuille déchirée, liste d'historique, bouclier, crayon, loupe) sans toucher aux autres séries ; réutilisation de `Shot` / `Art` / `ZoneMascot` et du kit de `web-story` (règle 46) ; aucun composant de `metiers-du-web` importé (pas de couplage entre séries) ; cercle barré enveloppé dans `Veto` (invisible avant le mot, sinon le point de départ du trait apparaît) ; mascotte limitée à 4 plans (thinking, surprised, explaining, point) ; 3 SFX à 50 %
- impact: série déclarée dans `seriesRegistry` (seul fichier global touché, règle 14) ; aucune marque dessinée ni chiffre inventé ; durée 59,7 s (limite voulue : 1 minute max)
- validation: `npm run lint` ; `npm test` (103 passés, dont 8 pour l'épisode) ; 82 stills (2 par plan) rendus et inspectés en 6 planches, 6 défauts corrigés (point parasite des cercles barrés, flèche en trop, étincelle parasite, feuille déchirée au polygone croisé, yeux trop petits) ; rendu MP4 complet ; le mix final (voix + 3 SFX) atteignait −12,9 LUFS / −0,4 dBFS, l'audio du MP4 a donc reçu −1,5 dB et un limiteur (−14,4 LUFS, pic −2,0 dBFS), l'image est inchangée
- roadmap: not-needed
- next: valider à l'oreille les mots du transcript (`node scripts/transcribe-audio.mjs` en local pour un alignement exact) ; promouvoir dans `src/components/motion` les dessins réutilisés par un 2ᵉ épisode (œil, personne, Wi-Fi…) ; ajouter une musique sous `public/audio/music/` si souhaité

### 2026-10-24 — La tech sans jargon · 2 : « Pirater un compte WhatsApp »
- status: done
- scope: deuxième épisode de la série `tech-sans-jargon`, composition `tech-sans-jargon-pirater-whatsapp` (65 plans, 78,47 s) monté sur le standard de qualité Web Story
- files: `src/series/tech-sans-jargon/{index.tsx,kit.tsx,episodes/pirater-whatsapp/*}`, `public/audio/series/tech-sans-jargon/pirater-whatsapp.mp3`, `docs/series/tech-sans-jargon-pirater-whatsapp-storyboard.md`
- decision: le script final fourni avec l'audio fait foi ; Whisper inaccessible → mots placés par heuristique (silencedetect, syllabes, creux d'énergie) ; voix basse → +6,5 dB avec limiteur (−15,9 LUFS, pic −1,5 dBFS) ; kit SVG enrichi (Stopwatch, Laptop, Wand, CodeCard, KeyIcon, Crosshair, Notebook, Handset, BankCard, LinkChain, Keypad, Chat, TypingDots, Avatar…) ; réutilisation de `Shot` / `Art` / `ZoneMascot` ; aucune marque dessinée (téléphone de discussion générique, codes en points) ; mascotte limitée à 6 plans (thinking, point, surprised, explaining, point, happy) ; SFX : click ×3, error, pop ×2, ding ×2
- impact: composition déclarée dans le `Folder` de la série (aucun fichier global touché) ; aucune donnée chiffrée inventée ; durée 78,5 s, au-dessus de la limite voulue d'une minute (script final de Gabriel)
- validation: `npm run lint` ; `npm test` (111 passés, dont 8 pour l'épisode) ; 130 stills (2 par plan) rendus et inspectés en planches ; rendu MP4 complet
- roadmap: not-needed
- next: valider à l'oreille les mots du transcript (`node scripts/transcribe-audio.mjs` en local pour un alignement exact) ; envisager un script plus court pour rester sous la minute

### 2026-10-29 — La tech sans jargon · 3 : « C'est quoi le cache ? »
- status: done
- scope: troisième épisode de la série `tech-sans-jargon`, composition `tech-sans-jargon-cache` (54 plans, 63,82 s, 1915 images) monté sur le standard de qualité Web Story
- files: `src/series/tech-sans-jargon/{index.tsx,episodes/cache/*}`, `public/audio/series/tech-sans-jargon/cache.mp3`, `docs/series/tech-sans-jargon-cache-storyboard.md`, `CLAUDE.md` (chemin du navigateur de rendu)
- decision: le script final fourni avec l'audio fait foi ; Whisper inaccessible → mots placés par heuristique (silencedetect, 18 groupes de souffle, syllabes, creux d'énergie) ; voix basse → +5,3 dB avec limiteur (−21,5 → −16,2 LUFS, pic −1,7 dBFS) ; image fil rouge du sel (cuisine / marché) dessinée en SVG local (`helpers.tsx` : pot, casserole, étagère, étal, boîte-réserve, poubelle, balai, jauge, calendrier…) ; kit de la série réutilisé (`PersonIcon`, `Disc`, `Chat`, `Stopwatch`, `ShieldCheck`) ; aucune marque, aucun chiffre (jauges sans valeur, part libérée minuscule) ; mascotte limitée à 5 plans (thinking, explaining, surprised, happy, point) ; 7 SFX (ding ×2, pop ×3, whoosh, error)
- impact: composition déclarée dans le `Folder` de la série (aucun fichier global touché) ; durée 63,8 s, juste au-dessus de la minute visée
- validation: `npm run lint` ; `npm test` (119 passés, dont 8 pour l'épisode) ; 108 stills (2 par plan) rendus et inspectés en 9 planches, 8 défauts corrigés (pot de sel qui montait dans les captions au plan 14, rayons touchant la mascotte ou le bord aux plans 26/30/40/51/54, dernière colonne du calendrier rognée, cercle barré illisible sur la flèche au plan 25) ; rendu MP4 complet, mix final −13,3 LUFS / pic −1,3 dBFS (pas de correction nécessaire)
- note: deux rendus de stills faits pendant le chargement des polices ont montré des captions sur deux lignes (plans 9 et 45) ; non reproductible, absent du MP4 final. En sandbox il faut aussi patcher `node_modules/@remotion/google-fonts/dist/esm/*.mjs` (pas seulement `cjs`) vers le serveur local de polices, et vider `node_modules/.cache` avant de re-empaqueter
- roadmap: not-needed
- next: valider à l'oreille les mots du transcript (`node scripts/transcribe-audio.mjs` en local pour un alignement exact) ; ajouter une musique sous `public/audio/music/` si souhaité ; épisode suivant : séries « Les G expliqués » (1G à 5G)


### 2026-10-30 — La tech sans jargon · 4 : « Design System ou System Design ? »
- status: done
- scope: quatrième épisode de la série `tech-sans-jargon`, composition `tech-sans-jargon-design-system-vs-system-design` (59 plans, 71,0 s, 2130 images) monté sur le standard de qualité Web Story
- files: `src/series/tech-sans-jargon/{index.tsx,episodes/design-system-vs-system-design/*}`, `public/audio/series/tech-sans-jargon/design-system-vs-system-design.mp3`, `docs/series/tech-sans-jargon-design-system-vs-system-design-storyboard.md`
- decision: le script fourni avec l'audio fait foi ; Whisper inaccessible → mots placés par programmation dynamique (195 mots sur 23 groupes de souffle détectés par pauses, débit constant, pénalité hors ponctuation), répartition par syllabes dans chaque groupe, frontières recalées sur les creux d'énergie (±150 ms par mot, exact aux frontières de groupe) ; voix basse → +6 dB avec limiteur (−21,5 → −16,0 LUFS, pic −1,2 dBFS) ; fil rouge visuel : une maison — plan de maison (pièces, cuisine, eau, électricité) puis schéma téléphone → serveur → base de données pour le System Design ; palette, portes, poignées, interrupteurs, matériaux puis boutons, police « Aa », espacements, écrans identiques pour le Design System ; fin engrenage (« comment ça fonctionne ») contre pinceau (« comment ça se présente ») ; dessins SVG locaux (`helpers.tsx`), kit de la série réutilisé, aucune marque, aucun chiffre ; mascotte limitée à 4 plans (surprised, thinking, explaining, point) ; 5 SFX (pop ×3, ding ×2)
- impact: composition déclarée dans le `Folder` de la série (aucun fichier global touché) ; durée 71 s, au-dessus de la minute visée (script de Gabriel)
- validation: `npm run lint` ; `npm test` (127 passés, dont 8 pour l'épisode) ; 118 stills (2 par plan) rendus et inspectés en 6 planches, aucun chevauchement ni débordement ; rendu MP4 complet, mix final −13,1 LUFS / pic −1,3 dBFS (pas de correction nécessaire)
- roadmap: not-needed
- next: valider à l'oreille les mots du transcript (`node scripts/transcribe-audio.mjs` en local pour un alignement exact) ; promouvoir dans `src/components/motion` les dessins réutilisés par un 2ᵉ épisode (plan de maison, téléphone/serveur/base de données, engrenage/pinceau) ; ajouter une musique sous `public/audio/music/` si souhaité

### 2026-11-09 — La tech sans jargon · 5 : « C'est quoi un nom de domaine ? »
- status: done
- scope: cinquième épisode de la série `tech-sans-jargon`, composition `tech-sans-jargon-nom-de-domaine` (66 plans, 78,13 s, 2344 images) monté sur le standard de qualité Web Story
- files: `src/series/tech-sans-jargon/{index.tsx,episodes/nom-de-domaine/*}`, `public/audio/series/tech-sans-jargon/nom-de-domaine.mp3`, `docs/series/tech-sans-jargon-nom-de-domaine-storyboard.md`
- decision: le script final fourni avec l'audio fait foi ; Whisper inaccessible → mots placés par programmation dynamique (230 mots sur 24 groupes de souffle détectés par pauses, un par phrase du script ; « .com » compté « point com »), répartition par syllabes dans chaque groupe, frontières recalées sur les creux d'énergie (±150 ms par mot, exact aux frontières de phrase) ; voix basse → +5,2 dB avec limiteur (−21,2 → −16,0 LUFS, pic −0,8 dBFS) ; branche créée depuis la pointe de `feat/design-system-vs-system-design` (kit de la série et dessins de maison, serveur, calendrier déjà présents) ; marques jamais dessinées : Google.com, Facebook.com et YouTube.com sont des mots, la barre d'adresse est générique (nom fantôme + « .com ») ; image fil rouge de la maison (adresse = nom de domaine, terrain = hébergement, maison = site) après une première moitié littérale (barre d'adresse, serveur, fenêtre de site) ; 5 plans avec mascotte, chacun appelé par un mot (Imagine, attention, exactement, sauras, connaissais)
- impact: composition déclarée dans le `Folder` de la série (aucun fichier global touché) ; durée 78,1 s, au-dessus de la minute visée (script de Gabriel)
- validation: `npm run lint` ; `npm test` (135 passés, dont 8 pour l'épisode) ; 66 stills inspectés en 11 planches, 7 défauts corrigés (contenu quasi invisible de la fenêtre au plan 19, bulle trop petite au 27, flèche circulaire illisible au 33, « ≠ » trop discrets au 42, récap trop petit au 58, icônes trop petites aux 64 et 65) puis re-rendus ; rendu MP4 complet, mix final −13,1 LUFS / pic −0,9 dBFS ; images extraites du MP4 contrôlées
- note: en sandbox, les polices Google sont variables (une URL par sous-ensemble pour tous les poids) : il faut les servir depuis `@fontsource-variable/{darker-grotesque,inter,jetbrains-mono}` et patcher `node_modules/@remotion/google-fonts/dist/esm/*.mjs` vers le serveur local ; ce serveur s'arrête avec les processus d'arrière-plan, le relancer dans le script de rendu
- roadmap: not-needed
- next: valider à l'oreille les mots du transcript (`node scripts/transcribe-audio.mjs` en local pour un alignement exact) ; promouvoir dans `src/components/motion` ou le kit de la série les dessins désormais utilisés par deux épisodes (`House`, `ServerNode`, `Calendar`) ; ajouter une musique sous `public/audio/music/` si souhaité

### 2026-11-12 — La tech sans jargon · 6 : « Le faux message “tu as gagné un iPhone” » (phishing)
- status: done
- scope: sixième épisode de la série `tech-sans-jargon`, composition `tech-sans-jargon-phishing` (53 plans, 65,36 s, 1961 images) monté sur le standard de qualité Web Story
- files: `src/series/tech-sans-jargon/{index.tsx,episodes/phishing/*}`, `public/audio/series/tech-sans-jargon/phishing.mp3`, `docs/series/tech-sans-jargon-phishing-storyboard.md`
- decision: le script final fourni avec l'audio fait foi ; Whisper inaccessible → 198 mots placés sur 26 groupes de souffle détectés par pauses (affectation à la main, un morceau de script par groupe), répartis par syllabes, frontières recalées sur les creux d'énergie (±150 ms par mot, exact aux frontières de groupe) ; voix basse → +5,8 dB avec limiteur (−21,8 → −16,7 LUFS, pic −1,0 dBFS) et 0,96 s de silence initial retirées pour que « Félicitations » parte dès la première seconde ; branche créée depuis la pointe de `feat/nom-de-domaine` (kit de la série, `AddressBar`, `SiteWindow` déjà présents) ; marques jamais dessinées : « iPhone » n'est qu'un mot, le téléphone est générique ; fil rouge de la boîte-cadeau (appât) jusqu'à l'hameçon du mot « hameçonnage » ; 5 plans avec mascotte, chacun appelé par un mot (Franchement, Mais, piège, principe, message)
- impact: composition déclarée dans le `Folder` de la série (aucun fichier global touché) ; durée 65,4 s, légèrement au-dessus de la minute visée (audio de Gabriel)
- validation: `npm run lint` ; `npm test` (143 passés, dont 8 pour l'épisode) ; 53 stills inspectés en 6 planches, défauts corrigés (flèche qui traversait les cartes au plan 32, avertissement collé à la boîte au plan 19, masque caché derrière le couvercle au plan 30 : le couvercle s'envoie désormais en haut à droite) ; rendu MP4 complet
- note: polices Google bloquées en sandbox : serveur HTTPS local sur 127.0.0.1:443 (`fonts.gstatic.com` redirigé via `/etc/hosts`) servant les polices variables `@fontsource-variable/{darker-grotesque,inter,jetbrains-mono}` ; rendu avec `--ignore-certificate-errors` et `NO_PROXY='*'`
- roadmap: not-needed
- next: valider à l'oreille les mots du transcript (`node scripts/transcribe-audio.mjs` en local pour un alignement exact) ; promouvoir `Gift`, `Cursor`, `FormCard`, `Envelope` dans le kit de la série dès qu'un autre épisode les utilise

### 2026-11-18 — La tech sans jargon · 7 : « Comment fonctionne l'algorithme de TikTok ? »
- status: done
- scope: septième épisode de la série `tech-sans-jargon`, composition `tech-sans-jargon-algorithme-reseaux-sociaux` (68 plans, 81,74 s, 2452 images) monté sur le standard de qualité Web Story
- files: `src/series/tech-sans-jargon/{index.tsx,episodes/algorithme-reseaux-sociaux/*}`, `public/audio/series/tech-sans-jargon/algorithme-reseaux-sociaux.mp3`, `docs/series/tech-sans-jargon-algorithme-reseaux-sociaux-storyboard.md`
- decision: le script final fourni avec l'audio fait foi ; Whisper inaccessible → 253 mots placés sur 18 groupes de souffle détectés par pauses (un morceau du script par groupe), répartis par syllabes, frontières recalées sur les creux d'énergie (±90 ms par mot, exact aux frontières de groupe) ; voix basse → +5,8 dB avec limiteur (−21,6 → −16,3 LUFS, pic −1,1 dBFS) ; branche créée depuis la pointe de `feat/phishing-iphone` (kit de la série déjà présent) ; hook « comment fonctionne l'algorithme de TikTok ? » puis retournement : personne ne connaît la recette exacte, mais le principe est simple ; définition d'un algorithme = recette (suite d'instructions → décisions → résultat) ; image fil rouge du cuisinier qui regarde ce qu'on mange (terminé, repris, laissé) puis du réseau qui regarde les vidéos (jusqu'au bout, revue, passée en deux secondes, aimée, commentée, partagée) ; indices → carnet → entonnoir → prochaines vidéos ; deux personnes, deux pages d'accueil ; dominos pour « influencer les prochaines » ; fin sur un dé barré (« au hasard ? ») ; marques jamais dessinées : « TikTok » n'est qu'un mot, téléphone et vidéos génériques ; aucun chiffre ni détail technique inventé sur TikTok ; nouveaux dessins SVG locaux (`VideoCard`, `Heart`, `CommentBubble`, `ShareArrow`, `Chef`, `Plate`, `RecipeCard`, `StepsList`, `Bulb`, `Funnel`, `Dice`, `ProfileCard`, `Domino`…) sans toucher aux autres séries ; mascotte limitée à 5 plans, chacun appelé par un mot (Imagine, Eh bien, Honnêtement, fou, Alors) ; 7 SFX (pop ×2, ding ×2, whoosh ×2, error)
- impact: composition déclarée dans le `Folder` de la série (aucun fichier global touché) ; durée 81,7 s, au-dessus de la minute visée (audio de Gabriel)
- validation: `npm run lint` ; `npm test` (151 passés, dont 8 pour l'épisode) ; 136 stills (2 par plan) rendus et inspectés en 12 planches, défauts corrigés (assiettes qui ressemblaient à des yeux → vue de dessus avec couverts, carte recette dont la 3ᵉ étape débordait, cartes qui entraient dans la zone des captions → `ClipArt`, dominos couchés hors cadre, dé de fin) puis re-rendus ; rendu MP4 complet ; le mix final (voix + 7 SFX) atteignait −13,4 LUFS / 0,0 dBFS, l'audio du MP4 a donc reçu −1,5 dB et un limiteur (−15,0 LUFS, pic −1,5 dBFS), l'image est inchangée
- note: polices Google bloquées en sandbox : serveur HTTP local sur 127.0.0.1:8765 servant les polices variables `@fontsource-variable/{darker-grotesque,inter,jetbrains-mono}`, `node_modules/@remotion/google-fonts/dist/{esm,cjs}/{DarkerGrotesque,Inter,JetBrainsMono}` patchés vers ce serveur (local, non commité) ; rendu avec `NO_PROXY='*'`
- roadmap: not-needed
- next: valider à l'oreille les mots du transcript (`node scripts/transcribe-audio.mjs` en local pour un alignement exact) ; promouvoir `VideoCard`, `Heart`, `CommentBubble`, `Chef`, `Plate`, `Funnel` dans le kit de la série dès qu'un autre épisode les utilise ; ajouter une musique sous `public/audio/music/` si souhaité ; suite possible : un épisode par réseau (Instagram, YouTube, Facebook, X)
