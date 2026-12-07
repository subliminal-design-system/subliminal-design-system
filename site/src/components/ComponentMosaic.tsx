import type { ReactNode } from 'react';
import {
  Avatar,
  Breadcrumbs,
  Button,
  ButtonGroup,
  Checkbox,
  Notification,
  PasswordField,
  RatingInput,
  SearchField,
  StatusLight,
  Tab,
  TabList,
  TabPanel,
  Tabs,
  Tag,
  TextField,
  Toggle,
} from '@subliminal-ds/react';

/**
 * The homepage mosaic: live SDS components in tiles of different sizes, arranged in three
 * staggered columns so the composition reads as organic rather than as a grid.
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

export default function ComponentMosaic() {
  return (
    <div className="mosaic">
      <div className="mosaic__column">
        <Range />
        <SignIn />
        <Rating />
      </div>
      <div className="mosaic__column mosaic__column--raised">
        <Published />
        <Layers />
        <Team />
      </div>
      <div className="mosaic__column mosaic__column--lowered">
        <Search />
        <Preferences />
      </div>
    </div>
  );
}
