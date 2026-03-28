# 🚀 ResumeAI 2.0 - The Ultimate AI Resume Architect

[![Next.js](https://img.shields.io/badge/Next.js-15+-black?logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19+-61DAFB?logo=react)](https://reactjs.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.0+-06B6D4?logo=tailwind-css)](https://tailwindcss.com/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0+-3178C6?logo=typescript)](https://www.typescriptlang.org/)

**ResumeAI 2.0** is a state-of-the-art, AI-powered resume builder designed to help job seekers create stunning, ATS-friendly resumes in seconds. Built with the latest web technologies, it offers a seamless, high-performance experience with professional templates and real-time analysis.

---

## ✨ Key Features

- **🎯 AI-Powered Content:** Leverage generative AI to craft compelling professional summaries and experience descriptions.
- **🛡️ ATS Match Analyzer:** Upload your resume and paste a job description to get an instant compatibility score, keyword matching, and optimization tips.
- **🎨 Modern Templates:** Choose from a curated selection of sleek, professional, and minimalist templates.
- **📄 Real-time PDF Export:** High-quality PDF generation directly in the browser using `html2pdf.js`.
- **⚡ Blazing Fast Performance:** Powered by Next.js 15 and React 19 for a smooth, lag-free user experience.
- **🌓 Dark/Light Mode:** Full dark mode support for a modern, eye-friendly interface.

---

## 🛠️ Tech Stack

- **Framework:** [Next.js 15+](https://nextjs.org/) (App Router)
- **Frontend library:** [React 19](https://react.dev/)
- **Styling:** [Tailwind CSS 4](https://tailwindcss.com/)
- **Icons:** [Lucide React](https://lucide.dev/)
- **State Management:** React Hooks
- **PDF Generation:** [html2pdf.js](https://github.com/eKoopmans/html2pdf.js) / [pdf-parse](https://www.npmjs.com/package/pdf-parse)
- **Language:** [TypeScript](https://www.typescriptlang.org/)

---

## 🚀 Getting Started

To get a local copy up and running, follow these simple steps:

### Prerequisites

- Node.js 18.x or higher
- npm or yarn

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/your-username/resume-builder.git
   cd resume-builder
   ```

2. **Install core dependencies:**
   The project requires several packages for PDF processing, AI analysis, and modern UI components:
   ```bash
   npm install next@16.1.6 react@19.2.3 react-dom@19.2.3 \
   lucide-react@0.577.0 \
   tailwindcss@4 @tailwindcss/postcss@4 \
   html2pdf.js@0.14.0 pdf-parse@1.1.1 pdfjs-dist@4.10.38 \
   puppeteer@24.39.1 uuid@13.0.0
   ```
   *Note: Using `npm install` directly will also work as it reads from `package.json`.*

3. **Install development dependencies:**
   ```bash
   npm install -D typescript @types/node @types/react @types/react-dom \
   @types/pdf-parse @types/uuid eslint eslint-config-next
   ```

4. **Run the development server:**
   ```bash
   npm run dev
   ```

4. **Open in browser:**
   Navigate to [http://localhost:3000](http://localhost:3000) to see the app in action.

---

## 📂 Project Structure

```text
resume-builder/
├── src/
│   ├── app/            # Next.js App Router pages and API routes
│   ├── components/     # Reusable UI components (Hero, Features, etc.)
│   ├── data/           # Static data and template configurations
│   ├── lib/            # Utility functions and core logic
│   └── types/          # TypeScript interface and type definitions
├── public/             # Static assets (images, icons, fonts)
├── postcss.config.mjs  # PostCSS configuration
├── tailwind.config.ts  # Tailwind CSS configuration
└── tsconfig.json       # TypeScript configuration
```

---

## 🛣️ Roadmap

- [ ] AI-assisted cover letter generator.
- [ ] Multi-language support.
- [ ] Integration with LinkedIn API for easy profile import.
- [ ] Portfolio site generator from resume data.

---

## 📄 License

Distributed under the MIT License. See `LICENSE` for more information.

---

## 🤝 Contributing

Contributions are what make the open-source community such an amazing place to learn, inspire, and create. Any contributions you make are **greatly appreciated**.

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

Built with ❤️ for job seekers everywhere.
