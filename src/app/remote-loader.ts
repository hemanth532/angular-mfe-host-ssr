declare const __webpack_init_sharing__: (scope: string) => Promise<void>;
declare const __webpack_share_scopes__: { default?: unknown };

declare global {
  interface Window { [remoteName: string]: any; }
}

export async function loadRemoteModule<T = unknown>(remoteName: string, remoteEntryUrl: string, exposedModule: string): Promise<T> {
  const existing = (window as any)[remoteName];
  if (!existing) {
    await new Promise<void>((resolve, reject) => {
      const script = document.createElement('script');
      script.src = remoteEntryUrl;
      script.async = true;
      script.onload = () => resolve();
      script.onerror = () => reject(new Error(`Unable to load remote entry: ${remoteEntryUrl}`));
      document.head.appendChild(script);
    });
  }
  const container = (window as any)[remoteName];
  if (!container?.get) throw new Error(`Remote container "${remoteName}" is unavailable.`);
  if (typeof __webpack_init_sharing__ === 'function') await __webpack_init_sharing__('default');
  if (typeof container.init === 'function' && !container.__initialized) {
    await container.init((window as any).__webpack_share_scopes__?.default ?? {});
    container.__initialized = true;
  }
  const factory = await container.get(exposedModule);
  return factory();
}
