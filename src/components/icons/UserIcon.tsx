import type { SVGProps } from "react";

export function UserIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 16 16"
      xmlns="http://www.w3.org/2000/svg"
      fill="currentColor"
      {...props}
    >
      <path d="M8,9C10.469,9 12.5,6.969 12.5,4.5C12.5,2.031 10.469,0 8,0C5.531,0 3.5,2.031 3.5,4.5C3.5,6.969 5.531,9 8,9ZM5.041,10C2.256,10 0,12.256 0,15.041C0,15.572 0.431,16 0.959,16L15.041,16C15.572,16 16,15.569 16,15.041C16,12.256 13.744,10 10.959,10L5.041,10Z" />
    </svg>
  );
}
