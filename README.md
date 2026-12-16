cd ~/FUTURE_FS_01
cat > README.md <<'EOF'
# Personal Portfolio Website

A responsive full-stack developer portfolio with a working contact form.

**Live site:** https://future-fs-01-beta.vercel.app

## About
This website introduces me, Pooja Chaturvedi, a B.Tech CSIT student, and showcases my education, skills, projects and certifications.

## Objectives
- Present my work professionally
- Let visitors contact me and download my resume

## Features
- Home, About, Skills, Projects, Education, Certifications and Contact sections
- Responsive design
- Project cards with GitHub links
- Downloadable PDF resume
- Contact form with email notification, validation and spam protection

## Technologies
- **Frontend:** React, Vite, CSS
- **Backend:** Node.js, Express
- **Email:** Resend
- **Deployment:** Vercel (frontend), Render (backend)

## Installation
    git clone https://github.com/pooja21-chaturvedi/FUTURE_FS_01.git
    cd FUTURE_FS_01
    npm install
    npm run dev

Backend (second terminal):

    cd server
    npm install
    node --env-file=.env server.js

## Environment Variables
Create `server/.env`:

    RESEND_API_KEY=your_key
    MY_EMAIL=your_email
    CLIENT_URL=http://localhost:5173
    PORT=5001

For the deployed frontend, set `VITE_API_URL` to the backend URL.

## Future Improvements
- Dark mode
- Project filtering
- More full-stack projects


## Screenshots

### Home Page

![Home Page](screenshots/home.png)

<br>

### About Me

![About Me](screenshots/about.png)

<br>

### Projects Section

![Projects Section](screenshots/project.png)

<br>

### Contact Form

![Contact Form](screenshots/contact.png)

<br>
