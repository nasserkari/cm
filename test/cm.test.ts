import { describe, expect, it } from "vitest";
import * as mod from "../src/cm.js";

const fn = mod.default;

describe("exports", () => {
	it("exports default and named function", () => {
		expect(typeof mod.default).toBe("function");
		expect(typeof mod.cm).toBe("function");
		expect(mod.default).toBe(mod.cm);
	});

	it("returns string output", () => {
		expect(typeof mod.default()).toBe("string");
		expect(typeof mod.cm()).toBe("string");
	});

	it("does not expose the internal helper", () => {
		expect(Object.keys(mod).sort()).toEqual(["cm", "default"]);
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

describe("numbers", () => {
	it("handles single numbers", () => {
		expect(fn(1)).toBe("1");
		expect(fn(12)).toBe("12");
		expect(fn(0.1)).toBe("0.1");
		expect(fn(0)).toBe("");
		expect(fn(Number.POSITIVE_INFINITY)).toBe("Infinity");
		expect(fn(Number.NaN)).toBe("");
	});

	it("handles variadic numbers", () => {
		expect(fn(0, 1)).toBe("1");
		expect(fn(1, 2)).toBe("1 2");
	});
});

describe("bigint", () => {
	it("handles bigint values", () => {
		expect(fn(10n)).toBe("10");
		expect(fn(0n)).toBe("");
		expect(fn(1n, 2n)).toBe("1 2");
	});
});

describe("objects", () => {
	it("handles single objects", () => {
		expect(fn({})).toBe("");
		expect(fn({ foo: true })).toBe("foo");
		expect(fn({ foo: true, boo: false })).toBe("foo");
		expect(fn({ foo: "hiya", boo: 1 })).toBe("foo boo");
		expect(fn({ foo: 1, boo: 0, xoo: 1 })).toBe("foo xoo");
		expect(fn({ "-foo": 1, "--boo": 1 })).toBe("-foo --boo");
	});

	it("handles variadic objects", () => {
		expect(fn({}, {})).toBe("");
		expect(fn({ foo: 1 }, { boo: 2 })).toBe("foo boo");
		expect(fn({ foo: 1 }, null, { xoo: 1, bat: 0 })).toBe("foo xoo");
		expect(
			fn(
				{ foo: 1 },
				{},
				{},
				{ boo: "a" },
				{ xoo: null, bat: Number.POSITIVE_INFINITY },
			),
		).toBe("foo boo bat");
	});
});

describe("arrays", () => {
	it("handles flat arrays", () => {
		expect(fn([])).toBe("");
		expect(fn(["foo"])).toBe("foo");
		expect(fn(["foo", "boo"])).toBe("foo boo");
		expect(fn(["foo", 0 && "boo", 1 && "xoo"])).toBe("foo xoo");
	});

	it("handles nested arrays", () => {
		expect(fn([[[]]])).toBe("");
		expect(fn([[["foo"]]])).toBe("foo");
		expect(fn([true, [["foo"]]])).toBe("foo");
		expect(fn(["foo", ["boo", ["", [["xoo"]]]]])).toBe("foo boo xoo");
	});

	it("handles variadic arrays", () => {
		expect(fn([], [])).toBe("");
		expect(fn(["foo"], ["boo"])).toBe("foo boo");
		expect(fn(["foo"], null, ["xoo", ""], true, "", [])).toBe("foo xoo");
	});

	it("does not treat objects with array method names as arrays", () => {
		expect(fn({ push: 1 })).toBe("push");
		expect(fn({ pop: true })).toBe("pop");
		expect(fn({ push: true })).toBe("push");
		expect(fn("hello", { world: 1, push: true })).toBe("hello world push");
	});
});

describe("functions", () => {
	it("ignores functions", () => {
		const foo = () => {};
		expect(fn(foo, "hello")).toBe("hello");
		expect(fn(foo, "hello", fn)).toBe("hello");
		expect(fn(foo, "hello", [[fn], "world"])).toBe("hello world");
	});
});
