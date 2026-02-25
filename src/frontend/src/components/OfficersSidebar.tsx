import { useGetOfficers } from '../hooks/useQueries';
import { Card, CardContent } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

export default function OfficersSidebar() {
  const { data: officers, isLoading } = useGetOfficers();

  if (isLoading) {
    return (
      <Card className="sticky top-20">
        <CardContent className="space-y-4 pt-6">
          {[1, 2, 3].map((i) => (
            <div key={i} className="flex gap-3">
              <Skeleton className="h-16 w-16 rounded-full shrink-0" />
              <div className="flex-1 space-y-2">
                <Skeleton className="h-5 w-full" />
                <Skeleton className="h-4 w-3/4" />
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    );
  }

  if (!officers || officers.length === 0) {
    return null;
  }

  return (
    <Card className="sticky top-20">
      <CardContent className="pt-6">
        <div className="space-y-6">
          {officers.map((officer) => (
            <div key={officer.id} className="flex gap-4 items-start">
              <Avatar className="h-16 w-16 shrink-0">
                <AvatarImage src={officer.photoUrl} alt={officer.name} />
                <AvatarFallback className="text-lg font-semibold">
                  {officer.name.charAt(0)}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-foreground text-base leading-tight">
                  {officer.name}
                </p>
                <p className="text-sm text-muted-foreground mt-1">
                  {officer.designation}
                </p>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
