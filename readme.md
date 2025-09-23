# Robo-Detective

Robo-Detective is an educational web app that empowers children and parents to navigate the digital world safely.
Children learn to identify AI-generated text through interactive lessons, quizzes, and challenges, while parents gain insights into kids’ digital habits, online behaviours, and risks via national datasets.

---

## Dev Environment Set Up
1. install docker engine
2. ensure docker engine process is running
3. create .env file in main directory with
   - POSTGRES_USER=<yourUsername>
   - POSTGRES_PASSWORD=<yourPassword>
   - POSTGRES_DB=<yourDbName>
   - PGADMIN_USER=<adminEmai>
   - PGADMIN_PASSWORD=<yourPgAdminPassword> (please make different to postgres password
4. create .local.env file in front-end directory with
   - NEXT_PUBLIC_API_BASE_URL=<localhost port for api>
6. run the appropriate script to set up dev environment
   - if on windows run windowsdev.ps1 in the main directory
   - if on any unix system (linux or mac) run unixdev.sh
7. 3 terminals should appear, the one labeled front end will have an ip address to the locally hosted web app

## Features

### 👨‍👩‍👧 For Parents

- Data-driven insights using ACMA and ABS datasets
- Visualisations of trends: mobile use, screen time, social media participation
- Risk awareness: misinformation, scams, and AI-generated content
- Forecasting tools to anticipate future digital behaviours

### 🎮 For Children

- Interactive lessons on spotting AI-generated text
- Quizzes, mini-challenges, and scenario-based exercises
- Gamified progress: points, badges, and certificates
- Critical thinking skills built through hands-on practice

---

## Security & Privacy

- **OWASP Top 10** protections (XSS, CSRF, SQLi, etc.)
- HTTPS + HSTS for all traffic
- Input sanitisation and secure session handling
- AES-256 for data at rest, TLS 1.3 for data in transit
- Compliance with the **Australian Privacy Principles (APPs)**
- Minimal data collection (privacy by design)

---

## Development & Testing

- CI/CD pipeline with SAST tools (SonarQube, Bandit)
- Secure code reviews + dependency scanning
- Automated SAST/DAST on merges
- Black-box and gray-box penetration testing (ZAP, Burp Suite, Nmap)
- Iteration-based vulnerability assessments

---

## Project Goals

1. **Educate children** to critically engage with online content.
2. **Support parents** with clear, actionable insights into digital risks.
3. **Promote online safety** through innovation, gamification, and trust.

---
## Team Details

| Name    | Expertise               | Responsibilities            |
|---------|-------------------------|-----------------------------|
| Jay     | Masters of IT           | Front End , Project Managment , Documentation   |
| Alicia  | Masters of Data Science | Backend , Documentation , Visualization         |
| Sejal   | Masters of Data Science | Backend , Documentation ,  Project Managment                |
| Vaughan | Masters of IT           | Front End , Middle End , Testing and quality control |
| Pranav  | Masters of CyberSecurity| Front End , Middle End , Backend , Security , Documentation |

