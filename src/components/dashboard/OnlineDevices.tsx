import { Laptop, Smartphone, Tablet, Monitor, HelpCircle } from 'lucide-react';
import { Device } from '@/lib/mockData';

interface OnlineDevicesProps {
  devices: Device[];
}

const getDeviceIcon = (type: Device['deviceType']) => {
  switch (type) {
    case 'laptop':
      return <Laptop className="w-4 h-4" />;
    case 'smartphone':
      return <Smartphone className="w-4 h-4" />;
    case 'tablet':
      return <Tablet className="w-4 h-4" />;
    case 'desktop':
      return <Monitor className="w-4 h-4" />;
    default:
      return <HelpCircle className="w-4 h-4" />;
  }
};

export const OnlineDevices = ({ devices }: OnlineDevicesProps) => {
  const onlineDevices = devices.filter(d => d.status === 'online').slice(0, 6);

  return (
    <div className="stat-card animate-fade-in">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold">Online Devices</h3>
        <span className="text-xs text-muted-foreground">
          {onlineDevices.length} active
        </span>
      </div>
      
      <div className="space-y-2">
        {onlineDevices.map((device) => (
          <div 
            key={device.id}
            className="flex items-center gap-3 p-2 rounded-lg hover:bg-secondary/30 transition-colors"
          >
            <div className="w-8 h-8 rounded-lg bg-success/20 flex items-center justify-center text-success">
              {getDeviceIcon(device.deviceType)}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-foreground truncate">{device.deviceName}</p>
              <p className="text-xs text-muted-foreground font-mono">{device.ipAddress}</p>
            </div>
            <div className="text-right">
              <p className="text-xs text-muted-foreground">{device.connectedAP}</p>
              <p className="text-xs text-primary">{device.dataUsage} MB</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
