# Sample Authoring Patterns

## Overview

Sample areas contain focused Angular demonstrations that are rendered by the shared browser shell.
An area typically contributes route definitions, Angular views, templates, styles, data, and assets.
Shared metadata connects the sample view to navigation, descriptions, and source presentation.

## Goals

- Keep each sample's UI and domain behavior within its owning sample area.
- Make samples routable and discoverable through shared application metadata.
- Reuse common shell presentation without duplicating page navigation.
- Keep sample descriptions and source information alongside the sample implementation.
- Follow established local patterns when adding to an existing sample area.

## Input Sources

- `src/app/<sample-area>/` contains sample views, route configuration, styles, and data.
- `src/app/common/sb.router.ts` connects sample-area routes to the root router.
- `src/app/common/samplelist.ts` connects route arrays to catalog entries.
- `src/app/common/dp.component.ts` and `adp.component.ts` provide shared description wrappers.
- Component constructors may receive the shared `sourceFiles` provider.
- `src/assets/` and area-specific asset folders supply sample images and other resources.

## Exclusions

- Shared shell code does not define individual sample interaction logic.
- A sample is not required to use every optional shell feature.
- This specification does not impose one implementation style across all legacy samples.
- The sample authoring contract does not add new component-package APIs.

## Components

- A sample view uses an Angular component and an associated HTML template.
- A sample area exports route data that identifies the sample path and target component.
- Route metadata may include display name, category, description, and feature identifiers.
- Template regions can expose action descriptions and detailed sample descriptions.
- Component styles and supporting data remain scoped to the owning sample area.
- The `sourceFiles` provider allows a sample to identify additional source files for display.
- Shared sample assets may be loaded from repository asset locations.

## Workflow

```text
Create or update a sample view
  -> Add its route entry and display metadata
  -> Connect the area routes to the root router
  -> Add the area and route data to the shared catalog
  -> Provide description and optional source-file metadata
  -> Start the browser and navigate to the new sample
  -> Build and verify the sample in the shared shell
```

## Processing Logic

- The shared router activates the sample view selected by its route path.
- A sample template renders within the shell's router outlet.
- The shell reads metadata and may display title, description, and source tabs.
- Component logic handles events and sample-specific state.
- Data and assets are loaded according to the sample's implementation.
- Sample CSS is associated through the component or the established area convention.
- Source-file metadata is consumed by the shell only when the sample provides it.
- The catalog entry provides the navigation label and category for the sample area.
- The build pipeline copies sample-area source files for configured output workflows.

## Validation Rules

- Sample paths must be unique within the routing context they serve.
- Route entries must reference components that are available to their route configuration.
- The area must be connected to both application routing and catalog navigation.
- Templates must include required Angular imports for the directives and widgets they use.
- Required package dependencies must be declared in the repository manifest.
- Assets referenced by a sample must be present in a configured or served location.
- Optional descriptions and source metadata may be omitted without blocking view rendering.

## Output Structure

- A routable Angular sample view rendered inside the shared browser shell.
- A catalog entry with display name and category metadata.
- Optional sample description and action description content.
- Optional source files surfaced through the shell's source presentation.
- Sample-specific data and assets available to the rendered view.

## Error Handling and Edge Cases

- A missing route connection prevents the sample from resolving through its expected URL.
- Missing catalog metadata may make a valid route undiscoverable from navigation.
- Missing optional source metadata affects source presentation, not sample behavior.
- Missing template imports or package dependencies can fail Angular compilation.
- Missing assets can leave visual content incomplete while the route still resolves.
- External service failures must be handled by the sample or its shared service caller.

## Dependencies

- Angular components, templates, and routing provide the sample implementation model.
- Syncfusion EJ2 Angular packages provide the widgets demonstrated by samples.
- Shared description wrappers and source metadata integrate samples with the shell.
- Styles, data, and assets must be included in the repository's build configuration.
- Root route and catalog files are required for sample discoverability.
- Local sample conventions should be checked before introducing a different structure.

## Success Criteria

- A newly authored sample renders through its intended URL.
- The sample appears in the shared navigation with the expected name and category.
- Sample-specific interactions execute within the view without changing shell behavior.
- Optional descriptions and source files appear when provided.
- Required assets and dependencies are included in development and production builds.
- Existing samples continue to follow their established local conventions.
