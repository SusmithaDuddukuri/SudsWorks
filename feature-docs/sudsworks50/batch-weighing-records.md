# Batch Weighing Records

**Feature number:** 24  
**Module:** `batch-weighing-records.js`

## Purpose

Record planned and actual ingredient weights against production batches.

## Capabilities

- Create new records.
- Retrieve records by identifier.
- List all stored records.
- Update existing records.
- Remove records.
- Search records using a predicate.
- Count stored records.

## Implementation

The module exports the `BatchWeighingRecords` JavaScript class.

Records are stored in an in-memory `Map` and include an identifier, creation timestamp, and update timestamp.

## Example

``javascript
const BatchWeighingRecords = require("./batch-weighing-records");

const manager = new BatchWeighingRecords();

const record = manager.create({
    name: "Example record",
    status: "pending"
});

console.log(manager.getById(record.id));
``

## Integration considerations

This module is standalone. Integration with existing SudsWorks screens, APIs, database persistence, authentication, and authorization requires separate implementation.

## Production safeguards

Manufacturing formulas, chemical calculations, safety limits, product claims, and quality-release decisions must be independently validated by qualified personnel. This module does not certify product safety or regulatory compliance.
