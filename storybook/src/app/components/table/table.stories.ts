import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular-vite';
import { Table, type TableRow } from './table';

/** Initials from a "First Last" name. */
const ini = (name: string) =>
  name.split(' ').map((p) => p[0]).slice(0, 2).join('').toUpperCase();

/** Dummy agents — the same set shown in the Figma example (node 8588:76876). */
const AGENTS: Array<[string, string, 'New' | 'Bound', boolean]> = [
  ['John Doe', '678 Olive Lane, Westland, MI 48185', 'New', true],
  ['Alex Carter', '135 Elm Road, Brookfield, WI 53045', 'New', true],
  ['Sophia Taylor', '468 Dogwood Street, Ashburn, VA 20147', 'Bound', true],
  ['Jessica Brown', '852 Ash Street, Greenfield, IN 46140', 'New', false],
  ['Daniel Martinez', '159 Chestnut Court, Plano, TX 75024', 'New', true],
  ['Olivia Garcia', '369 Willow Way, Crestview, FL 32536', 'New', true],
  ['Mia Harris', '654 Cedar Avenue, Hillsboro, OR 97124', 'Bound', true],
  ['Ethan White', '753 Fir Lane, Westfield, NJ 07090', 'New', false],
  ['Isabella Lewis', '684 Redwood Drive, Brentwood, CA 94513', 'New', true],
  ['Ava Jackson', '456 Cypress Road, Somerville, MA 02143', 'Bound', true],
  ['William Thomas', '213 Poplar Street, Newark, DE 19702', 'Bound', true],
  ['David Wilson', '321 Pine Street, Lakeville, MN 55044', 'New', true],
  ['Emily Davis', '792 Sycamore Lane, Clifton, NJ 07013', 'New', false],
  ['Liam Robinson', '579 Hawthorn Way, Oakdale, CA 95361', 'Bound', true],
  ['Benjamin Hall', '951 Larch Drive, Springfield, IL 62704', 'New', true],
  ['James Anderson', '246 Spruce Drive, Maple Grove, MN 55369', 'Bound', true],
];

const ROWS: TableRow[] = AGENTS.map(([name, address, label, active], i) => ({
  id: `row-${i}`,
  name,
  initials: ini(name),
  address,
  status: { label, color: label === 'Bound' ? 'green' : 'blue' },
  active,
}));

/**
 * Table — a simple data table assembled from the design-system's cells, one
 * column per cell type we have (checkbox · avatar · text · status · toggle).
 * Mirrors the Figma example (node 8588:76876) with dummy content.
 *
 * Interactive: the header checkbox selects/clears all rows (indeterminate when
 * some are selected), selected rows tint purple, the Active toggles flip live,
 * and the three text columns sort (click a header: none → asc → desc → none).
 */
const meta: Meta<Table> = {
  title: 'Organisms/Table',
  component: Table,
  decorators: [moduleMetadata({ imports: [Table] })],
  parameters: {
    layout: 'centered',
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/n45zMbickyQKI6P8dlpd8M/XILO-2.0---Design-System?node-id=8588-76876',
    },
  },
  render: (args) => ({
    props: args,
    template: `<app-table [rows]="rows"></app-table>`,
  }),
};
export default meta;
type Story = StoryObj<Table>;

/** The full example table with 16 dummy agents. */
export const Default: Story = { args: { rows: ROWS } };

/** A short table — the column types read clearly at a glance. */
export const FewRows: Story = { args: { rows: ROWS.slice(0, 5) } };

/** No data — just the header row. */
export const Empty: Story = { args: { rows: [] } };
