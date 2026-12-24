/**
 * Metadata for generated component doc pages.
 *
 * - `title`/`description`: frontmatter (description should be one sentence).
 * - `category`: key into `categories` below (controls sidebar grouping).
 * - `component`: exported component name from `@khulnasoft/react`.
 * - `usage`: optional TSX snippet shown under "Usage". Omit to show only the
 *   import statement — prefer omitting over guessing compound APIs.
 */
export const categories = {
  actions: 'actions',
  'data-display': 'data-display',
  forms: 'forms',
  overlays: 'overlays',
};

const c = (component, category, description, usage) => ({
  category,
  component,
  description,
  ...(usage ? { usage } : {}),
});

export const componentMeta = {
  accordion: c(
    'Accordion',
    'data-display',
    'Displays a set of collapsible content panels.',
    `<Accordion>
  <Accordion.Item>
    <Accordion.Heading>
      <Accordion.Trigger>Section title</Accordion.Trigger>
    </Accordion.Heading>
    <Accordion.Panel>
      <Accordion.Body>Collapsible content</Accordion.Body>
    </Accordion.Panel>
  </Accordion.Item>
</Accordion>`,
  ),
  alert: c(
    'Alert',
    'overlays',
    'Displays a callout for user attention with status variants.',
    `<Alert status="success">
  <Alert.Indicator />
  <Alert.Content>
    <Alert.Title>Saved</Alert.Title>
    <Alert.Description>Your changes were saved.</Alert.Description>
  </Alert.Content>
</Alert>`,
  ),
  'alert-dialog': c(
    'AlertDialog',
    'overlays',
    'A modal dialog that requires explicit user confirmation.',
  ),
  autocomplete: c(
    'Autocomplete',
    'forms',
    'A text input with real-time suggestions from a filtered collection.',
  ),
  avatar: c(
    'Avatar',
    'data-display',
    'Displays a user avatar with image and fallback states.',
    `<Avatar>
  <Avatar.Image src="https://i.pravatar.cc/96" alt="User" />
  <Avatar.Fallback>JD</Avatar.Fallback>
</Avatar>`,
  ),
  'avatar-group': c(
    'AvatarGroup',
    'data-display',
    'Groups multiple avatars with an optional overflow count.',
  ),
  badge: c(
    'Badge',
    'data-display',
    'A small status indicator that can anchor to other elements.',
    `<Badge color="accent">New</Badge>`,
  ),
  breadcrumbs: c(
    'Breadcrumbs',
    'data-display',
    'Navigation aid showing the current page hierarchy.',
    `<Breadcrumbs>
  <Breadcrumbs.Item href="/">Home</Breadcrumbs.Item>
  <Breadcrumbs.Item href="/docs">Docs</Breadcrumbs.Item>
  <Breadcrumbs.Item>Current</Breadcrumbs.Item>
</Breadcrumbs>`,
  ),
  button: c(
    'Button',
    'actions',
    'Triggers an action or navigation. Supports variants, sizes and icons.',
    `<Button variant="primary">Save changes</Button>`,
  ),
  'button-group': c(
    'ButtonGroup',
    'actions',
    'Groups related buttons into a single segmented control.',
    `<ButtonGroup>
  <Button>Day</Button>
  <Button>
    <ButtonGroup.Separator />
    Week
  </Button>
</ButtonGroup>`,
  ),
  calendar: c(
    'Calendar',
    'data-display',
    'A calendar for selecting dates, with month navigation and selection modes.',
  ),
  'calendar-year-picker': c(
    'CalendarYearPicker',
    'data-display',
    'A year grid picker used inside the Calendar header.',
  ),
  card: c(
    'Card',
    'data-display',
    'A container for grouped content with header, body and footer sections.',
    `<Card>
  <Card.Header>
    <Card.Title>Title</Card.Title>
    <Card.Description>Description</Card.Description>
  </Card.Header>
  <Card.Content>Content</Card.Content>
  <Card.Footer>
    <Button variant="primary">Action</Button>
  </Card.Footer>
</Card>`,
  ),
  checkbox: c(
    'Checkbox',
    'forms',
    'A binary choice control with an accessible indicator.',
    `<Checkbox>
  <Checkbox.Content>
    <Checkbox.Control>
      <Checkbox.Indicator />
    </Checkbox.Control>
    Accept terms
  </Checkbox.Content>
</Checkbox>`,
  ),
  'checkbox-group': c(
    'CheckboxGroup',
    'forms',
    'Groups multiple Checkbox components with shared state.',
    `<CheckboxGroup>
  <Checkbox name="a">
    <Checkbox.Content>
      <Checkbox.Control>
        <Checkbox.Indicator />
      </Checkbox.Control>
      Option A
    </Checkbox.Content>
  </Checkbox>
</CheckboxGroup>`,
  ),
  chip: c(
    'Chip',
    'data-display',
    'A compact label for categories, statuses or removable values.',
    `<Chip color="accent">Category</Chip>`,
  ),
  'close-button': c(
    'CloseButton',
    'actions',
    'An icon button for dismissing overlays, dialogs and tags.',
    `<CloseButton aria-label="Close" />`,
  ),
  'color-area': c(
    'ColorArea',
    'forms',
    'A 2D color picker area for choosing saturation and brightness.',
  ),
  'color-field': c(
    'ColorField',
    'forms',
    'A form field for entering color values with channel inputs.',
  ),
  'color-input-group': c(
    'ColorInputGroup',
    'forms',
    'An input group variant with a color preview swatch.',
  ),
  'color-picker': c(
    'ColorPicker',
    'forms',
    'A popover color picker combining area, slider and swatches.',
  ),
  'color-slider': c(
    'ColorSlider',
    'forms',
    'A slider for adjusting a single color channel or alpha.',
  ),
  'color-swatch': c(
    'ColorSwatch',
    'forms',
    'Displays a color value as a styled swatch.',
  ),
  'color-swatch-picker': c(
    'ColorSwatchPicker',
    'forms',
    'A picker for choosing from a predefined set of color swatches.',
  ),
  'combo-box': c(
    'ComboBox',
    'forms',
    'An input with autocomplete suggestions and multi-selection support.',
  ),
  'date-field': c(
    'DateField',
    'forms',
    'A segmented date input for year, month and day values.',
  ),
  'date-input-group': c(
    'DateInputGroup',
    'forms',
    'A grouped date input with prefix and suffix adornments.',
  ),
  'date-picker': c(
    'DatePicker',
    'forms',
    'A date field with a calendar popover for selection.',
  ),
  'date-range-picker': c(
    'DateRangePicker',
    'forms',
    'A picker for selecting a range of dates.',
  ),
  description: c(
    'Description',
    'data-display',
    'Helper text associated with a form control.',
    `<Description>We will never share your email.</Description>`,
  ),
  disclosure: c(
    'Disclosure',
    'data-display',
    'A single collapsible section with a trigger and content.',
    `<Disclosure>
  <Disclosure.Heading>
    <Disclosure.Trigger>Details</Disclosure.Trigger>
  </Disclosure.Heading>
  <Disclosure.Content>
    <Disclosure.Body>Hidden content</Disclosure.Body>
  </Disclosure.Content>
</Disclosure>`,
  ),
  'disclosure-group': c(
    'DisclosureGroup',
    'data-display',
    'Groups Disclosure components with shared expand/collapse behavior.',
  ),
  drawer: c(
    'Drawer',
    'overlays',
    'A slide-out panel anchored to the edge of the viewport.',
  ),
  dropdown: c('Dropdown', 'overlays', 'A menu anchored to a trigger button.'),
  'empty-state': c(
    'EmptyState',
    'data-display',
    'A placeholder for empty collections or missing content.',
    `<EmptyState className="rounded-xl border p-8 text-center">
  <p className="font-semibold">Nothing here yet</p>
  <p className="text-sm text-muted">Create an item to get started.</p>
</EmptyState>`,
  ),
  'error-message': c(
    'ErrorMessage',
    'forms',
    'Displays a validation error message for a field.',
  ),
  'field-error': c(
    'FieldError',
    'forms',
    'The error message part of a form field, wired to validation state.',
  ),
  fieldset: c(
    'Fieldset',
    'forms',
    'Groups related form controls with a legend and optional actions.',
  ),
  form: c(
    'Form',
    'forms',
    'A form wrapper providing validation and submission context.',
  ),
  header: c(
    'Header',
    'data-display',
    'A top-level header bar for navigation and actions.',
  ),
  input: c(
    'Input',
    'forms',
    'A single-line text input.',
    `<Input placeholder="Your name" />`,
  ),
  'input-group': c(
    'InputGroup',
    'forms',
    'An input with prefix and suffix adornments.',
  ),
  'input-otp': c(
    'InputOTP',
    'forms',
    'A one-time password input split into individual slots.',
  ),
  kbd: c(
    'Kbd',
    'data-display',
    'Displays keyboard keys and shortcuts.',
    `<Kbd>
  <Kbd.Abbr keyValue="command" />
  <Kbd.Content>K</Kbd.Content>
</Kbd>`,
  ),
  label: c(
    'Label',
    'forms',
    'An accessible label associated with a form control.',
    `<Label htmlFor="email">Email</Label>
<Input id="email" type="email" />`,
  ),
  link: c(
    'Link',
    'actions',
    'An accessible link with icon support.',
    `<Link href="https://khulnasoft.com">KhulnaSoft</Link>`,
  ),
  'list-box': c('ListBox', 'forms', 'A scrollable list of selectable options.'),
  'list-box-item': c(
    'ListBoxItem',
    'forms',
    'A single selectable option inside a ListBox.',
  ),
  'list-box-section': c(
    'ListBoxSection',
    'forms',
    'A titled group of options inside a ListBox.',
  ),
  menu: c('Menu', 'overlays', 'A list of actions anchored to a trigger.'),
  'menu-item': c('MenuItem', 'overlays', 'A single action inside a Menu.'),
  'menu-section': c(
    'MenuSection',
    'overlays',
    'A titled group of items inside a Menu.',
  ),
  meter: c(
    'Meter',
    'data-display',
    'Displays a scalar value within a known range.',
    `<Meter value={60}>
  <Label>Storage used</Label>
  <Meter.Output />
  <Meter.Track>
    <Meter.Fill />
  </Meter.Track>
</Meter>`,
  ),
  modal: c('Modal', 'overlays', 'A centered dialog overlay for focused tasks.'),
  'number-field': c(
    'NumberField',
    'forms',
    'A numeric input with increment and decrement buttons.',
  ),
  pagination: c(
    'Pagination',
    'data-display',
    'Navigation for paginated content.',
  ),
  popover: c(
    'Popover',
    'overlays',
    'A floating panel anchored to a trigger element.',
  ),
  'progress-bar': c(
    'ProgressBar',
    'data-display',
    'Shows completion progress for a task.',
    `<ProgressBar value={60}>
  <Label>Uploading</Label>
  <ProgressBar.Output />
  <ProgressBar.Track>
    <ProgressBar.Fill />
  </ProgressBar.Track>
</ProgressBar>`,
  ),
  'progress-circle': c(
    'ProgressCircle',
    'data-display',
    'A circular progress indicator.',
  ),
  radio: c(
    'Radio',
    'forms',
    'A single option in a mutually exclusive group.',
    `<Radio>
  <Radio.Content>
    <Radio.Control>
      <Radio.Indicator />
    </Radio.Control>
    Option A
  </Radio.Content>
</Radio>`,
  ),
  'radio-group': c(
    'RadioGroup',
    'forms',
    'Groups Radio components with shared selection state.',
  ),
  'range-calendar': c(
    'RangeCalendar',
    'data-display',
    'A calendar for selecting a range of dates.',
  ),
  'scroll-shadow': c(
    'ScrollShadow',
    'data-display',
    'Visual scroll shadows indicating overflow content.',
  ),
  'search-field': c(
    'SearchField',
    'forms',
    'A text input with a search icon and clear button.',
  ),
  select: c(
    'Select',
    'forms',
    'A dropdown for choosing a single option from a list.',
  ),
  separator: c(
    'Separator',
    'data-display',
    'A visual divider between content sections.',
    `<Separator className="my-4" />`,
  ),
  sheet: c(
    'Sheet',
    'overlays',
    'A side panel overlay with header, body and footer.',
  ),
  skeleton: c(
    'Skeleton',
    'data-display',
    'A placeholder shape shown while content is loading.',
    `<Skeleton className="h-24 w-72 rounded-xl" />`,
  ),
  slider: c(
    'Slider',
    'forms',
    'A draggable control for selecting a value within a range.',
  ),
  spinner: c(
    'Spinner',
    'data-display',
    'An animated indicator for ongoing processes.',
    `<Spinner aria-label="Loading" />`,
  ),
  surface: c(
    'Surface',
    'data-display',
    'A styled container surface with elevation and radius.',
  ),
  switch: c(
    'Switch',
    'forms',
    'A toggle for switching between two states.',
    `<Switch>
  <Switch.Content>
    <Switch.Control>
      <Switch.Thumb />
    </Switch.Control>
    Enable notifications
  </Switch.Content>
</Switch>`,
  ),
  'switch-group': c(
    'SwitchGroup',
    'forms',
    'Groups Switch components with shared state.',
  ),
  table: c(
    'Table',
    'data-display',
    'A data table with sorting, selection and resizable columns.',
  ),
  tabs: c('Tabs', 'data-display', 'Organizes content into switchable panels.'),
  tag: c(
    'Tag',
    'data-display',
    'A compact label, optionally removable.',
    `<Tag>
  Design
  <Tag.RemoveButton aria-label="Remove Design" />
</Tag>`,
  ),
  'tag-group': c(
    'TagGroup',
    'data-display',
    'A collection of tags with selection and removal support.',
  ),
  textarea: c('TextArea', 'forms', 'A multi-line text input.'),
  textfield: c(
    'TextField',
    'forms',
    'A composite text field with label, description and error wiring.',
  ),
  'time-field': c(
    'TimeField',
    'forms',
    'A segmented time input for hour, minute and period.',
  ),
  toast: c('Toast', 'overlays', 'Transient notifications queued for display.'),
  'toggle-button': c(
    'ToggleButton',
    'actions',
    'A button that toggles between pressed and unpressed states.',
  ),
  'toggle-button-group': c(
    'ToggleButtonGroup',
    'actions',
    'Groups ToggleButton components with shared selection state.',
  ),
  toolbar: c(
    'Toolbar',
    'actions',
    'A container for grouping controls and actions.',
  ),
  tooltip: c(
    'Tooltip',
    'overlays',
    'A small overlay with information about an element on hover or focus.',
  ),
  typography: c(
    'Typography',
    'data-display',
    'Text primitives for consistent type styling.',
  ),
};
