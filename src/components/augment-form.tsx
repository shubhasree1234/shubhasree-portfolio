'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import Image from 'next/image';
import { Bot, Image as ImageIcon, Loader2, Sparkles } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent } from '@/components/ui/card';
import { handleAugmentation } from '@/app/augment/actions';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';
import { Alert, AlertDescription, AlertTitle } from './ui/alert';

const formSchema = z.object({
  photo: z.custom<FileList>().refine(files => files?.length > 0, 'Please upload a profile picture.'),
  backgroundDescription: z.string().min(5, 'Background description must be at least 5 characters.'),
  frameDescription: z.string().min(5, 'Frame description must be at least 5 characters.'),
});

type FormData = z.infer<typeof formSchema>;

export function AugmentForm() {
  const { toast } = useToast();
  const [preview, setPreview] = useState<string | null>(null);
  const [augmentedImage, setAugmentedImage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      backgroundDescription: 'A professional office setting, slightly blurred.',
      frameDescription: 'A thin, elegant silver circular frame.',
    },
  });

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const onSubmit = async (values: FormData) => {
    setIsLoading(true);
    setError(null);
    setAugmentedImage(null);

    const file = values.photo[0];
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onloadend = async () => {
      const photoDataUri = reader.result as string;
      const result = await handleAugmentation({
        photoDataUri,
        backgroundDescription: values.backgroundDescription,
        frameDescription: values.frameDescription,
      });

      setIsLoading(false);
      if (result.success) {
        setAugmentedImage(result.data.augmentedImage);
        toast({
          title: 'Success!',
          description: 'Your image has been augmented.',
        });
      } else {
        setError(result.error);
        toast({
          variant: 'destructive',
          title: 'Uh oh! Something went wrong.',
          description: result.error,
        });
      }
    };
    reader.onerror = () => {
        setIsLoading(false);
        setError("Failed to read file.");
        toast({ variant: 'destructive', title: 'Error', description: 'Could not read the selected file.' });
    }
  };

  return (
    <>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
        <Card>
          <CardContent className="pt-6">
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                  control={form.control}
                  name="photo"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Profile Picture</FormLabel>
                      <FormControl>
                        <Input type="file" accept="image/*" onChange={(e) => { field.onChange(e.target.files); handleFileChange(e); }} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="backgroundDescription"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Background Description</FormLabel>
                      <FormControl>
                        <Textarea placeholder="e.g., a futuristic cityscape at night" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="frameDescription"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Frame Description</FormLabel>
                      <FormControl>
                        <Textarea placeholder="e.g., a thick, ornate golden frame" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button type="submit" disabled={isLoading} className="w-full">
                  {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Sparkles className="mr-2 h-4 w-4" />}
                  Augment Image
                </Button>
              </form>
            </Form>
          </CardContent>
        </Card>
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className='space-y-2'>
              <h3 className='text-center font-semibold'>Original</h3>
              <Card className={cn("aspect-square flex items-center justify-center bg-card/50", !preview && "border-dashed")}>
                {preview ? (
                  <Image src={preview} alt="Preview" width={300} height={300} className="object-contain rounded-md" />
                ) : (
                  <div className='text-muted-foreground flex flex-col items-center gap-2'>
                    <ImageIcon className='w-10 h-10'/>
                    <span>Upload an image to see a preview</span>
                  </div>
                )}
              </Card>
            </div>
            <div className='space-y-2'>
              <h3 className='text-center font-semibold'>Augmented</h3>
              <Card className={cn("aspect-square flex items-center justify-center bg-card/50", !augmentedImage && !isLoading && "border-dashed")}>
                {isLoading && <Loader2 className="h-10 w-10 animate-spin text-primary" />}
                {augmentedImage && !isLoading && (
                  <Image src={augmentedImage} alt="Augmented" width={300} height={300} className="object-contain rounded-md" />
                )}
                {!isLoading && !augmentedImage && (
                    <div className='text-muted-foreground flex flex-col items-center gap-2 text-center p-4'>
                        <Bot className='w-10 h-10'/>
                        <span>Your AI-generated image will appear here</span>
                  </div>
                )}
              </Card>
            </div>
          </div>
            {error && (
                <Alert variant="destructive">
                    <AlertTitle>Generation Failed</AlertTitle>
                    <AlertDescription>{error}</AlertDescription>
                </Alert>
            )}
        </div>
      </div>
    </>
  );
}
