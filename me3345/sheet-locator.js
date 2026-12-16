/* ME 3345 · Hao Fang · Optional navigation beside the question.
   Eight-page guide and six-page OCW sheet use different columns on side 2A.
   X1 / X2 refer to the separate public correlation tables. */
(() => {
 "use strict";
 const rows={
 "paper-m1":[
 ["a","1A left · Outside","1A left · Flat plate","Find the local coefficient graph. Read the regions on both sides of the transition mark."],
 ["b–c","1A middle · Inside","1A middle · Pipe","Match the quantity held fixed at the wall to one of the two sketches. Trace the bulk fluid curve."],
 ["d–e","1A right · Definitions","1A right · Definitions","Use the developed-profile criterion for (d). For (e), compare the momentum and thermal diffusion rates in the Prandtl number."]],
 "paper-m2":[
 ["a","4A left · Across a rod","X1 middle · Crossflow","Choose the cylinder entry and check the range beside Churchill–Bernstein. Match the diameter to the flow sketch."],
 ["b","1A left · Which length and area?","1A left · Crossflow","Use the lateral area line for a long rod. Check whether the requested quantity is per unit area, per unit length or total power."]],
 "paper-m3":[
 ["a","1A right · Before picking a tube correlation","X2 left · Turbulent smooth tube","Check the Reynolds, Prandtl and length limits. Pick the exponent by asking which way the fluid temperature changes."],
 ["b","1A middle · Fixed wall temperature","1A middle · Fixed wall temperature","Locate the outlet relation under the curved profile, then the heat capacity rate balance. For a worked sequence see the 8-page guide, 4A middle."]],
 "paper-m4":[
 ["a","3A left · Who sees whom?","3A left · View factors","Start with closure and reciprocity. Then use the gray network at the right of 3A to label each branch."],
 ["b","3B left · All walls black","3B left · Geometry and branches","Find the black limit. Locate the insulated wall and trace the direct and indirect paths separately."],
 ["c","3B right · Wall 3 reradiates","3B right · Replace wall 3 by insulation","Use the floating-node drawing with the surface terms from 3A right. Check the note on unequal space links before averaging."]],
 "paper-m5":[
 ["a","2A left · Assemble N fins","2A right · Count each area once","Find the bare base, single ring and effective area entries. Match the tip convention to the stated rim condition."],
 ["b","4B right · Rings on a conducting tube","2A middle · Cylindrical conduction","Trace the bore-to-base drop and the outside resistance separately. The public array formula is in 2A right."],
 ["c","4B right · Remove the rings","2B left · Whole surface","Redraw the outside area for the bare tube. Check which resistance still belongs to the wall."]],
 "paper-m6":[
 ["a","1B left · Identify the missing coefficient","1B left · Identify what touches each face","Match the flow direction to the length in the plate example. The external flow table is on correlation page 1, left."],
 ["b–c","1B middle · Add drops along the path","1B middle · Build the resistance path","Follow the two-layer diagram from one fluid to the other. Locate the heat flux line, then the temperature recovery lines."],
 ["d","1B right · What changes in a new part?","1B middle · Continue with the two solid layers","Mark the layer whose conductivity changed. Revisit the resistance sum before reusing any interface temperature."]],
 "paper-f1":[
 ["a","1A left · Outside","1A left · Flat plate","Locate the transition distance. Measure both strip endpoints from the leading edge."],
 ["b–c","1A left · Only a strip","1A left · Plate heat rate over a strip","Find the two cumulative heat rates. Use the mean and local rows on correlation page 1 left for the two coefficient requests."]],
 "paper-f3":[
 ["a–b","4A left · Across a rod","X1 middle · Crossflow","Look up cylinder and sphere separately. The rod example covers the cylinder. Use the sphere entry in the public correlation table for the bead."],
 ["c","1A left · Which length and area?","1A left · Crossflow","Locate both exposed areas. Distinguish the comparison per square metre from the comparison in watts."]],
 "ve-duct":[
 ["Duct","4A middle · Inside a rectangular duct","X2 left · Internal forced convection","Mark the flow area, wetted perimeter and heated perimeter on the section. Use 1A middle for outlet temperature and stream power."]],
 "ve-twofilms":[
 ["Wall","1A middle · Fixed wall temperature","1A middle · Pipe","For a prescribed wall, find the developed-flow fit and then the outlet row."],
 ["Bath","4B middle · Tube in a constant bath","1B right · A moving stream replaces the reservoir","Identify which temperatures are fluid temperatures. Use the two film areas in the tube note on 1B left."]],
 "ve-wind":[
 ["Surface","4B left · Sunlight on an insulated roof","1B right · Radiation and convection at one face","Use the surface-node diagram. Mark where absorbed sunlight enters, then identify the finish and insulation entries changed by each case."]],
 "bank-contact":[
 ["Joint","1B middle · Contact","1B middle · Build the resistance path","Find the temperature jump at the joint. Check the units of contact resistance before moving between heat flux and total power."]],
 "bank-grid":[
 ["a","2A right · Shape factors","2A left · Shape factors","Use the shape factor entry for body A. Check whether its geometry term already carries length units."],
 ["b","2A right · Grid","2A left · Mesh","For body B start with the interior-node balance. See 2B right for repeated neighbors. Label your own four temperatures first."]],
 "bank-cylinder":[
 ["a","2A middle · Uniform source","2A middle · Uniform generation","Locate the radial balance and the center condition, then turn to 2B middle for the surface and center temperatures."],
 ["b","2B middle · Uniformly heated cylinder","2B middle · Why is a cylinder hottest inside?","Match surface loss to the total generation. Distinguish the volume containing the source from the curved area that cools."]],
 "bank-annulus":[
 ["a","2A left · Ring fin","2A right · Annular fins","Use the corrected rim and face area lines. Both sheets give a chart method. Use steps 3–4 of the walkthrough for the Bessel ratio and exact efficiency.","Bessel ratio · step 3",3],
 ["b–c","1B middle · Contact","1B middle · Contact jump","Find the contact area at the cylindrical bond. Use the fin resistance from 2A to locate the root temperature on the correct side of the joint."]],
 "re-sample-network":[
 ["Geometry","3A left · End caps 1 and 3","3A left · Chart and disk equation","Match the emitting cap to the chart, then use closure to complete its row."],
 ["Circuit","3A right · Gray surfaces","3A right · Diffuse-gray networks","Locate the surface and space terms. Match each branch to the two potentials it joins."]],
 "re-sample-rates":[
 ["Nodes","3B middle · Gray 1 and 2, black 3","3B middle · Two unknown radiosities","Match by surface type. Here the black wall is 2, so relabel the example before using the two gray-node equations."],
 ["Power","3A right · Choose the boundary","3A right · Boundary cases","Use net outward power at each face and check the signed sum over the closed enclosure."]],
 "bank-array":[
 ["Single fin","2A left · Straight fin","2A right · Straight fins","Find the corrected length first. Compare the efficiency and effectiveness denominators."],
 ["Array","2B left · Pins on a heated plate","2B left · Assemble the whole surface","Use the exposed base area after removing the footprints. Locate the separate overall efficiency row."]],
 "paper-f4":[
 ["a–b","4A right · Warm plate in still air","X2 right · Natural convection","Use the vertical plate height, the film properties and the applicable Rayleigh range."],
 ["c","1B right · One face cools by air and radiation","1B right · Radiation and convection at one face","Find the two environmental temperatures. Check whether the radiation and convection temperature differences match."]],
 "paper-f5":[
 ["a","2A right · Buried cable with a jacket","2A left · Buried cable with a jacket","Find the soil shape factor. Use 2A middle for the cylindrical jacket."],
 ["b–c","4B right · Rings on a conducting tube","2A right · Annular fins","Compare the finned and bare external areas. Keep the wall geometry fixed for both cases."]],
 "paper-f6":[
 ["a","3A left · Who sees whom?","3A left · View factors","Use the area ratio in reciprocity. Check whether the larger surface can see itself."],
 ["b–c","3A right · Concentric gray spheres","3A right · Concentric gray spheres","Trace the two surface resistances and the space link. Read the radiosities at the intermediate nodes, then compare with the black limit."]],
 "ve-jacket":[
 ["Sleeve","2A middle · Heater with two independent exits","2A middle · Heater with two independent exits","Label the two heat paths at the sleeve. Find the internal film coefficient using 1A right before evaluating either branch."]]
 };
 const style=document.createElement('style');
 style.textContent='.sheet-map{border-block:1px solid var(--border);margin-top:14px;font-size:.96rem;line-height:1.45;overflow-wrap:anywhere}.sheet-map summary{padding:11px 4px;color:var(--wine);cursor:pointer}.sheet-map .sheet-locations{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:7px 18px;margin:4px 0}.sheet-map .sheet-part{border-top:1px solid var(--border);padding:10px 4px}.sheet-map .sheet-part small{display:block;font-weight:600}.sheet-map .sheet-cue{padding:4px 0;color:var(--ink)}.sheet-map a{line-height:1.5}.timed .sheet-cue{display:none}.sheet-map .sheet-intro{color:var(--muted);font-size:.88rem;padding:0 4px 9px}@media(max-width:640px){.sheet-map .sheet-locations{grid-template-columns:1fr}.sheet-map a{display:inline-block;padding:3px 0}}';
 document.head.append(style);
 function make(tag,txt,cls=''){const el=document.createElement(tag);el.textContent=txt;el.className=cls;return el}
 function jump(label,url){
  const a=make('a',label);a.href=url;a.target='_blank';a.rel='noopener noreferrer';return a
 }
 window.heatSheetLocator=(key,article)=>{
  if(!Object.hasOwn(rows,key))return;
  const box=make('details','','sheet-map');
  box.append(make('summary','Find it on the formula sheet'),make('div','Use the column for your edition. Page links open in a new tab.','sheet-intro'));
  for(const [part,desk,publicRef,cue,more,step] of rows[key]){
   const line=make('section','','sheet-part');
   const place=make('div','','sheet-locations'),privateCol=make('div',''),publicCol=make('div','');
   const page=code=>2*(Number(code[0])-1)+(code[1]==='B'?2:1);
   const table=publicRef.startsWith('X'),n=table?Number(publicRef[1]):page(publicRef);
   const url=table?'extra-correlations':'final-review';
   const heading=part.length===1&&part.toLowerCase()===part?'Part '+part:part.includes('–')?'Parts '+part:part;
   privateCol.append(make('small','8-page guide · p. '+page(desk)),make('span',desk));
   publicCol.append(make('small',(table?'OCW correlations':'6-page OCW sheet')+' · p. '+n),jump(table?publicRef.slice(3):publicRef,'materials/'+url+'.pdf#page='+n));
   place.append(privateCol,publicCol);
   const how=make('div',cue,'sheet-cue');
   if(more)how.append(' ',jump(more,'problems.html#'+key+'/'+step));
   line.append(make('strong',heading),place,how);
   box.append(line)
  }
  article.append(box)
 };
})();
