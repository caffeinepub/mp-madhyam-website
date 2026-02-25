import { useState } from 'react';
import {
  useGetOfficers,
  useCreateOfficer,
  useUpdateOfficer,
  useDeleteOfficer,
} from '../../hooks/useQueries';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Skeleton } from '@/components/ui/skeleton';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { toast } from 'sonner';
import { Pencil, Trash2, Plus, Loader2 } from 'lucide-react';
import type { Officer } from '../../backend.d';
import FileUploadInput from './FileUploadInput';

export default function OfficersManager() {
  const { data: officers, isLoading } = useGetOfficers();
  const createOfficer = useCreateOfficer();
  const updateOfficer = useUpdateOfficer();
  const deleteOfficer = useDeleteOfficer();

  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingOfficer, setEditingOfficer] = useState<Officer | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    designation: '',
    photoUrl: '',
  });

  const handleOpenDialog = (officer?: Officer) => {
    if (officer) {
      setEditingOfficer(officer);
      setFormData({
        name: officer.name,
        designation: officer.designation,
        photoUrl: officer.photoUrl || '',
      });
    } else {
      setEditingOfficer(null);
      setFormData({
        name: '',
        designation: '',
        photoUrl: '',
      });
    }
    setIsDialogOpen(true);
  };

  const handleCloseDialog = () => {
    setIsDialogOpen(false);
    setEditingOfficer(null);
    setFormData({
      name: '',
      designation: '',
      photoUrl: '',
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name || !formData.designation) {
      toast.error('Name and designation are required');
      return;
    }

    try {
      if (editingOfficer) {
        await updateOfficer.mutateAsync({
          id: editingOfficer.id,
          name: formData.name,
          designation: formData.designation,
          displayOrder: editingOfficer.displayOrder,
          photoUrl: formData.photoUrl || null,
        });
        toast.success('Officer updated successfully');
      } else {
        const maxOrder = officers?.length
          ? Math.max(...officers.map((o) => Number(o.displayOrder)))
          : 0;
        await createOfficer.mutateAsync({
          name: formData.name,
          designation: formData.designation,
          displayOrder: BigInt(maxOrder + 1),
          photoUrl: formData.photoUrl || null,
        });
        toast.success('Officer added successfully');
      }
      handleCloseDialog();
    } catch (error) {
      toast.error('Failed to save officer');
      console.error(error);
    }
  };

  const handleDelete = async (id: string, name: string) => {
    if (!confirm(`Are you sure you want to remove "${name}"?`)) {
      return;
    }

    try {
      await deleteOfficer.mutateAsync(id);
      toast.success('Officer removed successfully');
    } catch (error) {
      toast.error('Failed to delete officer');
      console.error(error);
    }
  };

  if (isLoading) {
    return (
      <Card>
        <CardHeader>
          <Skeleton className="h-7 w-1/3" />
        </CardHeader>
        <CardContent>
          <Skeleton className="h-64 w-full" />
        </CardContent>
      </Card>
    );
  }

  return (
    <>
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Officers Manager</CardTitle>
              <CardDescription>Manage the list of officers</CardDescription>
            </div>
            <Button onClick={() => handleOpenDialog()}>
              <Plus className="mr-2 h-4 w-4" />
              Add Officer
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          {!officers || officers.length === 0 ? (
            <div className="text-center py-12 text-muted-foreground">
              No officers yet. Click "Add Officer" to create one.
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Photo</TableHead>
                  <TableHead>Name</TableHead>
                  <TableHead>Designation</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {officers.map((officer) => (
                  <TableRow key={officer.id}>
                    <TableCell>
                      <Avatar className="h-10 w-10">
                        <AvatarImage src={officer.photoUrl} alt={officer.name} />
                        <AvatarFallback>{officer.name.charAt(0)}</AvatarFallback>
                      </Avatar>
                    </TableCell>
                    <TableCell className="font-medium">{officer.name}</TableCell>
                    <TableCell>{officer.designation}</TableCell>
                    <TableCell className="text-right">
                      <div className="flex gap-2 justify-end">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleOpenDialog(officer)}
                        >
                          <Pencil className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleDelete(officer.id, officer.name)}
                          className="text-destructive hover:text-destructive"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="sm:max-w-md">
          <form onSubmit={handleSubmit}>
            <DialogHeader>
              <DialogTitle>
                {editingOfficer ? 'Edit Officer' : 'Add New Officer'}
              </DialogTitle>
              <DialogDescription>Fill in the officer details below</DialogDescription>
            </DialogHeader>

            <div className="space-y-6 py-6">
              <div>
                <Label htmlFor="name">Name *</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Officer name in Hindi"
                  className="mt-2"
                  required
                />
              </div>

              <div>
                <Label htmlFor="designation">Designation *</Label>
                <Input
                  id="designation"
                  value={formData.designation}
                  onChange={(e) => setFormData({ ...formData, designation: e.target.value })}
                  placeholder="Officer designation in Hindi"
                  className="mt-2"
                  required
                />
              </div>

              <FileUploadInput
                label="Officer Photo"
                accept="image/*"
                currentUrl={formData.photoUrl}
                onUrlChange={(url) => setFormData({ ...formData, photoUrl: url })}
                fileType="image"
                maxSizeMB={5}
              />
            </div>

            <DialogFooter>
              <Button type="button" variant="outline" onClick={handleCloseDialog}>
                Cancel
              </Button>
              <Button
                type="submit"
                disabled={createOfficer.isPending || updateOfficer.isPending}
              >
                {(createOfficer.isPending || updateOfficer.isPending) && (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                )}
                {editingOfficer ? 'Update' : 'Create'}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </>
  );
}
