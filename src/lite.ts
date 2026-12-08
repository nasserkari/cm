export type LiteClassValue = string | false | null | undefined | 0;

/**
 * Combines multiple class strings into a single space-separated class string.
 *
 * Only strings are supported. Falsy values are ignored, which allows
 * conditional patterns such as `isActive && "active"`.
 *
 * @example
 * cm("btn", isActive && "btn-active", "p-2") // "btn btn-active p-2"
 */
export function cm(...values: LiteClassValue[]): string {
	let result = "";
	for (let i = 0; i < values.length; i++) {
		const input = values[i];
		if (input && typeof input === "string") {
			if (result) {
				result += " ";
			}
			result += input;
		}
	}
	return result;
}

export default cm;
