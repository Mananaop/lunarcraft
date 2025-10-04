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
import { lunarClientManager, tutorials } from '@/lib/data';
import { LunarClientIcon } from '@/components/icons/lunar-client-icon';
import Image from 'next/image';
import { TutorialCard } from '@/components/tutorial-card';

export default function Home() {
  const thumbnailUrl = `https://i.ytimg.com/vi/${lunarClientManager.videoId}/hqdefault.jpg`;

  return (
    <div className="flex flex-col items-center text-center">
      <section className="relative flex h-[50vh] w-full flex-col items-center justify-center overflow-hidden">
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
                <CardHeader className="items-center pb-4 pt-4">
                  <div className="p-2 bg-primary/10 rounded-full mb-1">
                    <LunarClientIcon className="w-10 h-10 text-primary" />
                  </div>
                  <CardTitle className="font-headline text-xl text-glow-accent">
                    {lunarClientManager.title}
                  </CardTitle>
                  <CardDescription className="text-xs">
                    The essential tool for Lunar Client users.
                  </CardDescription>
                </CardHeader>
                <CardContent className="px-2 pb-2">
                  <Link href={lunarClientManager.downloadUrl} passHref>
                    <Button
                      size="sm"
                      className="w-full font-bold bg-primary text-primary-foreground rounded-md hover:bg-primary/80 transition-all duration-300 transform hover:scale-105"
                    >
                      <Download className="mr-2 h-4 w-4" />
                      Download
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
                            <p className="font-headline text-lg text-white text-glow">Watch Guide</p>
                        </div>
                    </div>
                </Link>
              </Card>
            </div>
          </div>
        </div>
      </section>

      <section id="tutorials" className="w-full py-20 lg:py-32 bg-background border-t border-primary/20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold font-headline tracking-tight text-glow-accent">
              Tutorials
            </h2>
            <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
              Browse our collection of pro-level tutorials to improve your gameplay.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {tutorials.slice(0, 4).map((tutorial) => (
              <TutorialCard key={tutorial.id} tutorial={tutorial} />
            ))}
          </div>
           <div className="text-center mt-12">
            <Link href="/tutorials" passHref>
              <Button size="lg" variant="outline" className="font-bold border-accent text-accent hover:bg-accent/10 transition-all duration-300">
                View All Tutorials
              </Button>
            </Link>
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
