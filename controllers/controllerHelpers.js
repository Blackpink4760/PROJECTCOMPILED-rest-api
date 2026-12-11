
const { getAuth } = require("firebase-admin/auth");
const db = require("../configuration/firebaseConfig");

const reservedQueryParams = new Set([
    "limit",
    "offset",
    "page",
    "sortBy",
    "sortOrder"
]);

const parseQueryValue = (value) => {
    if (typeof value !== "string") {
        return value;
    }

    if (value === "true") return true;
    if (value === "false") return false;
    if (value === "null") return null;

    if (value.trim() !== "" && /^-?\d+(?:\.\d+)?$/.test(value)) {
        return Number(value);
    }

    return value;
};

const parsePositiveInteger = (value, fallback, maximum) => {
    if (value === undefined) return fallback;

    const parsed = Number(value);

    if (!Number.isSafeInteger(parsed) || parsed < 1) {
        return fallback;
    }

    return Math.min(parsed, maximum);
};

const isIdField = (key) =>
    key === "id" ||
    key.toLowerCase().endsWith("id");

const valuesMatch = (key, actual, expected) => {
    if (isIdField(key)) {
        if (Array.isArray(actual)) {
            return actual.some((value) =>
                String(value) === String(expected)
            );
        }

        return actual != null &&
            String(actual) === String(expected);
    }

    return actual === expected;
};

// Apply filtering, sorting, and pagination to collection responses.
const applyQueryParams = (items, query, res) => {
    const filters = Object.entries(query).filter(
        ([key]) => !reservedQueryParams.has(key)
    );

    let result = items.filter((item) => {
        return filters.every(([key, rawValue]) => {
            const expected = parseQueryValue(rawValue);
            const actual = item[key];

            if (Array.isArray(actual)) {
                if (Array.isArray(expected)) {
                    return expected.every((value) =>
                        actual.some((item) => valuesMatch(key, item, value))
                    );
                }
                return actual.some((value) =>
                    valuesMatch(key, value, expected)
                );
            }

            return valuesMatch(key, actual, expected);
        });
    });

    const sortBy = query.sortBy;

    if (sortBy && typeof sortBy === "string") {
        const sortOrder = String(query.sortOrder || "asc").toLowerCase();
        const direction = sortOrder === "desc" ? -1 : 1;

        result = [...result].sort((left, right) => {
            const leftValue = left[sortBy];
            const rightValue = right[sortBy];

            if (leftValue === rightValue) return 0;
            if (leftValue == null) return 1 * direction;
            if (rightValue == null) return -1 * direction;

            if (typeof leftValue === "number" && typeof rightValue === "number") {
                return (leftValue - rightValue) * direction;
            }

            return String(leftValue).localeCompare(String(rightValue)) * direction;
        });
    }

    if (res) {
        res.set("X-Total-Count", String(result.length));
    }

    if (query.limit !== undefined || query.offset !== undefined || query.page !== undefined) {
        const limit = parsePositiveInteger(query.limit, 20, 100);
        const offset = query.offset !== undefined
            ? Math.max(Number.parseInt(query.offset, 10) || 0, 0)
            : (parsePositiveInteger(query.page, 1, Number.MAX_SAFE_INTEGER) - 1) * limit;

        result = result.slice(offset, offset + limit);
    }

    return result;
};

// GENERATE NUMERIC ID
const generateNumericId = async (collectionName) => {
    const counterRef = db.collection("idCounters").doc(collectionName);

    return await db.runTransaction(async (transaction) => {
        const counterDoc = await transaction.get(counterRef);

        let lastId = 0;

        if (counterDoc.exists) {
            lastId = Number(counterDoc.data().lastId);

            if (!Number.isSafeInteger(lastId) || lastId < 0) {
                throw new Error(
                    `Invalid lastId in idCounters/${collectionName}.`
                );
            }
        }

        const newId = lastId + 1;

        transaction.set(counterRef, {
            lastId: newId
        });

        return newId;
    });
};

// VERIFY USER MIDDLEWARE
const verifyUser = async (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return res.status(401).json({
                message: "Unauthorized: No token provided."
            });
        }

        const token = authHeader.split(" ")[1];

        const decodedToken = await getAuth().verifyIdToken(token, true);

        req.user = decodedToken;

        return next();

    } catch (error) {
        console.error("TOKEN ERROR:", error);

        return res.status(401).json({
            message: "Invalid or expired token."
        });
    }
};

// EXPORT
module.exports = {
    db,
    generateNumericId,
    verifyUser,
    applyQueryParams
};
