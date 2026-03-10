import { BleClient } from '@capacitor-community/bluetooth-le';
import { useState, useRef } from 'react';

const SERVICE_UUID = '4fafc201-1fb5-459e-8fcc-c5c9c331914b';
const CHARACTERISTIC_UUID = 'beb5483e-36e1-4688-b7f5-ea07361b26a8';

export function useMesa() {
  const [data, setData] = useState({ pitch: 0, roll: 0 });
  const [connected, setConnected] = useState(false);
  const [devices, setDevices] = useState<any[]>([]);
  const [isScanning, setIsScanning] = useState(false);
  const deviceIdRef = useRef<string | null>(null);

  async function buscarDispositivos() {
    setIsScanning(true);
    setDevices([]);
    try {
      await BleClient.initialize();
      await BleClient.requestLEScan({}, (result) => {
        if (result.localName) {
          setDevices(prev => {
            if (prev.find(d => d.id === result.device.deviceId)) return prev;
            return [...prev, { id: result.device.deviceId, name: result.localName }];
          });
        }
      });
      setTimeout(async () => {
        await BleClient.stopLEScan();
        setIsScanning(false);
      }, 5000);
    } catch (e) {
      setIsScanning(false);
    }
  }

  async function conectar(id?: string) {
    try {
      await BleClient.initialize();
      const selectedId = id || (await BleClient.requestDevice({ services: [SERVICE_UUID] })).deviceId;
      
      deviceIdRef.current = selectedId;
      await BleClient.connect(selectedId, () => setConnected(false));
      
      setConnected(true);
      setIsScanning(false);

      await BleClient.startNotifications(selectedId, SERVICE_UUID, CHARACTERISTIC_UUID, (value) => {
        const decoded = new TextDecoder().decode(value.buffer);
        const parts = decoded.split('|');
        if (parts.length >= 2) {
          setData({
            pitch: parseFloat(parts[0].split(':')[1]) || 0,
            roll: parseFloat(parts[1].split(':')[1]) || 0
          });
        }
      });
    } catch (e) { setConnected(false); }
  }

  async function desconectar() {
    if (isScanning) {
      await BleClient.stopLEScan();
      setIsScanning(false);
      return;
    }
    if (deviceIdRef.current) {
      await BleClient.stopNotifications(deviceIdRef.current, SERVICE_UUID, CHARACTERISTIC_UUID);
      await BleClient.disconnect(deviceIdRef.current);
      setConnected(false);
      deviceIdRef.current = null;
    }
  }

  return { data, connected, conectar, desconectar, devices, isScanning, buscarDispositivos };
}