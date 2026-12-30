# Add soap stamping quality checks

## Purpose

Track stamp alignment, imprint quality, inspection remarks, and approval status.

## Module location

$ModuleRelativePath

## Included capabilities

- Create new records with generated identifiers.
- Retrieve an individual record by identifier.
- List records with exact-field filtering.
- Update existing records.
- Remove records.
- Count stored records and clear the in-memory collection.

## Integration considerations

This module currently uses in-memory storage. Connect it to the
SudsWorks persistence layer and application workflows when integrating
it into the main application.

## Exported members

- Feature key
- Feature title
- Feature description
- SudsWorksSoapStampingQuality service class
