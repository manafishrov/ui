import { AngleSlider as AngleSliderPrimitive } from '@ark-ui/solid/angle-slider';
import { Slider as SliderPrimitive } from '@ark-ui/solid/slider';
import { type Component, splitProps } from 'solid-js';
import { cn } from 'tailwind-variants';

export const Slider: Component<SliderPrimitive.RootProps> = (props) => {
  const [local, others] = splitProps(props, ['class']);
  return (
    <SliderPrimitive.Root
      class={cn(
        'flex flex-col data-[orientation=horizontal]:w-full data-[orientation=vertical]:h-full',
        local.class,
      )}
      data-slot='slider'
      {...others}
    />
  );
};

export const SliderLabel: Component<SliderPrimitive.LabelProps> = (props) => {
  const [local, others] = splitProps(props, ['class']);
  return (
    <SliderPrimitive.Label
      class={cn(
        'mb-1.5 gap-2 text-sm font-medium flex items-center leading-none select-none group-data-disabled:pointer-events-none group-data-[disabled=true]:opacity-50 peer-disabled:cursor-not-allowed peer-disabled:opacity-50',
        local.class,
      )}
      {...others}
    />
  );
};

export const SliderValueText: Component<SliderPrimitive.ValueTextProps> = (props) => {
  const [local, others] = splitProps(props, ['class']);
  return (
    <SliderPrimitive.ValueText
      class={cn('text-sm mb-2 font-sans text-foreground tabular-nums', local.class)}
      {...others}
    />
  );
};

export const SliderControl: Component<SliderPrimitive.ControlProps> = (props) => {
  const [local, others] = splitProps(props, ['class']);
  return (
    <SliderPrimitive.Control
      class={cn(
        'data-[orientation=vertical]:min-h-40 data-[orientation=horizontal]:min-h-5 pointer-coarse:min-h-11 relative flex w-full touch-none items-center select-none data-[disabled=true]:opacity-50 data-[orientation=vertical]:h-full data-[orientation=vertical]:w-auto data-[orientation=vertical]:flex-col',
        local.class,
      )}
      {...others}
    />
  );
};

export const SliderTrack: Component<SliderPrimitive.TrackProps> = (props) => {
  const [local, others] = splitProps(props, ['class']);
  return (
    <SliderPrimitive.Track
      data-slot='slider-track'
      class={cn(
        'data-[orientation=horizontal]:h-1 data-[orientation=vertical]:w-1 relative grow overflow-hidden rounded-full bg-muted select-none data-[orientation=horizontal]:w-full data-[orientation=vertical]:h-full',
        local.class,
      )}
      {...others}
    />
  );
};

export const SliderRange: Component<SliderPrimitive.RangeProps> = (props) => {
  const [local, others] = splitProps(props, ['class']);
  return (
    <SliderPrimitive.Range
      data-slot='slider-range'
      class={cn(
        'bg-primary select-none data-[orientation=horizontal]:h-full data-[orientation=vertical]:w-full',
        local.class,
      )}
      {...others}
    />
  );
};

export const SliderThumb: Component<SliderPrimitive.ThumbProps> = (props) => {
  const [local, others] = splitProps(props, ['class', 'children']);
  return (
    <SliderPrimitive.Thumb
      data-slot='slider-thumb'
      class={cn(
        'size-4 pointer-coarse:size-6 after:-inset-2 pointer-coarse:after:-inset-2.5 relative block shrink-0 rounded-full border-2 border-background bg-foreground shadow-none ring-ring/60 transition-[color,box-shadow] select-none after:absolute hover:ring-2 focus-visible:outline-hidden has-focus-visible:ring-2 has-focus-visible:ring-ring/60 data-active:ring-2 data-disabled:pointer-events-none data-[disabled=true]:opacity-50 data-[focus-visible]:ring-2 data-[focus-visible]:ring-ring/60',
        local.class,
      )}
      {...others}
    >
      {local.children}
      <SliderPrimitive.HiddenInput />
    </SliderPrimitive.Thumb>
  );
};

export const SliderMarkerGroup: Component<SliderPrimitive.MarkerGroupProps> = (props) => {
  const [local, others] = splitProps(props, ['class']);
  // Marks are positioned absolutely, so the group reserves their line of text.
  return (
    <SliderPrimitive.MarkerGroup
      class={cn('mt-1 mb-2 data-[orientation=horizontal]:h-4', local.class)}
      {...others}
    />
  );
};

export const SliderMarker: Component<SliderPrimitive.MarkerProps> = (props) => {
  const [local, others] = splitProps(props, ['class']);
  return (
    <SliderPrimitive.Marker
      class={cn(
        'text-xs -translate-x-1/2 font-sans text-muted-foreground data-[orientation=vertical]:-translate-y-1/2 data-[state=at-value]:text-foreground',
        local.class,
      )}
      {...others}
    />
  );
};

