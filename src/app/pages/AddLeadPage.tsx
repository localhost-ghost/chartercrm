import React, { useState, useCallback, useEffect, useMemo, useRef } from "react";
import { AlertCircle, ArrowLeft } from "lucide-react";
import { toast } from "sonner";
import { Button } from "../components/ui/button";
import type { Lead } from "../components/table-variants/types";
import { createNextLeadId, cleanOptionalString } from "../lib/lead-utils";
import {
  FormData,
  FormField,
  INITIAL_FORM,
  validateAddLeadForm,
  combineDateAndTime,
  formatPhoneNumber,
} from "../components/add-lead/form-schema";
import {
  AddLeadContactSection,
  AddLeadTripSection,
  AddLeadPipelineSection,
  AddLeadClassificationSection,
} from "../components/add-lead/form-sections";

interface AddLeadPageProps {
  onSubmit: (lead: Lead) => void;
  existingLeadIds: string[];
  onCancel: () => void;
}

function formatCreatedAt(date: Date): string {
  return new Intl.DateTimeFormat(undefined, {
    month: "short",
    day: "2-digit",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  }).format(date);
}

export default function AddLeadPage({
  onSubmit,
  existingLeadIds,
  onCancel,
}: AddLeadPageProps) {
  const [form, setForm] = useState<FormData>(INITIAL_FORM);
  const [errors, setErrors] = useState<{ field: FormField | "tags"; message: string }[]>([]);
  const [submitted, setSubmitted] = useState(false);
  const [classificationOpen, setClassificationOpen] = useState(false);
  const [discardArmed, setDiscardArmed] = useState(false);
  const nameRef = useRef<HTMLInputElement>(null);
  const discardTimeoutRef = useRef<number | null>(null);
  const isDirty = useMemo(
    () => JSON.stringify(form) !== JSON.stringify(INITIAL_FORM),
    [form]
  );

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      // Avoid forcing focus on coarse pointers (typically mobile).
      if (window.matchMedia("(pointer: fine)").matches) {
        nameRef.current?.focus();
      }
    }, 100);
    return () => window.clearTimeout(timeoutId);
  }, []);

  useEffect(() => {
    if (!isDirty) return;
    const handleBeforeUnload = (event: BeforeUnloadEvent) => {
      event.preventDefault();
      event.returnValue = "";
    };
    window.addEventListener("beforeunload", handleBeforeUnload);
    return () => window.removeEventListener("beforeunload", handleBeforeUnload);
  }, [isDirty]);

  useEffect(() => {
    return () => {
      if (discardTimeoutRef.current) {
        window.clearTimeout(discardTimeoutRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (submitted) {
      setErrors(validateAddLeadForm(form));
    }
  }, [form, submitted]);

  const getError = useCallback(
    (field: FormField | "tags"): string | undefined => {
      if (!submitted) return undefined;
      return errors.find((error) => error.field === field)?.message;
    },
    [errors, submitted]
  );

  const updateField = useCallback((field: keyof FormData, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  }, []);

  const hasError = (field: FormField) => Boolean(getError(field));

  const inputClass = (field: FormField) =>
    `h-9 bg-muted/20 border-border focus:bg-background transition-colors ${
      hasError(field) ? "border-destructive focus-visible:ring-destructive/30" : ""
    }`;

  const handleSubmit = () => {
    setSubmitted(true);
    const validationErrors = validateAddLeadForm(form);
    setErrors(validationErrors);
    if (validationErrors.length > 0) return;

    const tripStart = combineDateAndTime(form.travelDate, form.pickupTime);
    let tripEnd = "";

    switch (form.tripType) {
      case "one-way":
        tripEnd = tripStart;
        break;
      case "same-day-round":
        tripEnd = combineDateAndTime(form.travelDate, form.returnTime);
        break;
      case "two-one-ways":
      case "multi-day":
        tripEnd = combineDateAndTime(form.returnDate, form.returnTime);
        break;
    }

    const nextId = createNextLeadId(existingLeadIds);
    const clientType = cleanOptionalString(form.clientType);
    const eventType = cleanOptionalString(form.eventType);
    const priority = cleanOptionalString(form.priority) as Lead["priority"] | undefined;

    const newLead: Lead = {
      id: nextId,
      name: form.name.trim(),
      phone: formatPhoneNumber(form.phone.trim()),
      email: form.email.trim().toLowerCase(),
      created: formatCreatedAt(new Date()),
      tripType: form.tripType,
      tripStart,
      tripEnd,
      fromLoc: form.fromLoc.trim(),
      toLoc: form.toLoc.trim(),
      pax: Number(form.pax),
      source: form.source,
      status: form.status,
      ...(clientType && { clientType }),
      ...(eventType && { eventType }),
      ...(priority && { priority }),
      ...(form.tags.length > 0 && { tags: form.tags }),
    };

    onSubmit(newLead);
  };

  const handleCancel = () => {
    if (isDirty && !discardArmed) {
      setDiscardArmed(true);
      toast.warning("Unsaved changes. Click Cancel again to discard.");
      if (discardTimeoutRef.current) window.clearTimeout(discardTimeoutRef.current);
      discardTimeoutRef.current = window.setTimeout(() => {
        setDiscardArmed(false);
      }, 4000);
      return;
    }

    if (discardTimeoutRef.current) {
      window.clearTimeout(discardTimeoutRef.current);
      discardTimeoutRef.current = null;
    }
    setDiscardArmed(false);
    onCancel();
  };

  return (
    <div className="h-screen flex flex-col bg-background">
      <div className="border-b border-border bg-card">
        <div className="max-w-4xl mx-auto px-6 py-4">
          <div className="flex items-center gap-4">
            <button
              type="button"
              aria-label="Go back to leads"
              onClick={handleCancel}
              className="h-8 w-8 rounded-full border border-border bg-muted/20 hover:bg-muted/50 flex items-center justify-center transition-colors"
            >
              <ArrowLeft className="h-4 w-4 text-foreground" />
            </button>

            <div className="flex-1">
              <h1 className="text-xl font-accent">New Lead</h1>
              <p className="text-xs text-muted-foreground mt-0.5">
                Add a new charter trip request to the pipeline.
              </p>
            </div>

            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" onClick={handleCancel} className="shadow-none">
                Cancel
              </Button>
              <Button
                size="sm"
                onClick={handleSubmit}
                className="bg-primary text-primary-foreground hover:bg-primary/90 shadow-none"
              >
                Add Lead
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto">
        <div className="max-w-4xl mx-auto px-6 pt-6 pb-[90px]">
          {submitted && errors.length > 0 && (
            <div
              className="mb-6 p-4 rounded-md border border-destructive/30 bg-destructive/5"
              aria-live="polite"
            >
              <p className="text-sm text-destructive flex items-center gap-2">
                <AlertCircle className="h-4 w-4" />
                {errors.length} {errors.length === 1 ? "field needs" : "fields need"} attention
              </p>
            </div>
          )}

          <div className="space-y-6">
            <AddLeadContactSection
              form={form}
              updateField={updateField}
              getError={getError}
              inputClass={inputClass}
              nameRef={nameRef}
            />

            <AddLeadTripSection
              form={form}
              updateField={updateField}
              getError={getError}
              inputClass={inputClass}
            />

            <AddLeadPipelineSection
              form={form}
              updateField={updateField}
              getError={getError}
              inputClass={inputClass}
            />

            <AddLeadClassificationSection
              form={form}
              classificationOpen={classificationOpen}
              onToggle={() => setClassificationOpen((prev) => !prev)}
              updateField={updateField}
              onAddTag={(tag) =>
                setForm((prev) => ({
                  ...prev,
                  tags: [...prev.tags, tag],
                }))
              }
              onRemoveTag={(idx) =>
                setForm((prev) => ({
                  ...prev,
                  tags: prev.tags.filter((_, index) => index !== idx),
                }))
              }
            />
          </div>
        </div>
      </div>
    </div>
  );
}
