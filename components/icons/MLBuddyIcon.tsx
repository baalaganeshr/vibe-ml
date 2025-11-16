import React from 'react';

const MLBuddyIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <path
      d="M4 12.92V11.08C4 9.04 5.68 7.37 7.71 7.37H16.29C18.32 7.37 20 9.04 20 11.08V12.92C20 14.96 18.32 16.63 16.29 16.63H7.71C5.68 16.63 4 14.96 4 12.92Z"
      stroke="currentColor"
      strokeWidth="1.5"
    />
    <path
      d="M9.75 7.37V4.5"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeMiterlimit="10"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M14.25 16.63V19.5"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeMiterlimit="10"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export default MLBuddyIcon;