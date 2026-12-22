// Saved answers: shown only when the AI cannot answer (daily quota spent, network error, rate limit).
// Every sentence comes from worker/src/knowledge.js (the facts the AI itself uses). Keep the two in step:
// when a fact changes there, change it here too. No answer may add a skill, number, date or claim.
// Matching is plain keyword scoring on the visitor's question, accents and case ignored; nothing is sent anywhere.
window.SAVED_ANSWERS = [
  {
    id: 'certs',
    kw: ['cka', 'certif', 'ccna', 'aviatrix', 'badge', 'aws academy'],
    q: { fr: 'Quelles certifications a-t-il ?', en: 'Which certifications does he hold?' },
    a: {
      fr: "Il ne détient pas encore la CKA : il la prépare, objectif avril 2027.\n- AWS Academy Graduate, Cloud Operations (octobre 2026) : un badge de formation, pas une certification professionnelle AWS.\n- Multicloud Network Associate, Aviatrix (août 2025, valable jusqu'en 2028).\n- « Switching, Routing and Wireless Essentials » (Cisco Networking Academy, juillet 2025) : un cours du parcours CCNA, pas la certification CCNA.",
      en: "He does not hold the CKA yet: he is preparing it, target April 2027.\n- AWS Academy Graduate, Cloud Operations (October 2026): a training badge, not an AWS professional certification.\n- Multicloud Network Associate, Aviatrix (August 2025, valid until 2028).\n- \"Switching, Routing and Wireless Essentials\" (Cisco Networking Academy, July 2025): one course of the CCNA track, not the CCNA certification.",
    },
  },
  {
    id: 'start',
    kw: ['disponib', 'available', 'availability', 'commencer', 'demarrer', 'start', 'juillet', 'july', 'quand', 'when', 'temps plein', 'full-time', 'full time', 'freelance', 'temps partiel', 'part-time'],
    q: { fr: 'Quand peut-il commencer ?', en: 'When can he start?' },
    a: {
      fr: "À temps plein à partir de juillet 2027, après son projet de fin d'études et son diplôme. Il vise un poste Junior DevSecOps, Cloud ou Platform Engineer. Un démarrage plus tôt, le temps partiel ou le freelance ne figurent pas dans son CV : le plus simple est de lui écrire.",
      en: "Full-time from July 2027, after his final-year project and graduation. He is looking for a Junior DevSecOps, Cloud or Platform Engineer role. An earlier start, part-time work or freelance are not in his CV: the simplest is to email him.",
    },
  },
  {
    id: 'mobility',
    kw: ['france', 'allemagne', 'germany', 'deutschland', 'irlande', 'ireland', 'irland', 'dublin', 'berlin', 'paris', 'relocat', 'demenag', 'mobilit', 'remote', 'distance', 'teletravail', 'hybride', 'hybrid', 'visa', 'permis', 'permit', 'habite', 'live', 'based', 'tunis', 'fuseau', 'time zone', 'timezone'],
    q: { fr: 'Est-il ouvert à un poste en France, en Allemagne ou en Irlande ?', en: 'Is he open to a role in France, Germany or Ireland?' },
    a: {
      fr: "Il est ouvert à une installation en France, en Allemagne ou en Irlande, et au travail sur site, hybride ou à distance. Il est aujourd'hui basé dans la région de Tunis (UTC+1, sans heure d'été). Les questions de visa et de permis de travail ne figurent pas dans son CV : écrivez-lui directement.",
      en: "He is open to relocating to France, Germany or Ireland, and to on-site, hybrid or remote work. He is currently based in the Tunis area (UTC+1, no daylight saving time). Visas and work permits are not in his CV: please email him directly.",
    },
  },
  {
    id: 'level',
    kw: ['junior', 'senior', 'niveau', 'level', 'combien d', 'how many years', 'years of experience', 'annees d', 'seniorit'],
    q: { fr: 'Est-il junior ou expérimenté ?', en: 'Is he junior or experienced?' },
    a: {
      fr: "Junior. Il a fait trois stages (environ 8 mois au total, dont 3 mois comme stagiaire DevSecOps chez Core-Edge) et, avant ses études d'ingénieur, près de 4 ans à temps plein de dépannage technique sur le terrain. Il n'a pas encore occupé de poste cloud ou DevOps à temps plein.",
      en: "Junior. He has done three internships (about 8 months in all, including 3 months as a DevSecOps intern at Core-Edge) and, before his engineering studies, nearly 4 years of full-time technical troubleshooting in the field. He has not held a full-time cloud or DevOps job yet.",
    },
  },
  {
    id: 'energysense',
    kw: ['energysense', 'energy sense'],
    q: { fr: 'Pouvez-vous expliquer son projet EnergySense ?', en: 'Can you explain his EnergySense project?' },
    a: {
      fr: "EnergySense est son projet personnel : la supervision énergétique en temps réel de capteurs IoT de climatisation.\n- Application : Spring Boot (architecture hexagonale, Java 21), PostgreSQL, MQTT, Angular 18.\n- Livraison : Jenkins, Docker Hub, puis ArgoCD vers Kubernetes, sur Minikube (un cluster local, pas en production).\n- Sécurité du pipeline : Gitleaks sur tout l'historique Git, Trivy qui bloque les failles HIGH et CRITICAL corrigeables, Checkov sur Terraform et les manifests Kubernetes.\n- Images publiées signées avec Cosign (sans clé stockée), avec un SBOM signé, et exécutées sans droits root.\n- Supervision : Prometheus, Grafana, Loki.\nCode : github.com/Oussemamsehli/energysense",
      en: "EnergySense is his personal project: real-time energy monitoring of IoT air-conditioning sensors.\n- Application: Spring Boot (hexagonal architecture, Java 21), PostgreSQL, MQTT, Angular 18.\n- Delivery: Jenkins, Docker Hub, then ArgoCD to Kubernetes, on Minikube (a local cluster, not in production).\n- Pipeline security: Gitleaks on the full Git history, Trivy blocking fixable HIGH and CRITICAL vulnerabilities, Checkov on Terraform and the Kubernetes manifests.\n- Published images signed with Cosign (no stored key), with a signed SBOM, and run as a non-root user.\n- Monitoring: Prometheus, Grafana, Loki.\nCode: github.com/Oussemamsehli/energysense",
    },
  },
  {
    id: 'coreedge',
    kw: ['core-edge', 'core edge', 'coreedge', 'ci/cd', 'cicd', 'pipeline', 'devsecops', 'securite', 'security', 'trivy', 'gitleaks', 'zap', 'owasp', 'stage', 'internship', 'experience pro', 'professional experience'],
    q: { fr: "Qu'a-t-il fait chez Core-Edge ?", en: 'What did he do at Core-Edge?' },
    a: {
      fr: "Stage DevSecOps chez Core-Edge (juillet à septembre 2026), sur une plateforme en production sur Kubernetes. Son rôle : la sécurité et la supervision des pipelines CI/CD.\n- Trivy et Gitleaks intégrés à GitLab CI sur 7 dépôts.\n- Scans DAST OWASP ZAP sur 4 services déployés.\n- Audit de l'historique Git d'un dépôt GitOps (plus de 12 000 commits), avec un tri automatisé en Python.\n- Serveur de préproduction durci avec fail2ban, tableau de bord Prometheus et Grafana pour les pipelines.\nIl n'administrait pas lui-même le cluster de production.",
      en: "DevSecOps internship at Core-Edge (July to September 2026), on a platform running in production on Kubernetes. His role: security and monitoring of the CI/CD pipelines.\n- Trivy and Gitleaks integrated into GitLab CI across 7 repositories.\n- OWASP ZAP DAST scans on 4 deployed services.\n- Audit of a GitOps repository's Git history (12,000+ commits), with automated Python triage.\n- Pre-production server hardened with fail2ban, and a Prometheus and Grafana dashboard for the pipelines.\nHe did not administer the production cluster himself.",
    },
  },
  {
    id: 'kubernetes',
    kw: ['kubernetes', 'k8s', 'kubeadm', 'cluster', 'argocd', 'argo', 'gitops', 'kustomize', 'minikube', 'kapsule'],
    q: { fr: "Qu'a-t-il fait avec Kubernetes ?", en: 'What has he done with Kubernetes?' },
    a: {
      fr: "- Chez Core-Edge : travail CI/CD et sécurité sur une plateforme Kubernetes en production (Scaleway Kapsule, ArgoCD, Kustomize), sans administrer le cluster lui-même.\n- TrustedWork (projet d'équipe) : un cluster kubeadm de 3 nœuds réparti entre OpenStack et Microsoft Azure.\n- EnergySense (personnel) : déployé avec ArgoCD sur Minikube, un cluster local, pas en production.\nIl prépare la CKA, objectif avril 2027.",
      en: "- At Core-Edge: CI/CD and security work on a production Kubernetes platform (Scaleway Kapsule, ArgoCD, Kustomize), without administering the cluster itself.\n- TrustedWork (team project): a 3-node kubeadm cluster across OpenStack and Microsoft Azure.\n- EnergySense (personal): deployed with ArgoCD on Minikube, a local cluster, not in production.\nHe is preparing the CKA, target April 2027.",
    },
  },
  {
    id: 'tools',
    kw: ['outil', 'tool', 'cloud', 'devops', 'aws', 'azure', 'openstack', 'scaleway', 'terraform', 'ansible', 'docker', 'jenkins', 'prometheus', 'grafana', 'competence', 'skill', 'stack', 'technolog'],
    q: { fr: 'Quels outils Cloud et DevOps a-t-il utilisés ?', en: 'Which Cloud and DevOps tools has he used?' },
    a: {
      fr: "- Sécurité des pipelines : Trivy, Gitleaks, OWASP ZAP, SonarQube, Checkov, fail2ban.\n- Conteneurs et GitOps : Docker, Kubernetes (kubeadm et managé), ArgoCD, Kustomize.\n- CI/CD : GitLab CI, Jenkins, GitHub Actions.\n- Infrastructure as Code : Terraform, Ansible, OpenStack Heat.\n- Clouds : Scaleway (en production chez Core-Edge), Microsoft Azure et OpenStack (TrustedWork), AWS (badge de formation AWS Academy).\n- Supervision : Prometheus, Grafana, Loki, Zabbix.",
      en: "- Pipeline security: Trivy, Gitleaks, OWASP ZAP, SonarQube, Checkov, fail2ban.\n- Containers and GitOps: Docker, Kubernetes (kubeadm and managed), ArgoCD, Kustomize.\n- CI/CD: GitLab CI, Jenkins, GitHub Actions.\n- Infrastructure as Code: Terraform, Ansible, OpenStack Heat.\n- Clouds: Scaleway (in production at Core-Edge), Microsoft Azure and OpenStack (TrustedWork), AWS (AWS Academy training badge).\n- Monitoring: Prometheus, Grafana, Loki, Zabbix.",
    },
  },
  {
    id: 'projects',
    kw: ['projet', 'project', 'energysense', 'energy', 'trustedwork', 'trusted', 'tier', 'data center', 'datacenter', 'realisation', 'portfolio'],
    q: { fr: 'Quels sont ses principaux projets ?', en: 'What are his main projects?' },
    a: {
      fr: "- EnergySense (personnel) : supervision énergétique IoT en temps réel. Spring Boot, PostgreSQL, MQTT, Angular ; Jenkins, ArgoCD et Minikube (local, pas en production) ; images scannées par Trivy, signées avec Cosign, avec un SBOM signé.\n- TrustedWork Tunisia (projet d'équipe, 2025 à 2026) : 8 microservices Spring Boot sur un cluster Kubernetes hybride OpenStack et Azure.\n- Data center Tier III (2026, chef d'une équipe de 6) : une étude de conception, pas un data center construit.",
      en: "- EnergySense (personal): real-time IoT energy monitoring. Spring Boot, PostgreSQL, MQTT, Angular; Jenkins, ArgoCD and Minikube (local, not in production); images scanned by Trivy, signed with Cosign, with a signed SBOM.\n- TrustedWork Tunisia (team project, 2025 to 2026): 8 Spring Boot microservices on a hybrid OpenStack and Azure Kubernetes cluster.\n- Tier III data center (2026, team lead of 6): a design study, not a built data center.",
    },
  },
  {
    id: 'languages',
    kw: ['langue', 'language', 'anglais', 'english', 'francais', 'french', 'allemand', 'german', 'deutsch', 'sprache', 'arabe', 'arabic'],
    q: { fr: 'Quelles langues parle-t-il ?', en: 'Which languages does he speak?' },
    a: {
      fr: "- Arabe : langue maternelle.\n- Français et anglais : niveau professionnel B2, validé par son école (ESPRIT). Ce sont ses langues de travail. En anglais, il a aussi un certificat B2 d'EF Education First (Manchester, juin 2017).\n- Allemand : A2 ; il ne peut pas encore travailler en allemand.",
      en: "- Arabic: native.\n- French and English: professional, B2, validated by his school (ESPRIT). These are his working languages. In English, he also holds a B2 certificate from EF Education First (Manchester, June 2017).\n- German: elementary, A2; he cannot work in German yet.",
    },
  },
  {
    id: 'education',
    kw: ['esprit', 'diplome', 'degree', 'etude', 'studies', 'study', 'graduat', 'ecole', 'school', 'universit', 'moyenne', 'grade', 'average', 'formation', 'education'],
    q: { fr: 'Quelle est sa formation ?', en: 'What is his education?' },
    a: {
      fr: "Dernière année du cycle ingénieur en Cloud à ESPRIT (Tunis), spécialité Architecture IT & Cloud, de 2022 à 2027 ; il n'est pas encore diplômé, le diplôme est attendu en 2027. 4e année validée avec encouragements (14,10/20) et 15,34/20 au premier semestre de sa dernière année.",
      en: "Final year of the Cloud Engineering degree at ESPRIT (Tunis), specialisation IT & Cloud Architecture, 2022 to 2027; he has not graduated yet, graduation is expected in 2027. 4th year passed with honours (14.10/20) and 15.34/20 in the first semester of his final year.",
    },
  },
  {
    id: 'contact',
    kw: ['contact', 'email', 'e-mail', 'mail', 'joindre', 'reach', 'linkedin', 'github', 'telephone', 'phone', 'appeler', 'call'],
    q: { fr: 'Comment le contacter ?', en: 'How can I contact him?' },
    a: {
      fr: "Par email : oussema.msehli@esprit.tn. Il est aussi sur LinkedIn (linkedin.com/in/oussema-msehli) et GitHub (github.com/Oussemamsehli).",
      en: "By email: oussema.msehli@esprit.tn. He is also on LinkedIn (linkedin.com/in/oussema-msehli) and GitHub (github.com/Oussemamsehli).",
    },
  },
  {
    id: 'salary',
    kw: ['salaire', 'salary', 'remuneration', 'pretention', 'compensation'],
    q: { fr: 'Quelles sont ses prétentions salariales ?', en: 'What salary does he expect?' },
    a: {
      fr: "Il préfère en parler directement : oussema.msehli@esprit.tn.",
      en: "He prefers to discuss this directly: oussema.msehli@esprit.tn.",
    },
  },
];

