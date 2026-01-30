import { useEffect, useState } from 'react';
import { Users, Laptop, Radio, AlertTriangle, Activity } from 'lucide-react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { StatCard } from '@/components/dashboard/StatCard';
import { BandwidthChart } from '@/components/dashboard/BandwidthChart';
import { RecentAlerts } from '@/components/dashboard/RecentAlerts';
import { OnlineDevices } from '@/components/dashboard/OnlineDevices';
import { getStats, getDevices, getAlerts, generateBandwidthData, BandwidthData, Device, Alert } from '@/lib/mockData';

const Dashboard = () => {
  const [stats, setStats] = useState(getStats());
  const [devices, setDevices] = useState<Device[]>([]);
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [bandwidthData, setBandwidthData] = useState<BandwidthData[]>([]);

  useEffect(() => {
    setStats(getStats());
    setDevices(getDevices());
    setAlerts(getAlerts());
    setBandwidthData(generateBandwidthData());

    // Simulate real-time updates
    const interval = setInterval(() => {
      setBandwidthData(generateBandwidthData());
    }, 30000);

    return () => clearInterval(interval);
  }, []);

  const formatBytes = (mb: number) => {
    if (mb >= 1024) {
      return `${(mb / 1024).toFixed(1)} GB`;
    }
    return `${mb} MB`;
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-2xl font-bold text-foreground">Dashboard</h1>
          <p className="text-muted-foreground">Network overview and real-time monitoring</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard
            title="Total Users"
            value={stats.totalUsers}
            subtitle={`${stats.activeUsers} active`}
            icon={<Users className="w-6 h-6" />}
            trend={{ value: 12, isPositive: true }}
          />
          <StatCard
            title="Connected Devices"
            value={stats.onlineDevices}
            subtitle={`${stats.totalDevices} total`}
            icon={<Laptop className="w-6 h-6" />}
            trend={{ value: 5, isPositive: true }}
          />
          <StatCard
            title="Access Points"
            value={stats.onlineAccessPoints}
            subtitle={`${stats.totalAccessPoints} total`}
            icon={<Radio className="w-6 h-6" />}
          />
          <StatCard
            title="Bandwidth Used"
            value={formatBytes(stats.totalBandwidth)}
            subtitle="Today"
            icon={<Activity className="w-6 h-6" />}
            trend={{ value: 8, isPositive: false }}
          />
        </div>

        {/* Charts and Activity */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <BandwidthChart data={bandwidthData} />
          </div>
          <div>
            <RecentAlerts alerts={alerts} />
          </div>
        </div>

        {/* Online Devices */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <OnlineDevices devices={devices} />
          
          {/* Quick Stats */}
          <div className="stat-card animate-fade-in">
            <h3 className="text-lg font-semibold mb-4">Network Health</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">AP Uptime</span>
                <span className="text-success font-medium">99.2%</span>
              </div>
              <div className="w-full h-2 bg-secondary rounded-full overflow-hidden">
                <div className="h-full bg-success rounded-full" style={{ width: '99.2%' }} />
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Network Load</span>
                <span className="text-warning font-medium">68%</span>
              </div>
              <div className="w-full h-2 bg-secondary rounded-full overflow-hidden">
                <div className="h-full bg-warning rounded-full" style={{ width: '68%' }} />
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Security Score</span>
                <span className="text-primary font-medium">85/100</span>
              </div>
              <div className="w-full h-2 bg-secondary rounded-full overflow-hidden">
                <div className="h-full bg-primary rounded-full" style={{ width: '85%' }} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Dashboard;
