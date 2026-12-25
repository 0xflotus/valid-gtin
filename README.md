# valid-gtin

[![npm version](https://img.shields.io/npm/v/valid-gtin)](https://www.npmjs.com/package/valid-gtin)
[![CI](https://github.com/0xflotus/valid-gtin/actions/workflows/pipeline.yml/badge.svg)](https://github.com/0xflotus/valid-gtin/actions/workflows/pipeline.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

A lightweight, dependency-free JavaScript library for validating GTINs and
calculating their check digits.

## Features

- Supports GTIN-8, GTIN-12, GTIN-13, and GTIN-14.
- Validates check digits using the GS1 algorithm.
- Accepts GTINs as strings, preserving leading zeroes.
- Ships as an ES module.

## Install

```sh
npm install valid-gtin
```

## Usage

```js
import { isValidGtin, calculateCheckDigit } from 'valid-gtin';

isValidGtin('4006381333931'); // true
isValidGtin('4006381333932'); // false

calculateCheckDigit('4006381333931'); // 1
```

`isValidGtin(gtin)` returns `true` when the input is a numeric GTIN of a
supported length and its check digit is correct; otherwise it returns `false`.

`calculateCheckDigit(gtin)` returns the check digit for a numeric GTIN of a
supported length, or `null` for invalid input. The final digit is ignored when
calculating the check digit.

## Development

Use Node.js 26 and npm:

```sh
npm clean-install
npm test
npm run check
```

`npm test` builds the library and runs the test suite. `npm run check` runs the
project's lint and formatting checks.

Contributions are welcome. Please run the checks above before opening a pull
request.

## License

[MIT](LICENSE)
