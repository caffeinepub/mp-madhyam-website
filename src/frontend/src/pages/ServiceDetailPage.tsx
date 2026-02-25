import { Link, useParams } from '@tanstack/react-router';
import { ArrowLeft } from 'lucide-react';
import { useGetService } from '../hooks/useQueries';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';

export default function ServiceDetailPage() {
  const { serviceId } = useParams({ from: '/services/$serviceId' });
  const { data: service, isLoading } = useGetService(serviceId);

  if (isLoading) {
    return (
      <div className="py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <Skeleton className="h-10 w-32 mb-8" />
            <Skeleton className="h-12 w-3/4 mb-4" />
            <Skeleton className="h-6 w-full mb-2" />
            <Skeleton className="h-6 w-full mb-2" />
            <Skeleton className="h-6 w-2/3" />
          </div>
        </div>
      </div>
    );
  }

  if (!service) {
    return (
      <div className="py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-3xl font-bold text-foreground mb-4">सेवा नहीं मिली</h1>
            <p className="text-muted-foreground mb-8">यह सेवा उपलब्ध नहीं है या हटा दी गई है।</p>
            <Link to="/services">
              <Button>
                <ArrowLeft className="mr-2 h-4 w-4" />
                सेवाओं पर वापस जाएं
              </Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <Link to="/services">
            <Button variant="ghost" className="mb-8 -ml-4">
              <ArrowLeft className="mr-2 h-4 w-4" />
              सभी सेवाएं
            </Button>
          </Link>

          <div className="mb-8">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              {service.title}
            </h1>
            <div className="h-1 w-32 bg-gradient-to-r from-primary via-secondary to-accent rounded-full" />
          </div>

          <Card>
            <CardContent className="pt-8">
              <div className="prose prose-lg max-w-none">
                <p className="text-lg text-muted-foreground mb-6">
                  {service.shortDescription}
                </p>
                <div className="border-t border-border pt-6">
                  <p className="text-foreground whitespace-pre-wrap leading-relaxed">
                    {service.detailedContent}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="mt-8 text-center">
            <Link to="/contact">
              <Button size="lg" variant="outline">
                अधिक जानकारी के लिए संपर्क करें
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
