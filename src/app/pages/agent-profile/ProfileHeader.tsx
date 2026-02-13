import { ArrowLeft, Edit3 } from "lucide-react";

import { Button } from "../../components/ui/button";
import { Separator } from "../../components/ui/separator";

interface ProfileHeaderProps {
  onBack?: () => void;
  isEditing: boolean;
  onToggleEditing: () => void;
}

export function ProfileHeader({
  onBack,
  isEditing,
  onToggleEditing,
}: ProfileHeaderProps) {
  return (
    <div className="flex items-center justify-between px-6 py-3 border-b border-border bg-background sticky top-0 z-10">
      <div className="flex items-center gap-3">
        <Button
          variant="ghost"
          size="sm"
          className="h-8 gap-1.5 text-muted-foreground hover:text-foreground"
          onClick={onBack}
        >
          <ArrowLeft className="h-4 w-4" />
          Back
        </Button>
        <Separator orientation="vertical" className="h-5" />
        <h1 className="text-lg font-accent">My Profile</h1>
      </div>
      <Button
        variant={isEditing ? "default" : "outline"}
        size="sm"
        className="h-8 gap-1.5"
        onClick={onToggleEditing}
      >
        <Edit3 className="h-3.5 w-3.5" />
        {isEditing ? "Save Changes" : "Edit Profile"}
      </Button>
    </div>
  );
}
