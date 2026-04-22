import { Header } from "@/components/layout/Header";
import { PageContainer } from "@/components/common/PageContainer";
import { PageMeta } from "@/components/common/PageMeta";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Mail, Linkedin, Download, Send, MapPin, Clock } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

export function ConnectPage() {
  const [submitting, setSubmitting] = useState(false);
  const { toast } = useToast();

  return (
    <>
      <PageMeta title="Connect" description="Reach Trevor Lam — operations leadership, Chief of Staff, special projects." />
      <Header
        title="Connect"
        subtitle="Operations leadership, Chief of Staff engagements, fractional support, or special projects."
      />
      <PageContainer>
        <div className="grid gap-8 lg:grid-cols-5">
          <section className="lg:col-span-3 rounded-lg border border-card-border bg-card p-6">
            <h2 className="text-lg font-semibold">Send a brief</h2>
            <p className="text-sm text-muted-foreground mt-1">
              The more specific you are about the problem, the faster I can tell you whether I am the right person to solve it.
            </p>
            <form
              className="mt-6 space-y-4"
              onSubmit={(e) => {
                e.preventDefault();
                setSubmitting(true);
                setTimeout(() => {
                  setSubmitting(false);
                  toast({
                    title: "Message logged",
                    description: "Trevor will respond within 48 hours.",
                  });
                  (e.target as HTMLFormElement).reset();
                }, 500);
              }}
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <Label htmlFor="name">Name</Label>
                  <Input id="name" required placeholder="Jane Smith" />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" type="email" required placeholder="jane@company.com" />
                </div>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <Label htmlFor="org">Organization</Label>
                  <Input id="org" placeholder="Company name" />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="role">Your role</Label>
                  <Input id="role" placeholder="CEO, COO, Founder…" />
                </div>
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="help">What do you need help with?</Label>
                <Select>
                  <SelectTrigger id="help">
                    <SelectValue placeholder="Select an area…" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="operations">Operations leadership</SelectItem>
                    <SelectItem value="cos">Chief of Staff</SelectItem>
                    <SelectItem value="hr">HR / Payroll</SelectItem>
                    <SelectItem value="financial">Financial operations</SelectItem>
                    <SelectItem value="systems">Systems implementation</SelectItem>
                    <SelectItem value="other">Special projects</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="message">Brief description</Label>
                <Textarea id="message" required rows={5} placeholder="What's broken, what have you tried, and what does success look like?" />
              </div>
              <Button type="submit" disabled={submitting} className="gap-2">
                <Send className="h-4 w-4" /> {submitting ? "Sending…" : "Send brief"}
              </Button>
            </form>
          </section>

          <aside className="lg:col-span-2 space-y-4">
            <div className="rounded-lg border border-card-border bg-card p-5">
              <div className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground mb-3">
                Direct lines
              </div>
              <ul className="space-y-2">
                <li>
                  <Button variant="outline" className="w-full justify-start gap-2" asChild>
                    <a href="mailto:trevor@trevorlam.co"><Mail className="h-4 w-4" /> trevor@trevorlam.co</a>
                  </Button>
                </li>
                <li>
                  <Button variant="outline" className="w-full justify-start gap-2" asChild>
                    <a href="https://linkedin.com/in/trevor-lam" target="_blank" rel="noopener noreferrer"><Linkedin className="h-4 w-4" /> Connect on LinkedIn</a>
                  </Button>
                </li>
                <li>
                  <Button variant="outline" className="w-full justify-start gap-2" asChild>
                    <a href="/resume.pdf" download><Download className="h-4 w-4" /> Download resume (PDF)</a>
                  </Button>
                </li>
              </ul>
            </div>

            <div className="rounded-lg border border-card-border bg-card p-5">
              <div className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground mb-3">
                Logistics
              </div>
              <dl className="space-y-2 text-sm">
                <div className="flex items-center gap-2">
                  <MapPin className="h-3.5 w-3.5 text-muted-foreground" />
                  <span>Pacific Northwest, USA · open to remote</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="h-3.5 w-3.5 text-muted-foreground" />
                  <span>Pacific Time (UTC-8 / -7)</span>
                </div>
              </dl>
            </div>

            <div className="rounded-lg border border-card-border bg-card p-5">
              <div className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground mb-3">
                FAQ
              </div>
              <Accordion type="single" collapsible className="text-sm">
                <AccordionItem value="a">
                  <AccordionTrigger>Are you available right now?</AccordionTrigger>
                  <AccordionContent>
                    Yes — accepting select Q3 2026 engagements. Currently reserving capacity for one additional fractional or full-time role.
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="b">
                  <AccordionTrigger>Fractional or full-time?</AccordionTrigger>
                  <AccordionContent>
                    Both. Most engagements start as a 90-day diagnostic and operating-system install, then continue fractional or convert.
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="c">
                  <AccordionTrigger>What sizes of company?</AccordionTrigger>
                  <AccordionContent>
                    $1M – $50M revenue, founder-led or PE-backed, where the operating system has not caught up to the business.
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </div>
          </aside>
        </div>
      </PageContainer>
    </>
  );
}
