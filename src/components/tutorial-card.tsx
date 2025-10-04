'use client';

import type { Tutorial } from '@/lib/data';
import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import { useState, type MouseEvent } from 'react';

type TutorialCardProps = {
  tutorial: Tutorial;
};

export function TutorialCard({ tutorial }: TutorialCardProps) {
  const [rotate, setRotate] = useState({ x: 0, y: 0 });

  const onMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget;
    const { width, height, left, top } = card.getBoundingClientRect();
    const x = e.clientX - left;
    const y = e.clientY - top;
    const rotateX = -10 * ((y - height / 2) / height);
    const rotateY = 10 * ((x - width / 2) / width);
    setRotate({ x: rotateX, y: rotateY });
  };

  const onMouseLeave = () => {
    setRotate({ x: 0, y: 0 });
  };

  const videoUrl = `https://www.youtube.com/watch?v=${tutorial.videoId}`;
  const thumbnailUrl = `https://i.ytimg.com/vi/${tutorial.videoId}/hqdefault.jpg`;

  return (
    <div
      className="group transform-gpu transition-transform duration-300 ease-in-out"
      style={{
        transform: `perspective(1000px) rotateX(${rotate.x}deg) rotateY(${rotate.y}deg)`,
      }}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
    >
      <Card className="card-border-glow h-full bg-slate-500/10 backdrop-blur-sm transition-all duration-300 ease-in-out hover:bg-slate-500/20">
        <CardContent className="p-0">
          <a href={videoUrl} target="_blank" rel="noopener noreferrer">
            <Image
              src={thumbnailUrl}
              alt={tutorial.title}
              width={400}
              height={225}
              className="w-full h-auto object-cover rounded-t-2xl group-hover:opacity-80 transition-opacity"
            />
          </a>
        </CardContent>
        <CardHeader className="p-4 flex-grow">
          <a href={videoUrl} target="_blank" rel="noopener noreferrer">
            <CardTitle className="font-headline text-lg leading-tight line-clamp-2 text-foreground group-hover:text-primary transition-colors">
              {tutorial.title}
            </CardTitle>
          </a>
        </CardHeader>
        <div className="p-4 pt-0">
          <a href={videoUrl} target="_blank" rel="noopener noreferrer">
            <Button
              variant="ghost"
              className="w-full justify-center rounded-full bg-primary/10 text-primary hover:bg-primary/20 hover:text-primary font-bold"
            >
              Watch Tutorial
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </a>
        </div>
      </Card>
    </div>
  );
}
