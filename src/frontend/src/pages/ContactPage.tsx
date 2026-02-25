import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { useGetContactInfo } from '../hooks/useQueries';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';

export default function ContactPage() {
  const { data: contactInfo, isLoading } = useGetContactInfo();

  return (
    <div className="py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="mb-12 text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              संपर्क करें
            </h1>
            <div className="h-1 w-32 bg-gradient-to-r from-primary via-secondary to-accent rounded-full mx-auto" />
            <p className="mt-6 text-lg text-muted-foreground">
              हम आपकी सेवा में हमेशा तत्पर हैं
            </p>
          </div>

          {isLoading ? (
            <div className="grid md:grid-cols-2 gap-6">
              {[1, 2, 3, 4].map((i) => (
                <Card key={i}>
                  <CardHeader>
                    <Skeleton className="h-6 w-1/3" />
                  </CardHeader>
                  <CardContent>
                    <Skeleton className="h-4 w-full" />
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : contactInfo ? (
            <>
              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <Card className="hover:shadow-lg transition-shadow">
                  <CardHeader className="flex flex-row items-center gap-3">
                    <div className="p-3 rounded-full bg-primary/10">
                      <MapPin className="h-6 w-6 text-primary" />
                    </div>
                    <CardTitle className="text-xl">पता</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-foreground leading-relaxed whitespace-pre-wrap">
                      {contactInfo.address}
                    </p>
                  </CardContent>
                </Card>

                <Card className="hover:shadow-lg transition-shadow">
                  <CardHeader className="flex flex-row items-center gap-3">
                    <div className="p-3 rounded-full bg-secondary/10">
                      <Phone className="h-6 w-6 text-secondary" />
                    </div>
                    <CardTitle className="text-xl">फ़ोन</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <a
                      href={`tel:${contactInfo.phone}`}
                      className="text-foreground hover:text-primary transition-colors text-lg font-medium"
                    >
                      {contactInfo.phone}
                    </a>
                  </CardContent>
                </Card>

                <Card className="hover:shadow-lg transition-shadow">
                  <CardHeader className="flex flex-row items-center gap-3">
                    <div className="p-3 rounded-full bg-accent/10">
                      <Mail className="h-6 w-6 text-accent" />
                    </div>
                    <CardTitle className="text-xl">ईमेल</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <a
                      href={`mailto:${contactInfo.email}`}
                      className="text-foreground hover:text-primary transition-colors font-medium break-all"
                    >
                      {contactInfo.email}
                    </a>
                  </CardContent>
                </Card>

                <Card className="hover:shadow-lg transition-shadow">
                  <CardHeader className="flex flex-row items-center gap-3">
                    <div className="p-3 rounded-full bg-primary/10">
                      <Clock className="h-6 w-6 text-primary" />
                    </div>
                    <CardTitle className="text-xl">कार्य समय</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-foreground font-medium">
                      सोमवार - शुक्रवार
                    </p>
                    <p className="text-muted-foreground">
                      सुबह 10:00 बजे - शाम 6:00 बजे
                    </p>
                    <p className="text-muted-foreground mt-2">
                      शनिवार और रविवार: बंद
                    </p>
                  </CardContent>
                </Card>
              </div>
            </>
          ) : (
            <Card>
              <CardContent className="py-12 text-center text-muted-foreground">
                संपर्क जानकारी उपलब्ध नहीं है
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
