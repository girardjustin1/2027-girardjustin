import type { CaseStudy } from '@/components/case-study/case-study';

/**
 * PLACEHOLDER case study. The text says what each section should hold; replace it with a real
 * project once Justin picks one. Flow mirrors rachelchen.tech: overview → problem → exploration →
 * decisions → solution → design × code → reflection.
 */
const tint = {
  green: 'linear-gradient(135deg, #e7f7ef, #c9eedb)',
  violet: 'linear-gradient(135deg, #efeafd, #ddd3fb)',
  amber: 'linear-gradient(135deg, #fdf1dc, #fbe0b0)',
  slate: 'linear-gradient(135deg, #eef1f4, #dde3ea)',
};

export const SAMPLE_CASE_STUDY: CaseStudy = {
  project: 'Project name',
  title: 'One line on what you designed and for whom',
  meta: [
    { label: 'Collaborators', values: ['Name, Role', 'Name, Role'] },
    { label: 'Timeline', values: ['Month – Month 2026'] },
    { label: 'Scope', values: ['Product Design', 'Design Systems'] },
  ],
  sections: [
    {
      id: 'overview',
      label: 'Overview',
      blocks: [
        { type: 'heading', text: 'What the product is, in one sentence…' },
        {
          type: 'paragraph',
          text: 'Two or three sentences of context: who uses it, what it does for them, and why it matters to the business.',
        },
        {
          type: 'figureRow',
          figures: [
            { caption: 'Key use case 1', background: tint.amber, aspect: '4 / 3' },
            { caption: 'Key use case 2', background: tint.green, aspect: '4 / 3' },
            { caption: 'Key use case 3', background: tint.violet, aspect: '4 / 3' },
          ],
        },
        { type: 'heading', text: '…and the problem that came with it.' },
        {
          type: 'paragraph',
          text: 'Name the tension in plain words. End with the challenge you were handed.',
        },
        { type: 'figure', figure: { caption: 'Diagram of the challenge', background: tint.amber } },
      ],
    },
    {
      id: 'my-role',
      label: 'My role',
      blocks: [
        { type: 'heading', text: 'So my role was to…' },
        {
          type: 'paragraph',
          text: 'What you owned end to end, who you worked with, and what you shipped. Keep it to facts from the master profile.',
        },
        { type: 'figure', figure: { caption: 'Your part of the system, at a glance', background: tint.violet } },
      ],
    },
    {
      id: 'problem',
      label: 'Problem',
      blocks: [
        { type: 'heading', text: 'The experience was broken.' },
        {
          type: 'paragraph',
          text: 'Show the before state. One screenshot or recording with a caption that says what goes wrong.',
        },
        { type: 'figure', figure: { caption: 'Before: where users got stuck', background: tint.amber } },
      ],
    },
    {
      id: 'exploration',
      label: 'Exploration',
      blocks: [
        { type: 'heading', text: 'I explored a few directions.' },
        {
          type: 'options',
          items: [
            {
              title: 'Option A',
              text: 'What it was, and the trade-off that ruled it in or out.',
              figure: { background: tint.slate, aspect: '16 / 10' },
            },
            {
              title: 'Option B',
              text: 'What it was, and the trade-off that ruled it in or out.',
              figure: { background: tint.slate, aspect: '16 / 10' },
            },
            {
              title: 'Option C',
              text: 'What it was, and the trade-off that ruled it in or out.',
              figure: { background: tint.slate, aspect: '16 / 10' },
            },
          ],
        },
      ],
    },
    {
      id: 'decisions',
      label: 'Decisions',
      blocks: [
        { type: 'heading', text: 'Key interaction decisions' },
        {
          type: 'decision',
          title: 'Decision 1: name the call you made',
          text: 'Instead of X, I chose Y, because Z.',
          figure: { caption: 'Before → after', background: tint.green, aspect: '16 / 7' },
        },
        {
          type: 'decision',
          title: 'Decision 2: name the call you made',
          text: 'Instead of X, I chose Y, because Z.',
          figure: { caption: 'Before → after', background: tint.green, aspect: '16 / 7' },
        },
      ],
    },
    {
      id: 'solution',
      label: 'Solution',
      blocks: [
        { type: 'heading', text: 'What shipped' },
        { type: 'paragraph', text: 'Walk through the final flow in numbered parts, one figure each.' },
        { type: 'figure', figure: { caption: '01 / First part of the flow', background: tint.violet } },
        { type: 'figure', figure: { caption: '02 / Second part of the flow', background: tint.violet } },
        { type: 'figure', figure: { caption: '03 / Third part of the flow', background: tint.violet } },
      ],
    },
    {
      id: 'design-code',
      label: 'Design × Code',
      blocks: [
        { type: 'heading', text: 'Building it in code changed the design' },
        { type: 'subheading', text: 'Designing with real constraints' },
        {
          type: 'paragraph',
          text: 'Where working in Storybook, React or the real codebase changed a decision. Your strongest angle.',
        },
        { type: 'figure', figure: { caption: 'Component or token work in Storybook', background: tint.slate } },
      ],
    },
    {
      id: 'reflection',
      label: 'Reflection',
      blocks: [
        {
          type: 'reflections',
          items: [
            { title: 'Lesson one', text: 'One sentence on what you would carry into the next project.' },
            { title: 'Lesson two', text: 'One sentence on what you would carry into the next project.' },
          ],
        },
      ],
    },
  ],
};
