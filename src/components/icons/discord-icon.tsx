import type { SVGProps } from 'react';

export function DiscordIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.879" />
      <path d="M7 15.5c2.5 2.5 8.5 2.5 11 0" />
      <path d="M8.5 9.5c.69 0 1.25.56 1.25 1.25s-.56 1.25-1.25 1.25S7.25 11.44 7.25 10.75 7.81 9.5 8.5 9.5z" />
      <path d="M15.5 9.5c.69 0 1.25.56 1.25 1.25s-.56 1.25-1.25 1.25-1.25-.56-1.25-1.25.56-1.25 1.25-1.25z" />
    </svg>
  );
}
