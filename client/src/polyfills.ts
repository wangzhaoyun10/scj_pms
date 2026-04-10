// Polyfill for process.env in browser environment
if (typeof process === 'undefined') {
  ;(global as any).process = {
    env: {},
    version: '',
    platform: 'browser',
    browser: true,
    nextTick: (fn: Function) => setTimeout(fn, 0),
  }
}

// Polyfill for global
if (typeof global === 'undefined') {
  ;(window as any).global = window
}
