# Angular Sample Browser Shell

## Overview

The Angular application provides a shared browser shell for interactive UI samples.
The shell hosts navigation, sample content, descriptions, source presentation, and browser-level settings.
It is bootstrapped from `src/main.ts` and rendered through the shared page template.

## Goals

- Start the sample browser as a single Angular application.
- Present each selected sample in a consistent page layout.
- Keep shared navigation and settings independent of sample-specific views.
- Support desktop, tablet, and mobile layouts.
- Provide clear navigation and status behavior as users move between samples.

## Input Sources

- `src/main.ts` bootstraps the standalone `SBController`.
- `src/app/common/sb.component.ts` implements the shared browser controller.
- `src/app/common/page.html` defines the common browser page structure.
- `src/app/common/lp.component.ts` implements the left navigation pane.
- `src/index.html` supplies the application host, styles, and browser metadata.
- Router state and the sample catalog provide the selected sample context.

## Exclusions

- The shell does not implement the domain behavior of individual samples.
- Component-specific data and styling remain owned by each sample area.
- The shell does not replace Angular Router or sample-specific route definitions.
- External documentation, download, analytics, and service endpoints are outside this contract.

## Components

- `SBController` coordinates the page shell, navigation state, settings, and route changes.
- `LPController` renders categorized navigation and the sample list.
- The shared page template provides the content outlet and common presentation regions.
- The content region supports demo, source, and API or description presentation.
- Responsive state distinguishes desktop, tablet, and mobile presentation.
- Shared settings include theme, culture, currency, direction, and SDK selection.
- Shared helpers provide localization, accessibility reporting, and notification presentation.

## Workflow

```text
Browser loads the application host
  -> Angular bootstraps SBController
  -> Shell renders navigation and the content layout
  -> Router resolves the current sample URL
  -> The sample view appears in the shared content outlet
  -> Shell updates headings, navigation state, and available source
  -> User changes settings or selects another sample
  -> Router and shell state refresh for the new selection
```

## Processing Logic

- The application uses hash-based routing, configured during bootstrap.
- The shell observes router navigation and synchronizes browser presentation with the active route.
- The left pane derives category and sample entries from the shared catalog.
- Device checks affect navigation visibility and responsive layout behavior.
- Theme and SDK settings are reflected in route or selection state.
- Sample descriptions are inserted into the shared description regions.
- Source tabs use files supplied through the shared `sourceFiles` provider.
- Application-level styles and browser metadata are loaded from the root page.
- Navigation and settings do not own a sample's internal component state.

## Validation Rules

- The application entry point must bootstrap the shared shell successfully.
- A selected sample must resolve through the configured Angular router.
- The current URL must provide enough segments to identify a valid sample route.
- Browser state must be synchronized after successful route navigation.
- Source presentation requires the sample to supply source-file metadata.
- Responsive behavior must preserve access to the selected sample and navigation.
- Optional metadata must not be required for the shell to render a sample view.

## Output Structure

- A browser page containing shared navigation and a sample content region.
- A rendered sample view associated with the active route.
- Shared descriptions and source tabs when sample metadata is available.
- Theme, localization, and responsive presentation reflecting current settings.
- Navigation state corresponding to the selected sample.

## Error Handling and Edge Cases

- Invalid or unknown route paths follow redirects configured in the router.
- Samples excluded for a device may show a notification and redirect when directly opened.
- Missing source metadata leaves the sample view usable without populated source tabs.
- A blocked accessibility-report popup is surfaced to the user.
- Route or external-resource failures are not converted into successful sample output.
- Responsive navigation must handle narrow viewports without losing the active route.

## Dependencies

- Angular core, browser, forms, router, and Zone.js provide the application runtime.
- Syncfusion EJ2 Angular packages provide shared shell widgets and sample integrations.
- RxJS supports router event processing and observable-based application behavior.
- Browser DOM APIs support responsive checks, page updates, and popup presentation.
- Root styles, theme styles, and localization assets are loaded by the application host.
- `src/main.ts`, `src/index.html`, and the Angular workspace configuration must remain aligned.

## Success Criteria

- The application bootstraps and displays the shared browser shell.
- Valid sample routes render content in the shared outlet.
- The active sample is reflected in shell navigation and headings.
- Users can reach samples through the catalog on supported device layouts.
- Theme and localization settings update the browser presentation.
- Samples remain independently responsible for their domain-specific behavior.
