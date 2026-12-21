import { legs } from './passos.js';
import * as T from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { propsMaterial } from './luz.js';

export function group(parent, name, x = 0, y = 0, z = 0) {
  let g = new T.Group();
  g.name = name;
  parent.add(g);
  g.position.set(x, y, z);
  return g;
}
export function mesh(parent, name, geo, mat, x = 0, y = 0, z = 0) {
  let m = new T.Mesh(geo, mat);
  m.name = name;
  m.position.set(x, y, z);
  parent.add(m);
  return m;
}
export const vec = (x, y, z = 0) => new T.Vector3(x, y, z);
export function shape(points) {
  let s = new T.Shape();
  s.moveTo(...points[0]);
  for (let p of points.slice(1)) s.lineTo(...p);
  s.closePath();
  return s;
}
export function slab(path, depth, bevel = 0.8) {
  return new T.ExtrudeGeometry(path, {
    depth,
    bevelEnabled: !!bevel,
    bevelSegments: 3,
    bevelThickness: bevel,
    bevelSize: bevel,
    curveSegments: 40,
  });
}
export function round(w, h, r) {
  let s = new T.Shape();
  s.moveTo(r, 0);
  s.lineTo(w - r, 0);
  s.absarc(w - r, r, r, -Math.PI / 2, 0);
  s.lineTo(w, h - r);
  s.absarc(w - r, h - r, r, 0, Math.PI / 2);
  s.lineTo(r, h);
  s.absarc(r, h - r, r, Math.PI / 2, Math.PI);
  s.lineTo(0, r);
  s.absarc(r, r, r, Math.PI, Math.PI * 1.5);
  s.closePath();
  return s;
}
// Cada lote mantém um único draw call. Peças móveis têm seu próprio pivô.
export class Model {
  constructor(parent, name, ...xyz) {
    this.node = group(parent, name, ...xyz);
    this.p = [];
    this.n = [];
    this.c = [];
    this.f = [];
    this.i = [];
  }
  add(g, color, met = 0, light = 0, x = 0, y = 0, z = 0, rot = null) {
    if (rot) g.applyMatrix4(new T.Matrix4().makeRotationFromEuler(new T.Euler(...rot)));
    let a = g.attributes.position,
      b = g.attributes.normal,
      k = this.p.length / 3;
    let R = (color >> 16) / 255,
      G = ((color >> 8) & 255) / 255,
      B = (color & 255) / 255;
    for (let j = 0; j < a.count; j++) {
      this.p.push(a.getX(j) + x, a.getY(j) + y, a.getZ(j) + z);
      this.n.push(b.getX(j), b.getY(j), b.getZ(j));
      this.c.push(R, G, B);
      this.f.push(met, light);
    }
    if (g.index) for (let i of g.index.array) this.i.push(i + k);
    else for (let j = 0; j < a.count; j++) this.i.push(j + k);
    g.dispose();
    return this;
  }
  box(x, y, z, w, h, d, c, m = 0, r = 0, rot = null, l = 0) {
    return this.add(
      r ? new RoundedBoxGeometry(w, h, d, 1, r) : new T.BoxGeometry(w, h, d),
      c,
      m,
      l,
      x,
      y,
      z,
      rot,
    );
  }
  orb(x, y, z, w, h, d, c, m = 0, l = 0, rot = null) {
    return this.add(new T.SphereGeometry(1, 20, 16).scale(w, h, d), c, m, l, x, y, z, rot);
  }
  cyl(x, y, z, r, h, c, m = 0, r2 = r, rot = null, l = 0, segments = 40) {
    return this.add(new T.CylinderGeometry(r, r2, h, segments), c, m, l, x, y, z, rot);
  }
  rod(a, b, r, c, m = 0, l = 0, r2 = r, seg = 10) {
    let A = vec(...a),
      B = vec(...b),
      D = B.clone().sub(A),
      C = A.clone().lerp(B, 0.5);
    let g = new T.CylinderGeometry(r2, r, D.length(), seg);
    g.applyQuaternion(new T.Quaternion().setFromUnitVectors(vec(0, 1), D.normalize()));
    return this.add(g, c, m, l, ...C.toArray());
  }
  tube(points, r, c, m = 0, l = 0, closed = false) {
    let path = new T.CatmullRomCurve3(
      points.map((p) => vec(...p)),
      closed,
    );
    return this.add(new T.TubeGeometry(path, points.length * 6, r, 10, closed), c, m, l);
  }
  poly(pts, z, d, c, m = 0, b = 0.4, l = 0) {
    return this.add(slab(shape(pts), d, b), c, m, l, 0, 0, z);
  }
  // Seções elípticas em torno do eixo vertical, interpoladas e com pregas.
  loft(rows, c, rough = -1, fold = 0.02, met = 0) {
    let ns = 44,
      nt = (rows.length - 1) * 4,
      ps = [],
      idx = [];
    let paths = [0, 1, 2, 3, 4].map(
      (k) => new T.SplineCurve(rows.map((row, i) => new T.Vector2(i, row[k] || 0))),
    );
    for (let j = 0; j <= nt; j++) {
      let [y, x, w, d, z] = paths.map((p) => p.getPoint(j / nt).y);
      for (let i = 0; i < ns; i++) {
        let a = (i / ns) * 2 * Math.PI,
          k =
            1 +
            fold *
              (Math.cos(7 * a + 0.17 * y) +
                0.7 * Math.sin(4 * a - 0.31 * y + x * 0.14) +
                0.6 * Math.sin(10 * a + 0.43 * y));
        ps.push(x + w * Math.cos(a) * k, y, d * Math.sin(a) * k + z);
        if (j) {
          let b = (j - 1) * ns + i,
            h = (j - 1) * ns + ((i + 1) % ns);
          idx.push(b, b + ns, h, h, b + ns, h + ns);
        }
      }
    }
    let g = new T.BufferGeometry();
    g.setAttribute('position', new T.Float32BufferAttribute(ps, 3));
    g.setIndex(idx);
    g.computeVertexNormals();
    return this.add(g, c, met, rough);
  }
  finish() {
    let g = new T.BufferGeometry();
    for (let [name, data, size] of [
      ['position', this.p, 3],
      ['normal', this.n, 3],
      ['pigment', this.c, 3],
      ['finish', this.f, 2],
    ])
      g.setAttribute(name, new T.Float32BufferAttribute(data, size));
    g.setIndex(this.i);
    mesh(this.node, this.node.name + ' • malha', g, propsMaterial);
    return this.node;
  }
}
export function person(parent) {
  let g = group(parent, 'viajante');
  let a = new Model(g, 'tronco'),
    skin = 0x39131a,
    cloth = 0x19131f,
    pants = 0x100e19;
  a.loft(
    [
      [32, 0, 9, 8],
      [37, 0, 13, 10],
      [43, 0, 24, 12],
      [49, 0, 34, 13],
      [55, 0, 35, 16],
      [75, -1, 29, 17],
      [98, -1, 26, 16],
      [111, 0, 29, 18],
      [119, 0, 31, 17],
      [123, 0, 29, 18],
      [127, 0, 30, 18],
      [138, 0, 30, 17],
      [143, 0, 26, 14],
    ],
    cloth,
    -1,
    0.029,
  );
  a.loft(
    [
      [31, 0, 10, 8],
      [34, 0, 12, 10],
      [39, 0, 14, 12],
      [42, 0, 15, 11],
    ],
    0x11101a,
  );
  a.tube(
    [
      [-30, 124, 3],
      [-18, 120, 15],
      [-2, 121, 18],
      [12, 123, 17],
      [29, 121, 6],
    ],
    0.72,
    0x130f18,
    0,
    -1,
  );
  a.finish();
  let h = new Model(g, 'cabeca');
  h.loft(
    [
      [1, 0, 2, 3],
      [4, 0, 10, 10],
      [10, 0, 13, 14],
      [20, 0, 12, 13],
      [28, 0, 9, 10],
      [38, 0, 9, 8],
    ],
    skin,
    -1,
    0.008,
  );
  h.loft(
    [
      [0, 1, 0.2, 1],
      [1, 1, 6, 6],
      [4, 0, 11, 11],
      [8, -0.4, 13.6, 14],
      [15, 0, 13, 14],
      [21, 0, 11.9, 13],
      [26, 0, 9.7, 11],
      [29, 0, 8, 9],
    ],
    0x0c0812,
    -1,
    0.019,
  );
  for (let s of [-1, 1]) h.orb(s * 12.3, 20, 0, 2.3, 4.5, 2.4, skin, 0, -1);
  h.finish();
  new Model(g, 'quadril').orb(0, 145, -1, 29, 20, 17, pants, 0, -1).finish();
  for (let s of [-1, 1]) {
    let k = s === 1 ? 'D' : 'E',
      arm = new Model(g, 'braco' + k, 30 * s, 51, 0);
    arm.loft(
      [
        [-5, 0, 2, 3],
        [0, s, 6, 8],
        [11, 4 * s, 10, 11],
        [32, 7 * s, 9.6, 11],
        [44, 10 * s, 9.2, 9],
        [49, 10 * s, 10.5, 10],
        [53, 11 * s, 9, 9],
        [57, 11 * s, 10, 10],
        [61, 11 * s, 8, 8],
      ],
      cloth,
      -1,
      0.04,
    );
    arm.loft(
      [
        [59, 11 * s, 7, 7],
        [72, 12 * s, 6, 7],
        [88, 13 * s, 4, 5],
        [93, 13 * s, 4.5, 5],
      ],
      skin,
      -1,
      0.009,
    );
    arm.orb(13 * s, 98, 1, 5, 9, 4, skin, 0, -1);
    arm.orb(9 * s, 99, 1, 2.4, 5, 3, skin, 0, -1);
    for (let i = 0; i < 4; i++)
      arm.rod(
        [(10 + i * 2) * s, 101, 2],
        [(9 + i * 2) * s, 111 - Math.abs(i - 1) * 1.5, 0],
        1.35,
        skin,
        0,
        -1,
        1.05,
      );
    arm.finish();
    legs(g, s, pants);
  }
  return g;
}