// "Candidate summary" button: a short profile to forward, written only from the CV facts
// (worker/src/knowledge.js). No AI call; keep it in step with the CV.
window.CANDIDATE_SUMMARY = {
  fr: `**Oussema Msehli**, étudiant ingénieur Cloud en dernière année à l'ESPRIT (Tunis), diplôme attendu en 2027. Il vise un poste de Junior DevSecOps, Cloud ou Platform Engineer en France, en Allemagne ou en Irlande, à temps plein dès juillet 2027.
- **Expérience :** stage DevSecOps de 3 mois chez Core-Edge (2026), sur une plateforme Kubernetes en production qu'il n'administrait pas : Trivy et Gitleaks dans GitLab CI sur 7 dépôts, scans OWASP ZAP sur 4 services, audit de plus de 12 000 commits, tableau de bord Prometheus et Grafana. Deux stages de développement (ASE, easyTEK) et, auparavant, près de 4 ans à temps plein de dépannage technique sur le terrain.
- **Projets :** EnergySense (projet personnel, en local sur Minikube) avec un pipeline sécurisé : Gitleaks, Trivy, Checkov, images signées avec Cosign et SBOM. TrustedWork (projet d'équipe) : cluster Kubernetes kubeadm hybride OpenStack et Azure.
- **Certifications :** CKA en préparation (objectif avril 2027), AWS Academy Cloud Operations (badge de formation), Aviatrix Multicloud Network Associate.
- **Langues :** français et anglais B2, arabe natif, allemand A2.
- **Contact :** oussema.msehli@esprit.tn · oussemamsehli.github.io`,
  en: `**Oussema Msehli**, final-year Cloud Engineering student at ESPRIT (Tunis), graduating in 2027. He is looking for a Junior DevSecOps, Cloud or Platform Engineer role in France, Germany or Ireland, full-time from July 2027.
- **Experience:** 3-month DevSecOps internship at Core-Edge (2026), on a production Kubernetes platform he did not administer: Trivy and Gitleaks in GitLab CI across 7 repositories, OWASP ZAP scans on 4 services, an audit of 12,000+ commits, a Prometheus and Grafana dashboard. Two software development internships (ASE, easyTEK) and, before that, nearly 4 years of full-time technical troubleshooting in the field.
- **Projects:** EnergySense (personal project, running locally on Minikube) with a secured pipeline: Gitleaks, Trivy, Checkov, images signed with Cosign and an SBOM. TrustedWork (team project): a hybrid kubeadm Kubernetes cluster across OpenStack and Azure.
- **Certifications:** CKA in preparation (target April 2027), AWS Academy Cloud Operations (training badge), Aviatrix Multicloud Network Associate.
- **Languages:** French and English B2, native Arabic, German A2.
- **Contact:** oussema.msehli@esprit.tn · oussemamsehli.github.io`,
};
