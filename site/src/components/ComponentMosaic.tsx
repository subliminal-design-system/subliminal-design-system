import { useState, type ReactNode } from 'react';
import {
  Accordion,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
  Avatar,
  Breadcrumbs,
  Button,
  ButtonGroup,
  Checkbox,
  Code,
  Link,
  Notification,
  Pagination,
  PasswordField,
  ProgressCircle,
  Radio,
  RadioGroup,
  RatingInput,
  SearchField,
  SelectField,
  StatusLight,
  Stepper,
  Tab,
  TabList,
  TabPanel,
  Tabs,
  Tag,
  TextArea,
  TextField,
  Toggle,
} from '@subliminal-ds/react';

/**
 * The homepage mosaic: live SDS components in tiles of different sizes, in nine staggered
 * columns. The middle three hold the most tiles and sit highest; the outer columns drop lower and
 * run off the page, where the page CSS fades them out. Those outer columns are decoration, so
 * they're hidden from assistive tech and taken out of the tab order, and dropped on small screens.
 *
 * Every component here is rendered on the server too, so none may set an inline `style`: the
 * site's CSP blocks style="" attributes (ProgressBar and Slider do, so they're left out).
 */

function Tile({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mosaic__tile" aria-label={title}>
      {children}
    </section>
  );
}

function SignIn() {
  return (
    <Tile title="Sign-in form">
      <p className="mosaic__eyebrow sds-text--subtitle-small">Welcome back</p>
      <TextField label="Email" type="email" defaultValue="ada@subliminal.design" />
      <PasswordField label="Password" defaultValue="tokens-all-the-way" />
      <Checkbox label="Keep me signed in" value="remember" defaultChecked />
      <Button label="Sign in" variant="primary" fillStyle="filled" size="medium" />
    </Tile>
  );
}

function Published() {
  return (
    <Tile title="Notification">
      <Notification
        status="success"
        title="Theme published"
        description="Midnight is live across 42 components."
      />
    </Tile>
  );
}

function Range() {
  return (
    <Tile title="Button group and tags">
      <ButtonGroup
        aria-label="Date range"
        size="small"
        defaultValue={['week']}
        items={[
          { value: 'day', label: 'Day' },
          { value: 'week', label: 'Week' },
          { value: 'month', label: 'Month' },
        ]}
      />
      <div className="mosaic__row">
        <Tag label="Tokens" status="primary" />
        <Tag label="Stable" status="success" />
        <Tag label="Beta" status="warning" fillStyle="hollow" />
        <Tag label="MIT" status="neutral" fillStyle="hollow" />
      </div>
    </Tile>
  );
}

function Preferences() {
  return (
    <Tile title="Toggles">
      <p className="mosaic__eyebrow sds-text--subtitle-small">Preferences</p>
      <Toggle label="Follow system mode" defaultChecked />
      <Toggle label="Reduce motion" />
      <Toggle label="High-contrast focus rings" defaultChecked />
    </Tile>
  );
}

function Team() {
  return (
    <Tile title="Avatars and status">
      <p className="mosaic__eyebrow sds-text--subtitle-small">Theme editors</p>
      <div className="mosaic__row">
        <StatusLight status="success" label="Online">
          <Avatar name="Ada Lovelace" size="medium" />
        </StatusLight>
        <StatusLight status="warning" label="Away">
          <Avatar name="Grace Hopper" size="medium" />
        </StatusLight>
        <StatusLight status="default" label="Offline">
          <Avatar name="Alan Turing" size="medium" />
        </StatusLight>
      </div>
    </Tile>
  );
}

function Layers() {
  return (
    <Tile title="Tabs">
      <Tabs defaultValue="brand">
        <TabList aria-label="Token layers">
          <Tab value="brand">Brand</Tab>
          <Tab value="mode">Color mode</Tab>
          <Tab value="component">Component</Tab>
        </TabList>
        <TabPanel value="brand">
          <p className="mosaic__copy sds-text--content-small">
            One palette per mode. Change a colour here and every state built on it follows.
          </p>
        </TabPanel>
        <TabPanel value="mode">
          <p className="mosaic__copy sds-text--content-small">
            Intent tokens for light and dark, composed from Brand colours and opacities.
          </p>
        </TabPanel>
        <TabPanel value="component">
          <p className="mosaic__copy sds-text--content-small">
            Optional overrides that restyle a single component without touching the palette.
          </p>
        </TabPanel>
      </Tabs>
    </Tile>
  );
}

function Rating() {
  return (
    <Tile title="Rating">
      <RatingInput label="Rate this theme" defaultValue={4} />
    </Tile>
  );
}

function Search() {
  return (
    <Tile title="Search and breadcrumbs">
      <Breadcrumbs
        items={[{ label: 'Themes', href: '#' }, { label: 'Midnight', href: '#' }, { label: 'Tokens' }]}
      />
      <SearchField label="Search tokens" placeholder="e.g. primary-hover" />
    </Tile>
  );
}

