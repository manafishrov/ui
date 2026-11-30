import { paraglideVitePlugin } from '@inlang/paraglide-js';
import { fileURLToPath } from 'node:url';
import autoImport from 'unplugin-auto-import/vite';
import dts from 'unplugin-dts/vite';
import icons from 'unplugin-icons/vite';
import { defineConfig } from 'vite';
import solid from 'vite-plugin-solid';

const srcAlias = fileURLToPath(new URL('src', import.meta.url));

export default defineConfig({
  resolve: {
    alias: {
      '@': srcAlias,
    },
  },
  build: {
    cssCodeSplit: true,
    lib: {
      entry: [
        'src/index.ts',
        'src/components/Accordion.tsx',
        'src/components/AlertDialog.tsx',
        'src/components/AspectRatio.tsx',
        'src/components/Avatar.tsx',
        'src/components/Badge.tsx',
        'src/components/Breadcrumb.tsx',
        'src/components/Button.tsx',
        'src/components/Card.tsx',
        'src/components/Carousel.tsx',
        'src/components/Checkbox.tsx',
        'src/components/Collapsible.tsx',
        'src/components/Combobox.tsx',
        'src/components/DatePicker.tsx',
        'src/components/Dialog.tsx',
        'src/components/Empty.tsx',
        'src/components/Field.tsx',
        'src/components/form/index.ts',
        'src/components/HoverCard.tsx',
        'src/components/InputGroup.tsx',
        'src/components/Item.tsx',
        'src/components/Kbd.tsx',
        'src/components/Link.tsx',
        'src/components/Marquee.tsx',
        'src/components/marquee/index.ts',
        'src/components/Menu.tsx',
        'src/components/MenuCombobox.tsx',
        'src/components/NavigationMenu.tsx',
        'src/components/NumberInput.tsx',
        'src/components/Pagination.tsx',
        'src/components/PasswordInput.tsx',
        'src/components/PinInput.tsx',
        'src/components/Popover.tsx',
        'src/components/Progress.tsx',
        'src/components/RadioGroup.tsx',
        'src/components/ScrollArea.tsx',
        'src/components/Select.tsx',
        'src/components/Separator.tsx',
        'src/components/Sheet.tsx',
        'src/components/sidebar/index.ts',
        'src/components/Skeleton.tsx',
        'src/components/Slider.tsx',
        'src/components/Spinner.tsx',
        'src/components/Splitter.tsx',
        'src/components/Swap.tsx',
        'src/components/Switch.tsx',
        'src/components/Table.tsx',
        'src/components/Tabs.tsx',
        'src/components/TagsInput.tsx',
        'src/components/TextInput.tsx',
        'src/components/toaster/index.ts',
        'src/components/Toggle.tsx',
        'src/components/Tooltip.tsx',
        'src/components/TreeView.tsx',
        'src/components/Typography.tsx',
        'src/theme.css',
      ],
      formats: ['es'],
    },
    rolldownOptions: {
      external: [
        'solid-js',
        'solid-js/web',
        '@tanstack/solid-router',
        '@tanstack/solid-form',
        'tailwindcss',
      ],
      output: {
        preserveModules: true,
        preserveModulesRoot: 'src',
      },
      treeshake: {
        moduleSideEffects: false,
      },
    },
    sourcemap: true,
  },
  plugins: [
    paraglideVitePlugin({
      project: './i18n.inlang',
      outdir: './src/paraglide',
      strategy: ['globalVariable', 'baseLocale'],
      // Publish physical message files; Paraglide 3 defaults to virtual modules
      outputStructure: 'message-modules',
      emitTsDeclarations: true,
    }),
    icons({
      compiler: 'solid',
    }),
    autoImport({
      imports: ['solid-js'],
      dts: './src/autoImports.d.ts',
    }),
    solid(),
    dts({
      tsconfigPath: './tsconfig.json',
    }),
  ],
});
