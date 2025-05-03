
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Globe } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const LanguageSelector = () => {
  const { language, setLanguage, availableLanguages } = useLanguage();
  
  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="outline" size="sm" className="flex items-center gap-2">
          <Globe className="h-4 w-4" />
          <span className="hidden md:inline-block">
            {availableLanguages.find(l => l.code === language)?.name || 'English'}
          </span>
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-48 p-0">
        <div className="py-2">
          {availableLanguages.map((lang) => (
            <Button
              key={lang.code}
              variant="ghost"
              className={`w-full justify-start rounded-none px-4 py-2 text-sm ${language === lang.code ? 'bg-muted' : ''}`}
              onClick={() => setLanguage(lang.code)}
            >
              {lang.name}
            </Button>
          ))}
        </div>
      </PopoverContent>
    </Popover>
  );
};

export default LanguageSelector;