export const SliderCircle: Component<AngleSliderPrimitive.RootProps> = (props) => {
  const [local, others] = splitProps(props, ['class', 'children']);
  return (
    <AngleSliderPrimitive.Root
      class={cn('gap-4 flex flex-col items-center', local.class)}
      data-slot='slider-circle'
      {...others}
    >
      {local.children}
    </AngleSliderPrimitive.Root>
  );
};

export const SliderCircleLabel: Component<AngleSliderPrimitive.LabelProps> = (props) => {
  const [local, others] = splitProps(props, ['class']);
  return (
    <AngleSliderPrimitive.Label
      class={cn('text-sm font-medium leading-none select-none', local.class)}
      data-slot='slider-circle-label'
      {...others}
    />
  );
};

export const SliderCircleValueText: Component<AngleSliderPrimitive.ValueTextProps> = (props) => {
  const [local, others] = splitProps(props, ['class']);
  return (
    <AngleSliderPrimitive.ValueText
      class={cn('text-sm font-sans text-foreground tabular-nums', local.class)}
      data-slot='slider-circle-value-text'
      {...others}
    />
  );
};

export const SliderCircleTrack: Component<AngleSliderPrimitive.ControlProps> = (props) => {
  const [local, others] = splitProps(props, ['class']);
  return (
    <AngleSliderPrimitive.Control
      class={cn(
        'size-24 relative flex items-center justify-center rounded-full bg-muted select-none',
        'after:inset-2 after:absolute after:rounded-full after:bg-background',
        'data-[disabled=true]:opacity-50 data-[focus-visible]:ring-2 data-[focus-visible]:ring-ring/60',
        local.class,
      )}
      data-slot='slider-circle-track'
      {...others}
    />
  );
};

export const SliderCircleRange: Component<AngleSliderPrimitive.ThumbProps> = (props) => {
  const [local, others] = splitProps(props, ['class', 'children']);
  return (
    <div
      class={cn('inset-0 pointer-events-none absolute z-10 rounded-full', local.class)}
      data-slot='slider-circle-range'
      {...others}
    >
      <svg class='size-full -rotate-90 text-primary' viewBox='0 0 96 96' aria-hidden='true'>
        <circle
          cx='48'
          cy='48'
          r='44'
          fill='none'
          stroke='currentColor'
          stroke-linecap='round'
          stroke-width='8'
          pathLength='360'
          style={{
            'stroke-dasharray': 'var(--value) 360',
            transition: 'stroke-dasharray 150ms ease-out',
          }}
        />
      </svg>
      {local.children}
    </div>
  );
};

export const SliderCircleThumb: Component<AngleSliderPrimitive.ThumbProps> = (props) => {
  const [local, others] = splitProps(props, ['class', 'children']);
  return (
    <AngleSliderPrimitive.Thumb
      class={cn(
        'inset-0 absolute z-20 rounded-full outline-none',
        'before:top-1 before:size-4 before:absolute before:left-1/2 before:-translate-x-1/2 before:-translate-y-1/2 before:rounded-full before:border before:border-ring before:bg-foreground before:shadow-none before:transition-[color,box-shadow] before:data-active:ring-2 before:data-active:ring-ring/60',
        'has-focus-visible:ring-2 has-focus-visible:ring-ring/60 data-[focus-visible]:ring-2 data-[focus-visible]:ring-ring/60',
        local.class,
      )}
      data-slot='slider-circle-thumb'
      {...others}
    >
      {local.children}
      <AngleSliderPrimitive.HiddenInput />
    </AngleSliderPrimitive.Thumb>
  );
};

export const SliderCircleMarkerGroup: Component<AngleSliderPrimitive.MarkerGroupProps> = (
  props,
) => {
  const [local, others] = splitProps(props, ['class', 'children']);
  return (
    <AngleSliderPrimitive.MarkerGroup
      class={cn('inset-0 pointer-events-none absolute z-20 rounded-full', local.class)}
      {...others}
    >
      {local.children}
    </AngleSliderPrimitive.MarkerGroup>
  );
};

export const SliderCircleMarker: Component<AngleSliderPrimitive.MarkerProps> = (props) => {
  const [local, others] = splitProps(props, ['class', 'children']);
  return (
    <AngleSliderPrimitive.Marker
      class={cn(
        'inset-0 absolute rounded-full',
        'before:top-0 before:w-0.5 before:h-2 before:absolute before:left-1/2 before:-translate-x-1/2 before:-translate-y-1/2 before:rounded-full before:bg-border',
        'data-[state=at-value]:before:bg-primary data-[state=under-value]:before:bg-primary/70',
        local.class,
      )}
      {...others}
    >
      {local.children}
    </AngleSliderPrimitive.Marker>
  );
};
