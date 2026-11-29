import {
  Toast,
  Toaster as ToasterPrimitive,
  createToaster,
  type ToastOptions,
} from '@ark-ui/solid/toast';
import { type Component, type Accessor, Show } from 'solid-js';
import { Portal } from 'solid-js/web';
import { cn } from 'tailwind-variants';
import CheckCircleIcon from '~icons/material-symbols/check-circle';
import ErrorIcon from '~icons/material-symbols/error';
import InfoIcon from '~icons/material-symbols/info';
import WarningIcon from '~icons/material-symbols/warning';

import { buttonVariants } from '@/components/Button';
import { Spinner } from '@/components/Spinner';

/**
 * Headless toast parts for layouts the styled `Toaster` does not cover. They are unstyled:
 * the library's toast CSS only applies to its own toasts (`data-slot='toast'`).
 */
export { Toaster as ToastGroup, type ToastOptions } from '@ark-ui/solid/toast';
export const ToastRoot = Toast.Root;
export const ToastTitle = Toast.Title;
export const ToastDescription = Toast.Description;
export const ToastActionTrigger = Toast.ActionTrigger;
export const ToastCloseTrigger = Toast.CloseTrigger;

export const toast = createToaster({
  placement: 'bottom-end',
  overlap: true,
  gap: 16,
});

const ToastIcon: Component<{ type: ToastOptions['type'] }> = (props) => (
  <>
    {props.type === 'success' && (
      <CheckCircleIcon class={cn('size-4 shrink-0')} aria-hidden='true' />
    )}
    {props.type === 'info' && <InfoIcon class={cn('size-4 shrink-0')} aria-hidden='true' />}
    {props.type === 'warning' && <WarningIcon class={cn('size-4 shrink-0')} aria-hidden='true' />}
    {props.type === 'error' && <ErrorIcon class={cn('size-4 shrink-0')} aria-hidden='true' />}
    {props.type === 'loading' && <Spinner class={cn('size-4 text-muted-foreground')} />}
  </>
);

const ToastItem: Component<{ toast: Accessor<ToastOptions> }> = (props) => (
  <Toast.Root
    data-slot='toast'
    class={cn(
      'group gap-2 px-4 py-3.5 min-w-80 ease-in-out pointer-events-auto relative flex w-full max-w-[min(28rem,calc(100vw-2rem))] items-center rounded-xl border bg-popover shadow-dialog',
      'border-border text-popover-foreground',
      'outline-none focus-visible:ring-2 focus-visible:ring-ring/60',
    )}
  >
    <ToastIcon type={props.toast().type} />
    <div class='min-w-0 gap-1 grid flex-1 wrap-anywhere'>
      <Show when={props.toast().title}>
        <Toast.Title class='text-sm font-semibold tracking-tight leading-none'>
          {props.toast().title}
        </Toast.Title>
      </Show>
      <Show when={props.toast().description}>
        <Toast.Description class='text-sm text-muted-foreground'>
          {props.toast().description}
        </Toast.Description>
      </Show>
    </div>
    <Show when={props.toast().action}>
      {(action) => (
        <Toast.ActionTrigger
          class={buttonVariants({
            class: 'shrink-0',
            size: 'sm',
            variant: 'secondary',
          })}
        >
          {action().label}
        </Toast.ActionTrigger>
      )}
    </Show>
  </Toast.Root>
);

export const Toaster: Component = () => (
  <Portal>
    <ToasterPrimitive toaster={toast}>{(item) => <ToastItem toast={item} />}</ToasterPrimitive>
  </Portal>
);
