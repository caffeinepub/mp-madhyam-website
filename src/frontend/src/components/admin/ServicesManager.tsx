import { useState } from 'react';
import {
  useGetServices,
  useCreateService,
  useUpdateService,
  useDeleteService,
} from '../../hooks/useQueries';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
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
import { Pencil, Trash2, Plus, Loader2, Image as ImageIcon } from 'lucide-react';
import type { Service } from '../../backend.d';
import FileUploadInput from './FileUploadInput';

export default function ServicesManager() {
  const { data: services, isLoading } = useGetServices();
  const createService = useCreateService();
  const updateService = useUpdateService();
  const deleteService = useDeleteService();

  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingService, setEditingService] = useState<Service | null>(null);
  const [formData, setFormData] = useState({
    title: '',
    shortDescription: '',
    detailedContent: '',
    iconUrl: '',
  });

  const handleOpenDialog = (service?: Service) => {
    if (service) {
      setEditingService(service);
      setFormData({
        title: service.title,
        shortDescription: service.shortDescription,
        detailedContent: service.detailedContent,
        iconUrl: service.iconUrl || '',
      });
    } else {
      setEditingService(null);
      setFormData({
        title: '',
        shortDescription: '',
        detailedContent: '',
        iconUrl: '',
      });
    }
    setIsDialogOpen(true);
  };

  const handleCloseDialog = () => {
    setIsDialogOpen(false);
    setEditingService(null);
    setFormData({
      title: '',
      shortDescription: '',
      detailedContent: '',
      iconUrl: '',
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.title || !formData.shortDescription) {
      toast.error('Title and short description are required');
      return;
    }

    try {
      if (editingService) {
        await updateService.mutateAsync({
          id: editingService.id,
          title: formData.title,
          shortDescription: formData.shortDescription,
          detailedContent: formData.detailedContent,
          displayOrder: editingService.displayOrder,
          iconUrl: formData.iconUrl || null,
        });
        toast.success('Service updated successfully');
      } else {
        const maxOrder = services?.length
          ? Math.max(...services.map((s) => Number(s.displayOrder)))
          : 0;
        await createService.mutateAsync({
          title: formData.title,
          shortDescription: formData.shortDescription,
          detailedContent: formData.detailedContent,
          displayOrder: BigInt(maxOrder + 1),
          iconUrl: formData.iconUrl || null,
        });
        toast.success('Service created successfully');
      }
      handleCloseDialog();
    } catch (error) {
      toast.error('Failed to save service');
      console.error(error);
    }
  };

  const handleDelete = async (id: string, title: string) => {
    if (!confirm(`Are you sure you want to delete "${title}"?`)) {
      return;
    }

    try {
      await deleteService.mutateAsync(id);
      toast.success('Service deleted successfully');
    } catch (error) {
      toast.error('Failed to delete service');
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
              <CardTitle>Services Manager</CardTitle>
              <CardDescription>Add, edit, or remove services</CardDescription>
            </div>
            <Button onClick={() => handleOpenDialog()}>
              <Plus className="mr-2 h-4 w-4" />
              Add Service
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          {!services || services.length === 0 ? (
            <div className="text-center py-12 text-muted-foreground">
              No services yet. Click "Add Service" to create one.
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Icon</TableHead>
                  <TableHead>Title</TableHead>
                  <TableHead>Short Description</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {services.map((service) => (
                  <TableRow key={service.id}>
                    <TableCell>
                      {service.iconUrl ? (
                        <Avatar className="h-10 w-10">
                          <AvatarImage src={service.iconUrl} alt={service.title} />
                          <AvatarFallback><ImageIcon className="h-5 w-5" /></AvatarFallback>
                        </Avatar>
                      ) : (
                        <div className="h-10 w-10 flex items-center justify-center bg-muted rounded">
                          <ImageIcon className="h-5 w-5 text-muted-foreground" />
                        </div>
                      )}
                    </TableCell>
                    <TableCell className="font-medium">{service.title}</TableCell>
                    <TableCell className="max-w-md truncate">
                      {service.shortDescription}
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex gap-2 justify-end">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleOpenDialog(service)}
                        >
                          <Pencil className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleDelete(service.id, service.title)}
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
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <form onSubmit={handleSubmit}>
            <DialogHeader>
              <DialogTitle>
                {editingService ? 'Edit Service' : 'Add New Service'}
              </DialogTitle>
              <DialogDescription>
                Fill in the service details below
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-6 py-6">
              <div>
                <Label htmlFor="title">Title *</Label>
                <Input
                  id="title"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  placeholder="Service title in Hindi"
                  className="mt-2"
                  required
                />
              </div>

              <FileUploadInput
                label="Service Icon"
                accept="image/*"
                currentUrl={formData.iconUrl}
                onUrlChange={(url) => setFormData({ ...formData, iconUrl: url })}
                fileType="image"
                maxSizeMB={2}
              />

              <div>
                <Label htmlFor="shortDescription">Short Description *</Label>
                <Textarea
                  id="shortDescription"
                  value={formData.shortDescription}
                  onChange={(e) =>
                    setFormData({ ...formData, shortDescription: e.target.value })
                  }
                  placeholder="Brief description for cards"
                  className="mt-2"
                  rows={3}
                  required
                />
              </div>

              <div>
                <Label htmlFor="detailedContent">Detailed Content</Label>
                <Textarea
                  id="detailedContent"
                  value={formData.detailedContent}
                  onChange={(e) =>
                    setFormData({ ...formData, detailedContent: e.target.value })
                  }
                  placeholder="Full service description"
                  className="mt-2"
                  rows={8}
                />
              </div>
            </div>

            <DialogFooter>
              <Button type="button" variant="outline" onClick={handleCloseDialog}>
                Cancel
              </Button>
              <Button
                type="submit"
                disabled={createService.isPending || updateService.isPending}
              >
                {(createService.isPending || updateService.isPending) && (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                )}
                {editingService ? 'Update' : 'Create'}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </>
  );
}
