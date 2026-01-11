import './globals.css'
import { ReactNode } from 'react'
import Link from 'next/link'

export const metadata = {
  title: 'Prontuário Médico',
  description: 'Sistema de prontuário eletrônico',
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR">
      <body className="bg-[#f1f5f9] text-gray-800">

        {/* Topbar global */}
        <header className="h-14 bg-white border-b flex items-center px-6 justify-between">

          {/* Esquerda */}
          <div className="flex items-center gap-6">
            <span className="font-semibold text-blue-700 text-sm">
              Prontuário AI
            </span>

            <nav className="flex gap-4 text-sm text-gray-600">
              <NavItem href="/prontuario" active>Evolução</NavItem>
              <NavItem href="/editor">Editor</NavItem>
              <NavItem href="/prescricoes">Prescrições</NavItem>
              <NavItem href="/calculadoras">Calculadoras</NavItem>
            </nav>
          </div>

          {/* Direita */}
          <div className="flex items-center gap-4 text-sm text-gray-600">
            <button className="hover:text-gray-900">?</button>
            <button className="hover:text-gray-900">⚙️</button>
            <div className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center text-xs font-semibold">
              FE
            </div>
          </div>

        </header>

        {/* Conteúdo das páginas */}
        <main className="p-6">
          {children}
        </main>

      </body>
    </html>
  )
}

function NavItem({
  children,
  href,
  active,
}: {
  children: ReactNode
  href: string
  active?: boolean
}) {
  return (
    <Link
      href={href}
      className={`pb-1 ${
        active
          ? 'text-blue-700 border-b-2 border-blue-700 font-medium'
          : 'hover:text-gray-900'
      }`}
    >
      {children}
    </Link>
  )
}
