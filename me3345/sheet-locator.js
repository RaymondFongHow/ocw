/* ME 3345 • Hao Fang. Locations in the eight-page Formula Finder, by printed page and column. */
(()=>{
"use strict";
const guide="materials/final-review.pdf?v=181f16c552e5";
const spots={
"1A":["Definitions and pipe fits","Check what stays fixed in the profile. For a pipe, match the regime and wall condition before choosing a Nusselt number."],
"1B":["How does hₓ vary with x?","Read the plate plot from the leading edge. For flow across a rod use the diameter in the fit and the length in the side area."],
"1C":["How the bulk fluid warms","Match the fixed quantity to one of the two curves. The dashed line is the wall temperature in the first case."],
"2A":["Rod, bead and plate strip","Use the exposed area of the rod or bead. For a strip, subtract two totals measured from the leading edge using the mean fit in 8A."],
"2B":["Buoyancy and radiation","Still air makes density differences important. Find the film temperature and choose the fit for the orientation."],
"2C":["Solar load on a lid","Balance radiation and convection separately. In a dark enclosure set absorbed sunlight to zero."],
"3A":["Turbulent duct","Distinguish the open cross section, wetted perimeter and heated perimeter. Check the Reynolds number before using the fit."],
"3B":["Fixed flux or temperature","Use the upper example for prescribed heat flux, the middle for a fixed wall and the logarithm at the bottom for length."],
"3C":["Two films and flow changes","Identify whether the known temperature is at the wall or in another fluid. Include each film between the endpoints."],
"4A":["Fill the view factors","Start with the emitting row. Complete its view fractions, multiply by area, then reverse the direction."],
"4B":["Choose the surface model","Identify what arrives, what leaves and which direction is positive. Use absolute temperature for every fourth power."],
"4C":["Gray circuit and guard","For two plates and an insulated guard, use the lower network and the 600 K / 300 K example. Keep the direct path and the path through the guard."],
"6A":["Fin arrays","Start with one fin. Subtract its footprint from the exposed base and apply fin efficiency only to the fin area."],
"6C":["Cylinders and pipes","For pipe layers and the critical insulation radius, use the top section. For a heated solid start at the uniform-source equation and apply both conditions."],
"7B":["Two dimensions","Use the shape factor at the top if supplied. Otherwise sketch the cell around the unknown and balance heat across its faces."],
"8A":["Flat plate, speed to mean h","Draw the flow direction. Match the length and flow regime to a mean coefficient before adding the film to the path."],
"8B":["Wall flux and temperatures","Follow the hot-to-cold path. Use one area convention throughout. The bottom example solves for minimum thickness."],
"8C":["Change a path or input","Keep only the unchanged resistances. For a heater, split its power between the exits using the last equation."],
"5A":["Black surfaces","For black walls use the visible fractions and blackbody emissions. The last example gives the sphere area ratio."],
"5B":["Gray caps, black wall","Write one outgoing balance per unknown radiosity. Use the two-equation shortcut or the concentric-shell example below."],
"5C":["Insulated guard or shield","The guard at the top belongs to a triangular duct. For the two-plate guard use 4C. A separate shield between plates uses the two-gap expression at the bottom."],
"6B":["Pin and ring arrays","Use the upper example for pins. For the ringed tube, follow the bottom example from the bore through the wall to the fin base, then out to the air."],
"7A":["Uniformly heated cylinder","Start with generation inside a radius, then use the outer surface loss and the center condition. Inspect the peak temperature."],
"7C":["Grid, edge and corner","Use symmetry only if reflected boundaries agree. For edges and corners count the actual fractions of each face."]
};
const basics=[
String.raw`\(T\) is temperature. \(s\) means surface, \(\infty\) (infinity) far from the surface, \(m\) the mixed or bulk fluid and \(x\) distance downstream. \(h_x\) is the local convection coefficient in W/(m² K). A bar means average. \(\delta\) (delta) is boundary-layer thickness. \(\mathrm{Pr}\) (Prandtl number) compares momentum and heat spreading. \(\mathrm{Nu}\) (Nusselt number) compares convection to fluid conduction.`,
String.raw`\(U\) is fluid speed. \(\nu\) (nu) is kinematic viscosity in m²/s. \(\mathrm{Re}\) (Reynolds number) compares inertia to viscosity. \(\mathrm{Ra}\) (Rayleigh number) measures buoyancy relative to diffusion. \(k_f\) is fluid conductivity in W/(m K). \(h\) turns a temperature difference into heat flux. Multiply by exposed area to obtain watts.`,
String.raw`\(D_h\) is hydraulic diameter. \(P_h\) is heated perimeter. \(T_i,T_o,T_s,T_m\) are inlet, outlet, surface and bulk temperatures. \(\dot m\) (m dot) is mass flow in kg/s. \(c_p\) is specific heat. Their product tells you the watts needed to raise this stream by one kelvin. \(q_s''\) (q double prime sub s) is surface heat flux in W/m².`,
String.raw`Numbers identify surfaces. \(F_{ij}\) is the fraction leaving \(i\) that reaches \(j\). \(J\) is radiosity, all radiation leaving. \(G\) is irradiation, all radiation arriving. \(E_b\) or \(B\) means blackbody emission. All three use W/m². \(\varepsilon\) (epsilon) is emissivity. \(\sigma\) (sigma) is the Stefan–Boltzmann constant. Fourth powers require kelvins.`,
String.raw`\(k\) is solid conductivity in W/(m K). \(h\) describes exchange with the fluid in W/(m² K). \(b\) marks a base, \(f\) a fin and \(o\) an overall efficiency or an outer radius. \(\eta\) (eta) measures efficiency. \(q'\) means watts per meter, \(\dot q'''\) heat generated per volume in W/m³. On a grid \(P\) is the unknown point and N, S, E, W are compass directions.`,
String.raw`Heat passes through a film between fluid and wall. \(h_i,h_o\) are inside and outside film coefficients. \(k_f\) belongs to the fluid and \(k_j\) to layer \(j\). \(\dot Q\) (Q dot) is heat rate in watts, \(q''\) (q double prime) is heat flux in W/m². \(R\) gives temperature drop per watt, \(R''\) drop per unit flux. \(T_s\) means the solid surface temperature.`
];
const make=(tag,t='')=>{let x=document.createElement(tag);x.textContent=t;return x};
function place(code){
 const p=make("a","Formula Finder "+code+" · "+["left","middle","right"]["ABC".indexOf(code[1])]+" · "+spots[code][0]);
 p.href=guide+"#page="+code[0];p.target="_blank";p.rel="noopener";return p;
}
const mapped={"paper-m1":["1B","1C","1C","1A","1A"],"paper-m1b":["1A","1B","1B","1C","1C"],"paper-m2":["1B","2A","1B","2A","2A"],"paper-f1":["1B","8A","8A","2A","1B"],"paper-f3":["2A","2A","2A","2A","2A","2A"],"paper-f4":["2B","2B","2B","2B","2B","2B"],"paper-m3":["1A","1A","3A","1C","1C"],"paper-m3b":["3B","3B","1A","3B","3B"],"ve-duct":["3A","3A","3A","3A","3B","3B"],"paper-f2":["3A","3A","3B","3B","3B","3B"],"paper-m4":["4A","4C","4C","4C","4C","4C"],"paper-f6":["4A","5A","5B","5B","4C","4C"],"re-sample-rates":["4B","5B","5B","5B","5B","5B"],"paper-m4d":["4C","5C","5C","5C","5C"],"paper-m5":["6C","6A","6B","6A","6B","6A"],"bank-array":["6A","6A","6B","6A","6A","6B"],"bank-cylinder":["7A","7A","7A","7A","7A","7A"],"bank-grid":["7B","7B","7B","7C","7C","7C"],"paper-m5e":["7B","7C","7C","7C","7C"],"bank-radius":["6C","6C","6C","6C","6C"],"paper-m6":["8A","8A","8B","8B","8B","8C"],"paper-m6b":["1A","3C","6C","8A","6C","8A"],"paper-m6c":["8A","8B","8B","8B","8B","8B"],"ve-twofilms":["1A","3C","1A","1B","3C","3C"],"ve-jacket":["1A","6C","6C","8C","8C","8C"],"ve-wind":["2C","8C"],"bank-contact":["8B"],"bank-annulus":["6A","6B"],"re-sample-network":["4A","4C"],"paper-f5":["7B","6C","6A"]};
window.heatSheetLocator=(key,article)=>{
 const codes=window.heatQuestions[key].codes||mapped[key];if(!codes)return;
 const d=make('details');d.className='sheet-map';d.append(make('summary','Find it on the formula sheet'));
 for(const c of new Set(codes)){
  const row=make('section');row.append(place(c),make("p",spots[c][1]));d.append(row);
 }
 article.append(d);
};
window.heatAtStep=(key,n)=>{
 const q=window.heatQuestions[key],code=q.codes[n-1];
 let box=document.getElementById("guide-step");
 if(!box){
   box=make("div");box.id="guide-step";document.getElementById("reader-copy").before(box);
   const d=make("details");d.append(make("summary","Symbols and units"),make("p"));
   box.append(make("div"),make("div"),d);box.children[1].className="guide-how";
 }
 box.firstChild.replaceChildren(place(code));box.children[1].textContent=spots[code][1];
 if(box.dataset.question!==key){
   box.dataset.question=key;box.lastChild.open=false;
   OCWReader.text(box.querySelector("p"),basics[q.slot]);
 }
};
})();
