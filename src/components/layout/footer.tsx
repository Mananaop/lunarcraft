import Link from 'next/link';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/tutorials', label: 'Tutorials' },
  { href: '/downloads', label: 'Downloads' },
];

export default function Footer() {
  return (
    <footer className="w-full bg-background border-t border-primary/10">
      <div className="relative container mx-auto px-4 py-8">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary to-transparent animate-pulse" />
        <div className="flex flex-col md:flex-row justify-between items-center text-center md:text-left">
          <div className="mb-4 md:mb-0">
            <p className="text-sm text-cyan-400">
              Copyright &copy; {new Date().getFullYear()} LunarCraft. All Rights Reserved.
            </p>
            <p className="text-xs text-muted-foreground mt-1">
              Designed by Manan — Futuristic Gamer Hub.
            </p>
          </div>
          <div className="flex space-x-6">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent to-transparent" />
      </div>
    </footer>
  );
}
