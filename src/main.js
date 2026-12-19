import './icons.js';
import { buildIcons } from './desktop.js';
import { buildLauncherGrid } from './launcher.js';
export { startDesktop } from './desktop.js';
import './overview.js';
import { initWidgets } from './widgets.js';

buildIcons();
initWidgets();
buildLauncherGrid();