function Spacing() {
  const [value, setValue] = useState(4);
  return (
    <Tile title="Stepper">
      <p className="mosaic__eyebrow sds-text--subtitle-small">Base spacing</p>
      <div className="mosaic__row mosaic__row--between">
        <span className="mosaic__copy mosaic__copy--flush sds-text--content-small">
          {value * 4}px grid unit
        </span>
        <Stepper value={value} onChange={setValue} min={1} max={8} aria-label="Base spacing" />
      </div>
    </Tile>
  );
}

function Mode() {
  return (
    <Tile title="Radio group">
      <RadioGroup label="Color mode" defaultValue="system">
        <Radio label="Light" value="light" />
        <Radio label="Dark" value="dark" />
        <Radio label="Match system" value="system" />
      </RadioGroup>
    </Tile>
  );
}

function Faq() {
  return (
    <Tile title="Accordion">
      <Accordion defaultValue="cascade" size="small">
        <AccordionItem value="cascade">
          <AccordionTrigger>How do tokens cascade?</AccordionTrigger>
          <AccordionPanel>
            <p className="mosaic__copy mosaic__copy--flush sds-text--content-small">
              Brand feeds color modes, and color modes feed components.
            </p>
          </AccordionPanel>
        </AccordionItem>
        <AccordionItem value="figma">
          <AccordionTrigger>Does it sync with Figma?</AccordionTrigger>
          <AccordionPanel>
            <p className="mosaic__copy mosaic__copy--flush sds-text--content-small">
              Variables export straight into the token build.
            </p>
          </AccordionPanel>
        </AccordionItem>
      </Accordion>
    </Tile>
  );
}

function Build() {
  return (
    <Tile title="Progress">
      <div className="mosaic__row">
        <ProgressCircle value={72} size="medium" aria-label="Token build progress" />
        <div>
          <p className="mosaic__eyebrow sds-text--subtitle-small">Building tokens</p>
          <p className="mosaic__copy mosaic__copy--flush sds-text--content-small">
            318 of 442 variables
          </p>
        </div>
      </div>
    </Tile>
  );
}

function BrandSelect() {
  return (
    <Tile title="Select">
      <SelectField
        label="Brand theme"
        defaultValue="midnight"
        options={[
          { value: 'midnight', label: 'Midnight' },
          { value: 'daybreak', label: 'Daybreak' },
          { value: 'ember', label: 'Ember' },
        ]}
      />
    </Tile>
  );
}

function Install() {
  return (
    <Tile title="Code">
      <p className="mosaic__eyebrow sds-text--subtitle-small">Install</p>
      <Code>npm i @subliminal-ds/react</Code>
    </Tile>
  );
}

function Pages() {
  return (
    <Tile title="Pagination">
      <Pagination count={12} defaultValue={3} aria-label="Theme pages" />
    </Tile>
  );
}

function Feedback() {
  return (
    <Tile title="Text area">
      <TextArea label="Release notes" defaultValue="Softer focus rings and a warmer neutral ramp." />
    </Tile>
  );
}

function Checklist() {
  return (
    <Tile title="Checkboxes">
      <p className="mosaic__eyebrow sds-text--subtitle-small">Components to theme</p>
      <Checkbox label="Buttons" value="buttons" defaultChecked />
      <Checkbox label="Fields" value="fields" defaultChecked />
      <Checkbox label="Navigation" value="navigation" />
    </Tile>
  );
}

function Contrast() {
  return (
    <Tile title="Warning notification">
      <Notification
        status="warning"
        title="Contrast check"
        description="Two hover states fall below 4.5:1."
      />
    </Tile>
  );
}

function ThemeName() {
  return (
    <Tile title="Text field">
      <TextField label="Theme name" defaultValue="Midnight" />
    </Tile>
  );
}

function Docs() {
  return (
    <Tile title="Links">
      <p className="mosaic__eyebrow sds-text--subtitle-small">Read the docs</p>
      <Link href="#">Token architecture</Link>
      <Link href="#">Theming with Figma</Link>
    </Tile>
  );
}

function Column({ depth, edge, children }: { depth: number; edge?: boolean; children: ReactNode }) {
  const className = `mosaic__column mosaic__column--depth-${depth}${edge ? ' mosaic__column--edge' : ''}`;
  return edge ? (
    <div className={className} aria-hidden="true" inert>
      {children}
    </div>
  ) : (
    <div className={className}>{children}</div>
  );
}

export default function ComponentMosaic() {
  return (
    <div className="mosaic">
      <Column depth={4} edge>
        <ThemeName />
      </Column>
      <Column depth={3} edge>
        <Pages />
        <Checklist />
      </Column>
      <Column depth={2} edge>
        <Faq />
        <Build />
      </Column>
      <Column depth={1}>
        <Range />
        <SignIn />
        <Rating />
      </Column>
      <Column depth={0}>
        <Published />
        <Layers />
        <Team />
        <Spacing />
      </Column>
      <Column depth={1}>
        <Search />
        <Preferences />
        <Mode />
      </Column>
      <Column depth={2} edge>
        <BrandSelect />
        <Install />
      </Column>
      <Column depth={3} edge>
        <Contrast />
        <Feedback />
      </Column>
      <Column depth={4} edge>
        <Docs />
      </Column>
    </div>
  );
}
