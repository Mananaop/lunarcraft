import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { DiscordIcon } from '@/components/icons/discord-icon';
import { Download } from 'lucide-react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { lunarClientManager } from '@/lib/data';
import { LunarClientIcon } from '@/components/icons/lunar-client-icon';
import Image from 'next/image';

export default function Home() {
  const thumbnailUrl = `https://i.ytimg.com/vi/${lunarClientManager.videoId}/hqdefault.jpg`;

  return (
    <div className="flex flex-col items-center text-center">
      <section className="relative flex h-[50vh] w-full flex-col items-center justify-center overflow-hidden bg-grid-pattern">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-background" />
        <div className="relative z-10 flex flex-col items-center">
          <h1 className="font-headline text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter text-glow">
            LUNARCRAFT
          </h1>
        </div>
      </section>

      <section
        id="downloads"
        className="w-full py-12 bg-background"
      >
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col items-center gap-4">
            <h2 className="text-3xl md:text-4xl font-bold font-headline tracking-tight text-glow-accent">
              Downloads
            </h2>
            <p className="max-w-2xl text-md text-muted-foreground">
              Essential tools and clients to enhance your gaming experience.
            </p>
            <div className="mt-4 flex justify-center w-full">
              <Card className="w-full max-w-md bg-slate-500/10 backdrop-blur-sm card-border-glow overflow-hidden">
                <CardHeader className="items-center pb-4">
                  <div className="p-3 bg-primary/10 rounded-full mb-2">
                    <LunarClientIcon className="w-12 h-12 text-cyan-400" />
                  </div>
                  <CardTitle className="font-headline text-2xl text-glow-accent">
                    {lunarClientManager.title}
                  </CardTitle>
                  <CardDescription className="text-sm">
                    The essential tool for Lunar Client users. Manage your
                    client with ease.
                  </CardDescription>
                </CardHeader>
                <CardContent className="px-4 pb-4">
                  <Link href={lunarClientManager.downloadUrl} passHref>
                    <Button
                      className="w-full font-bold bg-primary text-primary-foreground rounded-full hover:bg-primary/80 transition-all duration-300 transform hover:scale-105"
                    >
                      <Download className="mr-2 h-4 w-4" />
                      Download Now
                    </Button>
                  </Link>
                </CardContent>
                <Link href={`https://youtu.be/${lunarClientManager.videoId}`} target="_blank" rel="noopener noreferrer" className="block group">
                    <div className="relative">
                        <Image
                        src={thumbnailUrl}
                        alt="LunarClient Manager Guide"
                        width={1280}
                        height={720}
                        className="w-full h-auto object-cover opacity-70 group-hover:opacity-100 transition-opacity"
                        />
                        <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                            <p className="font-headline text-lg text-white text-glow">Watch the Setup Guide</p>
                        </div>
                    </div>
                </Link>
              </Card>
            </div>
          </div>
        </div>
      </section>

      <section
        id="community"
        className="w-full py-20 lg:py-32 bg-background border-t border-primary/20"
      >
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col items-center gap-6">
            <h2 className="text-4xl md:text-5xl font-bold font-headline tracking-tight text-glow-accent">
              Join the Community
            </h2>
            <p className="max-w-2xl text-lg text-muted-foreground">
              Connect with fellow gamers, get help, and stay updated on the
              latest tutorials and content.
            </p>
            <a
              href="https://discord.gg/9wzJuFxrJy"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button
                size="lg"
                className="group mt-4 gap-3 bg-indigo-500 text-white hover:bg-indigo-400 hover:shadow-lg hover:shadow-indigo-500/50 transition-all duration-300 transform hover:-translate-y-1"
              >
                <DiscordIcon className="h-6 w-6 text-white" />
                <span className="font-bold">Join on Discord</span>
              </Button>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
