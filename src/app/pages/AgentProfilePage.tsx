import { useState } from "react";
import { toast } from "sonner";

import { ProfileHeader } from "./agent-profile/ProfileHeader";
import { ProfileInsights } from "./agent-profile/ProfileInsights";
import { ProfileSidebar } from "./agent-profile/ProfileSidebar";

interface AgentProfilePageProps {
  onBack?: () => void;
}

export default function AgentProfilePage({ onBack }: AgentProfilePageProps) {
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [isEditing, setIsEditing] = useState(false);

  const [notifNewLead, setNotifNewLead] = useState(true);
  const [notifStatusChange, setNotifStatusChange] = useState(true);
  const [notifReminders, setNotifReminders] = useState(false);

  const copyToClipboard = (text: string, field: string) => {
    navigator.clipboard.writeText(text).catch(() => {});
    setCopiedField(field);
    toast.success("Copied to clipboard");
    setTimeout(() => setCopiedField(null), 2000);
  };

  const toggleEditing = () => {
    if (isEditing) {
      toast.success("Profile saved");
    }
    setIsEditing(!isEditing);
  };

  return (
    <div className="h-full flex flex-col bg-background">
      <ProfileHeader
        onBack={onBack}
        isEditing={isEditing}
        onToggleEditing={toggleEditing}
      />

      <div className="flex-1 overflow-auto">
        <div className="max-w-6xl mx-auto px-6 py-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <ProfileSidebar
              isEditing={isEditing}
              copiedField={copiedField}
              onCopyToClipboard={copyToClipboard}
              notifNewLead={notifNewLead}
              notifStatusChange={notifStatusChange}
              notifReminders={notifReminders}
              onNotifNewLeadChange={setNotifNewLead}
              onNotifStatusChangeChange={setNotifStatusChange}
              onNotifRemindersChange={setNotifReminders}
            />
            <ProfileInsights />
          </div>
        </div>
      </div>
    </div>
  );
}
