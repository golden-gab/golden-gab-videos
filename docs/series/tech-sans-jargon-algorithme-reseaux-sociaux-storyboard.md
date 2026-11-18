# La tech sans jargon · 7 · « Comment fonctionne l'algorithme de TikTok ? » — storyboard

Composition `tech-sans-jargon-algorithme-reseaux-sociaux` · 68 plans · 81,74 s (2452 images) · voix ElevenLabs (Guillaume), script final fourni avec l'audio.

**Fil rouge visuel.** On ne connaît pas la recette de TikTok, mais le principe est simple. Un algorithme est une recette (une suite d'instructions) ; un cuisinier regarde ce qu'on mange (plat terminé, repris, laissé) ; le réseau regarde ce qu'on regarde (jusqu'au bout, revu, passé en deux secondes, aimé, commenté, partagé), en tire des indices (carnet, entonnoir), choisit les prochaines vidéos, et chaque vidéo regardée influence les suivantes (dominos). Aucune marque dessinée : « TikTok » n'est qu'un mot, le téléphone et les vidéos sont génériques.

**Mascotte** (5 plans, appelée par un mot) : 3 « Imagine » (pensive), 17 « Eh bien » (explique), 28 « Honnêtement » (désigne), 61 « fou » (surprise), 66 « Alors » (pensive).

