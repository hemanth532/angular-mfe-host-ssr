# angular-mfe-host-ssr

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 22.0.8.

## Development server

To start a local development server, run:

```bash
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

# Angular MFE Host SSR

`angular-mfe-host-ssr` is an Angular 22 server-side rendered host for an Airlines-inspired operations workspace. It provides the shell, navigation, SEO metadata, and runtime Module Federation boundary for independently deployed microfrontends.

## Features

- Angular SSR and route prerendering for the overview and catalog routes
- SEO title, description, robots, Open Graph, and theme-color metadata
- Runtime Module Federation loading through `src/app/remote-loader.ts`
- Responsive AeroDesk operations dashboard UI
- Graceful catalog fallback when the remote is unavailable

## Run locally

Install dependencies:

```bash
npm install
```

Start the host in development mode:

```bash
npm run serve:host
```

Open `http://localhost:4201/` and visit `/catalog` for the federated catalog route.

Start the separate remote in another terminal:

```bash
cd ../angular-fleet-catalog-mfe
npm run serve
```

## Connect the remote catalog

The catalog route expects a Module Federation remote at:

```text
http://localhost:4200/remoteEntry.js
```

The expected remote contract is:

```ts
{
	mount: (rootElementId: string) => Promise<void>;
}
```

To run the complete setup without a port conflict, serve the remote on port `4200` and configure this host on another port, for example:

```bash
npx ng serve --port 4201
```

Update the URL in `src/app/catalog.component.ts` if the remote is deployed elsewhere.

## SSR production build

Build browser and server bundles:

```bash
npm run build
```

Serve the generated SSR bundle:

```bash
npm run serve:ssr:angular-mfe-host-ssr
```

The output is written to `dist/angular-mfe-host-ssr`.

## Project structure

| Path | Purpose |
| --- | --- |
| `src/app/app.ts` | Host shell and global SEO metadata |
| `src/app/overview.component.*` | Server-renderable operations overview |
| `src/app/catalog.component.*` | Remote catalog route and loading state |
| `src/app/remote-loader.ts` | Runtime Module Federation loader |
| `src/server.ts` | Angular SSR server entry point |

## Validation

```bash
npm run build
```

The production build should complete with both routes prerendered.
