import { useState } from 'react';
import { useGetAllAboutSections, useUpdateAboutSection } from '../../hooks/useQueries';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Skeleton } from '@/components/ui/skeleton';
import { toast } from 'sonner';
import { Loader2, Save } from 'lucide-react';
import type { AboutSection } from '../../backend.d';

export default function AboutSectionsManager() {
  const { data: sections, isLoading } = useGetAllAboutSections();
  const updateSection = useUpdateAboutSection();

  const [editedSections, setEditedSections] = useState<Record<string, string>>({});
  const [savingSection, setSavingSection] = useState<string | null>(null);

  const sectionTitles: Record<string, string> = {
    'introduction': 'परिचय (Introduction)',
    'goals': 'लक्ष्य (Goals)',
    'objectives': 'उद्देश्य (Objectives)',
    'address': 'पता (Address)',
    'essential-info': 'आवश्यक जानकारी (Essential Info)',
  };

  const handleChange = (id: string, content: string) => {
    setEditedSections((prev) => ({
      ...prev,
      [id]: content,
    }));
  };

  const handleSave = async (section: AboutSection) => {
    if (!section) return;
    const content = editedSections[section.id];
    if (content === undefined) return;

    setSavingSection(section.id);
    try {
      await updateSection.mutateAsync({ 
        id: section.id, 
        title: section.title,
        content,
        displayOrder: section.displayOrder 
      });
      toast.success('Section updated successfully');
      setEditedSections((prev) => {
        const newState = { ...prev };
        delete newState[section.id];
        return newState;
      });
    } catch (error) {
      toast.error('Failed to update section');
      console.error(error);
    } finally {
      setSavingSection(null);
    }
  };

  if (isLoading) {
    return (
      <Card>
        <CardHeader>
          <Skeleton className="h-7 w-1/3" />
        </CardHeader>
        <CardContent className="space-y-6">
          {[1, 2, 3].map((i) => (
            <div key={i}>
              <Skeleton className="h-6 w-1/4 mb-2" />
              <Skeleton className="h-32 w-full" />
            </div>
          ))}
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>About Us Sections</CardTitle>
        <CardDescription>
          Edit the five sections displayed on the About Us page
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-8">
        {sections && sections.length > 0 ? (
          sections.map((section) => {
            const currentValue =
              editedSections[section.id] !== undefined
                ? editedSections[section.id]
                : section.content;
            const hasChanges =
              editedSections[section.id] !== undefined &&
              editedSections[section.id] !== section.content;
            const isSaving = savingSection === section.id;

            return (
              <div key={section.id} className="space-y-3">
                <Label htmlFor={section.id} className="text-lg font-semibold">
                  {section.title}
                </Label>
                <Textarea
                  id={section.id}
                  value={currentValue}
                  onChange={(e) => handleChange(section.id, e.target.value)}
                  rows={8}
                  className="font-devanagari"
                  placeholder="Enter content in Hindi..."
                />
                {hasChanges && (
                  <Button
                    onClick={() => handleSave(section)}
                    disabled={isSaving}
                    size="sm"
                  >
                    {isSaving ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Saving...
                      </>
                    ) : (
                      <>
                        <Save className="mr-2 h-4 w-4" />
                        Save Changes
                      </>
                    )}
                  </Button>
                )}
              </div>
            );
          })
        ) : (
          <div className="text-center py-12 text-muted-foreground">
            No sections available
          </div>
        )}
      </CardContent>
    </Card>
  );
}
