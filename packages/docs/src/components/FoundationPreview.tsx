import { Button } from '@manafishrov/ui/button';
import {
  NumberInput,
  NumberInputControl,
  NumberInputInput,
  NumberInputLabel,
  NumberInputTriggers,
} from '@manafishrov/ui/number-input';
import { Switch, SwitchControl, SwitchLabel, SwitchThumb } from '@manafishrov/ui/switch';
import { H2, H3, Muted } from '@manafishrov/ui/typography';
import { createSignal, type Component } from 'solid-js';

import * as m from '@/paraglide/messages';

const ScaleControl: Component<{ value: string; onValueChange: (value: string) => void }> = (
  props,
) => (
  <div class='space-y-2'>
    <NumberInput
      value={props.value}
      min={75}
      max={150}
      step={5}
      onValueChange={(event) => {
        props.onValueChange(event.value);
      }}
    >
      <NumberInputLabel>{m.docs_foundations_scale()} (%)</NumberInputLabel>
      <NumberInputControl>
        <NumberInputInput aria-describedby='scale-description' />
        <NumberInputTriggers />
      </NumberInputControl>
    </NumberInput>
    <Muted id='scale-description'>{m.docs_foundations_scale_description()}</Muted>
  </div>
);

type SpecimenScaleProps = { scale: string; setScale: (value: string) => void };
const ControlSpecimen: Component<SpecimenScaleProps> = (props) => {
  const [details, setDetails] = createSignal(true);

  return (
    <section class='p-5 space-y-5 sm:p-6 bg-card text-card-foreground'>
      <div class='space-y-2'>
        <H3>{m.docs_foundations_controls()}</H3>
        <Muted>{m.docs_foundations_controls_description()}</Muted>
      </div>
      <ScaleControl
        value={props.scale}
        onValueChange={(value) => {
          props.setScale(value);
        }}
      />
      <div class='space-y-2'>
        <Switch
          checked={details()}
          onCheckedChange={(event) => {
            setDetails(event.checked);
          }}
        >
          <SwitchControl>
            <SwitchThumb />
          </SwitchControl>
          <SwitchLabel>{m.docs_foundations_details()}</SwitchLabel>
        </Switch>
        <Muted aria-live='polite'>
          {details()
            ? m.docs_foundations_details_description()
            : m.docs_foundations_details_hidden()}
        </Muted>
      </div>
      <Button
        variant='outline'
        onClick={() => {
          props.setScale('100');
          setDetails(true);
        }}
      >
        {m.docs_foundations_reset()}
      </Button>
    </section>
  );
};

const SCALE_PERCENT = 100;
/** Each face in the role it has: interface and wordmark, numerals, then code. */
const TypeSpecimen: Component<{ scale: string }> = (props) => (
  <section class='p-5 space-y-4 sm:p-6'>
    <div class='space-y-2'>
      <H3>{m.docs_foundations_type()}</H3>
      <Muted>{m.docs_foundations_type_description()}</Muted>
    </div>
    <div
      class='p-4 space-y-2 rounded-lg bg-card text-card-foreground'
      style={{ 'font-size': `${Number(props.scale) || SCALE_PERCENT}%` }}
    >
      <p class='font-semibold tracking-tight leading-tight font-branding text-[1.75em]'>Manafish</p>
      <p class='text-[1em]'>{m.docs_foundations_title()}</p>
      <p class='font-medium text-[1.25em] tabular-nums'>0123456789</p>
      <p class='font-mono text-[0.8125em] text-muted-foreground'>bun add @manafishrov/ui</p>
    </div>
  </section>
);

export const FoundationPreview: Component = () => {
  const [scale, setScale] = createSignal('100');
  return (
    <section class='space-y-5'>
      <div class='max-w-2xl space-y-2'>
        <H2>{m.docs_foundations_title()}</H2>
        <Muted>{m.docs_foundations_description()}</Muted>
      </div>
      <div class='lg:grid-cols-2 grid overflow-hidden rounded-lg border'>
        <div class='lg:border-r lg:border-b-0 divide-y border-b'>
          <TypeSpecimen scale={scale()} />
          <section class='p-5 space-y-4 sm:p-6'>
            <div class='space-y-2'>
              <H3>{m.docs_foundations_status()}</H3>
              <Muted>{m.docs_foundations_status_description()}</Muted>
            </div>
            <ul class='gap-3 text-sm font-medium grid grid-cols-2'>
              <li class='pl-3 border-l-2 border-border text-foreground'>
                {m.docs_foundations_normal()}
              </li>
              <li class='pl-3 border-l-2 border-warning text-warning'>
                {m.docs_foundations_caution()}
              </li>
              <li class='pl-3 border-l-2 border-destructive text-destructive'>
                {m.docs_foundations_urgent()}
              </li>
              <li class='pl-3 border-l-2 border-info text-info'>
                {m.docs_foundations_information()}
              </li>
            </ul>
          </section>
        </div>
        <ControlSpecimen
          scale={scale()}
          setScale={(value) => {
            setScale(value);
          }}
        />
      </div>
    </section>
  );
};
