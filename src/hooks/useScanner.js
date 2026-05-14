import { useState, useCallback } from 'react';

export const useScanner = (addLog, addVoucher) => {
  const [isScanning, setIsScanning] = useState(false);

  const startScan = useCallback((params) => {
    setIsScanning(true);
    addLog(`[INIT] Starting scan with ${params.threads} threads...`);
    addLog(`[CONFIG] Pattern: ${params.complexity.toUpperCase()}`);

    // Simulation logic for voucher discovery
    const scanInterval = setInterval(() => {
      const found = Math.random() > 0.85; // 15% discovery rate
      if (found) {
        const id = Math.random().toString(36).substring(2, 6);
        addLog(`[FOUND] Active token detected: ${id}`);
        addVoucher({
          id,
          type: params.complexity,
          status: 'ACTIVE',
          time: new Date().toLocaleTimeString()
        });
      }
    }, params.delay);

    return () => {
      clearInterval(scanInterval);
      setIsScanning(false);
      addLog("[HALT] System scan aborted by user.");
    };
  }, [addLog, addVoucher]);

  return { isScanning, startScan };
};