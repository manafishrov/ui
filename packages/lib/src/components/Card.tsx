import type { Component, ComponentProps } from 'solid-js';

import { cn } from 'tailwind-variants';

export type CardProps = ComponentProps<'div'> & {
  size?: 'default' | 'sm';
};

export const Card: Component<CardProps> = (props) => {
  const [local, others] = splitProps(props, ['class', 'size']);

  return (
    <div
      data-slot='card'
      data-size={local.size ?? 'default'}
      class={cn(
        'gap-4 py-4 text-sm group/card @container/card flex flex-col overflow-hidden rounded-xl bg-card text-card-foreground ring-1 ring-border',
        'has-data-[slot=card-footer]:pb-0 has-[>img:first-child]:pt-0',
        'data-[size=sm]:gap-3 data-[size=sm]:py-3 data-[size=sm]:has-data-[slot=card-footer]:pb-0',
        '*:[img:first-child]:rounded-t-xl *:[img:last-child]:rounded-b-xl',
        local.class,
      )}
      {...others}
    />
  );
};

export const CardHeader: Component<ComponentProps<'div'>> = (props) => {
  const [local, others] = splitProps(props, ['class']);
  return (
    <div
      data-slot='card-header'
      class={cn(
        'gap-1 px-4 group-data-[size=sm]/card:px-3 [.border-b]:pb-4 group-data-[size=sm]/card:[.border-b]:pb-3 group/card-header has-data-[slot=card-description]grid-rows-[auto_auto] @sm/card:has-data-[slot=card-action]:grid-cols-[1fr_auto] @container/card-header grid auto-rows-min items-start rounded-t-xl',
        local.class,
      )}
      {...others}
    />
  );
};

export const CardTitle: Component<ComponentProps<'div'>> = (props) => {
  const [local, others] = splitProps(props, ['class']);
  return (
    <div
      data-slot='card-title'
      class={cn(
        'text-base font-semibold leading-snug group-data-[size=sm]/card:text-sm',
        local.class,
      )}
      {...others}
    />
  );
};

export const CardDescription: Component<ComponentProps<'p'>> = (props) => {
  const [local, others] = splitProps(props, ['class']);
  return (
    <p
      data-slot='card-description'
      class={cn('text-sm leading-relaxed text-muted-foreground', local.class)}
      {...others}
    />
  );
};

export const CardAction: Component<ComponentProps<'div'>> = (props) => {
  const [local, others] = splitProps(props, ['class']);
  return (
    <div
      data-slot='card-action'
      class={cn(
        // Actions sit beside the title when the card has room, and below it otherwise.
        'mt-2 @sm/card:col-start-2 @sm/card:row-span-2 @sm/card:row-start-1 @sm/card:mt-0 @sm/card:self-start @sm/card:justify-self-end justify-self-start',
        local.class,
      )}
      {...others}
    />
  );
};

export const CardContent: Component<ComponentProps<'div'>> = (props) => {
  const [local, others] = splitProps(props, ['class']);
  return (
    <div
      data-slot='card-content'
      class={cn('px-4 group-data-[size=sm]/card:px-3', local.class)}
      {...others}
    />
  );
};

export const CardFooter: Component<ComponentProps<'div'>> = (props) => {
  const [local, others] = splitProps(props, ['class']);
  return (
    <div
      data-slot='card-footer'
      class={cn(
        'p-4 group-data-[size=sm]/card:p-3 flex items-center rounded-b-xl border-t bg-muted/50',
        local.class,
      )}
      {...others}
    />
  );
};
