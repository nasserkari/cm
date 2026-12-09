import { describe, expect, it } from "vitest";
import * as mod from "../src/lite.js";

const fn = mod.default;

describe("exports", () => {
	it("exports default and named function", () => {
		expect(typeof mod.default).toBe("function");
		expect(typeof mod.cm).toBe("function");
		expect(mod.default).toBe(mod.cm);
	});

	it("returns string output", () => {
		expect(typeof mod.default()).toBe("string");
	});
});

describe("strings", () => {
	it("handles single strings", () => {
		expect(fn("")).toBe("");
		expect(fn("foo")).toBe("foo");
		expect(fn(true && "foo")).toBe("foo");
		expect(fn(false && "foo")).toBe("");
	});

	it("handles variadic strings", () => {
		expect(fn("foo", "boo")).toBe("foo boo");
		expect(fn(true && "foo", false && "boo", "xoo")).toBe("foo xoo");
		expect(fn(false && "foo", "boo", "xoo", "")).toBe("boo xoo");
	});
});

describe("non-string values", () => {
	it("ignores everything that is not a string", () => {
		const loose = fn as (...values: unknown[]) => string;

		expect(loose(1, 2)).toBe("");
		expect(loose({ foo: true })).toBe("");
		expect(loose(["foo"])).toBe("");
		expect(loose(() => {}, "hello")).toBe("hello");
		expect(loose("a", null, undefined, 0, false, "b")).toBe("a b");
	});
});
