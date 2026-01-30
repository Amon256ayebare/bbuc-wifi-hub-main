import { useState, useEffect } from 'react';
import { AlertTriangle, Shield, Wifi, Server, CheckCircle, Filter } from 'lucide-react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { getAlerts, resolveAlert, Alert } from '@/lib/mockData';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';
import { formatDistanceToNow } from 'date-fns';

const getAlertIcon = (type: Alert['type']) => {
  const iconClass = "w-5 h-5";
  switch (type) {
    case 'intrusion': return <Shield className={iconClass} />;
    case 'bandwidth': return <Wifi className={iconClass} />;
    case 'device': return <AlertTriangle className={iconClass} />;
    case 'system': return <Server className={iconClass} />;
  }
};

const getSeverityStyles = (severity: Alert['severity']) => {
  switch (severity) {
    case 'critical': return { bg: 'bg-destructive/20', text: 'text-destructive', border: 'border-destructive/30' };
    case 'high': return { bg: 'bg-destructive/10', text: 'text-destructive', border: 'border-destructive/20' };
    case 'medium': return { bg: 'bg-warning/20', text: 'text-warning', border: 'border-warning/30' };
    case 'low': return { bg: 'bg-muted', text: 'text-muted-foreground', border: 'border-border' };
  }
};

const AlertsPage = () => {
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [filterType, setFilterType] = useState<string>('all');
  const [filterSeverity, setFilterSeverity] = useState<string>('all');
  const [filterResolved, setFilterResolved] = useState<string>('unresolved');
  const { toast } = useToast();

  useEffect(() => {
    setAlerts(getAlerts());
  }, []);

  const filteredAlerts = alerts.filter(alert => {
    const matchesType = filterType === 'all' || alert.type === filterType;
    const matchesSeverity = filterSeverity === 'all' || alert.severity === filterSeverity;
    const matchesResolved = filterResolved === 'all' || 
                           (filterResolved === 'resolved' && alert.resolved) ||
                           (filterResolved === 'unresolved' && !alert.resolved);
    return matchesType && matchesSeverity && matchesResolved;
  }).sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());

  const handleResolve = (id: string) => {
    resolveAlert(id);
    setAlerts(getAlerts());
    toast({ title: 'Alert marked as resolved' });
  };

  const stats = {
    total: alerts.length,
    unresolved: alerts.filter(a => !a.resolved).length,
    critical: alerts.filter(a => a.severity === 'critical' && !a.resolved).length,
    intrusions: alerts.filter(a => a.type === 'intrusion' && !a.resolved).length,
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-2xl font-bold text-foreground">Alerts & Intrusions</h1>
          <p className="text-muted-foreground">Monitor security events and system notifications</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="stat-card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Alerts</p>
                <p className="text-2xl font-bold">{stats.total}</p>
              </div>
              <AlertTriangle className="w-8 h-8 text-muted-foreground" />
            </div>
          </div>
          <div className="stat-card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Unresolved</p>
                <p className="text-2xl font-bold text-warning">{stats.unresolved}</p>
              </div>
              <Filter className="w-8 h-8 text-warning" />
            </div>
          </div>
          <div className="stat-card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Critical</p>
                <p className="text-2xl font-bold text-destructive">{stats.critical}</p>
              </div>
              <Server className="w-8 h-8 text-destructive" />
            </div>
          </div>
          <div className="stat-card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Intrusion Attempts</p>
                <p className="text-2xl font-bold text-primary">{stats.intrusions}</p>
              </div>
              <Shield className="w-8 h-8 text-primary" />
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-4">
          <Select value={filterType} onValueChange={setFilterType}>
            <SelectTrigger className="w-[150px] bg-secondary border-border">
              <SelectValue placeholder="Type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Types</SelectItem>
              <SelectItem value="intrusion">Intrusion</SelectItem>
              <SelectItem value="bandwidth">Bandwidth</SelectItem>
              <SelectItem value="device">Device</SelectItem>
              <SelectItem value="system">System</SelectItem>
            </SelectContent>
          </Select>
          <Select value={filterSeverity} onValueChange={setFilterSeverity}>
            <SelectTrigger className="w-[150px] bg-secondary border-border">
              <SelectValue placeholder="Severity" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Severity</SelectItem>
              <SelectItem value="critical">Critical</SelectItem>
              <SelectItem value="high">High</SelectItem>
              <SelectItem value="medium">Medium</SelectItem>
              <SelectItem value="low">Low</SelectItem>
            </SelectContent>
          </Select>
          <Select value={filterResolved} onValueChange={setFilterResolved}>
            <SelectTrigger className="w-[150px] bg-secondary border-border">
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="unresolved">Unresolved</SelectItem>
              <SelectItem value="resolved">Resolved</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Alerts List */}
        <div className="space-y-3">
          {filteredAlerts.map((alert) => {
            const styles = getSeverityStyles(alert.severity);
            return (
              <div 
                key={alert.id}
                className={cn(
                  'stat-card flex items-start gap-4 border',
                  styles.border,
                  alert.resolved && 'opacity-60'
                )}
              >
                <div className={cn(
                  'w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0',
                  styles.bg,
                  styles.text
                )}>
                  {getAlertIcon(alert.type)}
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className={cn(
                          'text-xs px-2 py-0.5 rounded-full font-medium capitalize',
                          styles.bg,
                          styles.text
                        )}>
                          {alert.severity}
                        </span>
                        <span className="text-xs px-2 py-0.5 rounded-full bg-secondary text-muted-foreground capitalize">
                          {alert.type}
                        </span>
                        {alert.resolved && (
                          <span className="text-xs px-2 py-0.5 rounded-full bg-success/20 text-success flex items-center gap-1">
                            <CheckCircle className="w-3 h-3" />
                            Resolved
                          </span>
                        )}
                      </div>
                      <p className="text-foreground">{alert.message}</p>
                      <p className="text-sm text-muted-foreground mt-1">
                        {formatDistanceToNow(new Date(alert.timestamp), { addSuffix: true })}
                      </p>
                    </div>
                    
                    {!alert.resolved && (
                      <Button
                        size="sm"
                        variant="outline"
                        className="flex-shrink-0 text-success border-success/30 hover:bg-success/10"
                        onClick={() => handleResolve(alert.id)}
                      >
                        <CheckCircle className="w-4 h-4 mr-1" />
                        Resolve
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {filteredAlerts.length === 0 && (
          <div className="stat-card p-12 text-center">
            <CheckCircle className="w-12 h-12 text-success mx-auto mb-4" />
            <p className="text-lg font-medium text-foreground">All clear!</p>
            <p className="text-muted-foreground">No alerts matching your criteria</p>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
};

export default AlertsPage;
