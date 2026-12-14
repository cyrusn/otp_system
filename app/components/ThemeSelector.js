'use client';

import { useSyncExternalStore } from 'react';
import { THEME_STORAGE_KEY } from './theme';

const THEME_CHANGE_EVENT = 'otp-theme-change';

function applyTheme(theme) {
  if (theme === 'light' || theme === 'dark') {
    document.documentElement.dataset.theme = theme;
  } else {
    delete document.documentElement.dataset.theme;
  }
}

function getSnapshot() {
  const { theme, themeStorageError } = document.documentElement.dataset;
  return `${theme || 'system'}:${themeStorageError || 'false'}`;
}

function subscribe(callback) {
  const onStorage = (event) => {
    if (event.key !== THEME_STORAGE_KEY && event.key !== null) return;
    applyTheme(event.newValue);
    callback();
  };
  window.addEventListener('storage', onStorage);
  window.addEventListener(THEME_CHANGE_EVENT, callback);
  return () => {
    window.removeEventListener('storage', onStorage);
    window.removeEventListener(THEME_CHANGE_EVENT, callback);
  };
}

function getServerSnapshot() {
  return 'system:false';
}

export default function ThemeSelector() {
  const snapshot = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const [theme, storageError] = snapshot.split(':');

  const changeTheme = (event) => {
    const nextTheme = event.target.value;
    applyTheme(nextTheme);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
      delete document.documentElement.dataset.themeStorageError;
    } catch (error) {
      console.error('Could not save the theme preference:', error);
      document.documentElement.dataset.themeStorageError = 'true';
    }
    window.dispatchEvent(new Event(THEME_CHANGE_EVENT));
  };

  return (
    <div className="theme-selector no-print">
      <label htmlFor="theme-selector">Theme</label>
      <div className="select is-small">
        <select id="theme-selector" value={theme} onChange={changeTheme}>
          <option value="system">System</option>
          <option value="light">Light</option>
          <option value="dark">Dark</option>
        </select>
      </div>
      {storageError === 'true' && (
        <p className="help is-danger" role="status">
          Theme preference could not be saved in this browser.
        </p>
      )}
    </div>
  );
}
