# Fleet Catalog Micro Front End Setup Guide

## Overview

The `fleet_catalog` is a micro front end module that displays a catalog of aircraft fleets. It is designed to be loaded dynamically by the host application using Module Federation.

## Project Structure

```
projects/fleet-catalog/
├── src/
│   ├── lib/
│   │   ├── fleet-catalog.component.ts
│   │   ├── fleet-catalog.component.html
│   │   ├── fleet-catalog.component.scss
│   │   └── fleet-catalog.service.ts
│   ├── entry-point.ts          # Entry point for Module Federation
│   ├── index.ts                # Public API
│   └── public-api.ts           # Library exports
├── webpack.config.js           # Webpack configuration with Module Federation
├── ng-package.json             # ng-packagr configuration
├── tsconfig.lib.json           # TypeScript config for development
└── tsconfig.lib.prod.json      # TypeScript config for production
```

## Installation

1. Install dependencies (if not already done):
   ```bash
   npm install
   ```

2. Install additional dependencies for webpack support (if needed):
   ```bash
   npm install --save-dev webpack webpack-cli webpack-dev-server ts-loader style-loader css-loader sass-loader raw-loader
   ```

## Development

### Option 1: Using webpack (for Module Federation)

1. Start the fleet-catalog development server on port 4200:
   ```bash
   npm run start:fleet-catalog
   ```
   Or manually:
   ```bash
   npx webpack serve --config projects/fleet-catalog/webpack.config.js
   ```

2. The remote entry will be available at: `http://localhost:4200/remoteEntry.js`

### Option 2: Using Angular CLI

Build the library:
```bash
npm run build:fleet-catalog
```

## How It Works

### Remote Module Loading

The host application (`src/app/catalog.component.ts`) loads the fleet-catalog module at runtime:

```typescript
const remote = await loadRemoteModule<{ mount: (rootElementId: string) => Promise<void> }>(
  'fleet_catalog',
  'http://localhost:4200/remoteEntry.js',
  './RemoteEntry'
);
await remote.mount('remote-catalog-host');
```

### Module Federation

The fleet-catalog exposes its functionality through Module Federation:

- **Name**: `fleet_catalog`
- **Entry Point**: `remoteEntry.js`
- **Exposed Module**: `./RemoteEntry` - Contains the `mount()` function
- **Alternative Expose**: `./FleetCatalog` - Direct component access

### Shared Dependencies

The following dependencies are shared between host and remote:
- `@angular/core`
- `@angular/common`
- `@angular/platform-browser`
- `rxjs`

## API Reference

### mount(rootElementId: string): Promise<void>

Mounts the Fleet Catalog component to a DOM element.

**Parameters:**
- `rootElementId` (string): The ID of the DOM element where the component should be mounted

**Example:**
```typescript
const remote = await loadRemoteModule('fleet_catalog', 'http://localhost:4200/remoteEntry.js', './RemoteEntry');
await remote.mount('my-container');
```

### FleetCatalogService

Service that provides fleet data.

**Methods:**
- `getFleets(): Observable<Fleet[]>` - Returns an observable of fleet data

**Fleet Interface:**
```typescript
interface Fleet {
  id: string;
  name: string;
  description: string;
  count: number;
}
```

## Building for Production

Build the library for production:
```bash
npm run build:fleet-catalog
```

The output will be in `dist/fleet-catalog/`.

## Troubleshooting

### Remote module not loading
- Ensure the webpack dev server is running on port 4200
- Check browser console for CORS errors
- Verify the `remoteEntry.js` file exists at `http://localhost:4200/remoteEntry.js`

### Module Federation errors
- Make sure shared dependencies are properly configured in webpack.config.js
- Check that the `mount()` function is properly exported from entry-point.ts
- Verify the container ID exists in the DOM before calling `mount()`

## Next Steps

1. Configure the webpack dev server port if needed (currently 4200)
2. Add more fleet data or integrate with a real API
3. Add styling and components as needed
4. Set up proper build pipeline for production deployment
