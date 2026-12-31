const definition = {"id":"customer-product-reviews","name":"Customer Product Reviews","description":"Record customer product reviews, ratings, moderation decisions and product feedback summaries.","requiredFields":["reviewCode","customerId","productCode","rating","reviewText","submittedAt"],"lifecycle":["draft","active","on_hold","completed","archived"],"transitions":{"draft":["active","archived"],"active":["on_hold","completed","archived"],"on_hold":["active","archived"],"completed":["archived"],"archived":[]}};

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
