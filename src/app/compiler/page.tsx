'use client';

import { useState } from 'react';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { PlayCircle, Terminal } from 'lucide-react';

const defaultCode = `public class HelloWorld {
    public static void main(String[] args) {
        System.out.println("Hello, JavaLearner!");
    }
}`;

export default function CompilerPage() {
  const [code, setCode] = useState(defaultCode);
  const [output, setOutput] = useState('');
  const [isRunning, setIsRunning] = useState(false);

  const handleRunCode = () => {
    setIsRunning(true);
    setOutput('Compiling and running...');
    setTimeout(() => {
      // Simulate compilation and execution
      if (code.includes('System.out.println("Hello, JavaLearner!");')) {
        setOutput('Hello, JavaLearner!');
      } else if (code.trim() === '') {
        setOutput('Error: No code to execute.');
      } else {
        setOutput('Execution finished with no printable output.');
      }
      setIsRunning(false);
    }, 1500);
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight font-headline">Interactive Compiler</h1>
        <p className="text-muted-foreground">Write and run Java code directly in your browser.</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Java Code Editor</CardTitle>
        </CardHeader>
        <CardContent>
          <Textarea
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder="public class Main { ... }"
            className="font-code h-64 bg-background"
          />
        </CardContent>
        <CardFooter>
          <Button onClick={handleRunCode} disabled={isRunning}>
            <PlayCircle className="mr-2 h-4 w-4" />
            {isRunning ? 'Running...' : 'Run Code'}
          </Button>
        </CardFooter>
      </Card>

      {output && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Terminal className="h-5 w-5" />
              Output
            </CardTitle>
          </CardHeader>
          <CardContent>
            <pre className="bg-muted rounded-md p-4 overflow-x-auto">
              <code className="font-code text-sm text-muted-foreground">{output}</code>
            </pre>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
