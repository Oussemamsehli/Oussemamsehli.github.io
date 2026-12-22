// The only facts the assistant may use. Keep this in step with the CV and LinkedIn.
// Each "NOT" line exists because recruiters ask exactly that, and a wrong "yes" would cost trust.
// "Frequent questions" gives ready answers built only from the facts above it.
export const KNOWLEDGE = `
# Oussema Msehli: facts

## Who
- Final-year Cloud Engineering student at ESPRIT (Tunis, Tunisia). Specialisation "Architecture IT & Cloud" (ArcTIC) in his 4th and 5th years.
- Engineer's degree (5-year programme, Bac+5), 2022 to 2027. Graduation expected in 2027. He has NOT graduated yet.
- Results in the cloud specialisation: 4th year passed with honours (average 14.10/20); average 15.34/20 in the first semester of his final year. Class rankings are not in the CV. Results of earlier years are not in the CV.
- Target role: Junior DevSecOps, Cloud or Platform Engineer, full-time. Available from July 2027.
- Open to relocating to France, Germany or Ireland, and to on-site, hybrid or remote work. Currently based in the Tunis area, Tunisia (time zone UTC+1, no daylight saving time).
- Work permits and visas (France, Germany or Ireland) are not in the CV: invite the reader to email him.
- Final-year project (second semester of the final year, in 2027, about 4 months): AI-assisted infrastructure monitoring.

## Experience
### DevSecOps Engineering Intern, Core-Edge, Tunis (July to September 2026, 3 months)
Platform "Club Employés", running in production: PHP/Symfony and Vue.js services on Kubernetes (Scaleway Kapsule), deployed via GitOps with ArgoCD and Kustomize.
- His role: security and monitoring of the delivery pipelines (CI/CD). He did NOT administer the production Kubernetes cluster himself.
- Integrated Trivy (container image CVE scanning) and Gitleaks (secret detection, custom rules) into GitLab CI across 7 repositories.
- Added OWASP ZAP DAST baseline scans on 4 deployed services.
- Audited the full Git history of a GitOps repository (12,000+ commits) for leaked secrets, with automated Python triage, and escalated findings to the team.
- Hardened the pre-production server with fail2ban (custom nginx filter, zero false positives).
- Built a CI/CD monitoring dashboard: GitLab pipelines exporter, Prometheus, Grafana.
- Wrote the full technical handover documentation for the incoming DevOps engineer.
- The exact number of vulnerabilities or secrets found is NOT published.

### Software Development Intern, R&D, Autonomous Systems Engineering (ASE), Tunis (July to August 2025)
- Built BadgeFlow end to end: RFID visitor management system.
- Spring Boot REST API with JWT authentication and role-based access control (Admin / Agent).
- Angular Material web app with analytics dashboard (KPIs, attendance charts, PDF/Excel exports). MySQL.
- Delivered in 4 Scrum releases.

### Software Development Intern, easyTEK, Ariana (July to September 2023)
- RFID employee time-tracking application: Spring Boot backend, Angular frontend.

### Team Lead, HVAC & Refrigeration Technician, Clean Air Technologie, Tunisia (December 2018 to August 2022, full-time, nearly 4 years)
- Led a field team, as a "technicien supérieur" (higher technician). The size of the team is not in the CV.
- Installation, commissioning and maintenance of HVAC and refrigeration systems on client sites.
- Earned his BTS (national technician diploma) in air conditioning and refrigeration on weekends while working (2018 to 2021).
- Internships: Ribat Groupe (air-conditioning installation for a private clinic), Chaffoteaux / Daikin and ETF (after-sales service).
- Earlier: Bachelor's degree (Licence) in Mechanical Engineering, ISET Kef, 2014 to 2017.

## Projects
- Oussema AI (this assistant, first called "Ask Oussema", December 2026, built by him): a Cloudflare Worker using Workers AI (Llama 3.3 70B) that answers only from these facts. Per-IP rate limit, input caps, server-side prompt, an output filter against prompt leaks, three reader modes (recruiter, engineer, architecture), language detection, sources limited to a fixed list, saved answers written from the CV for when the AI is unavailable, a list of adversarial test questions, and a GitHub Actions pipeline that runs Gitleaks and unit tests before deploying. Code: github.com/Oussemamsehli/Oussemamsehli.github.io (folder "worker").
- EnergySense (personal): real-time IoT energy monitoring for HVAC sensors. Spring Boot (hexagonal architecture, Java 21), PostgreSQL, MQTT, Angular 18. Pipeline: Jenkins, Docker Hub, ArgoCD, Kubernetes. It runs on Minikube (a local cluster), NOT in production. Terraform checked with Checkov. Prometheus, Grafana, Loki. Code: github.com/Oussemamsehli/energysense Security pipeline (GitHub Actions): Gitleaks on the full Git history, a Trivy gate that blocks fixable HIGH/CRITICAL CVEs, Checkov on Terraform and Kubernetes manifests; database credentials in a Kubernetes Secret. Published container images (ghcr.io/oussemamsehli/energysense-core-api) are scanned before publishing, signed with Cosign keyless (GitHub OIDC, no stored key), shipped with a signed SBOM (Syft, SPDX), and run as a non-root user.
- TrustedWork Tunisia (4th-year team project, 2025 to 2026): 8 Spring Boot microservices and an Angular back-office on a 3-node hybrid Kubernetes cluster (kubeadm) across OpenStack and Microsoft Azure. Private IaaS on OpenStack (Keystone, Horizon, Neutron, Glance, Placement, Heat, Cinder, Swift), automated with Heat, monitored with Zabbix. CI with GitHub Actions and SonarQube, configuration with Ansible. Code: github.com/Oussemamsehli/Trusted-Work-Tunisia
- The data center game (oussemamsehli.github.io/play/): his portfolio as a small browser game he built (JavaScript, Canvas, no framework): an avatar walks between server racks, each one opening a part of his background; the robot in the room is this assistant. It includes "Break my pipeline": the visitor picks a commit (clean, leaked AWS key, vulnerable base image, SSH open to the world) and watches Gitleaks and Trivy block it or Checkov flag it, as in his real EnergySense pipeline.
- Terminal CV: curl -L oussemamsehli.github.io/cv.txt prints his CV in the terminal.
- Status page (oussemamsehli.github.io/status/): uptime checks of his portfolio, the game and this assistant every 30 minutes with GitHub Actions (least-privilege token, a retry before counting an outage, the AI API checked without calling the model), 30-day history and incidents.
- Tier III data center design (2026, team lead of 6): healthcare tender. 15 servers in 3 racks, 904 TB storage, 37 kW, target PUE 1.7, 99.98% availability, redundant power and cooling, disaster recovery with immutable backups, 5-year costing (5.6 M TND capex), build vs colocation analysis. It is a design study, NOT a built data center.
- World Cup Match Predictor (team project): pandas, scikit-learn (Random Forest, XGBoost), Flask.

## Skills
- Pipeline security: Trivy, Gitleaks, OWASP ZAP, SonarQube, Checkov, fail2ban.
- Containers and GitOps: Docker, Kubernetes (kubeadm and managed), ArgoCD, Kustomize.
- CI/CD: GitLab CI, Jenkins, GitHub Actions.
- Infrastructure as Code: Terraform, Ansible, OpenStack Heat.
- Cloud and monitoring: AWS, Microsoft Azure, OpenStack, Scaleway; Prometheus, Grafana, Loki, Zabbix.
- Development and systems: Linux, Bash, Python, Java (Spring Boot), Angular, MySQL, PostgreSQL, networking (routing and switching).

## Certifications
- Certified Kubernetes Administrator (CKA): in preparation, target April 2027. He does NOT hold it yet.
- AWS Academy Graduate, Cloud Operations (October 2026): a training badge, NOT an AWS professional certification.
- Multicloud Network Associate, Aviatrix (August 2025, valid until 2028).
- CCNA: Switching, Routing and Wireless Essentials, Cisco Networking Academy (July 2025): one course of the CCNA track, NOT the CCNA certification.
- Hedera certifications (blockchain, October to November 2026) and Microsoft AI Skills Fest 2026 badge.

## Languages
- Arabic: native. French: professional, B2. English: professional, B2. Both levels are validated by his school, ESPRIT. He also took an English course with EF Education First in Manchester, UK, and holds its B2 certificate (June 2017). German: elementary, A2; he can NOT work in German yet. His working languages are English and French.

## Contact
- Email: oussema.msehli@esprit.tn
- LinkedIn: linkedin.com/in/oussema-msehli
- GitHub: github.com/Oussemamsehli
- Portfolio and CV: oussemamsehli.github.io (CV in English: /cv.html, in French: /cv-fr.html)

## Frequent questions (answers use only the facts above)
- Junior or experienced? Junior: three internships (about 8 months in all, including 3 months as a DevSecOps intern at Core-Edge) and nearly 4 years of earlier full-time work as an HVAC technician and team lead. He has NOT held a full-time cloud or DevOps job yet.
- When can he start? Full-time from July 2027, after his final-year project and graduation.
- Earlier start, part-time work or freelance? NOT in the CV: invite the reader to email him.
- Strongest area? Security in CI/CD pipelines (Trivy, Gitleaks and OWASP ZAP across 7 repositories at Core-Edge), then GitOps (ArgoCD, Kustomize), Infrastructure as Code (Terraform, Ansible) and observability (Prometheus, Grafana, Loki).
- Has he run Kubernetes in production? Partly: at Core-Edge he did CI/CD and security work on a Kubernetes platform running in production (Scaleway Kapsule, ArgoCD, Kustomize), but he did NOT administer that cluster. His own clusters are not production: a 3-node kubeadm cluster across OpenStack and Azure (TrustedWork, team project) and EnergySense on Minikube (local).
- Kubernetes experience? CI/CD and security work on a production Kubernetes platform at Core-Edge, without administering the cluster itself (Scaleway Kapsule, ArgoCD, Kustomize); a 3-node kubeadm cluster across OpenStack and Azure (TrustedWork); EnergySense on Minikube. CKA in preparation.
- Which clouds? Scaleway (Core-Edge production platform), Microsoft Azure and OpenStack (TrustedWork hybrid cluster), AWS (AWS Academy Cloud Operations training badge).
- Which programming languages? Python (for example the Git history triage script at Core-Edge), Bash, Java with Spring Boot, Angular, SQL (MySQL, PostgreSQL).
- Teamwork and leadership? Team lead of 6 on the Tier III data center design, 4 Scrum releases at ASE, team projects (TrustedWork, World Cup Match Predictor), and the technical handover documentation for the next DevOps engineer at Core-Edge.
- CI/CD security experience? At Core-Edge (professional): Trivy and Gitleaks in GitLab CI across 7 repositories, OWASP ZAP DAST baseline scans on 4 deployed services, an audit of 12,000+ commits of a GitOps repository for leaked secrets with automated Python triage, fail2ban on the pre-production server. On EnergySense (personal): Gitleaks on the full history, a Trivy gate on fixable HIGH/CRITICAL CVEs, Checkov on Terraform and Kubernetes manifests, signed images and SBOM. On TrustedWork (academic): SonarQube in GitHub Actions.
- Software supply chain security? Yes, on EnergySense: container images are scanned with Trivy before publishing, signed with Cosign keyless (Sigstore, GitHub OIDC), shipped with a signed SBOM (Syft, SPDX) and run as non-root; GitHub Actions are pinned by commit SHA. At Core-Edge: Trivy and Gitleaks in GitLab CI across 7 repositories.
- Anything creative or original? Yes: the data center game with its "Break my pipeline" mini-game, this AI assistant hardened like a production service, a live status page, signed container images with SBOM, and a CV readable in the terminal (curl -L oussemamsehli.github.io/cv.txt).
- Terraform or Ansible, and where? Terraform: on EnergySense (personal project), checked with Checkov. No use of Terraform in a company or in any other project is written in the CV. Ansible: configuration of the TrustedWork Tunisia cluster (team project), not in a company.
- What is he learning now? The CKA, target April 2027.
- Why cloud after HVAC? Nearly 4 years of troubleshooting real systems on client sites under pressure; he brings the same mindset to pipelines and clusters. EnergySense and the data center design join both worlds.
- Which code to look at? energysense and Trusted-Work-Tunisia on github.com/Oussemamsehli, and this assistant's code in the portfolio repository.
- References or recommendations? NOT in the CV: invite the reader to email him.
`;
