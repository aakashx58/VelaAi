import type { Metadata } from 'next';
import { Plus_Jakarta_Sans, Playfair_Display } from 'next/font/google';
import './globals.css';

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-plus-jakarta',
  display: 'swap',
});

const playfairDisplay = Playfair_Display({
  subsets: ['latin'],
  weight: ['600', '700'],
  variable: '--font-playfair',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Vela Ai — Learn Without Limits With Your AI Tutor',
  description:
    'Personalized AI tutoring, adaptive learning paths, and instant study tools built for modern learners and classrooms.',
  openGraph: {
    title: 'Vela Ai — Learn Without Limits With Your AI Tutor',
    description:
      'Personalized AI tutoring, adaptive learning paths, and instant study tools built for modern learners and classrooms.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Vela Ai — Learn Without Limits With Your AI Tutor',
    description:
      'Personalized AI tutoring, adaptive learning paths, and instant study tools built for modern learners and classrooms.',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${plusJakartaSans.variable} ${playfairDisplay.variable} scroll-smooth`}
    >
      <body
        suppressHydrationWarning
        className="font-sans bg-[#FAFAFA] text-[#0A0A0A] antialiased overflow-x-clip selection:bg-emerald-100 selection:text-emerald-950"
      >
        {children}
      </body>
    </html>
  );
}
