import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from '@/components/ui/dialog';
import { Coins, TrendingUp, Send, CheckCircle2, Clock, Upload, FileText } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export default function Credits() {
  const { toast } = useToast();
  const [transferAmount, setTransferAmount] = useState('');
  const [transferTo, setTransferTo] = useState('');
  const [isTransferring, setIsTransferring] = useState(false);

  const totalCredits = 45234;
  const availableCredits = 32784;
  const lockedCredits = 12450;

  const milestones = [
    { name: 'Site Survey Complete', completed: true, credits: 5000, date: '2024-01-15' },
    { name: 'Baseline Assessment', completed: true, credits: 8000, date: '2024-02-20' },
    { name: 'First Year Monitoring', completed: true, credits: 12450, date: '2024-03-10' },
    { name: 'Verification Report', completed: false, credits: 15000, date: 'Pending' },
    { name: 'Final Assessment', completed: false, credits: 20000, date: 'Pending' },
  ];

  const recentTransfers = [
    { id: 'TX-001', to: 'Sundarbans Conservation Trust', amount: 5000, date: '2024-03-20', status: 'completed' },
    { id: 'TX-002', to: 'Marine Biodiversity Foundation', amount: 3250, date: '2024-03-18', status: 'completed' },
    { id: 'TX-003', to: 'Coastal Restoration Initiative', amount: 4200, date: '2024-03-15', status: 'pending' },
  ];

  const submissions = [
    { id: 'SUB-001', type: 'Survey Data', credits: 5000, date: '2024-01-15', status: 'verified' },
    { id: 'SUB-002', type: 'Photo Documentation', credits: 2000, date: '2024-02-10', status: 'verified' },
    { id: 'SUB-003', type: 'Monitoring Report', credits: 5450, date: '2024-03-01', status: 'verified' },
    { id: 'SUB-004', type: 'Field Assessment', credits: 3200, date: '2024-03-15', status: 'pending' },
  ];

  const handleTransfer = async () => {
    if (!transferAmount || !transferTo) {
      toast({
        title: "Missing Information",
        description: "Please fill in all transfer details",
        variant: "destructive",
      });
      return;
    }

    setIsTransferring(true);
    
    // Simulate blockchain transaction
    await new Promise(resolve => setTimeout(resolve, 2000));

    setIsTransferring(false);
    toast({
      title: "Transfer Successful!",
      description: `Successfully transferred ${transferAmount} credits to ${transferTo}`,
    });
    setTransferAmount('');
    setTransferTo('');
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8 animate-fade-in">
        <h1 className="text-3xl font-bold mb-2">Credit Management</h1>
        <p className="text-muted-foreground">
          Track, manage, and transfer your blue carbon credits
        </p>
      </div>

      {/* Credit Overview */}
      <div className="grid md:grid-cols-3 gap-6 mb-8 animate-slide-up">
        <Card className="card-hover">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Total Credits</CardTitle>
            <Coins className="h-5 w-5 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{totalCredits.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground mt-1">All-time accumulated</p>
          </CardContent>
        </Card>

        <Card className="card-hover border-success/50">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Available</CardTitle>
            <CheckCircle2 className="h-5 w-5 text-success" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-success">{availableCredits.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground mt-1">Ready for transfer</p>
          </CardContent>
        </Card>

        <Card className="card-hover border-warning/50">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Locked</CardTitle>
            <Clock className="h-5 w-5 text-warning" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-warning">{lockedCredits.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground mt-1">Pending verification</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Credit Transfer */}
        <Card className="animate-fade-in">
          <CardHeader>
            <CardTitle>Transfer Credits</CardTitle>
            <CardDescription>Send credits via blockchain</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="transfer-to">Recipient</Label>
              <Input
                id="transfer-to"
                placeholder="Organization or wallet address"
                value={transferTo}
                onChange={(e) => setTransferTo(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="transfer-amount">Amount</Label>
              <Input
                id="transfer-amount"
                type="number"
                placeholder="Number of credits"
                value={transferAmount}
                onChange={(e) => setTransferAmount(e.target.value)}
              />
              <p className="text-xs text-muted-foreground">
                Available: {availableCredits.toLocaleString()} credits
              </p>
            </div>
            <Dialog>
              <DialogTrigger asChild>
                <Button className="w-full btn-ocean" disabled={!transferAmount || !transferTo}>
                  <Send className="h-4 w-4 mr-2" />
                  Initiate Transfer
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Confirm Transfer</DialogTitle>
                  <DialogDescription>
                    Review transfer details before confirming
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4 py-4">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">To:</span>
                    <span className="font-medium">{transferTo}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Amount:</span>
                    <span className="font-bold text-primary">{transferAmount} credits</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Blockchain Fee:</span>
                    <span className="text-sm">~0.5 credits</span>
                  </div>
                  <div className="p-3 bg-secondary rounded-lg">
                    <p className="text-sm text-muted-foreground">
                      This transaction will be recorded on the blockchain and cannot be reversed.
                    </p>
                  </div>
                </div>
                <DialogFooter>
                  <Button 
                    className="w-full btn-ocean" 
                    onClick={handleTransfer}
                    disabled={isTransferring}
                  >
                    {isTransferring ? 'Processing...' : 'Confirm Transfer'}
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>

            <div className="pt-4 space-y-3">
              <h4 className="font-semibold text-sm">Recent Transfers</h4>
              {recentTransfers.map((transfer) => (
                <div key={transfer.id} className="flex items-center justify-between p-3 bg-secondary rounded-lg">
                  <div className="flex-1">
                    <p className="font-medium text-sm">{transfer.to}</p>
                    <p className="text-xs text-muted-foreground">{transfer.date}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-sm">{transfer.amount.toLocaleString()}</p>
                    <Badge variant={transfer.status === 'completed' ? 'default' : 'secondary'} className="text-xs">
                      {transfer.status}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Milestone Tracking */}
        <Card className="animate-fade-in">
          <CardHeader>
            <CardTitle>Project Milestones</CardTitle>
            <CardDescription>Track credit accumulation progress</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {milestones.map((milestone, i) => (
              <div key={i} className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    {milestone.completed ? (
                      <CheckCircle2 className="h-5 w-5 text-success" />
                    ) : (
                      <Clock className="h-5 w-5 text-muted-foreground" />
                    )}
                    <span className={milestone.completed ? 'font-medium' : 'text-muted-foreground'}>
                      {milestone.name}
                    </span>
                  </div>
                  <Badge variant={milestone.completed ? 'default' : 'secondary'}>
                    +{milestone.credits.toLocaleString()}
                  </Badge>
                </div>
                {milestone.completed && (
                  <p className="text-xs text-muted-foreground ml-7">
                    Completed: {milestone.date}
                  </p>
                )}
              </div>
            ))}
            <div className="pt-4">
              <div className="flex justify-between text-sm mb-2">
                <span>Overall Progress</span>
                <span className="font-medium">60%</span>
              </div>
              <Progress value={60} className="h-2" />
            </div>
          </CardContent>
        </Card>

        {/* Data Submissions */}
        <Card className="lg:col-span-2 animate-fade-in">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Data Submissions & Credit Computation</CardTitle>
                <CardDescription>Track submissions and generated credits</CardDescription>
              </div>
              <Button className="btn-ocean">
                <Upload className="h-4 w-4 mr-2" />
                Submit Data
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {submissions.map((submission) => (
                <div key={submission.id} className="flex items-center justify-between p-4 bg-secondary/50 rounded-lg hover:bg-secondary transition-colors">
                  <div className="flex items-center gap-3">
                    <FileText className="h-5 w-5 text-primary" />
                    <div>
                      <p className="font-medium">{submission.type}</p>
                      <p className="text-xs text-muted-foreground">{submission.id} • {submission.date}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <p className="font-bold text-primary">{submission.credits.toLocaleString()}</p>
                      <p className="text-xs text-muted-foreground">credits</p>
                    </div>
                    <Badge variant={submission.status === 'verified' ? 'default' : 'secondary'}>
                      {submission.status === 'verified' ? (
                        <><CheckCircle2 className="h-3 w-3 mr-1" /> Verified</>
                      ) : (
                        <><Clock className="h-3 w-3 mr-1" /> Pending</>
                      )}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
