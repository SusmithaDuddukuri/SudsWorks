# Add soap shipment tracking register

## Purpose

Record shipment references, packed quantities, dispatch dates, and delivery status.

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
- SudsWorksSoapShippingRegister service class
