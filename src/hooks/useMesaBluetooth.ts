import { BleClient, numbersToDataView, numberToUUID } from '@capacitor-community/bluetooth-le';
import { useState, useEffect } from 'react';

const MESA_SERVICE_UUID = '4fafc201-1fb5-459e-8fcc-c5c9c331914b';
const MESA_CHARACTERISTIC_UUID = 'beb5483e-36e1-4688-b7f5-ea07361b26a8';

export function useMesaBluetooth() {
  const [reading, setReading] = useState({ pitch: 0, roll: 0 });
  const [connected, setConnected] = useState(false);

  const startMonitoring = async () => {
    try {
      await BleClient.initialize();

      const device = await BleClient.requestDevice({
        services: [MESA_SERVICE_UUID],
      });

      await BleClient.connect(device.deviceId, (id) => setConnected(false));
      setConnected(true);

      await BleClient.startNotifications(
        device.deviceId,
        MESA_SERVICE_UUID,
        MESA_CHARACTERISTIC_UUID,
        (value) => {
          const text = new TextDecoder().decode(value.buffer);
          // O ESP32 envia: P:10.5|R:-2.0
          const parts = text.split('|');
          const p = parseFloat(parts[0].replace('P:', ''));
          const r = parseFloat(parts[1].replace('R:', ''));
          setReading({ pitch: p, roll: r });
        }
      );
    } catch (error) {
      console.error('Erro no Bluetooth:', error);
    }
  };

  return { reading, connected, startMonitoring };
}
