# AI Resume Analyzer & Job Match Assistant

An AI-powered web application that analyzes PDF resumes against job descriptions using the Google Gemini API. The application extracts resume content, rewrites resume bullet points, identifies missing skills, calculates a heuristic ATS score, and provides a resume–job match percentage.

## Features

- Upload PDF resumes
- Extract text from resumes
- Compare resumes with job descriptions
- AI-powered resume bullet point enhancement
- Missing skill detection
- Resume–job match percentage
- Heuristic ATS score
- Responsive user interface

## ATS Score

This project uses a heuristic ATS scoring system and does not attempt to replicate proprietary Applicant Tracking Systems. The score is calculated based on:

- Presence of key resume sections (Experience, Education, Skills)
- Email/contact information
- Action verbs such as Built, Led, Developed, Designed, and Optimized
- Basic resume formatting heuristics

## Tech Stack

- Next.js
- JavaScript
- Tailwind CSS
- Google Gemini API
- pdf-parse
- Vercel

## Installation

Clone the repository:

```bash
git clone <repository-url>
cd resume-enhancer
```

Install dependencies:

```bash
npm install
```

Create a `.env.local` file:

```env
GEMINI_API_KEY=YOUR_GEMINI_API_KEY
```

Start the development server:

```bash
npm run dev
```

Open:

```
http://localhost:3000
```

## Project Structure

```
resume-enhancer/
├── app/
│   ├── page.js
│   ├── layout.js
│   ├── globals.css
│   ├── results/
│   │   └── page.js
│   └── api/
│       └── analyze/
│           └── route.js
├── package.json
├── next.config.js
├── tailwind.config.js
├── postcss.config.js
└── .env.local
```

## Future Improvements

- Export analysis report as PDF
- AI-generated interview questions
- Resume keyword highlighting
- Improved ATS scoring algorithm
- Support for DOCX files

## License

This project is intended for educational and learning purposes.
