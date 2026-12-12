import './icons.js';
import { buildIcons } from './desktop.js';
import { buildLauncherGrid } from './launcher.js';
import { runIntro } from './animations.js';
import './overview.js';
import { initWidgets } from './widgets.js';

buildIcons();
initWidgets();
buildLauncherGrid();
runIntro();   // monitor zoom + boot, then lock screen, then desktop
