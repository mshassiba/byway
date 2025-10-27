import React from 'react';
import AppLogoIcon from '@/components/app-logo-icon';
import Navbar from '@/features/Navbar';
import { home } from '@/routes';
import { type SharedData } from '@/types';
import { Link, usePage } from '@inertiajs/react';
import { type PropsWithChildren } from 'react';

interface CustomAuthSplitLayoutProps {
  title?: string;
  description?: string;
  imageSrc: string; // path to right side image
  imageOnRight?: boolean; // if true, image appears on right; default true
}

export default function CustomAuthSplitLayout({
  children,
  title,
  description,
  imageSrc,
  imageOnRight = true,
}: PropsWithChildren<CustomAuthSplitLayoutProps>) {
  const { name, quote } = usePage<SharedData>().props;

  return (
    <div className="flex h-screen flex-col overflow-hidden">
      {/* Navbar fixed at top */}
      <div className="fixed top-0 left-0 z-50 w-full">
        <Navbar className="border-b-2 bg-white" />
      </div>

      {/* Spacer for navbar height */}
      <div className="h-[64px]" />

      {/* Main content */}
      <div className="flex flex-1 overflow-hidden">
        {/* Left / Right: Form */}
        <div
          className={`flex w-full flex-col justify-center px-8 md:px-20 lg:w-[55%] ${
            imageOnRight ? '' : 'order-2'
          }`}
        >
          <div className="flex w-full flex-1 items-center justify-center">
            <div className="w-full max-w-md">
              <div className="flex flex-col items-center gap-4">
                <Link
                  href={home()}
                  className="flex items-center gap-2 lg:hidden"
                >
                  <AppLogoIcon className="h-10 w-10 fill-current text-black sm:h-12" />
                  {name}
                </Link>
                {title && <h1 className="text-2xl font-semibold">{title}</h1>}
                {description && (
                  <p className="text-sm text-muted-foreground">{description}</p>
                )}
                {children}
              </div>
            </div>
          </div>
        </div>

        {/* Left / Right: Image */}
        <div
          className={`relative hidden lg:flex w-[45%] h-full ${
            imageOnRight ? '' : 'order-1'
          }`}
        >
          <img
            src={imageSrc}
            alt="Auth Side"
            className="h-full w-full object-cover"
          />
        </div>

        {/* Optional left-side quote section for larger screens */}
        {/* {quote && (
          <div className="relative hidden lg:flex h-full flex-col bg-muted p-10 text-white dark:border-r">
            <div className="absolute inset-0 bg-zinc-900" />
            <Link
              href={home()}
              className="relative z-20 flex items-center text-lg font-medium mb-auto"
            >
              <AppLogoIcon className="mr-2 size-8 fill-current text-white" />
              {name}
            </Link>
            <div className="relative z-20 mt-auto">
              <blockquote className="space-y-2">
                <p className="text-lg">&ldquo;{quote.message}&rdquo;</p>
                <footer className="text-sm text-neutral-300">{quote.author}</footer>
              </blockquote>
            </div>
          </div>
        )} */}
      </div>
    </div>
  );
}
