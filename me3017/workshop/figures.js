// Hao Fang · Problem data only. No equation or result layers from the worked boards.
(() => {
  'use strict';
  const ink='#483c36',wine='#772c3d',rust='#ab4a19';
  const path=(d,c=ink,w=2)=>'<path d="'+d+'" stroke="'+c+'" stroke-width="'+w+'" fill="none"/>';
  const line=(x,y,u,v,c)=>path('M'+x+' '+y+'L'+u+' '+v,c);
  const group=(x,y,a,s)=>'<g transform="translate('+x+' '+y+') rotate('+a+')">'+s+'</g>';
  const txt=(x,y,s,c=ink)=>'<text x="'+x+'" y="'+y+'" fill="'+c+'">'+s+'</text>';
  const dot=(x,y,r=3,c=ink)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'" stroke="'+ink+'" stroke-width="1.7"/>';
  const box=(x,y,w,h,s)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="3" fill="#fff1d8" stroke="'+wine+'" stroke-width="2"/>'+txt(x+w/2,y+h/2+5,s,wine);
  const arrow=(x,y,u,v)=>line(x,y,u,v,rust)+group(u,v,Math.atan2(v-y,u-x)*180/Math.PI,path('M-7 -4L0 0L-7 4',rust));
  const right=(x,y,s,w=42)=>arrow(x,y,x+w,y)+txt(x+w/2,y-7,s,rust);
  const spring=(x,y,w,a=0)=>group(x,y,a,'<g transform="scale('+(w/80)+' 1)">'+path('M0 0H13L17 -7L25 7L33 -7L41 7L49 -7L57 7L63 -7L67 0H80')+'</g>');
  const dash=(x,y,w,a=0)=>group(x,y,a,line(0,0,w/2-10,0)+group(w/2,0,0,path('M10 -9H-10V9H10M0 -7V7'))+line(w/2,0,w,0));
  const ground=(x,y)=>group(x,y,0,path('M-12 0H12M-8 5H8M-4 10H4'));
  const wall=(x,y,h)=>path('M'+x+' '+y+'v'+h,ink,4);
  const pair=(x,y,w,k='k',c='c')=>spring(x,y-17,w)+dash(x,y+17,w)+txt(x+w/2,y-31,k)+txt(x+w/2,y+43,c);
  const node=(x,y)=>dot(x,y,10,'white')+txt(x,y+5,'Σ');
  const cap=(x,y,h,a=0)=>group(x,y,a,line(0,0,0,h/2-4)+line(0,h/2+4,0,h)+group(0,h/2,0,path('M-12 -4H12M-12 4H12')));
  const coil=(x,y)=>group(x,y,0,path('M0 0h6a8 8 0 0 1 16 0a8 8 0 0 1 16 0a8 8 0 0 1 16 0h6'));
  const diagrams={};
  function add(ids,alt,body,h=170){
    for(const id of ids.split(' '))diagrams[id]=[alt,body,h];
  }
  const axes=label=>arrow(42,135,338,135)+arrow(42,135,42,16)+txt(46,155,'0')+txt(88,20,label)+txt(332,113,'t (s)');
  add('f1q1','Linear rise and sudden cutoff at two seconds',axes('F (N)')+path('M42 135L218 40V135H325',wine,3)+txt(23,45,'6')+txt(218,155,'2'));
  add('mb1','A rectangular input from zero to two seconds',axes('u')+path('M42 135V40H218V135H325',wine,3)+txt(23,45,'2')+txt(218,155,'2'));
  add('h1q4','Both pulses rise together. One drops vertically and the other falls linearly.',axes('Signal')+path('M42 135L172 40L302 135',wine,3)+'<g stroke-dasharray="5 5">'+path('M172 40V135H303',rust,3)+'</g>'+txt(23,45,'6')+txt(172,155,'2')+txt(302,155,'4'));
  add('h6q1','Impulse response on its nonzero interval',axes('g(t)')+path('M42 135V38L218 135H320',wine,3)+txt(23,44,'2')+txt(218,155,'2'));
  add('h1q6f','Positive pulse followed by an equal negative pulse',arrow(42,84,336,84)+arrow(42,155,42,13)+path('M42 84V32H154V136H266V84H321',wine,3)+txt(22,38,'6')+txt(20,141,'−6')+txt(141,106,'1')+txt(268,74,'2')+txt(308,106,'t (s)')+txt(69,19,'f'));
  add('h1q2','Crank OP and rod PS. The alternative vertical slot passes through P.',line(22,116,335,116)+box(235,100,58,32,'')+path('M40 116L78 50L264 116',wine,3)+dot(40,116)+dot(78,50)+dot(264,116)+path('M71 116A31 31 0 0 0 55.5 89',rust)+txt(95,99,'θ')+txt(35,80,'R')+txt(38,140,'O')+txt(61,40,'P')+txt(169,62,'90 mm')+txt(265,151,'S')+right(242,78,'x')+'<g stroke-dasharray="4 4">'+line(78,19,78,153,rust)+'</g>'+txt(115,153,'Slot',rust));
  add('t6','Rightward force on a block connected through a spring and dashpot to a fixed wall',box(62,54,64,58,'m')+arrow(14,83,62,83)+txt(33,71,'f')+spring(126,83,93)+dot(219,83)+dash(219,83,108)+wall(327,45,78)+txt(171,109,'k')+txt(273,109,'c')+right(73,39,'y')+right(199,54,'x'),140);
  add('h2q1','Rotational connections from prescribed angle to rotor to fixed support',box(8,47,60,40,'φ')+dash(68,67,84)+box(152,40,62,54,'J, θ')+spring(214,67,108)+wall(322,29,76)+txt(110,43,'c')+txt(268,43,'k')+txt(179,124,'Torsional elements'),143);
  add('h2q2','Left cam force lifts the short arm. The valve and spring act at the right end.',path('M53 58H287',wine,5)+dot(131,58,6,'white')+path('M131 65L118 81H144Z')+arrow(53,124,53,60)+txt(55,144,'Cam')+txt(90,36,'0.05 m')+txt(213,36,'0.10 m')+line(287,58,287,75)+box(253,75,68,29,'Valve')+spring(287,104,46,90)+line(256,150,318,150)+arrow(336,71,336,112)+txt(337,131,'x')+txt(133,103,'Pivot'));
  add('h2q3','Cable tangent to a drum of radius R. Positive velocity lifts the mass.',dot(129,64,46,'#fff1d8')+dot(129,64)+line(129,64,175,64)+txt(151,56,'R')+line(175,64,175,124)+box(136,124,78,33,'10 kg')+arrow(232,141,232,87)+txt(251,104,'v')+txt(255,40,'R = 0.20 m')+txt(58,119,'Drum'));
  add('h2q4 h2q7','Two vehicles with a spring hitch. The tractor leads to the right.',box(26,52,95,48,'Trailer')+spring(121,76,113)+box(234,52,99,48,'Tractor')+txt(178,58,'k')+right(47,37,'x₂')+right(260,37,'x₁')+[46,101,257,312].map(x=>dot(x,111,11,'white')).join('')+line(14,122,345,122),138);
  add('h2q5','Pinion meshes with a translating rack connected to the wall.',wall(25,77,78)+pair(25,116,119)+box(144,91,175,50,'Rack')+dot(221,56,35,'#fff1d8')+dot(221,56)+line(221,56,256,56)+txt(239,49,'R')+right(288,79,'x')+txt(130,48,'Pinion'));
  add('h2q6','Spring from moving support to junction, damper to mass and spring to ground.',wall(24,48,58)+spring(24,77,90)+dot(114,77)+dash(114,77,86)+box(200,51,59,52,'1 kg')+spring(259,77,77)+wall(336,48,58)+right(14,33,'y')+right(96,52,'z')+right(209,35,'x')+txt(68,108,'6 N/m')+txt(154,108,'2 N s/m')+txt(300,108,'4 N/m'),133);
  add('h3q1','A follower between a moving cam and a fixed support.',wall(32,55,70)+pair(32,90,116,'k₁','c₁')+box(148,58,64,64,'1 kg')+pair(212,90,116,'k₂','c₂')+wall(328,55,70)+right(19,35,'u')+right(158,40,'x')+txt(33,151,'Cam')+txt(325,151,'Fixed'));
  add('h3q2a h3q2b','Suspension between the body and wheel. Only the tire connects to the road.',box(82,9,166,29,'Body')+spring(118,38,48,90)+dash(210,38,48,90)+txt(94,68,'k')+txt(233,68,'c')+box(82,86,166,29,'Wheel')+spring(166,115,42,90)+txt(120,141,'Tire')+line(78,157,253,157)+arrow(272,50,272,14)+txt(297,36,'x₁')+arrow(272,117,272,81)+txt(297,104,'x₂')+arrow(272,163,272,136)+txt(296,154,'y'));
  add('h3q3','Rigid beam hinged at the trolley. Angle measured to the right of downward vertical.',box(72,14,132,33,'Trolley')+right(227,39,'u')+path('M138 47L211 149',wine,5)+dot(138,47,5,'white')+dot(174.5,98)+txt(198,98,'G')+'<g stroke-dasharray="4 4">'+line(138,47,138,151)+'</g>'+path('M138 91A44 44 0 0 0 164 83',rust)+txt(153,112,'θ')+txt(258,130,'1.50 m'));
  add('ma2','The drum winds the cable along the tangent and pulls the mass right.',wall(24,43,77)+pair(24,81,93)+box(117,53,67,56,'4 kg')+line(184,81,281,81)+dot(281,117,36,'#fff1d8')+dot(281,117)+line(281,117,281,81)+txt(296,102,'r')+right(130,38,'x')+txt(283,61,'Drum'));
  add('ma3','Only the first mass is connected to the wall. The applied force drives the second.',wall(18,40,74)+pair(18,77,89)+box(107,48,57,58,'1 kg')+spring(164,77,80)+txt(203,54,'4 N/m')+box(244,48,57,58,'2 kg')+right(301,77,'f',47)+right(114,33,'x₁')+right(251,33,'x₂'),138);
  add('mb2 h7q1 h6q4','Mass connected to its support through a spring and a parallel damper',wall(58,38,87)+pair(58,81,119)+box(177,52,88,58,'m')+right(196,36,'x'),150);
  diagrams.mb2=[diagrams.mb2[0],diagrams.mb2[1]+right(36,28,'u'),150];
  diagrams.h7q1=[diagrams.h7q1[0],diagrams.h7q1[1]+right(265,81,'F',66),150];
  add('h6q3','A has a moving spring and damper end. In B only the spring end moves.',[0,1].map(i=>group(i*178,0,0,wall(23,53,i?30:74)+pair(23,90,76)+box(99,60,57,60,'m')+right(103,40,'x')+right(10,34,'u')+(i?wall(23,96,27)+txt(38,154,'Fixed'):'')+txt(120,149,i?'B':'A'))).join(''));
  add('h6q6','An extra mass stays on the supported platform.',box(126,11,88,40,'Load')+box(76,51,188,29,'8 kg')+spring(121,80,68,90)+dash(217,80,68,90)+txt(95,119,'k')+txt(243,119,'c')+line(70,148,273,148)+arrow(302,48,302,110)+txt(320,90,'x'));
  add('h8q1','A single corner with road input and vertical body displacement.',box(90,12,166,35,'Body corner')+spring(119,47,77,90)+dash(227,47,77,90)+txt(96,92,'k')+txt(250,92,'c')+line(90,124,256,124)+path('M33 154C102 154 103 124 173 124S245 154 314 154',rust)+arrow(286,54,286,13)+txt(306,38,'x')+arrow(286,119,286,78)+txt(310,102,'y'));
  add('h8q3','Vertical springs carry the two masses in series.',line(114,10,220,10)+spring(167,10,42,90)+box(126,52,82,30,'2 kg')+spring(167,82,43,90)+box(126,125,82,30,'2 kg')+txt(101,35,'400 N/m')+txt(101,108,'200 N/m')+arrow(235,51,235,83)+txt(260,72,'x₁')+arrow(235,124,235,156)+txt(260,146,'x₂'));
  add('h8q4','The drive acts on the outer cart. Both springs connect the slider to the cart.',wall(13,74,50)+dash(13,99,69)+txt(44,76,'c')+path('M82 50V135H298V50',wine,4)+spring(82,86,74)+box(156,63,68,46,'2 kg')+spring(224,86,74)+txt(119,66,'k')+txt(261,66,'k')+right(169,46,'x')+right(298,104,'F',47)+txt(185,156,'4 kg cart')+right(260,32,'y'));

  for(const [id,fixed] of [['f3',false],['h8q2',true]]){
    add(id,'G is the mass center. The rear support is on the left and the front support on the right.',
      box(40,60,280,26,'')+dot(180,73)+txt(181,103,'G')+arrow(180,69,180,15)+txt(166,30,'x')+
      path('M218 56Q213 37 197 37',rust)+path('M203 32L197 37L204 41',rust)+txt(256,26,'θ',rust)+
      [0,1].map(i=>{
        const x=i?290:70;
        return spring(x,86,54,90)+line(x-29,140,x+29,140)+txt(x+(i?-42:42),121,fixed?'Pair':i?'k₂':'k₁')+
          (fixed?'':arrow(i?330:30,143,i?330:30,111)+txt(i?330:30,102,i?'u₂':'u₁')+txt(x+(i?-55:55),51,i?'b':'a')+line(x,55,180,55));
      }).join('')+(fixed?txt(180,161,'0.40 m between pairs'):txt(70,161,'Rear')+txt(290,161,'Front')));
  }
  const source=txt(26,48,'vₛ')+dot(26,62);
  const rc=(loaded,switched)=>source+spring(26,62,108)+txt(80,43,'R')+dot(134,62)+txt(144,44,'v')+
    cap(134,62,81)+txt(106,108,'C')+ground(134,143)+(loaded?
      (switched?path('M134 62H193L235 37M235 62H282')+dot(193,62)+dot(235,62)+txt(206,23,'Close at t = 0'):line(134,62,282,62))+
      spring(282,62,81,90)+ground(282,143)+txt(311,108,'R₂'):'');
  add('ma4','Source resistor feeds the parallel capacitor and load.',rc(true,false));
  add('h4q1','A switch connects a second resistance across the capacitor.',rc(true,true));
  add('h7q3','Series resistor with capacitor voltage measured relative to ground.',rc(false,false)+line(134,62,251,62)+dot(251,62)+txt(264,48,'Output'));
  add('h4q2','Source and first RL pair feed a grounded capacitor and the second RL load.',source+spring(26,62,75)+coil(101,62)+dot(161,62)+cap(161,62,81)+ground(161,143)+txt(62,42,'2 Ω')+txt(132,42,'1 H')+txt(131,108,'2 F')+coil(161,62)+line(221,62,278,62)+dot(278,62)+spring(278,62,81,90)+ground(278,143)+txt(193,42,'1 H')+txt(281,42,'vₒ')+txt(311,108,'2 Ω'));
  add('h4q3','The output is the node between the bridge resistor and capacitor.',dot(40,92)+txt(26,116,'vₛ')+path('M40 92V42H67M40 92H143')+spring(67,42,96)+dot(163,42)+cap(163,42,112,-90)+path('M275 42H294V92H203')+coil(143,92)+dot(294,92)+spring(294,92,62,90)+ground(294,154)+txt(109,24,'2 Ω')+txt(164,23,'vₒ')+txt(224,23,'1 F')+txt(173,119,'1 H')+txt(326,131,'3 Ω'));
  add('h4q5','Inertias in motor-to-arm order. Each reduction is a speed ratio.',box(8,54,82,45,'Motor')+box(136,54,86,45,'Shaft')+box(270,54,80,45,'Arm')+arrow(90,77,136,77)+arrow(222,77,270,77)+txt(113,63,'2:1')+txt(246,63,'3:1')+txt(47,121,'0.05')+txt(179,121,'0.12')+txt(310,121,'0.72')+txt(179,150,'Inertias in kg m²')+txt(310,34,'θ')+txt(48,34,'ωₘ'));
  add('t4','Power path from source to geared drum with parallel brake and spring.',txt(21,74,'vₛ')+dot(11,94)+spring(11,94,63)+coil(74,94)+box(134,71,62,46,'Motor')+line(196,94,222,94)+box(222,71,52,46,'Gear')+line(274,94,291,94)+box(291,71,57,46,'Drum')+txt(47,72,'R')+txt(102,72,'L')+txt(317,54,'J, b, k'),142);
  add('f1q11','Pulley and belt share a contact point at the rim.',dot(136,91,53,'#fff1d8')+dot(136,91)+line(136,91,136,38)+line(136,38,326,38)+txt(152,68,'r')+right(249,33,'v')+txt(241,96,'Belt drive')+txt(136,113,'Motor'));
  add('t5','Motor mounted on the driven wheel with translation to the right.',box(55,47,234,50,'Vehicle')+dot(180,99,44,'#fff1d8')+dot(180,99)+line(180,99,180,143)+txt(194,125,'r')+line(30,143,330,143)+right(243,32,'v')+txt(106,125,'Motor')+txt(261,123,'Wheel'));
  for(const id of ['f2','t12','mb4','h5q3']){
    const two=id==='mb4'||id==='h5q3';
    add(id,'Equal-area piston with a left accumulator, a restricted right port and a spring load.',
      box(103,65,140,65,'')+wall(173,65,65)+path('M173 96H296',wine,4)+spring(296,96,48)+wall(344,74,45)+txt(319,74,'k')+
      txt(137,103,'Left')+txt(211,119,'Right')+right(250,75,'x')+box(65,9,118,30,'Accumulator')+path('M87 39V96H103')+
      (two?spring(18,96,69)+txt(46,78,'R')+txt(27,119,'p₁'):right(24,96,'u',63))+
      path('M213 130V149H232')+spring(232,149,72)+txt(269,136,'R')+txt(329,154,two?'p₂':'Air')+
      (id==='f2'?path('M292 96V29H300')+dash(300,29,44)+wall(344,14,30)+txt(278,34,'c'):''));
  }
  add('ma5 h5q2','Flow enters tank one, travels through a pipe and exits tank two.',box(55,41,78,79,'Tank 1')+box(215,41,78,79,'Tank 2')+right(10,100,'qₛ',45)+right(133,100,'qᵢ',82)+right(293,100,'qₒ',55)+txt(172,66,'Pipe')+txt(94,26,'p₁')+txt(254,26,'p₂')+txt(318,123,'R'),146);
  for(const id of ['h5q1','h6q2','t8','t10','t11']){
    const raised=id==='h5q1',y=raised?81:127;
    add(id,'Tank with inlet on the left and atmospheric discharge on the right.',
      path('M107 29V136H239V29')+right(19,127,id==='t8'?'Pump':raised?'Inlet':'Inlet · R₁',88)+right(239,y,raised?'Outlet':id==='t8'?'Outlet · R':'Outlet · R₂',96)+txt(298,y+23,'Air')+
      (raised?line(161,81,237,81)+arrow(177,136,177,81)+txt(148,112,'1 m'):txt(172,80,'Tank')),164);
  }
  add('h5q4','Bath, block and probe with their thermal contact resistances.',box(7,48,75,43,'Bath')+box(140,48,78,43,'Block')+box(276,48,76,43,'Probe')+spring(82,70,58)+spring(218,70,58)+txt(111,42,'2 K/W')+txt(247,42,'5 K/W')+txt(43,115,'70 °C')+txt(179,115,'T₁')+txt(315,115,'T₂'),137);
  add('h9q1','Subtract HY at the first junction. Subtract the lower C branch, then add the local JY return.',
    right(6,83,'R',30)+node(46,83)+arrow(56,83,75,83)+box(75,67,38,32,'A')+line(113,83,127,83)+dot(127,83)+
    path('M127 83V36H147M127 83V127H147')+box(147,20,43,32,'B')+box(147,111,43,32,'C')+
    path('M190 36H213V54M190 127H213V109')+arrow(213,54,213,73)+arrow(213,109,213,93)+node(213,83)+txt(200,65,'+')+txt(200,108,'−')+
    arrow(223,83,247,83)+node(257,83)+arrow(267,83,284,83)+box(284,67,34,32,'P')+arrow(318,83,352,83)+txt(343,66,'Y')+dot(331,83)+
    path('M331 83V130H309M274 130H257')+box(274,116,35,28,'J')+arrow(257,130,257,93)+txt(243,111,'+')+
    path('M331 130V175H193M148 175H46')+dot(331,130)+box(148,159,45,32,'H')+arrow(46,175,46,93)+txt(33,112,'−')+txt(242,73,'+'),202);
  for(const [id,control,plant] of [['f4','PD','Plant'],['h9q2','K','Two lags'],['h9q3','PI','Shaft'],['h9q4','PD','Shaft']]){
    const load=id==='h9q3'||id==='h9q4';
    add(id,'Unity negative feedback. '+(load?'The load opposes the controller torque.':''),
      right(8,77,'r',37)+node(55,77)+txt(41,104,'−')+right(65,77,'e',35)+box(100,58,57,38,control)+
      (load?arrow(157,77,181,77)+node(191,77)+arrow(191,27,191,67)+txt(191,19,'Load')+txt(177,54,'−')+arrow(201,77,224,77):arrow(157,77,224,77))+
      box(224,58,79,38,plant)+right(303,77,'y',46)+dot(320,77)+path('M320 77V132H55')+arrow(55,132,55,87),151);
  }
  window.figure3017=id=>{
    if(!diagrams[id])return null;
    const [alt,body,height]=diagrams[id];
    const holder=document.createElement('figure');
    holder.innerHTML='<svg role="img" viewBox="0 0 360 '+height+'" xmlns="http://www.w3.org/2000/svg"><title>'+alt+'</title>'+body+'</svg>';
    return holder;
  };
})();
