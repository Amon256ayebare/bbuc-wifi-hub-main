import { AlertTriangle, Shield, Wifi, Server } from 'lucide-react';
import { Alert } from '@/lib/mockData';
import { cn } from '@/lib/utils';
import { formatDistanceToNow } from 'date-fns';

interface RecentAlertsProps {
  alerts: Alert[];
}

const getAlertIcon = (type: Alert['type']) => {
  switch (type) {
    case 'intrusion':
      return <Shield className="w-4 h-4" />;
    case 'bandwidth':
      return <Wifi className="w-4 h-4" />;
    case 'device':
      return <AlertTriangle className="w-4 h-4" />;
    case 'system':
      return <Server className="w-4 h-4" />;
  }
};

const getSeverityColor = (severity: Alert['severity']) => {
  switch (severity) {
    case 'critical':
      return 'bg-destructive text-destructive-foreground';
    case 'high':
      return 'bg-destructive/80 text-destructive-foreground';
    case 'medium':
      return 'bg-warning text-warning-foreground';
    case 'low':
      return 'bg-muted text-muted-foreground';
  }
};

export const RecentAlerts = ({ alerts }: RecentAlertsProps) => {
  const unresolvedAlerts = alerts.filter(a => !a.resolved).slice(0, 5);

  return (
    <div className="stat-card animate-fade-in">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold">Recent Alerts</h3>
        <span className="text-xs px-2 py-1 rounded-full bg-destructive/20 text-destructive">
          {unresolvedAlerts.length} unresolved
        </span>
      </div>
      
      <div className="space-y-3">
        {unresolvedAlerts.length === 0 ? (
          <p className="text-muted-foreground text-sm text-center py-4">
            No unresolved alerts
          </p>
        ) : (
          unresolvedAlerts.map((alert) => (
            <div 
              key={alert.id}
              className="flex items-start gap-3 p-3 rounded-lg bg-secondary/30 hover:bg-secondary/50 transition-colors"
            >
              <div className={cn(
                'w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0',
                getSeverityColor(alert.severity)
              )}>
                {getAlertIcon(alert.type)}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm text-foreground line-clamp-2">{alert.message}</p>
                <p className="text-xs text-muted-foreground mt-1">
                  {formatDistanceToNow(new Date(alert.timestamp), { addSuffix: true })}
                </p>
              </div>
              <span className={cn(
                'text-xs px-2 py-0.5 rounded capitalize',
                getSeverityColor(alert.severity)
              )}>
                {alert.severity}
              </span>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
