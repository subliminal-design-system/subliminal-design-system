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
 * The homepage mosaic, composed like an abstract grid painting: live SDS components in tiles of
 * very different sizes, locked together on one grid, with plain blocks of token colour in between.
 * Each tile's place on the grid comes from its `area` class in home.css (the site's CSP blocks
 * style="" attributes, so placement can't be inline).
 *
 * The grid is wider than the page. Tiles marked `edge` sit outside the middle and run off both
 * sides, where the page CSS fades them out; they're decoration, so they're hidden from assistive
 * tech, taken out of the tab order, and dropped on small screens.
 *
 * Every component here is rendered on the server too, so none may set an inline `style`
 * (ProgressBar and Slider do, so they're left out).
 */

interface TileProps {
  area: string;
  title: string;
  edge?: boolean;
  centered?: boolean;
  children: ReactNode;
}

function Tile({ area, title, edge, centered, children }: TileProps) {
  const className = [
    'mosaic__tile',
    `mosaic__area--${area}`,
    edge && 'mosaic__edge',
    centered && 'mosaic__tile--centered',
  ]
    .filter(Boolean)
    .join(' ');
  return edge ? (
    <div className={className} aria-hidden="true" inert>
      {children}
    </div>
  ) : (
    <section className={className} aria-label={title}>
      {children}
    </section>
  );
}

type BlockTone = 'primary' | 'secondary' | 'warning' | 'informative' | 'offset' | 'subtle';

/** A plain block of token colour, the painting's solid rectangles. */
function Block({ area, tone, edge }: { area: string; tone: BlockTone; edge?: boolean }) {
  const className = `mosaic__block mosaic__block--${tone} mosaic__area--${area}${edge ? ' mosaic__edge' : ''}`;
  return <div className={className} aria-hidden="true" />;
}

// ─── Middle tiles ────────────────────────────────────────────────────────────

function Accent() {
  return (
    <section className="mosaic__feature mosaic__area--accent" aria-label="Primary accent token">
      <p className="mosaic__feature-eyebrow sds-text--subtitle-small">Accents / Solid / Primary</p>
      <p className="mosaic__feature-glyph" aria-hidden="true">
        Aa
      </p>
      <p className="mosaic__feature-copy sds-text--content-small">
        One token. Every button, link and focus ring follows it.
      </p>
    </section>
  );
}

function SignIn() {
  return (
    <Tile area="sign-in" title="Sign-in form">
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
    <div className="mosaic__bare mosaic__area--published">
      <Notification
        status="success"
        title="Theme published"
        description="Midnight is live across 42 components."
      />
    </div>
  );
}

function Range() {
  return (
    <Tile area="range" title="Button group and tags">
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
      </div>
    </Tile>
  );
}

function Team() {
  return (
    <Tile area="team" title="Avatars and status" centered>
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

function Preferences() {
  return (
    <Tile area="preferences" title="Toggles">
      <p className="mosaic__eyebrow sds-text--subtitle-small">Preferences</p>
      <Toggle label="Follow system mode" defaultChecked />
      <Toggle label="Reduce motion" />
      <Toggle label="High-contrast focus rings" defaultChecked />
    </Tile>
  );
}

function Layers() {
  return (
    <Tile area="layers" title="Tabs">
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
    <Tile area="rating" title="Rating" centered>
      <RatingInput label="Rate this theme" defaultValue={4} />
    </Tile>
  );
}

function Search() {
  return (
    <Tile area="search" title="Search and breadcrumbs">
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
    <Tile area="spacing" title="Stepper" centered>
      <div className="mosaic__row mosaic__row--between">
        <span className="mosaic__eyebrow sds-text--subtitle-small">{value * 4}px grid</span>
        <Stepper value={value} onChange={setValue} min={1} max={8} aria-label="Base spacing" />
      </div>
    </Tile>
  );
}

function Mode() {
  return (
    <Tile area="mode" title="Radio group">
      <RadioGroup label="Color mode" defaultValue="system">
        <Radio label="Light" value="light" />
        <Radio label="Dark" value="dark" />
        <Radio label="Match system" value="system" />
      </RadioGroup>
    </Tile>
  );
}

function Loading() {
  return (
    <Tile area="loading" title="Progress" centered>
      <ProgressCircle value={72} size="medium" aria-label="Token build progress" />
    </Tile>
  );
}

// ─── Edge tiles (decorative, faded) ──────────────────────────────────────────

function EdgeTiles() {
  return (
    <>
      <Tile area="faq" title="Accordion" edge>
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
      <Tile area="build" title="Progress" edge>
        <div className="mosaic__row">
          <ProgressCircle value={72} size="small" aria-label="Token build progress" />
          <p className="mosaic__eyebrow sds-text--subtitle-small">318 of 442 variables</p>
        </div>
      </Tile>
      <Tile area="checklist" title="Checkboxes" edge>
        <p className="mosaic__eyebrow sds-text--subtitle-small">Components to theme</p>
        <Checkbox label="Buttons" value="buttons" defaultChecked />
        <Checkbox label="Fields" value="fields" defaultChecked />
        <Checkbox label="Navigation" value="navigation" />
      </Tile>
      <Tile area="pages" title="Pagination" edge centered>
        <Pagination count={12} defaultValue={3} aria-label="Theme pages" />
      </Tile>
      <Tile area="theme-name" title="Text field" edge>
        <TextField label="Theme name" defaultValue="Midnight" />
      </Tile>
      <Tile area="brand" title="Select" edge>
        <SelectField
          label="Brand theme"
          defaultValue="midnight"
          options={[
            { value: 'midnight', label: 'Midnight' },
            { value: 'daybreak', label: 'Daybreak' },
          ]}
        />
      </Tile>
      <Tile area="install" title="Code" edge>
        <p className="mosaic__eyebrow sds-text--subtitle-small">Install</p>
        <Code>npm i @subliminal-ds/react</Code>
      </Tile>
      <div className="mosaic__bare mosaic__area--contrast mosaic__edge" aria-hidden="true" inert>
        <Notification
          status="warning"
          title="Contrast check"
          description="Two hover states fall below 4.5:1."
        />
      </div>
      <Tile area="notes" title="Text area" edge>
        <TextArea
          label="Release notes"
          defaultValue="Softer focus rings and a warmer neutral ramp."
        />
      </Tile>
      <Tile area="docs" title="Links" edge>
        <p className="mosaic__eyebrow sds-text--subtitle-small">Read the docs</p>
        <Link href="#">Token architecture</Link>
        <Link href="#">Theming with Figma</Link>
      </Tile>
      <Tile area="toggle" title="Toggle" edge centered>
        <Toggle label="Dark mode" defaultChecked />
      </Tile>
      <Tile area="tags" title="Tags" edge centered>
        <div className="mosaic__row">
          <Tag label="MIT" status="neutral" fillStyle="hollow" />
          <Tag label="v0.1" status="primary" />
        </div>
      </Tile>

      <Block area="b1" tone="offset" edge />
      <Block area="b2" tone="warning" edge />
      <Block area="b3" tone="secondary" edge />
      <Block area="b4" tone="subtle" edge />
      <Block area="b5" tone="primary" edge />
      <Block area="b6" tone="informative" edge />
      <Block area="b7" tone="warning" edge />
      <Block area="b8" tone="offset" edge />
      <Block area="b9" tone="secondary" edge />
      <Block area="b10" tone="subtle" edge />
    </>
  );
}

export default function ComponentMosaic() {
  return (
    <div className="mosaic">
      <Published />
      <SignIn />
      <Rating />
      <Accent />
      <Layers />
      <Range />
      <Team />
      <Preferences />
      <Search />
      <Spacing />
      <Loading />
      <Mode />
      <Block area="m1" tone="warning" />
      <Block area="m2" tone="secondary" />
      <EdgeTiles />
    </div>
  );
}
