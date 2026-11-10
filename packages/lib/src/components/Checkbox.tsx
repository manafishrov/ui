import { Checkbox as CheckboxPrimitive } from '@ark-ui/solid/checkbox';
import { type Component, splitProps } from 'solid-js';
import { cn } from 'tailwind-variants';
import CheckIcon from '~icons/material-symbols/check';
export const CheckboxGroup = CheckboxPrimitive.Group;
export const CheckboxContext = CheckboxPrimitive.Context;

export const Checkbox: Component<CheckboxPrimitive.RootProps> = (props) => {
  const [local, others] = splitProps(props, ['class']);

  return (
    <CheckboxPrimitive.Root
      class={cn(
        'group/checkbox min-h-6 pointer-coarse:min-h-11 gap-2.5 relative flex w-fit items-center transition-none outline-none data-[disabled=true]:cursor-not-allowed data-[disabled=true]:opacity-50 data-[readonly=true]:cursor-default',
        local.class,
      )}
      {...others}
    >
      {props.children}
      <CheckboxPrimitive.HiddenInput />
    </CheckboxPrimitive.Root>
  );
};

export const CheckboxControl: Component<CheckboxPrimitive.ControlProps> = (props) => {
  const [local, others] = splitProps(props, ['class']);

  return (
    <CheckboxPrimitive.Control
      data-slot='checkbox'
      class={cn(
        'peer size-4 relative flex shrink-0 items-center justify-center rounded-[4px] border border-input text-current shadow-none transition-colors outline-none',
        'after:-inset-y-2 after:-inset-x-3 after:absolute',
        'data-[focus-visible]:border-ring data-[focus-visible]:ring-2 data-[focus-visible]:ring-ring/60',
        'group-data-[focus-visible]/checkbox:border-ring group-data-[focus-visible]/checkbox:ring-2 group-data-[focus-visible]/checkbox:ring-ring/60',
        'group-has-focus-visible/checkbox:border-ring group-has-focus-visible/checkbox:ring-2 group-has-focus-visible/checkbox:ring-ring/60',
        'data-[invalid=true]:border-destructive data-[invalid=true]:ring-2 data-[invalid=true]:ring-destructive/20 dark:data-[invalid=true]:border-destructive/50',
        'data-[state=checked]:border-primary data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground',
        'data-[state=indeterminate]:border-primary data-[state=indeterminate]:bg-primary data-[state=indeterminate]:text-primary-foreground',
        'data-[disabled=true]:cursor-not-allowed data-[disabled=true]:opacity-50',
        'data-[readonly]:data-[focus-visible]:border-input data-[readonly]:data-[focus-visible]:ring-0',
        'group-data-[readonly]/checkbox:group-has-focus-visible/checkbox:border-input group-data-[readonly]/checkbox:group-has-focus-visible/checkbox:ring-0',
        local.class,
      )}
      {...others}
    />
  );
};

export const CheckboxIndicator: Component<CheckboxPrimitive.IndicatorProps> = (props) => {
  const [local, others] = splitProps(props, ['class', 'children']);

  return (
    <CheckboxPrimitive.Indicator
      data-slot='checkbox-indicator'
      class={cn(
        '[&>svg]:size-3.5 grid place-content-center text-current transition-none',
        local.class,
      )}
      {...others}
    >
      {local.children ?? <CheckIcon />}
    </CheckboxPrimitive.Indicator>
  );
};

export const CheckboxLabel: Component<CheckboxPrimitive.LabelProps> = (props) => {
  const [local, others] = splitProps(props, ['class']);
  return (
    <CheckboxPrimitive.Label
      class={cn(
        'text-sm font-medium leading-snug select-none',
        'data-[disabled=true]:cursor-not-allowed data-[disabled=true]:opacity-70',
        local.class,
      )}
      {...others}
    />
  );
};
