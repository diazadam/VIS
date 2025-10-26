// FIX: Import React to make the JSX namespace available.
import React from 'react';

type IconName = 'logo' | 'sparkles' | 'scissors' | 'magic' | 'search' | 'chart' | 'text' | 'image' | 'upload' | 'copy' | 'check' | 'close' | 'download' | 'etsy';

interface IconProps extends React.SVGProps<SVGSVGElement> {
  name: IconName;
}

export const Icon: React.FC<IconProps> = ({ name, ...props }) => {
  const icons: Record<IconName, JSX.Element> = {
    etsy: (
      <svg {...props} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M13.49 15.118c-.914 0-1.63.18-2.148.539-.518.359-.778.9-.778 1.623 0 .75.26 1.314.778 1.691.518.377 1.234.566 2.148.566.862 0 1.554-.189 2.072-.566.518-.377.778-.941.778-1.691 0-.722-.26-1.264-.778-1.623-.518-.359-1.21-.539-2.072-.539zm-3.324-5.26c-.636 0-1.145.163-1.523.487-.377.325-.566.78-.566 1.364 0 .584.189 1.049.566 1.39.377.342 1.022.513 1.93.513h.539V9.858h-.41zm6.648 0c-.636 0-1.145.163-1.523.487-.377.325-.566.78-.566 1.364 0 .584.189 1.049.566 1.39.377.342 1.022.513 1.93.513h.539V9.858h-.41zM24 6.204h-4.257v-.942c0-.558-.08-.98-.239-1.264-.16-.284-.46-.426-.903-.426h-3.117v4.821h-3.411V3.572H8.955c-.443 0-.742.142-.903.426-.16.284-.239.706-.239 1.264v.942H0v3.41h3.702v.265c0 .778.073 1.434.218 1.967.145.533.396.992.753 1.378.358.386.79.679 1.297.88.507.2 1.06.301 1.659.301.518 0 .97-.08 1.356-.239.386-.16.68-.403.88-.73h.052c.451.545 1.054.818 1.81.818.41 0 .79-.08 1.145-.239s.642-.392.862-.704h.051c.33.45.772.787 1.328.998.558.226 1.159.34 1.802.34.624 0 1.2-.107 1.73-.321.53-.213.98-.513 1.349-.898.37-.386.64-.845.81-1.378.17-.533.255-1.189.255-1.967v-.265H24V6.204z" />
      </svg>
    ),
    logo: (
      <svg {...props} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5-10-5-10 5zM12 13.5l-10-5v7l10 5 10-5v-7l-10 5z" />
      </svg>
    ),
    sparkles: (
      <svg {...props} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
      </svg>
    ),
    scissors: (
       <svg {...props} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M14.412 5.588L15.828 7 8.242 14.586 6.828 16m7.584-10.412a2 2 0 112.828 2.828L12 12m0 0L8.242 8.242a2 2 0 10-2.828 2.828L12 12m0 0l3.758 3.758a2 2 0 102.828-2.828L12 12zm0 0l-3.758-3.758a2 2 0 10-2.828 2.828L12 12z" />
      </svg>
    ),
    magic: (
        <svg {...props} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
        </svg>
    ),
    search: (
        <svg {...props} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
    ),
    chart: (
      <svg {...props} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    ),
    text: (
      <svg {...props} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h7" />
      </svg>
    ),
    image: (
      <svg {...props} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg>
    ),
    upload: (
      <svg {...props} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
      </svg>
    ),
    copy: (
      <svg {...props} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
      </svg>
    ),
    check: (
      <svg {...props} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
      </svg>
    ),
    close: (
      <svg {...props} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
      </svg>
    ),
    download: (
      <svg {...props} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3" />
      </svg>
    )
  };

  return icons[name] || <div />;
};
