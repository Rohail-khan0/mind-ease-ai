import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Smile, Meh, Frown, Heart, Cloud } from "lucide-react";

const moods = [
  { icon: Smile, label: "Great", color: "text-green-500", bg: "bg-green-50 hover:bg-green-100" },
  { icon: Heart, label: "Good", color: "text-blue-500", bg: "bg-blue-50 hover:bg-blue-100" },
  { icon: Meh, label: "Okay", color: "text-yellow-500", bg: "bg-yellow-50 hover:bg-yellow-100" },
  { icon: Cloud, label: "Low", color: "text-purple-500", bg: "bg-purple-50 hover:bg-purple-100" },
  { icon: Frown, label: "Struggling", color: "text-red-500", bg: "bg-red-50 hover:bg-red-100" },
];

export const MoodTracker = () => {
  const [selectedMood, setSelectedMood] = useState<string | null>(null);

  return (
    <Card className="p-8 bg-gradient-to-br from-card to-muted/30 rounded-2xl shadow-[var(--shadow-soft)] border-border">
      <div className="text-center mb-6">
        <h3 className="text-2xl font-semibold text-foreground mb-2">How are you feeling?</h3>
        <p className="text-muted-foreground">Track your emotional state</p>
      </div>

      <div className="grid grid-cols-5 gap-4 mb-6">
        {moods.map(({ icon: Icon, label, color, bg }) => (
          <button
            key={label}
            onClick={() => setSelectedMood(label)}
            className={`flex flex-col items-center gap-2 p-4 rounded-xl transition-all ${bg} ${
              selectedMood === label ? "ring-2 ring-primary scale-105" : ""
            }`}
          >
            <Icon className={`w-8 h-8 ${color}`} />
            <span className="text-xs font-medium text-foreground">{label}</span>
          </button>
        ))}
      </div>

      {selectedMood && (
        <div className="text-center animate-fade-in">
          <p className="text-muted-foreground mb-4">
            Thank you for checking in. Remember, all feelings are valid 💜
          </p>
          <Button 
            variant="outline" 
            onClick={() => setSelectedMood(null)}
            className="rounded-xl"
          >
            Track Another Mood
          </Button>
        </div>
      )}
    </Card>
  );
};
