export type ClassDictionary = Record<string, any>;
export type ClassArray = ClassValue[];
export type ClassValue =
	| ClassArray
	| ClassDictionary
	| string
	| number
	| bigint
	| null
	| boolean
	| undefined;

function toClassName(value: ClassValue): string {
	let result = "";
	if (
		typeof value === "string" ||
		typeof value === "number" ||
		typeof value === "bigint"
	) {
		result += value;
	} else if (typeof value === "object" && value !== null) {
		if (Array.isArray(value)) {
			for (let i = 0; i < value.length; i++) {
				const item = value[i];
				if (item) {
					const nestedResult = toClassName(item);
					if (nestedResult) {
						if (result) {
							result += " ";
						}
						result += nestedResult;
					}
				}
			}
		} else {
			const keys = Object.keys(value);
			for (let i = 0; i < keys.length; i++) {
				const key = keys[i];
				if (value[key]) {
					if (result) {
						result += " ";
					}
					result += key;
				}
			}
		}
	}
	return result;
}

/**
 * Combines multiple class values into a single space-separated class string.
 *
 * Accepts any combination of strings, numbers, bigints, arrays, objects,
 * booleans, null, or undefined. Falsy values are ignored. Objects are treated
 * as class dictionaries where keys with truthy values become class names.
 *
 * @example
 * cm("btn", "btn-primary") // "btn btn-primary"
 *
 * @example
 * cm("btn", { active: true, disabled: false }) // "btn active"
 *
 * @example
 * cm("btn", ["text-sm", { bold: true }], null) // "btn text-sm bold"
 */
export function cm(...values: ClassValue[]): string {
	return toClassName(values);
}

export default cm;
