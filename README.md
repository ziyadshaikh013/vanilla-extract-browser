# Vanilla Extract CSS Generator

A web-based playground for testing CSS generation with theme interpolation.

**Live Demo**: https://6909456df5c18eb41ce9129d--vanilla-extract-browser.netlify.app/

## Motivation

@vanilla-extract/css is a great library for projects at any scale but it works primarily with build tools like vite, webpack etc. So I dug a little deeper and peeked inside it's amazing source code, you can read more about it here [Anatomy of a package](https://dev.to/ziyad_h/anatomy-of-a-package-vanilla-extractcss-588e). Once I understood the code then I realized that it could be used in browser or any js environment as a matter of fact, and generate css on demand if correct input is provided. This repository is a PoC for a browser based css generation on demand from js objects. Try it out and let me know what you think.

I have written the core functionality myself but used a little bit of vibe coding to generate the interface and playground.

## What It Does

- **Generate CSS**: Creates production-ready CSS from JSON style definitions
- **Theme Variables**: Converts theme values to CSS custom properties
- **Live Preview**: Shows real-time styled components
- **Theme Interpolation**: Uses `{theme.value}` syntax in styles

## How It Works

1. **Input**: Define theme and styles as JSON
2. **Generate**: Click "Generate CSS" to process
3. **Output**: Get CSS with theme variables and class mappings
4. **Preview**: See live components with applied styles

## Theme Interpolation

Use `{theme.path}` syntax in styles to reference theme values:

```json
{
  "button": {
    "backgroundColor": "{theme.colors.primary}",
    "color": "{theme.colors.background}"
  }
}
```

## Generated Output

- **CSS Classes**: Scoped class names for each style
- **Theme Variables**: CSS custom properties for dynamic theming
- **Live Preview**: Interactive components with hover states

## Tech Stack

- **Frontend**: React + Vite
- **CSS Generation**: Vanilla Extract runtime
- **Theme System**: CSS custom properties

## Development

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

---

_CSS generation created by humans with trial and error. Preview generated using AI._

