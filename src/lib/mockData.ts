// Mock data for WiFi Network Management System
// Uses localStorage for persistence

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'student' | 'lecturer' | 'staff' | 'admin';
  department: string;
  status: 'active' | 'suspended' | 'inactive';
  lastSeen: string;
  dataUsage: number; // in MB
}

export interface Device {
  id: string;
  macAddress: string;
  ipAddress: string;
  deviceName: string;
  deviceType: 'laptop' | 'smartphone' | 'tablet' | 'desktop' | 'other';
  userId: string;
  userName: string;
  status: 'online' | 'offline';
  connectedAP: string;
  lastSeen: string;
  dataUsage: number;
}

export interface AccessPoint {
  id: string;
  name: string;
  location: string;
  zone: string;
  macAddress: string;
  ipAddress: string;
  status: 'online' | 'offline' | 'maintenance';
  connectedDevices: number;
  maxCapacity: number;
  signalStrength: number;
  uptime: string;
}

export interface Alert {
  id: string;
  type: 'intrusion' | 'bandwidth' | 'device' | 'system';
  severity: 'low' | 'medium' | 'high' | 'critical';
  message: string;
  timestamp: string;
  resolved: boolean;
}

export interface BandwidthData {
  time: string;
  download: number;
  upload: number;
}

export interface Zone {
  id: string;
  name: string;
  description: string;
  createdAt: string;
}

export interface Admin {
  id: string;
  name: string;
  email: string;
  password: string;
  createdAt: string;
}

