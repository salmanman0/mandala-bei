"use client";
import AosProvider from './AosProvider';

export default function Banner({ children }) {
  return (
    <AosProvider>
      <div className="w-full bg-warm-charcoal flex px-6 sm:px-10 md:px-16 lg:px-20 py-14 md:py-20">
        {children}
      </div>
    </AosProvider>
  );
}