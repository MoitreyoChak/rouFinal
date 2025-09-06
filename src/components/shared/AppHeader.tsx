import Link from 'next/link';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { LayoutGrid, LogOut, User } from 'lucide-react';

export default function AppHeader({ role }: { role: 'candidate' | 'recruiter' }) {
  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b bg-background/80 px-4 backdrop-blur-sm sm:px-6">
      <Link href="/" className="flex items-center gap-2">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-6 w-6 text-primary"
        >
          <path d="M4 7V4h16v3" />
          <path d="M9 20h6" />
          <path d="M12 7v13" />
          <path d="m15 15-3-3-3 3" />
        </svg>
        <span className="font-headline text-xl font-bold text-primary">ResuMatch</span>
      </Link>
      <div className="flex items-center gap-4">
        <p className="text-sm text-muted-foreground hidden sm:block">
          Logged in as <span className="font-semibold text-foreground capitalize">{role}</span>
        </p>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="relative h-9 w-9 rounded-full">
              <Avatar className="h-9 w-9">
                <AvatarImage src={`https://picsum.photos/40/40?random=${role === 'candidate' ? 1 : 2}`} alt="User" />
                <AvatarFallback>
                  {role === 'candidate' ? 'C' : 'R'}
                </AvatarFallback>
              </Avatar>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-56" align="end" forceMount>
            <DropdownMenuLabel className="font-normal">
              <div className="flex flex-col space-y-1">
                <p className="text-sm font-medium leading-none">
                  {role === 'candidate' ? 'Alex Doe' : 'Jane Smith'}
                </p>
                <p className="text-xs leading-none text-muted-foreground">
                  {role === 'candidate' ? 'alex.doe@email.com' : 'jane.smith@email.com'}
                </p>
              </div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem>
              <User className="mr-2 h-4 w-4" />
              <span>Profile</span>
            </DropdownMenuItem>
            <DropdownMenuItem asChild>
               <Link href={role === 'candidate' ? '/recruiter/dashboard' : '/candidate/dashboard'}>
                <LayoutGrid className="mr-2 h-4 w-4" />
                <span>Switch to {role === 'candidate' ? 'Recruiter' : 'Candidate'}</span>
              </Link>
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem>
              <LogOut className="mr-2 h-4 w-4" />
              <span>Log out</span>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
