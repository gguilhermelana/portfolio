import { Menu } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function Navigation() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-sm border-b border-border/50">
      <div className="container max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex items-center">
            <h1 className="font-inter-tight text-xl font-bold text-foreground">
              showcasy<span className="text-muted-foreground">.</span>
            </h1>
          </div>
          
          {/* Right side */}
          <div className="flex items-center gap-4">
            <Button 
              variant="outline" 
              className="hidden sm:inline-flex rounded-full px-6 border-border hover:bg-subtle"
            >
              Let's Talk
            </Button>
            
            <Button 
              variant="ghost" 
              size="icon"
              className="rounded-full p-2"
            >
              <Menu className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
}