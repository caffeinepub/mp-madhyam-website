import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from '../../hooks/useActor';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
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
import { Badge } from '@/components/ui/badge';
import { toast } from 'sonner';
import { Pencil, Trash2, Plus, Loader2, ExternalLink } from 'lucide-react';
import type { PdfDocument, PdfCategory } from '../../backend.d';
import FileUploadInput from './FileUploadInput';

interface PDFManagerProps {
  category: PdfCategory;
  categoryLabel: string;
}

export default function PDFManager({ category, categoryLabel }: PDFManagerProps) {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  const { data: allPdfs, isLoading } = useQuery<PdfDocument[]>({
    queryKey: ['all-pdfs', category],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getPublishedPdfs(category);
    },
    enabled: !!actor,
  });

  const createMutation = useMutation({
    mutationFn: async (params: {
      title: string;
      publishDate: string;
      isPublished: boolean;
      pdfUrl: string;
    }) => {
      if (!actor) throw new Error('Actor not available');
      return actor.uploadPdfDocument(
        params.title,
        category,
        params.publishDate,
        params.isPublished,
        params.pdfUrl
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['all-pdfs', category] });
      queryClient.invalidateQueries({ queryKey: ['pdfs', category] });
    },
  });

  const updateMutation = useMutation({
    mutationFn: async (params: {
      id: string;
      title: string;
      publishDate: string;
      isPublished: boolean;
      pdfUrl: string;
    }) => {
      if (!actor) throw new Error('Actor not available');
      return actor.updatePdfDocument(
        params.id,
        params.title,
        category,
        params.publishDate,
        params.isPublished,
        params.pdfUrl
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['all-pdfs', category] });
      queryClient.invalidateQueries({ queryKey: ['pdfs', category] });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      if (!actor) throw new Error('Actor not available');
      return actor.deletePdfDocument(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['all-pdfs', category] });
      queryClient.invalidateQueries({ queryKey: ['pdfs', category] });
    },
  });

  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingPdf, setEditingPdf] = useState<PdfDocument | null>(null);
  const [formData, setFormData] = useState({
    title: '',
    publishDate: new Date().toISOString().split('T')[0],
    isPublished: false,
    pdfUrl: '',
  });

  const handleOpenDialog = (pdf?: PdfDocument) => {
    if (pdf) {
      setEditingPdf(pdf);
      setFormData({
        title: pdf.title,
        publishDate: pdf.publishDate.split('T')[0],
        isPublished: pdf.isPublished,
        pdfUrl: pdf.pdfUrl,
      });
    } else {
      setEditingPdf(null);
      setFormData({
        title: '',
        publishDate: new Date().toISOString().split('T')[0],
        isPublished: false,
        pdfUrl: '',
      });
    }
    setIsDialogOpen(true);
  };

  const handleCloseDialog = () => {
    setIsDialogOpen(false);
    setEditingPdf(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.title || !formData.pdfUrl) {
      toast.error('Title and PDF file are required');
      return;
    }

    try {
      if (editingPdf) {
        await updateMutation.mutateAsync({
          id: editingPdf.id,
          title: formData.title,
          publishDate: new Date(formData.publishDate).toISOString(),
          isPublished: formData.isPublished,
          pdfUrl: formData.pdfUrl,
        });
        toast.success('PDF updated successfully');
      } else {
        await createMutation.mutateAsync({
          title: formData.title,
          publishDate: new Date(formData.publishDate).toISOString(),
          isPublished: formData.isPublished,
          pdfUrl: formData.pdfUrl,
        });
        toast.success('PDF uploaded successfully');
      }
      handleCloseDialog();
    } catch (error) {
      toast.error('Failed to save PDF');
      console.error(error);
    }
  };

  const handleDelete = async (id: string, title: string) => {
    if (!confirm(`Are you sure you want to delete "${title}"?`)) {
      return;
    }

    try {
      await deleteMutation.mutateAsync(id);
      toast.success('PDF deleted successfully');
    } catch (error) {
      toast.error('Failed to delete PDF');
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
              <CardTitle>{categoryLabel} Manager</CardTitle>
              <CardDescription>Manage PDF documents for {categoryLabel}</CardDescription>
            </div>
            <Button onClick={() => handleOpenDialog()}>
              <Plus className="mr-2 h-4 w-4" />
              Add PDF
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          {!allPdfs || allPdfs.length === 0 ? (
            <div className="text-center py-12 text-muted-foreground">
              No PDFs yet. Click "Add PDF" to upload one.
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Title</TableHead>
                  <TableHead>Publish Date</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {allPdfs.map((pdf) => (
                  <TableRow key={pdf.id}>
                    <TableCell className="font-medium max-w-md">
                      <div className="truncate">{pdf.title}</div>
                    </TableCell>
                    <TableCell>
                      {new Date(pdf.publishDate).toLocaleDateString('hi-IN')}
                    </TableCell>
                    <TableCell>
                      {pdf.isPublished ? (
                        <Badge>Published</Badge>
                      ) : (
                        <Badge variant="secondary">Draft</Badge>
                      )}
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex gap-2 justify-end">
                        <Button
                          variant="ghost"
                          size="sm"
                          asChild
                        >
                          <a href={pdf.pdfUrl} target="_blank" rel="noopener noreferrer">
                            <ExternalLink className="h-4 w-4" />
                          </a>
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleOpenDialog(pdf)}
                        >
                          <Pencil className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleDelete(pdf.id, pdf.title)}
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
                {editingPdf ? 'Edit PDF Document' : 'Upload New PDF'}
              </DialogTitle>
              <DialogDescription>
                Fill in the document details below
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-6 py-6">
              <div>
                <Label htmlFor="title">Title *</Label>
                <Input
                  id="title"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  placeholder="Enter document title in Hindi"
                  className="mt-2"
                  required
                />
              </div>

              <div>
                <Label htmlFor="publishDate">Publish Date *</Label>
                <Input
                  id="publishDate"
                  type="date"
                  value={formData.publishDate}
                  onChange={(e) => setFormData({ ...formData, publishDate: e.target.value })}
                  className="mt-2"
                  required
                />
              </div>

              <div className="flex items-center space-x-2">
                <Checkbox
                  id="isPublished"
                  checked={formData.isPublished}
                  onCheckedChange={(checked) =>
                    setFormData({ ...formData, isPublished: checked === true })
                  }
                />
                <Label htmlFor="isPublished" className="cursor-pointer">
                  Publish immediately (make visible to public)
                </Label>
              </div>

              <FileUploadInput
                label="PDF File *"
                accept="application/pdf"
                currentUrl={formData.pdfUrl}
                onUrlChange={(url) => setFormData({ ...formData, pdfUrl: url })}
                fileType="pdf"
                maxSizeMB={50}
              />
            </div>

            <DialogFooter>
              <Button type="button" variant="outline" onClick={handleCloseDialog}>
                Cancel
              </Button>
              <Button
                type="submit"
                disabled={createMutation.isPending || updateMutation.isPending}
              >
                {(createMutation.isPending || updateMutation.isPending) && (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                )}
                {editingPdf ? 'Update' : 'Upload'}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </>
  );
}
