'use client';

import Link from 'next/link';
import { Button } from './ui/button';
import { Sheet, SheetContent, SheetTrigger } from './ui/sheet';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { ChevronDown, Menu } from 'lucide-react';
import { navLinks } from '@/lib/constants';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import Image from 'next/image';

export function SiteHeader() {
  const pathname = usePathname();
  const logoUrl = "https://res.cloudinary.com/display97/image/upload/q_auto,fl_lossy,f_auto/6831/Logo-2021-2022-220831.png";

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-20 items-center">
        <div className="mr-4 hidden md:flex">
          <Link href="/" className="mr-6 flex items-center space-x-2">
            <Image src={logoUrl} alt="Reign Jiu Jitsu Logo" width={80} height={32} className="object-contain" />
            <span className="hidden font-bold sm:inline-block font-headline">
            </span>
          </Link>
          <nav className="flex items-center space-x-6 text-sm font-medium">
            {navLinks.map((link) =>
              link.subLinks ? (
                <DropdownMenu key={link.label}>
                  <DropdownMenuTrigger className="flex items-center gap-1 transition-colors hover:text-primary focus:outline-none data-[state=open]:text-primary">
                    {link.label}
                    <ChevronDown className="h-4 w-4" />
                  </DropdownMenuTrigger>
                  <DropdownMenuContent>
                    {link.subLinks.map((subLink) => (
                      <DropdownMenuItem key={subLink.href} asChild>
                        <Link href={subLink.href}>{subLink.label}</Link>
                      </DropdownMenuItem>
                    ))}
                  </DropdownMenuContent>
                </DropdownMenu>
              ) : (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    'transition-colors hover:text-primary',
                    pathname === link.href
                      ? 'text-foreground'
                      : 'text-muted-foreground'
                  )}
                >
                  {link.label}
                </Link>
              )
            )}
          </nav>
        </div>
        <div className="flex flex-1 items-center justify-between space-x-2 md:justify-end">
          <div className="w-full flex-1 md:w-auto md:flex-none">
            {/* Mobile Nav */}
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="md:hidden">
                  <Menu className="h-5 w-5" />
                  <span className="sr-only">Toggle Menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="left">
                <Link href="/" className="mr-6 flex items-center space-x-2">
                  <Image src={logoUrl} alt="Reign Jiu Jitsu Logo" width={80} height={32} className="object-contain"/>
                </Link>
                <div className="mt-6 flex flex-col space-y-4">
                  {navLinks.map((link) => (
                     <div key={link.label || link.href}>
                      {link.subLinks ? (
                        <div className="flex flex-col space-y-2">
                           <p className="text-lg font-semibold">{link.label}</p>
                           {link.subLinks.map(sublink => (
                             <Link
                             key={sublink.href}
                             href={sublink.href}
                             className="text-muted-foreground ml-4"
                           >
                             {sublink.label}
                           </Link>
                           ))}
                        </div>
                      ) : (
                        <Link
                        key={link.href}
                        href={link.href}
                        className={cn(
                          'text-lg',
                          pathname === link.href
                            ? 'text-foreground'
                            : 'text-muted-foreground'
                        )}
                      >
                        {link.label}
                      </Link>
                      )}
                     </div>
                  ))}
                </div>
              </SheetContent>
            </Sheet>
            <Link href="/" className="flex items-center space-x-2 md:hidden">
              <Image src={logoUrl} alt="Reign Jiu Jitsu Logo" width={80} height={32} className="object-contain" />
            </Link>
          </div>
          <nav className="flex items-center">
            <Button asChild>
              <Link href="/book-trial">Book Your Trial Class</Link>
            </Button>
          </nav>
        </div>
      </div>
    </header>
  );
}
