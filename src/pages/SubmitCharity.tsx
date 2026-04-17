import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { PageShell } from "@/components/PageShell";
import { useToast } from "@/hooks/use-toast";

const SubmitCharity = () => {
  const { toast } = useToast();

  return (
    <PageShell
      eyebrow="Submit a charity"
      title="Nominate a cause."
      description="Tell us about a charity you'd like to see in the directory. Submissions are reviewed by an admin before going live."
    >
      <form
        onSubmit={(e) => {
          e.preventDefault();
          toast({ title: "Thanks!", description: "Submission received — we'll review shortly." });
          (e.target as HTMLFormElement).reset();
        }}
        className="max-w-xl space-y-5 rounded-3xl border border-border bg-surface-1 p-7 shadow-card"
      >
        <div className="space-y-2">
          <Label htmlFor="name">Charity name</Label>
          <Input id="name" required placeholder="e.g. Ocean Rescue" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="category">Category</Label>
          <Input id="category" required placeholder="Environment, Education, …" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="url">Website</Label>
          <Input id="url" type="url" required placeholder="https://" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="about">About</Label>
          <Textarea id="about" required rows={5} placeholder="What does this charity do?" />
        </div>
        <Button variant="hero" className="w-full" type="submit">Submit for review</Button>
      </form>
    </PageShell>
  );
};

export default SubmitCharity;
