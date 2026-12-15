# @unsass/rem

[![npm version](https://img.shields.io/npm/v/@unsass/rem?style=flat-square)](https://www.npmjs.com/package/@unsass/rem)
[![npm downloads](https://img.shields.io/npm/dm/@unsass/rem?style=flat-square)](https://www.npmjs.com/package/@unsass/rem)
[![License](https://img.shields.io/npm/l/@unsass/rem?style=flat-square)](https://github.com/unsass/rem/blob/main/LICENSE.md)
[![Docs](https://img.shields.io/badge/docs-unsass.dev-blue?style=flat-square)](https://unsass.dev/rem/getting-started)

[![@unsass/rem](https://raw.githubusercontent.com/unsass/rem/main/.github/banner.svg)](https://unsass.dev/rem/getting-started)

A Sass toolkit for expressing CSS lengths in `rem`, converting from pixels against a single, configurable
baseline.

## Installation

```shell
npm install @unsass/rem
```

Requires Dart Sass `>= 1.95.0`.

## Usage

```scss
@use "@unsass/rem";

.foo {
    font-size: rem.convert(16px);
    @include rem.declaration(margin, 20px 30px);
}
```

```css
.foo {
    font-size: 1rem;
    margin: 1.25rem 1.875rem;
}
```

## Configuration

Set the baseline — the pixel value of `1rem`, `16px` by default — on import:

```scss
@use "@unsass/rem" with (
    $baseline: 16px
);
```

See [Configuration](https://unsass.dev/rem/configuration) for every option.

## API

### Mixins

| Mixin | Description |
|---|---|
| [`declaration($property, $value, $important)`](https://unsass.dev/rem/mixins#declaration-property-value-important) | Emits a `rem`-converted declaration. |
| [`baseline($important)`](https://unsass.dev/rem/mixins#baseline-important) | Root `font-size` matching the baseline. |
| [`config($baseline)`](https://unsass.dev/rem/mixins#config-baseline) | Sets the baseline at runtime. |

### Functions

| Function | Description |
|---|---|
| [`convert($values...)`](https://unsass.dev/rem/functions#convert-values) | Converts pixel values to `rem`. |

## Documentation

Full reference, examples and best practices on **[unsass.dev](https://unsass.dev/rem/getting-started)**.

## License

[MIT](https://github.com/unsass/rem/blob/main/LICENSE.md)
