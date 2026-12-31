const definition = {"id":"order-fulfillment-priorities","name":"Order Fulfillment Priorities","description":"Assign fulfilment priorities using promised dates, customer requirements and order readiness.","requiredFields":["orderId","priorityLevel","promisedDate","readinessStatus","priorityReason","assignedBy"],"lifecycle":["draft","active","on_hold","completed","archived"],"transitions":{"draft":["active","archived"],"active":["on_hold","completed","archived"],"on_hold":["active","archived"],"completed":["archived"],"archived":[]}};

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
