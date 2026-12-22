import { PROFILE, SKILLS_DATA } from '../data/portfolioData.js';

export function downloadDeveloperCv() {
  const frontend = SKILLS_DATA.frontend.map((s) => s.name).join(', ');
  const backend = SKILLS_DATA.backend.map((s) => s.name).join(', ');

  const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>${PROFILE.name} - Curriculum Vitae</title>
  <style>
    body { font-family: Arial, sans-serif; color: #0f172a; max-width: 780px; margin: 40px auto; padding: 0 24px; line-height: 1.6; }
    h1 { margin: 0 0 6px; font-size: 32px; letter-spacing: 0.04em; }
    .role { color: #2563eb; font-weight: 700; font-size: 13px; letter-spacing: 0.08em; margin-bottom: 18px; }
    .contact { font-size: 14px; color: #475569; margin-bottom: 28px; border-bottom: 1px solid #e2e8f0; padding-bottom: 18px; }
    h2 { font-size: 15px; text-transform: uppercase; letter-spacing: 0.08em; color: #1e293b; margin: 24px 0 8px; }
    p { margin: 0 0 10px; font-size: 14px; color: #334155; }
  </style>
</head>
<body>
  <h1>${PROFILE.name}</h1>
  <div class="role">${PROFILE.roleLine}</div>
  <div class="contact">Phone: ${PROFILE.phone} &nbsp;|&nbsp; Email: ${PROFILE.email}</div>

  <h2>Profile</h2>
  <p>${PROFILE.aboutBio}</p>

  <h2>Technical Skills</h2>
  <p><strong>Front-End Development:</strong> ${frontend}</p>
  <p><strong>Back-End Development:</strong> ${backend}</p>

  <h2>Focus & Learning</h2>
  <p>Front-end UI development, back-end API engineering, personal web projects, continuous learning, and exploring modern web technologies.</p>
</body>
</html>`;

  const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'Nabil-Atif-CV.html';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
