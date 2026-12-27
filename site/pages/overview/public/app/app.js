// Starts the sample app: shows the screen of the address, and follows the theme of the page around it. The page holds the app in every brand and shows one.
// The others wait behind it and follow it to each screen.
import { admin } from './admin.js';
import { finance } from './finance.js';
import { map } from './map.js';
import { monitoring } from './monitoring.js';
import { overview } from './overview.js';
import { planning } from './planning.js';
import { MENU, frame } from './shell.js';
import { newShipment, shipmentList } from './shipments.js';

const SCREENS = { overview, monitoring, map, shipments: shipmentList, planning, finance, admin };
const THEME = 'confection-demo-theme';
const PLACE = 'confection-demo-app-screen';

const isWaiting = () => frameElement?.classList.contains('confection-waiting') ?? false;

const showTheme = (name) => {
  document.documentElement.dataset.theme = name === 'dark' ? 'dark' : 'light';
};
showTheme(sessionStorage.getItem(THEME) ?? 'dark');
addEventListener('storage', ({ key, newValue }) => key === THEME && showTheme(newValue));

const show = frame(document.documentElement.dataset.brand, [
  { label: 'New shipment', value: 'new', icon: 'plus', screen: 'shipments', run: () => newShipment(open) },
]);

function open() {
  const asked = location.hash.slice(1);
  const id = asked in SCREENS ? asked : (sessionStorage.getItem(PLACE) ?? 'overview');
  // One that waits only follows: it could be slower than the visitor, and would take the open one back to a screen it has left.
  if (!isWaiting()) {
    sessionStorage.setItem(PLACE, id);
  }
  document.title = MENU.find((item) => item.id === id).label;
  show(id, SCREENS[id]());
  scrollTo(0, 0);
}
addEventListener('hashchange', open);
addEventListener('storage', ({ key, newValue }) => key === PLACE && isWaiting() && location.replace(`#${newValue}`));
open();
