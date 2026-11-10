import { Button } from '@manafishrov/ui/button';
import { Measurement } from '@manafishrov/ui/measurement';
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
const MeasurementSpecimen: Component<{ scale: string }> = (props) => (
  <section class='p-5 space-y-4 sm:p-6'>
    <div class='space-y-2'>
      <H3>{m.docs_foundations_type()}</H3>
      <Muted>{m.docs_foundations_type_description()}</Muted>
    </div>
    <div class='p-4 rounded-lg bg-instrument text-instrument-foreground [--measurement-muted:var(--instrument-muted)]'>
      <p class='mb-3 text-xs text-instrument-muted'>{m.docs_foundations_value_label()}</p>
      <div
        class='w-44 max-w-full divide-y divide-instrument-border'
        style={{ '--measurement-scale': (Number(props.scale) || SCALE_PERCENT) / SCALE_PERCENT }}
      >
        <Measurement
          class='py-2'
          label={m.docs_foundations_target()}
          value='12.0'
          unit='m'
          emphasis='target'
        />
        <Measurement
          class='py-2'
          label={m.docs_foundations_depth()}
          value='12.4'
          unit='m'
          emphasis='primary'
        />
        <Measurement class='py-2' label={m.docs_foundations_temperature()} value='9.2' unit='°C' />
        <Measurement class='py-2' label='T1' value='1200' unit='rpm' emphasis='tertiary' />
        <Measurement class='py-2' label='T2' value={m.docs_foundations_stale()} state='stale' />
        <Measurement
          class='py-2'
          label='T3'
          value={m.docs_foundations_unavailable()}
          state='unavailable'
        />
      </div>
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
          <MeasurementSpecimen scale={scale()} />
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
