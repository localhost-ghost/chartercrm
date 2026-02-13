import React from "react";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { 
  Plus,
  Search,
  Filter,
  Download,
  Mail,
  Phone,
  User,
  MapPin,
  Calendar,
  Users
} from "lucide-react";
import { STATUS_CONFIG, PRIORITY_CONFIG, SOURCE_CONFIG, TRIP_TYPE_LABELS } from "../components/table-variants/types";

export default function DesignSystemPage() {
  return (
    <div className="h-full overflow-y-auto">
      <div className="p-8 space-y-12 max-w-6xl mx-auto pb-20">
        {/* Header */}
        <div className="space-y-2">
          <h1 className="text-3xl font-bold tracking-tight">CharterFlow Design System</h1>
          <p className="text-muted-foreground text-lg">
            Folk CRM / Notion-inspired aesthetic with 1px borders and Anthropic pastel colors
          </p>
        </div>

        {/* Typography */}
        <section className="space-y-6">
          <div>
            <h2 className="text-xl font-semibold border-b pb-3 mb-6">Typography</h2>
            <div className="space-y-6">
              <div className="bg-card rounded-lg border border-border p-6 space-y-4">
                <div>
                  <p className="text-xs text-muted-foreground uppercase tracking-wide mb-2">Headings - Space Grotesk</p>
                  <h1 className="mb-2">Heading 1 - Space Grotesk Medium</h1>
                  <h2 className="mb-2">Heading 2 - Space Grotesk Medium</h2>
                  <h3 className="mb-2">Heading 3 - Space Grotesk Medium</h3>
                  <h4>Heading 4 - Space Grotesk Medium</h4>
                </div>
                <div className="border-t pt-4">
                  <p className="text-xs text-muted-foreground uppercase tracking-wide mb-2">Body - Inter</p>
                  <p className="mb-2">Regular body text using Inter font family with -0.01em letter spacing</p>
                  <p className="text-sm text-muted-foreground">Muted foreground text with accessibility-darkened color (#595956)</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Color Palette */}
        <section className="space-y-6">
          <div>
            <h2 className="text-xl font-semibold border-b pb-3 mb-6">Color Palette</h2>
            
            <div className="space-y-6">
              {/* Anthropic Pastels */}
              <div>
                <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wide mb-3">Anthropic-Inspired Pastels</h3>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                  <div className="space-y-2">
                    <div className="h-24 w-full rounded-lg bg-pastel-clay border border-border flex items-center justify-center">
                      <span className="text-sm font-medium">Clay</span>
                    </div>
                    <div className="text-xs font-mono text-muted-foreground">#D7CEC7</div>
                  </div>
                  <div className="space-y-2">
                    <div className="h-24 w-full rounded-lg bg-pastel-sage border border-border flex items-center justify-center">
                      <span className="text-sm font-medium">Sage</span>
                    </div>
                    <div className="text-xs font-mono text-muted-foreground">#DAE5D0</div>
                  </div>
                  <div className="space-y-2">
                    <div className="h-24 w-full rounded-lg bg-pastel-sand border border-border flex items-center justify-center">
                      <span className="text-sm font-medium">Sand</span>
                    </div>
                    <div className="text-xs font-mono text-muted-foreground">#F5E6CA</div>
                  </div>
                  <div className="space-y-2">
                    <div className="h-24 w-full rounded-lg bg-pastel-mist border border-border flex items-center justify-center">
                      <span className="text-sm font-medium">Mist</span>
                    </div>
                    <div className="text-xs font-mono text-muted-foreground">#F4F4F2</div>
                  </div>
                  <div className="space-y-2">
                    <div className="h-24 w-full rounded-lg bg-pastel-coral border border-border flex items-center justify-center">
                      <span className="text-sm font-medium">Coral</span>
                    </div>
                    <div className="text-xs font-mono text-muted-foreground">#F2D2BD</div>
                  </div>
                  <div className="space-y-2">
                    <div className="h-24 w-full rounded-lg bg-pastel-blue border border-border flex items-center justify-center">
                      <span className="text-sm font-medium">Blue</span>
                    </div>
                    <div className="text-xs font-mono text-muted-foreground">#D6E4E5</div>
                  </div>
                </div>
              </div>

              {/* Base Colors */}
              <div>
                <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wide mb-3">Base Colors</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="space-y-2">
                    <div className="h-20 w-full rounded-lg bg-background border border-border flex items-center justify-center">
                      <span className="text-sm font-medium">Background</span>
                    </div>
                    <div className="text-xs font-mono text-muted-foreground">#F8F8F6</div>
                  </div>
                  <div className="space-y-2">
                    <div className="h-20 w-full rounded-lg bg-card border border-border flex items-center justify-center">
                      <span className="text-sm font-medium">Card</span>
                    </div>
                    <div className="text-xs font-mono text-muted-foreground">#FFFFFF</div>
                  </div>
                  <div className="space-y-2">
                    <div className="h-20 w-full rounded-lg bg-muted border border-border flex items-center justify-center">
                      <span className="text-sm font-medium">Muted</span>
                    </div>
                    <div className="text-xs font-mono text-muted-foreground">#EBEBE8</div>
                  </div>
                  <div className="space-y-2">
                    <div className="h-20 w-full rounded-lg bg-border border border-border flex items-center justify-center">
                      <span className="text-sm font-medium">Border</span>
                    </div>
                    <div className="text-xs font-mono text-muted-foreground">#E2E2DF</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Buttons */}
        <section className="space-y-6">
          <div>
            <h2 className="text-xl font-semibold border-b pb-3 mb-6">Buttons</h2>
            <div className="bg-card rounded-lg border border-border p-6">
              <div className="space-y-6">
                <div>
                  <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wide mb-3">Variants</h3>
                  <div className="flex flex-wrap gap-3 items-center">
                    <Button>Default</Button>
                    <Button variant="secondary">Secondary</Button>
                    <Button variant="outline">Outline</Button>
                    <Button variant="ghost">Ghost</Button>
                    <Button variant="destructive">Destructive</Button>
                  </div>
                </div>
                <div className="border-t pt-6">
                  <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wide mb-3">Sizes & Icons</h3>
                  <div className="flex flex-wrap gap-3 items-center">
                    <Button size="sm">Small</Button>
                    <Button>Default</Button>
                    <Button size="lg">Large</Button>
                    <Button size="icon" aria-label="Add item"><Plus className="h-4 w-4" /></Button>
                    <Button variant="outline" size="sm">
                      <Search className="h-4 w-4 mr-2" />
                      Search
                    </Button>
                    <Button variant="outline" size="sm">
                      <Filter className="h-4 w-4 mr-2" />
                      Filter
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Status & Priority Badges */}
        <section className="space-y-6">
          <div>
            <h2 className="text-xl font-semibold border-b pb-3 mb-6">Badges</h2>
            <div className="space-y-6">
              {/* Status Badges */}
              <div className="bg-card rounded-lg border border-border p-6">
                <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wide mb-4">Lead Status</h3>
                <div className="flex flex-wrap gap-3">
                  {Object.entries(STATUS_CONFIG).map(([status, config]) => (
                    <div key={status} className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md border border-border" style={{ backgroundColor: config.bg }}>
                      <div className={`h-2 w-2 rounded-full ${config.dot}`} />
                      <span className={`text-sm font-medium ${config.text}`}>{config.label}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Priority Badges */}
              <div className="bg-card rounded-lg border border-border p-6">
                <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wide mb-4">Priority Levels</h3>
                <div className="flex flex-wrap gap-3">
                  {Object.entries(PRIORITY_CONFIG).map(([priority, config]) => (
                    <div key={priority} className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md border border-border" style={{ backgroundColor: config.bg }}>
                      <div className={`h-2 w-2 rounded-full ${config.dot}`} />
                      <span className={`text-sm font-medium ${config.text}`}>{priority}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Source Badges */}
              <div className="bg-card rounded-lg border border-border p-6">
                <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wide mb-4">Lead Sources</h3>
                <div className="flex flex-wrap gap-3">
                  {Object.entries(SOURCE_CONFIG).map(([source, config]) => (
                    <div key={source} className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md border border-border bg-muted/50">
                      <span className="text-sm">{config.icon}</span>
                      <span className="text-sm font-medium">{config.label}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Standard Badge Variants */}
              <div className="bg-card rounded-lg border border-border p-6">
                <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wide mb-4">Standard Variants</h3>
                <div className="flex flex-wrap gap-3">
                  <Badge>Default</Badge>
                  <Badge variant="secondary">Secondary</Badge>
                  <Badge variant="outline">Outline</Badge>
                  <Badge variant="success">Success</Badge>
                  <Badge variant="warning">Warning</Badge>
                  <Badge variant="destructive">Destructive</Badge>
                  <Badge variant="neutral">Neutral</Badge>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Form Inputs */}
        <section className="space-y-6">
          <div>
            <h2 className="text-xl font-semibold border-b pb-3 mb-6">Form Inputs</h2>
            <div className="bg-card rounded-lg border border-border p-6">
              <div className="space-y-6 max-w-2xl">
                <div>
                  <Label htmlFor="demo-name" className="text-xs text-muted-foreground mb-1.5">
                    Full Name <span className="text-destructive">*</span>
                  </Label>
                  <Input id="demo-name" placeholder="e.g. Sarah Miller" />
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="demo-phone" className="text-xs text-muted-foreground mb-1.5">
                      <Phone className="h-3 w-3 inline mr-1" />
                      Phone
                    </Label>
                    <Input id="demo-phone" type="tel" placeholder="(555) 123-4567" />
                  </div>
                  <div>
                    <Label htmlFor="demo-email" className="text-xs text-muted-foreground mb-1.5">
                      <Mail className="h-3 w-3 inline mr-1" />
                      Email
                    </Label>
                    <Input id="demo-email" type="email" placeholder="sarah@company.com" />
                  </div>
                </div>

                <div>
                  <Label htmlFor="demo-search" className="text-xs text-muted-foreground mb-1.5">
                    Search
                  </Label>
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input id="demo-search" placeholder="Search leads…" className="pl-9" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Trip Types */}
        <section className="space-y-6">
          <div>
            <h2 className="text-xl font-semibold border-b pb-3 mb-6">Trip Types</h2>
            <div className="bg-card rounded-lg border border-border p-6">
              <div className="flex flex-wrap gap-3">
                {Object.entries(TRIP_TYPE_LABELS).map(([key, label]) => (
                  <div key={key} className="px-3 py-1.5 rounded-md border border-border bg-background text-sm font-medium">
                    {label}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Layout Principles */}
        <section className="space-y-6">
          <div>
            <h2 className="text-xl font-semibold border-b pb-3 mb-6">Layout Principles</h2>
            <div className="space-y-4">
              <div className="bg-card rounded-lg border border-border p-6">
                <h3 className="text-sm font-medium mb-3">1px Borders</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  All borders use 1px width for a clean, lightweight aesthetic inspired by Folk CRM and Notion.
                </p>
                <div className="grid grid-cols-3 gap-4">
                  <div className="p-4 border border-border rounded-md">
                    <div className="text-xs text-muted-foreground">Card Border</div>
                  </div>
                  <div className="p-4 border border-border rounded-md">
                    <div className="text-xs text-muted-foreground">1px Width</div>
                  </div>
                  <div className="p-4 border border-border rounded-md">
                    <div className="text-xs text-muted-foreground">Consistent</div>
                  </div>
                </div>
              </div>

              <div className="bg-card rounded-lg border border-border p-6">
                <h3 className="text-sm font-medium mb-3">Table Layout</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Two table variants: <strong>Standard</strong> (untouched GroupedRows layout) and <strong>Balanced</strong> (table-fixed with colgroup, merged Status into Lead column)
                </p>
              </div>

              <div className="bg-card rounded-lg border border-border p-6">
                <h3 className="text-sm font-medium mb-3">Auto-Hide Sidebar</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  56px collapsed (icons only with right-side tooltips) → 240px expanded on hover as floating overlay with soft shadow
                </p>
              </div>

              <div className="bg-card rounded-lg border border-border p-6">
                <h3 className="text-sm font-medium mb-3">Spacing & Padding</h3>
                <p className="text-sm text-muted-foreground">
                  Consistent use of Tailwind spacing scale. Forms use 90px bottom padding for comfortable scrolling.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Component Features */}
        <section className="space-y-6">
          <div>
            <h2 className="text-xl font-semibold border-b pb-3 mb-6">Key Features</h2>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-card rounded-lg border border-border p-6">
                <h3 className="text-sm font-medium mb-2">Notion-Style Query Builder</h3>
                <p className="text-sm text-muted-foreground">
                  Advanced filtering with AND/OR logic, field selection, and operator choices
                </p>
              </div>
              <div className="bg-card rounded-lg border border-border p-6">
                <h3 className="text-sm font-medium mb-2">Sort System Variants</h3>
                <p className="text-sm text-muted-foreground">
                  Three UI modes: Dropdown, Quick Pills, and Sort Builder for flexible sorting
                </p>
              </div>
              <div className="bg-card rounded-lg border border-border p-6">
                <h3 className="text-sm font-medium mb-2">Lead Detail View</h3>
                <p className="text-sm text-muted-foreground">
                  Two-column layout with filterable timeline and inline note composer
                </p>
              </div>
              <div className="bg-card rounded-lg border border-border p-6">
                <h3 className="text-sm font-medium mb-2">Full-Page Add Lead</h3>
                <p className="text-sm text-muted-foreground">
                  Dedicated page with sticky header, scrollable form, and persistent state
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Design Philosophy */}
        <section className="space-y-6">
          <div>
            <h2 className="text-xl font-semibold border-b pb-3 mb-6">Design Philosophy</h2>
            <div className="bg-pastel-sage/30 rounded-lg border border-border p-8">
              <blockquote className="space-y-4">
                <p className="text-base leading-relaxed">
                  CharterFlow's design combines the clean minimalism of Folk CRM with Notion's intuitive information architecture.
                  Anthropic's soft pastel palette brings warmth and sophistication, while Space Grotesk headings paired with
                  Inter body text create a modern, professional feel.
                </p>
                <p className="text-base leading-relaxed">
                  Every interaction is designed to feel lightweight and responsive, with 1px borders maintaining visual
                  clarity without overwhelming the content. Accessibility is paramount—all text colors meet WCAG contrast
                  requirements, with muted foreground darkened to #595956 for improved readability.
                </p>
              </blockquote>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
