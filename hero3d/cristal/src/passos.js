import * as T from 'three';
import { Model, group } from './modelagem.js';

export function legs(g, s, pants) {
  const k = s === 1 ? 'D' : 'E';
  let thigh = new Model(g, 'perna' + k, 13 * s, 145, 0);
  thigh.loft(
    [
      [-9, 0, 11, 12],
      [1, 0, 15.6, 16],
      [13, 0, 15, 16],
      [37, -s, 13.8, 14.6],
      [50, -2 * s, 11.7, 13],
      [56, -2 * s, 12, 13.2],
      [62, -2 * s, 11.4, 12],
      [67, -2 * s, 10, 11],
      [71, -2 * s, 7, 7],
    ],
    pants,
    -1,
    0.032,
  );
  thigh.orb(-2 * s, 64, 0, 10, 10, 10, pants, 0, -1);
  let shin = new Model(thigh.finish(), 'joelho' + k, 0, 64, 0);
  shin.loft(
    [
      [-6, -2 * s, 8.5, 10],
      [-2, -2 * s, 11.2, 12],
      [4, -2 * s, 11.1, 11.2],
      [12, -2 * s, 11.9, 12.5, 1.5],
      [24, -2 * s, 11.2, 12.3, 2],
      [39, -2 * s, 9.8, 10, 1],
      [48, -2 * s, 8.2, 9],
      [51, -2 * s, 9.3, 9.4],
      [55, -2 * s, 7.5, 8.7],
    ],
    pants,
    -1,
    0.037,
  );
  shin.loft(
    [
      [51, -2 * s, 6.6, 7.5],
      [59, -2 * s, 6.4, 7.5],
      [65, -2 * s, 7, 8],
    ],
    0x100917,
    -1,
  );
  let foot = new Model(shin.finish(), 'pe' + k, -2 * s, 61, 0);
  foot.orb(0, 5, -6, 8.9, 8.1, 16.9, 0x170f1d, 0, -1);
  foot.orb(0, 8, -14, 9.1, 5.5, 11.7, 0x100918, 0, -1);
  foot.box(0, 13, -7.6, 17.8, 5.7, 36.2, 0x2c202b, 0, 2.55, null, -1);
  foot.box(0, 9, 7, 13, 4, 4, 0x3c2c37, 0, 1.5, null, -1);
  foot.finish().rotation.y = -s * 0.058;
}
// Seis passadas de 90 unidades com um último passo de aproximação.
// A posição de cada pé em apoio fica fixa no espaço do piso.
export function pose(man, progress) {
  const p = T.MathUtils.clamp(progress, 0, 1);
  const phase = p * 7,
    i = Math.min(6, Math.floor(phase)),
    u = phase - i;
  const t = u * u * (3 - 2 * u);
  const mid = 90 * (i === 0 ? u * 0.5 : i === 6 ? 5.5 + u * 0.5 : i - 0.5 + u);
  const weight = Math.min(1, phase, 7 - phase);
  const swing = Math.sin(u * Math.PI),
    side = i % 2 ? 1 : -1;
  const height = 123 - (7 - 5.7 * swing * swing) * weight;
  const hip = 287 - height - 16;
  const m = (name) => man.getObjectByName(name);
  man.position.set(1962 + side * 3.1 * swing * weight, 900 - 0.746 * 287, 453 - 0.746 * mid);
  let dy = hip - 148;
  for (let key of ['tronco', 'cabeca', 'quadril']) m(key).position.y = dy;
  const twist = Math.cos(phase * Math.PI) * weight;
  m('tronco').rotation.y = twist * 0.09;
  m('tronco').rotation.z = -side * swing * 0.014 * weight;
  m('cabeca').rotation.y = twist * 0.036;
  m('quadril').rotation.y = -twist * 0.085;
  for (let s of [-1, 1]) {
    let k = s > 0 ? 'D' : 'E',
      moving = s === -side;
    const plant = moving ? 90 * T.MathUtils.lerp(Math.max(0, i - 1), Math.min(6, i + 1), t) : i * 90;
    const rise = moving ? 18 * swing * swing : 0;
    const z = mid - plant,
      y = height - rise;
    const bend = Math.acos(T.MathUtils.clamp((y * y + z * z - 64 * 64 - 61 * 61) / (2 * 64 * 61), -1, 1));
    const rot = Math.atan2(z, y) - Math.atan2(61 * Math.sin(bend), 64 + 61 * Math.cos(bend));
    const thigh = m('perna' + k);
    thigh.position.y = hip;
    thigh.rotation.x = rot;
    thigh.position.x = 13 * s - (side * 3.1 * swing * weight * (moving ? 0.35 : 1)) / 0.746;
    m('joelho' + k).rotation.x = bend;
    m('pe' + k).rotation.x = -rot - bend + (moving ? 0.45 * swing * (1 - u) : 0);
    let arm = m('braco' + k);
    arm.rotation.x = -s * 0.275 * twist - 0.034;
    arm.position.z = -s * twist * 3;
    arm.position.y = 51 + dy - s * side * swing * 1.25 * weight;
  }
}
