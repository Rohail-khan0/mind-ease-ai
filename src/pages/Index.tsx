import { MoodTracker } from "@/components/MoodTracker";
import { Journal } from "@/components/Journal";
import { Heart, BookOpen, Bell } from "lucide-react";
import heroImage from "@/assets/hero-wellness.jpg";

const Index = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/30">
      {/* Hero Section */}
      <section 
        className="relative h-[70vh] flex items-center justify-center overflow-hidden"
        style={{
          backgroundImage: `linear-gradient(rgba(255, 255, 255, 0.9), rgba(255, 255, 255, 0.85)), url(${heroImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="container mx-auto px-4 text-center relative z-10">
          <h1 className="text-6xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent animate-fade-in">
            MindEase
          </h1>
          
          <p className="text-2xl md:text-3xl text-foreground/80 mb-4 animate-fade-in" style={{ animationDelay: '0.2s' }}>
            Your Mental Wellness Companion
          </p>
          
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto animate-fade-in" style={{ animationDelay: '0.4s' }}>
            A peaceful space for self-reflection, mood tracking, and journaling. 
            Navigate life's challenges with mindfulness and compassion 🌿
          </p>
        </div>
      </section>

      {/* Features Grid */}
      <section className="container mx-auto px-4 py-16 -mt-20 relative z-20">
        <div className="grid md:grid-cols-2 gap-6 mb-12">
          <div className="bg-card p-6 rounded-2xl shadow-[var(--shadow-soft)] border border-border hover:scale-105 transition-transform animate-fade-in">
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-secondary to-accent flex items-center justify-center mb-4">
              <Heart className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Mood Tracking</h3>
            <p className="text-muted-foreground">Monitor your emotional patterns and celebrate progress</p>
          </div>

          <div className="bg-card p-6 rounded-2xl shadow-[var(--shadow-soft)] border border-border hover:scale-105 transition-transform animate-fade-in" style={{ animationDelay: '0.1s' }}>
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-accent to-primary flex items-center justify-center mb-4">
              <BookOpen className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Daily Journal</h3>
            <p className="text-muted-foreground">Express yourself freely in a safe, private space</p>
          </div>
        </div>

        {/* Mood Tracker Section */}
        <div className="mb-12 animate-fade-in" style={{ animationDelay: '0.2s' }}>
          <MoodTracker />
        </div>

        {/* Journal Section */}
        <div className="animate-fade-in" style={{ animationDelay: '0.3s' }}>
          <Journal />
        </div>

        {/* Wellness Reminder */}
        <div className="mt-12 bg-gradient-to-r from-primary/10 via-secondary/10 to-accent/10 p-8 rounded-2xl border border-border text-center animate-fade-in" style={{ animationDelay: '0.4s' }}>
          <Bell className="w-12 h-12 mx-auto mb-4 text-primary animate-glow" />
          <h3 className="text-2xl font-semibold mb-2">Wellness Reminders</h3>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Stay connected to your mental health journey with gentle reminders throughout your day. 
            Future updates will include automation for personalized wellness check-ins and progress reports 🌿
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="container mx-auto px-4 py-8 text-center border-t border-border mt-16">
        <p className="text-muted-foreground">
          Remember: You're not alone. Take time for yourself 💜
        </p>
        <p className="text-sm text-muted-foreground mt-2">
          MindEase is a supportive tool, not a replacement for professional mental health care.
        </p>
      </footer>
    </div>
  );
};

export default Index;
