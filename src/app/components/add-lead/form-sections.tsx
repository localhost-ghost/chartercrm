import React from "react";
import { cn } from "@/lib/utils";
import { Label } from "../ui/label";
import { Input } from "../ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import {
  User,
  Phone,
  Mail,
  MapPin,
  Calendar,
  Users,
  ChevronDown,
  Tag,
  Flag,
  Layers,
} from "lucide-react";
import { CLIENT_TYPES, EVENT_TYPES } from "../table-variants/types";
import { FieldErrorMsg, SectionLabel, TagInput } from "./form-parts";
import {
  FormData,
  FormField,
  TRIP_TYPES,
  SOURCES,
  STATUSES,
  NONE_OPTION_VALUE,
  needsReturnDate,
  needsReturnTime,
  getTripDateLabels,
} from "./form-schema";

type GetError = (field: FormField | "tags") => string | undefined;
type UpdateField = (field: keyof FormData, value: string) => void;
type InputClass = (field: FormField) => string;

interface SectionBaseProps {
  form: FormData;
  updateField: UpdateField;
  getError: GetError;
  inputClass: InputClass;
}

interface ContactSectionProps extends SectionBaseProps {
  nameRef: React.Ref<HTMLInputElement>;
}

export function AddLeadContactSection({
  form,
  updateField,
  getError,
  inputClass,
  nameRef,
}: ContactSectionProps) {
  return (
    <section className="bg-card rounded-lg border border-border p-6">
      <SectionLabel icon={<User className="h-3 w-3" />}>Contact</SectionLabel>
      <div className="grid grid-cols-3 gap-3">
        <div>
          <Label htmlFor="lead-name" className="text-xs text-muted-foreground mb-1.5">
            Full Name <span className="text-destructive">*</span>
          </Label>
          <Input
            ref={nameRef}
            id="lead-name"
            name="lead-name"
            autoComplete="name"
            placeholder="e.g. Sarah Miller"
            value={form.name}
            onChange={(e) => updateField("name", e.target.value)}
            className={inputClass("name")}
          />
          <FieldErrorMsg message={getError("name")} />
        </div>

        <div>
          <Label htmlFor="lead-phone" className="text-xs text-muted-foreground mb-1.5">
            <Phone className="h-3 w-3 inline mr-1" />
            Phone <span className="text-destructive">*</span>
          </Label>
          <Input
            id="lead-phone"
            name="lead-phone"
            type="tel"
            autoComplete="tel"
            placeholder="(555) 123-4567"
            value={form.phone}
            onChange={(e) => updateField("phone", e.target.value)}
            className={inputClass("phone")}
          />
          <FieldErrorMsg message={getError("phone")} />
        </div>

        <div>
          <Label htmlFor="lead-email" className="text-xs text-muted-foreground mb-1.5">
            <Mail className="h-3 w-3 inline mr-1" />
            Email <span className="text-destructive">*</span>
          </Label>
          <Input
            id="lead-email"
            name="lead-email"
            type="email"
            autoComplete="email"
            spellCheck={false}
            placeholder="sarah@company.com"
            value={form.email}
            onChange={(e) => updateField("email", e.target.value)}
            className={inputClass("email")}
          />
          <FieldErrorMsg message={getError("email")} />
        </div>
      </div>
    </section>
  );
}

