import { useGetAllAboutSections } from '../hooks/useQueries';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';

export default function AboutPage() {
  const { data: sections, isLoading } = useGetAllAboutSections();

  const sectionTitles: Record<string, string> = {
    'introduction': 'परिचय',
    'goals': 'लक्ष्य',
    'objectives': 'उद्देश्य',
    'address': 'पता',
    'essential-info': 'आवश्यक जानकारी',
  };

  return (
    <div className="py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="mb-12 text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              हमारे बारे में
            </h1>
            <div className="h-1 w-32 bg-gradient-to-r from-primary via-secondary to-accent rounded-full mx-auto" />
          </div>

          <div className="space-y-8">
            {isLoading ? (
              <>
                {[1, 2, 3].map((i) => (
                  <Card key={i}>
                    <CardHeader>
                      <Skeleton className="h-7 w-1/3" />
                    </CardHeader>
                    <CardContent>
                      <Skeleton className="h-4 w-full mb-2" />
                      <Skeleton className="h-4 w-full mb-2" />
                      <Skeleton className="h-4 w-3/4" />
                    </CardContent>
                  </Card>
                ))}
              </>
            ) : sections && sections.length > 0 ? (
              sections.map((section) => (
                <Card key={section.id} className="overflow-hidden">
                  <CardHeader className="bg-gradient-to-r from-primary/5 to-secondary/5 border-b border-border">
                    <CardTitle className="text-2xl text-primary">
                      {section.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="pt-6">
                    <div className="prose prose-lg max-w-none">
                      <p className="text-foreground whitespace-pre-wrap leading-relaxed">
                        {section.content}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              ))
            ) : (
              <Card>
                <CardContent className="py-12 text-center text-muted-foreground">
                  कोई जानकारी उपलब्ध नहीं है
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
