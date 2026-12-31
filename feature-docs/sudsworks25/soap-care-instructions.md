# Soap Care Instructions

## Purpose

Maintain product-specific soap care instructions covering storage, drying, handling and usage recommendations.

## Required fields

- `instructionCode`
- `productCode`
- `storageGuidance`
- `dryingGuidance`
- `handlingGuidance`
- `reviewDate`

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
} from "./soap-care-instructions.mjs";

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
