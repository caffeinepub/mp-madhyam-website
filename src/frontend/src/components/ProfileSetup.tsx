import { useState, useEffect } from 'react';
import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { useGetCallerUserProfile, useSaveCallerUserProfile } from '../hooks/useQueries';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';

export default function ProfileSetup() {
  const { identity } = useInternetIdentity();
  const { data: userProfile, isLoading: profileLoading, isFetched } = useGetCallerUserProfile();
  const saveProfile = useSaveCallerUserProfile();
  
  const [name, setName] = useState('');
  const [isOpen, setIsOpen] = useState(false);

  const isAuthenticated = !!identity;
  const showProfileSetup = isAuthenticated && !profileLoading && isFetched && userProfile === null;

  useEffect(() => {
    setIsOpen(showProfileSetup);
  }, [showProfileSetup]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!name.trim()) {
      toast.error('कृपया अपना नाम दर्ज करें');
      return;
    }

    try {
      await saveProfile.mutateAsync({ name: name.trim() });
      toast.success('प्रोफ़ाइल सहेजी गई');
      setIsOpen(false);
      setName('');
    } catch (error) {
      toast.error('प्रोफ़ाइल सहेजने में त्रुटि');
      console.error(error);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={() => {}}>
      <DialogContent className="sm:max-w-md" onInteractOutside={(e) => e.preventDefault()}>
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle className="text-xl">स्वागत है!</DialogTitle>
            <DialogDescription>
              कृपया अपना नाम दर्ज करें
            </DialogDescription>
          </DialogHeader>
          
          <div className="py-6">
            <Label htmlFor="name" className="text-base">
              आपका नाम
            </Label>
            <Input
              id="name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="अपना नाम दर्ज करें"
              className="mt-2"
              autoFocus
              required
            />
          </div>

          <DialogFooter>
            <Button 
              type="submit" 
              disabled={saveProfile.isPending}
              className="w-full"
            >
              {saveProfile.isPending ? 'सहेज रहे हैं...' : 'सहेजें'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
