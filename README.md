```text
        ▓▓▓▓▓▓    ▓▓      ▓▓
      ▓▓          ▓▓▓▓  ▓▓▓▓
      ▓▓          ▓▓  ▓▓  ▓▓
      ▓▓          ▓▓      ▓▓
        ▓▓▓▓▓▓    ▓▓      ▓▓
```

## faster class name utility

## usage

```ts
import { cm } from "your-package-name";

cm("btn", "btn-primary"); // "btn btn-primary"
```

### strings

```ts
cm("btn", "p-2", "rounded"); // "btn p-2 rounded"
```

### conditional classes

Falsy values (`false`, `null`, `undefined`, `0`, `""`) are ignored.

```ts
const isActive = true;
const isDisabled = false;

cm("btn", isActive && "btn-active", isDisabled && "btn-disabled");
// "btn btn-active"
```

### objects

Keys with truthy values become class names.

```ts
cm("btn", { active: true, disabled: false }); // "btn active"
```

### arrays

Arrays can be nested, and can contain any supported value.

```ts
cm("btn", ["text-sm", { bold: true }], null); // "btn text-sm bold"
```

### numbers and bigints

```ts
cm("col", 12); // "col 12"
```

### in a component

```tsx
import { cm } from "your-package-name";

function Button({ active, className }: { active?: boolean; className?: string }) {
  return <button className={cm("btn", active && "btn-active", className)} />;
}
```

## lite

A smaller build that only accepts strings and falsy values. Objects, arrays and numbers are not supported.

```ts
import { cm } from "your-package-name/lite";

cm("btn", isActive && "btn-active", "p-2"); // "btn btn-active p-2"
```

## notes

`cm` only joins class names. It does not remove duplicates or resolve conflicting classes such.
