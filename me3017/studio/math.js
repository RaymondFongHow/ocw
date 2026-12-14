// Same unit definitions as studio.tex. Reuse the board's equation bodies.
const measure3017 = {
  ms:"m/s",acc:"m/s^2",N:"N",kg:"kg",s:"s",Nm:"N\\,m",rs:"rad/s",rd:"rad/s",
  qs:"m^3/s",psu:"Pa/s",lsu:"L/s",mm:"mm",db:"dB",va:"V",damp:"N\\,s/m",
  gain:"N\\,s/m",kn:"N/m",mms:"mm"
};
const symbols3017 = {"\\units":"\\,\\mathrm{#1}", "\\dd":"\\mathrm{d}", "\\der":"\\frac{\\mathrm{d}#1}{\\mathrm{d}#2}", "\\cc":"#1{}^\\circ\\mathrm C"};
for(const [cmd,unit] of Object.entries(measure3017)) symbols3017["\\"+cmd]="\\units{"+unit+"}";
const mathOptions3017 = {macros:symbols3017, displayMode:true, trust:false, strict:'ignore'};
