// @vitest-environment node
//
// Server rendering, as in Next.js, Astro or Remix: there is no `window` or `document`. Each
// component must render to HTML without touching them, and leave popups for the browser.
import { renderToString } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import {
  Button,
  Combobox,
  DatePicker,
  Drawer,
  Modal,
  ModeProvider,
  Popover,
  TimePicker,
  ToastProvider,
  Tooltip,
} from './lib';

const cases = {
  Tooltip: (
    <Tooltip content="Help">
      <Button label="Trigger" />
    </Tooltip>
  ),
  Popover: (
    <Popover title="Title" description="Description">
      <Button label="Trigger" />
    </Popover>
  ),
  Combobox: <Combobox label="Fruit" options={[{ value: 'apple', label: 'Apple' }]} />,
  DatePicker: <DatePicker label="Date" />,
  TimePicker: <TimePicker label="Time" />,
  Modal: <Modal open={false} onClose={() => {}} title="Modal" />,
  Drawer: <Drawer open={false} onClose={() => {}} title="Drawer" />,
  ToastProvider: (
    <ToastProvider>
      <Button label="Child" />
    </ToastProvider>
  ),
  ModeProvider: (
    <ModeProvider>
      <Button label="Child" />
    </ModeProvider>
  ),
};

describe('server rendering', () => {
  it('runs without a document', () => {
    expect(typeof document).toBe('undefined');
  });

  it.each(Object.entries(cases))('renders %s', (_, element) => {
    expect(() => renderToString(element)).not.toThrow();
  });
});
