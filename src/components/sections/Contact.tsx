import { useState, type FormEvent } from 'react';
import { z } from 'zod';
import { ArrowUpRight, Mail, MessageCircle, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { db } from "@/lib/firebase";

export const contactTopics = ['Mobile app', 'Website or web app', 'Automation', 'Integration', 'AI', 'Not sure yet'] as const;

export const contactSubmissionSchema = z.object({
  name: z.string().trim().min(1, 'Please enter your name.').max(100),
  email: z.string().trim().email('Please enter a valid email address.').max(254),
  company: z.string().trim().max(120),
  topic: z.enum(contactTopics),
  message: z.string().trim().min(10, 'Please tell us a little more about the project.').max(2000),
});

const fieldClass = 'h-11 rounded-none border-secondary-foreground/30 bg-transparent text-secondary-foreground placeholder:text-secondary-foreground/45 focus-visible:ring-primary';

export const Contact = () => {
  const [selectedTopic, setSelectedTopic] = useState<(typeof contactTopics)[number]>(contactTopics[0]);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
      event.preventDefault();
  
      if (isSubmitting) return;
  
      setIsSubmitting(true);
  
      const form = event.currentTarget;

      const values = new FormData(form);

      const parsed = contactSubmissionSchema.safeParse({
      name: values.get('name'),
      email: values.get('email'),
      company: values.get('company') ?? '',
      topic: selectedTopic,
      message: values.get('message'),
    });

    if (!parsed.success) {
      setSubmitError(parsed.error.issues[0]?.message ?? 'Please check the details and try again.');
      return;
    }
  
      const name = parsed.data.name;
      const email = parsed.data.email;
      const company = parsed.data.company;
      const message = parsed.data.message;
      const topic = parsed.data.topic;
  
      // --- Basic validation ---
      if (!name || !email || !message) {
        alert("Please fill in all required fields.");
        return;
      }
  
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        alert("Please enter a valid email address.");
        return;
      }
  
      if (message.length < 10) {
        alert("Please provide more details about your project.");
        return;
      }
  
      try {
        await addDoc(collection(db, "contacts"), {
          name,
          email,
          company: company || "",
          topic,
          message,
          createdAt: serverTimestamp(),
        });
  
        // Clear form after successful submission
        form.reset();
  
        setIsSubmitted(true);
        setSelectedTopic(contactTopics[0]);
        setIsSubmitting(false);
      } catch (error) {
        console.error("Error submitting form:", error);
        alert("Something went wrong. Please try again.");
      }
    };

  return (
    <section id="contact" aria-labelledby="contact-title" className="scroll-mt-16 bg-secondary py-16 text-secondary-foreground sm:py-20 lg:py-24">
      <div className="container-wide grid gap-12 lg:grid-cols-[.9fr_1.1fr] lg:gap-20">
        <div className="flex flex-col">
          <div>
            <p className="micro-label mb-4 text-secondary-foreground/55">Start a conversation</p>
            <h2 id="contact-title" className="max-w-lg font-display text-4xl font-bold leading-[1.03] sm:text-5xl">
              Have a challenge worth solving or an idea worth building?
            </h2>
            <p className="mt-5 max-w-md leading-7 text-secondary-foreground/70">
              Tell us a little about it. You don’t need a specification — a description of the problem is enough to start. We reply within two working days.
            </p>
          </div>

          <div className="mt-10 border-t border-secondary-foreground/20">
            <a href="mailto:info@digitalskies-tech.com" className="flex items-center justify-between gap-4 border-b border-secondary-foreground/20 py-4 text-sm transition-colors hover:text-primary">
              <span className="micro-label text-secondary-foreground/55">Email</span>
              <span className="inline-flex items-center gap-2">info@digitalskies-tech.com <Mail aria-hidden="true" className="h-4 w-4" /></span>
            </a>
            <a href="tel:+254729993774" className="flex items-center justify-between gap-4 border-b border-secondary-foreground/20 py-4 text-sm transition-colors hover:text-primary">
              <span className="micro-label text-secondary-foreground/55">Call</span>
              <span className="inline-flex items-center gap-2">+254 729 993774 <Phone aria-hidden="true" className="h-4 w-4" /></span>
            </a>
            <a href="https://wa.me/254729993774" target="_blank" rel="noreferrer" className="flex items-center justify-between gap-4 border-b border-secondary-foreground/20 py-4 text-sm transition-colors hover:text-primary">
              <span className="micro-label text-secondary-foreground/55">WhatsApp</span>
              <span className="inline-flex items-center gap-2">+254 729 993774 <MessageCircle aria-hidden="true" className="h-4 w-4" /></span>
            </a>
          </div>
        </div>

        <div>
          {isSubmitted ? (
            <div role="status" className="flex min-h-[420px] flex-col justify-center border-t border-primary pt-6">
              <p className="micro-label mb-4 text-primary">Message received</p>
              <h3 className="font-display text-3xl font-bold sm:text-4xl">Thanks for reaching out.</h3>
              <p className="mt-4 max-w-md leading-7 text-secondary-foreground/70">
                We’ll review your request and get back to you within two working days.
              </p>
              <p className="mt-8 text-sm text-secondary-foreground/55">Your request has been saved for the DigitalSkies team.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6 border-t border-secondary-foreground/20 pt-6">
              <div className="grid gap-5 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="name" className="micro-label text-secondary-foreground/60">Your name</Label>
                  <Input id="name" name="name" autoComplete="name" maxLength={100} placeholder="Your name" required className={fieldClass} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="company" className="micro-label text-secondary-foreground/60">Company (optional)</Label>
                  <Input id="company" name="company" autoComplete="organization" maxLength={120} placeholder="Your company" className={fieldClass} />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="email" className="micro-label text-secondary-foreground/60">Email</Label>
                <Input id="email" name="email" type="email" autoComplete="email" maxLength={254} placeholder="you@company.com" required className={fieldClass} />
              </div>

              <fieldset>
                <legend className="micro-label mb-3 text-secondary-foreground/60">What’s it about?</legend>
                <input type="hidden" name="topic" value={selectedTopic} />
                <div className="flex flex-wrap gap-2" role="group" aria-label="Project topic">
                  {contactTopics.map((topic) => (
                    <Button
                      key={topic}
                      type="button"
                      variant={selectedTopic === topic ? 'default' : 'outline'}
                      aria-pressed={selectedTopic === topic}
                      onClick={() => setSelectedTopic(topic)}
                      className="h-9 rounded-none px-3 text-xs shadow-none"
                    >
                      {topic}
                    </Button>
                  ))}
                </div>
              </fieldset>

              <div className="space-y-2">
                <Label htmlFor="message" className="micro-label text-secondary-foreground/60">Tell us about it</Label>
                <Textarea
                  id="message"
                  name="message"
                  minLength={10}
                  maxLength={2000}
                  rows={5}
                  required
                  placeholder="What’s getting in the way, or what would you like to build?"
                  className="min-h-36 resize-y rounded-none border-secondary-foreground/30 bg-transparent text-secondary-foreground placeholder:text-secondary-foreground/45 focus-visible:ring-primary"
                />
              </div>

              {submitError && <p role="alert" className="text-sm text-destructive">{submitError}</p>}

              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-xs text-secondary-foreground/55">Requests are stored privately for the DigitalSkies team.</p>
                <Button type="submit" disabled={isSubmitting} className="h-11 rounded-none px-5 shadow-none">
                  {isSubmitting ? 'Sending…' : 'Send message'} <ArrowUpRight aria-hidden="true" />
                </Button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};
