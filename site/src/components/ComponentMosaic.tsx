import { useState, useSyncExternalStore, type ReactNode } from 'react';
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
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeaderCell,
  TableRow,
  Tabs,
  Tag,
  TextArea,
  TextField,
  Toggle,
} from '@subliminal-ds/react';

/**
 * The homepage mosaic: realistic product cards built from live SDS components, set in stacks of
 * different widths so the composition reads as a mosaic rather than a grid. Each card has a
 * header (title and a one-line description), a body of believable data, and usually a footer
 * action. The middle three stacks are balanced to about the same height, and their last cards
 * stretch the few pixels left so they end on one line. Edge stacks keep their natural height.
 *
 * The mosaic is wider than the page. Stacks marked `edge` sit outside the middle three and run off
 * both sides, where the page CSS fades them out; they're decoration, so they're hidden from
 * assistive tech and taken out of the tab order. Below 76rem the whole mosaic is scaled down to a
 * preview and made inert (see `useCompact`).
 *
 * Every component here is rendered on the server too, so none may set an inline `style`: the
 * site's CSP blocks style="" attributes (ProgressBar and Slider do, so they're left out).
 */

// ─── Building blocks ─────────────────────────────────────────────────────────

interface CardProps {
  title: string;
  description?: string;
  footer?: ReactNode;
  children?: ReactNode;
}

function Card({ title, description, footer, children }: CardProps) {
  return (
    <section className="mosaic__card" aria-label={title}>
      <header className="mosaic__card-header">
        <h3 className="mosaic__card-title sds-text--subtitle-medium">{title}</h3>
        {description && (
          <p className="mosaic__card-description sds-text--content-small">{description}</p>
        )}
      </header>
      {children && <div className="mosaic__card-body">{children}</div>}
      {footer && <footer className="mosaic__card-footer">{footer}</footer>}
    </section>
  );
}

interface StackProps {
  edge?: boolean;
  /** How far the stack starts below the middle ones: 0 (middle) to 3 (outermost). */
  depth?: number;
  children: ReactNode;
}

function Stack({ edge, depth = 0, children }: StackProps) {
  const className = `mosaic__stack mosaic__stack--depth-${depth}${edge ? ' mosaic__edge' : ''}`;
  return edge ? (
    <div className={className} aria-hidden="true" inert>
      {children}
    </div>
  ) : (
    <div className={className}>{children}</div>
  );
}

/** Two cards side by side inside one stack. */
function Pair({ children }: { children: ReactNode }) {
  return <div className="mosaic__pair">{children}</div>;
}

/** A label/detail row, the way a settings or detail list shows it, with an optional end slot. */
function Row({ label, detail, children }: { label: string; detail?: string; children?: ReactNode }) {
  return (
    <div className="mosaic__list-row">
      <div className="mosaic__list-text">
        <span className="mosaic__list-label sds-text--content-small">{label}</span>
        {detail && <span className="mosaic__list-detail sds-text--content-xsmall">{detail}</span>}
      </div>
      {children}
    </div>
  );
}

type SwatchToken =
  | 'accents-solid-primary'
  | 'accents-solid-primary-weak'
  | 'accents-solid-secondary'
  | 'status-success-content-default'
  | 'status-warning-content-default'
  | 'status-error-content-default'
  | 'status-informative-content-default'
  | 'neutral-background-offset';

/** A token's path, the way Figma shows it: `status-warning-content-default` → "status / warning / …". */
const tokenPath = (token: string) => token.split('-').join(' / ');

function SwatchRow({ token, name }: { token: SwatchToken; name: string }) {
  return (
    <Row label={name} detail={tokenPath(token)}>
      <span className={`mosaic__chip mosaic__swatch--${token}`} />
    </Row>
  );
}

// ─── Middle cards ────────────────────────────────────────────────────────────

function Published() {
  return (
    <div className="mosaic__bare">
      <Notification
        status="success"
        title="Theme published"
        description="Midnight is live across 42 components."
      />
    </div>
  );
}

