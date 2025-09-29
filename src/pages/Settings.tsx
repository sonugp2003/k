import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Settings as SettingsIcon, Database, Key, Server, 
  Link as LinkIcon, Shield, Activity 
} from 'lucide-react';

export default function Settings() {
  const integrations = [
    { name: 'Auth0', status: 'connected', icon: Shield, desc: 'User authentication' },
    { name: 'MongoDB', status: 'connected', icon: Database, desc: 'Database storage' },
    { name: 'Alchemy', status: 'connected', icon: Server, desc: 'Blockchain RPC' },
    { name: 'WalletConnect', status: 'connected', icon: LinkIcon, desc: 'Wallet integration' },
    { name: 'Toucan Protocol', status: 'connected', icon: Activity, desc: 'Credit tokenization' },
    { name: 'Government API', status: 'connected', icon: Shield, desc: 'Verification service' },
  ];

  const systemInfo = [
    { label: 'Platform Version', value: '2.4.1' },
    { label: 'Last Backup', value: '2 hours ago' },
    { label: 'API Status', value: 'Operational' },
    { label: 'Blockchain Sync', value: '100%' },
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8 animate-fade-in">
        <h1 className="text-3xl font-bold mb-2">Settings</h1>
        <p className="text-muted-foreground">
          Manage system configuration and integrations
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* System Integrations */}
        <Card className="animate-slide-up">
          <CardHeader>
            <CardTitle>System Integrations</CardTitle>
            <CardDescription>Active API and service connections</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {integrations.map((integration, i) => (
              <div key={i} className="flex items-center justify-between p-3 bg-secondary rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="ocean-gradient rounded-lg p-2">
                    <integration.icon className="h-4 w-4 text-white" />
                  </div>
                  <div>
                    <p className="font-medium">{integration.name}</p>
                    <p className="text-xs text-muted-foreground">{integration.desc}</p>
                  </div>
                </div>
                <Badge variant="default" className="bg-success text-success-foreground">
                  {integration.status}
                </Badge>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* System Information */}
        <Card className="animate-slide-up">
          <CardHeader>
            <CardTitle>System Information</CardTitle>
            <CardDescription>Platform status and metrics</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-4">
              {systemInfo.map((info, i) => (
                <div key={i} className="flex justify-between items-center pb-3 border-b last:border-0">
                  <span className="text-muted-foreground">{info.label}</span>
                  <span className="font-medium">{info.value}</span>
                </div>
              ))}
            </div>
            <div className="pt-2 space-y-2">
              <Button className="w-full btn-ocean">
                <Database className="h-4 w-4 mr-2" />
                Backup Database
              </Button>
              <Button className="w-full" variant="outline">
                <Key className="h-4 w-4 mr-2" />
                Manage API Keys
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Architecture Overview */}
        <Card className="lg:col-span-2 animate-fade-in">
          <CardHeader>
            <CardTitle>System Architecture</CardTitle>
            <CardDescription>BlueRoots platform technology stack</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="space-y-3">
                <h4 className="font-semibold flex items-center gap-2">
                  <SettingsIcon className="h-4 w-4 text-primary" />
                  Frontend
                </h4>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-center gap-2">
                    <div className="h-2 w-2 rounded-full bg-primary" />
                    React + TypeScript
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="h-2 w-2 rounded-full bg-primary" />
                    Tailwind CSS
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="h-2 w-2 rounded-full bg-primary" />
                    shadcn/ui Components
                  </li>
                </ul>
              </div>

              <div className="space-y-3">
                <h4 className="font-semibold flex items-center gap-2">
                  <Server className="h-4 w-4 text-accent" />
                  Backend
                </h4>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-center gap-2">
                    <div className="h-2 w-2 rounded-full bg-accent" />
                    Node.js + Express
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="h-2 w-2 rounded-full bg-accent" />
                    MongoDB Database
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="h-2 w-2 rounded-full bg-accent" />
                    Auth0 Integration
                  </li>
                </ul>
              </div>

              <div className="space-y-3">
                <h4 className="font-semibold flex items-center gap-2">
                  <Activity className="h-4 w-4 text-success" />
                  Blockchain
                </h4>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-center gap-2">
                    <div className="h-2 w-2 rounded-full bg-success" />
                    Alchemy RPC
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="h-2 w-2 rounded-full bg-success" />
                    WalletConnect
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="h-2 w-2 rounded-full bg-success" />
                    Toucan Protocol
                  </li>
                </ul>
              </div>
            </div>

            <div className="mt-6 p-4 bg-secondary rounded-lg">
              <h4 className="font-semibold mb-2">Key Features</h4>
              <ul className="grid md:grid-cols-2 gap-2 text-sm">
                <li className="flex items-center gap-2">
                  <div className="h-1.5 w-1.5 rounded-full bg-primary" />
                  Real-time data synchronization
                </li>
                <li className="flex items-center gap-2">
                  <div className="h-1.5 w-1.5 rounded-full bg-primary" />
                  Blockchain-verified transactions
                </li>
                <li className="flex items-center gap-2">
                  <div className="h-1.5 w-1.5 rounded-full bg-primary" />
                  Role-based access control
                </li>
                <li className="flex items-center gap-2">
                  <div className="h-1.5 w-1.5 rounded-full bg-primary" />
                  Automated credit computation
                </li>
                <li className="flex items-center gap-2">
                  <div className="h-1.5 w-1.5 rounded-full bg-primary" />
                  Offline data collection
                </li>
                <li className="flex items-center gap-2">
                  <div className="h-1.5 w-1.5 rounded-full bg-primary" />
                  Government API integration
                </li>
              </ul>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
