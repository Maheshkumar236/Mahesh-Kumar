import { Task, AutomationAction } from '../types';

// This service simulates Windows automation in the web environment.
// In a real Electron app, these would call native APIs or PowerShell.

export const simulateAction = async (action: AutomationAction, onLog: (msg: string) => void): Promise<boolean> => {
  onLog(`[SYSTEM] Executing: ${action.type} on ${action.target || 'system'}...`);
  
  await new Promise(resolve => setTimeout(resolve, 1500 + Math.random() * 2000));

  switch (action.type) {
    case 'powershell':
      onLog(`[POWERSHELL] Running command: ${action.payload}`);
      onLog(`[POWERSHELL] Output: Success (Simulated)`);
      break;
    case 'screenshot':
      onLog(`[VISION] Capturing desktop state...`);
      onLog(`[VISION] Screen hash: ${Math.random().toString(36).substring(7)}`);
      break;
    case 'ocr':
      onLog(`[VISION] Analyzing text in region...`);
      onLog(`[VISION] Detected: "Build failed: Error in main.tsx:42"`);
      break;
    case 'print':
      onLog(`[SHOP] Sending to printer queue...`);
      onLog(`[SHOP] Document: ${action.payload || 'Unknown'}`);
      onLog(`[SHOP] Status: Document spooled.`);
      break;
    case 'tile':
      onLog(`[SHOP] Initializing Passport Tiling engine...`);
      onLog(`[SHOP] Processing image: ${action.payload}`);
      onLog(`[SHOP] Layout: 4x6 sheet, 8 copies`);
      onLog(`[SHOP] Tiling complete. Ready for print.`);
      break;
    case 'watch':
      onLog(`[SHOP] File Watcher active on: C:\\Users\\User\\Downloads`);
      onLog(`[SHOP] Monitoring for new PDF/JPG files...`);
      break;
    case 'auto-print':
      onLog(`[SHOP] New file detected: ${action.payload}`);
      onLog(`[SHOP] Auto-printing triggered via policy...`);
      break;
    case 'aadhaar-format':
      onLog(`[SHOP] Opening Aadhaar/PAN PDF...`);
      onLog(`[VISION] Initializing UI recognition engine...`);
      onLog(`[VISION] Scanning document for ID card boundaries...`);
      onLog(`[VISION] ID card detected at region: {x: 45, y: 120, w: 320, h: 200}`);
      onLog(`[SHOP] Zooming into ID card area (150% scale)...`);
      onLog(`[SHOP] Applying auto-crop and contrast enhancement...`);
      onLog(`[SHOP] Formatting for perfect single-page A4 layout...`);
      onLog(`[SHOP] Ready for print. Garda macha diye boss!`);
      break;
    case 'focus':
      onLog(`[SYSTEM] Aggressive Focus: Targeting ${action.payload}...`);
      onLog(`[POWERSHELL] Set-ForegroundWindow -Name "${action.payload}"`);
      break;
    case 'ask-input':
      onLog(`[PAUSE] Waiting for user input: ${action.payload}`);
      // In a real app, this would pop up a dialog or wait for voice
      break;
    default:
      onLog(`[SYSTEM] Action ${action.type} completed.`);
  }

  return true;
};

export const getMockSystemStats = () => ({
  cpu: Math.floor(Math.random() * 30) + 5,
  ram: Math.floor(Math.random() * 40) + 20,
  network: Math.floor(Math.random() * 100),
  activeWindows: ['VS Code', 'Chrome', 'File Explorer', 'Terminal']
});
