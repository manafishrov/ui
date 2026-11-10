import type { Component } from 'solid-js';

import { Button } from '@manafishrov/ui/button';
import {
  Popover,
  PopoverTrigger,
  PopoverCloseTrigger,
  PopoverPositioner,
  PopoverContent,
  PopoverArrow,
  PopoverHeader,
  PopoverTitle,
  PopoverDescription,
} from '@manafishrov/ui/popover';
import {
  TextInput,
  TextInputControl,
  TextInputInput,
  TextInputLabel,
} from '@manafishrov/ui/text-input';
import { H1, Lead } from '@manafishrov/ui/typography';
import { createFileRoute } from '@tanstack/solid-router';

import * as m from '@/paraglide/messages';

const PopoverDocPage: Component = () => (
  <div class='space-y-8'>
    <div class='space-y-2'>
      <H1>Popover</H1>
      <Lead>{m.docs_component_popover_description()}</Lead>
    </div>

    <Popover>
      <PopoverTrigger
        asChild={(props) => (
          <Button variant='outline' {...props()}>
            Open Popover
          </Button>
        )}
      />
      <PopoverPositioner>
        <PopoverContent>
          <PopoverArrow />
          <PopoverHeader>
            <PopoverTitle>Dimensions</PopoverTitle>
            <PopoverDescription>Set the dimensions for the layer.</PopoverDescription>
          </PopoverHeader>
          <div class='gap-4 py-4 grid'>
            <TextInput>
              <TextInputLabel>Width</TextInputLabel>
              <TextInputControl>
                <TextInputInput value='100%' />
              </TextInputControl>
            </TextInput>
          </div>
          <PopoverCloseTrigger
            asChild={(props) => (
              <Button
                variant='ghost'
                size='icon'
                class='right-2 top-2 absolute'
                aria-label='Close'
                {...props()}
              >
                ✕
              </Button>
            )}
          />
        </PopoverContent>
      </PopoverPositioner>
    </Popover>
  </div>
);

export const Route = createFileRoute('/components-popover')({
  component: PopoverDocPage,
});
