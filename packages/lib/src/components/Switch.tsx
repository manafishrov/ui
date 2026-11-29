import { Switch as SwitchPrimitive } from '@ark-ui/solid/switch';
import { type Component, splitProps } from 'solid-js';
import { cn } from 'tailwind-variants';

export const SwitchContext = SwitchPrimitive.Context;

export const Switch: Component<SwitchPrimitive.RootProps & { size?: 'sm' | 'default' }> = (
  props,
) => {
  const [local, others] = splitProps(props, ['class', 'size']);
  const size = local.size ?? 'default';

  return (
    <SwitchPrimitive.Root
      class={cn(
        'group/switch min-h-6 pointer-coarse:min-h-11 gap-2.5 relative inline-flex items-center transition-all outline-none data-[disabled=true]:cursor-not-allowed data-[disabled=true]:opacity-50 data-[readonly=true]:cursor-default',
        local.class,
      )}
      data-size={size}
      {...others}
    >
      {props.children}
      <SwitchPrimitive.HiddenInput />
    </SwitchPrimitive.Root>
  );
};

export const SwitchControl: Component<SwitchPrimitive.ControlProps> = (props) => {
  const [local, others] = splitProps(props, ['class']);

  return (
    <SwitchPrimitive.Control
      data-slot='switch'
      class={cn(
        'inline-flex shrink-0 items-center rounded-lg border border-input transition-colors outline-none',
        'data-[focus-visible]:border-ring data-[focus-visible]:ring-2 data-[focus-visible]:ring-ring/60',
        'group-has-focus-visible/switch:border-ring group-has-focus-visible/switch:ring-2 group-has-focus-visible/switch:ring-ring/60',
        'data-[invalid=true]:border-destructive data-[invalid=true]:ring-2 data-[invalid=true]:ring-destructive/20 dark:data-[invalid=true]:border-destructive/50',
        'data-[state=checked]:border-primary data-[state=checked]:bg-primary data-[state=unchecked]:bg-secondary',
        'data-[disabled=true]:opacity-50',
        'group-data-[readonly=true]/switch:group-has-focus-visible/switch:ring-0 data-[readonly=true]:data-[focus-visible]:ring-0',
        'group-data-[size=default]/switch:h-6 group-data-[size=default]/switch:w-11 px-px',
        'group-data-[size=sm]/switch:h-4 group-data-[size=sm]/switch:w-7 px-px',
        local.class,
      )}
      {...others}
    />
  );
};

export const SwitchThumb: Component<SwitchPrimitive.ThumbProps> = (props) => {
  const [local, others] = splitProps(props, ['class']);

  return (
    <SwitchPrimitive.Thumb
      data-slot='switch-thumb'
      class={cn(
        'pointer-events-none block rounded-sm ring-0 transition-transform data-[state=checked]:bg-primary-foreground data-[state=unchecked]:bg-muted-foreground',
        'group-data-[size=default]/switch:size-5',
        'group-data-[size=sm]/switch:size-3',
        'group-data-[size=default]/switch:data-[state=checked]:translate-x-[calc(100%)]',
        'group-data-[size=sm]/switch:data-[state=checked]:translate-x-[calc(100%)]',
        'data-[state=unchecked]:translate-x-0',
        local.class,
      )}
      {...others}
    />
  );
};

export const SwitchLabel: Component<SwitchPrimitive.LabelProps> = (props) => {
  const [local, others] = splitProps(props, ['class']);
  return (
    <SwitchPrimitive.Label
      class={cn(
        'gap-2 text-sm font-medium leading-snug flex items-center select-none group-data-disabled:pointer-events-none group-data-[disabled=true]:opacity-50 peer-disabled:cursor-not-allowed peer-disabled:opacity-50',
        'data-[disabled=true]:cursor-not-allowed data-[disabled=true]:opacity-70',
        local.class,
      )}
      {...others}
    />
  );
};
