import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';
import { PostProvider } from '@/context/PostContext';
import { Sidebar } from '@/components/layout/Sidebar';
import { Navbar } from '@/components/layout/Navbar';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'Central do Lula | Plataforma de Automação Instagram',
  description: 'Sistema de curadoria de notícias, geração inteligente de conteúdo e aprovação editorial para o perfil @centraldolulaoficial_.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="pt-BR"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-zinc-50 dark:bg-black text-zinc-900 dark:text-zinc-100 flex">
        <PostProvider>
          <div className="flex min-h-screen w-full">
            <Sidebar />
            <div className="flex flex-1 flex-col overflow-x-hidden min-w-0">
              <Navbar />
              <main className="flex-1 pb-16">{children}</main>
            </div>
          </div>
        </PostProvider>
      </body>
    </html>
  );
}
