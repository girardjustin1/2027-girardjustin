import epAmenity from '@/assets/components/eventpipe/amenity-chips.png';
import epBooking from '@/assets/components/eventpipe/booking-widget.png';
import epCalendar from '@/assets/components/eventpipe/date-range-calendar.png';
import epDonut from '@/assets/components/eventpipe/donut-chart.png';
import epTimer from '@/assets/components/eventpipe/hold-timer-pill.png';
import epLine from '@/assets/components/eventpipe/line-chart.png';
import epMetric from '@/assets/components/eventpipe/metric-card.png';
import epRoomGroup from '@/assets/components/eventpipe/room-card-group.png';
import epRoom from '@/assets/components/eventpipe/room-card.png';
import epToggle from '@/assets/components/eventpipe/segmented-toggle.png';
import epStars from '@/assets/components/eventpipe/star-rating-chips.png';
import epPills from '@/assets/components/eventpipe/status-pills.png';
import nimbusGauge from '@/assets/components/nimbus/activity-gauge.png';
import nimbusFunnel from '@/assets/components/nimbus/auction-funnel.png';
import nimbusButtons from '@/assets/components/nimbus/buttons.png';
import nimbusChartBar from '@/assets/components/nimbus/chart-type-bar.png';
import nimbusCombo from '@/assets/components/nimbus/combo-chart.png';
import nimbusMetrics from '@/assets/components/nimbus/metric-cards.png';
import birdieTiles from '@/assets/components/tenfore/birdie-category-tiles.png';
import birdieBadges from '@/assets/components/tenfore/birdie-pay-badges.png';
import birdieKeypad from '@/assets/components/tenfore/birdie-payment-keypad.png';
import birdieTeeSheet from '@/assets/components/tenfore/birdie-tee-sheet.png';
import buckButtons from '@/assets/components/tenfore/buck-button-set.png';
import buckCalendar from '@/assets/components/tenfore/buck-calendar.png';
import buckChart from '@/assets/components/tenfore/buck-rounds-chart.png';
import buckToggles from '@/assets/components/tenfore/buck-toggles.png';
import craneGlass from '@/assets/components/tenfore/crane-glass-buttons.png';
import cranePunch from '@/assets/components/tenfore/crane-punch-card.png';
import craneRate from '@/assets/components/tenfore/crane-rate-choice.png';
import craneSegmented from '@/assets/components/tenfore/crane-segmented-control.png';
import type { Collage } from '@/components/case-study/component-collage';

/**
 * Covers and figures built from real components: cropped captures of each design system's own
 * Storybook (sources in src/assets/components/<system>/manifest.json). Left out at capture time:
 * anything naming real people, customers, partners, hotels or ticket IDs. All data shown is the
 * Storybooks' sample data.
 */

/** Nimbus: charts and controls from the chart library and base components. */
export const NIMBUS_COLLAGE: Collage = {
  aspect: '4 / 3',
  tint: '#DA6EA3',
  items: [
    { src: nimbusCombo, alt: 'Nimbus combo chart, revenue bars with an eCPM line', width: 0.52, x: 0.31, y: 0.07 },
    { src: nimbusGauge, alt: 'Nimbus activity gauge with three goal rings', width: 0.3, x: 0.8, y: 0.07 },
    { src: nimbusMetrics, alt: 'Nimbus metric cards with trend sparklines', width: 0.5, x: 0.3, y: 0.525, radius: 0, flat: true },
    { src: nimbusFunnel, alt: 'Nimbus funnel chart with five auction stages', width: 0.34, x: 0.79, y: 0.565 },
    { src: nimbusChartBar, alt: 'Nimbus chart type selector', width: 0.42, x: 0.26, y: 0.815, card: true },
    { src: nimbusButtons, alt: 'Nimbus pill buttons', width: 0.4, x: 0.26, y: 0.935, radius: 0, flat: true },
  ],
};

/** EventPipe: admin charts beside guest booking components. */
export const EVENTPIPE_COLLAGE: Collage = {
  aspect: '4 / 3',
  tint: '#2561FA',
  items: [
    { src: epLine, alt: 'EventPipe admin line chart, booking revenue against the previous year', width: 0.5, x: 0.3, y: 0.07 },
    { src: epRoomGroup, alt: 'Presto room card with per-night quantity steppers', width: 0.26, x: 0.8, y: 0.07 },
    { src: epBooking, alt: 'Presto booking search widget', width: 0.56, x: 0.33, y: 0.55 },
    { src: epDonut, alt: 'EventPipe admin donut chart, bookings by channel', width: 0.42, x: 0.26, y: 0.695 },
    { src: epMetric, alt: 'EventPipe admin metric card with sparkline', width: 0.27, x: 0.62, y: 0.695 },
    { src: epTimer, alt: 'Presto hold timer pill', width: 0.21, x: 0.87, y: 0.6, radius: 0, flat: true },
    { src: epPills, alt: 'EventPipe admin status pills', width: 0.2, x: 0.875, y: 0.74, radius: 0, flat: true },
    { src: epStars, alt: 'Presto star rating chips', width: 0.2, x: 0.875, y: 0.83, radius: 0, flat: true },
  ],
};

