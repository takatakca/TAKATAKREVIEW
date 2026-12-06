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
