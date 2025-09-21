'use client';

import { useEffect, useState, useTransition } from 'react';
import { useFormState } from 'react-dom';
import { getTextToSpeechAction, TextToSpeechState } from '@/lib/actions';
import { useToast } from '@/hooks/use-toast';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Loader2, Play, Volume2 } from 'lucide-react';

const voices = {
  english: [
    { name: 'Echo', id: 'Echo' },
    { name: 'Fable', id: 'Fable' },
    { name: 'Onyx', id: 'Onyx' },
    { name: 'Nova', id: 'Nova' },
    { name: 'Shimmer', id: 'Shimmer' },
  ],
  hindi: [
    { name: 'Ananya', id: 'hi-IN-Standard-A' },
    { name: 'Advik', id: 'hi-IN-Standard-B' },
    { name: 'Anika', id: 'hi-IN-Wavenet-A' },
    { name: 'Aarav', id: 'hi-IN-Wavenet-B' },
  ],
};

export function LessonAudioPlayer({ lessonText }: { lessonText: string }) {
  const { toast } = useToast();
  const [isPending, startTransition] = useTransition();

  const initialState: TextToSpeechState = {};
  const [state, formAction] = useFormState(getTextToSpeechAction, initialState);

  const [language, setLanguage] = useState<'english' | 'hindi'>('english');
  const [voice, setVoice] = useState(voices.english[0].id);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);

  useEffect(() => {
    if (state?.error) {
      toast({
        variant: 'destructive',
        title: 'Error generating audio',
        description: state.error,
      });
    }
    if (state?.audio) {
      setAudioUrl(state.audio);
    }
  }, [state, toast]);

  const handleLanguageChange = (value: 'english' | 'hindi') => {
    setLanguage(value);
    setVoice(voices[value][0].id);
    setAudioUrl(null);
  };
  
  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    startTransition(() => {
       formAction(formData);
    });
  }

  return (
    <Card>
      <CardContent className="p-6">
        <form onSubmit={handleSubmit} className="space-y-4">
          <input type="hidden" name="text" value={lessonText} />
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="space-y-2">
              <Label htmlFor="language">Language</Label>
              <Select
                name="language"
                value={language}
                onValueChange={handleLanguageChange}
              >
                <SelectTrigger id="language">
                  <SelectValue placeholder="Select language" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="english">English</SelectItem>
                  <SelectItem value="hindi">Hindi</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="voice">Voice</Label>
              <Select name="voice" value={voice} onValueChange={setVoice}>
                <SelectTrigger id="voice">
                  <SelectValue placeholder="Select voice" />
                </SelectTrigger>
                <SelectContent>
                  {voices[language].map((v) => (
                    <SelectItem key={v.id} value={v.id}>
                      {v.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2 self-end">
              <Button type="submit" disabled={isPending} className="w-full">
                {isPending ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Generating...
                  </>
                ) : (
                  <>
                    <Volume2 className="mr-2 h-4 w-4" />
                    Generate Audio
                  </>
                )}
              </Button>
            </div>
          </div>
        </form>

        {audioUrl && (
          <div className="mt-6">
            <audio controls src={audioUrl} className="w-full">
              Your browser does not support the audio element.
            </audio>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
