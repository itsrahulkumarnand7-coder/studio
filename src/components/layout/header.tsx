import { SidebarTrigger } from '@/components/ui/sidebar';
import { ThemeToggle } from '@/components/theme-toggle';

export function AppHeader() {
  return (
    <header className="sticky top-0 z-10 flex items-center justify-between h-14 px-4 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 md:px-8">
       <div className="md:hidden">
         <SidebarTrigger />
       </div>
       <div className="flex items-center gap-2 ml-auto">
         <ThemeToggle />
       </div>
    </header>
  );
}
