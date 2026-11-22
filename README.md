# @manafishrov/ui

A very opinionated component library for Manafish interfaces.

## Dependencies

The consumer project requires these peer dependencies:

- `solid-js`
- `tailwindcss`
- `@tanstack/solid-router`
- `@tanstack/solid-form`
- `unplugin-icons`
- `@iconify-json/material-symbols`

## Usage

### 1. Import the theme in your CSS

```css
@import 'tailwindcss';
@import '@manafishrov/ui/theme';
```

### 2. Wrap your app with providers

```tsx
import { LocaleProvider, ThemeProvider } from '@manafishrov/ui';

function App() {
  return (
    <ThemeProvider>
      <LocaleProvider locale='en-gb'>{/* your app */}</LocaleProvider>
    </ThemeProvider>
  );
}
```

## Design foundations

Manafish uses graphite instrument surfaces, warm-white readings and quiet neutral
controls. Geist covers the interface, headings, wordmark and measured
values. Geist Mono is reserved for code, logs, identifiers and keyboard keys.
Both families ship as local assets. `font-heading` and `font-branding` use the
same sans face, so consumers inherit the complete visual system.

Fields and buttons share a four-pixel radius and a two-pixel focus ring.
Controls sit flat on their surface; `shadow-floating` separates menus and
popovers, while `shadow-dialog` separates dialogs and sheets. Selected states
use a surface or a clear baseline, rather than decorative motion.

Use semantic utilities so interfaces retain their meaning across themes:

| Role                        | Utilities                                  |
| --------------------------- | ------------------------------------------ |
| Main content                | `bg-background text-foreground`            |
| Raised content              | `bg-card text-card-foreground`             |
| Floating controls           | `bg-popover text-popover-foreground`       |
| Main action                 | `bg-primary text-primary-foreground`       |
| Secondary labels            | `text-muted-foreground`                    |
| Routine status              | `text-foreground`                          |
| Caution                     | `text-warning`                             |
| Urgent status               | `text-destructive`                         |
| Information                 | `text-info`                                |
| Camera instruments          | `bg-instrument text-instrument-foreground` |
| Secondary instrument labels | `text-instrument-muted`                    |

`success`, `warning`, `info` and `destructive` also have matching
`*-foreground` tokens for filled status surfaces. Pair status colors with text
or icons; color alone does not explain a condition. Camera instrument colors
follow the theme: opaque light panels with dark text in light, dark panels in dark,
so labels remain legible over the scene in both.

Use `tabular-nums` with the interface face for measured values. Keep units and labels visually
separate from the value, and show unavailable data explicitly rather than as
zero. The typography components use a compact heading scale suitable for
settings and short landscape screens. Containers add separators where useful;
headings do not add a border themselves.

Buttons, inputs, menu items, tabs and navigation retain compact pointer sizing
and expand their main controls to at least 44px with `pointer-coarse` utilities.
Consumer classes can override these defaults. Check custom compositions on
touch devices, especially inline actions and multi-control fields. Components
retain Ark's focus and keyboard behavior. Theme animations honor the operating
system's reduced-motion preference.

`Measurement` from `@manafishrov/ui/measurement` presents a label, formatted
value and optional unit. Its primary, target, secondary and tertiary emphasis
levels are shared with the cockpit. It accepts a reading state but does not
fetch telemetry or decide freshness. Set `--measurement-scale` to enlarge a
reading and `--measurement-muted` when placing it on an instrument surface.

The docs home includes typography, status and editable control specimens.
Use its theme selector to compare light and dark treatments.

## License

This project is licensed under the GNU Affero General Public License v3.0 or later - see the [LICENSE](LICENSE) file for details.