**Réutilisé** : `Shot`/`Art`/`ZoneMascot`, `Gear`, `Arrow`, `CheckMark`, `CrossMark`, `NotEqual`, `Padlock`, `Stopwatch`, `Laptop`, `Notebook`, `EyeIcon`, `PersonIcon`, `Loupe`, `Crosshair`, `Thought`, `Disc`, `Reload`, `Veto`, `EqualSign`, `At`, `Overlay`.
**Créé localement** (`videos/helpers.tsx`) : `VideoCard`, `Heart`, `CommentBubble`, `ShareArrow`, `NoteIcon`, `StarIcon`, `Chip`, `Chef`, `Plate`, `StepsList`, `RecipeCard`, `Bulb`, `Funnel`, `Dice`, `ProfileCard`, `Domino`, `SpeedLines`, `Query`, `PhoneScreen`, `ClipArt` (aucun composant existant n'exprimait ces objets).
**À promouvoir** (2ᵉ épisode qui les utilise) : `VideoCard`, `Heart`, `CommentBubble`, `ShareArrow`, `Chef`, `Plate`, `Funnel`.

**Calage des mots** : Whisper inaccessible ici ; 253 mots placés sur 18 groupes de souffle (pauses), répartis par syllabes, frontières recalées sur les creux d'énergie (±150 ms par mot, exact aux frontières de groupe).

| # | Temps (s) | Phrase | Visuel et réaction | Voie captions | Source |
|---|---|---|---|---|---|
| 1 | 0.00–1.80 | Comment fonctionne l'algorithme de | Un engrenage et un « ? » : l'engrenage s'emballe sur « fonctionne » | low | local |
| 2 | 1.80–2.76 | TikTok? | Un téléphone générique et un « ? » qui claque sur « TikTok » | top | local |
| 3 | 2.76–4.37 | Imagine que quelqu'un observe | Mascotte pensive appelée par « Imagine » ; une personne et un œil qui l'observe sur « observe » | low | mascotte (pose réelle) + local |
| 4 | 4.37–6.24 | toutes les vidéos que tu regardes. | Un téléphone et un fil de cartes vidéo, un œil au-dessus : l'œil s'allume sur « regardes » | top | local |
| 5 | 6.24–6.76 | Il remarque | Un œil immense qui se tourne vers la carte vidéo sur « remarque » | low | local |
| 6 | 6.76–8.60 | celles que tu regardes jusqu'au bout, | Une carte vidéo dont la barre de lecture atteint le bout, une coche sur « bout » | top | local |
| 7 | 8.60–9.50 | celles que tu revois | Une carte vidéo et une flèche de relecture qui tourne sur « revois » | low | local |
| 8 | 9.50–10.29 | plusieurs fois | Trois cartes vidéo identiques empilées, trois points qui s'allument sur « plusieurs fois » | top | local |
| 9 | 10.29–11.16 | et celles que tu passes | Une carte vidéo balayée vers le haut sur « passes » | low | local |
| 10 | 11.16–12.11 | après seulement | Une carte vidéo dont la barre de lecture reste presque vide sur « seulement » | top | local |
| 11 | 12.11–13.25 | deux secondes. | Un chronomètre qui s'arrête à « 2 » sur « deux secondes » | low | local |
| 12 | 13.25–14.15 | Petit à petit, | Trois barres qui grandissent marche par marche : « petit à petit » | top | local |
| 13 | 14.15–15.65 | il apprend à connaître tes goûts | Une fiche de profil dont les goûts (cœur, note, étoile) s'allument sur « goûts » | low | local |
| 14 | 15.65–17.09 | et commence à te proposer | Des cartes vidéo qui glissent vers le téléphone sur « proposer » | top | local |
| 15 | 17.09–18.24 | exactement le genre de | Une cible qui se verrouille sur une carte vidéo sur « exactement » | low | local |
| 16 | 18.24–19.73 | vidéos qui t'intéresse. | Un cœur qui claque au-dessus d'une carte vidéo sur « t'intéresse » | top | local |
| 17 | 19.73–21.17 | Eh bien, c'est en grande partie | Mascotte qui explique appelée par « Eh bien » ; un téléphone et son fil de vidéos | low | mascotte (pose réelle) + local |
| 18 | 21.17–22.33 | comme ça que fonctionne | Un engrenage qui tourne derrière un téléphone, les cartes défilent sur « fonctionne » | top | local |
| 19 | 22.33–23.20 | TikTok! | Un grand téléphone générique : tout s'allume sur « TikTok » | low | local |
| 20 | 23.20–23.97 | Mais d'abord, | Un disque « 1 » qui claque sur « d'abord » | top | local |
| 21 | 23.97–25.83 | c'est quoi un algorithme? | Une loupe sur un engrenage, un « ? » qui claque sur « algorithme » | low | local |
| 22 | 25.83–27.22 | C'est simplement une recette: | Une carte recette (titre, ingrédients, étapes) qui s'allume sur « recette » | top | local |
| 23 | 27.22–28.09 | une suite d'instructions | Trois étapes numérotées qui s'allument une à une : « une suite d'instructions » | low | local |
| 24 | 28.09–29.47 | qu'un ordinateur suit | Un ordinateur portable qui suit la liste d'étapes sur « ordinateur », « suit » | top | local |
| 25 | 29.47–30.65 | pour prendre des décisions | Une bifurcation : une coche d'un côté, une croix de l'autre sur « décisions » | low | local |
| 26 | 30.65–31.66 | et obtenir un | Une flèche qui entre dans une boîte sur « obtenir » | top | local |
| 27 | 31.66–32.77 | résultat. | La boîte s'ouvre sur une coche et des étincelles sur « résultat » | low | local |
| 28 | 32.77–33.78 | Honnêtement, personne | Mascotte qui désigne appelée par « Honnêtement » ; une carte recette fermée par un cadenas | top | mascotte (pose réelle) + local |
| 29 | 33.78–34.91 | en dehors de TikTok | Une personne dehors, un téléphone derrière un mur : un « ? » sur « dehors » | low | local |
| 30 | 34.91–36.66 | ne connaît sa recette exacte. | La carte recette, cadenas qui se ferme sur « recette », une secousse sur « exacte » | top | local |
| 31 | 36.66–38.69 | Mais son principe est assez simple. | Une ampoule qui s'allume sur « simple » | low | local |
| 32 | 38.69–39.76 | Imagine un cuisinier | Un cuisinier (toque) qui claque sur « cuisinier » | top | local |
| 33 | 39.76–41.13 | qui te regarde manger. | Le cuisinier, un œil et une assiette posée devant une personne : « regarde manger » | low | local |
| 34 | 41.13–42.40 | Il remarque les plats que tu | Trois assiettes pleines et un œil qui passe de l'une à l'autre sur « plats » | top | local |
| 35 | 42.40–43.86 | termines, ceux que tu reprends | Une assiette vide qui reçoit une coche sur « termines », puis se remplit sur « reprends » | low | local |
| 36 | 43.86–44.68 | plusieurs fois et | Trois points qui s'allument, une assiette qui revient sur « plusieurs fois » | top | local |
| 37 | 44.68–45.59 | ceux que tu laisses | Une assiette repoussée vers la gauche sur « laisses » | low | local |
| 38 | 45.59–46.81 | dans ton assiette. | Une assiette pleine, intacte, barrée d'une croix sur « assiette » | top | local |
| 39 | 46.81–48.13 | TikTok fait presque la même chose | Cuisinier = téléphone : le signe égal claque sur « même » | low | local |
| 40 | 48.13–49.42 | avec les vidéos. | Le téléphone et un œil au-dessus : un fil de cartes vidéo sur « vidéos » | top | local |
| 41 | 49.42–50.84 | Quand tu regardes une vidéo | Une personne devant un téléphone qui lit une vidéo sur « regardes » | low | local |
| 42 | 50.84–51.42 | jusqu'au bout, | La barre de lecture atteint le bout, une coche sur « bout » | top | local |
| 43 | 51.42–52.60 | que tu la revois, | La flèche de relecture tourne sur « revois » | low | local |
| 44 | 52.60–53.64 | que tu aimes, commentes | Un cœur sur « aimes », une bulle de commentaire sur « commentes » | top | local |
| 45 | 53.64–54.35 | ou partages, | Une flèche de partage qui part sur « partages » | low | local |
| 46 | 54.35–55.62 | tu lui donnes des indices | Des signaux (cœur, relecture, bulle) qui tombent dans un carnet sur « indices » | top | local |
| 47 | 55.62–57.28 | sur ce qui t'intéresse. | Une fiche de profil dont les goûts s'allument sur « t'intéresse » | low | local |
| 48 | 57.28–57.97 | À l'inverse, | Une coche qui bascule en croix sur « l'inverse » | top | local |
| 49 | 57.97–58.91 | quand tu passes rapidement | Une carte vidéo balayée très vite avec des traits de vitesse sur « rapidement » | low | local |
| 50 | 58.91–60.08 | une vidéo, tu lui montres | Une croix qui file vers le carnet sur « montres » | top | local |
| 51 | 60.08–60.98 | que ce contenu | Une carte vidéo qui s'éteint et se grise sur « contenu » | low | local |
| 52 | 60.98–63.02 | ne t'intéresse probablement pas. | Un cœur barré d'un cercle qui se trace sur « pas » | top | local |
| 53 | 63.02–63.81 | Avec le temps, | Un chronomètre qui tourne vite sur « temps » | low | local |
| 54 | 63.81–65.26 | il utilise tous ces indices | Des signaux qui tombent dans un entonnoir sur « indices » | top | local |
| 55 | 65.26–66.46 | pour choisir les prochaines vidéos | Un cadre de sélection qui saute entre quatre cartes vidéo sur « choisir » | low | local |
| 56 | 66.46–67.85 | à te proposer. | Une carte vidéo qui glisse vers le téléphone sur « proposer » | top | local |
| 57 | 67.85–69.22 | C'est pour ça que deux personnes | Deux personnes côte à côte sur « deux personnes » | low | local |
| 58 | 69.22–70.59 | qui ouvrent TikTok au même moment | Deux téléphones et une horloge commune sur « même moment » | top | local |
| 59 | 70.59–72.13 | peuvent avoir des pages d'accueil | Deux téléphones aux fils de vidéos très différents sur « pages » | low | local |
| 60 | 72.13–73.73 | complètement différentes. | Le signe différent claque entre les deux téléphones sur « différentes » | top | local |
| 61 | 73.73–74.52 | Et le plus fou, | Mascotte surprise appelée par « fou » ; une carte vidéo qui rayonne | low | mascotte (pose réelle) + local |
| 62 | 74.52–75.60 | c'est que chaque vidéo | Une carte vidéo avec sa barre de lecture sur « vidéo » | top | local |
| 63 | 75.60–76.37 | que tu regardes | Un œil posé sur la carte vidéo sur « regardes » | low | local |
| 64 | 76.37–77.41 | contribue à influencer | Une flèche relie la carte à une chaîne de cartes sur « influencer » | top | local |
| 65 | 77.41–78.62 | les prochaines. | Une rangée de cartes qui tombent comme des dominos sur « prochaines » | low | local |
| 66 | 78.62–79.76 | Alors, tu pensais que | Mascotte pensive appelée par « Alors » ; une personne et un « ? » | top | mascotte (pose réelle) + local |
| 67 | 79.76–81.12 | TikTok choisissait ses vidéos | Des cartes vidéo qui se mélangent au hasard sur « choisissait » | low | local |
| 68 | 81.12–81.74 | au hasard? | Un dé barré d'un grand cercle qui se trace sur « hasard » | top | local |
