import { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { CheckCircle2, Clock, XCircle, MapPin, Calendar, Users, FileText, Search } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface Project {
  id: string;
  name: string;
  location: string;
  status: 'pending' | 'approved' | 'rejected' | 'active';
  organization: string;
  credits: number;
  submittedDate: string;
  type: string;
}

export default function Projects() {
  const { user } = useAuth();
  const { toast } = useToast();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const projects: Project[] = [
    {
      id: 'BR-2024-001',
      name: 'Sundarbans Mangrove Restoration',
      location: 'West Bengal',
      status: 'active',
      organization: 'Coastal Conservation India',
      credits: 12450,
      submittedDate: '2024-01-15',
      type: 'Mangrove Restoration',
    },
    {
      id: 'BR-2024-002',
      name: 'Rann of Kutch Seagrass Conservation',
      location: 'Gujarat',
      status: 'pending',
      organization: 'Marine Biodiversity Trust',
      credits: 0,
      submittedDate: '2024-03-10',
      type: 'Seagrass Protection',
    },
    {
      id: 'BR-2024-003',
      name: 'Godavari Delta Blue Carbon',
      location: 'Andhra Pradesh',
      status: 'approved',
      organization: 'Delta Ecosystem Foundation',
      credits: 18640,
      submittedDate: '2023-11-20',
      type: 'Wetland Conservation',
    },
    {
      id: 'BR-2024-004',
      name: 'Pichavaram Mangrove Expansion',
      location: 'Tamil Nadu',
      status: 'active',
      organization: 'South India Marine Trust',
      credits: 9820,
      submittedDate: '2024-02-01',
      type: 'Mangrove Restoration',
    },
    {
      id: 'BR-2024-005',
      name: 'Bhitarkanika Coastal Protection',
      location: 'Odisha',
      status: 'pending',
      organization: 'Eastern Coast Conservancy',
      credits: 0,
      submittedDate: '2024-03-25',
      type: 'Coastal Restoration',
    },
  ];

  const filteredProjects = projects.filter(project =>
    project.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    project.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
    project.id.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleApprove = (projectId: string) => {
    toast({
      title: "Project Approved",
      description: `Project ${projectId} has been approved and is now active.`,
    });
  };

  const handleReject = (projectId: string) => {
    toast({
      title: "Project Rejected",
      description: `Project ${projectId} has been rejected.`,
      variant: "destructive",
    });
  };

  const getStatusBadge = (status: string) => {
    const variants: Record<string, { variant: any; icon: any; label: string }> = {
      pending: { variant: 'secondary', icon: Clock, label: 'Pending' },
      approved: { variant: 'default', icon: CheckCircle2, label: 'Approved' },
      rejected: { variant: 'destructive', icon: XCircle, label: 'Rejected' },
      active: { variant: 'default', icon: CheckCircle2, label: 'Active' },
    };

    const config = variants[status];
    const Icon = config.icon;

    return (
      <Badge variant={config.variant} className="gap-1">
        <Icon className="h-3 w-3" />
        {config.label}
      </Badge>
    );
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8 animate-fade-in">
        <h1 className="text-3xl font-bold mb-2">Projects</h1>
        <p className="text-muted-foreground">
          {user?.role === 'admin' 
            ? 'Review and manage all blue carbon projects'
            : 'View and manage your carbon credit projects'}
        </p>
      </div>

      {/* Search and Filter */}
      <Card className="mb-6 animate-slide-up">
        <CardHeader>
          <CardTitle>Filter Projects</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search by name, location, or ID..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            {user?.role === 'organization' && (
              <Button className="btn-ocean">
                Create New Project
              </Button>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Projects Table */}
      <Card className="animate-fade-in">
        <CardHeader>
          <CardTitle>All Projects</CardTitle>
          <CardDescription>
            {filteredProjects.length} project(s) found
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Project ID</TableHead>
                <TableHead>Name</TableHead>
                <TableHead>Location</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Organization</TableHead>
                <TableHead>Credits</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredProjects.map((project) => (
                <TableRow key={project.id} className="hover:bg-secondary/50 transition-colors">
                  <TableCell className="font-mono text-sm">{project.id}</TableCell>
                  <TableCell className="font-medium">{project.name}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1">
                      <MapPin className="h-3 w-3 text-muted-foreground" />
                      {project.location}
                    </div>
                  </TableCell>
                  <TableCell>{project.type}</TableCell>
                  <TableCell>{project.organization}</TableCell>
                  <TableCell className="font-semibold">{project.credits.toLocaleString()}</TableCell>
                  <TableCell>{getStatusBadge(project.status)}</TableCell>
                  <TableCell>
                    <div className="flex gap-2">
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button 
                            variant="outline" 
                            size="sm"
                            onClick={() => setSelectedProject(project)}
                          >
                            View
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="max-w-2xl">
                          <DialogHeader>
                            <DialogTitle>{project.name}</DialogTitle>
                            <DialogDescription>Project ID: {project.id}</DialogDescription>
                          </DialogHeader>
                          <div className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                              <div className="space-y-1">
                                <p className="text-sm text-muted-foreground flex items-center gap-1">
                                  <MapPin className="h-4 w-4" />
                                  Location
                                </p>
                                <p className="font-medium">{project.location}</p>
                              </div>
                              <div className="space-y-1">
                                <p className="text-sm text-muted-foreground flex items-center gap-1">
                                  <Users className="h-4 w-4" />
                                  Organization
                                </p>
                                <p className="font-medium">{project.organization}</p>
                              </div>
                              <div className="space-y-1">
                                <p className="text-sm text-muted-foreground flex items-center gap-1">
                                  <Calendar className="h-4 w-4" />
                                  Submitted
                                </p>
                                <p className="font-medium">{new Date(project.submittedDate).toLocaleDateString()}</p>
                              </div>
                              <div className="space-y-1">
                                <p className="text-sm text-muted-foreground flex items-center gap-1">
                                  <FileText className="h-4 w-4" />
                                  Type
                                </p>
                                <p className="font-medium">{project.type}</p>
                              </div>
                            </div>
                            <div className="space-y-2">
                              <p className="text-sm text-muted-foreground">Credits Generated</p>
                              <p className="text-3xl font-bold text-primary">{project.credits.toLocaleString()}</p>
                            </div>
                            <div className="space-y-2">
                              <p className="text-sm text-muted-foreground">Status</p>
                              {getStatusBadge(project.status)}
                            </div>
                            {user?.role === 'admin' && project.status === 'pending' && (
                              <div className="flex gap-2 pt-4">
                                <Button 
                                  className="flex-1 bg-success text-success-foreground hover:opacity-90"
                                  onClick={() => handleApprove(project.id)}
                                >
                                  <CheckCircle2 className="h-4 w-4 mr-2" />
                                  Approve Project
                                </Button>
                                <Button 
                                  variant="destructive" 
                                  className="flex-1"
                                  onClick={() => handleReject(project.id)}
                                >
                                  <XCircle className="h-4 w-4 mr-2" />
                                  Reject Project
                                </Button>
                              </div>
                            )}
                          </div>
                        </DialogContent>
                      </Dialog>
                      
                      {user?.role === 'admin' && project.status === 'pending' && (
                        <>
                          <Button 
                            size="sm" 
                            className="bg-success text-success-foreground hover:opacity-90"
                            onClick={() => handleApprove(project.id)}
                          >
                            Approve
                          </Button>
                          <Button 
                            size="sm" 
                            variant="destructive"
                            onClick={() => handleReject(project.id)}
                          >
                            Reject
                          </Button>
                        </>
                      )}
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
