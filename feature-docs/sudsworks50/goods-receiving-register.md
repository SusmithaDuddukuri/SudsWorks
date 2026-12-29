# Goods Receiving Register

**Feature number:** 15  
**Module:** `goods-receiving-register.js`

## Purpose

Record incoming deliveries, received quantities, supplier references, and inspection status.

## Capabilities

- Create new records.
- Retrieve records by identifier.
- List all stored records.
- Update existing records.
- Remove records.
- Search records using a predicate.
- Count stored records.

## Implementation

The module exports the `GoodsReceivingRegister` JavaScript class.

Records are stored in an in-memory `Map` and include an identifier, creation timestamp, and update timestamp.

## Example

``javascript
const GoodsReceivingRegister = require("./goods-receiving-register");

const manager = new GoodsReceivingRegister();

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
