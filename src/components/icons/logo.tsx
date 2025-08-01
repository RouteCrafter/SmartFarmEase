import type { SVGProps } from "react";

export function Logo(props: SVGProps<SVGSVGElement>) {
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
      <path d="M12 22c-2 0-4.5-1.5-4.5-5 0-2.5 1-4 3-5.5" />
      <path d="M12 22c2 0 4.5-1.5 4.5-5 0-2.5-1-4-3-5.5" />
      <path d="M2 13.5c0-4.5 3-8.5 7-11C12.5 2 16 5.5 16 9.5c0 1.5-1 3.5-3 4.5" />
      <path d="M22 13.5c0-4.5-3-8.5-7-11C11.5 2 8 5.5 8 9.5c0 1.5 1 3.5 3 4.5" />
    </svg>
  );
}