function CreateAccount() {
  return (
    <Card
      title="Create your account"
      description="Start a theme from the default tokens."
      footer={
        <>
          <Button label="Create account" variant="primary" fillStyle="filled" size="medium" />
          <p className="mosaic__note sds-text--content-small">
            Already have one? <Link href="#">Sign in</Link>
          </p>
        </>
      }
    >
      <TextField label="Name" defaultValue="Ada Lovelace" />
      <TextField label="Email" type="email" defaultValue="ada@subliminal.design" />
      <PasswordField label="Password" defaultValue="tokens-all-the-way" />
      <Checkbox label="Email me release notes" value="release-notes" defaultChecked />
    </Card>
  );
}

function Feedback() {
  return (
    <Card
      title="Rate this release"
      description="v0.1.0 · Component token overrides"
      footer={<Button label="Send feedback" variant="secondary" fillStyle="hollow" size="medium" />}
    >
      <RatingInput label="Your rating" defaultValue={4} />
      <TextArea
        label="What should we improve?"
        defaultValue="Opacity overrides per component would be great."
      />
      <Checkbox label="You can contact me about this" value="contact" />
    </Card>
  );
}

function TitleType() {
  return (
    <section className="mosaic__feature" aria-label="Title font on the primary accent">
      <p className="mosaic__feature-eyebrow sds-text--subtitle-small">Typography / Title</p>
      <p className="mosaic__feature-glyph sds-text--title-huge" aria-hidden="true">
        Aa
      </p>
      <p className="mosaic__feature-copy sds-text--content-small">Manrope · 600</p>
    </section>
  );
}

function Palette() {
  return (
    <Card title="Brand palette" description="Midnight · light mode">
      <SwatchRow token="accents-solid-primary" name="Primary" />
      <SwatchRow token="accents-solid-secondary" name="Secondary" />
      <SwatchRow token="status-warning-content-default" name="Warning" />
    </Card>
  );
}

const LAYER_TOKENS: Record<string, { token: SwatchToken; name: string }[]> = {
  brand: [
    { token: 'accents-solid-primary', name: 'Indigo 600' },
    { token: 'accents-solid-primary-weak', name: 'Indigo 100' },
    { token: 'accents-solid-secondary', name: 'Steel 975' },
    { token: 'status-warning-content-default', name: 'Amber 700' },
  ],
  mode: [
    { token: 'status-success-content-default', name: 'Success content' },
    { token: 'status-error-content-default', name: 'Error content' },
    { token: 'neutral-background-offset', name: 'Background offset' },
    { token: 'accents-solid-primary', name: 'Interactive primary' },
  ],
  component: [
    { token: 'accents-solid-primary', name: 'Checkbox indicator' },
    { token: 'status-informative-content-default', name: 'Link default' },
    { token: 'accents-solid-secondary', name: 'Tooltip background' },
    { token: 'accents-solid-primary-weak', name: 'Toggle track' },
  ],
};

function Layers() {
  return (
    <Card title="Token layers" description="Each layer builds on the one before it.">
      <Tabs defaultValue="brand">
        <TabList aria-label="Token layers">
          <Tab value="brand">Brand</Tab>
          <Tab value="mode">Color mode</Tab>
          <Tab value="component">Component</Tab>
        </TabList>
        {Object.entries(LAYER_TOKENS).map(([layer, rows]) => (
          <TabPanel key={layer} value={layer}>
            <div className="mosaic__list mosaic__list--panel">
              {rows.map((row) => (
                <SwatchRow key={row.name} token={row.token} name={row.name} />
              ))}
            </div>
          </TabPanel>
        ))}
      </Tabs>
    </Card>
  );
}

/** Token reads per day, Mon–Sun, as a percentage of the week's peak (each has a bar class). */
const USAGE = [40, 60, 50, 70, 100, 60, 30];

function Usage() {
  return (
    <Card
      title="Token reads"
      description="Lookups from apps using Midnight"
      footer={<Link href="#">View full report</Link>}
    >
      <div className="mosaic__row mosaic__row--between">
        <p className="mosaic__stat">
          <span className="sds-text--title-medium">12,480</span>
          <Tag label="+18%" status="success" />
        </p>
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
      </div>
      <div className="mosaic__chart" aria-hidden="true">
        {USAGE.map((value, i) => (
          <div key={i} className="mosaic__bar-column">
            <span className={`mosaic__bar mosaic__bar--${value}`} />
            <span className="mosaic__bar-label sds-text--content-xsmall">{'MTWTFSS'[i]}</span>
          </div>
        ))}
      </div>
    </Card>
  );
}