// Initialize mock data
const initializeMockData = () => {
  if (!localStorage.getItem('bbuc_initialized')) {
    // Mock Users
    const users: User[] = [
      { id: '1', name: 'John Mukasa', email: 'john.mukasa@bbuc.ac.ug', role: 'student', department: 'Computer Science', status: 'active', lastSeen: new Date().toISOString(), dataUsage: 2450 },
      { id: '2', name: 'Sarah Nakato', email: 'sarah.nakato@bbuc.ac.ug', role: 'lecturer', department: 'Information Technology', status: 'active', lastSeen: new Date().toISOString(), dataUsage: 5230 },
      { id: '3', name: 'Peter Omondi', email: 'peter.omondi@bbuc.ac.ug', role: 'student', department: 'Business Admin', status: 'active', lastSeen: new Date(Date.now() - 3600000).toISOString(), dataUsage: 1820 },
      { id: '4', name: 'Grace Achieng', email: 'grace.achieng@bbuc.ac.ug', role: 'staff', department: 'Library', status: 'active', lastSeen: new Date().toISOString(), dataUsage: 890 },
      { id: '5', name: 'David Ssempijja', email: 'david.ssempijja@bbuc.ac.ug', role: 'student', department: 'Engineering', status: 'suspended', lastSeen: new Date(Date.now() - 86400000).toISOString(), dataUsage: 15600 },
      { id: '6', name: 'Mary Tendo', email: 'mary.tendo@bbuc.ac.ug', role: 'lecturer', department: 'Computer Science', status: 'active', lastSeen: new Date().toISOString(), dataUsage: 3400 },
      { id: '7', name: 'James Kigozi', email: 'james.kigozi@bbuc.ac.ug', role: 'student', department: 'Medicine', status: 'active', lastSeen: new Date(Date.now() - 7200000).toISOString(), dataUsage: 980 },
      { id: '8', name: 'Florence Nambi', email: 'florence.nambi@bbuc.ac.ug', role: 'staff', department: 'IT Support', status: 'active', lastSeen: new Date().toISOString(), dataUsage: 4500 },
    ];

    // Mock Devices
    const devices: Device[] = [
      { id: '1', macAddress: 'AA:BB:CC:DD:EE:01', ipAddress: '192.168.1.101', deviceName: 'John-Laptop', deviceType: 'laptop', userId: '1', userName: 'John Mukasa', status: 'online', connectedAP: 'AP-LIB-01', lastSeen: new Date().toISOString(), dataUsage: 1200 },
      { id: '2', macAddress: 'AA:BB:CC:DD:EE:02', ipAddress: '192.168.1.102', deviceName: 'John-Phone', deviceType: 'smartphone', userId: '1', userName: 'John Mukasa', status: 'online', connectedAP: 'AP-LIB-01', lastSeen: new Date().toISOString(), dataUsage: 450 },
      { id: '3', macAddress: 'AA:BB:CC:DD:EE:03', ipAddress: '192.168.1.103', deviceName: 'Sarah-MacBook', deviceType: 'laptop', userId: '2', userName: 'Sarah Nakato', status: 'online', connectedAP: 'AP-ADMIN-01', lastSeen: new Date().toISOString(), dataUsage: 3200 },
      { id: '4', macAddress: 'AA:BB:CC:DD:EE:04', ipAddress: '192.168.1.104', deviceName: 'Peter-Tablet', deviceType: 'tablet', userId: '3', userName: 'Peter Omondi', status: 'offline', connectedAP: 'AP-CLASS-02', lastSeen: new Date(Date.now() - 3600000).toISOString(), dataUsage: 890 },
      { id: '5', macAddress: 'AA:BB:CC:DD:EE:05', ipAddress: '192.168.1.105', deviceName: 'Library-PC-01', deviceType: 'desktop', userId: '4', userName: 'Grace Achieng', status: 'online', connectedAP: 'AP-LIB-02', lastSeen: new Date().toISOString(), dataUsage: 560 },
      { id: '6', macAddress: 'AA:BB:CC:DD:EE:06', ipAddress: '192.168.1.106', deviceName: 'Unknown-Device', deviceType: 'other', userId: '', userName: 'Unknown', status: 'online', connectedAP: 'AP-CAFE-01', lastSeen: new Date().toISOString(), dataUsage: 2300 },
      { id: '7', macAddress: 'AA:BB:CC:DD:EE:07', ipAddress: '192.168.1.107', deviceName: 'Mary-Dell', deviceType: 'laptop', userId: '6', userName: 'Mary Tendo', status: 'online', connectedAP: 'AP-CLASS-01', lastSeen: new Date().toISOString(), dataUsage: 1800 },
      { id: '8', macAddress: 'AA:BB:CC:DD:EE:08', ipAddress: '192.168.1.108', deviceName: 'James-iPhone', deviceType: 'smartphone', userId: '7', userName: 'James Kigozi', status: 'offline', connectedAP: 'AP-HOSTEL-01', lastSeen: new Date(Date.now() - 7200000).toISOString(), dataUsage: 340 },
    ];

    // Mock Access Points
    const accessPoints: AccessPoint[] = [
      { id: '1', name: 'AP-LIB-01', location: 'Library Ground Floor', zone: 'Library', macAddress: 'FF:00:11:22:33:01', ipAddress: '192.168.0.1', status: 'online', connectedDevices: 24, maxCapacity: 50, signalStrength: 95, uptime: '15d 4h 32m' },
      { id: '2', name: 'AP-LIB-02', location: 'Library First Floor', zone: 'Library', macAddress: 'FF:00:11:22:33:02', ipAddress: '192.168.0.2', status: 'online', connectedDevices: 18, maxCapacity: 50, signalStrength: 88, uptime: '15d 4h 32m' },
      { id: '3', name: 'AP-ADMIN-01', location: 'Admin Block', zone: 'Administration', macAddress: 'FF:00:11:22:33:03', ipAddress: '192.168.0.3', status: 'online', connectedDevices: 12, maxCapacity: 30, signalStrength: 92, uptime: '30d 12h 15m' },
      { id: '4', name: 'AP-CLASS-01', location: 'Lecture Hall A', zone: 'Academic', macAddress: 'FF:00:11:22:33:04', ipAddress: '192.168.0.4', status: 'online', connectedDevices: 45, maxCapacity: 60, signalStrength: 78, uptime: '8d 6h 45m' },
      { id: '5', name: 'AP-CLASS-02', location: 'Lecture Hall B', zone: 'Academic', macAddress: 'FF:00:11:22:33:05', ipAddress: '192.168.0.5', status: 'maintenance', connectedDevices: 0, maxCapacity: 60, signalStrength: 0, uptime: '0d 0h 0m' },
      { id: '6', name: 'AP-CAFE-01', location: 'Cafeteria', zone: 'Common Areas', macAddress: 'FF:00:11:22:33:06', ipAddress: '192.168.0.6', status: 'online', connectedDevices: 32, maxCapacity: 40, signalStrength: 85, uptime: '22d 18h 5m' },
      { id: '7', name: 'AP-HOSTEL-01', location: 'Hostel Block A', zone: 'Residential', macAddress: 'FF:00:11:22:33:07', ipAddress: '192.168.0.7', status: 'online', connectedDevices: 56, maxCapacity: 80, signalStrength: 72, uptime: '45d 2h 18m' },
      { id: '8', name: 'AP-HOSTEL-02', location: 'Hostel Block B', zone: 'Residential', macAddress: 'FF:00:11:22:33:08', ipAddress: '192.168.0.8', status: 'offline', connectedDevices: 0, maxCapacity: 80, signalStrength: 0, uptime: '0d 0h 0m' },
    ];

    // Mock Alerts
    const alerts: Alert[] = [
      { id: '1', type: 'intrusion', severity: 'high', message: 'Unauthorized device detected: MAC AA:BB:CC:DD:EE:06', timestamp: new Date().toISOString(), resolved: false },
      { id: '2', type: 'bandwidth', severity: 'medium', message: 'High bandwidth usage detected on AP-HOSTEL-01', timestamp: new Date(Date.now() - 1800000).toISOString(), resolved: false },
      { id: '3', type: 'device', severity: 'low', message: 'Device David-Laptop exceeded daily limit', timestamp: new Date(Date.now() - 3600000).toISOString(), resolved: true },
      { id: '4', type: 'system', severity: 'critical', message: 'AP-HOSTEL-02 is offline - Connection lost', timestamp: new Date(Date.now() - 900000).toISOString(), resolved: false },
      { id: '5', type: 'intrusion', severity: 'medium', message: 'Multiple failed login attempts from IP 192.168.1.200', timestamp: new Date(Date.now() - 7200000).toISOString(), resolved: true },
    ];

    // Mock Zones
    const zones: Zone[] = [
      { id: '1', name: 'Library', description: 'Library building coverage', createdAt: new Date().toISOString() },
      { id: '2', name: 'Administration', description: 'Admin block and offices', createdAt: new Date().toISOString() },
      { id: '3', name: 'Academic', description: 'Lecture halls and classrooms', createdAt: new Date().toISOString() },
      { id: '4', name: 'Common Areas', description: 'Cafeteria and common spaces', createdAt: new Date().toISOString() },
      { id: '5', name: 'Residential', description: 'Student hostels', createdAt: new Date().toISOString() },
    ];

    // Store in localStorage
    localStorage.setItem('bbuc_users', JSON.stringify(users));
    localStorage.setItem('bbuc_devices', JSON.stringify(devices));
    localStorage.setItem('bbuc_access_points', JSON.stringify(accessPoints));
    localStorage.setItem('bbuc_alerts', JSON.stringify(alerts));
    localStorage.setItem('bbuc_zones', JSON.stringify(zones));
    localStorage.setItem('bbuc_admins', JSON.stringify([]));
    localStorage.setItem('bbuc_initialized', 'true');
  }
};

