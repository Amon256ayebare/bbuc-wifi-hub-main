import { useState, useEffect } from 'react';
import { Search, Plus, Edit, Trash2, Laptop, Smartphone, Tablet, Monitor, HelpCircle, Ban } from 'lucide-react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { StatusBadge } from '@/components/common/StatusBadge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { getDevices, addDevice, updateDevice, deleteDevice, Device, getUsers } from '@/lib/mockData';
import { useToast } from '@/hooks/use-toast';

const getDeviceIcon = (type: Device['deviceType']) => {
  const iconClass = "w-4 h-4";
  switch (type) {
    case 'laptop': return <Laptop className={iconClass} />;
    case 'smartphone': return <Smartphone className={iconClass} />;
    case 'tablet': return <Tablet className={iconClass} />;
    case 'desktop': return <Monitor className={iconClass} />;
    default: return <HelpCircle className={iconClass} />;
  }
};

const DevicesPage = () => {
  const [devices, setDevices] = useState<Device[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState<string>('all');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [editingDevice, setEditingDevice] = useState<Device | null>(null);
  const { toast } = useToast();

  const [formData, setFormData] = useState({
    macAddress: '',
    ipAddress: '',
    deviceName: '',
    deviceType: 'laptop' as Device['deviceType'],
    userId: '',
    userName: '',
    connectedAP: '',
  });

  useEffect(() => {
    setDevices(getDevices());
  }, []);

  const filteredDevices = devices.filter(device => {
    const matchesSearch = device.deviceName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         device.macAddress.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         device.ipAddress.includes(searchQuery);
    const matchesType = filterType === 'all' || device.deviceType === filterType;
    const matchesStatus = filterStatus === 'all' || device.status === filterStatus;
    return matchesSearch && matchesType && matchesStatus;
  });

  const resetForm = () => {
    setFormData({
      macAddress: '',
      ipAddress: '',
      deviceName: '',
      deviceType: 'laptop',
      userId: '',
      userName: '',
      connectedAP: '',
    });
    setEditingDevice(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (editingDevice) {
      updateDevice(editingDevice.id, formData);
      toast({ title: 'Device updated successfully' });
    } else {
      addDevice({
        ...formData,
        status: 'online',
        lastSeen: new Date().toISOString(),
        dataUsage: 0,
      });
      toast({ title: 'Device added successfully' });
    }
    
    setDevices(getDevices());
    setIsAddDialogOpen(false);
    resetForm();
  };

  const handleEdit = (device: Device) => {
    setEditingDevice(device);
    setFormData({
      macAddress: device.macAddress,
      ipAddress: device.ipAddress,
      deviceName: device.deviceName,
      deviceType: device.deviceType,
      userId: device.userId,
      userName: device.userName,
      connectedAP: device.connectedAP,
    });
    setIsAddDialogOpen(true);
  };

  const handleDelete = (id: string) => {
    deleteDevice(id);
    setDevices(getDevices());
    toast({ title: 'Device removed successfully', variant: 'destructive' });
  };

  const handleBlock = (id: string) => {
    updateDevice(id, { status: 'offline' });
    setDevices(getDevices());
    toast({ title: 'Device blocked', variant: 'destructive' });
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Devices</h1>
            <p className="text-muted-foreground">Monitor and manage connected devices</p>
          </div>
          <Dialog open={isAddDialogOpen} onOpenChange={(open) => { setIsAddDialogOpen(open); if (!open) resetForm(); }}>
            <DialogTrigger asChild>
              <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
                <Plus className="w-4 h-4 mr-2" />
                Add Device
              </Button>
            </DialogTrigger>
            <DialogContent className="bg-card border-border">
              <DialogHeader>
                <DialogTitle>{editingDevice ? 'Edit Device' : 'Add New Device'}</DialogTitle>
              </DialogHeader>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Device Name</Label>
                    <Input
                      value={formData.deviceName}
                      onChange={(e) => setFormData({ ...formData, deviceName: e.target.value })}
                      placeholder="My-Laptop"
                      required
                      className="bg-secondary border-border"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Device Type</Label>
                    <Select value={formData.deviceType} onValueChange={(value) => setFormData({ ...formData, deviceType: value as Device['deviceType'] })}>
                      <SelectTrigger className="bg-secondary border-border">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="laptop">Laptop</SelectItem>
                        <SelectItem value="smartphone">Smartphone</SelectItem>
                        <SelectItem value="tablet">Tablet</SelectItem>
                        <SelectItem value="desktop">Desktop</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>MAC Address</Label>
                    <Input
                      value={formData.macAddress}
                      onChange={(e) => setFormData({ ...formData, macAddress: e.target.value.toUpperCase() })}
                      placeholder="AA:BB:CC:DD:EE:FF"
                      required
                      className="bg-secondary border-border font-mono"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>IP Address</Label>
                    <Input
                      value={formData.ipAddress}
                      onChange={(e) => setFormData({ ...formData, ipAddress: e.target.value })}
                      placeholder="192.168.1.100"
                      required
                      className="bg-secondary border-border font-mono"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Owner Name</Label>
                    <Input
                      value={formData.userName}
                      onChange={(e) => setFormData({ ...formData, userName: e.target.value })}
                      placeholder="John Doe"
                      className="bg-secondary border-border"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Connected AP</Label>
                    <Input
                      value={formData.connectedAP}
                      onChange={(e) => setFormData({ ...formData, connectedAP: e.target.value })}
                      placeholder="AP-LIB-01"
                      className="bg-secondary border-border"
                    />
                  </div>
                </div>
                <div className="flex justify-end gap-3 pt-4">
                  <Button type="button" variant="outline" onClick={() => { setIsAddDialogOpen(false); resetForm(); }}>
                    Cancel
                  </Button>
                  <Button type="submit" className="bg-primary text-primary-foreground">
                    {editingDevice ? 'Update' : 'Add'} Device
                  </Button>
                </div>
              </form>
            </DialogContent>
          </Dialog>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-4">
          <div className="relative flex-1 min-w-[200px]">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search by name, MAC, or IP..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 bg-secondary border-border"
            />
          </div>
          <Select value={filterType} onValueChange={setFilterType}>
            <SelectTrigger className="w-[150px] bg-secondary border-border">
              <SelectValue placeholder="Type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Types</SelectItem>
              <SelectItem value="laptop">Laptop</SelectItem>
              <SelectItem value="smartphone">Smartphone</SelectItem>
              <SelectItem value="tablet">Tablet</SelectItem>
              <SelectItem value="desktop">Desktop</SelectItem>
              <SelectItem value="other">Other</SelectItem>
            </SelectContent>
          </Select>
          <Select value={filterStatus} onValueChange={setFilterStatus}>
            <SelectTrigger className="w-[150px] bg-secondary border-border">
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="online">Online</SelectItem>
              <SelectItem value="offline">Offline</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Table */}
        <div className="stat-card overflow-hidden p-0">
          <div className="overflow-x-auto">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Device</th>
                  <th>MAC Address</th>
                  <th>IP Address</th>
                  <th>Owner</th>
                  <th>Access Point</th>
                  <th>Status</th>
                  <th>Data Usage</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredDevices.map((device) => (
                  <tr key={device.id}>
                    <td>
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-secondary flex items-center justify-center text-muted-foreground">
                          {getDeviceIcon(device.deviceType)}
                        </div>
                        <div>
                          <p className="font-medium">{device.deviceName}</p>
                          <p className="text-xs text-muted-foreground capitalize">{device.deviceType}</p>
                        </div>
                      </div>
                    </td>
                    <td className="font-mono text-sm">{device.macAddress}</td>
                    <td className="font-mono text-sm">{device.ipAddress}</td>
                    <td>{device.userName || <span className="text-warning">Unknown</span>}</td>
                    <td>{device.connectedAP}</td>
                    <td>
                      <StatusBadge status={device.status} />
                    </td>
                    <td className="font-mono text-sm">{device.dataUsage} MB</td>
                    <td>
                      <div className="flex items-center gap-1">
                        <button
                          onClick={() => handleEdit(device)}
                          className="p-1.5 rounded hover:bg-secondary text-muted-foreground hover:text-foreground transition-colors"
                          title="Edit"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        {device.status === 'online' && (
                          <button
                            onClick={() => handleBlock(device.id)}
                            className="p-1.5 rounded hover:bg-warning/20 text-muted-foreground hover:text-warning transition-colors"
                            title="Block"
                          >
                            <Ban className="w-4 h-4" />
                          </button>
                        )}
                        <button
                          onClick={() => handleDelete(device.id)}
                          className="p-1.5 rounded hover:bg-destructive/20 text-muted-foreground hover:text-destructive transition-colors"
                          title="Delete"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {filteredDevices.length === 0 && (
            <div className="p-8 text-center text-muted-foreground">
              No devices found matching your criteria
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
};

export default DevicesPage;
