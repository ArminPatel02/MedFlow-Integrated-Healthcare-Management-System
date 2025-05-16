
import { createRoot } from 'react-dom/client'
import App from './App.tsx'
import './index.css'

// Define a function to handle viewport issues on mobile
function setViewportMetaTag() {
  // Create a meta viewport tag or update existing one
  let viewport = document.querySelector('meta[name="viewport"]') as HTMLMetaElement | null;
  if (!viewport) {
    viewport = document.createElement('meta');
    viewport.setAttribute('name', 'viewport');
    document.head.appendChild(viewport);
  }
  // Set content with proper mobile viewport settings
  viewport.setAttribute('content', 'width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no, viewport-fit=cover');
  
  // Add status bar color for iOS
  const statusBarMeta = document.createElement('meta');
  statusBarMeta.setAttribute('name', 'apple-mobile-web-app-status-bar-style');
  statusBarMeta.setAttribute('content', 'black-translucent');
  document.head.appendChild(statusBarMeta);
}

// Set viewport meta tag
setViewportMetaTag();

createRoot(document.getElementById("root")!).render(<App />);
