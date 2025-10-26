// Fix: Created the Icon component and defined all necessary SVG icons.
import React from 'react';

interface IconProps extends React.SVGProps<SVGSVGElement> {
  name: string;
}

const icons: { [key: string]: React.ReactNode } = {
  logo: <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"></path>,
  etsy: <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zM9 15.5V17h-.5A1.5 1.5 0 017 15.5v-7A1.5 1.5 0 018.5 7H11v2H9v2h2.5a1.5 1.5 0 011.5 1.5v2a1.5 1.5 0 01-1.5 1.5H11v2h-.5a1.5 1.5 0 01-1.5-1.5zm6-7A1.5 1.5 0 0013.5 7H12v10h1.5a1.5 1.5 0 001.5-1.5v-7z" />,
  sparkles: <path d="M9.88 6.12L12 2l2.12 4.12L18 8l-4.12 1.88L12 14l-1.88-4.12L6 8l4.12-1.88zM16.5 14.5L18 10l1.5 4.5L24 16l-4.5 1.5L18 22l-1.5-4.5L12 16l4.5-1.5zM4.5 14.5L6 10l1.5 4.5L12 16l-4.5 1.5L6 22 4.5 17.5 0 16l4.5-1.5z"></path>,
  scissors: <><circle cx="6" cy="6" r="3"></circle><circle cx="6" cy="18" r="3"></circle><path d="M20 4L8.12 15.88M14.47 14.48L20 20M8.12 8.12L12 12"></path></>,
  image: <><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><circle cx="8.5" cy="8.5" r="1.5"></circle><path d="M21 15l-5-5L5 21"></path></>,
  download: <><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></>,
  magic: <><path d="M12 2.69l.94 2.47L15.41 6l-2.47.94L12 9.31l-1.94-2.47L7.59 6l2.47-.94L12 2.69zM5 8l1.41-1.41L5 5.17 3.59 6.59 5 8zm14 0l1.41-1.41L19 5.17 17.59 6.59 19 8zM12 21.31l-1.94-2.47L7.59 18l2.47-.94L12 14.69l1.94 2.47L16.41 18l-2.47.94L12 21.31z"></path></>,
  search: <><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></>,
  chart: <><line x1="12" y1="20" x2="12" y2="10"></line><line x1="18" y1="20" x2="18" y2="4"></line><line x1="6" y1="20" x2="6" y2="16"></line></>,
  text: <><path d="M4 7V5h16v2M12 5v14m-4 0h8"></path></>,
  copy: <><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1"></path></>,
  check: <><polyline points="20 6 9 17 4 12"></polyline></>,
  upload: <><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"></path><polyline points="17 8 12 3 7 8"></polyline><line x1="12" y1="3" x2="12" y2="15"></line></>,
  close: <><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></>,
  video: <><path d="M23 7l-7 5 7 5V7z"></path><rect x="1" y="5" width="15" height="14" rx="2" ry="2"></rect></>,
};

export const Icon: React.FC<IconProps> = ({ name, className = '', ...props }) => {
  return (
    <svg
      className={`h-6 w-6 ${className}`}
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      {icons[name] || <circle cx="12" cy="12" r="10" />}
    </svg>
  );
};
