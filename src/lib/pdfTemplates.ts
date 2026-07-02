import type { ResumeData } from "@/types/resume";

export function generateResumeHtml(resumeData: ResumeData, templateName: string, showWatermark: boolean = false): string {
  const { personalInfo, summary, education, skills, projects, experience } = resumeData;
  const { fullName, jobTitle, email, phone, address, linkedin, github } = personalInfo;
  const normalizedName = templateName.toLowerCase();

  let bodyContent = "";
  let styles = `
    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&family=Outfit:wght@400;500;600;700;800;900&family=Roboto+Mono:wght@400;700&display=swap');
    
    *, *::before, *::after {
      box-sizing: border-box;
    }

    body {
      margin: 0;
      padding: 0;
      -webkit-print-color-adjust: exact;
      print-color-adjust: exact;
    }

    @page {
      size: A4;
      margin: 0;
    }
    
    h1, h2, h3, h4, p, ul { margin: 0; padding: 0; }
    ul { list-style: none; }
    
    .page {
      width: 210mm;
      min-height: 297mm;
      background: white;
      position: relative;
      overflow: hidden;
      box-sizing: border-box;
    }
    
    .watermark-overlay {
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%) rotate(-45deg);
      font-size: 45pt;
      font-weight: 900;
      color: rgba(0, 0, 0, 0.08);
      white-space: nowrap;
      pointer-events: none;
      z-index: 9999;
      font-family: 'Outfit', sans-serif;
      text-align: center;
    }
  `;

  // 1. CLASSIC PROFESSIONAL
  if (normalizedName.includes("classic")) {
    styles += `
      .classic-template {
        font-family: 'Times New Roman', serif;
        color: #111;
        padding: 40px 50px;
        line-height: 1.5;
      }
      .classic-header { text-align: center; border-bottom: 2px solid #111; padding-bottom: 15px; margin-bottom: 25px; }
      .classic-header h1 { font-size: 26pt; text-transform: uppercase; letter-spacing: 2px; }
      .classic-header p { font-size: 14pt; font-style: italic; color: #444; margin-top: 5px; }
      .classic-contact { font-size: 9pt; color: #666; display: flex; justify-content: center; gap: 10px; margin-top: 10px; }
      .classic-section { margin-bottom: 20px; }
      .classic-section-title { font-size: 12pt; font-weight: bold; text-transform: uppercase; border-bottom: 1px solid #ccc; margin-bottom: 10px; padding-bottom: 3px; }
      .classic-item { margin-bottom: 12px; }
      .classic-item-head { display: flex; justify-content: space-between; font-weight: bold; font-size: 11pt; }
      .classic-item-sub { font-style: italic; font-size: 10pt; color: #333; margin: 2px 0; }
      .classic-text { font-size: 10pt; color: #222; text-align: justify; }
      .classic-skills { font-size: 10pt; display: flex; flex-wrap: wrap; gap: 15px; }
      .classic-skill-item::before { content: "•"; margin-right: 5px; color: #999; }
    `;

    bodyContent = `
      <div class="page classic-template">
        <div class="classic-header">
          <h1>${fullName || "Your Name"}</h1>
          <p>${jobTitle || "Professional Title"}</p>
          <div class="classic-contact">
            ${email ? `<span>${email}</span>` : ""}
            ${phone ? `<span>| ${phone}</span>` : ""}
            ${address ? `<span>| ${address}</span>` : ""}
            ${linkedin ? `<span>| ${linkedin}</span>` : ""}
          </div>
        </div>

        ${summary ? `
          <div class="classic-section">
            <h2 class="classic-section-title">Summary</h2>
            <p class="classic-text">${summary}</p>
          </div>
        ` : ""}

        ${experience.length > 0 ? `
          <div class="classic-section">
            <h2 class="classic-section-title">Experience</h2>
            ${experience.map(exp => `
              <div class="classic-item">
                <div class="classic-item-head">
                  <span>${exp.company}</span>
                  <span>${exp.startDate} - ${exp.endDate}</span>
                </div>
                <div class="classic-item-sub">${exp.role}</div>
                <p class="classic-text">${exp.description}</p>
              </div>
            `).join('')}
          </div>
        ` : ""}

        ${projects.length > 0 ? `
          <div class="classic-section">
            <h2 class="classic-section-title">Projects</h2>
            ${projects.map(proj => `
              <div class="classic-item">
                <div class="classic-item-head">
                  <span>${proj.title}</span>
                  <span style="font-weight: normal; font-size: 9pt; font-style: italic;">${proj.technologies}</span>
                </div>
                <p class="classic-text">${proj.description}</p>
              </div>
            `).join('')}
          </div>
        ` : ""}

        ${education.length > 0 ? `
          <div class="classic-section">
            <h2 class="classic-section-title">Education</h2>
            ${education.map(edu => `
              <div class="classic-item">
                <div class="classic-item-head">
                  <span>${edu.university}</span>
                  <span>${edu.startYear} - ${edu.endYear}</span>
                </div>
                <div class="classic-item-sub">${edu.degree} ${edu.cgpa ? `| CGPA: ${edu.cgpa}` : ""}</div>
              </div>
            `).join('')}
          </div>
        ` : ""}

        ${skills.length > 0 ? `
          <div class="classic-section">
            <h2 class="classic-section-title">Skills</h2>
            <div class="classic-skills">
              ${skills.map(s => `<span class="classic-skill-item">${s}</span>`).join('')}
            </div>
          </div>
        ` : ""}
      </div>
    `;
  }
  
  // 2. MODERN MINIMAL
  else if (normalizedName.includes("modern") || normalizedName.includes("minimal")) {
    styles += `
      .modern-template {
        display: flex;
        font-family: 'Inter', sans-serif;
        color: #333;
      }
      .modern-sidebar { width: 32%; background: #f8fafc; border-right: 1px solid #e2e8f0; padding: 40px 30px; display: flex; flex-direction: column; gap: 30px; }
      .modern-main { width: 68%; padding: 50px 40px; }
      .modern-name { font-size: 24pt; font-weight: 800; color: #0f172a; margin-bottom: 5px; }
      .modern-title { font-size: 10pt; font-weight: 700; text-transform: uppercase; letter-spacing: 2px; color: #64748b; }
      .modern-side-section h3 { font-size: 9pt; font-weight: 900; text-transform: uppercase; letter-spacing: 1px; color: #0f172a; border-bottom: 1px solid #cbd5e1; padding-bottom: 8px; margin-bottom: 12px; }
      .modern-contact-item { margin-bottom: 12px; font-size: 9pt; }
      .modern-contact-label { font-size: 8pt; font-weight: 700; color: #94a3b8; display: block; margin-bottom: 2px; }
      .modern-skill-item { font-size: 9pt; color: #475569; margin-bottom: 6px; display: block; }
      .modern-section { margin-bottom: 30px; }
      .modern-section-title { font-size: 11pt; font-weight: 900; text-transform: uppercase; color: #94a3b8; letter-spacing: 3px; margin-bottom: 15px; }
      .modern-item { margin-bottom: 20px; position: relative; padding-left: 15px; border-left: 2px solid #e2e8f0; }
      .modern-item-head { display: flex; justify-content: space-between; margin-bottom: 4px; }
      .modern-item-title { font-size: 11pt; font-weight: 700; color: #0f172a; }
      .modern-item-date { font-size: 8pt; font-weight: 800; color: #94a3b8; text-transform: uppercase; }
      .modern-item-sub { font-size: 9pt; font-weight: 700; color: #6366f1; margin-bottom: 5px; }
      .modern-text { font-size: 9pt; color: #475569; line-height: 1.6; }
    `;

    bodyContent = `
      <div class="page modern-template">
        <div class="modern-sidebar">
          <div>
            <h1 class="modern-name">${fullName || "Your Name"}</h1>
            <p class="modern-title">${jobTitle || "Role"}</p>
          </div>
          
          <div class="modern-side-section">
            <h3>Contact</h3>
            ${email ? `<div class="modern-contact-item"><span class="modern-contact-label">Email</span>${email}</div>` : ""}
            ${phone ? `<div class="modern-contact-item"><span class="modern-contact-label">Phone</span>${phone}</div>` : ""}
            ${address ? `<div class="modern-contact-item"><span class="modern-contact-label">Location</span>${address}</div>` : ""}
            ${linkedin ? `<div class="modern-contact-item"><span class="modern-contact-label">LinkedIn</span>${linkedin}</div>` : ""}
          </div>

          ${skills.length > 0 ? `
            <div class="modern-side-section">
              <h3>Expertise</h3>
              ${skills.map(s => `<span class="modern-skill-item">• ${s}</span>`).join('')}
            </div>
          ` : ""}
        </div>
        <div class="modern-main">
          ${summary ? `
            <div class="modern-section">
              <h2 class="modern-section-title">Profile</h2>
              <p class="modern-text" style="font-weight: 500;">${summary}</p>
            </div>
          ` : ""}

          ${experience.length > 0 ? `
            <div class="modern-section">
              <h2 class="modern-section-title">Experience</h2>
              ${experience.map(exp => `
                <div class="modern-item">
                  <div class="modern-item-head">
                    <span class="modern-item-title">${exp.role}</span>
                    <span class="modern-item-date">${exp.startDate} - ${exp.endDate}</span>
                  </div>
                  <div class="modern-item-sub">${exp.company}</div>
                  <p class="modern-text">${exp.description}</p>
                </div>
              `).join('')}
            </div>
          ` : ""}

          ${education.length > 0 ? `
            <div class="modern-section">
              <h2 class="modern-section-title">Education</h2>
              ${education.map(edu => `
                <div class="modern-item">
                  <div class="modern-item-head">
                    <span class="modern-item-title">${edu.degree}</span>
                    <span class="modern-item-date">${edu.startYear} - ${edu.endYear}</span>
                  </div>
                  <div class="modern-item-sub">${edu.university} ${edu.cgpa ? `| ${edu.cgpa}` : ""}</div>
                </div>
              `).join('')}
            </div>
          ` : ""}
        </div>
      </div>
    `;
  }

  // 3. CREATIVE DESIGNER
  else if (normalizedName.includes("creative")) {
    styles += `
      .creative-template { display: flex; font-family: 'Outfit', sans-serif; }
      .creative-sidebar { width: 33%; background: linear-gradient(to bottom, #4338ca, #6d28d9, #4c1d95); color: white; padding: 40px 30px; display: flex; flex-direction: column; gap: 40px; }
      .creative-main { width: 67%; padding: 50px; }
      .creative-name { font-size: 32pt; font-weight: 900; line-height: 0.9; text-transform: uppercase; letter-spacing: -2px; }
      .creative-title { font-size: 11pt; font-weight: 700; text-transform: uppercase; color: #a5b4fc; margin-top: 10px; }
      .creative-side-head { font-size: 8pt; font-weight: 900; text-transform: uppercase; opacity: 0.5; letter-spacing: 2px; margin-bottom: 15px; }
      .creative-skills-list { display: flex; flex-direction: column; gap: 15px; }
      .creative-bar-wrap { height: 4px; background: rgba(255,255,255,0.1); border-radius: 2px; overflow: hidden; margin-top: 5px; }
      .creative-bar { height: 100%; background: #fff; }
      .creative-section-title { font-size: 20pt; font-weight: 900; margin-bottom: 25px; display: flex; align-items: center; gap: 15px; }
      .creative-section-title::after { content: ""; flex: 1; height: 1px; background: #f1f5f9; }
      .creative-item { margin-bottom: 30px; }
      .creative-item-head { display: flex; justify-content: space-between; align-items: baseline; margin-bottom: 8px; }
      .creative-item-title { font-size: 14pt; font-weight: 900; color: #1e1b4b; }
      .creative-item-date { font-size: 8pt; font-weight: 900; background: #eef2ff; color: #6366f1; padding: 4px 10px; border-radius: 20px; }
      .creative-item-sub { font-size: 10pt; font-weight: 700; color: #64748b; text-transform: uppercase; margin-bottom: 10px; }
      .creative-text { font-size: 10pt; color: #475569; line-height: 1.8; }
    `;

    bodyContent = `
      <div class="page creative-template">
        <div class="creative-sidebar">
          <div>
            <h1 class="creative-name">${fullName || "USER"}</h1>
            <p class="creative-title">${jobTitle || "CREATIVE"}</p>
          </div>
          
          <div>
            <div class="creative-side-head">Connect</div>
            <div style="font-size: 9pt; opacity: 0.8; line-height: 2;">
              ${email ? `<div>${email}</div>` : ""}
              ${phone ? `<div>${phone}</div>` : ""}
              ${address ? `<div>${address}</div>` : ""}
              ${github ? `<div>GitHub: ${github}</div>` : ""}
            </div>
          </div>

          ${skills.length > 0 ? `
            <div>
              <div class="creative-side-head">Toolbox</div>
              <div class="creative-skills-list">
                ${skills.slice(0, 6).map(s => `
                  <div>
                    <div style="display:flex; justify-content:space-between; font-size:8pt; font-weight:bold;"><span>${s}</span><span>85%</span></div>
                    <div class="creative-bar-wrap"><div class="creative-bar" style="width: 85%"></div></div>
                  </div>
                `).join('')}
              </div>
            </div>
          ` : ""}
        </div>
        <div class="creative-main">
          ${summary ? `
            <div style="margin-bottom: 40px; position: relative;">
              <span style="position: absolute; left: -30px; top: -10px; font-size: 40pt; opacity: 0.1; font-weight: 900 italic;">&quot;</span>
              <p class="creative-text" style="font-weight: 500; font-style: italic;">${summary}</p>
            </div>
          ` : ""}

          ${experience.length > 0 ? `
            <div class="creative-section">
              <h2 class="creative-section-title">Experience</h2>
              ${experience.map(exp => `
                <div class="creative-item">
                  <div class="creative-item-head">
                    <span class="creative-item-title">${exp.role}</span>
                    <span class="creative-item-date">${exp.startDate} - ${exp.endDate}</span>
                  </div>
                  <div class="creative-item-sub">${exp.company}</div>
                  <p class="creative-text">${exp.description}</p>
                </div>
              `).join('')}
            </div>
          ` : ""}
        </div>
      </div>
    `;
  }

  // 4. TECH PROFESSIONAL
  else if (normalizedName.includes("tech")) {
    styles += `
      .tech-template { font-family: 'Roboto Mono', monospace; color: #18181b; background: #fafafa; padding: 40px; }
      .tech-header { border: 2px solid #18181b; background: white; padding: 30px; margin-bottom: 30px; box-shadow: 8px 8px 0px 0px #000; }
      .tech-header h1 { font-size: 28pt; font-weight: 900; text-transform: uppercase; margin-bottom: 5px; font-family: 'Outfit', sans-serif; }
      .tech-header p { font-size: 14pt; font-weight: 700; color: #4f46e5; margin-bottom: 20px; }
      .tech-contact { display: grid; grid-template-columns: repeat(4, 1fr); gap: 15px; font-size: 8pt; font-weight: 700; color: #71717a; border-top: 1px solid #f4f4f5; pt: 20px; }
      .tech-section { background: white; border: 1px solid #e4e4e7; padding: 25px; margin-bottom: 25px; }
      .tech-section-title { font-size: 10pt; font-weight: 900; text-transform: uppercase; background: #18181b; color: white; padding: 4px 10px; display: inline-block; margin-bottom: 15px; }
      .tech-item { border-left: 2px solid #f4f4f5; padding-left: 20px; margin-bottom: 25px; position: relative; }
      .tech-item::before { content: ""; position: absolute; left: -5px; top: 5px; width: 8px; height: 8px; background: #4f46e5; border-radius: 50%; }
      .tech-item-head { display: flex; justify-content: space-between; margin-bottom: 3px; font-size: 10pt; font-weight: 900; }
      .tech-item-sub { color: #4f46e5; font-weight: 700; font-size: 9pt; margin-bottom: 10px; }
      .tech-text { font-family: 'Inter', sans-serif; font-size: 9pt; color: #52525b; line-height: 1.6; }
      .tech-badge { background: #f4f4f5; border: 1px solid #e4e4e7; padding: 2px 6px; font-size: 8pt; font-weight: 700; border-radius: 4px; display: inline-block; margin-right: 5px; margin-bottom: 5px; }
    `;

    bodyContent = `
      <div class="page tech-template">
        <div class="tech-header">
          <h1>${fullName || "USER.EXE"}</h1>
          <p>> ${jobTitle || "SOFTWARE_ENGINEER"}</p>
          <div class="tech-contact">
            <div>${email || "N/A"} <br/> <small>// EMAIL</small></div>
            <div>${phone || "N/A"} <br/> <small>// PHONE</small></div>
            <div>${address || "N/A"} <br/> <small>// LOC</small></div>
            <div>${github || "N/A"} <br/> <small>// GITHUB</small></div>
          </div>
        </div>

        <div style="display: flex; gap: 20px;">
          <div style="width: calc(65% - 10px);">
            ${summary ? `
              <div class="tech-section">
                <h2 class="tech-section-title"># 01. README.md</h2>
                <p class="tech-text">${summary}</p>
              </div>
            ` : ""}
            
            ${experience.length > 0 ? `
              <div class="tech-section">
                <h2 class="tech-section-title"># 02. WORKING_LOG</h2>
                ${experience.map(exp => `
                  <div class="tech-item">
                    <div class="tech-item-head">
                      <span>[${exp.role}]</span>
                      <span style="color: #4f46e5;">${exp.startDate} - ${exp.endDate}</span>
                    </div>
                    <div class="tech-item-sub">@ ${exp.company}</div>
                    <p class="tech-text">${exp.description}</p>
                  </div>
                `).join('')}
              </div>
            ` : ""}
          </div>
          
          <div style="width: calc(35% - 10px);">
            ${skills.length > 0 ? `
              <div class="tech-section" style="background: #18181b; color: white;">
                <h2 class="tech-section-title" style="background:transparent; color: #818cf8;"># TECH_STACK</h2>
                <div style="display: flex; flex-wrap: wrap; gap: 5px; margin-top: 10px;">
                  ${skills.map(s => `<span class="tech-badge" style="background:#27272a; border-color:#3f3f46; color:#a1a1aa;">${s}</span>`).join('')}
                </div>
              </div>
            ` : ""}

            ${projects.length > 0 ? `
              <div class="tech-section">
                <h2 class="tech-section-title"># REPOS</h2>
                ${projects.map(proj => `
                  <div style="margin-bottom: 15px;">
                    <div style="font-weight: 900; text-decoration: underline; font-size: 9pt;">${proj.title}</div>
                    <div style="font-size: 8pt; color: #4f46e5; font-weight: 700; margin-top: 2px;">${proj.technologies}</div>
                  </div>
                `).join('')}
              </div>
            ` : ""}
          </div>
        </div>
      </div>
    `;
  }

  // 5. ELEGANT CORPORATE
  else if (normalizedName.includes("elegant")) {
    styles += `
      .elegant-template { font-family: 'Times New Roman', serif; color: #134e4a; background: white; padding: 50px; border: 15px double #f0fdfa; }
      .elegant-header { text-align: center; margin-bottom: 40px; padding: 0 40px; }
      .elegant-header h1 { font-size: 38pt; font-weight: 800; text-transform: uppercase; letter-spacing: 5px; color: #134e4a; margin-bottom: 10px; font-family: 'Outfit', sans-serif; }
      .elegant-header-bar { width: 150px; height: 1px; background: #064e3b; mx: auto; display: block; margin: 15px auto; }
      .elegant-header p { font-size: 16pt; font-weight: 700; text-transform: uppercase; letter-spacing: 4px; color: #0f766e; italic; }
      .elegant-contact { font-size: 8pt; font-weight: 900; text-transform: uppercase; letter-spacing: 2px; color: #0d9488; display: flex; justify-content: center; gap: 30px; margin-top: 20px; opacity: 0.6; }
      .elegant-grid { display: flex; gap: 40px; }
      .elegant-section { margin-bottom: 35px; }
      .elegant-section-title { font-size: 9pt; font-weight: 900; text-transform: uppercase; letter-spacing: 4px; color: #134e4a; border-bottom: 1px solid #ccfbf1; padding-bottom: 10px; margin-bottom: 20px; }
      .elegant-item { margin-bottom: 25px; }
      .elegant-item-head { display: flex; justify-content: space-between; font-weight: bold; font-size: 11pt; color: #134e4a; margin-bottom: 5px; }
      .elegant-item-date { font-size: 8pt; font-weight: bold; color: #2dd4bf; text-transform: uppercase; }
      .elegant-item-sub { font-weight: bold; italic; font-size: 9pt; color: #0f766e; margin-bottom: 8px; }
      .elegant-text { font-family: 'Inter', sans-serif; font-size: 9pt; color: rgba(19, 78, 74, 0.8); line-height: 2; text-align: justify; }
      .elegant-skill { font-size: 9pt; border-left: 2px solid #134e4a; padding-left: 15px; margin-bottom: 10px; font-weight: bold; text-transform: uppercase; color: #0f766e; }
    `;

    bodyContent = `
      <div class="page elegant-template">
        <header class="elegant-header">
          <h1>${fullName || "Name"}</h1>
          <div class="elegant-header-bar"></div>
          <p>${jobTitle || "Executive Director"}</p>
          <div class="elegant-contact">
            ${email ? `<span>${email}</span>` : ""}
            ${phone ? `<span>| ${phone}</span>` : ""}
            ${address ? `<span>| ${address}</span>` : ""}
          </div>
        </header>

        <div class="elegant-grid">
          <div style="width: calc(65% - 20px);">
            ${summary ? `
              <div class="elegant-section">
                <h2 class="elegant-section-title">Professional Persona</h2>
                <p class="elegant-text" style="font-style: italic;">${summary}</p>
              </div>
            ` : ""}

            ${experience.length > 0 ? `
              <div class="elegant-section">
                <h2 class="elegant-section-title">Selective History</h2>
                ${experience.map(exp => `
                  <div class="elegant-item">
                    <div class="elegant-item-head">
                      <span>${exp.role}</span>
                      <span class="elegant-item-date">${exp.startDate} :: ${exp.endDate}</span>
                    </div>
                    <div class="elegant-item-sub">@ ${exp.company}</div>
                    <p class="elegant-text">${exp.description}</p>
                  </div>
                `).join('')}
              </div>
            ` : ""}
          </div>
          
          <div style="width: calc(35% - 20px);">
            ${skills.length > 0 ? `
              <div class="elegant-section">
                <h2 class="elegant-section-title">Expertise</h2>
                ${skills.map(s => `<div class="elegant-skill">${s}</div>`).join('')}
              </div>
            ` : ""}

            ${education.length > 0 ? `
              <div class="elegant-section">
                <h2 class="elegant-section-title">Scholarly Profile</h2>
                ${education.map(edu => `
                  <div style="margin-bottom: 15px;">
                    <div style="font-weight: bold; font-size: 10pt; color: #134e4a; uppercase;">${edu.degree}</div>
                    <div style="font-size: 8pt; font-weight: 900 italic; color: #0f766e;">${edu.university}</div>
                    <div style="font-size: 8pt; color: #99f6e4;">${edu.startYear} - ${edu.endYear}</div>
                  </div>
                `).join('')}
              </div>
            ` : ""}
          </div>
        </div>
      </div>
    `;
  }

  // 6. SIMPLE ATS FRIENDLY
  else {
    styles += `
      .ats-template { font-family: Arial, sans-serif; color: black; padding: 50px; line-height: 1.3; }
      .ats-header { text-align: left; margin-bottom: 25px; }
      .ats-header h1 { font-size: 18pt; font-weight: bold; text-transform: uppercase; margin-bottom: 2px; }
      .ats-contact { font-size: 10pt; color: #333; }
      .ats-section { margin-bottom: 15px; }
      .ats-section-title { font-size: 11pt; font-weight: bold; text-transform: uppercase; border-bottom: 1px solid black; margin-bottom: 5px; }
      .ats-item { margin-bottom: 12px; }
      .ats-item-head { display: flex; justify-content: space-between; font-weight: bold; font-size: 10pt; }
      .ats-item-sub { font-weight: bold; font-size: 10pt; margin: 2px 0; }
      .ats-text { font-size: 10pt; text-align: justify; }
      .ats-skills { font-size: 10pt; font-weight: bold; }
    `;

    bodyContent = `
      <div class="page ats-template">
        <div class="ats-header">
          <h1>${fullName || "USER"}</h1>
          <div class="ats-contact">
            ${email ? email : ""} ${phone ? "| "+phone : ""} ${address ? "| "+address : ""}
          </div>
        </div>

        ${summary ? `
          <div class="ats-section">
            <h2 class="ats-section-title">Professional Summary</h2>
            <p class="ats-text">${summary}</p>
          </div>
        ` : ""}

        ${skills.length > 0 ? `
          <div class="ats-section">
            <h2 class="ats-section-title">Technical Skills</h2>
            <p class="ats-skills">${skills.join(", ")}</p>
          </div>
        ` : ""}

        ${experience.length > 0 ? `
          <div class="ats-section">
            <h2 class="ats-section-title">Professional Experience</h2>
            ${experience.map(exp => `
              <div class="ats-item">
                <div class="ats-item-head">
                  <span>${exp.company}</span>
                  <span>${exp.startDate} - ${exp.endDate}</span>
                </div>
                <div class="ats-item-sub">${exp.role}</div>
                <p class="ats-text">${exp.description}</p>
              </div>
            `).join('')}
          </div>
        ` : ""}

        ${education.length > 0 ? `
          <div class="ats-section">
            <h2 class="ats-section-title">Education</h2>
            ${education.map(edu => `
              <div class="ats-item">
                <div class="ats-item-head">
                  <span>${edu.university}</span>
                  <span>${edu.startYear} - ${edu.endYear}</span>
                </div>
                <div>${edu.degree} ${edu.cgpa ? `| CGPA: ${edu.cgpa}` : ""}</div>
              </div>
            `).join('')}
          </div>
        ` : ""}
      </div>
    `;
  }


  // Add watermark if enabled
  if (showWatermark) {
     const watermarkHtml = `<div class="watermark-overlay">Generated with ResumeAI – Free Version</div>`;
     // Insert the watermark right after the opening `.page` div
     bodyContent = bodyContent.replace(/<div class="page [^"]*">/, `$&${watermarkHtml}`);
  }

  return `
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <title>Resume</title>
      <style>
        ${styles}
      </style>
    </head>
    <body style="background: white; display: initial; margin: 0; padding: 0;">
      ${bodyContent}
    </body>
    </html>
  `;
}
