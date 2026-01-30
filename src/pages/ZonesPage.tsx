import { useState, useEffect } from 'react';
import { Radio, Wifi, WifiOff, Wrench, MapPin, Users, Plus, Pencil, Trash2 } from 'lucide-react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { StatusBadge } from '@/components/common/StatusBadge';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { getAccessPoints, updateAccessPoint, AccessPoint, getZones, addZone, updateZone, deleteZone, Zone } from '@/lib/mockData';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';
import { ZoneDialog } from '@/components/zones/ZoneDialog';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';

const ZonesPage = () => {
  const [accessPoints, setAccessPoints] = useState<AccessPoint[]>([]);
  const [zones, setZones] = useState<Zone[]>([]);
  const [filterZone, setFilterZone] = useState<string>('all');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [zoneDialogOpen, setZoneDialogOpen] = useState(false);
  const [editingZone, setEditingZone] = useState<Zone | null>(null);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [zoneToDelete, setZoneToDelete] = useState<Zone | null>(null);
  const { toast } = useToast();

  useEffect(() => {
    setAccessPoints(getAccessPoints());
    setZones(getZones());
  }, []);

  const zoneNames = zones.map(z => z.name);

  const filteredAPs = accessPoints.filter(ap => {
    const matchesZone = filterZone === 'all' || ap.zone === filterZone;
    const matchesStatus = filterStatus === 'all' || ap.status === filterStatus;
    return matchesZone && matchesStatus;
  });

  const handleStatusChange = (id: string, newStatus: AccessPoint['status']) => {
    updateAccessPoint(id, { status: newStatus });
    setAccessPoints(getAccessPoints());
    toast({ title: `Access point status changed to ${newStatus}` });
  };

  const handleAddZone = (data: { name: string; description: string }) => {
    if (zoneNames.includes(data.name)) {
      toast({ title: 'Zone already exists', variant: 'destructive' });
      return;
    }
    addZone(data);
    setZones(getZones());
    toast({ title: 'Zone added successfully' });
  };

  const handleEditZone = (data: { name: string; description: string }) => {
    if (editingZone) {
      const otherZones = zones.filter(z => z.id !== editingZone.id);
      if (otherZones.some(z => z.name === data.name)) {
        toast({ title: 'Zone name already exists', variant: 'destructive' });
        return;
      }
      updateZone(editingZone.id, data);
      setZones(getZones());
      setAccessPoints(getAccessPoints());
      setEditingZone(null);
      toast({ title: 'Zone updated successfully' });
    }
  };

  const handleDeleteZone = () => {
    if (zoneToDelete) {
      const apsInZone = accessPoints.filter(ap => ap.zone === zoneToDelete.name);
      if (apsInZone.length > 0) {
        toast({ 
          title: 'Cannot delete zone', 
          description: `${apsInZone.length} access point(s) are still in this zone`,
          variant: 'destructive' 
        });
      } else {
        deleteZone(zoneToDelete.id);
        setZones(getZones());
        toast({ title: 'Zone deleted successfully' });
      }
      setZoneToDelete(null);
      setDeleteDialogOpen(false);
    }
  };

  const openEditDialog = (zone: Zone) => {
    setEditingZone(zone);
    setZoneDialogOpen(true);
  };

  const openDeleteDialog = (zone: Zone) => {
    setZoneToDelete(zone);
    setDeleteDialogOpen(true);
  };

  const getStatusIcon = (status: AccessPoint['status']) => {
    switch (status) {
      case 'online':
        return <Wifi className="w-5 h-5 text-success" />;
      case 'offline':
        return <WifiOff className="w-5 h-5 text-destructive" />;
      case 'maintenance':
        return <Wrench className="w-5 h-5 text-warning" />;
    }
  };

  const getLoadPercentage = (ap: AccessPoint) => {
    return Math.round((ap.connectedDevices / ap.maxCapacity) * 100);
  };

  const getLoadColor = (percentage: number) => {
    if (percentage >= 90) return 'bg-destructive';
    if (percentage >= 70) return 'bg-warning';
    return 'bg-success';
  };

  // Group APs by zone
  const groupedAPs = filteredAPs.reduce((acc, ap) => {
    if (!acc[ap.zone]) acc[ap.zone] = [];
    acc[ap.zone].push(ap);
    return acc;
  }, {} as Record<string, AccessPoint[]>);

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Zones & Access Points</h1>
            <p className="text-muted-foreground">Monitor network coverage and access point health</p>
          </div>
          <Button onClick={() => { setEditingZone(null); setZoneDialogOpen(true); }}>
            <Plus className="w-4 h-4 mr-2" />
            Add Zone
          </Button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="stat-card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total APs</p>
                <p className="text-2xl font-bold">{accessPoints.length}</p>
              </div>
              <Radio className="w-8 h-8 text-primary" />
            </div>
          </div>
          <div className="stat-card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Online</p>
                <p className="text-2xl font-bold text-success">{accessPoints.filter(ap => ap.status === 'online').length}</p>
              </div>
              <Wifi className="w-8 h-8 text-success" />
            </div>
          </div>
          <div className="stat-card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Offline</p>
                <p className="text-2xl font-bold text-destructive">{accessPoints.filter(ap => ap.status === 'offline').length}</p>
              </div>
              <WifiOff className="w-8 h-8 text-destructive" />
            </div>
          </div>
          <div className="stat-card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Maintenance</p>
                <p className="text-2xl font-bold text-warning">{accessPoints.filter(ap => ap.status === 'maintenance').length}</p>
              </div>
              <Wrench className="w-8 h-8 text-warning" />
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-4">
          <Select value={filterZone} onValueChange={setFilterZone}>
            <SelectTrigger className="w-[180px] bg-secondary border-border">
              <SelectValue placeholder="Filter by Zone" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Zones</SelectItem>
              {zoneNames.map(zoneName => (
                <SelectItem key={zoneName} value={zoneName}>{zoneName}</SelectItem>
              ))}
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
              <SelectItem value="maintenance">Maintenance</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Access Points Grid */}
        {Object.entries(groupedAPs).map(([zoneName, aps]) => {
          const zoneData = zones.find(z => z.name === zoneName);
          return (
            <div key={zoneName} className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold text-foreground flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-primary" />
                  {zoneName}
                  <span className="text-sm font-normal text-muted-foreground">({aps.length} access points)</span>
                </h2>
                {zoneData && (
                  <div className="flex items-center gap-2">
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => openEditDialog(zoneData)}
                    >
                      <Pencil className="w-4 h-4" />
                    </Button>
                    <Button
                      size="sm"
                      variant="ghost"
                      className="text-destructive hover:text-destructive"
                      onClick={() => openDeleteDialog(zoneData)}
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                )}
              </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {aps.map((ap) => {
                const loadPercentage = getLoadPercentage(ap);
                return (
                  <div key={ap.id} className="stat-card space-y-4">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-3">
                        {getStatusIcon(ap.status)}
                        <div>
                          <h3 className="font-semibold">{ap.name}</h3>
                          <p className="text-sm text-muted-foreground">{ap.location}</p>
                        </div>
                      </div>
                      <StatusBadge status={ap.status} />
                    </div>

                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <p className="text-muted-foreground">IP Address</p>
                        <p className="font-mono">{ap.ipAddress}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">MAC Address</p>
                        <p className="font-mono text-xs">{ap.macAddress}</p>
                      </div>
                    </div>

                    {ap.status === 'online' && (
                      <>
                        <div className="space-y-2">
                          <div className="flex items-center justify-between text-sm">
                            <span className="text-muted-foreground flex items-center gap-1">
                              <Users className="w-4 h-4" />
                              Device Load
                            </span>
                            <span className={cn(
                              'font-medium',
                              loadPercentage >= 90 ? 'text-destructive' :
                              loadPercentage >= 70 ? 'text-warning' : 'text-success'
                            )}>
                              {ap.connectedDevices}/{ap.maxCapacity}
                            </span>
                          </div>
                          <div className="w-full h-2 bg-secondary rounded-full overflow-hidden">
                            <div 
                              className={cn('h-full rounded-full transition-all', getLoadColor(loadPercentage))}
                              style={{ width: `${loadPercentage}%` }}
                            />
                          </div>
                        </div>

                        <div className="flex items-center justify-between text-sm">
                          <span className="text-muted-foreground">Signal Strength</span>
                          <span className="font-medium">{ap.signalStrength}%</span>
                        </div>

                        <div className="flex items-center justify-between text-sm">
                          <span className="text-muted-foreground">Uptime</span>
                          <span className="font-mono text-xs">{ap.uptime}</span>
                        </div>
                      </>
                    )}

                    <div className="flex gap-2 pt-2">
                      {ap.status !== 'online' && (
                        <Button 
                          size="sm" 
                          variant="outline"
                          className="flex-1 text-success border-success/30 hover:bg-success/10"
                          onClick={() => handleStatusChange(ap.id, 'online')}
                        >
                          Bring Online
                        </Button>
                      )}
                      {ap.status === 'online' && (
                        <Button 
                          size="sm" 
                          variant="outline"
                          className="flex-1 text-warning border-warning/30 hover:bg-warning/10"
                          onClick={() => handleStatusChange(ap.id, 'maintenance')}
                        >
                          Maintenance
                        </Button>
                      )}
                      {ap.status !== 'offline' && (
                        <Button 
                          size="sm" 
                          variant="outline"
                          className="flex-1 text-destructive border-destructive/30 hover:bg-destructive/10"
                          onClick={() => handleStatusChange(ap.id, 'offline')}
                        >
                          Take Offline
                        </Button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )})}

        {filteredAPs.length === 0 && (
          <div className="stat-card p-12 text-center">
            <p className="text-muted-foreground">No access points found matching your criteria</p>
          </div>
        )}
      </div>

      {/* Zone Dialog */}
      <ZoneDialog
        open={zoneDialogOpen}
        onOpenChange={(open) => {
          setZoneDialogOpen(open);
          if (!open) setEditingZone(null);
        }}
        zone={editingZone}
        onSave={editingZone ? handleEditZone : handleAddZone}
      />

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <AlertDialogContent className="bg-card border-border">
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Zone</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete "{zoneToDelete?.name}"? This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleDeleteZone} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </DashboardLayout>
  );
};

export default ZonesPage;