// Generate bandwidth data for charts
export const generateBandwidthData = (): BandwidthData[] => {
  const data: BandwidthData[] = [];
  const now = new Date();
  
  for (let i = 23; i >= 0; i--) {
    const time = new Date(now.getTime() - i * 3600000);
    data.push({
      time: time.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
      download: Math.floor(Math.random() * 500) + 200,
      upload: Math.floor(Math.random() * 200) + 50,
    });
  }
  
  return data;
};

// Data access functions
export const getUsers = (): User[] => {
  initializeMockData();
  return JSON.parse(localStorage.getItem('bbuc_users') || '[]');
};

export const getDevices = (): Device[] => {
  initializeMockData();
  return JSON.parse(localStorage.getItem('bbuc_devices') || '[]');
};

export const getAccessPoints = (): AccessPoint[] => {
  initializeMockData();
  return JSON.parse(localStorage.getItem('bbuc_access_points') || '[]');
};

export const getAlerts = (): Alert[] => {
  initializeMockData();
  return JSON.parse(localStorage.getItem('bbuc_alerts') || '[]');
};

export const getZones = (): Zone[] => {
  initializeMockData();
  return JSON.parse(localStorage.getItem('bbuc_zones') || '[]');
};

export const getAdmins = (): Admin[] => {
  initializeMockData();
  return JSON.parse(localStorage.getItem('bbuc_admins') || '[]');
};

// CRUD operations
export const addUser = (user: Omit<User, 'id'>): User => {
  const users = getUsers();
  const newUser = { ...user, id: Date.now().toString() };
  users.push(newUser);
  localStorage.setItem('bbuc_users', JSON.stringify(users));
  return newUser;
};

export const updateUser = (id: string, updates: Partial<User>): User | null => {
  const users = getUsers();
  const index = users.findIndex(u => u.id === id);
  if (index !== -1) {
    users[index] = { ...users[index], ...updates };
    localStorage.setItem('bbuc_users', JSON.stringify(users));
    return users[index];
  }
  return null;
};

export const deleteUser = (id: string): boolean => {
  const users = getUsers();
  const filtered = users.filter(u => u.id !== id);
  localStorage.setItem('bbuc_users', JSON.stringify(filtered));
  return filtered.length < users.length;
};

export const addDevice = (device: Omit<Device, 'id'>): Device => {
  const devices = getDevices();
  const newDevice = { ...device, id: Date.now().toString() };
  devices.push(newDevice);
  localStorage.setItem('bbuc_devices', JSON.stringify(devices));
  return newDevice;
};

