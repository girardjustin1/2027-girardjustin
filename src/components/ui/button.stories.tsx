import preview from '../../../.storybook/preview';

import { Button } from './button';

const meta = preview.meta({
  title: 'Shared Parts/UI/Button',
  component: Button,
  args: {
    children: 'Button',
  },
  argTypes: {
    variant: {
      control: 'select',
      options: ['default', 'secondary', 'outline', 'ghost', 'destructive', 'link'],
    },
    size: {
      control: 'select',
      options: ['default', 'xs', 'sm', 'lg'],
    },
  },
});

export const Default = meta.story();

export const Secondary = meta.story({ args: { variant: 'secondary' } });

export const Outline = meta.story({ args: { variant: 'outline' } });

export const Ghost = meta.story({ args: { variant: 'ghost' } });

export const Destructive = meta.story({ args: { variant: 'destructive' } });

export const Link = meta.story({ args: { variant: 'link' } });

export const AllVariants = meta.story({
  render: (args) => (
    <div className="flex flex-wrap items-center gap-3">
      <Button {...args}>Default</Button>
      <Button {...args} variant="secondary">Secondary</Button>
      <Button {...args} variant="outline">Outline</Button>
      <Button {...args} variant="ghost">Ghost</Button>
      <Button {...args} variant="destructive">Destructive</Button>
      <Button {...args} variant="link">Link</Button>
    </div>
  ),
});
