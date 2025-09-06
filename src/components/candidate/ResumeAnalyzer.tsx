"use client";

import { useState, useMemo } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { UploadCloud, FileText, CheckCircle2, XCircle, Loader2, Wand2 } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Label as RechartsLabel } from 'recharts';
import { useToast } from "@/hooks/use-toast";

const MOCK_ANALYSIS = {
  score: 82,
  matchedSkills: ["React", "TypeScript", "Node.js", "Tailwind CSS", "Next.js", "Prisma"],
  missingSkills: ["GraphQL", "Docker", "Kubernetes", "AWS"],
  extractedInfo: {
    name: "Alex Doe",
    email: "alex.doe@example.com"
  }
};

export default function ResumeAnalyzer() {
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [jobDescription, setJobDescription] = useState("");
  const [analysisResult, setAnalysisResult] = useState<typeof MOCK_ANALYSIS | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      if (file.type === "application/pdf" && file.size < 5 * 1024 * 1024) { // 5MB limit
        setResumeFile(file);
      } else {
        toast({
          variant: "destructive",
          title: "Invalid File",
          description: "Please upload a PDF file smaller than 5MB.",
        });
      }
    }
  };

  const handleAnalyze = () => {
    if (!resumeFile || !jobDescription) {
      toast({
        variant: "destructive",
        title: "Missing Information",
        description: "Please upload a resume and paste a job description.",
      });
      return;
    }
    setIsLoading(true);
    setAnalysisResult(null);
    setTimeout(() => {
      setAnalysisResult(MOCK_ANALYSIS);
      setIsLoading(false);
    }, 2000);
  };
  
  const scoreData = useMemo(() => analysisResult ? [
    { name: 'Score', value: analysisResult.score },
    { name: 'Remaining', value: 100 - analysisResult.score },
  ] : [], [analysisResult]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-7xl mx-auto">
      <Card className="lg:col-span-1">
        <CardHeader>
          <CardTitle className="font-headline text-2xl flex items-center gap-2">
            <Wand2 className="w-6 h-6 text-primary"/>
            Resume Analysis
          </CardTitle>
          <CardDescription>Upload your resume and paste a job description to get your match score.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="resume-upload">Upload Resume (PDF, max 5MB)</Label>
            <div className="relative">
              <Input id="resume-upload" type="file" accept=".pdf" className="hidden" onChange={handleFileChange} />
              <Label htmlFor="resume-upload" className="cursor-pointer">
                <div className="border-2 border-dashed border-border rounded-lg p-8 text-center hover:border-primary transition-colors">
                  <UploadCloud className="mx-auto h-12 w-12 text-muted-foreground" />
                  {resumeFile ? (
                    <div className="mt-4 text-sm font-medium text-foreground flex items-center justify-center gap-2">
                      <FileText className="w-4 h-4" />
                      {resumeFile.name}
                    </div>
                  ) : (
                    <p className="mt-4 text-sm text-muted-foreground">Click to browse or drag & drop your resume here.</p>
                  )}
                </div>
              </Label>
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="job-description">Job Description</Label>
            <Textarea 
              id="job-description" 
              placeholder="Paste the full job description here..." 
              className="min-h-[200px] text-sm"
              value={jobDescription}
              onChange={(e) => setJobDescription(e.target.value)}
            />
          </div>
        </CardContent>
        <CardFooter>
          <Button onClick={handleAnalyze} disabled={isLoading} className="w-full font-bold">
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Analyzing...
              </>
            ) : (
              'Analyze Resume'
            )}
          </Button>
        </CardFooter>
      </Card>
      
      <Card className="lg:col-span-1 flex flex-col">
        <CardHeader>
          <CardTitle className="font-headline text-2xl">Analysis Results</CardTitle>
          <CardDescription>Here's how you match up against the job requirements.</CardDescription>
        </CardHeader>
        <CardContent className="flex-1 flex items-center justify-center">
          {isLoading ? (
            <div className="flex flex-col items-center gap-4 text-muted-foreground">
              <Loader2 className="h-16 w-16 animate-spin text-primary" />
              <p className="font-semibold">Crunching the numbers...</p>
            </div>
          ) : analysisResult ? (
            <div className="w-full space-y-6">
              <div className="flex flex-col items-center gap-4">
                <div className="w-48 h-48">
                   <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie data={scoreData} dataKey="value" innerRadius="70%" outerRadius="100%" startAngle={90} endAngle={450} cornerRadius={50}>
                        <Cell fill="hsl(var(--primary))" />
                        <Cell fill="hsl(var(--muted))" />
                        <RechartsLabel 
                          value={`${analysisResult.score}%`} 
                          position="center" 
                          className="fill-foreground font-headline text-3xl font-bold"
                        />
                      </Pie>
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                <h3 className="text-xl font-bold font-headline text-center">Overall Match Score</h3>
              </div>
              
              <div>
                <h4 className="font-headline text-lg mb-3 flex items-center gap-2"><CheckCircle2 className="w-5 h-5 text-primary" />Matched Skills</h4>
                <div className="flex flex-wrap gap-2">
                  {analysisResult.matchedSkills.map(skill => (
                    <Badge key={skill} variant="outline" className="border-primary/50 text-primary bg-primary/10">{skill}</Badge>
                  ))}
                </div>
              </div>
              <div>
                <h4 className="font-headline text-lg mb-3 flex items-center gap-2"><XCircle className="w-5 h-5 text-accent" />Missing Skills</h4>
                <div className="flex flex-wrap gap-2">
                  {analysisResult.missingSkills.map(skill => (
                    <Badge key={skill} variant="outline" className="border-accent/50 text-accent bg-accent/10">{skill}</Badge>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="text-center text-muted-foreground p-8">
              <p>Your analysis will appear here once you submit your resume and job description.</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
