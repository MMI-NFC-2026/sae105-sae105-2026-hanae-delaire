# Bilan de portfolio — Développer pour le web et les médias numériques

## Analyse de mon projet

Mon projet est un site statique pour l’AMAP fictive « Les Pieds dans la Terre ». Il contient sept pages principales — l’accueil, la liste des producteurs, deux fiches de ferme, la présentation de l’AMAP, le contact et les mentions légales — ainsi qu’une page d’erreur 404.

Les pages sont écrites en HTML, la présentation est définie dans `css/styles.css`, et les interactions sont réalisées en JavaScript dans `script.js` et dans `producteurs.html`. Les ressources comprennent des images au format WebP, des icônes SVG, des polices locales et une vidéo MP4. Le dépôt ne contient pas de dépendances, de système de compilation ni de tests automatisés.

J’ai réalisé un filtre de producteurs, un carrousel sur la page d’accueil et une visionneuse de photos sur les fiches des deux fermes. J’ai également ajouté une vidéo et un tableau des prix des contrats. Le site a été publié sur Netlify : [stalwart-queijadas-ca4c5b.netlify.app](https://stalwart-queijadas-ca4c5b.netlify.app/).

## Mes apprentissages critiques

| Apprentissage critique | Mon niveau | Ma preuve |
|---|---|---|
| **AC14.01 — Exploiter de manière autonome un environnement de développement efficace et productif** | **Fait seul** | J’utilise VS Code et Git et je réalise seule les opérations courantes. Je demande de l’aide si je suis bloquée. L’historique Git montre les étapes de mon travail, par exemple le commit de [construction des pages HTML](https://github.com/MMI-NFC-2026/sae105-sae105-2026-hanae-delaire/commit/1618d36) et celui de [mise en place du CSS](https://github.com/MMI-NFC-2026/sae105-sae105-2026-hanae-delaire/commit/23229ed). |
| **AC14.02 — Produire des pages Web statiques et fluides utilisant un balisage sémantique efficace** | **Je sais l’expliquer** | J’ai réalisé les pages avec l’aide de l’IA et du cours, et je sais expliquer les balises principales. On peut voir la structure HTML dans [index.html](./index.html) et [l-amap.html](./l-amap.html). Le CSS adapte notamment la mise en page aux écrans mobiles dans [styles.css](./css/styles.css), avec des règles à 760 px et 520 px. |
| **AC14.03 — Générer des pages Web ou vues à partir de données structurées incluant des interactions simples** | **Je sais l’expliquer** | Les fiches de producteurs ont des attributs `data-product` et `data-label` dans [producteurs.html](./producteurs.html). Le filtre s’en sert pour afficher les fiches correspondantes et mettre à jour le compteur. Le carrousel et la visionneuse photo sont d’autres interactions que je peux expliquer, dans [script.js](./script.js). La génération de pages à partir d’un fichier de données externe, par exemple JSON, n’est pas présente : les fiches sont écrites directement dans le HTML. |
| **AC14.04 — Mettre en ligne une application Web en utilisant une solution d’hébergement standard** | **Fait seul** | J’ai publié le site seule avec Netlify. Le site et sa page de contact sont accessibles à l’adresse [stalwart-queijadas-ca4c5b.netlify.app](https://stalwart-queijadas-ca4c5b.netlify.app/). |

## Ce que j’ai appris

J’ai appris à construire un site de plusieurs pages qui garde une identité graphique cohérente, à organiser le contenu avec des balises HTML adaptées et à ajuster la mise en page pour les écrans mobiles. J’ai également découvert comment ajouter des interactions simples en JavaScript et comment publier un site avec Netlify.

J’ai utilisé l’IA pour m’aider à avancer, notamment sur des questions techniques. J’ai compris qu’il est important de vérifier ses propositions et de ne pas les appliquer sans les comprendre. J’ai aussi appris que des demandes précises donnent de meilleurs résultats. J’ai noté ces réflexions dans [NOTES.md](./NOTES.md).

