import Link from "next/link";
import "./globals.css";

export default function RootLayout(
    { children }: { children: React.ReactNode })
{
    return ( <html lang="de">
        <body className="min-h-full flex flex-col">
        <nav className="bg-blue-500 text-white p-4">
        <Link href="/">Home</Link>
        <Link href="/todos" className="ml-4">Todos</Link>
        <Link href="/api/test?q=asdf" className="ml-4">API</Link>
        </nav>
        <main className="p-6">{children}</main>
        </body>
        </html> );
}
