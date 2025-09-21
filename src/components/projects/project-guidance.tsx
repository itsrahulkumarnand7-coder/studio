'use client';

import { useFormState, useFormStatus } from 'react-dom';
import { getProjectGuidanceAction, type GuidanceState } from '@/lib/actions';
import type { MiniProject } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Bot, Code, Info, Loader2 } from 'lucide-react';
import { useEffect } from 'react';
import { useToast } from '@/hooks/use-toast';

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full sm:w-auto">
      {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          Generating...
        </>
      ) : (
        <>
          <Bot className="mr-2 h-4 w-4" />
          Get AI Guidance
        </>
      )}
    </Button>
  );
}

export function ProjectGuidance({ project }: { project: MiniProject }) {
  const initialState: GuidanceState = { guidance: '', codeSnippet: '' };
  const [state, formAction] = useFormState(getProjectGuidanceAction, initialState);
  const { toast } = useToast();

  useEffect(() => {
    if (state.error) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: state.error,
      });
    }
  }, [state.error, toast]);

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Need a hint?</CardTitle>
        </CardHeader>
        <CardContent>
          <form action={formAction} className="space-y-4">
            <input type="hidden" name="projectDescription" value={project.details} />
            <p className="text-sm text-muted-foreground">
              If you&apos;re stuck, our AI assistant can provide guidance and a relevant code snippet based on your past work.
            </p>
            <SubmitButton />
          </form>
        </CardContent>
      </Card>

      {state.guidance && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Info className="h-5 w-5 text-primary" />
              AI Guidance
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="whitespace-pre-wrap leading-relaxed">{state.guidance}</p>
          </CardContent>
        </Card>
      )}

      {state.codeSnippet && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Code className="h-5 w-5 text-primary" />
              Code Snippet
            </CardTitle>
          </CardHeader>
          <CardContent>
            <pre className="bg-muted rounded-md p-4 overflow-x-auto">
              <code className="font-code text-sm">{state.codeSnippet}</code>
            </pre>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
