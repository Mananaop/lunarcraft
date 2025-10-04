
'use client';

import { lunarClientManager } from '@/lib/data';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Download, Youtube, Search } from 'lucide-react';
import Link from 'next/link';
import { LunarClientIcon } from '@/components/icons/lunar-client-icon';
import { Input } from '@/components/ui/input';
import { useState } from 'react';

export default function DownloadsPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const thumbnailUrl = `https://i.ytimg.com/vi/${lunarClientManager.videoId}/hqdefault.jpg`;

  const downloads = [lunarClientManager];

  const filteredDownloads = downloads.filter((download) =>
    download.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="container mx-auto px-4 py-12 sm:px-6 lg:px-8">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold font-headline tracking-tight">
          Downloads
        </h1>
        <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
          Essential tools and clients to enhance your gaming experience.
        </p>
      </div>

      <div className="mb-8 max-w-lg mx-auto">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input
                type="search"
                placeholder="Search for downloads..."
                className="w-full pl-10 bg-background/50"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
      </div>

      <div className="flex justify-center">
        {filteredDownloads.length > 0 ? (
          filteredDownloads.map((download) => (
            <Card key={download.title} className="w-full max-w-4xl bg-slate-500/10 backdrop-blur-sm card-border-glow overflow-hidden">
            <div className="md:flex">
                <div className="md:w-1/3 bg-primary/5 flex items-center justify-center p-8">
                <LunarClientIcon className="w-32 h-32 text-primary" />
                </div>
                <div className="md:w-2/3 p-8 flex flex-col justify-between">
                <div>
                    <CardHeader className="p-0 mb-4">
                    <CardTitle className="font-headline text-3xl">
                        {download.title}
                    </CardTitle>
                    </CardHeader>
                    <CardContent className="p-0">
                    <p className="text-muted-foreground mb-6">
                        The essential tool for Lunar Client users. Manage your client with ease.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4">
                        <Link href={download.downloadUrl} className="flex-1" passHref>
                            <Button className="w-full font-bold bg-primary text-primary-foreground hover:bg-primary/80 transition-all duration-300 transform hover:scale-105">
                            <Download className="mr-2 h-5 w-5" />
                            Download Now
                            </Button>
                        </Link>
                        <Link href={`https://youtu.be/${download.videoId}`} target="_blank" rel="noopener noreferrer" className="flex-1" passHref>
                            <Button variant="outline" className="w-full font-bold border-accent text-accent hover:bg-accent/10 transition-all duration-300">
                            <Youtube className="mr-2 h-5 w-5" />
                            Watch Guide
                            </Button>
                        </Link>
                    </div>
                    </CardContent>
                </div>
                </div>
            </div>
            <Link href={`https://youtu.be/${download.videoId}`} target="_blank" rel="noopener noreferrer" className="block group">
                <div className="relative">
                    <Image
                    src={`https://i.ytimg.com/vi/${download.videoId}/hqdefault.jpg`}
                    alt={`${download.title} Guide`}
                    width={1280}
                    height={720}
                    className="w-full h-auto object-cover opacity-70 group-hover:opacity-100 transition-opacity"
                    />
                    <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <p className="font-headline text-2xl text-white text-glow">Watch the Setup Guide</p>
                    </div>
                </div>
            </Link>
            </Card>
          ))
        ) : (
            <p className="text-muted-foreground">No downloads found.</p>
        )}
      </div>
    </div>
  );
}
