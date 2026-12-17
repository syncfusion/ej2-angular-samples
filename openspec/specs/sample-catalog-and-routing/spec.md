# Sample Catalog and Routing

## Overview

The repository organizes sample areas and individual samples through route definitions and catalog metadata.
Angular Router resolves browser URLs, while the catalog supplies names, categories, and navigation data.
The shared navigation uses this metadata to support browsing, search, and filtering.

## Goals

- Map sample URLs to the Angular views that implement them.
- Organize sample areas into browsable categories.
- Keep catalog information available to shared navigation and accessibility helpers.
- Support theme-aware URLs and sample selection.
- Allow device and SDK context to influence which entries are presented.

## Input Sources

- `src/app/common/sb.router.ts` registers application-level sample-area routes.
- `src/app/common/samplelist.ts` associates names and categories with sample routes.
- Each sample area's module or route file exports its route configuration.
- `src/app/common/lp.component.ts` builds the navigation tree from catalog entries.
- `src/app/common/sb.component.ts` observes route changes and updates shell state.
- Individual route entries may include names, descriptions, categories, and feature metadata.

## Exclusions

- Route registration does not define the sample's internal UI behavior.
- Catalog metadata is not a guarantee that a remote service or sample asset is available.
- Search ranking and navigation presentation do not replace Angular route matching.
- This contract does not prescribe a single migration strategy for legacy sample modules.

## Components

- The application route table maps sample-area paths to child route configurations.
- Child route configurations identify theme, sample area, sample name, and target view.
- The catalog groups sample areas and carries their associated sample route arrays.
- The navigation controller converts catalog groups into tree and list data.
- Device visibility metadata can omit catalog entries from device-specific navigation.
- SDK mappings can filter sample areas and direct users to a default path.
- Accessibility metadata may be associated with individual catalog sample entries.

## Workflow

```text
Application route table is loaded
  -> Catalog imports sample-area route data
  -> Navigation derives category and sample entries
  -> User selects a catalog item or opens a URL
  -> Angular Router matches the theme and sample route
  -> The target sample view is activated
  -> Shell and navigation synchronize with the resulting route
```

## Processing Logic

- Route paths use hash-based navigation and commonly include a theme segment.
- Sample-area routes are registered with the root routing configuration.
- Catalog entries link a display name and category to a path and route array.
- Navigation tree data is constructed from catalog entries and ordered categories.
- Search fields are built from the sample-area name and sample display name.
- Device filtering removes entries marked as unavailable on devices.
- SDK filtering narrows entries to configured sample areas and may redirect selection.
- A sample selected programmatically is synchronized with the visible navigation item.
- Sample-specific route metadata is retained for descriptions and related shell features.

## Validation Rules

- Each catalog path must correspond to a route registered with the application.
- A sample route must resolve to a valid Angular component or child route.
- Theme and sample path segments must be consistent between catalog and route definitions.
- Catalog entries must provide route data when they are expected to be navigable.
- Device-visibility metadata must be treated consistently by list and tree navigation.
- Optional fields such as feature labels must not be required for basic route resolution.
- The repository does not currently enforce catalog consistency with a shared schema.

## Output Structure

- Navigable hash URLs identifying the selected theme and sample.
- A categorized tree and sample list for the shared navigation pane.
- Searchable sample entries with path and display metadata.
- Filtered catalog views when device or SDK selection is active.
- Active route and selected navigation state synchronized after navigation.

## Error Handling and Edge Cases

- Unknown URLs follow configured fallback or redirect routes.
- Missing sample metadata can prevent an entry from appearing in navigation.
- A route can resolve even when optional display metadata is absent.
- Direct access to a device-hidden sample may trigger a notice and a safe redirect.
- SDK filters with no matching sample area must not fabricate a route.
- Programmatic selection must not be mistaken for a user-initiated navigation event.

## Dependencies

- Angular Router provides route matching, child routes, redirects, and navigation events.
- Catalog route arrays are imported from sample-area source files.
- The navigation view uses Syncfusion tree and list components.
- RxJS operators process navigation events and asynchronous route state.
- Browser location hash and device APIs inform selection and visibility behavior.
- The shared catalog and route table must be updated together when adding an area.

## Success Criteria

- Every intended catalog entry can be opened through a valid route.
- Route selection updates the active navigation item.
- Categories and samples are displayed from shared catalog metadata.
- Search and configured filters operate on the available catalog entries.
- Theme-aware routes select the corresponding sample view.
- Device-specific visibility rules are respected by navigation and direct access.
