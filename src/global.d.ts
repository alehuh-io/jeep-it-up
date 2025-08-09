// electron.d.ts
export {};

declare global {
  interface Window {
    electronAPI: {
      minimize: () => void;
      close: () => void;
      // Add other exposed methods here if needed
    };
  }
}
