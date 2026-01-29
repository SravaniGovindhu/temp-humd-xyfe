
import React, { useState } from 'react';
import { Device } from '../types';

interface DevicesViewProps {
  room: string;
}

const DevicesView: React.FC<DevicesViewProps> = ({ room }) => {
  const [devices, setDevices] = useState<Device[]>([
    { id: '1', name: 'Main Thermostat', type: 'thermostat', status: 'online', battery: 92, icon: 'device_thermostat', value: '22.5°C', room: 'living' },
    { id: '2', name: 'Smart Gateway', type: 'gateway', status: 'online', icon: 'router', room: 'living' },
    { id: '3', name: 'Air Purifier', type: 'sensor', status: 'online', icon: 'cyclone', value: 'Good', room: 'living' },
    { id: '4', name: 'Smart Hub', type: 'hub', status: 'online', icon: 'hub', room: 'living' },
    { id: '5', name: 'Window Sensor 1', type: 'sensor', status: 'offline', battery: 12, icon: 'window', room: 'living' },
    { id: '6', name: 'Master Thermostat', type: 'thermostat', status: 'online', battery: 85, icon: 'device_thermostat', value: '21.0°C', room: 'bedroom' },
    { id: '7', name: 'Smart Bulb A1', type: 'light', status: 'online', icon: 'lightbulb', value: '80%', room: 'bedroom' },
    { id: '8', name: 'Kitchen Sensor', type: 'sensor', status: 'online', battery: 60, icon: 'kitchen', value: '45%', room: 'kitchen' },
  ]);

  const roomDevices = devices.filter(d => d.room === room);

  const toggleDeviceStatus = (id: string) => {
    setDevices(prev => prev.map(d => d.id === id ? { ...d, status: d.status === 'online' ? 'offline' : 'online' } : d));
  };

  const formatRoomName = (id: string) => id.charAt(0).toUpperCase() + id.slice(1);

  return (
    <div className="flex flex-col gap-8 max-w-7xl mx-auto w-full animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-4xl font-black tracking-tighter text-slate-900 dark:text-white leading-none">
            {formatRoomName(room)} <span className="text-slate-300 dark:text-slate-700">/</span> Devices
          </h1>
          <p className="text-slate-500 dark:text-[#92bbc9] mt-3 font-medium">Manage and monitor hardware connectivity.</p>
        </div>
        <button className="px-6 py-3 bg-primary text-white text-xs font-black rounded-2xl shadow-lg shadow-primary/20 flex items-center gap-2 hover:scale-105 active:scale-95 transition-all">
          <span className="material-symbols-outlined text-sm font-bold">add</span>
          Pair New Device
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {roomDevices.map(device => (
          <div key={device.id} className="group bg-white dark:bg-[#16252a] border border-slate-200 dark:border-[#325a67] rounded-3xl p-6 flex flex-col gap-6 shadow-sm hover:border-primary hover:shadow-xl hover:shadow-primary/5 transition-all">
            <div className="flex justify-between items-start">
              <div className={`size-12 rounded-2xl flex items-center justify-center transition-colors ${device.status === 'online' ? 'bg-primary/10 text-primary' : 'bg-slate-100 text-slate-400'}`}>
                <span className="material-symbols-outlined text-2xl font-bold">{device.icon}</span>
              </div>
              <div className="flex flex-col items-end gap-1">
                 <button 
                  onClick={() => toggleDeviceStatus(device.id)}
                  className={`w-10 h-5 rounded-full relative transition-all ${device.status === 'online' ? 'bg-green-500' : 'bg-slate-300 dark:bg-slate-700'}`}
                >
                  <div className={`absolute top-0.5 size-4 bg-white rounded-full shadow transition-all ${device.status === 'online' ? 'right-0.5' : 'left-0.5'}`} />
                </button>
                <span className={`text-[10px] font-black uppercase tracking-widest ${device.status === 'online' ? 'text-green-500' : 'text-slate-400'}`}>
                  {device.status}
                </span>
              </div>
            </div>

            <div>
              <h3 className="font-black text-lg text-slate-900 dark:text-white tracking-tight">{device.name}</h3>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-1">{device.type}</p>
            </div>

            <div className="flex items-center justify-between mt-auto">
              <div className="flex items-center gap-3">
                {device.battery !== undefined && (
                  <div className="flex items-center gap-1.5">
                    <span className={`material-symbols-outlined text-sm ${device.battery < 20 ? 'text-red-500 animate-pulse' : 'text-slate-400'}`}>
                      {device.battery > 80 ? 'battery_full' : device.battery > 20 ? 'battery_horiz_050' : 'battery_alert'}
                    </span>
                    <span className="text-[10px] font-black text-slate-500">{device.battery}%</span>
                  </div>
                )}
                {device.value && (
                  <div className="flex items-center gap-1.5 px-2 py-1 bg-slate-50 dark:bg-[#0d1519] rounded-lg">
                    <span className="text-[10px] font-black text-primary uppercase">{device.value}</span>
                  </div>
                )}
              </div>
              <button className="size-8 rounded-lg hover:bg-slate-50 dark:hover:bg-[#0d1519] flex items-center justify-center text-slate-400 hover:text-primary transition-colors">
                <span className="material-symbols-outlined text-xl">settings</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {roomDevices.length === 0 && (
        <div className="py-20 flex flex-col items-center justify-center border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-[3rem]">
          <span className="material-symbols-outlined text-6xl text-slate-200 dark:text-slate-800 mb-4 font-thin">settings_remote</span>
          <p className="text-slate-500 font-bold uppercase tracking-widest text-sm">No devices found in this zone</p>
          <button className="mt-6 px-6 py-2 text-primary font-black text-xs hover:bg-primary hover:text-white border-2 border-primary rounded-xl transition-all">
            Scan for Hardware
          </button>
        </div>
      )}
    </div>
  );
};

export default DevicesView;
