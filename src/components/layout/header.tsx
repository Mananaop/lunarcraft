
'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { YoutubeIcon } from '@/components/icons/youtube-icon';
import { DiscordIcon } from '@/components/icons/discord-icon';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { Menu } from 'lucide-react';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/tutorials', label: 'Tutorials' },
  { href: '/downloads', label: 'Downloads' },
];

export default function Header() {
  const pathname = usePathname();

  const NavItems = () =>
    navLinks.map((link) => (
      <Link
        key={link.href}
        href={link.href}
        className={cn(
          'text-sm font-medium transition-colors hover:text-primary',
          pathname === link.href ? 'text-primary text-glow-accent' : 'text-muted-foreground'
        )}
      >
        {link.label}
      </Link>
    ));

  return (
    <header className="sticky top-0 z-50 w-full border-b border-primary/10 bg-background/95 backdrop-blur-sm">
      <div className="container flex h-20 items-center">
        <div className="mr-4 hidden md:flex">
          <Link href="/" className="mr-6 flex items-center space-x-2">
            <span className="font-bold text-xl font-headline text-glow">
              LUNARCRAFT
            </span>
          </Link>
          <nav className="flex items-center space-x-6 text-sm font-medium">
            <NavItems />
          </nav>
        </div>

        <div className="md:hidden">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Toggle Menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left">
              <Link href="/" className="mr-6 flex items-center space-x-2 mb-6">
                 <span className="font-bold text-xl font-headline text-glow">
                   LUNARCRAFT
                 </span>
              </Link>
              <nav className="flex flex-col space-y-4">
                <NavItems />
              </nav>
            </SheetContent>
          </Sheet>
        </div>

        <div className="flex flex-1 items-center justify-between space-x-2 md:justify-end">
          <div className="w-full flex-1 md:w-auto md:flex-none">
            {/* Search bar could go here */}
          </div>
          <nav className="flex items-center gap-4">
            <a
              href="https://www.youtube.com/@Lunarcraft69"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="YouTube"
              className="group"
            >
              <YoutubeIcon className="h-6 w-6 text-red-600 group-hover:text-red-500 group-hover:scale-110 transition-all" />
            </a>
            <a
              href="https://discord.gg/9wzJuFxrJy"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Discord"
              className="group"
            >
              <DiscordIcon className="h-6 w-6 text-indigo-400 group-hover:text-indigo-300 group-hover:scale-110 transition-all" />
            </a>
          </nav>
        </div>
      </div>
    </header>
  );
}
