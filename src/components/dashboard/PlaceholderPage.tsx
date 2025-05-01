
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

interface PlaceholderPageProps {
  title: string;
  description: string;
  icon?: React.ReactNode;
}

const PlaceholderPage = ({ title, description, icon }: PlaceholderPageProps) => {
  return (
    <div className="container mx-auto p-6">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">{title}</h1>
        <Button>Action</Button>
      </div>
      
      <Card className="w-full">
        <CardHeader>
          <div className="flex items-center gap-2">
            {icon && <div className="text-healthcare-primary">{icon}</div>}
            <div>
              <CardTitle>{title}</CardTitle>
              <CardDescription>{description}</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <div className="mb-4 text-healthcare-primary/50">
              {icon}
            </div>
            <h3 className="text-lg font-medium">This feature is coming soon</h3>
            <p className="text-muted-foreground mt-1 max-w-sm">
              We're currently working on implementing this functionality. Please check back later.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default PlaceholderPage;
