import React from "react";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "../components/ui/table";
import { Avatar, AvatarFallback, AvatarImage } from "../components/ui/avatar";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { 
  MoreHorizontal, 
  Search, 
  Filter, 
  Download, 
  Plus, 
  ArrowUpDown,
  Mail,
  Phone
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";

// Mock Data
const contacts = [
  {
    id: 1,
    name: "Sarah Miller",
    company: "Acme Corp",
    role: "Event Coordinator",
    email: "sarah.miller@acme.com",
    phone: "+1 (555) 123-4567",
    status: "Active",
    lastContact: "2 days ago",
    totalSpend: "$12,450",
    avatar: "https://images.unsplash.com/photo-1649589244330-09ca58e4fa64?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBwb3J0cmFpdCUyMHdvbWFufGVufDF8fHx8MTc3MDM5MTE2N3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
  },
  {
    id: 2,
    name: "David Chen",
    company: "TechFlow Inc.",
    role: "Operations Manager",
    email: "david.c@techflow.io",
    phone: "+1 (555) 987-6543",
    status: "Lead",
    lastContact: "1 week ago",
    totalSpend: "$0",
    avatar: "https://images.unsplash.com/photo-1554765345-6ad6a5417cde?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBwb3J0cmFpdCUyMG1hbnxlbnwxfHx8fDE3NzA0NTQ5NjZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
  },
  {
    id: 3,
    name: "Emily Johnson",
    company: "Westside School",
    role: "Administrator",
    email: "admin@westsideschool.edu",
    phone: "+1 (555) 456-7890",
    status: "Active",
    lastContact: "Yesterday",
    totalSpend: "$45,200",
    avatar: null // Fallback
  },
  {
    id: 4,
    name: "Michael Ross",
    company: "Global Logistics",
    role: "Logistics Director",
    email: "m.ross@globallogistics.com",
    phone: "+1 (555) 222-3333",
    status: "Inactive",
    lastContact: "3 months ago",
    totalSpend: "$8,900",
    avatar: null
  },
  {
    id: 5,
    name: "Jessica Lee",
    company: "Wedding Planner Co.",
    role: "Owner",
    email: "jess@weddingplanner.co",
    phone: "+1 (555) 777-8888",
    status: "Lead",
    lastContact: "5 hours ago",
    totalSpend: "$2,500",
    avatar: null
  }
];

export default function ContactsPage() {
  return (
    <div className="h-full flex flex-col bg-background">
      {/* Header Toolbar */}
      <div className="flex items-center justify-between px-6 py-3 border-b bg-background sticky top-0 z-10">
        <div className="flex items-center gap-4">
            <h1 className="text-xl font-bold font-accent">Contacts</h1>
            <Badge variant="outline" className="text-xs text-muted-foreground font-normal">
                {contacts.length} Records
            </Badge>
        </div>
        <div className="flex items-center gap-3">
            <div className="relative w-64">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input 
                    name="contact-search"
                    autoComplete="off"
                    aria-label="Search contacts by name or company"
                    placeholder="Search by name, company…" 
                    className="pl-9 h-9 bg-muted/30 border-muted"
                />
            </div>
            <Button variant="outline" size="sm" className="h-9">
                <Filter className="mr-2 h-4 w-4" />
                Filter
            </Button>
            <Button variant="outline" size="sm" className="h-9">
                <Download className="mr-2 h-4 w-4" />
                Export
            </Button>
            <Button size="sm" className="h-9">
                <Plus className="mr-2 h-4 w-4" />
                Add Contact
            </Button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-auto p-0">
        <Table>
            <TableHeader className="bg-muted/20 sticky top-0 z-10 backdrop-blur-sm">
                <TableRow className="hover:bg-transparent border-b border-border/60">
                    <TableHead className="w-[50px] pl-6">
                        <input
                          type="checkbox"
                          aria-label="Select all contacts"
                          className="translate-y-0.5 rounded border-gray-300"
                        />
                    </TableHead>
                    <TableHead className="min-w-[200px]">
                        <Button variant="ghost" size="sm" className="-ml-3 h-8 text-xs font-semibold hover:bg-transparent">
                            Name <ArrowUpDown className="ml-2 h-3 w-3" />
                        </Button>
                    </TableHead>
                    <TableHead className="min-w-[150px] text-xs font-semibold">Company</TableHead>
                    <TableHead className="min-w-[200px] text-xs font-semibold">Contact Info</TableHead>
                    <TableHead className="w-[100px] text-xs font-semibold">Status</TableHead>
                    <TableHead className="text-right text-xs font-semibold">Total Spend</TableHead>
                    <TableHead className="text-right text-xs font-semibold pr-6">Last Activity</TableHead>
                    <TableHead className="w-[50px]"></TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {contacts.map((contact) => (
                    <TableRow key={contact.id} className="group hover:bg-muted/30 border-b border-border/40">
                        <TableCell className="pl-6">
                             <input
                               type="checkbox"
                               aria-label={`Select contact ${contact.name}`}
                               className="translate-y-0.5 rounded border-gray-300"
                             />
                        </TableCell>
                        <TableCell>
                            <div className="flex items-center gap-3">
                                <Avatar className="h-8 w-8">
                                    <AvatarImage
                                      src={contact.avatar || undefined}
                                      alt={`${contact.name} avatar`}
                                    />
                                    <AvatarFallback className="bg-pastel-blue text-xs font-medium text-blue-900">
                                        {contact.name.split(' ').map(n => n[0]).join('')}
                                    </AvatarFallback>
                                </Avatar>
                                <div className="flex flex-col">
                                    <span className="font-medium text-sm text-foreground">{contact.name}</span>
                                    <span className="text-xs text-muted-foreground">{contact.role}</span>
                                </div>
                            </div>
                        </TableCell>
                        <TableCell>
                            <span className="text-sm text-foreground/80">{contact.company}</span>
                        </TableCell>
                        <TableCell>
                            <div className="flex flex-col gap-1">
                                <div className="flex items-center gap-2 text-xs text-muted-foreground group-hover:text-foreground transition-colors">
                                    <Mail className="h-3 w-3" />
                                    {contact.email}
                                </div>
                                <div className="flex items-center gap-2 text-xs text-muted-foreground group-hover:text-foreground transition-colors">
                                    <Phone className="h-3 w-3" />
                                    {contact.phone}
                                </div>
                            </div>
                        </TableCell>
                        <TableCell>
                            <Badge 
                                variant={
                                    contact.status === 'Active' ? 'success' : 
                                    contact.status === 'Lead' ? 'warning' : 'secondary'
                                }
                                className="font-normal"
                            >
                                {contact.status}
                            </Badge>
                        </TableCell>
                        <TableCell className="text-right font-mono text-sm">
                            {contact.totalSpend}
                        </TableCell>
                        <TableCell className="text-right text-sm text-muted-foreground pr-6">
                            {contact.lastContact}
                        </TableCell>
                        <TableCell>
                            <Button
                              variant="ghost"
                              size="icon"
                              aria-label={`Open actions for ${contact.name}`}
                              className="h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity"
                            >
                                <MoreHorizontal className="h-4 w-4 text-muted-foreground" />
                            </Button>
                        </TableCell>
                    </TableRow>
                ))}
            </TableBody>
        </Table>
      </div>
    </div>
  );
}
