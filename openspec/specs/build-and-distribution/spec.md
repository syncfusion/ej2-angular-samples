# Build and Distribution

## Overview

The repository combines an Angular application build with Gulp preparation and output-assembly tasks.
The development server supports local sample work, while production workflows create browser assets.
Additional tasks prepare generated source, styles, search data, and static sample content.

## Goals

- Provide repeatable development, test, lint, and production build commands.
- Prepare generated resources required by the sample browser before compilation.
- Produce a browser-ready output directory for distribution workflows.
- Keep sample source and static sample content available in the generated output.
- Reuse repository scripts for CI-oriented publishing tasks.

## Input Sources

- `package.json` defines scripts, Angular dependencies, and Gulp tooling.
- `angular.json` configures the Angular application, assets, build targets, and test target.
- `gulpfile.js` defines preparation, copying, build, and publishing tasks.
- `config.json` provides style, publication, and source selection metadata.
- `src/app/` contains the Angular sample application source.
- `OpenNewSamples/`, `src/assets/`, and `src/styles/` provide supporting output content.

## Exclusions

- This specification does not define cloud credentials or CI secret values.
- Production hosting and CDN configuration are outside the Angular compile contract.
- Individual sample behavior is not controlled by the build pipeline.
- Distribution output does not guarantee availability of remote services used by samples.

## Components

- `npm run start` launches the Angular development server.
- `npm run build:prod` runs the production Angular build.
- `npm run build` runs Gulp preparation and assembly around the production build.
- Gulp tasks update generated sample metadata, styles, SEO data, and search resources.
- `gulp copy-source` copies sample files into `src/source` and excludes the shared common folder.
- `gulp move` copies static sample content and selected files into the browser output.
- `npm test` and `npm run lint` expose configured test and lint targets.

## Workflow

```text
Install dependencies
  -> Run development server for local work
  -> Run targeted tests or lint when needed
  -> Start the production preparation tasks
  -> Generate or update repository resources
  -> Copy sample source and build the Angular application
  -> Assemble static content into the output directory
  -> Publish through the configured CI task when required
```

## Processing Logic

- The Angular CLI reads `angular.json` and uses `src/main.ts` as the browser entry point.
- Production configuration enables optimization, AOT compilation, license extraction, and hashed output.
- Development configuration enables source maps and disables production optimization.
- The production output base is configured as `output`.
- The full build script runs Gulp tasks before and after the Angular production build.
- Source mirroring copies files from `src/app/` while omitting `src/app/common`.
- Static content from `OpenNewSamples` is copied into the browser output during assembly.
- Style and SEO tasks read installed Syncfusion package assets and repository metadata.
- Publishing tasks depend on their configured environment and CI credentials.

## Validation Rules

- Required npm packages must be installed before invoking Angular or Gulp tasks.
- Angular assets referenced by the application must be declared in `angular.json`.
- Gulp tasks must execute in the sequence required by the selected npm script.
- Build output must be written under the configured output path.
- Generated source should exclude shared common implementation files.
- Publishing credentials must be provided through the expected environment configuration.
- Development and production targets must continue to use the declared Angular entry point.

## Output Structure

- Local development serves the application through the Angular development server.
- Production compilation emits browser bundles and configured assets beneath `output`.
- The full build assembles static examples and selected repository files into output.
- Source-copy tasks populate `src/source` for workflows that consume source files.
- CI publishing tasks upload or publish the configured sample output.

## Error Handling and Edge Cases

- Missing dependencies stop Angular or Gulp tasks before a valid build is produced.
- Missing package assets may cause style preparation tasks to fail or omit styles.
- A failed preparation stage prevents later build stages from producing a complete output.
- CI publishing may fail when credentials or remote services are unavailable.
- A successful Angular compile alone does not confirm that post-build static assembly completed.
- Generated source may be stale until the source-copy task runs.

## Dependencies

- Node.js and npm provide package installation and script execution.
- Angular CLI and Angular build tooling compile, serve, and test the application.
- Gulp, globbing, file-system, and shell helpers perform repository-specific preparation.
- Syncfusion EJ2 package assets supply theme styles and component dependencies.
- CI publishing tasks require their external storage or publishing configuration.
- Output assembly relies on the expected `OpenNewSamples`, `src`, and `output` paths.

## Success Criteria

- The development server starts and serves the sample browser.
- The production Angular build completes with the configured output path.
- The full build performs its preparation and assembly stages in the declared order.
- Generated source and static sample content are present in their expected locations.
- Tests and lint commands remain available through package scripts.
- CI publishing succeeds when its external configuration is present.
