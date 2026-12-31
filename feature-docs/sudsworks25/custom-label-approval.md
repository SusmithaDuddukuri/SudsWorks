# Custom Label Approval

## Purpose

Manage custom product label submissions, review decisions, revision requests and approval history.

## Required fields

- `labelCode`
- `productCode`
- `submittedBy`
- `artworkReference`
- `reviewer`
- `decision`

## Lifecycle

- **Draft:** The record is being prepared.
- **Active:** The record is available for operational use.
- **On hold:** Work is temporarily paused.
- **Completed:** The workflow has been completed.
- **Archived:** The record is retained for reference.

## Module capabilities

- Exports a structured feature definition.
- Lists the required fields for a record.
- Validates that required values are supplied.
- Checks whether a lifecycle transition is permitted.
- Exposes the definition through `getDefinition()`.

## Example

``javascript
import definition, {
    validateRecord,
    canTransition
} from "./custom-label-approval.mjs";

console.log(definition.name);

const result = validateRecord({
    // Supply the required fields listed above.
});

console.log(result.valid);
console.log(result.errors);

console.log(canTransition("draft", "active"));
``

## Integration note

This is a standalone feature module. Connect it to the application's existing services, persistence layer and user interface before using it in production.
