import { cn } from '@/lib/utils';

type StatusType = 'online' | 'offline' | 'active' | 'inactive' | 'suspended' | 'maintenance';

interface StatusBadgeProps {
  status: StatusType;
  className?: string;
}

const statusStyles: Record<StatusType, string> = {
  online: 'bg-success/20 text-success border-success/30',
  offline: 'bg-destructive/20 text-destructive border-destructive/30',
  active: 'bg-success/20 text-success border-success/30',
  inactive: 'bg-muted text-muted-foreground border-border',
  suspended: 'bg-warning/20 text-warning border-warning/30',
  maintenance: 'bg-warning/20 text-warning border-warning/30',
};

export const StatusBadge = ({ status, className }: StatusBadgeProps) => {
  return (
    <span className={cn(
      'inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-xs font-medium border capitalize',
      statusStyles[status],
      className
    )}>
      <span className={cn(
        'w-1.5 h-1.5 rounded-full',
        status === 'online' || status === 'active' ? 'bg-success' : 
        status === 'offline' ? 'bg-destructive' :
        status === 'suspended' || status === 'maintenance' ? 'bg-warning' : 'bg-muted-foreground'
      )} />
      {status}
    </span>
  );
};
