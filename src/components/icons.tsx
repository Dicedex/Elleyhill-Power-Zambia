import type { SVGProps } from "react";

export const Icons = {
  logo: (props: SVGProps<SVGSVGElement>) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M12 2L12 8" />
      <path d="M12 16L12 22" />
      <path d="M17 7L19.5 9" />
      <path d="M4.5 9L7 7" />
      <path d="M17 17L19.5 15" />
      <path d="M4.5 15L7 17" />
      <path d="M9 2L15 2" />
      <path d="M9 22L15 22" />
      <path d="M2 15L2 9" />
      <path d="M22 15L22 9" />
      <path d="M8 12.5C8 11.12 8.9 10 10 10H14C15.1 10 16 11.12 16 12.5C16 13.88 15.1 15 14 15H10C8.9 15 8 13.88 8 12.5Z" fill="currentColor"/>
    </svg>
  ),
  spinner: (props: React.SVGProps<SVGSVGElement>) => (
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
      <path d="M21 12a9 9 0 1 1-6.219-8.56" />
    </svg>
  ),
  tiktok: (props: SVGProps<SVGSVGElement>) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M21,2H3A1,1,0,0,0,2,3V21a1,1,0,0,0,1,1H21a1,1,0,0,0,1-1V3A1,1,0,0,0,21,2Zm-3.281,8.7A5.281,5.281,0,0,1,12,13.281V2.041h3.438A.281.281,0,0,1,15.719,2.2V5.7a.281.281,0,0,1-.281.281H12.25v5.031A2.25,2.25,0,1,0,14.5,13.25V9.812a.281.281,0,0,1,.281-.281h2.938A.281.281,0,0,1,18,9.812v.063A5.25,5.25,0,0,1,17.719,10.7Z" />
    </svg>
  ),
};
