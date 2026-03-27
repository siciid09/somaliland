'use client';

import { useEffect } from 'react';

export default function SecurityWrapper({ 
  children 
}: { 
  children: React.ReactNode 
}) {
  useEffect(() => {
    // 1. Prevent Right-Click (Context Menu)
    const handleContextMenu = (e: MouseEvent) => {
      e.preventDefault();
    };

    // 2. Prevent Common Developer Keyboard Shortcuts
    const handleKeyDown = (e: KeyboardEvent) => {
      // Block F12 (Standard DevTools)
      if (e.key === 'F12') {
        e.preventDefault();
      }

      // Block Ctrl+Shift+I / Cmd+Option+I (Open DevTools)
      // Block Ctrl+Shift+J / Cmd+Option+J (Open DevTools Console)
      // Block Ctrl+Shift+C / Cmd+Option+C (Inspect Element)
      if (
        (e.ctrlKey || e.metaKey) && 
        e.shiftKey && 
        (e.key.toLowerCase() === 'i' || e.key.toLowerCase() === 'j' || e.key.toLowerCase() === 'c')
      ) {
        e.preventDefault();
      }

      // Block Ctrl+U / Cmd+U (View Page Source)
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'u') {
        e.preventDefault();
      }

      // Block Ctrl+S / Cmd+S (Save Page)
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 's') {
        e.preventDefault();
      }
    };

    // 3. Prevent Dragging (Stops users from dragging images/text to their desktop)
    const handleDragStart = (e: DragEvent) => {
      e.preventDefault();
    };

    // Attach event listeners to the document
    document.addEventListener('contextmenu', handleContextMenu);
    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('dragstart', handleDragStart);

    // Cleanup listeners when the component unmounts
    return () => {
      document.removeEventListener('contextmenu', handleContextMenu);
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('dragstart', handleDragStart);
    };
  }, []);

  return <>{children}</>;
}