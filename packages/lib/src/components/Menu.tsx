import { Menu as MenuPrimitive } from '@ark-ui/solid/menu';
import { type Component, type ComponentProps, splitProps } from 'solid-js';
import { cn } from 'tailwind-variants';
import CheckIcon from '~icons/material-symbols/check';
import ChevronRightIcon from '~icons/material-symbols/chevron-right';

export const Menu = MenuPrimitive.Root;
export const MenuTrigger = MenuPrimitive.Trigger;
export const MenuContext = MenuPrimitive.Context;
export const MenuItemGroup = MenuPrimitive.ItemGroup;

export const MenuPositioner: Component<MenuPrimitive.PositionerProps> = (props) => {
  const [local, others] = splitProps(props, ['class']);
  return (
    <MenuPrimitive.Positioner
      data-slot='menu-positioner'
      class={cn('isolate z-50', local.class)}
      {...others}
    />
  );
};

export const MenuContent: Component<MenuPrimitive.ContentProps> = (props) => {
  const [local, others] = splitProps(props, ['class']);
  return (
    <MenuPrimitive.Content
      data-slot='menu-content'
      class={cn(
        'min-w-32 p-1 isolate max-h-(--available-height) overflow-x-hidden overflow-y-auto rounded-md border bg-popover text-popover-foreground shadow-floating outline-none',
        'data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 data-[state=closed]:animate-out data-[state=closed]:fade-out-0  data-[state=open]:animate-in data-[state=open]:fade-in-0 ',
        local.class,
      )}
      {...others}
    />
  );
};

export const MenuItem: Component<MenuPrimitive.ItemProps> = (props) => {
  const [local, others] = splitProps(props, ['class']);
  return (
    <MenuPrimitive.Item
      data-slot='menu-item'
      class={cn(
        'px-2 py-1.5 min-h-8 pointer-coarse:min-h-11 text-sm relative flex cursor-default items-center rounded-sm transition-colors outline-none select-none data-disabled:pointer-events-none data-highlighted:bg-accent data-highlighted:text-accent-foreground data-[disabled=true]:opacity-50',
        local.class,
      )}
      {...others}
    />
  );
};

export const MenuTriggerItem: Component<MenuPrimitive.TriggerItemProps> = (props) => {
  const [local, others] = splitProps(props, ['class', 'children']);
  return (
    <MenuPrimitive.TriggerItem
      data-slot='menu-trigger-item'
      class={cn(
        'px-2 py-1.5 min-h-8 pointer-coarse:min-h-11 text-sm flex cursor-default items-center rounded-sm outline-none select-none data-highlighted:bg-accent data-highlighted:text-accent-foreground',
        local.class,
      )}
      {...others}
    >
      {local.children}
      <ChevronRightIcon class='size-4 ml-auto' />
    </MenuPrimitive.TriggerItem>
  );
};

export const MenuItemGroupLabel: Component<MenuPrimitive.ItemGroupLabelProps> = (props) => {
  const [local, others] = splitProps(props, ['class']);
  return (
    <MenuPrimitive.ItemGroupLabel
      data-slot='menu-item-group-label'
      class={cn('px-2 py-1.5 text-sm font-semibold', local.class)}
      {...others}
    />
  );
};

export const MenuSeparator: Component<MenuPrimitive.SeparatorProps> = (props) => {
  const [local, others] = splitProps(props, ['class']);
  return (
    <MenuPrimitive.Separator
      data-slot='menu-separator'
      class={cn('-mx-1 my-1 h-px bg-muted', local.class)}
      {...others}
    />
  );
};

export const MenuItemIndicator: Component<MenuPrimitive.ItemIndicatorProps> = (props) => {
  const [local, others] = splitProps(props, ['class', 'children']);
  return (
    <MenuPrimitive.ItemIndicator
      data-slot='menu-item-indicator'
      class={cn('right-2 size-3.5 absolute flex items-center justify-center', local.class)}
      {...others}
    >
      {local.children ?? <CheckIcon class='size-4' />}
    </MenuPrimitive.ItemIndicator>
  );
};

export const MenuCheckboxItem: Component<MenuPrimitive.CheckboxItemProps> = (props) => {
  const [local, others] = splitProps(props, ['class', 'children']);
  return (
    <MenuPrimitive.CheckboxItem
      data-slot='menu-checkbox-item'
      class={cn(
        'py-1.5 pr-2 pl-8 min-h-8 pointer-coarse:min-h-11 text-sm relative flex cursor-default items-center rounded-sm transition-colors outline-none select-none data-disabled:pointer-events-none data-highlighted:bg-accent data-highlighted:text-accent-foreground data-[disabled=true]:opacity-50',
        local.class,
      )}
      {...others}
    >
      <MenuPrimitive.ItemIndicator class='left-2 size-3.5 absolute flex items-center justify-center'>
        <CheckIcon class='size-4' />
      </MenuPrimitive.ItemIndicator>
      <MenuPrimitive.ItemText>{local.children}</MenuPrimitive.ItemText>
    </MenuPrimitive.CheckboxItem>
  );
};

export const MenuRadioItem: Component<MenuPrimitive.RadioItemProps> = (props) => {
  const [local, others] = splitProps(props, ['class', 'children']);
  return (
    <MenuPrimitive.RadioItem
      data-slot='menu-radio-item'
      class={cn(
        'py-1.5 pr-2 pl-8 min-h-8 pointer-coarse:min-h-11 text-sm relative flex cursor-default items-center rounded-sm transition-colors outline-none select-none data-disabled:pointer-events-none data-highlighted:bg-accent data-highlighted:text-accent-foreground data-[disabled=true]:opacity-50',
        local.class,
      )}
      {...others}
    >
      <MenuPrimitive.ItemIndicator class='left-2 size-3.5 absolute flex items-center justify-center'>
        <div class='size-2 rounded-full bg-current' />
      </MenuPrimitive.ItemIndicator>
      <MenuPrimitive.ItemText>{local.children}</MenuPrimitive.ItemText>
    </MenuPrimitive.RadioItem>
  );
};

export const MenuShortcut: Component<ComponentProps<'span'>> = (props) => {
  const [local, others] = splitProps(props, ['class']);
  return <span class={cn('text-xs tracking-widest ml-auto opacity-60', local.class)} {...others} />;
};
