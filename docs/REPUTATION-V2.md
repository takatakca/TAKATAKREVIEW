# TAKATAKREVIEW V2 — 2026-12-06 — Taktak

Base: codex/review-cockpit, six commits devant main. Préserver identité et facturation V1. Références fournies par Matt: reputationdigitale.ca/analyse (analyse gratuite, objectif 30 s, appel 20 min, paiement au retrait), reprenew.com (attorney-led, no removal no fee, radar 50+). Sites non accessibles lors de cette passe. Conserver la référence Yelp existante.

## Contrats

- Places: maximum cinq avis, échantillon explicitement identifié; aucun total négatif ni note corrigée exacte déduits de cet échantillon. GBP autorisé: pagination complète, dédoublonnage, note recalculée à partir des étoiles individuelles.
- Simulation indicative: vues × fraction rebutée × conversion × valeur client; hypothèses éditables, aucune garantie.
- Prospect: consentement, nom, téléphone, courriel, référence analyse, réservation réelle de 20 minutes via calendrier autorisé; aucun envoi externe sans accord.
- Signalement: preuve et règle officielle, validation humaine, brouillon, soumis, décision, retiré/maintenu; pas de signalement fondé seulement sur une note basse. Aucun avocat revendiqué sans partenariat réel.
- Facturation V1 uniquement après retrait confirmé et attribution documentée, idempotence par dossier; aucun paiement automatique dans cette passe.
- Radar: adaptateurs par plateforme, états non connecté/connecté/erreur, couverture réelle affichée; 50+ est une cible, pas une couverture acquise. Respecter les conditions de chaque fournisseur.

## Blocages LIVE

Le cockpit autonome utilise SQLite et Resend; production exige PostgreSQL Coolify et SMTP, identité V1 et accès Google autorisé. Ne pas déployer le stockage autonome tel quel. Aucun achat, secret exposé, changement Stripe ou envoi externe. La branche main ne contient que la documentation historique; branche de travail basée sur le cockpit. La première branche feat/reputation-analysis-v2 créée depuis main est laissée intacte et ne doit pas servir de base.

— Taktak


## Benchmark concurrent public vérifié — Repvive (6 décembre 2026)

Le domaine reprenew.com fourni par Matt n'a pas pu être chargé ni retrouvé dans les résultats publics de cette passe; ne pas attribuer les affirmations sur RepRenew à une autre entreprise. À titre de benchmark direct vérifiable dans la catégorie suppression d'avis, le site officiel Repvive (repvive.co) annonce: audit gratuit, équipe juridique, demandes personnalisées par avis, paiement uniquement si le contenu est retiré, aucun frais si le retrait échoue, et couverture revendiquée de Google, Yelp, Glassdoor et 20+ plateformes. Il indique ne pas demander l'accès au profil Google Business Profile ni aux identifiants Google. Ces éléments sont des déclarations commerciales de l'entreprise, non une validation indépendante de ses performances.

À intégrer dans TAKATAKREVIEW sans surpromesse: (1) fiche d'admissibilité gratuite par avis avec motifs acceptés/refusés et preuves manquantes; (2) dossier horodaté par URL avec texte source, politique exacte, preuves, versions des recours et décision; (3) devis par avis avant toute action payante; (4) facturation uniquement après confirmation vérifiable du retrait, avec clé d'idempotence; (5) surveillance de réapparition et alerte; (6) répertoire d'adaptateurs où seules les plateformes réellement autorisées/connectées sont affichées comme couvertes. La couverture 50+ reste un objectif, jamais une fonction annoncée avant implémentation et accès vérifiés.

Source consultée: https://repvive.co/ — page officielle; https://repvive.co/is-repvive-legit — explication de leur processus. — Taktak
