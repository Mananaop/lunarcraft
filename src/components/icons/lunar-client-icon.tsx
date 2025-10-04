import type { SVGProps } from 'react';

export function LunarClientIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path
        d="M12 2.37C6.68 2.37 2.37 6.68 2.37 12S6.68 21.63 12 21.63 21.63 17.32 21.63 12 17.32 2.37 12 2.37zm0 17.63c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z"
        fillOpacity=".4"
      />
      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z" />
      <path d="M12 4c-4.41 0-8 3.59-8 8s3.59 8 8 8z" />
    </svg>
  );
}
