import type { Component } from 'solid-js';

import { createListCollection, useTheme } from '@manafishrov/ui';
import { Link } from '@manafishrov/ui/link';
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectIndicator,
  SelectItem,
  SelectPositioner,
  SelectTrigger,
  SelectValue,
} from '@manafishrov/ui/select';

import * as m from '@/paraglide/messages';
import { getLocale, isLocale, locales, setLocale } from '@/paraglide/runtime';

type Theme = 'light' | 'dark' | 'system';

const THEMES: Theme[] = ['light', 'dark', 'system'];

const getLocaleLabel = (locale: string): string => {
  const displayNames = new Intl.DisplayNames([locale], { type: 'language' });
  const label = displayNames.of(locale);
  if (typeof label !== 'string') {
    return locale;
  }
  return label.charAt(0).toUpperCase() + label.slice(1);
};

const localeCollection = createListCollection({
  items: locales.map((locale) => ({
    value: locale,
    label: getLocaleLabel(locale),
  })),
});

const themeCollection = createListCollection({
  items: THEMES.map((theme) => ({
    value: theme,
    label: theme.charAt(0).toUpperCase() + theme.slice(1),
  })),
});

const LocaleSelect: Component = () => (
  <Select
    collection={localeCollection}
    value={[getLocale()]}
    onValueChange={(details) => {
      const [newLocale] = details.value;
      if (typeof newLocale === 'string' && isLocale(newLocale)) {
        Promise.resolve(setLocale(newLocale)).catch((error: unknown) => {
          globalThis.reportError(error);
        });
      }
    }}
  >
    <SelectTrigger aria-label={m.docs_foundations_locale()}>
      <SelectValue />
      <SelectIndicator />
    </SelectTrigger>
    <SelectPositioner>
      <SelectContent>
        <SelectGroup>
          {localeCollection.items.map((item) => (
            <SelectItem item={item}>{item.label}</SelectItem>
          ))}
        </SelectGroup>
      </SelectContent>
    </SelectPositioner>
  </Select>
);

const ThemeSelect: Component = () => {
  const { theme, setTheme } = useTheme();

  return (
    <Select
      collection={themeCollection}
      value={[theme()]}
      onValueChange={(details) => {
        const [newTheme] = details.value;
        if (newTheme === 'light' || newTheme === 'dark' || newTheme === 'system') {
          setTheme(newTheme);
        }
      }}
    >
      <SelectTrigger aria-label={m.docs_foundations_theme()}>
        <SelectValue />
        <SelectIndicator />
      </SelectTrigger>
      <SelectPositioner>
        <SelectContent>
          <SelectGroup>
            {themeCollection.items.map((item) => (
              <SelectItem item={item}>{item.label}</SelectItem>
            ))}
          </SelectGroup>
        </SelectContent>
      </SelectPositioner>
    </Select>
  );
};

export const Header: Component = () => (
  <header class='top-0 sticky z-50 shrink-0 border-b border-border bg-background'>
    <div class='px-4 py-4 container mx-auto'>
      <nav class='gap-3 flex flex-wrap items-center justify-between'>
        <Link
          to='/'
          class='text-base font-semibold tracking-tight font-branding hover:text-primary'
        >
          Manafish UI
        </Link>
        <div class='gap-2 min-w-0 flex'>
          <LocaleSelect />
          <ThemeSelect />
        </div>
      </nav>
    </div>
  </header>
);
