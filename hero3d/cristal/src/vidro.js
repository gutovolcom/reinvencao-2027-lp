// Material do monograma. As coordenadas locais seguem o molde da marca.
export const cristal=`
uniform sampler2D borda, fundo;
uniform float scaleG, quadro;
varying vec4 clipPos;
float distBorda(vec2 q){ return texture2D(borda,q/1201.).r*64.; }
float foco(vec2 p,vec2 c,vec2 r){ vec2 v=(p-c)/r;return exp(-dot(v,v)); }
float faixa(float x,float r){ return exp(-x*x/(r*r)); }
float prisma(vec2 p,vec2 origem,vec2 sentido){
  vec2 u=(p-origem)*sentido;
  float lim=min(u.x,u.y);
  float v=u.x-u.y;
  return smoothstep(-2.,1.,lim)*(1.-smoothstep(14.,49.,lim))*
    (1.12*faixa(v,1.95)+.34*faixa(v,6.)+.34*faixa(v-9.,10.)*smoothstep(0.,2.,v));
}
vec3 vidro(vec2 st){
  vec2 q=(vec2(st.x*1402.,(1.-st.y)*1122.)-vec2(685.,502.))/scaleG+600.5;
  vec2 uv=q/1201.;
  bool red=q.y<500.;
  float d=distBorda(q);
  float yaw=sin(6.283185*(.26*t+.74*t*t*t*(t*(6.*t-15.)+10.)));
  float shift=42.*yaw+12.*sin(3.14159*t);
  // Inclinação suave do bisel, independente das arestas internas da malha.
  vec2 grad=vec2(distBorda(q+vec2(4,0))-distBorda(q-vec2(4,0)),
                 distBorda(q+vec2(0,4))-distBorda(q-vec2(0,4)));
  vec2 normal=grad*inversesqrt(dot(grad,grad)+.002);
  float bevel=1.-smoothstep(23.,26.,d);
  float angle=atan(uv.y-.50,uv.x-.54);
  float glint=.5+.5*cos(6.*angle+.012*shift);
  float f=sin(q.x*.013+.006*q.y-.021*shift)*.5+.5;
  // A face posterior aparece ligeiramente deslocada pela perspectiva.
  vec2 rear=q+(q-vec2(632.,708.))*.062+vec2(shift*.32,-3.*yaw);
  float dr=distBorda(rear);
  float back=faixa(dr,2.)+.24*faixa(dr,6.);
  float cut=faixa(d-21.,1.8);
  float lip=faixa(d,3.4);
  vec2 screenUV=clipPos.xy/clipPos.w*.5+.5;
  vec2 offset=(uv-.5)*.028+vec2(yaw*.019,.002)+
    vec2(-normal.x,normal.y)*(.063*bevel+.014*exp(-d*.045));
  vec3 transmit=textureLod(fundo,screenUV+offset,1.6).rgb;
  vec3 floorLight=textureLod(fundo,vec2(.5+(uv.x-.5)*.53+.025*yaw,
      (.26-.16*(1.-uv.y)+.015*normal.y)/quadro),2.8).rgb;
  vec3 c,hue;
  float heat,facet;
  if(red){
    float top=foco(q,vec2(624.+shift,27.),vec2(540.,106.));
    heat=1.35*foco(q,vec2(291.+shift,128.),vec2(105.,79.))+
         1.5*foco(q,vec2(667.-shift,16.),vec2(88.,39.))+
         1.2*foco(q,vec2(966.+shift,116.),vec2(86.,65.))+
         foco(q,vec2(1101.,421.),vec2(120.,58.))+
         foco(q,vec2(147.,421.),vec2(122.,56.));
    hue=vec3(1.,.016,.047);
    c=vec3(.125,.002,.024)+vec3(.248,.002,.007)*f+
      vec3(.28,.004,.004)*top+.075*hue*glint;
    float r=length((q-vec2(653.+.2*shift,610.))*vec2(1.02,1.));
    c+=hue*(.22*faixa(r-461.,1.65)+.23*faixa(r-528.,29.)*(.45+.55*f));
    c*=.64+.36*smoothstep(457.,463.,r);
    float inner=length((q-vec2(651.,611.))*vec2(1.03,1.));
    c+=vec3(.68,.045,.015)*faixa(inner-389.,3.3)*(.53+.47*glint);
    c+=vec3(.38,.002,.005)*faixa(r-551.,4.)*top;
    float slant=q.x+q.y*.69-1306.-shift*.4;
    c+=vec3(.28,.026,.06)*smoothstep(-2.,1.,slant)*faixa(slant,43.)*faixa(q.y-366.,77.);
    c+=vec3(.36,.015,.022)*faixa(q.y-397.+.08*shift,2.4)*faixa(q.x-1095.,65.);
    c+=hue*.41*faixa(q.x-1071.+.26*shift,2.2)*faixa(q.y-351.,95.);
    c+=vec3(.45,.07,.05)*faixa(r-567.,21.)*faixa(q.x-510.-shift,360.);
    c+=vec3(.67,.06,.01)*faixa(inner-369.,5.)*faixa(q.x-887.-shift*.36,86.);
    c+=vec3(.39,.02,.10)*faixa(q.y-395.-.57*(q.x-1066.)-yaw*9.,4.)*faixa(q.x-1091.,39.);
    c+=vec3(.52,.018,.10)*foco(q,vec2(1060.,421.),vec2(91.,70.));
    c+=vec3(.32,.19,.65)*foco(q,vec2(1126.,440.),vec2(78.,30.));
    facet=prisma(q,vec2(88.,440.),vec2(1,-1))+
          prisma(q,vec2(343.,440.),vec2(-1,-1))+
          prisma(q,vec2(962.,440.),vec2(1,-1))+
          prisma(q,vec2(1136.,440.),vec2(-1,-1))+
          prisma(q,vec2(1136.,268.),vec2(-1,1));
    c+=.15*transmit*vec3(1.,.18,.25);
  }else{
    float left=1.-smoothstep(65.,390.,q.x);
    float bottom=smoothstep(872.,1228.,q.y);
    float rose=foco(q,vec2(495.+shift,1201.),vec2(302.,154.));
    float blue=foco(q,vec2(1053.,1155.),vec2(170.,152.));
    heat=1.26*foco(q,vec2(107.,567.),vec2(94.,58.))+
         1.2*foco(q,vec2(113.+.43*shift,827.),vec2(50.,55.))+
         1.32*foco(q,vec2(624.,1186.),vec2(118.,56.))+
         1.4*foco(q,vec2(368.+shift,1098.),vec2(80.,66.))+
         1.23*foco(q,vec2(399.+shift,862.),vec2(68.,67.))+
         1.4*foco(q,vec2(1124.,1118.),vec2(80.,76.))+
         1.32*foco(q,vec2(972.,1119.),vec2(58.,53.))+
         1.46*foco(q,vec2(1070.+.37*shift,561.),vec2(107.,42.))+
         1.15*foco(q,vec2(599.,555.),vec2(68.,65.))+
         .82*foco(q,vec2(910.,841.),vec2(63.,60.));
    hue=mix(vec3(.008,.48,1.),vec3(1.,.03,.18),max(.91*left,rose*.85));
    c=mix(vec3(.003,.04,.135)+vec3(.002,.064,.151)*f,vec3(.176,.003,.106),left);
    c+=vec3(.06,.08,.24)*bottom+rose*vec3(.62,.05,.31)+blue*vec3(0.,.28,.53);
    c+=transmit*vec3(.24,.21,.32)*(.58+.41*bevel);
    c+=floorLight*(.025+.31*bottom)*vec3(.92,.66,1.);
    // Reflexos do piso acompanham o ângulo de visão.
    float x=q.x+shift*.74;
    float beams=faixa(x-348.,4.)+.76*faixa(x-630.,8.)+.59*faixa(x-505.,17.)+
      .37*faixa(x-811.,14.)+.41*faixa(x-1085.,9.);
    c+=vec3(.92,.65,1.)*beams*smoothstep(703.,1188.,q.y)*.36;
    float caustic=length((q-vec2(648.+shift*.34,602.))*vec2(1.005,.998));
    float ring=caustic-540.;
    c+=mix(vec3(.89,.06,.12),vec3(.26,.61,1.),smoothstep(345.,905.,q.x))*
       (faixa(ring,2.)*.58+smoothstep(-2.,1.,ring)*faixa(ring,22.)*.28)*
       (1.-smoothstep(770.,878.,q.x));
    float fold=q.x-.43*(q.y-574.)-66.+shift*.22;
    c+=vec3(.5,.02,.10)*faixa(fold,13.)*faixa(q.y-729.,82.);
    c+=vec3(.21,.44,.8)*faixa(q.y+.65*q.x-884.+shift*.36,17.)*faixa(q.x-110.,29.);
    c+=vec3(.72,.13,.02)*faixa(caustic-544.,10.)*faixa(q.y-761.,80.)*(1.-smoothstep(121.,200.,q.x));
    c+=vec3(.08,.28,.86)*faixa(caustic-400.,5.)*faixa(q.x-628.,295.)*smoothstep(781.,981.,q.y);
    c+=vec3(.008,.14,.41)*faixa(x-1084.,3.)*faixa(q.y-821.,237.);
    c+=vec3(.28,.06,.23)*foco(q,vec2(144.,640.),vec2(186.,104.));
    c+=blue*.12*vec3(0.,.61,1.)*faixa(x-1093.,12.);
    facet=prisma(q,vec2(70.,557.),vec2(1,1))+
          prisma(q,vec2(309.,557.),vec2(-1,1))+
          prisma(q,vec2(588.,557.),vec2(1,1))+
          prisma(q,vec2(588.,756.),vec2(1,-1))+
          prisma(q,vec2(1136.,557.),vec2(-1,1))+
          prisma(q,vec2(1136.,1132.),vec2(-1,-1))+
          prisma(q,vec2(928.,1132.),vec2(1,-1));
  }
  // Alternância de reflexos claros e escuros característica do vidro lapidado.
  vec3 light=mix(hue,vec3(1.),.58);
  float orient=.5+.5*dot(normal,normalize(vec2(.69+.31*yaw,1.)));
  c+=exp(-.064*d)*(hue*.76+heat*light*.8);
  c+=back*(.33+.38*glint+.51*heat)*mix(hue,light,.39);
  c+=bevel*(hue*(.09+.32*orient)+heat*light*.21);
  c*=1.-.62*faixa(d-14.,6.7)*(.67+.33*glint);
  c+=cut*(.18+.41*glint+.50*heat)*light;
  c+=lip*(light*(.76+.41*glint)+heat*.6);
  c+=facet*(light+.26);
  c+=vec3(1.,.92,.82)*pow(max(0.,heat-.57),2.)*
    (1.34*faixa(d-8.,7.5)+.37*faixa(d-27.,12.));
  c+=vec3(.35,.31,.44)*faixa(dr,3.)*pow(glint,6.);
  c+=hue*.24*heat*exp(-d*.017);
  return min(c,vec3(1.));
}
`;
