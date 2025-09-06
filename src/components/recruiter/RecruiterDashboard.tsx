"use client";

import { useState } from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { PlusCircle, Check, X, FileText, Loader2 } from "lucide-react";

type Candidate = {
  id: string;
  name: string;
  email: string;
  score: number;
  matches: string[];
  status: 'new' | 'shortlisted' | 'rejected';
};

const MOCK_CANDIDATES: Record<string, Candidate[]> = {
  'swe': [
    { id: '1', name: 'Elena Rodriguez', email: 'elena.r@example.com', score: 95, matches: ['React', 'Node.js', 'TypeScript'], status: 'new' },
    { id: '2', name: 'Ben Carter', email: 'ben.c@example.com', score: 88, matches: ['React', 'Next.js', 'Tailwind CSS'], status: 'shortlisted' },
    { id: '3', name: 'Aisha Khan', email: 'aisha.k@example.com', score: 82, matches: ['React', 'TypeScript', 'Prisma'], status: 'new' },
    { id: '4', name: 'Marcus Chen', email: 'marcus.c@example.com', score: 76, matches: ['Node.js', 'AWS'], status: 'rejected' },
    { id: '5', name: 'Sophie Dubois', email: 'sophie.d@example.com', score: 71, matches: ['React', 'GraphQL'], status: 'new' },
  ],
  'pm': [
     { id: '6', name: 'James Wilson', email: 'james.w@example.com', score: 91, matches: ['Agile', 'JIRA', 'Roadmapping'], status: 'new' },
     { id: '7', name: 'Priya Patel', email: 'priya.p@example.com', score: 85, matches: ['Agile', 'User Research'], status: 'shortlisted' },
  ]
};

const MOCK_JOBS = [
    { id: 'swe', title: 'Software Engineer' },
    { id: 'pm', title: 'Product Manager' },
    { id: 'designer', title: 'UX/UI Designer' }
];

export default function RecruiterDashboard() {
  const [candidates, setCandidates] = useState(MOCK_CANDIDATES);
  const [isLoading, setIsLoading] = useState(false);
  const [isDialogOpen, setDialogOpen] = useState(false);

  const handleStatusChange = (jobId: string, candidateId: string, status: Candidate['status']) => {
    setCandidates(prev => ({
      ...prev,
      [jobId]: prev[jobId].map(c => c.id === candidateId ? { ...c, status } : c)
    }));
  };

  const handlePostJob = () => {
    setIsLoading(true);
    setTimeout(() => {
        setIsLoading(false);
        setDialogOpen(false);
    }, 1500);
  }

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-headline text-3xl font-bold">Candidate Overview</h1>
          <p className="text-muted-foreground">Manage job postings and review applicants.</p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button className="font-bold">
              <PlusCircle className="mr-2 h-4 w-4" />
              Post New Job
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[625px]">
            <DialogHeader>
              <DialogTitle className="font-headline text-2xl">Create New Job Posting</DialogTitle>
              <DialogDescription>
                Fill in the details for the new role. Our AI will use this to score candidates.
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="job-title" className="text-right">Job Title</Label>
                <Input id="job-title" placeholder="e.g., Senior Software Engineer" className="col-span-3" />
              </div>
              <div className="grid grid-cols-4 items-start gap-4">
                <Label htmlFor="job-description" className="text-right pt-2">Description</Label>
                <Textarea id="job-description" placeholder="Paste the full job description here" className="col-span-3 min-h-32" />
              </div>
              <div className="grid grid-cols-4 items-start gap-4">
                <Label htmlFor="job-skills" className="text-right pt-2">Key Skills</Label>
                <Textarea id="job-skills" placeholder="e.g., React, Node.js, TypeScript (comma-separated)" className="col-span-3" />
              </div>
            </div>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setDialogOpen(false)}>Cancel</Button>
              <Button type="submit" onClick={handlePostJob} disabled={isLoading}>
                {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Post Job
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      <Tabs defaultValue="swe" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
            {MOCK_JOBS.map(job => (
                 <TabsTrigger key={job.id} value={job.id}>{job.title}</TabsTrigger>
            ))}
        </TabsList>

        {MOCK_JOBS.map(job => (
            <TabsContent key={job.id} value={job.id}>
                 <Card>
                    <CardHeader>
                        <CardTitle className="font-headline">{job.title} Applicants</CardTitle>
                        <CardDescription>
                            {candidates[job.id]?.length || 0} candidates found. Ranked by match score.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Table>
                        <TableHeader>
                            <TableRow>
                            <TableHead className="w-[250px]">Candidate</TableHead>
                            <TableHead className="text-center">Score</TableHead>
                            <TableHead>Key Matches</TableHead>
                            <TableHead className="text-center">Status</TableHead>
                            <TableHead className="text-right">Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {candidates[job.id]?.sort((a,b) => b.score - a.score).map((candidate) => (
                            <TableRow key={candidate.id} className={candidate.status === 'rejected' ? 'bg-muted/50' : ''}>
                                <TableCell>
                                <div className="font-medium">{candidate.name}</div>
                                <div className="text-sm text-muted-foreground">{candidate.email}</div>
                                </TableCell>
                                <TableCell className="text-center">
                                    <Badge variant={candidate.score > 85 ? "default" : candidate.score > 75 ? "secondary" : "outline"}>
                                        {candidate.score}%
                                    </Badge>
                                </TableCell>
                                <TableCell>
                                    <div className="flex flex-wrap gap-1">
                                        {candidate.matches.map(match => (
                                            <Badge key={match} variant="outline">{match}</Badge>
                                        ))}
                                    </div>
                                </TableCell>
                                <TableCell className="text-center">
                                    <Badge variant={
                                        candidate.status === 'shortlisted' ? 'default' : 
                                        candidate.status === 'rejected' ? 'destructive' : 'outline'}
                                        className="capitalize"
                                    >
                                        {candidate.status}
                                    </Badge>
                                </TableCell>
                                <TableCell className="text-right">
                                <div className="flex justify-end gap-2">
                                    <Button variant="ghost" size="icon" className="h-8 w-8">
                                        <FileText className="h-4 w-4" />
                                        <span className="sr-only">View Resume</span>
                                    </Button>
                                    <Button 
                                        variant="outline"
                                        size="icon" 
                                        className="h-8 w-8 border-primary/50 text-primary hover:bg-primary/10" 
                                        onClick={() => handleStatusChange(job.id, candidate.id, 'shortlisted')}
                                        disabled={candidate.status !== 'new'}
                                    >
                                        <Check className="h-4 w-4" />
                                        <span className="sr-only">Shortlist</span>
                                    </Button>
                                    <Button 
                                        variant="outline"
                                        size="icon" 
                                        className="h-8 w-8 border-destructive/50 text-destructive hover:bg-destructive/10" 
                                        onClick={() => handleStatusChange(job.id, candidate.id, 'rejected')}
                                        disabled={candidate.status !== 'new'}
                                    >
                                        <X className="h-4 w-4" />
                                        <span className="sr-only">Reject</span>
                                    </Button>
                                </div>
                                </TableCell>
                            </TableRow>
                            ))}
                        </TableBody>
                        </Table>
                         {(candidates[job.id]?.length || 0) === 0 && (
                            <div className="text-center py-12 text-muted-foreground">
                                No applicants for this position yet.
                            </div>
                        )}
                    </CardContent>
                </Card>
            </TabsContent>
        ))}

      </Tabs>
    </div>
  );
}
