import { Link } from '@tanstack/react-router';
import { ArrowRight } from 'lucide-react';
import Ticker from '../components/Ticker';
import OfficersSidebar from '../components/OfficersSidebar';
import { useGetSiteSettings, useGetServices } from '../hooks/useQueries';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { Button } from '@/components/ui/button';

export default function HomePage() {
  const { data: siteSettings } = useGetSiteSettings();
  const { data: services, isLoading: servicesLoading } = useGetServices();

  return (
    <div>
      <Ticker />

      {/* CM Quote Section */}
      {siteSettings?.cmQuote && (
        <section className="bg-gradient-to-br from-primary/10 via-secondary/10 to-accent/10 py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <div className="relative">
                <div className="absolute -top-6 -left-4 text-6xl text-primary/20 font-serif">"</div>
                <blockquote className="text-xl md:text-2xl lg:text-3xl font-medium text-foreground leading-relaxed px-8">
                  {siteSettings.cmQuote}
                </blockquote>
                <div className="absolute -bottom-6 -right-4 text-6xl text-primary/20 font-serif">"</div>
              </div>
              <p className="mt-8 text-lg font-semibold text-primary">
                - {siteSettings.cmName || 'मुख्यमंत्री डॉ. मोहन यादव'}
              </p>
            </div>
          </div>
        </section>
      )}

      {/* Main Content with Sidebar */}
      <section className="py-8">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-[1fr_320px] gap-8">
            {/* Services Section */}
            <div>
              <div className="mb-6">
                <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
                  हमारी सेवाएं
                </h2>
                <div className="h-1 w-24 bg-gradient-to-r from-primary via-secondary to-accent rounded-full" />
              </div>

              {servicesLoading ? (
                <div className="grid md:grid-cols-2 gap-6">
                  {[1, 2, 3, 4].map((i) => (
                    <Card key={i}>
                      <CardHeader>
                        <Skeleton className="h-6 w-3/4" />
                      </CardHeader>
                      <CardContent>
                        <Skeleton className="h-4 w-full mb-2" />
                        <Skeleton className="h-4 w-5/6" />
                      </CardContent>
                    </Card>
                  ))}
                </div>
              ) : services && services.length > 0 ? (
                <div className="grid md:grid-cols-2 gap-6">
                  {services.map((service) => (
                    <Card
                      key={service.id}
                      className="group hover:shadow-lg hover:border-primary/50 transition-all duration-300"
                    >
                      <CardHeader>
                        <CardTitle className="text-xl group-hover:text-primary transition-colors flex items-center gap-3">
                          {service.iconUrl && (
                            <img
                              src={service.iconUrl}
                              alt=""
                              className="h-8 w-8 object-contain shrink-0"
                            />
                          )}
                          <span>{service.title}</span>
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <CardDescription className="text-base mb-4">
                          {service.shortDescription}
                        </CardDescription>
                        <Link to="/services/$serviceId" params={{ serviceId: service.id }}>
                          <Button variant="outline" className="group/btn">
                            और जानें
                            <ArrowRight className="ml-2 h-4 w-4 group-hover/btn:translate-x-1 transition-transform" />
                          </Button>
                        </Link>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              ) : (
                <Card>
                  <CardContent className="py-12 text-center text-muted-foreground">
                    कोई सेवा उपलब्ध नहीं है
                  </CardContent>
                </Card>
              )}

              {services && services.length > 0 && (
                <div className="mt-8 text-center">
                  <Link to="/services">
                    <Button size="lg" className="gap-2">
                      सभी सेवाएं देखें
                      <ArrowRight className="h-5 w-5" />
                    </Button>
                  </Link>
                </div>
              )}
            </div>

            {/* Officers Sidebar - Desktop */}
            <aside className="hidden lg:block">
              <OfficersSidebar />
            </aside>
          </div>

          {/* Officers Section - Mobile */}
          <div className="lg:hidden mt-12">
            <OfficersSidebar />
          </div>
        </div>
      </section>
    </div>
  );
}
