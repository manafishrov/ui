import type { Component } from 'solid-js';

import { Button } from '@manafishrov/ui/button';
import {
  Sheet,
  SheetTrigger,
  SheetCloseTrigger,
  SheetOverlay,
  SheetPositioner,
  SheetContent,
  SheetCloseButton,
  SheetHeader,
  SheetFooter,
  SheetTitle,
  SheetDescription,
} from '@manafishrov/ui/sheet';
import {
  TextInput,
  TextInputControl,
  TextInputInput,
  TextInputLabel,
} from '@manafishrov/ui/text-input';
import { H1, Lead } from '@manafishrov/ui/typography';
import { createFileRoute } from '@tanstack/solid-router';

import * as m from '@/paraglide/messages';

const SheetExampleContent: Component = () => (
  <SheetContent>
    <SheetHeader>
      <SheetTitle>Edit profile</SheetTitle>
      <SheetDescription>
        Make changes to your profile here. Click save when you're done.
      </SheetDescription>
    </SheetHeader>
    <div class='gap-4 py-4 grid'>
      <TextInput>
        <TextInputLabel>Name</TextInputLabel>
        <TextInputControl>
          <TextInputInput value='Pedro Duarte' />
        </TextInputControl>
      </TextInput>
    </div>
    <SheetFooter>
      <SheetCloseTrigger
        asChild={(props) => (
          <Button variant='outline' {...props()}>
            Cancel
          </Button>
        )}
      />
      <Button type='submit'>Save changes</Button>
    </SheetFooter>
    <SheetCloseButton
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
  </SheetContent>
);

const SheetExample: Component = () => (
  <Sheet>
    <SheetTrigger
      asChild={(props) => (
        <Button variant='outline' {...props()}>
          Open Sheet
        </Button>
      )}
    />
    <SheetOverlay />
    <SheetPositioner side='right'>
      <SheetExampleContent />
    </SheetPositioner>
  </Sheet>
);
const SheetDocPage: Component = () => (
  <div class='space-y-8'>
    <div class='space-y-2'>
      <H1>Sheet</H1>
      <Lead>{m.docs_component_sheet_description()}</Lead>
    </div>

    <SheetExample />
  </div>
);

export const Route = createFileRoute('/components-sheet')({
  component: SheetDocPage,
});
