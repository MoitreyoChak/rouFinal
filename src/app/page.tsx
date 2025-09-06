import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { User, Briefcase } from 'lucide-react';

export default function Home() {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen p-4 sm:p-6 md:p-8 bg-background">
      <div className="text-center mb-12">
        <h1 className="font-headline text-5xl md:text-7xl font-bold text-primary tracking-tight">
          ResuMatch
        </h1>
        <p className="mt-4 text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
          Elevate your hiring process. Instantly match resumes to job descriptions and find the perfect candidate, faster.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-4xl">
        <Card className="transform hover:scale-105 transition-transform duration-300 ease-in-out shadow-lg hover:shadow-2xl">
          <CardHeader className="items-center text-center">
            <div className="p-4 bg-primary/10 rounded-full mb-4">
              <User className="w-10 h-10 text-primary" />
            </div>
            <CardTitle className="font-headline text-2xl">For Candidates</CardTitle>
            <CardDescription className="text-base">
              See how your resume stacks up against your dream job. Get instant feedback and improve your chances.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex justify-center">
            <Button asChild size="lg" className="font-bold">
              <Link href="/candidate/dashboard">Analyze My Resume</Link>
            </Button>
          </CardContent>
        </Card>

        <Card className="transform hover:scale-105 transition-transform duration-300 ease-in-out shadow-lg hover:shadow-2xl">
          <CardHeader className="items-center text-center">
            <div className="p-4 bg-primary/10 rounded-full mb-4">
              <Briefcase className="w-10 h-10 text-primary" />
            </div>
            <CardTitle className="font-headline text-2xl">For Recruiters</CardTitle>
            <CardDescription className="text-base">
              Streamline your workflow. Automatically score and rank candidates to find the best fit for your roles.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex justify-center">
            <Button asChild size="lg" className="font-bold">
              <Link href="/recruiter/dashboard">Go to Dashboard</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
      <footer className="mt-16 text-center text-muted-foreground text-sm">
        <p>&copy; {new Date().getFullYear()} ResuMatch. All rights reserved.</p>
      </footer>
    </main>
  );
}
