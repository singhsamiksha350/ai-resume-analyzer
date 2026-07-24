import './globals.css';

export const metadata = {
  title: 'AI Resume Enhancer',
  description: 'Upload your resume, get AI-improved bullet points, match %, missing skills, and an ATS score.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
