import { useState, useEffect } from 'react';
import { useGetContactInfo, useUpdateContactInfo } from '../../hooks/useQueries';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { toast } from 'sonner';
import { Loader2 } from 'lucide-react';

export default function ContactInfoManager() {
  const { data: contactInfo, isLoading } = useGetContactInfo();
  const updateContactInfo = useUpdateContactInfo();

  const [address, setAddress] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');

  // Initialize form when data loads
  useEffect(() => {
    if (contactInfo) {
      setAddress(contactInfo.address);
      setPhone(contactInfo.phone);
      setEmail(contactInfo.email);
    }
  }, [contactInfo]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!address || !phone || !email) {
      toast.error('All fields are required');
      return;
    }

    try {
      await updateContactInfo.mutateAsync({
        address,
        phone,
        email,
      });
      toast.success('Contact information updated successfully');
    } catch (error) {
      toast.error('Failed to update contact information');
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
          {[1, 2, 3].map((i) => (
            <div key={i}>
              <Skeleton className="h-5 w-24 mb-2" />
              <Skeleton className="h-10 w-full" />
            </div>
          ))}
        </CardContent>
      </Card>
    );
  }

  if (!contactInfo) return null;

  return (
    <Card>
      <CardHeader>
        <CardTitle>Contact Information</CardTitle>
        <CardDescription>
          Update address, phone, and email displayed on the Contact page
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <Label htmlFor="address">Address *</Label>
            <Textarea
              id="address"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="Complete office address in Hindi"
              className="mt-2"
              rows={4}
              required
            />
          </div>

          <div>
            <Label htmlFor="phone">Phone *</Label>
            <Input
              id="phone"
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+91-XXX-XXXXXXX"
              className="mt-2"
              required
            />
          </div>

          <div>
            <Label htmlFor="email">Email *</Label>
            <Input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="contact@example.com"
              className="mt-2"
              required
            />
          </div>

          <Button type="submit" disabled={updateContactInfo.isPending} className="w-full sm:w-auto">
            {updateContactInfo.isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            {updateContactInfo.isPending ? 'Saving...' : 'Save Contact Info'}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
