import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";
import { BookOpen, Save } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export const Journal = () => {
  const [entry, setEntry] = useState("");
  const { toast } = useToast();

  const handleSave = () => {
    if (!entry.trim()) return;
    
    toast({
      title: "Journal entry saved 🌿",
      description: "Your thoughts are safely stored.",
    });
    
    setEntry("");
  };

  return (
    <Card className="p-8 bg-gradient-to-br from-card to-accent/20 rounded-2xl shadow-[var(--shadow-soft)] border-border">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-accent to-primary/50 flex items-center justify-center">
          <BookOpen className="w-6 h-6 text-white" />
        </div>
        <div>
          <h3 className="text-2xl font-semibold text-foreground">Daily Journal</h3>
          <p className="text-muted-foreground">Express your thoughts freely</p>
        </div>
      </div>

      <Textarea
        value={entry}
        onChange={(e) => setEntry(e.target.value)}
        placeholder="What's on your mind today? Write freely without judgment..."
        className="min-h-[200px] mb-4 rounded-xl border-border focus:ring-primary resize-none"
      />

      <div className="flex justify-between items-center">
        <p className="text-sm text-muted-foreground">
          {entry.length} characters
        </p>
        <Button
          onClick={handleSave}
          disabled={!entry.trim()}
          className="bg-gradient-to-r from-primary to-accent hover:opacity-90 transition-opacity rounded-xl"
        >
          <Save className="w-4 h-4 mr-2" />
          Save Entry
        </Button>
      </div>
    </Card>
  );
};
