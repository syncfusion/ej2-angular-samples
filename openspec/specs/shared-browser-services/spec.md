# Shared Browser Services

## Overview

Shared browser services support cross-sample features that should not be reimplemented by each sample.
The common area contains AI request helpers, localization data, accessibility integration, and templates.
Services expose browser-side behavior while relying on external services or assets where configured.

## Goals

- Reuse shared request and browser utility behavior across applicable samples.
- Provide consistent localization resources for supported UI content.
- Allow sample accessibility checks to produce a report from the rendered view.
- Handle remote request failures with explicit, caller-appropriate outcomes.
- Keep service-specific implementation separate from sample presentation.

## Input Sources

- `src/app/common/ai-service.ts` contains AI request and attached-file helpers.
- `src/app/common/locale-string.ts` provides localized UI strings.
- `src/app/common/cldr-data/` provides locale and supplemental number data.
- `src/app/common/accessibility/axe-integration.ts` integrates axe-based reporting.
- `src/app/common/ai-toast.component.ts` provides an AI-related notification.
- `src/embedding-model/` contains model assets included by Angular configuration.

## Exclusions

- The remote AI service implementation is not part of this repository.
- This specification does not define model training or remote provider policy.
- Shared services do not define every sample's interaction design or domain data.
- Service callers remain responsible for handling results appropriate to their use case.

## Components

- AI request helpers send browser requests to configured remote endpoints.
- Visitor identifiers are generated from a canvas rendering and Web Crypto digest.
- File helpers classify attached files and collect text, image, or binary context.
- Localization strings and CLDR data support supported cultures and formatting.
- Accessibility integration runs axe against the rendered demo region and formats results.
- Shared templates provide example structures for hosted or online sample environments.
- The notification component exposes an informational AI sample message.

## Workflow

```text
Sample requests a shared capability
  -> Shared helper prepares request or browser context
  -> Remote service or local browser resource performs the work
  -> Helper interprets response, failure, or cancellation
  -> Sample receives a value, status, or defined fallback
  -> Shared shell displays any applicable notice or report
```

## Processing Logic

- AI request helpers send JSON requests containing messages or feature-specific fields.
- A canvas image is hashed with SHA-256 to derive the visitor identifier.
- Some AI flows include attached-file context read through the browser FileReader API.
- Successful AI responses remove the `END_INSERTION` marker where that helper defines it.
- Token-limit failures may be shown in the shared page banner.
- Fetch failures may log a local-configuration warning or return a helper-defined fallback.
- Abortable request flows may return `null` when the request is cancelled.
- Accessibility reporting loads axe when needed and scans the rendered demo section.
- Culture data is loaded into shared Syncfusion localization utilities by the shell.

## Validation Rules

- Remote requests require browser network access and a successful service response.
- File context requires readable file content and browser FileReader support.
- AI response shape is validated only to the extent implemented by each helper.
- Accessibility reporting requires the axe library and a rendered target region.
- Culture and CLDR resources must match the locale identifiers used by the application.
- Local model use depends on the model files and consuming sample configuration being present.
- No shared contract guarantees a uniform fallback for all service helpers.

## Output Structure

- AI helpers return response text or structured data as defined by the particular function.
- Attached-file helpers return records containing name, type, content, and file classification.
- Accessibility reporting opens a formatted report when a browser popup is available.
- Localization data is registered with the shared UI locale utilities.
- Cancellation and request failures may return `null`, an explanatory string, or another defined value.

## Error Handling and Edge Cases

- Canvas, Web Crypto, or network failures can prevent visitor identifier generation or a request.
- Token-limit failures may display a banner rather than a normal response.
- Failed remote requests may return a fallback; callers must not treat it as valid generated content.
- Unsupported or unreadable files may fail context collection.
- A blocked popup prevents the accessibility report window from opening.
- Missing local model assets prevent consumers from using model-backed sample behavior.

## Dependencies

- Browser Fetch, Canvas, Web Crypto, FileReader, DOM, and popup APIs support shared helpers.
- Remote AI endpoints must be reachable for request-backed examples.
- Syncfusion localization utilities consume locale strings and CLDR data.
- The axe library must load for accessibility reporting.
- Model-backed examples depend on local assets and their own model runtime integration.
- Root Angular asset configuration determines which shared assets are available at runtime.

## Success Criteria

- Applicable samples can use shared helpers after the common application loads.
- Successful AI flows return the response format declared by their helper.
- Request failures are surfaced through the defined fallback, banner, or logging behavior.
- Localization resources are available to shared UI controls.
- Accessibility checks target the rendered sample region and report available results.
- Shared services remain optional for samples that do not use them.
