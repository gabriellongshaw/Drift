import { profile } from '../core/profile.js';
import { resolveLook } from '../core/cosmetics.js';
import { createScene, drawLook } from './preview.js';

export const currentLook = () => resolveLook(profile.state.equipped);

export const createLookScene = equipped => createScene(resolveLook(equipped).world);

export const drawLookTo = (canvas, palette, equipped, scene) => drawLook(canvas, palette, resolveLook(equipped), { scene });