export const updateDevice = (id: string, updates: Partial<Device>): Device | null => {
  const devices = getDevices();
  const index = devices.findIndex(d => d.id === id);
  if (index !== -1) {
    devices[index] = { ...devices[index], ...updates };
    localStorage.setItem('bbuc_devices', JSON.stringify(devices));
    return devices[index];
  }
  return null;
};

export const deleteDevice = (id: string): boolean => {
  const devices = getDevices();
  const filtered = devices.filter(d => d.id !== id);
  localStorage.setItem('bbuc_devices', JSON.stringify(filtered));
  return filtered.length < devices.length;
};

export const updateAccessPoint = (id: string, updates: Partial<AccessPoint>): AccessPoint | null => {
  const aps = getAccessPoints();
  const index = aps.findIndex(ap => ap.id === id);
  if (index !== -1) {
    aps[index] = { ...aps[index], ...updates };
    localStorage.setItem('bbuc_access_points', JSON.stringify(aps));
    return aps[index];
  }
  return null;
};

export const resolveAlert = (id: string): boolean => {
  const alerts = getAlerts();
  const index = alerts.findIndex(a => a.id === id);
  if (index !== -1) {
    alerts[index].resolved = true;
    localStorage.setItem('bbuc_alerts', JSON.stringify(alerts));
    return true;
  }
  return false;
};

// Zone CRUD operations
export const addZone = (zone: Omit<Zone, 'id' | 'createdAt'>): Zone => {
  const zones = getZones();
  const newZone: Zone = {
    ...zone,
    id: Date.now().toString(),
    createdAt: new Date().toISOString(),
  };
  zones.push(newZone);
  localStorage.setItem('bbuc_zones', JSON.stringify(zones));
  return newZone;
};

export const updateZone = (id: string, updates: Partial<Zone>): Zone | null => {
  const zones = getZones();
  const index = zones.findIndex(z => z.id === id);
  if (index !== -1) {
    zones[index] = { ...zones[index], ...updates };
    localStorage.setItem('bbuc_zones', JSON.stringify(zones));
    
    // Update access points that use the old zone name
    if (updates.name) {
      const aps = getAccessPoints();
      const oldZoneName = zones[index].name;
      aps.forEach(ap => {
        if (ap.zone === oldZoneName) {
          ap.zone = updates.name!;
        }
      });
      localStorage.setItem('bbuc_access_points', JSON.stringify(aps));
    }
    
    return zones[index];
  }
  return null;
};

export const deleteZone = (id: string): boolean => {
  const zones = getZones();
  const filtered = zones.filter(z => z.id !== id);
  localStorage.setItem('bbuc_zones', JSON.stringify(filtered));
  return filtered.length < zones.length;
};

// Admin authentication
export const registerAdmin = (name: string, email: string, password: string): Admin | null => {
  const admins = getAdmins();
  if (admins.find(a => a.email === email)) {
    return null; // Email already exists
  }
  const newAdmin: Admin = {
    id: Date.now().toString(),
    name,
    email,
    password, // In production, this should be hashed
    createdAt: new Date().toISOString(),
  };
  admins.push(newAdmin);
  localStorage.setItem('bbuc_admins', JSON.stringify(admins));
  return newAdmin;
};

export const loginAdmin = (email: string, password: string): Admin | null => {
  const admins = getAdmins();
  return admins.find(a => a.email === email && a.password === password) || null;
};

export const getCurrentAdmin = (): Admin | null => {
  const adminId = localStorage.getItem('bbuc_current_admin');
  if (!adminId) return null;
  const admins = getAdmins();
  return admins.find(a => a.id === adminId) || null;
};

export const setCurrentAdmin = (admin: Admin | null) => {
  if (admin) {
    localStorage.setItem('bbuc_current_admin', admin.id);
  } else {
    localStorage.removeItem('bbuc_current_admin');
  }
};

// Statistics
export const getStats = () => {
  const users = getUsers();
  const devices = getDevices();
  const accessPoints = getAccessPoints();
  const alerts = getAlerts();

  return {
    totalUsers: users.length,
    activeUsers: users.filter(u => u.status === 'active').length,
    totalDevices: devices.length,
    onlineDevices: devices.filter(d => d.status === 'online').length,
    totalAccessPoints: accessPoints.length,
    onlineAccessPoints: accessPoints.filter(ap => ap.status === 'online').length,
    unresolvedAlerts: alerts.filter(a => !a.resolved).length,
    totalBandwidth: devices.reduce((sum, d) => sum + d.dataUsage, 0),
  };
};

// Initialize on import
initializeMockData();
