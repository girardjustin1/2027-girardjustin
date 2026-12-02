import merakiBooking from '@/assets/components/meraki/booking-options.png';
import merakiChips from '@/assets/components/meraki/check-chips.png';
import merakiGift from '@/assets/components/meraki/gift-card-band.png';
import merakiServiceCard from '@/assets/components/meraki/service-card.png';
import merakiTiles from '@/assets/components/meraki/service-tiles.png';
import rollinTabs from '@/assets/components/rollin-asia/category-tabs.png';
import rollinFoodCard from '@/assets/components/rollin-asia/food-card.jpg';
import rollinMascot from '@/assets/components/rollin-asia/mascot.png';
import rollinMenuBoard from '@/assets/components/rollin-asia/menu-board.jpg';
import rollinPepper from '@/assets/components/rollin-asia/pepper-crew.png';
import rollinReview from '@/assets/components/rollin-asia/review-card.png';
import arena from '@/assets/backdrops/eventpipe-arena.jpg';
import navy from '@/assets/backdrops/eventpipe-navy.jpg';
import interior from '@/assets/backdrops/interior-bokeh.jpg';
import pinkTeal from '@/assets/backdrops/nimbus-pink-teal.jpg';
import riso from '@/assets/backdrops/riso-red-blue.jpg';
import epIpadHand from '@/assets/mockups/ep-ipad-hand.png';
import epIpadKeyboard from '@/assets/mockups/ep-ipad-keyboard.jpg';
import epMacbook from '@/assets/mockups/ep-macbook.png';
import epPhone from '@/assets/mockups/ep-phone.png';
import epPhonesDuo from '@/assets/mockups/ep-phones-duo.png';
import nimbusMacbook from '@/assets/mockups/nimbus-macbook.png';
import nimbusStudioDisplay from '@/assets/mockups/nimbus-studio-display.jpg';
import eventpipeCover from '@/assets/projects/eventpipe.jpg';
import nimbusCover from '@/assets/projects/nimbus.jpg';
import tenforeCheckIn from '@/assets/scenes/tenfore/check-in.jpg';
import tenforeCounter from '@/assets/scenes/tenfore/counter-payment.jpg';
import tenforeHandheld from '@/assets/scenes/tenfore/handheld-tip.jpg';
import tenforeStarter from '@/assets/scenes/tenfore/starter-tee-sheet.jpg';
import type { Collage } from '@/components/case-study/component-collage';
import type { CsComposite } from '@/components/case-study/composite-figure';

/**
 * Home page thumbnail ideas, three to five per project.
 * Backdrops: Higgsfield (no UI, no text). Devices: ls.graphics renders of the real screens.
 * "Current" is the cover the home page uses today. `pick` marks the suggested one.
 */
export type ThumbnailOption = {
  /** File-safe id, also the name of the baked cover in src/assets/projects/v2/. */
  id: string;
  label: string;
  /** A full scene or device composite. */
  composite?: CsComposite;
  /** A cover built from real components of the design system. */
  collage?: Collage;
  pick?: boolean;
};

export type ThumbnailSet = { project: string; name: string; options: ThumbnailOption[] };

const A = '4 / 3';
const scene = (src: string): CsComposite => ({ backdrop: src, aspect: A });

/**
 * Covers built from real components: cropped captures of each design system's own Storybook,
 * laid out on a quiet surface. Captures and their sources are listed in each folder's manifest.json
 * (src/assets/components/<system>/). Pieces with names, addresses, phone numbers or working notes
 * were left out at capture time.
 */
export const MERAKI_COLLAGE: Collage = {
  aspect: A,
  tint: '#65C5C3',
  items: [
    { src: merakiBooking, alt: 'Meraki booking step: option list with the visit summary', width: 0.56, x: 0.33, y: 0.07 },
    { src: merakiServiceCard, alt: 'Meraki service card for nails and pedicures', width: 0.25, x: 0.81, y: 0.07, card: true },
    { src: merakiChips, alt: 'Meraki check chips', width: 0.44, x: 0.27, y: 0.585, radius: 0, flat: true },
    { src: merakiTiles, alt: 'Meraki service tiles with prices', width: 0.42, x: 0.27, y: 0.67, card: true },
    { src: merakiGift, alt: 'Meraki gift card band', width: 0.43, x: 0.745, y: 0.62 },
  ],
};

