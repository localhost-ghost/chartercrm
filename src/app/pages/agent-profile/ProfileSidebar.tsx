import { Bell, Camera, Check, Copy, Shield } from "lucide-react";

import { cn } from "@/lib/utils";

import { ImageWithFallback } from "../../components/figma/ImageWithFallback";
import { Input } from "../../components/ui/input";
import { Switch } from "../../components/ui/switch";
import {
  AGENT,
  CONTACT_FIELDS,
  NOTIFICATION_SETTINGS,
  STATUS_META,
} from "./data";

interface ProfileSidebarProps {
  isEditing: boolean;
  copiedField: string | null;
  onCopyToClipboard: (text: string, field: string) => void;
  notifNewLead: boolean;
  notifStatusChange: boolean;
  notifReminders: boolean;
  onNotifNewLeadChange: (value: boolean) => void;
  onNotifStatusChangeChange: (value: boolean) => void;
  onNotifRemindersChange: (value: boolean) => void;
}

export function ProfileSidebar({
  isEditing,
  copiedField,
  onCopyToClipboard,
  notifNewLead,
  notifStatusChange,
  notifReminders,
  onNotifNewLeadChange,
  onNotifStatusChangeChange,
  onNotifRemindersChange,
}: ProfileSidebarProps) {
  const statusMeta = STATUS_META[AGENT.status];

  return (
    <div className="lg:col-span-1 flex flex-col gap-5">
      <div className="bg-card rounded-lg border border-border overflow-hidden">
        <div className="h-20 bg-gradient-to-br from-[#dce8df] via-[#D6E4E5] to-[#d6e4ed]" />
        <div className="px-5 pb-5">
          <div className="relative -mt-10 mb-3">
            <div className="relative inline-block">
              <ImageWithFallback
                src={AGENT.avatar}
                alt={AGENT.name}
                width={80}
                height={80}
                className="w-20 h-20 rounded-full border-[3px] border-card object-cover"
              />
              <div
                className={cn(
                  "absolute bottom-1 right-1 w-4 h-4 rounded-full border-2 border-card",
                  statusMeta.dot
                )}
              />
              {isEditing && (
                <button
                  type="button"
                  aria-label="Change profile photo"
                  className="absolute bottom-0 right-0 w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center shadow-sm"
                >
                  <Camera className="h-3 w-3" />
                </button>
              )}
            </div>
          </div>
          <h2 className="font-accent text-foreground">{AGENT.name}</h2>
          <p className="text-sm text-muted-foreground mt-0.5">{AGENT.role}</p>
          <div className="flex items-center gap-2 mt-2">
            <div className={cn("w-2 h-2 rounded-full", statusMeta.dot)} />
            <span className="text-xs text-muted-foreground">{statusMeta.label}</span>
            <span className="text-muted-foreground/30">·</span>
            <span className="text-xs text-muted-foreground">Since {AGENT.joinDate}</span>
          </div>
          <p className="text-xs text-muted-foreground mt-3 leading-relaxed">
            {AGENT.bio}
          </p>
          <div className="flex flex-wrap gap-1.5 mt-3">
            {AGENT.specialties.map((specialty) => (
              <span
                key={specialty}
                className="px-2 py-0.5 rounded-full text-[10px] font-medium bg-[#dce8df]/60 text-[#3d5a44] border border-[#dce8df]"
              >
                {specialty}
              </span>
            ))}
          </div>
          <div className="flex flex-wrap gap-1.5 mt-2">
            {AGENT.certifications.map((certification) => (
              <span
                key={certification}
                className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-medium bg-[#F5E6CA]/40 text-[#6b5a30] border border-[#F5E6CA]/60"
              >
                <Shield className="h-2.5 w-2.5" />
                {certification}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-card rounded-lg border border-border p-5">
        <h3 className="text-sm font-accent text-foreground mb-3">Contact Details</h3>
        <div className="space-y-3">
          {CONTACT_FIELDS.map(({ icon: Icon, label, value, field }) => (
            <div key={field} className="flex items-start gap-3 group">
              <div className="w-7 h-7 rounded-md bg-muted/40 flex items-center justify-center flex-shrink-0 mt-0.5">
                <Icon className="h-3.5 w-3.5 text-muted-foreground" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-[10px] text-muted-foreground uppercase tracking-wider">{label}</p>
                {isEditing ? (
                  <Input
                    id={`contact-${field}`}
                    name={`contact-${field}`}
                    autoComplete={
                      field === "email" ? "email" : field === "phone" ? "tel" : "off"
                    }
                    spellCheck={field === "email" ? false : undefined}
                    defaultValue={value}
                    className="h-7 text-sm mt-0.5 px-2"
                  />
                ) : (
                  <div className="flex items-center gap-1.5">
                    <p className="text-sm text-foreground truncate">{value}</p>
                    <button
                      type="button"
                      aria-label={`Copy ${label}`}
                      onClick={() => onCopyToClipboard(value, field)}
                      className="opacity-0 group-hover:opacity-100 transition-opacity p-0.5 rounded hover:bg-muted/60"
                    >
                      {copiedField === field ? (
                        <Check className="h-3 w-3 text-emerald-600" />
                      ) : (
                        <Copy className="h-3 w-3 text-muted-foreground" />
                      )}
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-card rounded-lg border border-border p-5">
        <h3 className="text-sm font-accent text-foreground mb-3 flex items-center gap-2">
          <Bell className="h-3.5 w-3.5 text-muted-foreground" />
          Notifications
        </h3>
        <div className="space-y-3">
          {NOTIFICATION_SETTINGS.map(({ key, label, desc }) => {
            const checked =
              key === "notifNewLead"
                ? notifNewLead
                : key === "notifStatusChange"
                  ? notifStatusChange
                  : notifReminders;

            const onChange =
              key === "notifNewLead"
                ? onNotifNewLeadChange
                : key === "notifStatusChange"
                  ? onNotifStatusChangeChange
                  : onNotifRemindersChange;

            return (
              <div key={label} className="flex items-center justify-between gap-3">
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-foreground">{label}</p>
                  <p className="text-[11px] text-muted-foreground">{desc}</p>
                </div>
                <Switch checked={checked} onCheckedChange={onChange} />
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
