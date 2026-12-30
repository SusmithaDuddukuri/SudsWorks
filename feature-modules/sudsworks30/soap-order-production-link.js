const FEATURE_KEY = "soap-order-production-link";
const FEATURE_TITLE = "Add order-to-production linking";
const FEATURE_DESCRIPTION = "Connect customer and wholesale orders with planned production batches and fulfilment requirements.";

/**
 * Add order-to-production linking
 *
 * Connect customer and wholesale orders with planned production batches and fulfilment requirements.
 *
 * Standalone in-memory service for the SudsWorks application.
 */
class SudsWorksSoapOrderProductionLink {
    constructor() {
        this.records = new Map();
        this.nextId = 1;
    }

    create(data) {
        if (!data || typeof data !== "object" || Array.isArray(data)) {
            throw new TypeError("A record object is required.");
        }

        const id = String(this.nextId++);

        const record = {
            id,
            ...data,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        };

        this.records.set(id, record);
        return { ...record };
    }

    getById(id) {
        const record = this.records.get(String(id));
        return record ? { ...record } : null;
    }

    list(filter = {}) {
        return Array.from(this.records.values())
            .filter((record) =>
                Object.entries(filter).every(([key, value]) =>
                    record[key] === value
                )
            )
            .map((record) => ({ ...record }));
    }

    update(id, changes) {
        const key = String(id);
        const existing = this.records.get(key);

        if (!existing) {
            return null;
        }

        if (!changes || typeof changes !== "object" || Array.isArray(changes)) {
            throw new TypeError("An update object is required.");
        }

        const updated = {
            ...existing,
            ...changes,
            id: existing.id,
            createdAt: existing.createdAt,
            updatedAt: new Date().toISOString()
        };

        this.records.set(key, updated);
        return { ...updated };
    }

    remove(id) {
        return this.records.delete(String(id));
    }

    count() {
        return this.records.size;
    }

    clear() {
        this.records.clear();
        this.nextId = 1;
    }
}

module.exports = {
    FEATURE_KEY,
    FEATURE_TITLE,
    FEATURE_DESCRIPTION,
    SudsWorksSoapOrderProductionLink
};