function TokenSearch() {
  return (
    <Card title="Find a token" description="Search 442 variables across every layer.">
      <Breadcrumbs
        items={[{ label: 'Themes', href: '#' }, { label: 'Midnight', href: '#' }, { label: 'Tokens' }]}
      />
      <SearchField label="Search tokens" defaultValue="primary" />
      <div className="mosaic__list">
        <SwatchRow token="accents-solid-primary" name="Primary" />
        <SwatchRow token="accents-solid-primary-weak" name="Primary weak" />
      </div>
    </Card>
  );
}

const EDITORS = [
  { name: 'Ada Lovelace', email: 'ada@subliminal.design', role: 'Owner', status: 'success' },
  { name: 'Grace Hopper', email: 'grace@subliminal.design', role: 'Editor', status: 'warning' },
  { name: 'Alan Turing', email: 'alan@subliminal.design', role: 'Viewer', status: 'default' },
] as const;

const STATUS_LABEL = { success: 'Online', warning: 'Away', default: 'Offline' } as const;

function Team() {
  return (
    <Card
      title="Theme editors"
      description="People who can publish Midnight."
      footer={<Button label="Invite editor" variant="secondary" fillStyle="hollow" size="medium" />}
    >
      <div className="mosaic__list">
        {EDITORS.map((editor) => (
          <div key={editor.name} className="mosaic__list-row">
            <StatusLight status={editor.status} label={STATUS_LABEL[editor.status]}>
              <Avatar name={editor.name} size="small" />
            </StatusLight>
            <div className="mosaic__list-text">
              <span className="mosaic__list-label sds-text--content-small">{editor.name}</span>
              <span className="mosaic__list-detail sds-text--content-xsmall">{editor.email}</span>
            </div>
            <Tag label={editor.role} status={editor.role === 'Owner' ? 'primary' : 'neutral'} />
          </div>
        ))}
      </div>
    </Card>
  );
}

function Alerts() {
  return (
    <Card
      title="Notifications"
      description="Choose what you hear about."
      footer={<Button label="Save preferences" variant="primary" fillStyle="filled" size="medium" />}
    >
      <Toggle label="Publish alerts" description="When a theme goes live." defaultChecked />
      <Toggle label="Contrast warnings" description="When a pair drops below 4.5:1." defaultChecked />
      <Toggle label="Weekly digest" description="Token reads and new releases." />
    </Card>
  );
}

function Appearance() {
  const [spacing, setSpacing] = useState(4);
  return (
    <Card title="Appearance" description="Applies to the theme preview only.">
      <RadioGroup
        label={<span className="mosaic__group-label sds-text--subtitle-small">Color mode</span>}
        defaultValue="system"
      >
        <Radio label="Light" value="light" />
        <Radio label="Dark" value="dark" />
        <Radio label="Match system" value="system" />
      </RadioGroup>
      <Row label="Base spacing" detail={`${spacing * 4}px grid`}>
        <Stepper value={spacing} onChange={setSpacing} min={1} max={8} aria-label="Base spacing" />
      </Row>
    </Card>
  );
}

// ─── Edge cards (decorative, faded) ──────────────────────────────────────────

function Faq() {
  return (
    <Card title="Questions" description="About tokens and theming.">
      <Accordion defaultValue="cascade" size="small">
        <AccordionItem value="cascade">
          <AccordionTrigger>How do tokens cascade?</AccordionTrigger>
          <AccordionPanel>
            <p className="mosaic__copy sds-text--content-small">
              Brand feeds color modes, and color modes feed components.
            </p>
          </AccordionPanel>
        </AccordionItem>
        <AccordionItem value="figma">
          <AccordionTrigger>Does it sync with Figma?</AccordionTrigger>
          <AccordionPanel>
            <p className="mosaic__copy sds-text--content-small">
              Variables export straight into the token build.
            </p>
          </AccordionPanel>
        </AccordionItem>
      </Accordion>
    </Card>
  );
}

