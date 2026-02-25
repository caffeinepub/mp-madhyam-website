import { useState, useEffect } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { useIsCallerAdmin } from '../hooks/useQueries';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { ShieldCheck } from 'lucide-react';
import SiteSettingsManager from '../components/admin/SiteSettingsManager';
import ServicesManager from '../components/admin/ServicesManager';
import OfficersManager from '../components/admin/OfficersManager';
import AboutSectionsManager from '../components/admin/AboutSectionsManager';
import ContactInfoManager from '../components/admin/ContactInfoManager';
import PDFManager from '../components/admin/PDFManager';
import { PdfCategory } from '../backend.d';

export default function AdminPanel() {
  const navigate = useNavigate();
  const { data: isAdmin, isLoading } = useIsCallerAdmin();
  const [activeTab, setActiveTab] = useState('site-settings');

  useEffect(() => {
    if (!isLoading && !isAdmin) {
      navigate({ to: '/' });
    }
  }, [isAdmin, isLoading, navigate]);

  if (isLoading) {
    return (
      <div className="py-12">
        <div className="container mx-auto px-4">
          <Skeleton className="h-12 w-64 mb-8" />
          <Skeleton className="h-96 w-full" />
        </div>
      </div>
    );
  }

  if (!isAdmin) {
    return null;
  }

  return (
    <div className="py-12">
      <div className="container mx-auto px-4">
        {/* Welcome Banner */}
        <Alert className="mb-8 border-accent/30 bg-gradient-to-r from-accent/5 to-primary/5">
          <ShieldCheck className="h-5 w-5 text-accent" />
          <AlertTitle className="text-lg font-semibold text-foreground mb-2">
            स्वागत है, प्रशासक!
          </AlertTitle>
          <AlertDescription className="text-sm text-muted-foreground">
            आप इस वेबसाइट के प्रशासक हैं। यहां से आप लोगो, टिकर टेक्स्ट, सीएम उद्धरण, सेवाएं, अधिकारियों की सूची, और अन्य सभी सामग्री को प्रबंधित कर सकते हैं।
          </AlertDescription>
        </Alert>

        <div className="mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-2">Admin Panel</h1>
          <p className="text-muted-foreground">Manage website content and settings</p>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-2 lg:grid-cols-4 xl:grid-cols-8 h-auto gap-1">
            <TabsTrigger value="site-settings" className="text-sm">
              Site Settings
            </TabsTrigger>
            <TabsTrigger value="services" className="text-sm">
              Services
            </TabsTrigger>
            <TabsTrigger value="officers" className="text-sm">
              Officers
            </TabsTrigger>
            <TabsTrigger value="about" className="text-sm">
              About Us
            </TabsTrigger>
            <TabsTrigger value="contact" className="text-sm">
              Contact Info
            </TabsTrigger>
            <TabsTrigger value="gradation" className="text-sm">
              ग्रेडेशन सूची
            </TabsTrigger>
            <TabsTrigger value="tender" className="text-sm">
              टेंडर
            </TabsTrigger>
            <TabsTrigger value="employee-assets" className="text-sm">
              कर्मचारी संपत्ति
            </TabsTrigger>
          </TabsList>

          <TabsContent value="site-settings">
            <SiteSettingsManager />
          </TabsContent>

          <TabsContent value="services">
            <ServicesManager />
          </TabsContent>

          <TabsContent value="officers">
            <OfficersManager />
          </TabsContent>

          <TabsContent value="about">
            <AboutSectionsManager />
          </TabsContent>

          <TabsContent value="contact">
            <ContactInfoManager />
          </TabsContent>

          <TabsContent value="gradation">
            <PDFManager category={PdfCategory.gradation} categoryLabel="ग्रेडेशन सूची" />
          </TabsContent>

          <TabsContent value="tender">
            <PDFManager category={PdfCategory.tender} categoryLabel="टेंडर" />
          </TabsContent>

          <TabsContent value="employee-assets">
            <PDFManager category={PdfCategory.employeeAssets} categoryLabel="कर्मचारी संपत्ति" />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
