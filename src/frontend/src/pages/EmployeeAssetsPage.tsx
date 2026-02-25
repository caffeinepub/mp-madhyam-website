import { useActor } from '../hooks/useActor';
import { useQuery } from '@tanstack/react-query';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { FileText, Download, ExternalLink } from 'lucide-react';
import { PdfCategory, type PdfDocument } from '../backend.d';

export default function EmployeeAssetsPage() {
  const { actor, isFetching } = useActor();

  const { data: pdfs, isLoading } = useQuery<PdfDocument[]>({
    queryKey: ['pdfs', 'employee-assets'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getPublishedPdfs(PdfCategory.employeeAssets);
    },
    enabled: !!actor && !isFetching,
  });

  const formatDate = (dateString: string) => {
    try {
      const date = new Date(dateString);
      return new Intl.DateTimeFormat('hi-IN', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      }).format(date);
    } catch {
      return dateString;
    }
  };

  return (
    <div className="py-12">
      <div className="container mx-auto px-4">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-3">
            कर्मचारी संपत्ति
          </h1>
          <div className="h-1 w-32 bg-gradient-to-r from-primary via-secondary to-accent rounded-full" />
        </div>

        {/* PDF List */}
        {isLoading ? (
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <Card key={i}>
                <CardHeader>
                  <Skeleton className="h-7 w-3/4" />
                  <Skeleton className="h-4 w-1/4 mt-2" />
                </CardHeader>
                <CardContent>
                  <Skeleton className="h-10 w-32" />
                </CardContent>
              </Card>
            ))}
          </div>
        ) : !pdfs || pdfs.length === 0 ? (
          <Card>
            <CardContent className="py-16 text-center">
              <FileText className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
              <p className="text-lg text-muted-foreground">
                अभी कोई कर्मचारी संपत्ति दस्तावेज़ उपलब्ध नहीं है
              </p>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-4">
            {pdfs.map((pdf) => (
              <Card
                key={pdf.id}
                className="hover:shadow-lg transition-shadow duration-300"
              >
                <CardHeader>
                  <CardTitle className="text-2xl font-bold text-foreground flex items-start gap-3">
                    <FileText className="h-7 w-7 text-primary mt-1 shrink-0" />
                    <span>{pdf.title}</span>
                  </CardTitle>
                  <p className="text-sm text-muted-foreground mt-2">
                    प्रकाशन तिथि: {formatDate(pdf.publishDate)}
                  </p>
                </CardHeader>
                <CardContent>
                  <div className="flex gap-3 flex-wrap">
                    <Button asChild>
                      <a
                        href={pdf.pdfUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="gap-2"
                      >
                        <ExternalLink className="h-4 w-4" />
                        देखें
                      </a>
                    </Button>
                    <Button variant="outline" asChild>
                      <a
                        href={pdf.pdfUrl}
                        download={pdf.title + '.pdf'}
                        className="gap-2"
                      >
                        <Download className="h-4 w-4" />
                        डाउनलोड करें
                      </a>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
