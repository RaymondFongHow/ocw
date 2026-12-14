// ME 3345 Heat Transfer · Rev D · Hao Fang
// Zero-padded keys follow the lecture player. Every problem can stand alone.
{
  const t = String.raw;
  // Expand authoring pairs to the player's existing object schema.
  const choices = (...pairs) => pairs.map(([label, feedback]) => ({label, feedback}));
  const misses = (...pairs) => pairs.map(([value, feedback]) => ({value, feedback}));
  const hints = (concept, formula, setup) =>
    [["Concept", concept], ["Formula", formula], ["Setup", setup]];
  window.me3345PracticeQuestions = {
    // 00 Heat flux and Fourier’s law
    "00": [
      {
        prompt: t`Two heaters each deliver the same steady heat rate in the positive \(x\) direction. Each spreads its power uniformly over a face. The second face has twice the area. Over the same minute, what changes for the second heater?`,
        diagram: {
          rows: [["Heater 1", t`\(A\)`, t`\(+120\,\mathrm W\)`], ["Heater 2", t`\(2A\)`, t`\(+120\,\mathrm W\)`]],
          caption: "The middle column gives face area. The last column gives total power crossing that face."
        },
        options: [
          { label: "Same flux and twice the energy.", feedback: "Keeping the flux fixed over twice the area would require a more powerful heater. Both heaters here deliver 120 joules each second." },
          { label: "Half the flux and the same energy.", feedback: "Each square meter receives less power, but the two heaters deliver the same total number of joules in a minute." },
          { label: "Half the flux and half the energy.", feedback: "Doubling the area halves the power per square meter. Multiply that density by the whole face area before counting joules." }
        ],
        answer: 1,
        hints: [
          ["Concept", "Imagine dividing the larger face into two patches the size of the smaller face. How much of the total power reaches each patch?"],
          ["Formula", t`The dot on \(\dot Q_x\) means energy per time. The two primes on \(q''_x\) denote power per area. For steady uniform flow, \[q''_x=\dot Q_x/A,\qquad Q_x=\dot Q_x\,t.\]`],
          ["Setup", t`Compare \(120/A\) with \(120/(2A)\). For energy both heaters operate for \(60\,\mathrm s\).`]
        ],
        solution: [
          t`A watt is one joule per second. Each heater transfers \(120\times60=7200\,\mathrm J\) in the minute.`,
          t`The second face shares the same power across twice as much area. Its flux relative to the first is \[\frac{q''_{x,2}}{q''_{x,1}}=\frac{120/(2A)}{120/A}=\frac12.\]`,
          "Check by adding the two patches. Each carries 60 W, so together they carry the original 120 W."
        ]
      },
      {
        prompt: t`A sensor measures a steady \(120\,\mathrm W\) crossing a face of area \(400\,\mathrm{cm^2}\) uniformly from left to right. The positive \(x\) direction points right. Find the signed heat flux \(q''_x\).`,
        unit: t`\(\mathrm{W/m^2}\)`, answer: 3000, tolerance: 0.01,
        feedback: "The positive sign records the direction. Multiplying your flux by the face area recovers the sensor reading.",
        mistakes: [
          { value: -3000, feedback: "The flow follows the positive axis. A minus sign would describe the same power moving left." },
          { value: 120, feedback: "That is the number of watts crossing the whole face. The question asks how many watts cross each square meter." },
          { value: 30, feedback: "Both lengths in a square centimeter need conversion. Square the length conversion factor." },
          { value: 0.3, feedback: "That is power per square centimeter. A square meter contains ten thousand square centimeters." },
          { value: 4.8, feedback: "Multiplying power by area gives watt square meters. Put square meters in the denominator for flux." }
        ],
        tryAgain: "Convert the face area to square meters, then divide the signed power by that area.",
        hints: [
          ["Concept", "The face is smaller than one square meter, so the numerical value in watts per square meter should exceed 120."],
          ["Formula", t`For a face perpendicular to the flow, \[q''_x=\frac{\dot Q_x}{A}.\] Here \(\dot Q_x\) is signed power and \(A\) is the area it crosses.`],
          ["Setup", t`Use \(\dot Q_x=+120\,\mathrm W\). Convert the area with \(1\,\mathrm{cm^2}=(0.01\,\mathrm m)^2\).`]
        ],
        solution: [
          t`Heat travels right, so \(\dot Q_x=+120\,\mathrm W\). The face area is \[A=400(0.01)^2=0.040\,\mathrm{m^2}.\]`,
          t`Spread the power over that area. \[q''_x=\frac{+120}{0.040}=+3000\,\mathrm{W/m^2}.\]`,
          t`Check the total. \(25\) such faces would tile one square meter, carrying \(25\times120=3000\,\mathrm W\).`
        ]
      },
      {
        prompt: t`A flat wall conducts steadily in one dimension with no internal heating. Its conductivity is \(k=0.80\,\mathrm{W/(m\,K)}\) and its face area is \(0.15\,\mathrm{m^2}\). How much signed energy \(Q_x\) crosses it in \(3.0\) minutes? Take rightward as positive.`,
        diagram: {
          rows: [[t`\(20\,^\circ\mathrm C\)`, t`\(0.12\,\mathrm m\)`, t`\(80\,^\circ\mathrm C\)`]],
          caption: t`Left face, wall thickness, right face. The coordinate \(+x\) points to the right.`
        },
        unit: t`\(\mathrm{kJ}\)`, answer: -10.8, tolerance: 0.02,
        feedback: "Energy travels left, toward the cooler face. The negative sign refers to your chosen axis.",
        mistakes: [
          { value: 10.8, feedback: "You have the amount. Which way must heat travel if the hotter face is on the right?" },
          { value: -400, feedback: "You found the flux in watts per square meter. Include the face area and elapsed time." },
          { value: -60, feedback: "That is the signed wall power in watts. Count how many seconds that power acts, then convert joules to kilojoules." },
          { value: -0.18, feedback: "A watt counts joules per second. Convert the three minutes to seconds." },
          { value: -72, feedback: "That is the energy per square meter in kilojoules. Only part of a square meter is exposed." },
          { value: -10800, feedback: "Your result is in joules. Each kilojoule contains one thousand joules." }
        ],
        tryAgain: "Check the sequence from temperature slope to flux, from flux to power, and from power to signed energy.",
        hints: [
          ["Concept", "First predict the sign by locating the hotter face. The slope stays constant because the wall is uniform, steady and has no sources."],
          ["Formula", t`Fourier’s law for a linear profile of thickness \(L\) gives \[q''_x=-k\frac{T_R-T_L}{L}.\] The subscripts denote right and left. Then \(\dot Q_x=Aq''_x\) and \(Q_x=\dot Q_x\,t\).`],
          ["Setup", t`Use the right-minus-left rise \(80-20=60\,\mathrm K\) over \(0.12\,\mathrm m\). Use \(180\,\mathrm s\) and divide joules by \(1000\).`]
        ],
        solution: [
          t`The temperature rises with \(x\). Its slope is \[\frac{80-20}{0.12}=500\,\mathrm{K/m}.\] Celsius and kelvin differences have equal numerical values.`,
          t`Fourier’s minus sign points heat down the temperature slope. \[\begin{aligned}q''_x&=-0.80(500)\\&=-400\,\mathrm{W/m^2}.\end{aligned}\]`,
          t`Multiply by area to obtain the total rate. \[\dot Q_x=-400(0.15)=-60\,\mathrm W.\]`,
          t`Three minutes contain 180 seconds. \[\begin{aligned}Q_x&=(-60)(180)\,\mathrm J\\&=-10.8\,\mathrm{kJ}.\end{aligned}\] The wall passes 10.8 kJ toward the left even though its own temperature stays steady.`
        ]
      },
      {
        prompt: t`A meter samples half the face of a uniform wall without disturbing its steady one-dimensional heat flow. There is no internal heating. You know only the two face temperatures, which differ. What can you conclude?`,
        options: [
          { label: "The same flux crosses the smaller patch. Its power halves, and the temperatures alone cannot give a numerical flux.", feedback: "The patch intercepts fewer watts at the same watts per square meter. The wall’s conductivity and thickness still matter." },
          { label: "The flux doubles because the same power must squeeze through the smaller patch.", feedback: "Only the meter changed size. Heat still crosses the part of the wall outside the meter." },
          { label: "The patch power halves and the temperature drop gives the numerical flux directly.", feedback: "Compare thick insulation and thin copper at the same face temperatures. Their rates per square meter can differ greatly." }
        ],
        answer: 0,
        hints: [
          ["Concept", "Imagine tiling the original face with two identical meters, side by side."],
          ["Formula", t`For a uniform wall with no sources, \(q''_x=-k\,\Delta T/L\), where \(k\) is conductivity and \(L\) is thickness. Patch power is \(Aq''_x\).`],
          ["Setup", t`Replace only \(A\) by \(A/2\). Which equation changes? Which inputs are still missing?`]
        ],
        solution: [
          t`The measurement leaves the wall unchanged. Both halves sample the same flux, so each records \((A/2)q''_x=\dot Q_x/2\).`,
          t`The face temperatures tell us the direction, from hot to cold. We also need \(k/L\) or equivalent information to convert the temperature difference into a flux magnitude.`]
      }
    ],

    // 01 Local energy balances and the heat equation
    "01": [
      {
        prompt: t`Two identical uniform rods conduct in one dimension with no internal heating. Both ends of each rod are at \(58\,^\circ\mathrm C\). Rod A is uniform in temperature. Rod B has a parabolic peak. At this instant, how does the center of B behave?`,
        diagram: {
          rows: [[t`\(58\,^\circ\mathrm C\)`, t`\(58\,^\circ\mathrm C\)`, t`\(58\,^\circ\mathrm C\)`], [t`\(58\,^\circ\mathrm C\)`, t`\(60\,^\circ\mathrm C\)`, t`\(58\,^\circ\mathrm C\)`]],
          caption: "Top row A, bottom row B. Each row shows left end, center and right end."
        },
        options: [
          { label: "Zero local heat flux and no instantaneous temperature change.", feedback: "Zero slope gives zero flux at that point. Look just to either side, where heat leaves the hot region in both directions." },
          { label: "A rightward local heat flux and a falling temperature.", feedback: "The right side loses heat to the right. At the peak itself the tangent is horizontal, so neither direction wins there." },
          { label: "Zero local heat flux and a falling temperature.", feedback: "Flux depends on the slope at the point. Cooling depends on the excess of outgoing over incoming power in a small region around it." }
        ],
        answer: 2,
        hints: [
          ["Concept", "Draw a short slice straddling the peak. Decide which way heat crosses each end."],
          ["Formula", t`With conductivity \(k>0\) and thermal diffusivity \(\alpha>0\), \[\begin{aligned}q''_x&=-k\,\frac{\partial T}{\partial x},\\\frac{\partial T}{\partial t}&=\alpha\,\frac{\partial^2T}{\partial x^2}.\end{aligned}\]`],
          ["Setup", "Use the horizontal tangent for the first derivative and the downward bend for the second."]
        ],
        solution: [
          t`In A, both slope and curvature vanish, so there is zero flux and no instantaneous temperature change. In B, the slope \(\partial T/\partial x\) vanishes at the crest, so no heat crosses the center plane at that instant.`,
          t`The slope changes from positive to negative. The negative curvature gives \(\partial T/\partial t<0\) at fixed position.`,
          "Each half of the hot region sends energy toward its own cooler neighbor. The sensor cools even with zero flux exactly at its location."
        ]
      },
      {
        prompt: t`A thin solid slice has thickness \(5.0\,\mathrm{mm}\). Heat enters and leaves as shown. The slice generates \(20{,}000\,\mathrm{W/m^3}\) internally. Its volumetric heat capacity is \(2.0\times10^6\,\mathrm{J/(m^3\,K)}\). Find the instantaneous rate of change of its average temperature in kelvins per minute. The sides are insulated.`,
        diagram: {
          rows: [[t`\(700\)`, t`\(\rightarrow\ \rightarrow\)`, t`\(1000\)`]],
          caption: t`The arrows show the direction of heat flow. Fluxes in \(\mathrm{W/m^2}\) enter the left face and leave the equal right face.`
        },
        unit: t`\(\mathrm{K/min}\)`, answer: -1.2, tolerance: 0.002,
        feedback: "Generation replaces only a third of the net conduction loss. The remaining deficit cools the slice.",
        mistakes: [
          { value: -0.02, feedback: "That rate is per second. The requested time unit contains 60 seconds." },
          { value: -1.8, feedback: "That is the cooling from conduction alone. Account for the energy generated inside the slice." },
          { value: 0.6, feedback: "That is the warming from generation alone. More power crosses the exit than the entrance." },
          { value: 2.4, feedback: "Count incoming flux positively and outgoing flux negatively before adding the source." },
          { value: 1.2, feedback: "The magnitude fits. The slice exports more power than it receives and generates together." }
        ],
        tryAgain: "Balance power per square meter. Convert both the source and the thermal capacity from a volume basis to an area basis.",
        hints: [
          ["Concept", "Imagine one square meter of face. The volume behind it equals that area times the thickness."],
          ["Formula", t`For thickness \(L\), source density \(\dot q_g\) and volumetric capacity \(C_v\), \[C_vL\frac{\mathrm d\bar T}{\mathrm dt}=q''_{\rm in}-q''_{\rm out}+\dot q_gL.\]`],
          ["Setup", t`Take \(L=0.005\,\mathrm m\). Compare \(700+20{,}000L\) with \(1000\), then divide the difference by \(C_vL\).`]
        ],
        solution: [
          t`Generation per unit face area is \(20{,}000(0.005)=100\,\mathrm{W/m^2}\). Net input per area is \[\begin{aligned}&700-1000+100\\&=-200\,\mathrm{W/m^2}.\end{aligned}\]`,
          t`Each square meter stores \(2.0\times10^6(0.005)=10{,}000\) joules per kelvin. Dividing the net input by this capacity gives \[\frac{\mathrm d\bar T}{\mathrm dt}=\frac{-200}{10{,}000}=-0.020\,\mathrm{K/s}.\]`,
          t`Multiply by 60 to get \(-1.20\,\mathrm{K/min}\). The negative sign agrees with the power deficit.`
        ]
      },
      {
        prompt: t`At one instant a uniform wall has \(T(x)=70-6x-40x^2\), with temperature in degrees Celsius and \(x\) in meters. Its conductivity is \(3.0\,\mathrm{W/(m\,K)}\). What uniform volumetric heating would exactly cancel the local conductive cooling at this instant? Assume one-dimensional conduction.`,
        unit: t`\(\mathrm{W/m^3}\)`, answer: 240, tolerance: 0.1,
        feedback: "A constant curvature means a constant power loss per unit volume. The linear term changes the through-flow without changing that loss.",
        mistakes: [
          { value: 120, feedback: "Differentiating the square twice brings down a factor of two." },
          { value: -240, feedback: "That is the conductive contribution. Choose a source with the opposite sign so storage vanishes." },
          { value: 80, feedback: "You found the magnitude of the curvature in kelvins per square meter. Multiply by the conductivity." },
          { value: 18, feedback: "At the origin this number is the flux in watts per square meter. Look for its change per meter." }
        ],
        tryAgain: "Set the time derivative to zero in the local energy balance. Only the quadratic term survives two spatial derivatives.",
        hints: [
          ["Concept", "Ask how rapidly the outgoing flux increases with position. Internal heating must replace that difference."],
          ["Formula", t`For zero temperature change with constant \(k\), \[0=k\,\frac{\partial^2T}{\partial x^2}+\dot q_g.\]`],
          ["Setup", t`The first derivative is \(-6-80x\). Differentiate once more, then solve for \(\dot q_g\).`]
        ],
        solution: [
          t`The profile has slope \(-6-80x\) and curvature \(-80\,\mathrm{K/m^2}\). Conduction therefore contributes \(3(-80)=-240\,\mathrm{W/m^3}\).`,
          t`For zero net storage, \[\dot q_g=-3(-80)=240\,\mathrm{W/m^3}.\]`,
          t`Check using flux. \(q''_x=18+240x\) in \(\mathrm{W/m^2}\), so each meter adds \(240\,\mathrm{W/m^2}\) to the through-flow. The source supplies exactly that increase.`
        ]
      }
    ],

    // 02 Surface energy balances and boundary conditions
    "02": [
      {
        prompt: t`Air cools the left face of a wall. The coordinate \(x\) increases to the right, into the wall. The face is hotter than the air. Which pair gives the signs of the outward heat flux \(q''_n\) and the temperature slope at the surface? Assume steady convection only at that face.`,
        diagram: { rows: [["Cool air", t`\(x=0\)`, "Solid"]], caption: t`The outward normal points left into the air. The positive \(x\) axis points right.` },
        options: choices(
          [t`\(q''_n>0,\ \mathrm dT/\mathrm dx<0\)`, "That slope sends heat to the right. The wall is losing heat through its left face."],
          [t`\(q''_n<0,\ \mathrm dT/\mathrm dx>0\)`, "The component along the rightward axis is negative. Outward on this face points left."],
          [t`\(q''_n>0,\ \mathrm dT/\mathrm dx>0\)`, "Temperature increases into the solid. Heat flows leftward along the outward normal."]),
        answer: 2,
        hints: hints("Stand at the surface facing out of the solid. Decide whether heat moves toward you or away into the air.",
          t`At a bare surface, \(q''_n=h(T_s-T_\infty)\). Here \(h>0\) is the convection coefficient, \(T_s\) the surface temperature and \(T_\infty\) the air temperature.`,
          t`On the left face \(q''_n=-q''_x\). Apply \(q''_x=-k\,\mathrm dT/\mathrm dx\) with \(k>0\).`),
        solution: [
          t`The hot surface loses energy, so \(q''_n>0\). A normal is a direction perpendicular to the surface, chosen outward here.`,
          t`Leftward heat flow gives \(q''_x<0\). The minus sign in Fourier’s law therefore requires a positive temperature slope. The surface cools relative to the adjacent interior.`]
      },
      {
        prompt: t`A wall’s left face is at \(50\,^\circ\mathrm C\) in air at \(25\,^\circ\mathrm C\). Its convection coefficient is \(12\,\mathrm{W/(m^2\,K)}\). Net radiation to a cooler enclosure removes \(100\,\mathrm{W/m^2}\). With no surface storage or source, find the conductive flux just inside the wall, positive to the right.`,
        unit: t`\(\mathrm{W/m^2}\)`, answer: -400, tolerance: 0.1,
        feedback: "Conduction supplies both losses. At the left face that requires power flowing toward decreasing position.",
        mistakes: misses([400,"You found the outward flux. Convert it to the specified rightward component."],
          [-300,"Convection accounts for only one loss. The enclosure also receives radiation."],
          [-200,"Both heat paths carry energy away from the surface. Add their outward rates."]),
        tryAgain: "Balance outward losses first, then convert the direction to the specified axis.",
        hints: hints("Draw a thin skin over the surface. Each watt that leaves for the air or enclosure must arrive through the solid.",
          t`The outward requirement is \(q''_n=h(T_s-T_\infty)+q''_{\rm rad}\), with radiation already given as a net loss.`,
          t`Use \(12(50-25)\) for convection. The outward normal at the left face points opposite \(+x\).`),
        solution: [
          t`The air removes \(12(25)=300\,\mathrm{W/m^2}\). Adding radiation gives \(300+100=400\,\mathrm{W/m^2}\) outward.`,
          t`The solid must supply that flux toward the left. Thus \(q''_x=-400\,\mathrm{W/m^2}\). The surface balance closes because \(400-300-100=0\).`]
      },
      {
        prompt:"A wall with uniform internal heating is cooled identically on both sides. You model only the right half. Which data belong at the center and at the exposed surface if only the air temperature and convection coefficient are controlled?",
        options:choices(
          ["Zero center temperature and a prescribed surface temperature.","Symmetry fixes the slope at the center. It supplies no absolute temperature there."],
          ["Zero center flux and a surface convection balance.","Equal conditions on both sides forbid net transfer across the symmetry plane. The surface temperature adjusts to pass the heat into the air."],
          ["Zero center flux and surface temperature equal to the air temperature.","Setting these temperatures equal would eliminate the very convection needed to remove generated heat."]),
        answer:1,
        hints:hints("Reflect the solution in the middle of the wall. A preferred direction across that plane would break symmetry.",
          t`For positive conductivity, \(q''_x=-k\,\mathrm dT/\mathrm dx\). At the right face, outward flux equals \(h(T_s-T_\infty)\).`,
          "At the center ask whether you know the temperature or its slope. At the air boundary ask which temperature the thermostat sets."),
        solution:[
          t`Set \(x=0\) at the center. Mirror symmetry requires \(\mathrm dT/\mathrm dx=0\) there, the same mathematical condition as insulation.`,
          t`At the right face conduction supplies convection. \[-k\,\frac{\mathrm dT}{\mathrm dx}=h(T_s-T_\infty).\] The air temperature \(T_\infty\) is known. The surface temperature \(T_s\) follows from the solution.`]
      }
    ],

    // 03 Thermal resistance and composite walls
    "03": [
      {
        prompt: t`A metal support takes up \(1\%\) of a panel’s face and spans its entire thickness. The remaining \(99\%\) is insulation. Metal conducts 200 times as well. With both faces held at uniform, different temperatures and negligible contact resistance, which path carries more heat?`,
        diagram: {rows:[["Hot", "Metal", "Cold"], ["Hot", "Foam", "Cold"]], caption:"Two full-thickness paths share the same hot and cold faces. Rows show connectivity, not area."},
        options: choices(
          ["The support.", "Its much larger conductivity outweighs its smaller cross section."],
          ["The insulation.", "Area alone favors the insulation. Compare the product of conductivity and area for each path."],
          ["They carry equal rates.", "Paths in parallel share the temperature drop. Equal rates would also require equal conductances."]),
        answer: 0,
        hints: hints("Imagine separating the two paths while keeping each face at its original temperature.",
          t`The conductance of a slab is \(G=kA/L\) in watts per kelvin. Its heat rate is \(G\,\Delta T\).`,
          t`Cancel the common thickness and temperature drop. Compare \(200(0.01)\) with \(1(0.99)\).`),
        solution: [
          t`Both paths span the same two temperatures. The ratio of their heat rates is \[\frac{\dot Q_m}{\dot Q_i}=\frac{200(0.01)}{0.99}\approx2.02.\]`,
          t`The support carries \(2/(2+0.99)\approx67\%\) of the heat. Even a narrow piece of metal can bypass most of the insulation.`]
      },
      {
        prompt: t`Two slabs pass heat steadily in series from \(90\) to \(30\,^\circ\mathrm C\). Their total resistances, hot slab first, are \(0.20\) and \(0.30\,\mathrm{K/W}\). The joint has area \(0.20\,\mathrm{m^2}\) and area-specific resistance \(R''_c=0.020\,\mathrm{m^2\,K/W}\). Find the temperature just after the joint on its cold side.`,
        diagram: {rows:[["Hot slab","Joint","Cold slab"]],caption:"Read left to right along the heat path. The two faces of the joint can differ in temperature."},
        unit:t`\({}^\circ\mathrm C\)`,answer:60,tolerance:.02,
        feedback:"The cold slab needs a 30 K drop to pass the same power as the other two elements.",
        mistakes: misses([70,"That is the hot side of the joint. Include the drop across the contact."],
          [66,"This value follows from neglecting the joint. Convert its area-specific resistance to kelvins per watt."],
          [100,"This is the common heat rate in watts. Use it to find the temperature rise above the cold face."]),
        tryAgain:"Start at the known cold face. Move backward across only the cold slab using the full circuit’s heat rate.",
        hints:hints("A contact resists heat even though it has negligible thickness. The heat rate is the same in each series element.",
          t`Use \(R_c=R''_c/A\) to get the resistance of the entire joint. Then \(\dot Q=\Delta T/\sum R\).`,
          t`The cold side of the joint lies \(0.30\dot Q\) kelvins above \(30\,^\circ\mathrm C\).`),
        solution:[
          t`The joint resistance is \(0.020/0.20=0.10\,\mathrm{K/W}\). The series total is \(0.20+0.10+0.30=0.60\,\mathrm{K/W}\).`,
          t`The heat rate is \(60/0.60=100\,\mathrm W\). Starting from the cold face gives \[\begin{aligned}T_{c,\rm joint}&=30+100(0.30)\\&=60\,^\circ\mathrm C.\end{aligned}\]`,
          t`Check from the hot side. The hot slab drops \(20\,\mathrm K\) and the joint another \(10\,\mathrm K\). This also gives \(90-20-10=60\,^\circ\mathrm C\).`]
      }
    ],

    // 04 Radial conduction and critical insulation radius
    "04": [
      {
        prompt:t`A long wire and a small sphere each have a bare radius of \(6\,\mathrm{mm}\). Both surfaces stay equally hot in cooler air. Add a very thin coat with \(k=0.040\,\mathrm{W/(m\,K)}\). Hold the outside convection coefficient at \(10\,\mathrm{W/(m^2\,K)}\). How does heat loss initially change? Ignore radiation.`,
        options:choices(
          ["It falls for both.", "An added layer also expands the convecting surface. For a small sphere that area gain can dominate."],
          ["It falls for the wire and rises for the sphere.", "The starting radius lies between the two radii of maximum heat loss."],
          ["It rises for the wire and falls for the sphere.", "The sphere gains external area faster than the wire. Check which geometry has the larger critical radius."]),
        answer:1,
        hints:hints("The coat adds conduction resistance but reduces the external film resistance. Compare the starting radius to the peak-loss radius.",
          t`The critical outer radius is \(k/h\) for a long cylinder and \(2k/h\) for a sphere. Heat loss increases with radius below the peak.`,
          t`Convert \(0.040/10\) meters to millimeters, then double it for the sphere.`),
        solution:[
          t`The cylinder’s critical radius is \(4\,\mathrm{mm}\). The sphere’s is \(8\,\mathrm{mm}\). The actual radius is \(6\,\mathrm{mm}\) in both cases.`,
          "The coated wire starts beyond maximum loss, so its heat loss decreases. The sphere starts below maximum loss and initially loses more. Further thickening eventually reverses that trend."]
      },
      {
        prompt:t`Insulation surrounds a \(2.0\,\mathrm m\) length of pipe. Its inner and outer diameters are \(40\) and \(80\,\mathrm{mm}\). The insulation surfaces stay at \(90\) and \(30\,^\circ\mathrm C\), respectively. For steady radial conduction with \(k=0.080\,\mathrm{W/(m\,K)}\), find the total outward heat rate. Ignore ends and internal sources.`,
        unit:t`\(\mathrm W\)`,answer:87.0213147231,tolerance:.1,
        feedback:"Doubling the diameter doubles the local conduction area. The total rate is constant as the outward flux falls.",
        mistakes:misses([43.51065736,"That is the rate per meter. Include the two-meter length."],
          [200.373982,"Radial integration produces the natural logarithm. Check the logarithm key."],
          [60.318579,"This uses the inner area throughout the layer. Area grows continuously with radius."]),
        tryAgain:"Use the ratio of outer to inner diameter in a natural logarithm. Include the full axial length.",
        hints:hints("Steady heat passes through successive cylindrical shells. At each radius, multiply the local circumference by the axial length.",
          t`A shell has \(\mathrm dR=\mathrm dr/(2\pi rkL)\). Integration gives \[R=\frac{\ln(D_o/D_i)}{2\pi kL}.\]`,
          t`Both diameters use the same unit, so their ratio is \(80/40=2\). Divide \(60\,\mathrm K\) by the resistance.`),
        solution:[
          t`Since \(r_o/r_i=D_o/D_i\), the resistance in kelvins per watt is \[R=\frac{\ln 2}{2\pi(0.080)(2)}\approx0.6895.\]`,
          t`The total rate is \(\dot Q=60/0.6895\approx87.0\,\mathrm W\). The outer area is twice the inner area, so the same watts cross at half the local flux.`]
      }
    ],

    // 05 Heat generation in walls and cylinders
    "05": [
      {
        prompt:"A slab generates heat uniformly. Both faces initially stay at the same fixed temperature. You insulate the left face and keep the right face at its original temperature. Where is the hottest point after the slab reaches its new one-dimensional steady state?",
        diagram:{rows:[["Insulated","Heated slab","Fixed T"]],caption:"Only the right face can remove heat. Generation is uniform across the slab."},
        options:choices(
          ["At the center.", "Uniform generation gives a central peak only when the two sides provide symmetric cooling."],
          ["At the right face.", "The right face passes the largest heat flux. A large flux means a steep slope, which need not mark a high temperature."],
          ["At the left face.", "The slope starts at zero and becomes more negative as more generated heat crosses each section."]),
        answer:2,
        hints:hints("Start at the insulated face and count how much heat has been generated to the left of an imaginary cut.",
          t`With \(x\) measured rightward, the cut carries \(q''_x=\dot q_gx\) per area, where \(\dot q_g>0\) is generation per volume.`,
          t`Use \(\mathrm dT/\mathrm dx=-q''_x/k\). Check its sign at zero and at positive \(x\).`),
        solution:[
          t`Insulation sets \(q''_x(0)=0\). Every slice adds heat, so \(q''_x\) becomes positive for every \(x>0\).`,
          t`Temperature must decrease to the right. Integrating the slope gives \[T(x)=T(0)-\frac{\dot q_gx^2}{2k}.\] The largest value is at the insulated left face.`]
      },
      {
        prompt:t`A long solid cylinder generates \(2.4\times10^6\,\mathrm{W/m^3}\) uniformly. Its radius is \(10\,\mathrm{mm}\), conductivity \(3.0\,\mathrm{W/(m\,K)}\), and surface temperature \(40\,^\circ\mathrm C\). Find its steady center temperature with only radial conduction.`,
        unit:t`\({}^\circ\mathrm C\)`,answer:60,tolerance:.02,
        feedback:"The center is hottest even though its heat flux vanishes by symmetry.",
        mistakes:misses([20,"That is the temperature rise above the surface. Add the known surface temperature."],
          [80,"A plane wall has a factor of two in the denominator. The cylinder’s growing area changes that factor."],
          [45,"The given length is a radius already. Halving it again reduces the rise by a factor of four."]),
        tryAgain:"Balance heat produced inside a cylindrical core against the heat crossing its curved surface, then integrate the slope.",
        hints:hints("Per unit length the generating volume scales with radius squared while the heat transfer area scales with radius.",
          t`Conservation gives \(2\pi r q''_r=\pi r^2\dot q_g\) per unit length. Fourier’s law gives \(-k\,\mathrm dT/\mathrm dr=q''_r\).`,
          t`Integrate \(\dot q_g r/(2k)\) from zero to \(R=0.010\,\mathrm m\) for the center-to-surface rise.`),
        solution:[
          t`The local flux is \(\dot q_g r/2\). It vanishes at the axis and increases linearly toward the rim.`,
          t`Integrating the negative slope inward gives \[T(0)-T(R)=\frac{\dot q_gR^2}{4k}.\]`,
          t`The rise is \(2.4\times10^6(0.010)^2/12=20\,\mathrm K\). Thus \(T(0)=40+20=60\,^\circ\mathrm C\).`]
      }
    ],

    // 06 Straight fins and tip conditions
    "06": [
      {
        prompt:"A straight fin of uniform cross section has a hot base, insulated tip and sides cooled by air. You double its length while keeping the base temperature, material, cross section and convection coefficient fixed. What happens to its steady heat removal?",
        options:choices(
          ["It stays fixed because the tip is insulated.","The insulated tip prevents axial heat loss there. Heat can still leave through the sides."],
          ["It increases by less than a factor of two.","The added length helps, but the cooler material near the tip has less temperature excess to drive convection."],
          ["It doubles because side area doubles.","That prediction would require the entire fin to stay at the same temperature as its base."]),
        answer:1,
        hints:hints("Compare a short, nearly isothermal fin with a very long fin whose remote end approaches the air temperature.",
          t`For an insulated tip, \(\dot Q=M\tanh(mL)\). Here \(M\) is the infinite-fin heat rate, \(m>0\) is the decay parameter and \(L\) is length.`,
          t`Use \(\tanh(2u)=2\tanh u/(1+\tanh^2u)\) with \(u=mL>0\).`),
        solution:[
          t`Divide the two predictions. The common prefactor cancels. \[\frac{\dot Q(2L)}{\dot Q(L)}=\frac{2}{1+\tanh^2(mL)}.\]`,
          t`Since \(0<\tanh(mL)<1\), the ratio lies between one and two. Short fins nearly double their heat rate. Very long fins gain little.`]
      },
      {
        prompt:t`A straight fin has an insulated tip and length \(75\,\mathrm{mm}\). Its decay parameter is \(m=20\,\mathrm{m^{-1}}\). The same fin extended to infinite length would transfer \(12\,\mathrm W\). The bare patch it covers would transfer \(2.0\,\mathrm W\). Find its effectiveness, the ratio of actual fin heat rate to bare-patch heat rate. Give two decimals.`,
        unit:t`\(\mathrm{dimensionless}\)`,answer:5.43088952187,tolerance:.01,
        feedback:"This fin transfers over five times what its footprint would transfer. Effectiveness can exceed one.",
        mistakes:misses([6,"That is the limiting effectiveness at infinite length. Include the finite-length factor."],
          [.60343,"That is fin efficiency, which compares with the entire fin area held at base temperature."],
          [10.8618,"You have the actual watts removed. Divide by the watts from the bare patch."]),
        tryAgain:"Use the insulated-tip correction, then normalize by the heat transfer from the covered patch.",
        hints:hints("The specified infinite-length rate bounds the actual heat removal from above.",
          t`For an insulated tip, \(\dot Q_f=\dot Q_\infty\tanh(mL)\). Effectiveness is \(\varepsilon_f=\dot Q_f/\dot Q_{\rm bare}\).`,
          t`Convert \(75\,\mathrm{mm}\) to \(0.075\,\mathrm m\). Use hyperbolic tangent at \(20(0.075)\).`),
        solution:[
          t`The dimensionless length is \(mL=1.50\). The heat rate is \(12\tanh(1.50)=10.862\,\mathrm W\).`,
          t`Divide by the displaced patch’s rate. \[\varepsilon_f=10.862/2.0\approx5.43.\] This is below the infinite-fin limit of six.`]
      }
    ],

    // 07 Annular fins and fin arrays
    "07": [
      {
        prompt:"A ring fin sits snugly around a tube. You already included both annular faces and the exposed outer rim in the fin area. Which area should be subtracted from the bare tube’s outside area for each ring?",
        options:choices(
          [t`The contact band \(2\pi r_1t\).`,"The inner rim wraps around the tube and blocks a band one fin thickness wide."],
          [t`One annular face \(\pi(r_2^2-r_1^2)\).`,"That horizontal ring exchanges heat with air. The attachment is on the cylindrical tube."],
          [t`The outer rim \(2\pi r_2t\).`,"The outer rim is exposed to air. The tube touches the smaller radius."]),
        diagram:{rows:[[t`\(r_1\)`,t`\(t\)`,t`\(r_2\)`]],caption:"Inner radius at tube, axial thickness, outer radius at tip."},
        answer:0,
        hints:hints("Imagine peeling the contact surface off the tube and unrolling it flat.",
          t`A cylindrical band has area \(A=(2\pi r)\times\text{width}\).`,
          "Use the tube circumference and the axial width covered by a single ring."),
        solution:[
          t`One footprint is a rectangle of length \(2\pi r_1\) and width \(t\) when unrolled. Its area is \(2\pi r_1t\).`,
          t`For \(N\) nonoverlapping fins on tube length \(\ell\), the exposed tube area is \(2\pi r_1(\ell-Nt)\). It vanishes if the rings cover the whole length.`]
      },
      {
        prompt:t`A ring has inner radius \(10\,\mathrm{mm}\), outer radius \(29\,\mathrm{mm}\), thickness \(2\,\mathrm{mm}\), conductivity \(100\,\mathrm{W/(m\,K)}\) and \(h=80\,\mathrm{W/(m^2\,K)}\). Use the corrected-radius chart excerpt. Enter the fin efficiency as a decimal.`,
        diagram:{rows:[[t`\(X\)`,t`\(R=2\)`,t`\(R=3\)`],["0.20","0.964","0.956"],["0.40","0.871","0.846"]],
          caption:t`Rows give chart coordinate \(X\). Columns use corrected radius ratio \(R=r_{2c}/r_1\). Entries are fin efficiencies.`},
        unit:t`\(\mathrm{dimensionless}\)`, answer:.846,tolerance:.001,
        feedback:"The radial extension sets the horizontal coordinate. The corrected outer radius selects the curve.",
        mistakes:misses([.871,"The coordinate is right. The curve label uses the corrected outer radius divided by the inner radius, not the extension divided by the inner radius."],
          [.956,"Your radius ratio fits. Recheck the corrected radial length and convert both thickness and length to meters."],
          [.4,"That is the chart coordinate. Follow that row to the radius-ratio column."],
          [84.6,"Enter a fraction between zero and one. Divide a percent by 100."]),
        tryAgain:"First correct the rim. Use the corrected length in the chart coordinate and the corrected radius in the ratio.",
        hints:hints("The rim correction adds half the thickness to the outer radius. Heat travels only from the tube to that corrected rim.",
          t`Use \(r_{2c}=r_2+t/2\) and \(L_c=r_{2c}-r_1\). The chart uses \[X=L_c\sqrt{h/(kt)}.\]`,
          t`Use \(r_{2c}=30\,\mathrm{mm}\), \(L_c=0.020\,\mathrm m\) and \(t=0.002\,\mathrm m\).`),
        solution:[
          t`The corrected ratio is \(30/10=3\). The radial extension is \(30-10=20\,\mathrm{mm}\).`,
          t`Compute the chart coordinate. \[\begin{aligned}X&=0.020\sqrt{\frac{80}{100(0.002)}}\\&=0.40.\end{aligned}\]`,
          t`The \(0.40\) row under \(R=3\) gives \(\eta_f=0.846\). The fin delivers about \(85\%\) of the rate possible with its whole surface at the base temperature.`]
      },
      {
        prompt:t`Ten rings on an isothermal tube each cover \(0.0002\,\mathrm{m^2}\) of a \(0.040\,\mathrm{m^2}\) tube surface. Each ring exposes \(0.006\,\mathrm{m^2}\) to air and has efficiency \(0.80\). With \(h=20\,\mathrm{W/(m^2\,K)}\) everywhere and the tube \(30\,\mathrm K\) above air, find total heat removal.`,
        unit:t`\(\mathrm W\)`,answer:51.6,tolerance:.02,
        feedback:"The bare tube and rings are parallel paths. Only ring area is discounted for fin efficiency.",
        mistakes:misses([52.8,"You let air cool the tube under the rings. Remove all ten footprints."],
          [28.8,"That is the contribution from the fins alone. Include exposed tube between the rings."],
          [58.8,"This assumes every fin is at tube temperature. Apply efficiency to the fin area."]),
        tryAgain:"Sum bare-tube heat and actual fin heat separately. Count each exposed surface once.",
        hints:hints("Separate the tube area still touching air from the total fin area.",
          t`For \(N\) rings, the effective area is \(A_b+N\eta_f A_f\). Here \(A_b\) is exposed base and \(A_f\) is air-side area per ring.`,
          t`Subtract \(10(0.0002)\) from \(0.040\). Add \(10(0.80)(0.006)\), then multiply by \(h\Delta T\).`),
        solution:[
          t`The tube has \(0.038\,\mathrm{m^2}\) exposed. The effective ring area is \(0.048\,\mathrm{m^2}\).`,
          t`Add the two areas to get \(0.086\,\mathrm{m^2}\). \[\begin{aligned}\dot Q&=20(30)(0.086)\\&=51.6\,\mathrm W.\end{aligned}\] The same bare tube would lose \(24\,\mathrm W\) at unchanged \(h\).`]
      }
    ],

    // 08 Two-dimensional conduction and shape factors
    "08": [
      {
        prompt:"A pipe lies beneath an isothermal ground surface in uniform soil. You know the steady conduction shape factor between the pipe and ground. A designer asks for total heat loss and the temperature at a buried cable nearby. Which can that one factor predict directly?",
        options:choices(
          ["Both quantities.","The factor sums the effect of the whole field. It gives no position-dependent values at the cable."],
          ["Only the cable temperature.","There is no cable coordinate in the shape factor. It relates two specified surfaces."],
          ["Only the total rate, given conductivity and the two surface temperatures.","A scalar conductance is sufficient for a total rate. Cable temperature requires the spatial field."]),
        answer:2,
        hints:hints("Imagine two different cable locations that leave the pipe geometry unchanged.",
          t`For shape factor \(S\) and conductivity \(k\), \(\dot Q=kS(T_1-T_2)\).`,
          "Look for the coordinates of the cable in that equation. A temperature field would depend on both coordinates."),
        solution:[
          t`The product \(kS\) has units of \(\mathrm{W/K}\). Multiplying by the surface temperature difference gives the integrated heat rate.`,
          t`For the cable, solve for \(T(x,y)\) with the actual boundaries, for example by separation of variables in a suitable geometry or by a numerical grid. Heat crosses isotherms toward lower temperature in isotropic soil.`]
      },
      {
        prompt:t`A long pipe has outside diameter \(0.10\,\mathrm m\). Its crown is \(0.20\,\mathrm m\) below level ground. The pipe exterior stays \(30\,\mathrm K\) above the ground surface. Find the steady loss from a \(3.0\,\mathrm m\) segment in source-free soil with \(k=1.2\,\mathrm{W/(m\,K)}\). Use the exact buried-cylinder shape factor and neglect ends.`,
        unit:t`\(\mathrm W\)`,answer:296.010573482,tolerance:.15,
        feedback:"The center depth includes the pipe radius. Deeper burial increases the resistance and reduces the loss.",
        mistakes:misses([328.861,"You used crown depth. Add the radius to reach the axis."],
          [98.6702,"That is heat loss per meter. Include the full segment length."],
          [273.856,"You added a full diameter to the crown depth. The axis is only one radius lower."]),
        tryAgain:"Use the depth to the axis and inverse hyperbolic cosine. The shape factor already contains length.",
        hints:hints("Heat spreads toward a plane rather than a second concentric cylinder. Use the buried-pipe geometry.",
          t`For center depth \(z\), diameter \(D\) and length \(\ell\), \[\begin{aligned}S&=\frac{2\pi\ell}{\operatorname{acosh}(2z/D)},\\\dot Q&=kS\Delta T.\end{aligned}\]`,
          t`Use \(z=0.20+0.05\,\mathrm m\). Evaluate \(\operatorname{acosh}(u)=\ln(u+\sqrt{u^2-1})\).`),
        solution:[
          t`The axis is \(0.25\,\mathrm m\) deep, so \(2z/D=5\). The denominator is \(\ln(5+\sqrt{24})=2.2924\).`,
          t`The shape factor is \(2\pi(3)/2.2924=8.2225\,\mathrm m\). The heat loss is \(1.2(8.2225)(30)\approx296\,\mathrm W\).`,
          "Moving the pipe deeper increases the denominator. Less heat escapes for the same temperature difference."]
      }
    ],

    // 09 Steady finite differences and boundary nodes
    "09": [
      {
        prompt:t`A trial temperature for a steady grid node gives a residual of \(+6\,\mathrm W\), defined as net power entering. Neighbor and air temperatures stay fixed. All connecting conductances are positive and constant. How should the trial temperature change?`,
        options:choices(
          ["Lower it.","Cooling the node increases the inward driving difference on each path. The positive imbalance grows."],
          ["Raise it.","A warmer node receives less from hotter neighbors and loses more to colder ones. Both effects reduce net input."],
          ["Keep it because the problem is steady.","Steady state requires zero net input. The trial value fails that condition."]),
        answer:1,
        hints:hints("A positive net input would warm a real piece of material.",
          t`A path of conductance \(G_i\) contributes \(G_i(T_i-T_P)\) to node \(P\).`,
          t`Raising the trial value by one kelvin changes the net input by \(-\sum G_i\) watts when conductances are in watts per kelvin.`),
        solution:[
          t`For a change \(\delta T_P\), the new residual is \(6-(\sum G_i)\delta T_P\) in watts.`,
          t`Setting it to zero gives \(\delta T_P=6/\sum G_i>0\). A small residual after correction confirms local energy conservation.`]
      },
      {
        prompt:t`An edge node has no source. Its inward solid neighbor is at \(80\,^\circ\mathrm C\) with conductance \(2\,\mathrm{W/K}\). Two neighbors along the edge are at \(50\) and \(30\,^\circ\mathrm C\), each connected by \(1\,\mathrm{W/K}\). The exposed edge convects to \(20\,^\circ\mathrm C\) air with \(hA=2\,\mathrm{W/K}\). Find the steady node temperature to one decimal place.`,
        unit:t`\({}^\circ\mathrm C\)`,answer:46.6666666667,tolerance:.051,
        feedback:"The node is closer to the strongly coupled temperatures. The four path rates sum to zero before rounding.",
        mistakes:misses([45,"That is an unweighted average. The inward path and air each have twice the conductance of an edge neighbor."],
          [60,"That would be an insulated edge. Air removes heat from the node."],
          [52,"That treats the air connection as one watt per kelvin. Its conductance is two."]),
        tryAgain:"Write each incoming rate as conductance times the difference between the known temperature and the trial value.",
        hints:hints("Convection replaces the missing neighbor across the boundary. Its conductance is already supplied.",
          t`At steady state \(\sum G_i(T_i-T_P)=0\). Solve for \(T_P=\sum G_iT_i/\sum G_i\).`,
          t`Use weights \(2,1,1,2\) for \(80,50,30,20\) respectively.`),
        solution:[
          t`The weighted numerator is \(2(80)+50+30+2(20)=280\). The total conductance is \(6\,\mathrm{W/K}\).`,
          t`The result is \(T_P=280/6\approx46.7\,^\circ\mathrm C\). It lies between the coolest and hottest neighbors.`,
          t`Check the residual using the unrounded value. The four incoming rates in watts sum to \[\frac{200+10-50-160}{3}=0.\]`]
      }
    ],

    // 10 Lumped capacitance and the Biot number
    "10": [
      {
        prompt:t`A spherical probe is cooled over its entire surface. Its radius changes from \(6\) to \(12\,\mathrm{mm}\). Material conductivity stays \(2.0\,\mathrm{W/(m\,K)}\) and \(h=60\,\mathrm{W/(m^2\,K)}\). Which probe passes the usual \(\mathrm{Bi}<0.1\) screening test for a single uniform temperature?`,
        options:choices(
          ["Both probes.","The larger probe has more surface, but its volume grows even faster. Check how volume per unit area changes."],
          ["Only the smaller probe.","Its internal temperature differences are small by the usual criterion. The larger one warrants a spatial check."],
          ["Neither probe.","Using the full radius here overestimates the lumped Biot number by a factor of three."]),
        answer:1,
        hints:hints("A probe can behave almost uniformly when heat moves through its interior much more readily than it escapes to the fluid.",
          t`For lumping, \(\mathrm{Bi}=hL_c/k\) with \(L_c=V/A_s\), volume divided by exposed area.`,
          t`A sphere has \(V=4\pi R^3/3\) and \(A_s=4\pi R^2\). Cancel common factors before substituting meters.`),
        solution:[
          t`For a sphere \(L_c=R/3\). The two lengths are \(0.002\) and \(0.004\,\mathrm m\).`,
          t`Thus \(60(0.002)/2=0.060\) and \(60(0.004)/2=0.120\). Only the small probe falls below \(0.1\). This is an accuracy guideline, so check a spatial model if accuracy is critical.`]
      },
      {
        prompt:t`A small part cools from \(100\,^\circ\mathrm C\) toward \(20\,^\circ\mathrm C\) air. Its thermal capacity is \(120\,\mathrm{J/K}\), convection coefficient \(20\,\mathrm{W/(m^2\,K)}\) and exposed area \(0.040\,\mathrm{m^2}\). Lumping is valid. With only convection and constant properties, how many seconds to reach \(40\,^\circ\mathrm C\)? Give the nearest second.`,
        unit:t`\(\mathrm s\)`,answer:207.944154168,tolerance:.5,
        feedback:"The excess above air drops from 80 to 20 kelvins. That takes two half-lives.",
        mistakes:misses([150,"That is the time constant. It leaves about 37 percent of the initial excess."],
          [137.44361,"You divided the Celsius readings directly. Measure both temperatures relative to the air."],
          [103.97208,"One half-life takes the part to 60 degrees Celsius. Another halving of the excess is needed."]),
        tryAgain:"Form the final-to-initial temperature excess ratio, then use a natural logarithm to solve for elapsed time.",
        hints:hints("Cooling slows as the object approaches the air temperature. Equal fractions of the remaining excess disappear in equal time intervals.",
          t`Write \(\theta=T-T_\infty\) for excess over air. With capacity \(C\), \[\theta/\theta_i=e^{-t/\tau},\quad\tau=C/(hA_s).\]`,
          t`Use \(\theta/\theta_i=(40-20)/(100-20)\). Taking the natural log gives \(-t/\tau\).`),
        solution:[
          t`The conductance is \(20(0.040)=0.80\,\mathrm{W/K}\), so \(\tau=120/0.80=150\,\mathrm s\).`,
          t`Only \(20/80=1/4\) of the original excess remains. \[t=-150\ln(1/4)\approx208\,\mathrm s.\]`,
          t`The answer exceeds one time constant, as expected for a remaining fraction below \(1/e\).`]
      }
    ],

    // 11 Transient conduction in finite solids
    "11": [
      {
        prompt:"A hot slab initially has uniform temperature. Cooler air reaches both faces equally. Internal gradients matter. After some cooling, a colleague treats the center temperature as the temperature everywhere when estimating the energy already released. What bias does that introduce?",
        options:choices(
          ["It underestimates energy released.","The cooler outer material has already surrendered more energy per unit volume than the center."],
          ["It gives the exact result by symmetry.","Symmetry gives zero slope at the center. It does not make the temperature uniform."],
          ["It overestimates energy released.","The center stays warmer than most of the material. Using it makes the inferred drop from the initial temperature smaller."]),
        answer:0,
        hints:hints("Sketch a warm center and two cooler faces. Where does the volume-average temperature lie?",
          t`With constant mass \(m\) and specific heat \(c\), heat released is \(mc(T_i-\bar T)\), where \(\bar T\) is the volume average.`,
          t`Compare \(T_i-T_{\rm center}\) with \(T_i-\bar T\) when the center is the warmest point.`),
        solution:[
          t`During cooling the surface loses energy first. With a gradient, \(T_s<\bar T<T_{\rm center}\).`,
          t`Replacing \(\bar T\) by the center temperature leaves too much stored energy in the estimate. The missed release is \(mc(T_{\rm center}-\bar T)>0\).`]
      },
      {
        prompt:t`A \(40\,\mathrm{mm}\) thick slab starts at \(100\,^\circ\mathrm C\) and cools symmetrically in \(20\,^\circ\mathrm C\) air. Thermal diffusivity is \(10^{-6}\,\mathrm{m^2/s}\). At \(160\,\mathrm s\), estimate the surface temperature using the first plane-wall mode with coefficient \(A_1=1.104\) and eigenvalue \(\lambda_1=0.800\). Give one decimal place.`,
        diagram:{rows:[[t`\(-L\)`,t`\(x=0\)`,t`\(+L\)`]],caption:"Left surface, midplane and right surface. Each half spans 20 mm."},
        unit:t`\({}^\circ\mathrm C\)`,answer:67.6353834899,tolerance:.06,
        feedback:"The surface retains less temperature excess than the center at the same instant.",
        mistakes:misses([88.37222,"This is the center value. At the surface the cosine argument equals the eigenvalue."],
          [77.71839,"Use half the full thickness for a wall cooled on both sides. This changes the Fourier number by a factor of four."],
          [47.63538,"You found surface excess above the air. Restore the ambient temperature."]),
        tryAgain:"Check half-thickness, the dimensionless time, the cosine in radians and the conversion back from excess.",
        hints:hints("The exponential describes elapsed time. The cosine tells you what fraction of the center excess remains at the surface.",
          t`Let \(\theta=T-T_\infty\) and \(\mathrm{Fo}=\alpha t/L^2\). At \(x=L\), \[\frac{\theta_s}{\theta_i}\approx A_1 e^{-\lambda_1^2\mathrm{Fo}}\cos\lambda_1.\]`,
          t`Use \(L=0.020\,\mathrm m\) and \(\theta_i=80\,\mathrm K\). Evaluate \(\cos(0.800)\) in radians.`),
        solution:[
          t`Using half-thickness gives \(\mathrm{Fo}=10^{-6}(160)/0.020^2=0.40\), above the usual \(0.2\) first-mode guideline.`,
          t`The center excess is \(80(1.104)e^{-0.8^2(0.40)}=68.37\,\mathrm K\). At the surface multiply by \(\cos(0.8)=0.6967\), leaving \(47.64\,\mathrm K\).`,
          t`The surface is at \(20+47.64\approx67.6\,^\circ\mathrm C\). It is cooler than the \(88.4\,^\circ\mathrm C\) center and warmer than the air.`]
      }
    ],

    // 12 Semi-infinite solids and transient time stepping
    "12": [
      {
        prompt:t`A heater applies a constant inward flux to a slab initially at uniform temperature. The slab is \(100\,\mathrm{mm}\) thick. At the time of interest the diffusion length \(\sqrt{\alpha t}\) is only \(2\,\mathrm{mm}\), where \(\alpha\) is thermal diffusivity. Which early-time model fits near the heater?`,
        options:choices(
          ["A semi-infinite solid with a prescribed surface flux.","The disturbance is shallow and the heater specifies power per area. Surface temperature is an output."],
          ["A semi-infinite solid held at a prescribed temperature.","The depth argument fits. A constant-power heater alone does not clamp the temperature."],
          ["A single temperature for the whole slab.","The far face is still nearly undisturbed. One temperature would spread energy throughout the slab too soon."]),
        answer:0,
        hints:hints("Decide separately whether the distant face matters and which quantity the heater controls.",
          t`With \(x\) pointing into the solid, prescribed input means \(-k\,\partial T/\partial x=q''_0\) at \(x=0\).`,
          t`Compare \(100\,\mathrm{mm}\) with \(2\sqrt{\alpha t}=4\,\mathrm{mm}\). A constant gradient permits a changing surface temperature.`),
        solution:[
          t`The ratio of thickness to \(2\sqrt{\alpha t}\) is \(25\). The back face is many diffusion lengths away, so it barely affects the early surface response.`,
          t`The specified input fixes the surface slope. In the ideal constant-flux solution the surface rise grows as \(\sqrt t\). Reassess the distant boundary as time increases.`]
      },
      {
        prompt:t`A uniform one-dimensional grid uses explicit forward time stepping. Spacing is refined from \(4\) to \(2\,\mathrm{mm}\). Diffusivity is \(8.0\times10^{-6}\,\mathrm{m^2/s}\). With fixed end temperatures, constant properties and no source, find the largest stable step on the refined grid using the interior nonnegative-weight condition.`,
        unit:t`\(\mathrm s\)`,answer:.25,tolerance:.0005,
        feedback:"Halving the spacing quarters the allowed time step. A smaller step can still be needed for accuracy.",
        mistakes:misses([1,"That was the limit on the original mesh. Recompute with the new spacing squared."],
          [.5,"The time limit is proportional to the square of spacing. Also check that both neighbors draw weight from the center."],
          [.125,"That is the square two-dimensional limit. Here each interior node has only two neighbors."]),
        tryAgain:"Use the new spacing in meters and keep the center weight nonnegative.",
        hints:hints("An explicit update should not assign a negative fraction of the previous center temperature.",
          t`Each neighbor receives weight \(F=\alpha\Delta t/\Delta x^2\). The old center has weight \(1-2F\).`,
          t`Set \(1-2F=0\) at the limit, with \(\Delta x=0.002\,\mathrm m\).`),
        solution:[
          t`Two neighbor weights imply \(F\leq1/2\). Rearranging gives \[\Delta t_{\max}=\frac{\Delta x^2}{2\alpha}.\]`,
          t`The refined limit is \((0.002)^2/(16\times10^{-6})=0.25\,\mathrm s\). The old limit was \(1.0\,\mathrm s\). At the new limit each neighbor contributes one half.`]
      }
    ],

    // 13 Thermal radiation, intensity and blackbody spectra
    "13": [
      {
        prompt:t`An opaque panel emits \(300\,\mathrm{W/m^2}\). It receives \(500\,\mathrm{W/m^2}\) of irradiation and reflects \(150\,\mathrm{W/m^2}\). Which statement correctly describes the radiation leaving and the panel’s net radiative energy change?`,
        options:choices(
          [t`Radiosity is \(300\,\mathrm{W/m^2}\) and the panel gains \(200\,\mathrm{W/m^2}\).`,"Radiosity counts reflected energy leaving the panel as well as its own emission."],
          [t`Radiosity is \(450\,\mathrm{W/m^2}\) and the panel loses \(50\,\mathrm{W/m^2}\).`,"You have the outgoing total. Compare it with 500 arriving before deciding the direction."],
          [t`Radiosity is \(450\,\mathrm{W/m^2}\) and the panel gains \(50\,\mathrm{W/m^2}\).`,"More energy arrives than leaves. Reflection returns part of the incoming energy without heating the panel."]),
        answer:2,
        hints:hints("Sort the radiation by which way it crosses the surface. Reflected light leaves again.",
          t`Radiosity \(J\) is emitted plus reflected power per area. With irradiation \(G\), net outward flux is \(J-G\).`,
          t`Add \(300+150\), then compare that total with \(500\).`),
        solution:[
          t`The outgoing total is \(J=300+150=450\,\mathrm{W/m^2}\). Net outward flux is \(450-500=-50\,\mathrm{W/m^2}\), so the panel gains energy.`,
          t`Check by absorption. The opaque surface absorbs \(500-150=350\) and emits \(300\), gaining \(50\,\mathrm{W/m^2}\).`]
      },
      {
        prompt:t`A small diffuse patch of area \(0.020\,\mathrm{m^2}\) has emitted intensity \(800\,\mathrm{W/(m^2\,sr)}\). A narrow viewing cone subtends \(0.010\,\mathrm{sr}\) at the patch and points \(60^\circ\) from its normal. Approximate the emitted power entering the cone in milliwatts.`,
        unit:t`\(\mathrm{mW}\)`,answer:80,tolerance:.05,
        feedback:"At 60 degrees the patch presents half its face-on area. Diffuse emission keeps the intensity constant.",
        mistakes:misses([160,"Use the area projected perpendicular to the viewing direction."],
          [.08,"Your answer is in watts. Convert to milliwatts."],
          [138.56406,"The angle is measured from the normal. Use the cosine of that angle."]),
        tryAgain:"Multiply intensity by projected source area and by the small solid angle. Use degrees.",
        hints:hints("Turn the patch edge-on in your imagination. The area visible to the cone should shrink to zero.",
          t`For a narrow cone of solid angle \(\Delta\omega\), \(\dot Q\approx I A\cos\theta\,\Delta\omega\). The angle \(\theta\) is measured from the perpendicular to the patch.`,
          t`Use \(\cos60^\circ=0.5\) and \(1000\,\mathrm{mW}=1\,\mathrm W\).`),
        solution:[
          t`The cone sees \(0.020(0.5)=0.010\,\mathrm{m^2}\) of projected area. Its solid angle is already supplied.`,
          t`The power is \(800(0.010)(0.010)=0.080\,\mathrm W=80\,\mathrm{mW}\). A face-on cone would receive twice as much.`]
      },
      {
        prompt:t`A black surface at \(500\,\mathrm K\) has area \(0.20\,\mathrm{m^2}\). At that temperature the fractions of total emission below two wavelengths are \(0.15\) and \(0.55\), in increasing wavelength order. Find watts emitted between them using \(\sigma=5.67\times10^{-8}\,\mathrm{W/(m^2\,K^4)}\).`,
        unit:t`\(\mathrm W\)`,answer:283.5,tolerance:.1,
        feedback:"The band contains 40 percent of all emitted power. The remaining wavelengths carry the other 60 percent.",
        mistakes:misses([1417.5,"You have emissive power per square meter. Include the surface area."],
          [389.8125,"The upper fraction includes every shorter wavelength. Subtract the portion below the lower bound."],
          [708.75,"That is the entire blackbody output. Restrict it to the requested band."]),
        tryAgain:"Subtract the two cumulative fractions at this temperature and multiply by the total emitted watts.",
        hints:hints("Picture two shaded areas under the same spectrum, both starting at zero wavelength.",
          t`If \(F_1,F_2\) are cumulative fractions, the band rate is \(\dot Q=A\sigma T^4(F_2-F_1)\).`,
          t`Use \(T=500\,\mathrm K\) and the difference \(0.55-0.15\).`),
        solution:[
          t`Integrating the whole spectrum gives \(\sigma T^4=3543.75\,\mathrm{W/m^2}\). The surface emits \(0.20(3543.75)=708.75\,\mathrm W\).`,
          t`Only \(0.55-0.15=0.40\) belongs to the selected band. The answer is \(0.40(708.75)=283.5\,\mathrm W\).`]
      }
    ],

    // 14 Spectral absorptivity and emissivity
    "14": [
      {
        prompt:"A diffuse, opaque coating absorbs little at short wavelengths and strongly at long wavelengths. It sits in sunlight and emits mostly in the thermal infrared. How can its total solar absorptivity be low while its total thermal emissivity is high?",
        options:choices(
          ["This violates Kirchhoff’s law for every coating.","Kirchhoff’s law compares matched spectral and directional properties under equilibrium conditions. Distinct spectral averages can differ."],
          ["Opacity forces equal absorption at all wavelengths.","Opacity rules out transmission. Reflection can still vary with wavelength."],
          ["The two totals weight the same spectral response with different spectra.","Sunlight emphasizes shorter wavelengths. The coating’s own thermal emission emphasizes longer wavelengths."]),
        answer:2,
        hints:hints("Imagine sorting both incoming and emitted radiation into short and long wavelengths before averaging.",
          t`For a diffuse surface under Kirchhoff’s equilibrium conditions, \(\alpha_\lambda=\varepsilon_\lambda\) at a given wavelength. The weighting functions for totals are the incident spectrum and the blackbody spectrum at the surface temperature.`,
          "Give most incoming weight to the weakly absorbing band and most emitted weight to the strongly emitting band."),
        solution:[
          "At matched wavelengths and directions the equilibrium relation can hold in each band. The short band is weak for both absorption and emission, and the long band is strong for both.",
          "Solar absorptivity weights the short band heavily. Thermal emissivity of the cool coating weights the long band heavily. These averages can differ even when the band properties agree."]
      },
      {
        prompt:t`Two diffuse coatings see \(800\,\mathrm{W/m^2}\) of sunlight, split as shown. At panel temperature only \(5\%\) of blackbody emission falls in the short band. Coating B absorbs \(0.40\) in both bands. How many fewer watts per square meter does coating A absorb from the sun than B?`,
        diagram:{rows:[["Band","Sun share","A absorbs"],["Short","80%","0.15"],["Long","20%","0.90"]],caption:"Sun shares partition incident energy. The last column gives absorptivity in each band."},
        unit:t`\(\mathrm{W/m^2}\)`,answer:80,tolerance:.05,
        feedback:"A absorbs 30 percent of sunlight compared with 40 percent for B. Thermal emission uses a different weighting.",
        mistakes:misses([240,"That is solar absorption by A alone. Compare it with B."],
          [-100,"Equal weighting would make the average 0.525. Eight tenths of the sunlight is in the short band."],
          [-370,"You used the cool panel’s own emission fractions. Weight absorption by the arriving sunlight."],
          [.1,"You found the difference in absorptivity. Multiply by the incident solar flux."]),
        tryAgain:"Compute absorbed solar power in each band, then subtract A’s total from B’s.",
        hints:hints("Decide whether the question concerns the source shining on the coating or the coating’s own emission.",
          t`With incident fractions \(f_i\), total solar absorptivity is \(\alpha_s=\sum f_i\alpha_i\). Absorbed flux is \(\alpha_sG\).`,
          t`For A, pair \(0.80\) with \(0.15\) and \(0.20\) with \(0.90\). Compare with \(0.40\) for B.`),
        solution:[
          t`A absorbs \(0.80(0.15)+0.20(0.90)=0.30\) of the sunlight. Its absorbed flux is \(0.30(800)=240\,\mathrm{W/m^2}\).`,
          t`B absorbs \(0.40(800)=320\,\mathrm{W/m^2}\). A absorbs \(320-240=80\,\mathrm{W/m^2}\) less.`,
          t`For comparison, with matching band emissivities the panel’s own emission weighting would give \(0.05(0.15)+0.95(0.90)=0.8625\) for A’s thermal emissivity.`]
      }
    ],

    // 15 View factors and blackbody exchange
    "15": [
      {
        prompt:t`A small convex black sensor is completely enclosed by a larger black shell with four times its area. What fraction of radiation leaving the shell’s inside surface reaches the sensor directly?`,
        options:choices(
          ["One, because all sensor radiation reaches the shell.","The reverse fraction uses a different emitting area. Parts of the concave shell see one another."],
          ["One quarter, with the rest reaching the shell itself.","The two directions have equal area times view factor. The larger emitting surface has the smaller fraction."],
          ["Zero, because a black shell absorbs everything.","Blackness concerns arriving radiation. The shell still emits, and a portion of that emission reaches the sensor."]),
        answer:1,
        hints:hints("Start with the view from the convex sensor. Every outward ray from it eventually strikes the shell.",
          t`The view factor \(F_{ij}\) is the fraction from \(i\) reaching \(j\). Reciprocity gives \(A_iF_{ij}=A_jF_{ji}\).`,
          t`Set \(F_{12}=1\) for the sensor viewing the shell and \(A_2=4A_1\). Solve for \(F_{21}\).`),
        solution:[
          t`The sensor cannot see itself. The entire outward hemisphere sees the enclosure, so \(F_{12}=1\).`,
          t`Reciprocity gives \(F_{21}=A_1/A_2=1/4\). The shell’s row must sum to one, so \(F_{22}=3/4\).`]
      },
      {
        prompt:t`In a three-surface black enclosure, flat surface 1 sees surface 3 with view factor \(0.25\). Surface 1 has area \(0.40\,\mathrm{m^2}\) and temperature \(400\,\mathrm K\). Surface 2 has \(1.20\,\mathrm{m^2}\) and \(300\,\mathrm K\). Find the net direct power from 1 to 2. Use \(\sigma=5.67\times10^{-8}\,\mathrm{W/(m^2\,K^4)}\).`,
        unit:t`\(\mathrm W\)`,answer:297.675,tolerance:.1,
        feedback:"Both directions use the same exchange area. Surface 3 affects how much of the first surface sees the second.",
        mistakes:misses([99.225,"The stated factor goes to surface 3. Find the fraction left for surface 2."],
          [396.9,"You let every ray reach surface 2. Some strike surface 3."],
          [435.456,"That is the rate sent from 1 to 2 alone. Deduct the return radiation."],
          [992.25,"That is a difference of blackbody powers per area. Include the area times the view factor."]),
        tryAgain:"Close the first view-factor row. Use reciprocity to combine the two one-way blackbody rates.",
        hints:hints("The flat face has no direct view of itself. Its radiation must reach one of two other faces.",
          t`Use \(F_{11}+F_{12}+F_{13}=1\). For black surfaces, \[\dot Q_{12}=A_1F_{12}\sigma(T_1^4-T_2^4).\]`,
          t`Use \(F_{12}=1-0.25\). Multiply \(A_1F_{12}\) by the difference in blackbody emissive powers.`),
        solution:[
          t`Closure gives \(F_{12}=0.75\). Thus \(A_1F_{12}=0.30\,\mathrm{m^2}\). Reciprocity gives \(F_{21}=0.30/1.20=0.25\).`,
          t`The net flux factor is \(\sigma(400^4-300^4)=992.25\,\mathrm{W/m^2}\). Multiplying by \(0.30\,\mathrm{m^2}\) gives \(297.675\,\mathrm W\) from hot to cold.`,
          t`Check directly. Surface 1 sends \(435.456\,\mathrm W\) and receives \(137.781\,\mathrm W\) from surface 2. Other exchanges are outside this pair.`]
      }
    ],

    // 16 Radiosity networks and radiation shields
    "16": [
      {
        prompt:"A thin opaque shield floats between hot and cold parallel walls in vacuum. Its two gray faces share one temperature, and it has no other heat paths. What must be true at steady state?",
        options:choices(
          ["Net power entering the hot-side face equals net power leaving the cold-side face.","A single shield temperature can connect two distinct radiosity nodes while conserving power."],
          ["Neither gap carries a net rate.","Zero accumulation applies to the whole shield. A steady rate can pass through it."],
          ["Both faces have equal radiosity.","Radiosity includes reflection. The two faces can receive and reflect different amounts even at one temperature."]),
        answer:0,
        hints:hints("Draw a boundary around both faces together. Ask what a mismatch of rates would do to stored energy.",
          t`With \(\dot Q_H\) entering and \(\dot Q_C\) leaving, \(\mathrm dE/\mathrm dt=\dot Q_H-\dot Q_C\).`,
          "Set storage to zero. The two faces have different views, so check which quantity conservation actually constrains."),
        solution:[
          t`The shield has no source or external sink. At steady state \(0=\dot Q_H-\dot Q_C\), so both gaps pass equal power.`,
          t`For a diffuse gray opaque face, \(J=\varepsilon\sigma T^4+(1-\varepsilon)G\). Irradiation \(G\) differs across the shield, so equal temperatures need not give equal outgoing radiosities \(J\).`]
      },
      {
        prompt:t`Large parallel black plates exchange \(900\,\mathrm{W/m^2}\) before a floating shield is added. Both shield faces have emissivity \(0.20\) and share one temperature. With the original plate temperatures unchanged, find the new steady heat flux. Assume diffuse gray opaque faces, unit view factors and radiation alone.`,
        diagram:{rows:[["Hot plate","Gap 1","Shield"],["Shield","Gap 2","Cold plate"]],caption:"Read the two rows in sequence. The shield passes the same net rate through both gaps."},
        unit:t`\(\mathrm{W/m^2}\)`,answer:90,tolerance:.05,
        feedback:"Each gap adds one unit of space resistance and four units at a shield face. The two gaps pass the original driving difference through ten units.",
        mistakes:misses([450,"Halving applies to a black shield between these black plates. The shiny shield adds surface resistance."],
          [180,"This counts just one black-to-shield gap. The cold side adds another in series."],
          [150,"That denominator counts two spaces and only one gray face. Each side of the shield contributes its own surface resistance."]),
        tryAgain:"Count two spaces, two shield surfaces and zero surface resistance at the black walls.",
        hints:hints("Start with the original single black-to-black gap as one resistance unit.",
          t`Using emissive power as the driving potential and flux as the rate per area, each gap contributes \(1/F\) and each gray face contributes \((1-\varepsilon)/\varepsilon\).`,
          t`The new denominator is \(2+2(1-0.20)/0.20\). Divide the unchanged blackbody driving difference by this total.`),
        solution:[
          t`Originally the denominator was one, so the blackbody driving difference was \(900\,\mathrm{W/m^2}\). Each shield face adds \(0.80/0.20=4\).`,
          t`Both gaps carry equal net flux. Their resistances add, giving \[\begin{aligned}q''&=\frac{900}{(1+4)+(4+1)}\\&=90\,\mathrm{W/m^2}.\end{aligned}\]`,
          t`As a check, setting the shield emissivity to one removes both face resistances and gives \(450\,\mathrm{W/m^2}\).`]
      }
    ],

    // 17 Boundary layers and forced flow over a flat plate
    "17": [
      {
        prompt:"An isothermal flat plate is heated from its leading edge. Uniform flow remains laminar over both the original and doubled lengths. Width and fluid properties stay fixed. What happens to the total power lost from one face when the flow length doubles?",
        options:choices(
          [t`It grows by \(\sqrt 2\).`,"The added area lies under a thicker boundary layer. The mean coefficient falls as length increases."],
          ["It doubles.","That would require the mean coefficient to stay fixed. The new downstream area transfers less power per square meter."],
          [t`It falls by a factor of \(\sqrt 2\).`,"That is what happens to the mean coefficient. The heated area also doubles."]),
        answer:0,
        hints:hints("Separate the change in area from the change in the average ability to cool each square meter.",
          t`For laminar flow here, \(\overline{\mathrm{Nu}}_L\propto\sqrt{\mathrm{Re}_L}\), \(\mathrm{Re}_L\propto L\) and \(\bar h=k_f\overline{\mathrm{Nu}}_L/L\).`,
          t`Multiply \(\bar h\propto L^{-1/2}\) by one-face area \(WL\), with \(W\) fixed.`),
        solution:[
          t`Doubling \(L\) raises mean Nusselt number by \(\sqrt2\). Dividing by the doubled length gives \(\bar h_2/\bar h_1=1/\sqrt2\).`,
          t`The temperature difference is fixed. Thus the power ratio is \(2/\sqrt2=\sqrt2\approx1.41\). Recheck transition before applying this scaling to longer plates.`]
      },
      {
        prompt:t`Air at \(20\,^\circ\mathrm C\) flows at \(8\,\mathrm{m/s}\) along a smooth plate at \(60\,^\circ\mathrm C\). One heated face is \(0.40\,\mathrm m\) long by \(0.30\,\mathrm m\) wide. At film temperature use \(\nu=1.6\times10^{-5}\,\mathrm{m^2/s}\), \(k_f=0.026\,\mathrm{W/(m\,K)}\) and \(\mathrm{Pr}=0.729\). Assume transition at \(\mathrm{Re}=5\times10^5\). Find the total heat loss to one decimal place.`,
        unit:t`\(\mathrm W\)`,answer:83.3835115373,tolerance:.1,
        feedback:"The whole plate is laminar. Its mean coefficient is twice the local value at the trailing edge.",
        mistakes:misses([41.69176,"This uses the local trailing-edge coefficient. Use the mean correlation for total heat."],
          [166.767,"Only one face is heated. Count the length times width once."],
          [17.37156,"That is the mean coefficient in watts per square meter kelvin. Include area and temperature difference."]),
        tryAgain:"Use the flow length for Reynolds and Nusselt numbers, then the actual heated face area for watts.",
        hints:hints("The given properties are at the mean of the surface and free-stream temperatures. Check the Reynolds number at the downstream end.",
          t`Use \(\mathrm{Re}_L=UL/\nu\). For this fully heated laminar plate, \[\overline{\mathrm{Nu}}_L=0.664\sqrt{\mathrm{Re}_L}\,\mathrm{Pr}^{1/3}.\]`,
          t`Obtain \(\bar h=k_f\overline{\mathrm{Nu}}_L/L\). Multiply by \(0.40(0.30)\,\mathrm{m^2}\) and \(40\,\mathrm K\).`),
        solution:[
          t`The film temperature is \(40\,^\circ\mathrm C\). The end Reynolds number \(8(0.40)/(1.6\times10^{-5})=200{,}000\) is below transition.`,
          t`The mean Nusselt number is \(0.664\sqrt{200{,}000}(0.9)=267.25\). Thus \(\bar h=0.026(267.25)/0.40=17.37\,\mathrm{W/(m^2\,K)}\).`,
          t`The heated area is \(0.12\,\mathrm{m^2}\). Its loss is \(17.37(0.12)(40)\approx83.4\,\mathrm W\).`]
      }
    ],

    // 18 Crossflow over cylinders and spheres
    "18": [
      {
        prompt:t`A wire sensor is replaced by a spherical bead of the same diameter. Free-stream speed and fluid properties stay fixed. The bead has \(\mathrm{Re}_D=900\), \(\mathrm{Pr}=0.72\) and viscosity ratio \(\mu_\infty/\mu_s=1.1\). The old calculation used a long-cylinder correlation. What should change?`,
        options:choices(
          ["Keep the cylinder correlation and change only the area.","A sphere and a long cylinder develop different flows even at the same diameter Reynolds number."],
          ["Use a sphere correlation and the circular shadow area.","The circular shadow is useful for drag. Heat leaves the entire exposed spherical surface."],
          ["Use a sphere correlation with its property rules and the bead’s full outside area.","The diameter remains the flow length. The fitted heat transfer law and the area exposed to fluid both change."]),
        answer:2,
        hints:hints("Match the geometry of the experiment behind the correlation before inserting a Reynolds number.",
          t`A common Whitaker sphere fit covers \(3.5<\mathrm{Re}_D<80{,}000\), \(0.7\le\mathrm{Pr}\le380\) and \(1<\mu_\infty/\mu_s<3.2\). The viscosity ratio compares free stream to surface.`,
          t`Check all three values, then write the area using radius \(D/2\) in \(4\pi r^2\).`),
        solution:[
          "All three values fall inside the stated sphere fit. Use free-stream properties with the viscosity correction evaluated using the surface viscosity.",
          t`Convert the sphere’s mean Nusselt number with \(\bar h=k_f\overline{\mathrm{Nu}}_D/D\). Its area is \(\pi D^2\), while the old wire’s lateral area was \(\pi D\ell\) for length \(\ell\).`]
      },
      {
        prompt:t`A fully exposed spherical bead of diameter \(20\,\mathrm{mm}\) is \(50\,\mathrm K\) hotter than the stream. A suitable sphere correlation gives mean Nusselt number \(20\) based on diameter. With fluid conductivity \(0.026\,\mathrm{W/(m\,K)}\), find convective loss in watts to two decimals.`,
        unit:t`\(\mathrm W\)`,answer:1.63362817987,tolerance:.006,
        feedback:"Diameter converts Nusselt number to a coefficient. The full surface area converts that coefficient to total heat loss.",
        mistakes:misses([.408407,"The projected disk is only a quarter of the sphere’s area."],
          [26,"That is the convection coefficient. Multiply by area and excess temperature."],
          [3.26726,"The Nusselt number is based on diameter. Using radius in that conversion doubles the coefficient."]),
        tryAgain:"Use the bead diameter in meters and fluid conductivity, then multiply by the entire exposed area.",
        hints:hints("The mean heat transfer coefficient applies over the whole bead, including its downstream side.",
          t`Use \(\bar h=\overline{\mathrm{Nu}}_D k_f/D\) and \(\dot Q=\bar h\pi D^2\Delta T\).`,
          t`Use \(D=0.020\,\mathrm m\) in both expressions. One factor of \(D\) cancels.`),
        solution:[
          t`The mean coefficient is \(20(0.026)/0.020=26\,\mathrm{W/(m^2\,K)}\). The sphere exposes \(\pi(0.020)^2=0.001257\,\mathrm{m^2}\).`,
          t`The heat flux is \(26(50)=1300\,\mathrm{W/m^2}\). Multiplying by the area gives \(\dot Q\approx1.63\,\mathrm W\).`]
      }
    ],

    // 19 Internal flow and tube heating
    "19": [
      {
        prompt:"A long insulated inlet establishes fully developed laminar velocity in a circular tube. Uniform wall heating then begins at one cross section. Can you use a thermally fully developed Nusselt number immediately downstream of that section?",
        options:choices(
          ["Yes, the inlet already established the velocity profile.","The inlet developed momentum. Heating starts a new thermal boundary layer."],
          ["Generally no. Check the heated entrance length and the wall condition.","Velocity and temperature profiles have separate development lengths. Thermal development begins where heating starts."],
          ["Yes, because uniform heat flux means uniform fluid temperature.","A prescribed flux controls energy added at the wall. The bulk temperature rises downstream."]),
        answer:1,
        hints:hints("Follow a parcel next to the wall at the first heated section. The centerline fluid has had little time to respond.",
          t`For laminar flow, a common estimate is \(L_t/D\approx0.05\,\mathrm{Re}_D\mathrm{Pr}\), measured from the start of heating.`,
          "Compare the distance heated so far with that length. Only far downstream should the fully developed limit be used."),
        solution:[
          "The insulated upstream length establishes velocity. The fluid temperature profile begins changing at the start of heating, so an entrance-region model is appropriate nearby.",
          t`Far downstream in a circular tube with constant properties, uniform wall heat flux gives \(\mathrm{Nu}=4.36\). Uniform wall temperature instead gives \(3.66\). Both assume fully developed laminar flow.`]
      },
      {
        prompt:t`Fluid enters a tube at \(20\,^\circ\mathrm C\). Its heat capacity rate is \(40\,\mathrm{W/K}\). The wall stays at \(80\,^\circ\mathrm C\). Each meter of tube has wall-to-fluid conductance \(12\,\mathrm{W/K}\). The heated length doubles from \(1\) to \(2\,\mathrm m\). Find the new bulk outlet temperature to one decimal place, with constant properties and no other heat paths.`,
        unit:t`\({}^\circ\mathrm C\)`,answer:47.07130183436,tolerance:.06,
        feedback:"The second meter adds less heat than the first because the bulk fluid has moved closer to wall temperature.",
        mistakes:misses([35.55091,"That is the outlet after the first meter. Pass its remaining wall-to-fluid difference through the second meter."],
          [56,"This assumes the full inlet temperature difference drives all two meters. The local driving difference falls downstream."],
          [32.92870,"That is the remaining wall-to-bulk difference. Subtract it from wall temperature."],
          [51.10181,"You doubled the first temperature rise. Equal lengths remove equal fractions of the remaining temperature gap."]),
        tryAgain:"Track the wall-to-bulk temperature difference. It decays exponentially along a constant-temperature tube.",
        hints:hints("For a fixed wall temperature, each successive meter gets a smaller driving difference. Fixed wall flux would give a linear rise instead.",
          t`With conductance per length \(hP\) and capacity rate \(C=\dot m c_p\), \[\frac{T_w-T_o}{T_w-T_i}=e^{-hPL/C}.\]`,
          t`Use \(hPL=12(2)=24\,\mathrm{W/K}\). Multiply the initial difference of \(60\,\mathrm K\) by \(e^{-24/40}\).`),
        solution:[
          t`An element satisfies \(C\,\mathrm dT_b=hP(T_w-T_b)\,\mathrm dx\). Dividing by the gap and integrating gives exponential decay of that gap.`,
          t`The dimensionless conductance is \(24/40=0.60\). The outlet gap is \(60e^{-0.60}=32.93\,\mathrm K\).`,
          t`Thus \(T_o=80-32.93\approx47.1\,^\circ\mathrm C\). The first meter reaches \(35.55\,^\circ\mathrm C\), so the second adds only about \(11.5\,\mathrm K\).`]
      }
    ],

    // 20 Natural and mixed convection
    "20": [
      {
        prompt:"A thin horizontal plate exposes only one hot face to still, cooler air. You turn that face from upward to downward at the same temperature. How should you revise a natural-convection estimate based on planform area divided by perimeter?",
        options:choices(
          ["Keep the length, choose the hot-down correlation and expect weaker convection.","The hot layer beneath the plate tends to stay trapped. The same outline still sets the length."],
          ["Switch to thickness because the air now moves downward.","Warm air is still buoyant. Thickness does not describe how far air travels under the broad face."],
          ["Keep the original correlation because the Rayleigh number is unchanged.","The dimensionless magnitude alone omits whether buoyancy carries the warmed air away from the surface."]),
        answer:0,
        hints:hints("Picture a parcel of warm, light air just beside the hot face. Can it rise freely?",
          t`For this correlation \(L_c=A/P\), where \(A\) is the exposed plan area and \(P\) its perimeter. Orientation selects the correlation for \(\overline{\mathrm{Nu}}\).`,
          "After the flip neither area nor perimeter changes. The solid now obstructs rising air."),
        solution:[
          "Above an upward-facing hot surface, warm air rises away and cooler air replaces it. Beneath a hot surface, rising air encounters the plate and tends to remain near it.",
          t`Keep \(A/P\) but use the hot-down relation. A smaller mean Nusselt number gives smaller \(\bar h=k_f\overline{\mathrm{Nu}}/L_c\) and less cooling at the same temperature difference.`]
      },
      {
        prompt:t`A vertical plate is \(0.30\,\mathrm m\) high and \(0.20\,\mathrm m\) wide. It is \(25\,\mathrm K\) warmer than still air. Use film properties \(\beta=0.0032\,\mathrm{K^{-1}}\), \(\nu=1.6\times10^{-5}\,\mathrm{m^2/s}\), \(\alpha=2.2\times10^{-5}\,\mathrm{m^2/s}\) and gravity \(g=9.81\,\mathrm{m/s^2}\). Find the Rayleigh number to three significant figures.`,
        unit:t`\(\mathrm{dimensionless}\)`,answer:60197727.2727273,tolerance:50000,
        feedback:"The vertical height is the distance along which buoyancy develops the boundary layer.",
        mistakes:misses([82771875,"That is the Grashof number. Multiply by the Prandtl number to include thermal diffusion."],
          [481581.82,"You used area over perimeter, a horizontal-plate convention. For this vertical plate use height."],
          [668863636.36,"Cube the length. A single power leaves the result dimensional."]),
        tryAgain:"Use the vertical height cubed. Multiply the two different diffusivities in the denominator.",
        hints:hints("Rayleigh number compares the buoyant driving effect with momentum and thermal diffusion.",
          t`Use \(\beta\) for thermal expansion, \(\nu\) for kinematic viscosity and \(\alpha\) for thermal diffusivity. \[\mathrm{Ra}_L=\frac{g\beta\Delta T L^3}{\nu\alpha}.\]`,
          t`Use \(L^3=0.30^3\) and \(\nu\alpha=3.52\times10^{-10}\,\mathrm{m^4/s^2}\).`),
        solution:[
          t`The buoyancy factor is \(9.81(0.0032)(25)=0.7848\,\mathrm{m/s^2}\). Multiplying by \(0.30^3\) gives \(0.0211896\,\mathrm{m^4/s^2}\).`,
          t`Divide by the product of diffusivities. \[\begin{aligned}\mathrm{Ra}_L&=\frac{0.0211896}{3.52\times10^{-10}}\\&\approx6.02\times10^7.\end{aligned}\] The units cancel.`]
      },
      {
        prompt:t`A fan blows upward at \(0.50\,\mathrm{m/s}\) along a hot vertical plate of height \(0.30\,\mathrm m\). The buoyancy acceleration \(g\beta(T_s-T_\infty)\) is \(0.7848\,\mathrm{m/s^2}\). Compute the Richardson number to three decimals to judge whether both driving effects matter.`,
        unit:t`\(\mathrm{dimensionless}\)`,answer:.94176,tolerance:.0006,
        feedback:"A value near one calls for a mixed-convection check. Here the upward fan and buoyant motion reinforce each other.",
        mistakes:misses([.47088,"The denominator uses the square of the imposed velocity."],
          [.23544,"That is the buoyancy acceleration times height. Divide by the fan speed squared."]),
        tryAgain:"Compare buoyancy over the plate’s height to the squared speed of the imposed flow.",
        hints:hints("Pure forced convection is most plausible when the buoyant driving term is very small compared with inertia.",
          t`Viscosity cancels from the ratio \[\mathrm{Ri}=\frac{\mathrm{Gr}_L}{\mathrm{Re}_L^2}=\frac{g\beta\Delta T L}{U^2}.\]`,
          t`Compare \(0.7848(0.30)\) with \(0.50^2\).`),
        solution:[
          t`Buoyancy supplies the scale \(0.23544\,\mathrm{m^2/s^2}\). The imposed speed squared is \(0.25\,\mathrm{m^2/s^2}\).`,
          t`Their ratio is \(0.23544/0.25\approx0.942\). Both effects can matter. Reversing the fan leaves this magnitude unchanged but makes the flows oppose each other.`]
      }
    ],

    // 21 Heat exchangers and the log mean temperature difference
    "21": [
      {
        prompt:t`A counterflow exchanger cools a hot stream from \(90\) to \(50\,^\circ\mathrm C\) and warms a cold stream from \(20\) to \(60\,^\circ\mathrm C\). The heat capacity rates are equal. Why can these outlet temperatures be possible in counterflow yet impossible in simple parallel flow?`,
        diagram:{rows:[["90 °C","Hot →","50 °C"],["60 °C","← Cold","20 °C"]],caption:"The arrows show the counterflow stream directions. Compare temperatures in the same column."},
        options:choices(
          ["The cold outlet is hotter than the hot outlet, so neither layout works.","In counterflow the two outlets are at opposite ends. Compare temperatures at the same location."],
          ["Equal heat rates make either arrangement possible.","Energy conservation is necessary. Local heat must also flow from the warmer stream to the cooler one."],
          ["The counterflow gaps are positive at both ends. Parallel flow would require a negative outlet gap.","Both counterflow gaps are 30 K. Parallel flow would place the two outlets side by side in reversed temperature order."]),
        answer:2,
        hints:hints("Trace both arrows and pair the temperatures that are physically adjacent.",
          t`For counterflow the terminal gaps are \(T_{h,i}-T_{c,o}\) and \(T_{h,o}-T_{c,i}\). The subscripts \(i,o\) mean inlet and outlet.`,
          t`Compare \(90-60\) and \(50-20\). In parallel flow the outlet gap would be \(50-60\).`),
        solution:[
          t`Each stream changes by \(40\,\mathrm K\), so equal capacity rates balance. In counterflow the two gaps are both \(30\,\mathrm K\). The log mean tends to this same value for equal gaps.`,
          t`In parallel flow the outlet gap would be \(-10\,\mathrm K\). A passive exchanger cannot drive the streams through equality to that reversed ordering.`]
      },
      {
        prompt:t`A steady insulated counterflow exchanger cools a hot stream from \(100\) to \(60\,^\circ\mathrm C\). Cold fluid enters at \(40\,^\circ\mathrm C\). Heat capacity rates are \(80\,\mathrm{W/K}\) hot and \(160\,\mathrm{W/K}\) cold. For constant overall coefficient \(U=200\,\mathrm{W/(m^2\,K)}\), find the required area to three decimals.`,
        unit:t`\(\mathrm{m^2}\)`,answer:.554517744448,tolerance:.0006,
        feedback:"The cold outlet reaches 60 degrees Celsius at the hot inlet end. Both local end gaps remain positive.",
        mistakes:misses([.533333,"That area uses the arithmetic mean of the two gaps. Their log mean is slightly smaller."],
          [.240824,"The logarithm in the log mean is natural. Check the calculator’s log base."],
          [110.90355,"That is required conductance in watts per kelvin. Divide by the overall coefficient."],
          [28.85390,"That is the log mean temperature difference. Use it with the duty and overall coefficient to find area."]),
        tryAgain:"Balance the streams to find the missing outlet, then pair temperatures at each physical end.",
        hints:hints("The hot stream’s loss fixes the cold stream’s gain before any area calculation.",
          t`Use \(\dot Q=C_h(T_{h,i}-T_{h,o})\) and \(T_{c,o}=T_{c,i}+\dot Q/C_c\). With local gaps \(a,b\), \[\Delta T_{\rm lm}=\frac{a-b}{\ln(a/b)}.\]`,
          t`Use \(a=100-T_{c,o}\), \(b=60-40\). Solve \(\dot Q=UA\Delta T_{\rm lm}\) for area.`),
        solution:[
          t`The duty is \(80(100-60)=3200\,\mathrm W\). The cold exit is \(40+3200/160=60\,^\circ\mathrm C\).`,
          t`At the hot inlet the gap is \(100-60=40\,\mathrm K\). At the other end it is \(60-40=20\,\mathrm K\). The log mean is \(20/\ln2=28.854\,\mathrm K\).`,
          t`The required area is \[A=\frac{3200}{200(28.854)}\approx0.555\,\mathrm{m^2}.\] The log mean falls between the two end gaps, as it must.`]
      }
    ],

    // 22 Coupled convection, conduction and radiation
    "22": [
      {
        prompt:t`A sunlit panel conducts heat from its outer skin to a cooler interior. Its skin also loses heat to cooler air and cooler surroundings. At a fixed trial skin temperature, what happens to the residual defined as incoming minus outgoing flux if you reduce solar absorptivity or add insulation behind the skin? Keep all other properties fixed.`,
        options:choices(
          ["Both changes lower the residual.","Insulation reduces the loss into the interior. Think about the sign of that term in the skin balance."],
          ["Lower absorptivity lowers it and more insulation raises it.","A solar coating cuts incoming power. Insulation reduces heat leaving the skin for the cooler interior."],
          ["Lower absorptivity raises it and more insulation lowers it.","Less sunlight absorbed means less input. More insulation slows an outgoing path."]),
        answer:1,
        hints:hints("Draw the boundary around the outside skin alone. Hold its temperature fixed while comparing the changes.",
          t`Write incoming solar flux as \(\alpha_s G\). The outgoing conduction term is \((T_s-T_i)/R''\), where \(R''\) is resistance per unit area in \(\mathrm{m^2\,K/W}\).`,
          "Decrease the coefficient of the positive term, then increase the denominator of the term being subtracted."),
        solution:[
          t`Reducing solar absorptivity removes part of \(\alpha_sG\) from the input. The residual falls and the skin tends to cool.`,
          t`Increasing \(R''\) reduces the conductive loss to the cooler interior. The residual rises and the skin tends to warm. A lower interior heat load can coexist with a hotter outer skin.`]
      },
      {
        prompt:t`Test \(T_s=350\,\mathrm K\) for a gray panel facing a large enclosure at \(300\,\mathrm K\). Air is at \(310\,\mathrm K\), \(h=8\,\mathrm{W/(m^2\,K)}\), emissivity is \(0.80\), and absorbed sunlight supplies \(200\,\mathrm{W/m^2}\). A backing at \(400\,\mathrm K\) connects through \(R''=0.10\,\mathrm{m^2\,K/W}\). Find the signed residual, input minus loss, to one decimal place. Use \(\sigma=5.67\times10^{-8}\,\mathrm{W/(m^2\,K^4)}\).`,
        diagram:{rows:[["Backing","Skin","Air"],["Sun","Skin","Room"]],caption:"Both rows share one skin temperature. The left column supplies heat and the right column receives it."},
        unit:t`\(\mathrm{W/m^2}\)`,answer:66.7325,tolerance:.06,
        feedback:"A positive residual means that at the trial temperature the skin gains heat. The steady root is warmer.",
        mistakes:misses([-66.7325,"The sign requested is input minus loss. Add conduction and absorbed sunlight before subtracting losses."],
          [118.2256256,"The air is at 310 K, but the enclosure is at 300 K. Use the enclosure temperature in the fourth-power term."],
          [380,"You accounted for convection. The panel also radiates to the enclosure."],
          [-133.2675,"Include the specified absorbed sunlight as an input. It is already absorbed, so no additional factor is needed."]),
        tryAgain:"Make a separate term for each path. Radiation uses absolute temperatures and a different reference from convection.",
        hints:hints("At the trial temperature, compare the hot backing and the sun with the two cooler receivers.",
          t`Conduction supplies \((T_b-T_s)/R''\). Convection removes \(h(T_s-T_\infty)\). Radiation removes \(\varepsilon\sigma(T_s^4-T_{\rm sur}^4)\).`,
          t`Inputs sum to \(200+(400-350)/0.10\). Subtract \(8(350-310)\) and the radiation evaluated at \(350\) and \(300\,\mathrm K\).`),
        solution:[
          t`The backing supplies \(50/0.10=500\,\mathrm{W/m^2}\). Sunlight brings total input to \(700\,\mathrm{W/m^2}\).`,
          t`Convection removes \(8(40)=320\,\mathrm{W/m^2}\). Radiation removes \(0.80\sigma(350^4-300^4)=313.27\,\mathrm{W/m^2}\).`,
          t`The residual is \(700-320-313.27\approx+66.7\,\mathrm{W/m^2}\). Increasing \(T_s\) reduces conduction input and increases both losses, moving the residual toward zero.`]
      }
    ],

    // 23 Thermal design and experimental validation
    "23": [
      {
        prompt:"You estimate a convection coefficient from a cooling panel, then predict a thicker panel’s cooling in the same air. The second panel stays warmer than predicted by more than the thermometer uncertainty. What is the best next step?",
        options:choices(
          ["Keep the original prediction and check airflow, material capacity, mounting and internal gradients in a repeat test.","A held-out discrepancy tests the assumptions. Several effects could explain the sign."],
          ["Fit the second run too and report its improved fit as independent validation.","Once the second run helps choose the parameter it no longer tests that parameter independently."],
          ["Conclude that the second panel must have a smaller convection coefficient.","A smaller coefficient could slow cooling. More thermal mass or an interior temperature gradient could do so as well."]),
        answer:0,
        hints:hints("Ask which measurements were used to set parameters and which ones remain untouched for checking.",
          t`For a lumped specimen the time constant is \(\tau=C/(hA_s)\). Check internal gradients with \(\mathrm{Bi}=h(V/A_s)/k\).`,
          "Think of two different parameter changes that increase the time constant. Decide what you would measure to separate them."),
        solution:[
          "A warmer-than-predicted specimen has cooled more slowly at the sampled time. Greater heat capacity or smaller external conductance could both produce that observation.",
          "Keep the original estimate fixed. Check airspeed and contact paths, compare center and surface sensors, and recheck thickness and capacity. If you recalibrate, reserve a fresh run for validation."]
      },
      {
        prompt:t`A thin panel cools uniformly from \(100\) to \(40\,^\circ\mathrm C\) in \(240\,\mathrm s\) in air at \(20\,^\circ\mathrm C\). Thermal capacity per unit total exposed area is \(3600\,\mathrm{J/(m^2\,K)}\). Assume constant convection alone. Estimate \(h\) to two decimal places.`,
        unit:t`\(\mathrm{W/(m^2\,K)}\)`,answer:20.7944154168,tolerance:.006,
        feedback:"Two halvings of excess occur in 240 seconds. Your estimate predicts a 120-second half-life.",
        mistakes:misses([10.39721,"That would leave half the initial excess after 240 seconds. The actual remaining fraction is a quarter."],
          [13.74436,"Subtract the air temperature from both readings before taking their ratio."],
          [173.1234,"That is the time constant in seconds. Divide the areal capacity by it to find the coefficient."]),
        tryAgain:"Normalize temperature above ambient, take the natural log, and use the supplied capacity per exposed area just once.",
        hints:hints("The experiment reveals how quickly the excess temperature decays. Air sets the zero of that excess.",
          t`For areal capacity \(C_A=C/A_s\), \[\frac{T(t)-T_\infty}{T_i-T_\infty}=e^{-ht/C_A}.\]`,
          t`The remaining fraction is \(20/80\). Multiply its negative natural logarithm by \(3600/240\).`),
        solution:[
          t`The initial and final excesses are \(80\) and \(20\,\mathrm K\). Therefore \(\ln(1/4)=-240h/3600\).`,
          t`Solving gives \(h=15\ln4\approx20.79\,\mathrm{W/(m^2\,K)}\). The units follow because a joule per second is a watt.`,
          t`Check with the half-time. \(3600\ln2/h=120\,\mathrm s\), which predicts two halvings in the measured interval.`]
      },
      {
        prompt:t`A reference panel halves its temperature excess every \(120\,\mathrm s\). A second panel has twice the thickness and the same material, exposed area and convection coefficient. Both pass the lumped check. The second starts at \(100\,^\circ\mathrm C\) in \(20\,^\circ\mathrm C\) air. At \(240\,\mathrm s\) it reads \(63\,^\circ\mathrm C\). Find measured minus predicted temperature for this independent test.`,
        unit:t`\(\mathrm K\)`,answer:3,tolerance:.02,
        feedback:"The positive residual indicates slower cooling than predicted. Preserve it as evidence when testing the model assumptions.",
        mistakes:misses([-3,"The requested order is measured minus predicted. A warmer observation gives a positive residual."],
          [23,"You used the thinner panel’s half-time. The extra thermal capacity slows this specimen."],
          [60,"That is the predicted temperature. Compare it with the independent reading."]),
        tryAgain:"Scale the half-time with thickness and apply it to temperature above the air before forming the residual.",
        hints:hints("The larger thermal mass must release twice as many joules to cool one degree. The exposed area has stayed fixed.",
          t`Since \(t_{1/2}=C\ln2/(hA_s)\), the half-time scales with capacity. Use \(r=T_{\rm measured}-T_{\rm predicted}\).`,
          t`The second half-time is \(2(120)\,\mathrm s\). Halve the initial \(80\,\mathrm K\) excess once, then restore ambient.`),
        solution:[
          t`Doubling thickness doubles \(C\) at fixed face area. The new half-time is \(240\,\mathrm s\). One half of the initial excess remains at observation.`,
          t`The model predicts \(20+80/2=60\,^\circ\mathrm C\). The measured-minus-predicted residual is \(63-60=+3\,\mathrm K\).`,
          "Compare the discrepancy with measurement and input uncertainties. Its sign alone cannot identify the cause."]
      }
    ],
  };
}
