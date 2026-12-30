# Add production equipment cleaning records

## Purpose

Schedule and record equipment cleaning activities, responsible staff, and verification.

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
- SudsWorksProductionEquipmentCleaning service class
