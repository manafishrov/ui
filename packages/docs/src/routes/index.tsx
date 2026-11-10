import type { Component } from 'solid-js';

import { Link } from '@manafishrov/ui/link';
import { H1, H3, Lead } from '@manafishrov/ui/typography';
import { createFileRoute } from '@tanstack/solid-router';

import { components } from '@/componentCatalog';
import { FoundationPreview } from '@/components/FoundationPreview';
import * as m from '@/paraglide/messages';

const HomePage: Component = () => (
  <div class='space-y-12'>
    <div class='space-y-2'>
      <H1 class='font-branding'>{m.docs_title()}</H1>
      <Lead>{m.docs_description()}</Lead>
    </div>

    <FoundationPreview />

    <div class='space-y-4'>
      <H3 class='pb-0 border-none'>{m.docs_components_title()}</H3>
      <div class='gap-x-8 md:grid-cols-2 grid'>
        {components.map((component) => (
          <Link
            to={component.to}
            class='group gap-4 py-4 flex items-start justify-between border-b text-foreground outline-none hover:text-primary focus-visible:rounded-md focus-visible:ring-2 focus-visible:ring-ring'
          >
            <div class='space-y-1'>
              <p class='font-semibold'>{component.name}</p>
              <p class='text-sm leading-relaxed text-muted-foreground'>
                {m[component.descriptionKey]()}
              </p>
            </div>
            <span aria-hidden='true' class='text-muted-foreground group-hover:text-primary'>
              →
            </span>
          </Link>
        ))}
      </div>
    </div>
  </div>
);

export const Route = createFileRoute('/')({
  component: HomePage,
});
