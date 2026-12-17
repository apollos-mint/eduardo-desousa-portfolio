import React from 'react';

export default function LocaleTemplate({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="page-enter-transition w-full max-w-full">
      {children}
    </div>
  );
}
