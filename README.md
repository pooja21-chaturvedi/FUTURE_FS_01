cd ~/FUTURE_FS_01
cat > README.md <<'EOF'
# Personal Portfolio Website

**Live site:** https://future-fs-01-beta.vercel.app

## About
A responsive portfolio showcasing my education, skills, projects and certifications.

## Objectives
- Present my work professionally
- Let visitors contact me and download my resume

## Features
- Responsive design
- Project cards with GitHub links
- Resume download
- Contact form with email notification, validation and spam protection

## Technologies
React, Vite, CSS, Node.js, Express, Resend, Vercel, Render

## Screenshots
![Home](screenshots/home.png)
![Projects](screenshots/projects.png)
![Contact](screenshots/contact.png)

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
EOF
git add README.md screenshots
git commit -m "Update README"
git push
