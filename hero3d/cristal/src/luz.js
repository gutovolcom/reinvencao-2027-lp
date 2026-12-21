import * as T from 'three';

export const propsMaterial = new T.ShaderMaterial({
  uniforms: {mirror:{value:0}},
  vertexShader:`
    attribute vec3 pigment;
    varying vec3 N, V, tint;
    varying float height;
    void main(){
      vec4 pos=modelViewMatrix*vec4(position,1.);
      height=(modelMatrix*vec4(position,1.)).y;
      N=normalMatrix*normal;
      V=-pos.xyz;
      tint=pigment;
      gl_Position=projectionMatrix*pos;
    }`,
  fragmentShader:`
    uniform float mirror;
    varying vec3 N, V, tint;
    varying float height;
    void main(){
      vec3 n=normalize(N), v=normalize(V);
      float rim=1.-clamp(dot(n,v),0.,1.);
      vec3 key=mix(vec3(1.,.045,.07),vec3(.02,.54,1.),smoothstep(-.18,.18,n.x));
      float side=pow(abs(n.x),4.);
      vec3 lit=tint*(.24+.42*max(0.,n.y))+key*(.52*side+1.3*pow(rim,2.7));
      lit+=vec3(.62,.56,.6)*pow(rim,10.);
      float alpha=1.;
      if(mirror>.5){
        alpha=.88*(1.-smoothstep(0.,204.,-height));
        lit*=.47;
      }
      gl_FragColor=vec4(lit,alpha);
    }`
});
