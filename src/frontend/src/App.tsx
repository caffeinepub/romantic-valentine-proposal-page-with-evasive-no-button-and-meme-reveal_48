import { useState, useRef, useCallback } from 'react';
import { Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function App() {
  const [accepted, setAccepted] = useState(false);
  const [noButtonPosition, setNoButtonPosition] = useState({ x: 0, y: 0 });
  const noButtonRef = useRef<HTMLButtonElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const moveNoButton = useCallback(() => {
    if (!noButtonRef.current || !containerRef.current) return;

    const container = containerRef.current.getBoundingClientRect();
    const button = noButtonRef.current.getBoundingClientRect();

    // Calculate safe bounds (keep button fully visible)
    const maxX = container.width - button.width - 40; // 40px padding
    const maxY = container.height - button.height - 40;

    // Generate random position within safe bounds
    const newX = Math.random() * Math.max(0, maxX);
    const newY = Math.random() * Math.max(0, maxY);

    setNoButtonPosition({ x: newX, y: newY });
  }, []);

  const handleYesClick = () => {
    setAccepted(true);
  };

  if (accepted) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-romantic-light via-romantic-lighter to-white p-4">
        <div className="max-w-2xl w-full text-center space-y-8 animate-in fade-in duration-700">
          <div className="space-y-4">
            <div className="flex justify-center gap-2">
              <Heart className="w-12 h-12 text-romantic-primary fill-romantic-primary animate-pulse" />
              <Heart className="w-12 h-12 text-romantic-primary fill-romantic-primary animate-pulse delay-100" />
              <Heart className="w-12 h-12 text-romantic-primary fill-romantic-primary animate-pulse delay-200" />
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-romantic-dark tracking-tight">
              Good choice
            </h1>
          </div>
          
          <div className="rounded-3xl overflow-hidden shadow-2xl border-4 border-romantic-primary/20">
            <img 
              src="/assets/generated/valentine-good-choice-meme.dim_1200x900.png" 
              alt="Good choice meme"
              className="w-full h-auto"
            />
          </div>

          <p className="text-xl md:text-2xl text-romantic-dark/80 font-medium">
            I knew you'd make the right decision! 💕
          </p>
        </div>

        <footer className="mt-auto pt-12 pb-6 text-center text-sm text-romantic-dark/60">
          <p>
            © {new Date().getFullYear()} · Built with{' '}
            <Heart className="inline w-4 h-4 text-romantic-primary fill-romantic-primary" />{' '}
            using{' '}
            <a
              href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(
                typeof window !== 'undefined' ? window.location.hostname : 'valentine-app'
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-romantic-primary hover:text-romantic-accent transition-colors underline"
            >
              caffeine.ai
            </a>
          </p>
        </footer>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-romantic-light via-romantic-lighter to-white p-4">
      <div 
        ref={containerRef}
        className="relative max-w-2xl w-full min-h-[500px] flex flex-col items-center justify-center text-center space-y-12 p-8"
      >
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
          <div className="flex justify-center">
            <Heart className="w-20 h-20 text-romantic-primary fill-romantic-primary animate-pulse" />
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold text-romantic-dark tracking-tight leading-tight">
            Be my Valentine?
          </h1>
          
          <p className="text-xl md:text-2xl text-romantic-dark/70 font-medium">
            I have a very important question for you...
          </p>
        </div>

        <div className="flex flex-wrap gap-6 justify-center items-center relative z-10">
          <Button
            onClick={handleYesClick}
            size="lg"
            className="text-xl px-12 py-8 h-auto bg-romantic-primary hover:bg-romantic-accent text-white shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 rounded-2xl font-bold"
          >
            Yes! 💕
          </Button>

          <Button
            ref={noButtonRef}
            onPointerEnter={moveNoButton}
            onPointerDown={moveNoButton}
            onTouchStart={moveNoButton}
            size="lg"
            variant="outline"
            className="text-xl px-12 py-8 h-auto border-2 border-romantic-dark/20 text-romantic-dark/60 hover:bg-romantic-dark/5 shadow-lg rounded-2xl font-bold transition-all duration-200 absolute"
            style={{
              left: `${noButtonPosition.x}px`,
              top: `${noButtonPosition.y}px`,
              transition: noButtonPosition.x === 0 && noButtonPosition.y === 0 ? 'none' : 'all 0.3s ease-out',
            }}
          >
            No
          </Button>
        </div>

        <p className="text-sm text-romantic-dark/50 italic mt-8">
          Choose wisely... 😉
        </p>
      </div>

      <footer className="mt-auto pt-12 pb-6 text-center text-sm text-romantic-dark/60">
        <p>
          © {new Date().getFullYear()} · Built with{' '}
          <Heart className="inline w-4 h-4 text-romantic-primary fill-romantic-primary" />{' '}
          using{' '}
          <a
            href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(
              typeof window !== 'undefined' ? window.location.hostname : 'valentine-app'
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-romantic-primary hover:text-romantic-accent transition-colors underline"
          >
            caffeine.ai
          </a>
        </p>
      </footer>
    </div>
  );
}