function Coverage() {
  return (
    <Card title="Theme coverage" description="318 of 442 variables set.">
      <div className="mosaic__row">
        <ProgressCircle value={72} size="large" aria-label="Theme coverage" />
        <div className="mosaic__list-text">
          <span className="sds-text--title-small">72%</span>
          <span className="mosaic__list-detail sds-text--content-xsmall">124 still on defaults</span>
        </div>
      </div>
      <Checkbox label="Buttons" description="All 24 states" value="buttons" defaultChecked />
      <Checkbox label="Fields" description="18 of 20 states" value="fields" defaultChecked />
      <Checkbox label="Navigation" description="Not started" value="navigation" />
    </Card>
  );
}

const RELEASES = [
  { version: '0.1.0', date: 'Dec 7', status: 'Latest' },
  { version: '0.0.9', date: 'Nov 28', status: 'Stable' },
  { version: '0.0.8', date: 'Nov 14', status: 'Stable' },
  { version: '0.0.7', date: 'Oct 30', status: 'Retired' },
];

function Releases() {
  return (
    <Card
      title="Releases"
      description="@subliminal-ds/react on npm"
      footer={<Pagination count={6} defaultValue={1} variant="compact" aria-label="Release pages" />}
    >
      <Table size="small" aria-label="Releases">
        <TableHead>
          <TableRow>
            <TableHeaderCell>Version</TableHeaderCell>
            <TableHeaderCell>Date</TableHeaderCell>
            <TableHeaderCell align="end">Status</TableHeaderCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {RELEASES.map((release) => (
            <TableRow key={release.version}>
              <TableCell type="code" rowHeader>
                {release.version}
              </TableCell>
              <TableCell>{release.date}</TableCell>
              <TableCell type="status" align="end">
                <Tag
                  label={release.status}
                  status={release.status === 'Latest' ? 'success' : 'neutral'}
                  fillStyle={release.status === 'Retired' ? 'hollow' : 'filled'}
                />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Card>
  );
}

function Install() {
  return (
    <Card title="Install" description="React 19 and up." footer={<Link href="#">Read the docs</Link>}>
      <Code>npm i @subliminal-ds/react</Code>
    </Card>
  );
}

function TypeCard({ family, font }: { family: 'content' | 'code'; font: string }) {
  return (
    <Card title={font} description={tokenPath(`typography-font-family-${family}`)}>
      <p
        className={`mosaic__glyph sds-text--title-huge mosaic__glyph--${family}`}
        aria-hidden="true"
      >
        Aa
      </p>
      <p className={`mosaic__pangram sds-text--content-large mosaic__glyph--${family}`}>
        Sphinx of black quartz, judge my vow.
      </p>
    </Card>
  );
}

function StatusPalette() {
  return (
    <Card title="Status colors" description="Shared by every component.">
      <SwatchRow token="status-success-content-default" name="Success" />
      <SwatchRow token="status-warning-content-default" name="Warning" />
      <SwatchRow token="status-error-content-default" name="Error" />
      <SwatchRow token="status-informative-content-default" name="Informative" />
    </Card>
  );
}

function ThemeSettings() {
  return (
    <Card
      title="Theme settings"
      description="Name and base for this theme."
      footer={<Button label="Save theme" variant="primary" fillStyle="filled" size="medium" />}
    >
      <TextField label="Theme name" defaultValue="Midnight" />
      <SelectField
        label="Start from"
        defaultValue="sds"
        options={[
          { value: 'sds', label: 'SDS default' },
          { value: 'daybreak', label: 'Daybreak' },
        ]}
      />
      <Toggle label="Generate dark mode" defaultChecked />
    </Card>
  );
}

function Contrast() {
  return (
    <div className="mosaic__bare">
      <Notification
        status="warning"
        title="Contrast check"
        description="Two hover states fall below 4.5:1."
      />
    </div>
  );
}

function ReleaseNotes() {
  return (
    <Card
      title="Release notes"
      description="Shown to everyone using Midnight."
      footer={
        <div className="mosaic__row">
          <Button label="Publish" variant="primary" fillStyle="filled" size="small" />
          <Button label="Save draft" variant="secondary" fillStyle="hollow" size="small" />
        </div>
      }
    >
      <TextArea
        label="What changed"
        defaultValue="Softer focus rings, a warmer neutral ramp and new hover states for links."
      />
    </Card>
  );
}

function Radii() {
  return (
    <Card title="Corner radius" description="Small to cards, one scale.">
      <div className="mosaic__radii">
        <span className="mosaic__radius mosaic__radius--small" />
        <span className="mosaic__radius mosaic__radius--large" />
        <span className="mosaic__radius mosaic__radius--cards" />
      </div>
      <Row label="Small" detail="radius / small · 0.625rem" />
      <Row label="Large" detail="radius / large · 1rem" />
      <Row label="Cards small" detail="radius / cards / small · 1.5rem" />
    </Card>
  );
}

function FigmaSync() {
  return (
    <div className="mosaic__bare">
      <Notification
        status="informational"
        title="Figma sync complete"
        description="12 variables changed in Midnight."
      />
    </div>
  );
}

const ACTIVITY = [
  { name: 'Grace Hopper', action: 'changed Primary hover', time: '2m' },
  { name: 'Ada Lovelace', action: 'published Midnight', time: '1h' },
  { name: 'Alan Turing', action: 'added a dark mode', time: '3h' },
  { name: 'Grace Hopper', action: 'renamed Steel 975', time: 'Yesterday' },
];

function Activity() {
  return (
    <Card title="Recent activity" description="Changes to Midnight this week.">
      <div className="mosaic__list">
        {ACTIVITY.map((item) => (
          <div key={item.action} className="mosaic__list-row">
            <Avatar name={item.name} size="small" />
            <div className="mosaic__list-text">
              <span className="mosaic__list-label sds-text--content-small">{item.name}</span>
              <span className="mosaic__list-detail sds-text--content-xsmall">{item.action}</span>
            </div>
            <span className="mosaic__list-detail sds-text--content-xsmall">{item.time}</span>
          </div>
        ))}
      </div>
    </Card>
  );
}

function Breakpoints() {
  return (
    <Card title="Breakpoints" description="Shared by layout and type scale.">
      <Row label="Mobile" detail="Up to 40rem" />
      <Row label="Tablet" detail="40rem to 64rem" />
      <Row label="Desktop" detail="64rem to 90rem" />
      <Row label="Wide" detail="90rem and up" />
    </Card>
  );
}

// ─── Mosaic ──────────────────────────────────────────────────────────────────

/** Below this width home.css scales the whole mosaic down to a preview. Keep the two in step. */
const COMPACT_QUERY = '(max-width: 76rem)';

function subscribeCompact(onChange: () => void) {
  const query = window.matchMedia(COMPACT_QUERY);
  query.addEventListener('change', onChange);
  return () => query.removeEventListener('change', onChange);
}

/** Whether the mosaic is scaled down. False on the server and in the first render. */
function useCompact() {
  return useSyncExternalStore(
    subscribeCompact,
    () => window.matchMedia(COMPACT_QUERY).matches,
    () => false,
  );
}

export default function ComponentMosaic() {
  // Scaled down, the cards are too small to use and partly off-screen, so the mosaic becomes a
  // picture: out of the tab order and hidden from assistive tech, like the edge stacks.
  const compact = useCompact();
  return (
    <div className="mosaic" inert={compact} aria-hidden={compact || undefined}>
      <Stack edge depth={3}>
        <TypeCard family="content" font="Work Sans" />
        <Radii />
      </Stack>
      <Stack edge depth={2}>
        <Releases />
        <StatusPalette />
        <FigmaSync />
      </Stack>
      <Stack edge depth={1}>
        <Faq />
        <Coverage />
        <TokenSearch />
      </Stack>

      <Stack>
        <Published />
        <CreateAccount />
        <Feedback />
      </Stack>
      <Stack>
        <Pair>
          <TitleType />
          <Palette />
        </Pair>
        <Usage />
        <Layers />
      </Stack>
      <Stack>
        <Team />
        <Alerts />
        <Appearance />
      </Stack>

      <Stack edge depth={1}>
        <ThemeSettings />
        <Contrast />
        <Install />
      </Stack>
      <Stack edge depth={2}>
        <ReleaseNotes />
        <TypeCard family="code" font="Source Code Pro" />
      </Stack>
      <Stack edge depth={3}>
        <Activity />
        <Breakpoints />
      </Stack>
    </div>
  );
}