export const ROLLIN_COLLAGE: Collage = {
  aspect: A,
  background: '#F8F0DD',
  items: [
    { src: rollinMenuBoard, alt: "Rollin' Asia TV menu board, noodles screen", width: 0.58, x: 0.345, y: 0.07 },
    { src: rollinFoodCard, alt: "Rollin' Asia menu food card", width: 0.3, x: 0.82, y: 0.12 },
    { src: rollinTabs, alt: "Rollin' Asia menu category tabs", width: 0.52, x: 0.345, y: 0.53, radius: 0.6 },
    { src: rollinReview, alt: "Rollin' Asia review prompt card", width: 0.42, x: 0.265, y: 0.675 },
    { src: rollinMascot, alt: "Rollin' Asia mascot holding a dumpling steamer", width: 0.13, x: 0.565, y: 0.68, radius: 0, flat: true },
    { src: rollinPepper, alt: "Rollin' Asia spice level cards", width: 0.33, x: 0.81, y: 0.66, card: true },
  ],
};

export const THUMBNAIL_SETS: ThumbnailSet[] = [
  {
    project: 'nimbus',
    name: 'Nimbus',
    options: [
      {
        id: 'nimbus-laptop-gradient',
        label: 'Laptop on a soft gradient',
        pick: true,
        composite: {
          backdrop: pinkTeal,
          aspect: A,
          layers: [{ src: nimbusMacbook, alt: 'Nimbus Deal Activation setup on a laptop', width: 0.7, x: 0.5, y: 0.13 }],
        },
      },
      { id: 'nimbus-studio-display', label: 'Studio Display, low angle', composite: scene(nimbusStudioDisplay) },
      { id: 'nimbus-current', label: 'Current cover', composite: scene(nimbusCover) },
    ],
  },
  {
    project: 'tenfore-golf',
    name: 'TenFore Golf',
    // Clubhouse scenes: the people and rooms are generated (Higgsfield); every screen is a real
    // Birdie v2 capture composited onto the blank display.
    options: [
      { id: 'tenfore-counter-payment', label: 'Card payment at the pro shop counter', pick: true, composite: scene(tenforeCounter) },
      { id: 'tenfore-check-in', label: 'Two golfers checking in', composite: scene(tenforeCheckIn) },
      { id: 'tenfore-handheld-tip', label: 'Tip screen on the handheld', composite: scene(tenforeHandheld) },
      { id: 'tenfore-starter-tee-sheet', label: 'Starter with the tee sheet', composite: scene(tenforeStarter) },
    ],
  },
  {
    project: 'eventpipe',
    name: 'EventPipe',
    options: [
      {
        id: 'eventpipe-laptop-phone',
        label: 'Laptop and phone on navy',
        pick: true,
        composite: {
          backdrop: navy,
          aspect: A,
          layers: [
            { src: epMacbook, alt: 'Design Requests overview on a laptop', width: 0.7, x: 0.42, y: 0.16 },
            { src: epPhone, alt: 'Presto hotel details on a phone', width: 0.19, x: 0.84, y: 0.22, rotate: 5 },
          ],
        },
      },
      {
        id: 'eventpipe-phones-arena',
        label: 'Phone pair in an arena',
        composite: {
          backdrop: arena,
          aspect: A,
          scrim: 0.15,
          layers: [{ src: epPhonesDuo, alt: 'Presto mobile landing and hotel details on two phones', width: 0.46, x: 0.5, y: 0.08 }],
        },
      },
      {
        id: 'eventpipe-tablet-interior',
        label: 'Tablet in hand, blurred interior',
        composite: {
          backdrop: interior,
          aspect: A,
          layers: [{ src: epIpadHand, alt: 'Presto Labs overview on a tablet in hand', width: 0.64, x: 0.52, y: 0.08 }],
        },
      },
      {
        id: 'eventpipe-tablet-texture',
        label: 'Cropped tablet on grain',
        composite: {
          backdrop: riso,
          aspect: A,
          layers: [{ src: epIpadHand, alt: 'Presto Labs overview on a tablet in hand', width: 0.86, x: 0.5, y: 0.06 }],
        },
      },
      { id: 'eventpipe-tablet-keyboard', label: 'Tablet with keyboard on white', composite: scene(epIpadKeyboard) },
      { id: 'eventpipe-current', label: 'Current cover', composite: scene(eventpipeCover) },
    ],
  },
  {
    project: 'meraki',
    name: 'Meraki Spa',
    options: [{ id: 'meraki-components', label: 'Booking step, service card, gift card band', pick: true, collage: MERAKI_COLLAGE }],
  },
  {
    project: 'rollin-asia',
    name: "Rollin' Asia",
    options: [{ id: 'rollin-components', label: 'Menu board, food card, review card, spice levels', pick: true, collage: ROLLIN_COLLAGE }],
  },
];

export const THUMBNAIL_PICKS: ThumbnailOption[] = THUMBNAIL_SETS.map((s) => s.options.find((o) => o.pick) ?? s.options[0]);
