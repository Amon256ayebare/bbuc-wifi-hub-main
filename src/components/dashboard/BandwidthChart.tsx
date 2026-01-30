import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { BandwidthData } from '@/lib/mockData';

interface BandwidthChartProps {
  data: BandwidthData[];
}

export const BandwidthChart = ({ data }: BandwidthChartProps) => {
  return (
    <div className="stat-card h-80 animate-fade-in">
      <h3 className="text-lg font-semibold mb-4">Bandwidth Usage (24h)</h3>
      <ResponsiveContainer width="100%" height="85%">
        <AreaChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id="colorDownload" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="hsl(187, 85%, 53%)" stopOpacity={0.3}/>
              <stop offset="95%" stopColor="hsl(187, 85%, 53%)" stopOpacity={0}/>
            </linearGradient>
            <linearGradient id="colorUpload" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="hsl(142, 76%, 36%)" stopOpacity={0.3}/>
              <stop offset="95%" stopColor="hsl(142, 76%, 36%)" stopOpacity={0}/>
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="hsl(217, 33%, 22%)" />
          <XAxis 
            dataKey="time" 
            stroke="hsl(215, 20%, 65%)" 
            fontSize={12}
            tickLine={false}
          />
          <YAxis 
            stroke="hsl(215, 20%, 65%)" 
            fontSize={12}
            tickLine={false}
            tickFormatter={(value) => `${value} MB`}
          />
          <Tooltip 
            contentStyle={{ 
              backgroundColor: 'hsl(222, 47%, 14%)', 
              border: '1px solid hsl(217, 33%, 22%)',
              borderRadius: '8px',
              color: 'hsl(210, 40%, 98%)'
            }}
            labelStyle={{ color: 'hsl(215, 20%, 65%)' }}
          />
          <Legend />
          <Area 
            type="monotone" 
            dataKey="download" 
            stroke="hsl(187, 85%, 53%)" 
            fillOpacity={1} 
            fill="url(#colorDownload)"
            name="Download (MB/s)"
          />
          <Area 
            type="monotone" 
            dataKey="upload" 
            stroke="hsl(142, 76%, 36%)" 
            fillOpacity={1} 
            fill="url(#colorUpload)"
            name="Upload (MB/s)"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};
