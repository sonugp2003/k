import { useAuth } from '@/contexts/AuthContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { 
  FolderKanban, CheckCircle2, Clock, XCircle, 
  TrendingUp, Users, FileText, Coins 
} from 'lucide-react';

export default function Dashboard() {
  const { user } = useAuth();

  const stats = {
    organization: [
      { label: 'Active Projects', value: '12', icon: FolderKanban, color: 'text-primary' },
      { label: 'Total Credits', value: '45,234', icon: Coins, color: 'text-success' },
      { label: 'Pending Verification', value: '3', icon: Clock, color: 'text-warning' },
      { label: 'Credits Transferred', value: '12,450', icon: TrendingUp, color: 'text-accent' },
    ],
    admin: [
      { label: 'Total Projects', value: '156', icon: FolderKanban, color: 'text-primary' },
      { label: 'Pending Approvals', value: '23', icon: Clock, color: 'text-warning' },
      { label: 'Verified Today', value: '8', icon: CheckCircle2, color: 'text-success' },
      { label: 'Active Users', value: '342', icon: Users, color: 'text-accent' },
    ],
    'field-team': [
      { label: 'Data Submissions', value: '48', icon: FileText, color: 'text-primary' },
      { label: 'Sites Surveyed', value: '15', icon: FolderKanban, color: 'text-success' },
      { label: 'Pending Upload', value: '5', icon: Clock, color: 'text-warning' },
      { label: 'This Month', value: '12', icon: TrendingUp, color: 'text-accent' },
    ],
    'verification-officer': [
      { label: 'To Review', value: '18', icon: Clock, color: 'text-warning' },
      { label: 'Verified', value: '142', icon: CheckCircle2, color: 'text-success' },
      { label: 'Rejected', value: '7', icon: XCircle, color: 'text-destructive' },
      { label: 'This Week', value: '23', icon: TrendingUp, color: 'text-accent' },
    ],
  };

  const recentActivity = {
    organization: [
      { title: 'Credit Transfer Completed', desc: '1,250 credits to Sundarbans Conservation', time: '2 hours ago', status: 'success' },
      { title: 'Data Submitted', desc: 'Marine survey data for Rann of Kutch', time: '5 hours ago', status: 'pending' },
      { title: 'Project Approved', desc: 'Mangrove restoration in Godavari Delta', time: '1 day ago', status: 'success' },
    ],
    admin: [
      { title: 'New Project Submitted', desc: 'Coastal restoration - Tamil Nadu', time: '30 min ago', status: 'pending' },
      { title: 'User Verification Complete', desc: '3 new organizations approved', time: '2 hours ago', status: 'success' },
      { title: 'System Update', desc: 'Blockchain sync completed', time: '4 hours ago', status: 'success' },
    ],
    'field-team': [
      { title: 'Survey Data Uploaded', desc: 'Pichavaram mangrove forest - 145 samples', time: '1 hour ago', status: 'success' },
      { title: 'Photo Documentation', desc: '67 site photos - Bhitarkanika', time: '3 hours ago', status: 'success' },
      { title: 'Offline Mode Active', desc: 'Data cached for later sync', time: '5 hours ago', status: 'pending' },
    ],
    'verification-officer': [
      { title: 'Document Verified', desc: 'Survey report - Maharashtra coast', time: '45 min ago', status: 'success' },
      { title: 'Review Requested', desc: 'Credit calculation - Project #BR-2024-089', time: '2 hours ago', status: 'pending' },
      { title: 'Rejection Issued', desc: 'Incomplete data submission', time: '4 hours ago', status: 'error' },
    ],
  };

  const currentStats = stats[user?.role || 'organization'];
  const currentActivity = recentActivity[user?.role || 'organization'];

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8 animate-fade-in">
        <h1 className="text-3xl font-bold mb-2">
          Welcome back, {user?.name}!
        </h1>
        <p className="text-muted-foreground">
          {user?.role === 'organization' && 'Manage your blue carbon projects and credits'}
          {user?.role === 'admin' && 'Oversee platform operations and verifications'}
          {user?.role === 'field-team' && 'Submit field data and survey results'}
          {user?.role === 'verification-officer' && 'Review and verify submitted data'}
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid md:grid-cols-4 gap-6 mb-8 animate-slide-up">
        {currentStats.map((stat, i) => (
          <Card key={i} className="card-hover">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {stat.label}
              </CardTitle>
              <stat.icon className={`h-5 w-5 ${stat.color}`} />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{stat.value}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Recent Activity */}
        <Card className="animate-fade-in">
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
            <CardDescription>Your latest updates and actions</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {currentActivity.map((activity, i) => (
              <div key={i} className="flex items-start space-x-3 pb-4 border-b last:border-0">
                <div className={`mt-1 ${
                  activity.status === 'success' ? 'text-success' : 
                  activity.status === 'pending' ? 'text-warning' : 
                  'text-destructive'
                }`}>
                  {activity.status === 'success' && <CheckCircle2 className="h-5 w-5" />}
                  {activity.status === 'pending' && <Clock className="h-5 w-5" />}
                  {activity.status === 'error' && <XCircle className="h-5 w-5" />}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium">{activity.title}</p>
                  <p className="text-sm text-muted-foreground">{activity.desc}</p>
                  <p className="text-xs text-muted-foreground mt-1">{activity.time}</p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card className="animate-fade-in">
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>Commonly used features</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {user?.role === 'organization' && (
              <>
                <Button className="w-full justify-start btn-ocean" variant="default">
                  <FolderKanban className="mr-2 h-4 w-4" />
                  Create New Project
                </Button>
                <Button className="w-full justify-start" variant="outline">
                  <FileText className="mr-2 h-4 w-4" />
                  Submit Data
                </Button>
                <Button className="w-full justify-start" variant="outline">
                  <Coins className="mr-2 h-4 w-4" />
                  Transfer Credits
                </Button>
              </>
            )}
            {user?.role === 'admin' && (
              <>
                <Button className="w-full justify-start btn-ocean" variant="default">
                  <CheckCircle2 className="mr-2 h-4 w-4" />
                  Review Pending Projects
                </Button>
                <Button className="w-full justify-start" variant="outline">
                  <Users className="mr-2 h-4 w-4" />
                  Manage Users
                </Button>
                <Button className="w-full justify-start" variant="outline">
                  <FileText className="mr-2 h-4 w-4" />
                  Generate Reports
                </Button>
              </>
            )}
            {user?.role === 'field-team' && (
              <>
                <Button className="w-full justify-start btn-ocean" variant="default">
                  <FileText className="mr-2 h-4 w-4" />
                  Upload Survey Data
                </Button>
                <Button className="w-full justify-start" variant="outline">
                  <FolderKanban className="mr-2 h-4 w-4" />
                  View Assigned Sites
                </Button>
              </>
            )}
            {user?.role === 'verification-officer' && (
              <>
                <Button className="w-full justify-start btn-ocean" variant="default">
                  <Clock className="mr-2 h-4 w-4" />
                  Review Pending Submissions
                </Button>
                <Button className="w-full justify-start" variant="outline">
                  <CheckCircle2 className="mr-2 h-4 w-4" />
                  View Verified Projects
                </Button>
              </>
            )}
          </CardContent>
        </Card>

        {/* Credit Progress (for organizations) */}
        {user?.role === 'organization' && (
          <Card className="lg:col-span-2 animate-fade-in">
            <CardHeader>
              <CardTitle>Credit Accumulation Progress</CardTitle>
              <CardDescription>Track your carbon credit generation across active projects</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {[
                { name: 'Sundarbans Mangrove Restoration', progress: 78, credits: 12450, target: 16000 },
                { name: 'Rann of Kutch Seagrass Project', progress: 45, credits: 8920, target: 20000 },
                { name: 'Godavari Delta Conservation', progress: 92, credits: 18640, target: 20300 },
              ].map((project, i) => (
                <div key={i} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-medium">{project.name}</span>
                    <Badge variant="secondary">{project.progress}%</Badge>
                  </div>
                  <Progress value={project.progress} className="h-2" />
                  <div className="flex justify-between text-sm text-muted-foreground">
                    <span>{project.credits.toLocaleString()} credits</span>
                    <span>Target: {project.target.toLocaleString()}</span>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
