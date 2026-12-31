const definition = {"id":"customer-segment-manager","name":"Customer Segment Manager","description":"Organize customers into configurable segments using purchase patterns, preferences and account attributes.","requiredFields":["segmentCode","segmentName","criteria","customerIds","createdBy","segmentStatus"],"lifecycle":["draft","active","on_hold","completed","archived"],"transitions":{"draft":["active","archived"],"active":["on_hold","completed","archived"],"on_hold":["active","archived"],"completed":["archived"],"archived":[]}};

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
