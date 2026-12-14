window.me3345PracticeQuestions = {
  "00": [
    {
      prompt: String.raw`A sensor stays at \(x=0.08\,\mathrm m\) inside a wall and logs temperature once per second. Which quantity can you estimate directly from its readings?`,
      options: [
        { label: String.raw`\(\frac{\partial T}{\partial x}\) at a fixed time`, feedback: "A spatial slope needs temperature readings at different positions at the same time." },
        { label: String.raw`\(\frac{\partial T}{\partial t}\) at a fixed position`, feedback: "The sensor changes its reading time while holding its position fixed." },
        { label: String.raw`\(\frac{\partial^2 T}{\partial x^2}\) at a fixed time`, feedback: "Spatial curvature needs information about how the spatial slope changes with position." }
      ],
      answer: 1,
      hints: [
        ["Concept", "Identify the coordinate that changes between readings."],
        ["Setup", "Divide the temperature change between two readings by the elapsed time."]
      ],
      solution: [String.raw`The position stays at \(x=0.08\,\mathrm m\). A small difference \(\frac{\Delta T}{\Delta t}\) therefore estimates \(\frac{\partial T}{\partial t}\) there. Its units are K/s.`]
    },
    {
      prompt: String.raw`Heat crosses a \(0.060\,\mathrm{m^2}\) face uniformly at \(180\,\mathrm W\) in the \(+x\) direction. What is the signed heat flux \(q''_x\)?`,
      unit: String.raw`\(\mathrm{W/m^2}\)`,
      answer: 3000,
      tolerance: 1,
      feedback: String.raw`The flux is positive because the heat rate points along \(+x\).`,
      mistakes: [
        { value: 180, feedback: String.raw`\(180\,\mathrm W\) is the total heat rate. Divide it by the face area to get flux.` },
        { value: -3000, feedback: String.raw`The magnitude is right. The specified heat rate points along \(+x\), so the signed flux is positive.` }
      ],
      tryAgain: "Convert from power to power per area using the area normal to the flow.",
      hints: [
        ["Concept", "Heat flux tells you how densely the heat rate crosses a surface."],
        ["Formula", String.raw`For uniform flux across a face normal to \(x\), use\[q''_x=\frac{\dot Q_x}{A}\]`],
        ["Setup", String.raw`Use \(\dot Q_x=+180\,\mathrm{W}\) and \(A=0.060\,\mathrm{m^2}\).`]
      ],
      solution: [String.raw`\(q''_x=\frac{+180\,\mathrm{W}}{0.060\,\mathrm{m^2}}=+3000\,\mathrm{W/m^2}\).`]
    }
  ],
  "01": [
    {
      prompt: "At one instant a 1-D wall has a straight, downward temperature profile. The conductivity is uniform and the wall has zero heat generation. What is happening at an interior point?",
      options: [
        { label: "Both the heat flux and the temperature change rate are zero.", feedback: "The downward slope gives a nonzero heat flux. Zero curvature only determines the temperature change rate here." },
        { label: String.raw`Heat flows in \(+x\) and the temperature is increasing.`, feedback: String.raw`Heat does flow in \(+x\). The straight profile gives the same flux into and out of a thin interior slice.` },
        { label: String.raw`Heat flows in \(+x\) and the instantaneous temperature change rate is zero.`, feedback: "The slope drives a nonzero flux, and the constant slope means that flux has zero spatial derivative." }
      ],
      answer: 2,
      hints: [
        ["Concept", "Compare the heat fluxes on the two faces of a thin slice."],
        ["Formula", String.raw`\(q''_x=-k\frac{\partial T}{\partial x}\). With constant k and zero generation, \(\frac{\partial T}{\partial t}=\alpha\frac{\partial^2 T}{\partial x^2}\).`],
        ["Setup", "A straight downward line has a negative first derivative and a zero second derivative."]
      ],
      solution: [String.raw`Fourier’s law gives positive \(q''_x\) because \(\frac{\partial T}{\partial x}\) is negative. Its value is constant through the slice, leaving zero net accumulation.`, String.raw`Equivalently, \(\frac{\partial^2 T}{\partial x^2}=0\) gives \(\frac{\partial T}{\partial t}=0\) at that instant.`]
    },
    {
      prompt: String.raw`The wall below has a linear temperature profile and conductivity \(k=10\,\mathrm{W/(m\cdot K)}\). What is the signed heat flux \(q''_x\)?`,
      diagram: {
        rows: [[String.raw`Left face · \(80\,{}^\circ\mathrm C\)`, String.raw`Wall · \(0.20\,\mathrm m\)`, String.raw`Right face · \(20\,{}^\circ\mathrm C\)`]],
        caption: String.raw`\(+x\) points right →`
      },
      unit: String.raw`\(\mathrm{W/m^2}\)`,
      answer: 3000,
      tolerance: 1,
      feedback: "The negative temperature slope gives positive flux toward the cooler right face.",
      mistakes: [
        { value: -3000, feedback: String.raw`Your magnitude is correct. Temperature decreases along \(+x\), so the minus sign in Fourier’s law makes the heat flux positive.` },
        { value: 600, feedback: String.raw`You used the \(60\,\mathrm K\) temperature difference directly. Fourier’s law uses the slope, so divide the difference by \(0.20\,\mathrm m\) first.` },
        { value: -300, feedback: String.raw`That is the temperature slope in \(\mathrm{K/m}\). Multiply it by \(-k\) to get the heat flux.` }
      ],
      tryAgain: String.raw`Find the slope from right minus left temperature, then multiply by \(-k\).`,
      hints: [
        ["Concept", "Heat flows from the warmer left face to the cooler right face."],
        ["Formula", String.raw`For 1-D conduction, use Fourier’s law.\[q''_x=-k\frac{\mathrm{d}T}{\mathrm{d}x}\]The linear profile lets you use a difference quotient for the slope.`],
        ["Setup", String.raw`Take right temperature minus left temperature, then divide by the wall thickness.\[\frac{\mathrm{d}T}{\mathrm{d}x}=\frac{(20-80)\,\mathrm{K}}{0.20\,\mathrm{m}}=-300\,\mathrm{K/m}\]Substitute this slope into \(-k\frac{\mathrm{d}T}{\mathrm{d}x}\).`]
      ],
      solution: [String.raw`The slope is \(-300\,\mathrm{K/m}\). Substituting into Fourier’s law gives\[\begin{aligned}q''_x&=-k\frac{\mathrm dT}{\mathrm dx}\\&=-\bigl(10\,\mathrm{W/(m\cdot K)}\bigr)\\&\quad{}\times\bigl(-300\,\mathrm{K/m}\bigr)\\&=+3000\,\mathrm{W/m^2}.\end{aligned}\]`, String.raw`A temperature difference of \(60\,{}^\circ\mathrm C\) has the same magnitude as \(60\,\mathrm K\). No absolute-temperature conversion is needed here.`]
    }
  ],
  "02": [
    {
      prompt: "Two equal-area slabs with different conductivities are in perfect thermal contact. They conduct steadily in 1-D with zero heat generation. Which quantities agree on the two sides of the interface?",
      options: [
        { label: "Temperature and heat flux", feedback: "Perfect contact makes the temperature continuous, and an interface balance makes the normal flux continuous." },
        { label: "Temperature and temperature slope", feedback: "The temperature is continuous. The slopes generally differ because the same flux crosses materials with different k." },
        { label: "Temperature slope and heat flux", feedback: "The flux is continuous. Different conductivities require different slopes for the same nonzero flux." }
      ],
      answer: 0,
      hints: [
        ["Concept", "Perfect contact rules out an interfacial temperature drop. An infinitesimally thin interface has zero steady accumulation."],
        ["Formula", String.raw`At the interface, \(-k_1\left(\frac{\mathrm{d}T}{\mathrm{d}x}\right)_1=-k_2\left(\frac{\mathrm{d}T}{\mathrm{d}x}\right)_2\). A change in k can produce a change in slope.`]
      ],
      solution: [String.raw`Perfect contact gives the same temperature on each side. Steady energy conservation requires the same normal heat flux. Because \(q''=-k\frac{\mathrm{d}T}{\mathrm{d}x}\), each material can have a different slope.`]
    },
    {
      prompt: String.raw`A plane wall has \(L=0.080\,\mathrm m\), \(k=0.50\,\mathrm{W/(m\cdot K)}\), and \(A=0.50\,\mathrm{m^2}\). Its cold face convects with \(h=10\,\mathrm{W/(m^2\cdot K)}\). What steady heat rate leaves the hot face toward the air? Give the magnitude to the nearest watt.`,
      unit: String.raw`\(\mathrm W\)`,
      diagram: {
        rows: [[String.raw`Hot face · \(60\,{}^\circ\mathrm C\)`, "Wall →", "Outer face"], ["Outer face", "Convection →", String.raw`Air · \(20\,{}^\circ\mathrm C\)`]],
        caption: "Heat crosses the wall and the outside film in series."
      },
      answer: 76.9230769231,
      tolerance: 0.6,
      feedback: "The same heat rate crosses both resistances, driven by the hot-face to air temperature difference.",
      mistakes: [
        { value: 125, feedback: "That uses the wall resistance alone. Heat also crosses the outer convection film." },
        { value: 200, feedback: String.raw`That uses the convection film alone and treats the outer wall as if it were at \(60\,{}^\circ\mathrm C\).` }
      ],
      tryAgain: "Use the same area in the two resistances and add them before dividing the overall temperature difference.",
      hints: [
        ["Concept", "Follow the heat from the specified hot face to the air. Each stage carries the same steady heat rate."],
        ["Formula", String.raw`Add the two resistances in series.\[\dot Q=\frac{T_{\mathrm{hot}}-T_{\mathrm{air}}}{R_{\mathrm{wall}}+R_{\mathrm{conv}}}\]The wall resistance is \(R_{\mathrm{wall}}=\frac{L}{kA}\) and the film resistance is \(R_{\mathrm{conv}}=\frac{1}{hA}\).`],
        ["Setup", String.raw`\(R_{\mathrm{wall}}=0.32\,\mathrm{K/W}\) and \(R_{\mathrm{conv}}=0.20\,\mathrm{K/W}\). The overall drop is \(40\,\mathrm K\).`]
      ],
      solution: [String.raw`\(R_{\mathrm{total}}=\frac{0.080}{0.50\times0.50}+\frac{1}{10\times0.50}=0.52\,\mathrm{K/W}\).`, String.raw`\(\dot Q=\frac{40\,\mathrm{K}}{0.52\,\mathrm{K/W}}\approx77\,\mathrm{W}\) toward the air.`]
    }
  ],
  "03": [
    {
      prompt: "A plane wall generates heat uniformly. Its two faces are kept at the same temperature. At steady state, where is the maximum temperature?",
      options: [
        { label: "At both faces", feedback: "The faces remove generated heat. In the symmetric wall with positive generation, the interior is hotter." },
        { label: "At the centre plane", feedback: "Symmetry gives zero slope at the centre, and positive generation makes the profile concave down." },
        { label: "Between the centre and one face", feedback: "A peak shifts off centre when the thermal conditions break symmetry. The two faces here have the same temperature." }
      ],
      answer: 1,
      hints: [
        ["Concept", "Reflect the wall across its midplane. The reflected geometry and boundary conditions are identical."],
        ["Formula", String.raw`With uniform positive generation and constant k, \(\frac{\mathrm{d}^2 T}{\mathrm{d}x^2}=-\frac{\dot q_g}{k}<0\).`]
      ],
      solution: [String.raw`The profile is symmetric, so \(\frac{\mathrm{d}T}{\mathrm{d}x}=0\) at the centre. Its curvature is negative, so this stationary point is a maximum.`]
    },
    {
      prompt: String.raw`A wall is \(0.080\,\mathrm m\) thick and each face is held at \(25\,{}^\circ\mathrm C\). It generates \(\dot q_g\) = \(36{,}000\,\mathrm{W/m^3}\) uniformly and has \(k=2.4\,\mathrm{W/(m\cdot K)}\). What is the steady centre temperature?`,
      unit: String.raw`\({}^\circ\mathrm C\)`,
      answer: 37,
      tolerance: 0.1,
      feedback: String.raw`The centre is \(12\,\mathrm K\) warmer than either face.`,
      mistakes: [
        { value: 12, feedback: String.raw`That is the temperature rise above a face. Add the \(25\,{}^\circ\mathrm C\) face temperature.` },
        { value: 73, feedback: String.raw`The distance from the centre to a face is \(0.040\,\mathrm m\). Using the full thickness exaggerates the rise by a factor of four.` }
      ],
      tryAgain: "Use the half-thickness and add the centre-to-face rise to the known face temperature.",
      hints: [
        ["Concept", String.raw`Use the centre as x = 0, where symmetry sets \(\frac{\mathrm{d}T}{\mathrm{d}x}=0\).`],
        ["Formula", String.raw`Integrating \(\frac{\mathrm{d}^2 T}{\mathrm{d}x^2}=-\frac{\dot q_g}{k}\) with zero centre slope gives \(T(0)-T(L)=\frac{\dot q_g L^2}{2k}\). Here L is half the thickness.`],
        ["Setup", String.raw`Substitute \(L=0.040\,\mathrm m\) into \(\frac{\dot q_g L^2}{2k}\), then add \(25\,{}^\circ\mathrm C\).`]
      ],
      solution: [String.raw`Integrating twice gives \(T(x)=T(0)-\frac{\dot q_g x^2}{2k}\).`, String.raw`At \(x=0.040\,\mathrm m\) the temperature is \(25\,{}^\circ\mathrm C\). The rise to the centre is \(\frac{36{,}000(0.040)^2}{2(2.4)}=12\,\mathrm K\), so \(T(0)=37\,{}^\circ\mathrm C\).`]
    }
  ],
  "04": [
    {
      prompt: String.raw`Which heat rate is the denominator of fin efficiency \(\eta_f\)?`,
      options: [
        { label: "Convection from the bare base area covered by the fin", feedback: "That denominator is used for fin effectiveness. Efficiency uses the fin’s own exposed area." },
        { label: "Convection from the entire fin area if it were all at the base temperature", feedback: "Efficiency compares the actual temperature-varying fin to the same fin held at the base temperature throughout." },
        { label: "The heat rate conducted into the actual fin base", feedback: "At steady state that is the actual fin heat rate, which belongs in the numerator." }
      ],
      answer: 1,
      hints: [
        ["Concept", "Use the same fin area in both the actual case and its ideal comparison."],
        ["Formula", String.raw`The ideal all-at-base-temperature heat rate is \(hA_f(T_b-T_\infty)\).`]
      ],
      solution: [String.raw`Fin efficiency is \(\eta_f=\frac{\dot Q_f}{hA_f(T_b-T_\infty)}\). Temperature falls along a cooling fin, reducing its actual rate below that ideal.`]
    },
    {
      prompt: String.raw`A fin has efficiency 0.80, exposed area \(0.012\,\mathrm{m^2}\), \(h=25\,\mathrm{W/(m^2\cdot K)}\), and a base temperature \(30\,\mathrm K\) above ambient. How much heat does the fin transfer?`,
      unit: String.raw`\(\mathrm W\)`,
      answer: 7.2,
      tolerance: 0.05,
      feedback: "The actual rate is 80% of the ideal rate for the same fin area.",
      mistakes: [
        { value: 9, feedback: "That is the rate if the entire fin were at the base temperature. Multiply it by the fin efficiency." }
      ],
      tryAgain: "Multiply the ideal convective heat rate by the stated efficiency as a fraction.",
      hints: [
        ["Concept", "The base is hotter than much of the fin. Use efficiency to correct the ideal rate."],
        ["Formula", String.raw`\(\dot Q_f=\eta_f hA_f(T_b-T_\infty)\). Use the exposed area associated with the given efficiency.`],
        ["Setup", String.raw`Calculate \(0.80\times25\times0.012\times30\).`]
      ],
      solution: [String.raw`The ideal rate is \(25\times0.012\times30=9.0\,\mathrm W\). The actual rate is \(0.80\times9.0\,\mathrm W=7.2\,\mathrm W\).`]
    }
  ],
  "05": [
    {
      prompt: "Two regions of the same isotropic solid have isotherms drawn at equal temperature intervals. The lines are closer together near A than near B. What does this imply about the local heat flux?",
      options: [
        { label: "The flux magnitude is larger near A and points across the isotherms toward lower T.", feedback: "Closer lines give the same temperature change over a shorter distance, so the normal gradient is steeper near A." },
        { label: "The flux magnitude is larger near A and points along the isotherms.", feedback: "The magnitude comparison is right. Temperature stays constant along an isotherm, so the flux is perpendicular to it." },
        { label: "The flux magnitude is larger near B because the lines are farther apart.", feedback: "Wider spacing makes the temperature change per unit distance smaller." }
      ],
      answer: 0,
      hints: [
        ["Concept", "Estimate the slope using the shortest distance between neighboring isotherms."],
        ["Formula", String.raw`For isotropic conduction, the heat flux vector is \(-k\nabla T\). The gradient is normal to an isotherm.`]
      ],
      solution: [String.raw`For equal contour intervals \(\Delta T\), the magnitude of the normal gradient is approximately \(\Delta T\) divided by the normal spacing. It is larger near A. Heat flows normal to the lines toward lower temperature.`]
    },
    {
      prompt: "The interior node P lies on a uniform square grid in a steady solid with constant k and zero generation. Estimate its temperature from the four neighbours shown.",
      unit: String.raw`\({}^\circ\mathrm C\)`,
      diagram: {
        rows: [["", String.raw`North · \(90\,{}^\circ\mathrm C\)`, ""], [String.raw`West · \(50\,{}^\circ\mathrm C\)`, "Node P", String.raw`East · \(70\,{}^\circ\mathrm C\)`], ["", String.raw`South · \(30\,{}^\circ\mathrm C\)`, ""]],
        caption: "The four neighbours are equally spaced from P."
      },
      answer: 60,
      tolerance: 0.1,
      feedback: "With equal conductances and no generation, P takes the average of the four neighbour temperatures.",
      tryAgain: "Include all four neighbours. They have equal weights on this square grid.",
      hints: [
        ["Concept", "Sum the four conductive heat rates into P. At steady state their sum is zero."],
        ["Formula", String.raw`For this interior stencil, \(4T_P=T_N+T_S+T_E+T_W\).`],
        ["Setup", String.raw`Add 90, 30, 70, and \(50\,{}^\circ\mathrm C\), then divide by four.`]
      ],
      solution: [String.raw`With equal face conductances, each contributes a term proportional to \(T_{\mathrm{neighbor}}-T_P\). Setting their sum to zero gives \(T_P=\frac{90+30+70+50}{4}\,{}^\circ\mathrm C=60\,{}^\circ\mathrm C\).`]
    }
  ],
  "06": [
    {
      prompt: String.raw`A flat solid convects on both faces. Its Biot number using \(V/A_s\) is 0.26. Which model is the better starting point for predicting its centre temperature during cooling?`,
      options: [
        { label: "A single lumped temperature for the solid", feedback: "A Biot number of 0.26 is above the usual 0.1 guideline. Internal temperature differences can matter." },
        { label: "A transient plane-wall model that resolves position", feedback: "The Biot number signals appreciable internal resistance. A plane-wall model can distinguish the centre and surface temperatures." },
        { label: "A steady conduction model with a fixed temperature profile", feedback: "As the solid cools, its energy storage and temperature profile change with time." }
      ],
      answer: 1,
      hints: [
        ["Concept", "Bi compares internal conduction resistance with external convection resistance."],
        ["Formula", String.raw`For the usual lumped-capacitance check, \(\mathrm{Bi}=\frac{h(V/A_s)}{k}\) and the guideline is \(\mathrm{Bi}\lesssim0.1\).`]
      ],
      solution: [String.raw`\(\mathrm{Bi}=0.26\) exceeds the usual lumped threshold. Use a transient plane-wall model with convection at the faces. For a slab cooled symmetrically from both faces, its spatial solution uses the half-thickness.`]
    },
    {
      prompt: String.raw`A lumped solid starts at \(100\,{}^\circ\mathrm C\) in air at \(20\,{}^\circ\mathrm C\). Its thermal capacitance is \(C=160\,\mathrm{J/K}\), \(h=20\,\mathrm{W/(m^2\cdot K)}\), and \(A_s=0.040\,\mathrm{m^2}\). With no heat input, how long until it reaches \(40\,{}^\circ\mathrm C\)? Give the nearest second.`,
      unit: String.raw`\(\mathrm s\)`,
      answer: 277.258872224,
      tolerance: 0.6,
      feedback: "The temperature excess drops to one quarter of its starting value in about 1.39 time constants.",
      mistakes: [
        { value: 200, feedback: String.raw`\(200\,\mathrm s\) is the time constant. Multiply it by the natural log of the initial excess divided by the final excess.` },
        { value: 138.629436112, feedback: String.raw`That is the time to halve the excess temperature. Here it drops from \(80\,\mathrm K\) to \(20\,\mathrm K\).` }
      ],
      tryAgain: "Subtract the ambient temperature before forming the ratio and use a natural logarithm.",
      hints: [
        ["Concept", String.raw`The exponential describes the temperature excess above the air, which goes from \(80\,\mathrm K\) to \(20\,\mathrm K\).`],
        ["Formula", String.raw`With constant convection coefficient and air temperature, the elapsed time is\[t=\frac{C}{hA_s}\ln\!\left(\frac{T_i-T_\infty}{T-T_\infty}\right).\]`],
        ["Setup", String.raw`The time constant is \(\frac{160}{20\times0.040}=200\,\mathrm s\). The logarithm is \(\ln(80/20)\).`]
      ],
      solution: [String.raw`\(\tau=\frac{C}{hA_s}=200\,\mathrm s\). The lumped balance gives \(\frac{T-T_\infty}{T_i-T_\infty}=\exp(-t/\tau)\).`, String.raw`Solving gives \(t=(200\,\mathrm{s})\ln(80/20)\approx277\,\mathrm s\).`]
    }
  ],
  "07": [
    {
      prompt: "A thick slab is suddenly cooled at one face. At a very early time the opposite face and the material near it remain at their initial temperature. Why can a semi-infinite model work near the cooled face?",
      options: [
        { label: "The thermal disturbance has penetrated only a small fraction of the thickness.", feedback: "The distant face has negligible influence on the near-surface temperature during this early stage." },
        { label: "Since the slab is thick, its temperature changes uniformly with time.", feedback: "Early cooling is concentrated near the cooled face, creating a temperature gradient inside." },
        { label: "A semi-infinite model assumes the slab has reached steady state.", feedback: "Thermal penetration grows over time. The semi-infinite solution describes that transient." }
      ],
      answer: 0,
      hints: [
        ["Concept", "Compare the distance the thermal disturbance has travelled with the distance to the far face."],
        ["Formula", String.raw`The penetration scale is proportional to \(\sqrt{\alpha t}\). A semi-infinite approximation is useful when that scale is small compared with the slab thickness.`]
      ],
      solution: [String.raw`The cooled surface perturbs a layer of thickness of order \(\sqrt{\alpha t}\). At early time this is much smaller than the slab thickness, so the far boundary barely affects the near-surface temperature.`]
    },
    {
      prompt: "Take one explicit time step at the middle node of a uniform 1-D grid with constant properties and zero generation. The step Fourier number is 0.20. What is the new middle-node temperature?",
      unit: String.raw`\({}^\circ\mathrm C\)`,
      diagram: {
        rows: [[String.raw`Left old · \(30\,{}^\circ\mathrm C\)`, String.raw`Middle old · \(50\,{}^\circ\mathrm C\)`, String.raw`Right old · \(90\,{}^\circ\mathrm C\)`]],
        caption: "All three temperatures are at the start of the time step."
      },
      answer: 54,
      tolerance: 0.1,
      feedback: "The warmer right neighbour supplies more heat than the cooler left neighbour removes.",
      mistakes: [
        { value: 60, feedback: "That is the mean of the two neighbours. An explicit update retains part of the middle node’s old temperature." },
        { value: 20, feedback: String.raw`That is the second difference before multiplying by the step Fourier number. Add the computed increment to the old \(50\,{}^\circ\mathrm C\).` }
      ],
      tryAgain: "Use both old-time neighbours and include the old middle-node temperature in the update.",
      hints: [
        ["Concept", "The old temperature differences on the two faces determine the net heat into the middle node."],
        ["Formula", String.raw`For a uniform 1-D grid, use the old values in the explicit update.\[\begin{aligned}T_{\mathrm{new}}&=T_{\mathrm{old}}+\mathrm{Fo}\\&\quad{}\times(T_{\mathrm{left}}+T_{\mathrm{right}}-2T_{\mathrm{old}}).\end{aligned}\]The step Fourier number is \(\mathrm{Fo}=\frac{\alpha\Delta t}{(\Delta x)^2}\).`],
        ["Setup", String.raw`Calculate \(50+0.20(30+90-2\times50)\).`]
      ],
      solution: [String.raw`The second difference is \(30+90-2(50)=20\,\mathrm K\). The step changes the temperature by \(0.20(20)=4\,\mathrm K\), giving \(54\,{}^\circ\mathrm C\).`]
    }
  ],
  "08": [
    {
      prompt: "A blackbody’s absolute temperature doubles. How does the wavelength of its spectral emission peak change?",
      options: [
        { label: "It doubles.", feedback: "The blackbody peak moves toward shorter wavelengths as temperature rises." },
        { label: "It stays the same.", feedback: "The blackbody spectrum changes in both magnitude and peak location." },
        { label: "It halves.", feedback: "Wien’s displacement law makes peak wavelength inversely proportional to absolute temperature." }
      ],
      answer: 2,
      hints: [
        ["Concept", "Think about the direction of the spectral shift as a body gets hotter."],
        ["Formula", String.raw`For the blackbody wavelength spectrum, \(\lambda_{\mathrm{peak}}T=b\). Use absolute temperature in kelvins.`]
      ],
      solution: [String.raw`Wien’s law gives \(\lambda_{\mathrm{peak}}=\frac{b}{T}\). Replacing T by 2T makes λ_peak half its initial value.`]
    },
    {
      prompt: String.raw`An opaque diffuse-gray surface has emissivity 0.60 and blackbody emissive power \(E_b\) = \(720\,\mathrm{W/m^2}\) at its temperature. It receives irradiation \(G=450\,\mathrm{W/m^2}\). What is its radiosity J?`,
      unit: String.raw`\(\mathrm{W/m^2}\)`,
      answer: 612,
      tolerance: 0.5,
      feedback: String.raw`Radiosity includes both the emitted \(432\,\mathrm{W/m^2}\) and the reflected \(180\,\mathrm{W/m^2}\).`,
      mistakes: [
        { value: 432, feedback: "That is the emitted part. Add the portion of the irradiation that reflects back out." },
        { value: 162, feedback: String.raw`That is the net outward flux \(J-G\). Radiosity counts outgoing radiation before subtracting G.` }
      ],
      tryAgain: String.raw`Add emission and reflection. Use the opaque gray surface’s reflectivity \(1-\varepsilon\).`,
      hints: [
        ["Concept", "Radiosity measures everything leaving the surface. Some is emitted and some is reflected."],
        ["Formula", String.raw`For an opaque diffuse-gray surface with absorptivity equal to emissivity, \(J=\varepsilon E_b+(1-\varepsilon)G\).`],
        ["Setup", String.raw`Use \(0.60\times720\) for emission and \(0.40\times450\) for reflection.`]
      ],
      solution: [String.raw`\(J=0.60(720)+0.40(450)=432+180=612\,\mathrm{W/m^2}\). The net outward flux would be \(J-G=162\,\mathrm{W/m^2}\).`]
    }
  ],
  "09": [
    {
      prompt: "Two large parallel black plates exchange radiation. A thin black shield with negligible conductive temperature drop floats at steady state between them. Neglect edge effects and all other heat paths. How does the heat rate between plates change?",
      options: [
        { label: "It stays the same because the shield is black.", feedback: "A black shield still creates an additional radiative gap. Both gaps must carry the same steady heat rate." },
        { label: "It halves.", feedback: "Each black-to-black gap has the same radiative resistance. The two gaps in series double the resistance." },
        { label: "It goes to zero because the shield blocks the direct view.", feedback: "The shield absorbs radiation from the hot side and emits radiation to the cold side." }
      ],
      answer: 1,
      hints: [
        ["Concept", "Write a heat balance on the shield. Its net storage is zero."],
        ["Setup", "Treat each gap as an equal resistance between blackbody emissive powers. The new circuit has two gaps in series."]
      ],
      solution: [String.raw`For large parallel black surfaces, each gap has radiation space resistance \(1/A\) in the \(E_b\) circuit. The shield makes two equal series gaps, so the same end-to-end difference in \(E_b\) drives half the original heat rate.`]
    },
    {
      prompt: String.raw`Surface 1 has area \(0.40\,\mathrm{m^2}\) and surface 2 has area \(1.20\,\mathrm{m^2}\). The direct view factor \(F_{12}\) is 0.75. Find \(F_{21}\).`,
      unit: "dimensionless",
      answer: 0.25,
      tolerance: 0.005,
      feedback: "The same area-weighted exchange factor applies in both directions.",
      mistakes: [
        { value: 0.75, feedback: "The view factors themselves are equal only when the relevant surface areas are equal." },
        { value: 2.25, feedback: String.raw`A view factor cannot exceed 1. In this direction, multiply by \(A_1/A_2\).` }
      ],
      tryAgain: "Use reciprocity with each view factor weighted by the area radiation leaves.",
      hints: [
        ["Concept", String.raw`\(F_{21}\) is the fraction leaving surface 2 that reaches 1. Its reference area is \(A_2\).`],
        ["Formula", String.raw`View-factor reciprocity gives \(A_1F_{12}=A_2F_{21}\).`],
        ["Setup", String.raw`Use \(\frac{0.40}{1.20}\times0.75\).`]
      ],
      solution: [String.raw`\(F_{21}=\frac{A_1F_{12}}{A_2}=\frac{0.40\times0.75}{1.20}=0.25\).`]
    }
  ],
  "10": [
    {
      prompt: "Air flows steadily over a heated isothermal flat plate. The boundary layer stays laminar, and the air properties are constant. How does the local convection coefficient usually change downstream?",
      options: [
        { label: "It increases as the thermal boundary layer grows.", feedback: "A thicker thermal layer spreads the same wall-to-air temperature difference over a larger distance, weakening the wall gradient." },
        { label: "It decreases as the thermal boundary layer grows.", feedback: "The wall temperature gradient gets smaller in magnitude downstream, reducing the local convection coefficient." },
        { label: "It stays constant because the wall temperature stays constant.", feedback: "The temperature difference stays fixed, but the thermal boundary layer and its wall gradient vary with x." }
      ],
      answer: 1,
      hints: [
        ["Concept", "Compare how rapidly the fluid temperature changes just above the wall near the leading edge and farther downstream."],
        ["Formula", String.raw`For the laminar isothermal plate correlation, \(\mathrm{Nu}_x\propto\mathrm{Re}_x^{1/2}\) and \(\mathrm{Re}_x\propto x\). Since \(h_x=\frac{\mathrm{Nu}_x k_f}{x}\), \(h_x\propto x^{-1/2}\).`]
      ],
      solution: [String.raw`The thermal boundary layer thickens downstream. The wall gradient weakens and local heat flux decreases at the same wall-to-air temperature difference, so \(h_x\) decreases.`]
    },
    {
      prompt: String.raw`An isothermal plate has area \(0.096\,\mathrm{m^2}\) and flow length \(0.32\,\mathrm m\). Its average Nusselt number is 96 and the air conductivity is \(0.026\,\mathrm{W/(m\cdot K)}\). Find the plate’s convective heat loss at \(75\,{}^\circ\mathrm C\) in \(25\,{}^\circ\mathrm C\) air.`,
      unit: String.raw`\(\mathrm W\)`,
      answer: 37.44,
      tolerance: 0.15,
      feedback: String.raw`The mean coefficient is \(7.8\,\mathrm{W/(m^2\cdot K)}\). Multiplying by the whole heated area and the temperature difference gives the total rate.`,
      mistakes: [
        { value: 7.8, feedback: String.raw`That is the mean convection coefficient. Multiply by area and the \(50\,\mathrm K\) temperature difference.` },
        { value: 390, feedback: String.raw`That is the mean heat flux in \(\mathrm{W/m^2}\). Multiply by the exposed plate area.` }
      ],
      tryAgain: "Convert average Nusselt number to mean h using the flow length, then calculate the total rate.",
      hints: [
        ["Concept", "The question asks for heat loss over the whole plate, so use the supplied average Nusselt number."],
        ["Formula", String.raw`\(\bar h=\frac{\overline{\mathrm{Nu}}_L k_f}{L}\). For this isothermal plate, \(\dot Q=\bar h A(T_s-T_\infty)\).`],
        ["Setup", String.raw`\(\bar h=\frac{96\times0.026}{0.32}\). Multiply it by \(0.096\,\mathrm{m^2}\) and \(50\,\mathrm K\).`]
      ],
      solution: [String.raw`\(\bar h=\frac{96(0.026)}{0.32}=7.8\,\mathrm{W/(m^2\cdot K)}\). Then \(\dot Q=7.8(0.096)(75-25)=37.44\,\mathrm W\).`]
    }
  ],
  "11": [
    {
      prompt: "Flow in a circular tube is laminar and fully developed both hydrodynamically and thermally. The wall temperature is uniform. Which Nusselt number applies under the usual constant-property assumptions?",
      options: [
        { label: String.raw`\(\mathrm{Nu}_D=4.36\)`, feedback: "That is the circular-tube result for uniform wall heat flux." },
        { label: String.raw`\(\mathrm{Nu}_D=3.66\)`, feedback: "3.66 applies to fully developed laminar circular-tube flow at uniform wall temperature." },
        { label: String.raw`\(\mathrm{Nu}_D\) depends on how far downstream the section is.`, feedback: "The local Nusselt number varies through the thermal entrance region. Here the temperature profile is fully developed." }
      ],
      answer: 1,
      hints: [
        ["Concept", "Read what the wall prescribes. Uniform temperature and uniform heat flux produce different fully developed temperature profiles."],
        ["Setup", "Select the constant-wall-temperature result for a round tube."]
      ],
      solution: [String.raw`Use \(\mathrm{Nu}_D=3.66\) for fully developed laminar flow in a circular tube at uniform wall temperature under the stated assumptions. Uniform wall heat flux gives 4.36.`]
    },
    {
      prompt: String.raw`A fluid enters a heated tube at \(20\,{}^\circ\mathrm C\). The wall stays at \(80\,{}^\circ\mathrm C\). Use a uniform \(h=100\,\mathrm{W/(m^2\cdot K)}\), wetted perimeter \(P=0.10\,\mathrm m\), length \(L=2.0\,\mathrm m\), and fluid heat capacity rate \(\dot m c_p\) = \(40\,\mathrm{W/K}\). Find the outlet bulk temperature.`,
      unit: String.raw`\({}^\circ\mathrm C\)`,
      answer: 43.6081604172,
      tolerance: 0.15,
      feedback: String.raw`The fluid warms toward the wall temperature. Its outlet deficit from the wall is about \(36.4\,\mathrm K\).`,
      mistakes: [
        { value: 36.3918395828, feedback: String.raw`That is the remaining difference from the wall, \(T_{\mathrm w}-T_{\mathrm{out}}\). Subtract it from \(80\,{}^\circ\mathrm C\) to obtain \(T_{\mathrm{out}}\).` },
        { value: 50, feedback: "The driving temperature difference shrinks as the fluid warms. Integrating the balance gives an exponential approach." }
      ],
      tryAgain: "Form the inlet temperature difference from the wall, then apply the exponential decay to that difference.",
      hints: [
        ["Concept", "The fluid gains heat as long as its bulk temperature is below the wall temperature."],
        ["Formula", String.raw`For constant wall temperature and uniform convection coefficient, use\[\begin{aligned}T_{\mathrm w}-T_{\mathrm{out}}&=(T_{\mathrm w}-T_{\mathrm{in}})\\&\quad{}\times\exp\!\left(-\frac{hPL}{\dot m c_p}\right).\end{aligned}\]`],
        ["Setup", String.raw`Use \(\frac{hPL}{\dot m c_p}=0.50\) and an inlet wall-to-fluid difference of \(60\,\mathrm K\).`]
      ],
      solution: [String.raw`The duct balance is \(\dot m c_p \frac{\mathrm{d}T_m}{\mathrm{d}x}=hP(T_{\mathrm w}-T_m)\). The difference \(T_{\mathrm w}-T_m\) decays exponentially.`, String.raw`\(T_{\mathrm{out}}=80\,{}^\circ\mathrm C-(60\,\mathrm K)e^{-0.50}\approx43.6\,{}^\circ\mathrm C\).`]
    }
  ],
  "12": [
    {
      prompt: "Two identical horizontal hot plates each expose only one face to still cooler air. One hot face points upward and the other downward. Which orientation generally promotes stronger natural convection?",
      options: [
        { label: "The upward-facing hot face", feedback: "Heated fluid can rise away from the upper surface and be replaced by cooler fluid." },
        { label: "The downward-facing hot face", feedback: "The hot fluid wants to rise, but the plate is directly above it. The orientation constrains buoyant motion." },
        { label: "Both transfer equally because their areas and temperatures match.", feedback: "Gravity breaks the symmetry. The orientation changes how easily heated fluid can move away from the face." }
      ],
      answer: 0,
      hints: [
        ["Concept", "Heating normally makes the adjacent air less dense, so it wants to rise."],
        ["Setup", "Compare whether the plate lies in the path of the rising heated air."]
      ],
      solution: ["For the face-up plate, heated air rises away and cooler air can replace it. The face-down plate confines heated air beneath it and typically has a lower convection coefficient."]
    },
    {
      prompt: String.raw`A vertical warm plate has height \(0.25\,\mathrm m\) and is \(30\,\mathrm K\) warmer than the air. At the film temperature use \(\beta=0.0034\,\mathrm{K^{-1}}\), \(\nu=1.6\times10^{-5}\,\mathrm{m^2/s}\), \(\alpha=2.3\times10^{-5}\,\mathrm{m^2/s}\), and \(g=9.81\,\mathrm{m/s^2}\). Find \(\mathrm{Ra}_L\).`,
      unit: "dimensionless",
      answer: 42485563.8587,
      tolerance: 450000,
      feedback: "The Rayleigh number uses plate height cubed and both momentum and thermal diffusivity.",
      mistakes: [
        { value: 61072998.0469, feedback: String.raw`That is the Grashof number, which uses \(\nu^2\) in the denominator. Multiply it by \(\mathrm{Pr}=\frac{\nu}{\alpha}\) to obtain Ra.` }
      ],
      tryAgain: "Use the vertical height as L, cube it, and divide by ν times α. Scientific notation such as 3e3 is accepted.",
      hints: [
        ["Concept", "Rayleigh number compares buoyant transport with the processes that diffuse momentum and heat."],
        ["Formula", String.raw`Use the plate’s vertical height for \(L\).\[\mathrm{Ra}_L=\frac{g\beta |T_s-T_\infty| L^3}{\nu\alpha}.\]`],
        ["Setup", String.raw`Substitute \(\frac{(9.81)(0.0034)(30)(0.25)^3}{(1.6\times10^{-5})(2.3\times10^{-5})}\).`]
      ],
      solution: [String.raw`Use the plate height for \(L\).\[\begin{aligned}\mathrm{Ra}_L&=\frac{9.81(0.0034)(30)(0.25)^3}{(1.6\times10^{-5})(2.3\times10^{-5})}\\&\approx4.25\times10^7.\end{aligned}\]`]
    }
  ],
  "13": [
    {
      prompt: "A counterflow heat exchanger’s UA, capacity rates, and inlet temperatures are known. Both outlet temperatures are unknown. Which method is the direct starting point?",
      options: [
        { label: "Use the inlet temperatures alone to compute the LMTD.", feedback: "LMTD needs the two temperature differences at the physical ends. Each depends on an outlet temperature." },
        { label: "Use the effectiveness–NTU method to find the heat rate.", feedback: "UA and the capacity rates give NTU and the capacity ratio. The inlet temperatures then give the maximum possible heat transfer." },
        { label: "Set the two outlet temperatures equal.", feedback: "Counterflow allows the cold outlet to exceed the hot outlet. The energy balances do not impose equality." }
      ],
      answer: 1,
      hints: [
        ["Concept", "Choose a method whose inputs are known before solving for the outlets."],
        ["Formula", String.raw`\(\mathrm{NTU}=\frac{UA}{C_{\min}}\), and \(\dot Q=\varepsilon C_{\min}(T_{\mathrm{h,in}}-T_{\mathrm{c,in}})\). Determine ε from NTU, flow arrangement, and the capacity-rate ratio.`]
      ],
      solution: [String.raw`Effectiveness–NTU gives the actual heat rate from known inlet conditions, UA, and capacity rates. Then use \(\dot Q=C_{\mathrm h}(T_{\mathrm{h,in}}-T_{\mathrm{h,out}})=C_{\mathrm c}(T_{\mathrm{c,out}}-T_{\mathrm{c,in}})\) to find both outlets.`]
    },
    {
      prompt: "Use the four terminal temperatures shown for a counterflow heat exchanger. Find the log-mean temperature difference to one decimal place.",
      unit: String.raw`\(\mathrm K\)`,
      diagram: {
        rows: [[String.raw`Hot in · \(110\,{}^\circ\mathrm C\)`, "Hot stream →", String.raw`Hot out · \(65\,{}^\circ\mathrm C\)`], [String.raw`Cold out · \(95\,{}^\circ\mathrm C\)`, "← Cold stream", String.raw`Cold in · \(20\,{}^\circ\mathrm C\)`]],
        caption: "Each column pairs the streams at the same physical end."
      },
      answer: 27.3071767988,
      tolerance: 0.12,
      feedback: String.raw`The temperature differences at the two physical ends are \(15\,\mathrm K\) and \(45\,\mathrm K\).`,
      mistakes: [
        { value: 30, feedback: String.raw`\(30\,\mathrm K\) is the arithmetic mean. Use the logarithmic mean of these unequal gaps.` },
        { value: 15, feedback: "That is the left-end gap. The logarithmic mean uses both end gaps." },
        { value: 45, feedback: "That is the right-end gap. The logarithmic mean uses both end gaps." }
      ],
      tryAgain: "Pair hot and cold at the same physical end before forming the logarithmic mean.",
      hints: [
        ["Concept", "At the left end, the hot inlet is beside the cold outlet. The opposite pairing holds at the right end."],
        ["Formula", String.raw`For two positive, unequal end gaps, use the logarithmic mean.\[\Delta T_{\mathrm{lm}}=\frac{\Delta T_2-\Delta T_1}{\ln(\Delta T_2/\Delta T_1)}.\]`],
        ["Setup", String.raw`Use \(\Delta T_1=(110-95)\,\mathrm K=15\,\mathrm K\) and \(\Delta T_2=(65-20)\,\mathrm K=45\,\mathrm K\).`]
      ],
      solution: [String.raw`The left end has \(\Delta T_1=15\,\mathrm K\). The right end has \(\Delta T_2=45\,\mathrm K\).`, String.raw`\[\begin{aligned}\Delta T_{\mathrm{lm}}&=\frac{(45-15)\,\mathrm K}{\ln(45/15)}\\&=\frac{30\,\mathrm K}{\ln3}\approx27.3\,\mathrm K.\end{aligned}\]`]
    }
  ],
  "14": [
    {
      prompt: String.raw`A surface convects to air at \(T_\infty\) and radiates to large surroundings at \(T_{\mathrm{sur}}\). The two reference temperatures differ. Which expression gives the total heat loss?`,
      options: [
        { label: String.raw`\(hA(T_s-T_\infty)+\varepsilon\sigma A(T_s^4-T_{\mathrm{sur}}^4)\), with radiation temperatures in kelvins`, feedback: "Both paths share the surface temperature. Each has its own reference temperature." },
        { label: String.raw`\((h+h_r)A(T_s-T_\infty)\), where \(h_r\) is evaluated with \(T_s\) and \(T_{\mathrm{sur}}\)`, feedback: String.raw`This applies the air temperature difference to the radiation term. Here radiation is driven by \(T_s-T_{\mathrm{sur}}\).` },
        { label: String.raw`\(\varepsilon\sigma A(T_s^4-T_{\mathrm{sur}}^4)\) alone`, feedback: "That accounts for radiation. Convection is a separate heat-loss path and must be included." }
      ],
      answer: 0,
      hints: [
        ["Concept", "Draw two paths from the same surface. One ends at the air, the other at the radiative surroundings."],
        ["Formula", String.raw`Adding h and \(h_r\) with a single temperature difference requires the same reference temperature for both paths.`]
      ],
      solution: [String.raw`Use \(\dot Q_{\mathrm{total}}=hA(T_s-T_\infty)+\varepsilon\sigma A(T_s^4-T_{\mathrm{sur}}^4)\). If you use a linearized \(h_r\), its term is \(h_r A(T_s-T_{\mathrm{sur}})\). Both radiative temperatures must be in kelvins for the fourth-power calculation.`]
    },
    {
      prompt: String.raw`A steady heater supplies \(250\,\mathrm W\) to an exposed \(0.20\,\mathrm{m^2}\) surface at \(80\,{}^\circ\mathrm C\). The air is at \(25\,{}^\circ\mathrm C\) and radiation carries away \(70\,\mathrm W\). The only heat losses are convection and radiation. Infer h.`,
      unit: String.raw`\(\mathrm{W/(m^2\cdot K)}\)`,
      answer: 16.3636363636,
      tolerance: 0.12,
      feedback: String.raw`After subtracting the measured radiative loss, \(180\,\mathrm W\) remains for convection.`,
      mistakes: [
        { value: 22.7272727273, feedback: String.raw`This attributes all heater power to convection. Radiation already accounts for \(70\,\mathrm W\) of the loss.` },
        { value: 6.3636363636, feedback: String.raw`This uses the radiation rate in the convection equation. Use the remaining \(180\,\mathrm W\) instead.` }
      ],
      tryAgain: "Apply the steady energy balance to isolate the convection rate before solving for h.",
      hints: [
        ["Concept", "At steady state all heater power leaves through the two stated paths."],
        ["Formula", String.raw`\(\dot Q_{\mathrm{in}}=\dot Q_{\mathrm{conv}}+\dot Q_{\mathrm{rad}}\), and \(\dot Q_{\mathrm{conv}}=hA(T_s-T_\infty)\).`],
        ["Setup", String.raw`Use \(\dot Q_{\mathrm{conv}}=(250-70)\,\mathrm W=180\,\mathrm W\) and \(A(T_s-T_\infty)=0.20(80-25)=11\,\mathrm{m^2\cdot K}\).`]
      ],
      solution: [String.raw`The steady balance gives \(\dot Q_{\mathrm{conv}}=(250-70)\,\mathrm W=180\,\mathrm W\). Divide by area and the air-side temperature difference.\[\begin{aligned}h&=\frac{180}{0.20(80-25)}\\&\approx16.4\,\mathrm{W/(m^2\cdot K)}.\end{aligned}\]`]
    }
  ]
};
