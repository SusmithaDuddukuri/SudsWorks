const definition = {"id":"finished-goods-location-map","name":"Finished Goods Location Map","description":"Track finished soap inventory across warehouse zones, storage locations and available quantities.","requiredFields":["locationCode","warehouseCode","zone","binCode","productCode","availableQuantity"],"lifecycle":["draft","active","on_hold","completed","archived"],"transitions":{"draft":["active","archived"],"active":["on_hold","completed","archived"],"on_hold":["active","archived"],"completed":["archived"],"archived":[]}};

export function validateRecord(record = {}) {
    const errors = [];

    for (const field of definition.requiredFields) {
        const value = record[field];

        if (
            value === undefined ||
            value === null ||
            String(value).trim() === ""
        ) {
            errors.push({
                field,
                message: ${field} is required
            });
        }
    }

    return {
        valid: errors.length === 0,
        errors
    };
}

export function canTransition(from, to) {
    const allowed = definition.transitions[from] ?? [];
    return allowed.includes(to);
}

export function getDefinition() {
    return definition;
}

export default definition;
