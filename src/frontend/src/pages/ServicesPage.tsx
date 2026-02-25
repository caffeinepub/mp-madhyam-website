import { Link } from '@tanstack/react-router';
import { ArrowRight } from 'lucide-react';
import { useGetServices } from '../hooks/useQueries';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { Button } from '@/components/ui/button';

export default function ServicesPage() {
  const { data: services, isLoading } = useGetServices();

  return (
    <div className="py-12">
      <div className="container mx-auto px-4">
        <div className="mb-12 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            हमारी सेवाएं
          </h1>
          <div className="h-1 w-32 bg-gradient-to-r from-primary via-secondary to-accent rounded-full mx-auto" />
          <p className="mt-6 text-lg text-muted-foreground max-w-2xl mx-auto">
            मध्यप्रदेश शासन की विभिन्न मल्टीमीडिया संचार सेवाएं
          </p>
        </div>

        <div className="max-w-6xl mx-auto">
          {isLoading ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <Card key={i}>
                  <CardHeader>
                    <Skeleton className="h-6 w-3/4" />
                  </CardHeader>
                  <CardContent>
                    <Skeleton className="h-4 w-full mb-2" />
                    <Skeleton className="h-4 w-5/6 mb-4" />
                    <Skeleton className="h-10 w-full" />
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : services && services.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {services.map((service) => (
                <Card
                  key={service.id}
                  className="group hover:shadow-xl hover:border-primary/50 transition-all duration-300 flex flex-col"
                >
                  <CardHeader>
                    <CardTitle className="text-xl group-hover:text-primary transition-colors">
                      {service.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="flex-1 flex flex-col">
                    <CardDescription className="text-base mb-4 flex-1">
                      {service.shortDescription}
                    </CardDescription>
                    <Link to="/services/$serviceId" params={{ serviceId: service.id }}>
                      <Button variant="outline" className="w-full group/btn">
                        विस्तार से देखें
                        <ArrowRight className="ml-2 h-4 w-4 group-hover/btn:translate-x-1 transition-transform" />
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <Card>
              <CardContent className="py-12 text-center">
                <p className="text-xl text-muted-foreground">कोई सेवा उपलब्ध नहीं है</p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