/** EventPipe admin side on its own, wide. */
export const EVENTPIPE_ADMIN_COLLAGE: Collage = {
  aspect: '16 / 10',
  tint: '#2561FA',
  items: [
    { src: epLine, alt: 'EventPipe admin line chart, booking revenue against the previous year', width: 0.5, x: 0.3, y: 0.08 },
    { src: epDonut, alt: 'EventPipe admin donut chart, bookings by channel', width: 0.4, x: 0.765, y: 0.08 },
    { src: epMetric, alt: 'EventPipe admin metric card with sparkline', width: 0.3, x: 0.715, y: 0.47 },
    { src: epToggle, alt: 'EventPipe admin segmented view toggle', width: 0.27, x: 0.185, y: 0.7, radius: 0.5 },
    { src: epPills, alt: 'EventPipe admin status pills', width: 0.27, x: 0.185, y: 0.84, radius: 0, flat: true },
  ],
};

/** Presto, the guest side, on its own, wide. */
export const EVENTPIPE_GUEST_COLLAGE: Collage = {
  aspect: '16 / 10',
  tint: '#2561FA',
  items: [
    { src: epRoomGroup, alt: 'Presto room card with per-night quantity steppers', width: 0.25, x: 0.165, y: 0.08 },
    { src: epRoom, alt: 'Presto room card with nights and total', width: 0.25, x: 0.435, y: 0.18 },
    { src: epBooking, alt: 'Presto booking search widget', width: 0.4, x: 0.775, y: 0.08 },
    { src: epCalendar, alt: 'Presto date range calendar', width: 0.34, x: 0.775, y: 0.26, card: true },
    { src: epAmenity, alt: 'Presto amenity chips', width: 0.4, x: 0.775, y: 0.78, radius: 0, flat: true },
    { src: epTimer, alt: 'Presto hold timer pill', width: 0.27, x: 0.175, y: 0.8, radius: 0, flat: true },
    { src: epStars, alt: 'Presto star rating chips', width: 0.23, x: 0.435, y: 0.84, radius: 0, flat: true },
  ],
};

/** TenFore · Birdie v2: tee sheet, register category tiles, cash keypad and payment badges. */
export const BIRDIE_COLLAGE: Collage = {
  aspect: '16 / 10',
  tint: '#17A34A',
  items: [
    { src: birdieTeeSheet, alt: 'Birdie v2 tee sheet with booked tee times', width: 0.44, x: 0.27, y: 0.08, radius: 1 },
    { src: birdieTiles, alt: 'Birdie v2 register category tiles', width: 0.44, x: 0.745, y: 0.08, radius: 1 },
    { src: birdieKeypad, alt: 'Birdie v2 cash keypad', width: 0.2, x: 0.745, y: 0.31, card: true },
    { src: birdieBadges, alt: 'Birdie v2 payment status badges', width: 0.4, x: 0.27, y: 0.8, card: true },
  ],
};

/** TenFore, two of the other systems: Buck (back office) and Crane (golfer iPhone app). */
export const TENFORE_PLATFORM_COLLAGE: Collage = {
  aspect: '16 / 10',
  tint: '#328355',
  items: [
    { src: buckChart, alt: 'Buck rounds played chart', width: 0.4, x: 0.25, y: 0.08 },
    { src: buckCalendar, alt: 'Buck calendar with highlighted dates', width: 0.2, x: 0.58, y: 0.08 },
    { src: cranePunch, alt: 'Crane punch card', width: 0.24, x: 0.84, y: 0.08 },
    { src: buckToggles, alt: 'Buck tee sheet filter toggles', width: 0.17, x: 0.14, y: 0.55, card: true },
    { src: craneSegmented, alt: 'Crane segmented controls', width: 0.2, x: 0.365, y: 0.55 },
    { src: craneRate, alt: 'Crane rate radio cards', width: 0.24, x: 0.6, y: 0.53 },
    { src: craneGlass, alt: 'Crane Liquid Glass buttons', width: 0.22, x: 0.845, y: 0.46 },
    { src: buckButtons, alt: 'Buck button variants', width: 0.4, x: 0.255, y: 0.84, card: true },
  ],
};
