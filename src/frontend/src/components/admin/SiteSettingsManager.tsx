import { useState, useEffect } from 'react';
import { useGetSiteSettings, useUpdateSiteSettings } from '../../hooks/useQueries';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { toast } from 'sonner';
import { Loader2 } from 'lucide-react';
import FileUploadInput from './FileUploadInput';

export default function SiteSettingsManager() {
  const { data: settings, isLoading } = useGetSiteSettings();
  const updateSettings = useUpdateSiteSettings();

  const [logoUrl, setLogoUrl] = useState('');
  const [tickerText, setTickerText] = useState('');
  const [cmName, setCmName] = useState('');
  const [cmQuote, setCmQuote] = useState('');
  const [employmentLinkUrl, setEmploymentLinkUrl] = useState('');
  const [clientLoggingUrl, setClientLoggingUrl] = useState('');

  // Initialize form when data loads
  useEffect(() => {
    if (settings) {
      setLogoUrl(settings.logoUrl);
      setTickerText(settings.siteTextBar);
      setCmName(settings.cmName);
      setCmQuote(settings.cmQuote);
      setEmploymentLinkUrl(settings.employmentLinkUrl);
      setClientLoggingUrl(settings.clientLoggingUrl);
    }
  }, [settings]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      await updateSettings.mutateAsync({
        logoUrl,
        siteTextBar: tickerText,
        cmName,
        cmQuote,
        employmentLinkUrl,
        clientLoggingUrl,
      });
      toast.success('Site settings updated successfully');
    } catch (error) {
      toast.error('Failed to update site settings');
      console.error(error);
    }
  };

  if (isLoading) {
    return (
      <Card>
        <CardHeader>
          <Skeleton className="h-7 w-1/3" />
          <Skeleton className="h-4 w-2/3 mt-2" />
        </CardHeader>
        <CardContent className="space-y-6">
          {[1, 2, 3, 4].map((i) => (
            <div key={i}>
              <Skeleton className="h-5 w-24 mb-2" />
              <Skeleton className="h-10 w-full" />
            </div>
          ))}
        </CardContent>
      </Card>
    );
  }

  if (!settings) return null;

  return (
    <Card>
      <CardHeader>
        <CardTitle>Site Settings</CardTitle>
        <CardDescription>
          Manage logo, ticker text, CM quote, and external links
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <FileUploadInput
            label="Website Logo"
            accept="image/*"
            currentUrl={logoUrl}
            onUrlChange={setLogoUrl}
            fileType="image"
            maxSizeMB={5}
          />

          <div>
            <Label htmlFor="tickerText">Ticker Text (Moving Strip)</Label>
            <Textarea
              id="tickerText"
              value={tickerText}
              onChange={(e) => setTickerText(e.target.value)}
              placeholder="मध्यप्रदेश शासन का मल्टी मीडिया संचार उपक्रम..."
              className="mt-2"
              rows={3}
            />
          </div>

          <div>
            <Label htmlFor="cmName">Chief Minister Name</Label>
            <Input
              id="cmName"
              value={cmName}
              onChange={(e) => setCmName(e.target.value)}
              placeholder="मुख्यमंत्री डॉ. मोहन यादव"
              className="mt-2"
            />
          </div>

          <div>
            <Label htmlFor="cmQuote">Chief Minister Quote</Label>
            <Textarea
              id="cmQuote"
              value={cmQuote}
              onChange={(e) => setCmQuote(e.target.value)}
              placeholder="Enter CM quote here..."
              className="mt-2"
              rows={4}
            />
          </div>

          <div>
            <Label htmlFor="employmentLinkUrl">
              Employment Link URL (रोजगार और निर्माण)
            </Label>
            <Input
              id="employmentLinkUrl"
              type="url"
              value={employmentLinkUrl}
              onChange={(e) => setEmploymentLinkUrl(e.target.value)}
              placeholder="https://example.com/employment"
              className="mt-2"
            />
          </div>

          <div>
            <Label htmlFor="clientLoggingUrl">
              Client Logging URL (क्लाइंट लॉगिंग)
            </Label>
            <Input
              id="clientLoggingUrl"
              type="url"
              value={clientLoggingUrl}
              onChange={(e) => setClientLoggingUrl(e.target.value)}
              placeholder="https://example.com/client-logging"
              className="mt-2"
            />
          </div>

          <Button type="submit" disabled={updateSettings.isPending} className="w-full sm:w-auto">
            {updateSettings.isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            {updateSettings.isPending ? 'Saving...' : 'Save Settings'}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
