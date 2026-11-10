import type { Component } from 'solid-js';

import { Button } from '@manafishrov/ui/button';
import {
  Dialog,
  DialogTrigger,
  DialogCloseTrigger,
  DialogOverlay,
  DialogPositioner,
  DialogContent,
  DialogCloseButton,
  DialogHeader,
  DialogFooter,
  DialogTitle,
  DialogDescription,
} from '@manafishrov/ui/dialog';
import {
  TextInput,
  TextInputControl,
  TextInputInput,
  TextInputLabel,
} from '@manafishrov/ui/text-input';
import { H1, Lead } from '@manafishrov/ui/typography';
import { createFileRoute } from '@tanstack/solid-router';

import * as m from '@/paraglide/messages';

const dialogDocContent = (
  <div class='space-y-8'>
    <div class='space-y-2'>
      <H1>Dialog</H1>
      <Lead>{m.docs_component_dialog_description()}</Lead>
    </div>

    <Dialog>
      <DialogTrigger
        asChild={(props) => (
          <Button variant='outline' {...props()}>
            Edit Profile
          </Button>
        )}
      />
      <DialogOverlay />
      <DialogPositioner>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit profile</DialogTitle>
            <DialogDescription>
              Make changes to your profile here. Click save when you're done.
            </DialogDescription>
          </DialogHeader>
          <div class='gap-4 py-4 grid'>
            <TextInput>
              <TextInputLabel>Name</TextInputLabel>
              <TextInputControl>
                <TextInputInput value='Pedro Duarte' />
              </TextInputControl>
            </TextInput>
          </div>
          <DialogFooter>
            <DialogCloseTrigger
              asChild={(props) => (
                <Button variant='outline' {...props()}>
                  Cancel
                </Button>
              )}
            />
            <Button type='submit'>Save changes</Button>
          </DialogFooter>
          <DialogCloseButton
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
        </DialogContent>
      </DialogPositioner>
    </Dialog>
  </div>
);

const DialogDocPage: Component = () => dialogDocContent;

export const Route = createFileRoute('/components-dialog')({
  component: DialogDocPage,
});