export function AddLeadTripSection({
  form,
  updateField,
  getError,
  inputClass,
}: SectionBaseProps) {
  const showReturnDate = needsReturnDate(form.tripType);
  const showReturnTime = needsReturnTime(form.tripType);
  const dateLabels = getTripDateLabels(form.tripType);

  return (
    <section className="bg-card rounded-lg border border-border p-6">
      <SectionLabel icon={<MapPin className="h-3 w-3" />}>Trip Details</SectionLabel>
      <div className="space-y-3">
        <div>
          <Label className="text-xs text-muted-foreground mb-1.5">
            Trip Type <span className="text-destructive">*</span>
          </Label>
          <div className="flex rounded-lg border border-border overflow-hidden">
            {TRIP_TYPES.map((tripType) => (
              <button
                key={tripType.value}
                type="button"
                onClick={() => updateField("tripType", tripType.value)}
                className={cn(
                  "flex-1 py-2 text-[11px] font-medium transition-colors border-r border-border last:border-r-0",
                  form.tripType === tripType.value
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted/20 text-muted-foreground hover:bg-muted/40"
                )}
              >
                {tripType.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <Label htmlFor="lead-from" className="text-xs text-muted-foreground mb-1.5">
              Pickup Location <span className="text-destructive">*</span>
            </Label>
            <Input
              id="lead-from"
              name="lead-from"
              autoComplete="off"
              placeholder="SFO Airport, CA"
              value={form.fromLoc}
              onChange={(e) => updateField("fromLoc", e.target.value)}
              className={inputClass("fromLoc")}
            />
            <FieldErrorMsg message={getError("fromLoc")} />
          </div>

          <div>
            <Label htmlFor="lead-to" className="text-xs text-muted-foreground mb-1.5">
              Dropoff Location <span className="text-destructive">*</span>
            </Label>
            <Input
              id="lead-to"
              name="lead-to"
              autoComplete="off"
              placeholder="Moscone Center, CA"
              value={form.toLoc}
              onChange={(e) => updateField("toLoc", e.target.value)}
              className={inputClass("toLoc")}
            />
            <FieldErrorMsg message={getError("toLoc")} />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <Label htmlFor="lead-traveldate" className="text-xs text-muted-foreground mb-1.5">
              <Calendar className="h-3 w-3 inline mr-1" />
              {dateLabels.dateLabel} <span className="text-destructive">*</span>
            </Label>
            <Input
              id="lead-traveldate"
              name="lead-traveldate"
              type="date"
              autoComplete="off"
              value={form.travelDate}
              onChange={(e) => updateField("travelDate", e.target.value)}
              className={inputClass("travelDate")}
            />
            <FieldErrorMsg message={getError("travelDate")} />
          </div>

          <div>
            <Label htmlFor="lead-pickuptime" className="text-xs text-muted-foreground mb-1.5">
              {dateLabels.timeLabel} <span className="text-destructive">*</span>
            </Label>
            <Input
              id="lead-pickuptime"
              name="lead-pickuptime"
              type="time"
              autoComplete="off"
              value={form.pickupTime}
              onChange={(e) => updateField("pickupTime", e.target.value)}
              className={inputClass("pickupTime")}
            />
            <FieldErrorMsg message={getError("pickupTime")} />
          </div>
        </div>

        {(showReturnDate || showReturnTime) && (
          <div className="grid grid-cols-2 gap-3">
            {showReturnDate ? (
              <div>
                <Label htmlFor="lead-returndate" className="text-xs text-muted-foreground mb-1.5">
                  <Calendar className="h-3 w-3 inline mr-1" />
                  {dateLabels.returnDateLabel} <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="lead-returndate"
                  name="lead-returndate"
                  type="date"
                  autoComplete="off"
                  value={form.returnDate}
                  onChange={(e) => updateField("returnDate", e.target.value)}
                  className={inputClass("returnDate")}
                />
                <FieldErrorMsg message={getError("returnDate")} />
              </div>
            ) : (
              <div />
            )}

            {showReturnTime && (
              <div>
                <Label htmlFor="lead-returntime" className="text-xs text-muted-foreground mb-1.5">
                  {dateLabels.returnTimeLabel} <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="lead-returntime"
                  name="lead-returntime"
                  type="time"
                  autoComplete="off"
                  value={form.returnTime}
                  onChange={(e) => updateField("returnTime", e.target.value)}
                  className={inputClass("returnTime")}
                />
                <FieldErrorMsg message={getError("returnTime")} />
              </div>
            )}
          </div>
        )}

        <div>
          <Label htmlFor="lead-pax" className="text-xs text-muted-foreground mb-1.5">
            <Users className="h-3 w-3 inline mr-1" />
            Passengers <span className="text-destructive">*</span>
          </Label>
          <Input
            id="lead-pax"
            name="lead-pax"
            type="number"
            autoComplete="off"
            min="1"
            max="500"
            placeholder="e.g. 45"
            value={form.pax}
            onChange={(e) => updateField("pax", e.target.value)}
            className={inputClass("pax")}
          />
          <FieldErrorMsg message={getError("pax")} />
        </div>
      </div>
    </section>
  );
}

export function AddLeadPipelineSection({
  form,
  updateField,
  getError,
  inputClass,
}: SectionBaseProps) {
  const sourceClass = `${inputClass("source")} ${getError("source") ? "border-destructive" : ""}`;

  return (
    <section className="bg-card rounded-lg border border-border p-6">
      <SectionLabel icon={<Layers className="h-3 w-3" />}>Pipeline</SectionLabel>
      <div className="grid grid-cols-2 gap-3">
        <div>
          <Label htmlFor="lead-source" className="text-xs text-muted-foreground mb-1.5">
            Source <span className="text-destructive">*</span>
          </Label>
          <Select value={form.source} onValueChange={(value) => updateField("source", value)}>
            <SelectTrigger id="lead-source" className={sourceClass}>
              <SelectValue placeholder="Select source…" />
            </SelectTrigger>
            <SelectContent>
              {SOURCES.map((source) => (
                <SelectItem key={source} value={source}>
                  {source}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <FieldErrorMsg message={getError("source")} />
        </div>

        <div>
          <Label htmlFor="lead-status" className="text-xs text-muted-foreground mb-1.5">
            Status <span className="text-destructive">*</span>
          </Label>
          <Select value={form.status} onValueChange={(value) => updateField("status", value)}>
            <SelectTrigger id="lead-status" className={inputClass("status")}>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {STATUSES.map((status) => (
                <SelectItem key={status} value={status}>
                  {status}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>
    </section>
  );
}

interface ClassificationSectionProps {
  form: FormData;
  classificationOpen: boolean;
  onToggle: () => void;
  updateField: UpdateField;
  onAddTag: (tag: string) => void;
  onRemoveTag: (index: number) => void;
}

export function AddLeadClassificationSection({
  form,
  classificationOpen,
  onToggle,
  updateField,
  onAddTag,
  onRemoveTag,
}: ClassificationSectionProps) {
  const classificationCount =
    [form.clientType, form.eventType, form.priority].filter(Boolean).length +
    (form.tags.length > 0 ? 1 : 0);

  return (
    <section className="bg-card rounded-lg border border-border">
      <button
        type="button"
        onClick={onToggle}
        className="w-full px-6 py-4 flex items-center justify-between hover:bg-muted/20 transition-colors rounded-lg"
      >
        <div className="flex items-center gap-2 text-xs text-muted-foreground uppercase tracking-wider font-medium">
          <Tag className="h-3 w-3" />
          Classification
          {classificationCount > 0 && (
            <span className="ml-1 px-1.5 py-0.5 rounded-full bg-primary/10 text-primary text-[10px] font-medium">
              {classificationCount}
            </span>
          )}
        </div>

        <ChevronDown
          className={cn(
            "h-4 w-4 text-muted-foreground transition-transform",
            classificationOpen && "rotate-180"
          )}
        />
      </button>

      {classificationOpen && (
        <div className="px-6 pb-6 pt-2 space-y-3 border-t border-border/50">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <Label htmlFor="lead-clienttype" className="text-xs text-muted-foreground mb-1.5">
                Client Type
              </Label>
              <Select
                value={form.clientType || NONE_OPTION_VALUE}
                onValueChange={(value) =>
                  updateField("clientType", value === NONE_OPTION_VALUE ? "" : value)
                }
              >
                <SelectTrigger id="lead-clienttype" className="h-9 bg-muted/20 border-border focus:bg-background transition-colors">
                  <SelectValue placeholder="None" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value={NONE_OPTION_VALUE}>None</SelectItem>
                  {CLIENT_TYPES.map((clientType) => (
                    <SelectItem key={clientType} value={clientType}>
                      {clientType}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="lead-eventtype" className="text-xs text-muted-foreground mb-1.5">
                Event Type
              </Label>
              <Select
                value={form.eventType || NONE_OPTION_VALUE}
                onValueChange={(value) =>
                  updateField("eventType", value === NONE_OPTION_VALUE ? "" : value)
                }
              >
                <SelectTrigger id="lead-eventtype" className="h-9 bg-muted/20 border-border focus:bg-background transition-colors">
                  <SelectValue placeholder="None" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value={NONE_OPTION_VALUE}>None</SelectItem>
                  {EVENT_TYPES.map((eventType) => (
                    <SelectItem key={eventType} value={eventType}>
                      {eventType}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div>
            <Label htmlFor="lead-priority" className="text-xs text-muted-foreground mb-1.5">
              <Flag className="h-3 w-3 inline mr-1" />
              Priority
            </Label>
            <Select
              value={form.priority || NONE_OPTION_VALUE}
              onValueChange={(value) =>
                updateField("priority", value === NONE_OPTION_VALUE ? "" : value)
              }
            >
              <SelectTrigger id="lead-priority" className="h-9 bg-muted/20 border-border focus:bg-background transition-colors">
                <SelectValue placeholder="None" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value={NONE_OPTION_VALUE}>None</SelectItem>
                <SelectItem value="Low">Low</SelectItem>
                <SelectItem value="Medium">Medium</SelectItem>
                <SelectItem value="High">High</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label className="text-xs text-muted-foreground mb-1.5">Tags</Label>
            <TagInput tags={form.tags} onAdd={onAddTag} onRemove={onRemoveTag} />
          </div>
        </div>
      )}
    </section>
  );
}
