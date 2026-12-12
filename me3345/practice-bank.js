window.me3345PracticeQuestions = {
  "00": [
    {
      prompt: "A sensor stays at x = 0.08 m inside a wall and logs temperature once per second. Which quantity can you estimate directly from its readings?",
      options: [
        { label: "∂T/∂x at a fixed time", feedback: "A spatial slope needs temperature readings at different positions at the same time." },
        { label: "∂T/∂t at a fixed position", feedback: "The sensor changes its reading time while holding its position fixed." },
        { label: "∂²T/∂x² at a fixed time", feedback: "Spatial curvature needs information about how the spatial slope changes with position." }
      ],
      answer: 1,
      hints: [
        ["Concept", "Identify the coordinate that changes between readings."],
        ["Setup", "Divide the temperature change between two readings by the elapsed time."]
      ],
      solution: ["The position stays at x = 0.08 m. A small difference ΔT/Δt therefore estimates ∂T/∂t there. Its units are K/s."]
    },
    {
      prompt: "Heat crosses a 0.060 m² face uniformly at 180 W in the +x direction. What is the signed heat flux q″ₓ?",
      unit: "W/m²",
      answer: 3000,
      tolerance: 1,
      feedback: "The flux is positive because the heat rate points along +x.",
      mistakes: [
        { value: 180, feedback: "180 W is the total heat rate. Divide it by the face area to get flux." },
        { value: -3000, feedback: "The magnitude is right. The specified heat rate points along +x, so the signed flux is positive." }
      ],
      tryAgain: "Convert from power to power per area using the area normal to the flow.",
      hints: [
        ["Concept", "Heat flux tells you how densely the heat rate crosses a surface."],
        ["Formula", "For uniform flux across a face normal to x, q″ₓ = Q̇ₓ/A."],
        ["Setup", "Use Q̇ₓ = +180 W and A = 0.060 m²."]
      ],
      solution: ["q″ₓ = (+180 W)/(0.060 m²) = +3000 W/m²."]
    }
  ],
  "01": [
    {
      prompt: "At one instant a 1-D wall has a straight, downward temperature profile. The conductivity is uniform and the wall has zero heat generation. What is happening at an interior point?",
      options: [
        { label: "Both the heat flux and the temperature change rate are zero.", feedback: "The downward slope gives a nonzero heat flux. Zero curvature only determines the temperature change rate here." },
        { label: "Heat flows in +x and the temperature is increasing.", feedback: "Heat does flow in +x. The straight profile gives the same flux into and out of a thin interior slice." },
        { label: "Heat flows in +x and the instantaneous temperature change rate is zero.", feedback: "The slope drives a nonzero flux, and the constant slope means that flux has zero spatial derivative." }
      ],
      answer: 2,
      hints: [
        ["Concept", "Compare the heat fluxes on the two faces of a thin slice."],
        ["Formula", "q″ₓ = −k ∂T/∂x. With constant k and zero generation, ∂T/∂t = α ∂²T/∂x²."],
        ["Setup", "A straight downward line has a negative first derivative and a zero second derivative."]
      ],
      solution: ["Fourier’s law gives positive q″ₓ because ∂T/∂x is negative. Its value is constant through the slice, leaving zero net accumulation.", "Equivalently, ∂²T/∂x² = 0 gives ∂T/∂t = 0 at that instant."]
    },
    {
      prompt: "The wall below has a linear temperature profile and conductivity k = 10 W/(m·K). What is the signed heat flux q″ₓ?",
      diagram: {
        rows: [["Left face · 80 °C", "Wall · 0.20 m", "Right face · 20 °C"]],
        caption: "+x points right →"
      },
      unit: "W/m²",
      answer: 3000,
      tolerance: 1,
      feedback: "The negative temperature slope gives positive flux toward the cooler right face.",
      mistakes: [
        { value: -3000, feedback: "Your magnitude is correct. Temperature decreases along +x, so the minus sign in Fourier’s law makes the heat flux positive." },
        { value: 600, feedback: "You used the 60 K temperature difference directly. Fourier’s law uses the slope, so divide the difference by 0.20 m first." },
        { value: -300, feedback: "That is the temperature slope in K/m. Multiply it by −k to get the heat flux." }
      ],
      tryAgain: "Find the slope from right minus left temperature, then multiply by −k.",
      hints: [
        ["Concept", "Heat flows from the warmer left face to the cooler right face."],
        ["Formula", "For 1-D conduction, q″ₓ = −k dT/dx. The linear profile lets you use a difference quotient for the slope."],
        ["Setup", "dT/dx = (20 − 80) K/(0.20 m) = −300 K/m. Substitute into −k dT/dx."]
      ],
      solution: ["The slope is −300 K/m. Fourier’s law gives q″ₓ = −[10 W/(m·K)](−300 K/m) = +3000 W/m².", "A temperature difference of 60 °C has the same magnitude as 60 K. No absolute-temperature conversion is needed here."]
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
        ["Formula", "At the interface, −k₁(dT/dx)₁ = −k₂(dT/dx)₂. A change in k can produce a change in slope."]
      ],
      solution: ["Perfect contact gives the same temperature on each side. Steady energy conservation requires the same normal heat flux. Because q″ = −k dT/dx, each material can have a different slope."]
    },
    {
      prompt: "A plane wall has L = 0.080 m, k = 0.50 W/(m·K), and A = 0.50 m². Its cold face convects with h = 10 W/(m²·K). What steady heat rate leaves the hot face toward the air? Give the magnitude to the nearest watt.",
      unit: "W",
      diagram: {
        rows: [["Hot face · 60 °C", "Wall →", "Outer face"], ["Outer face", "Convection →", "Air · 20 °C"]],
        caption: "Heat crosses the wall and the outside film in series."
      },
      answer: 76.9230769231,
      tolerance: 0.6,
      feedback: "The same heat rate crosses both resistances, driven by the hot-face to air temperature difference.",
      mistakes: [
        { value: 125, feedback: "That uses the wall resistance alone. Heat also crosses the outer convection film." },
        { value: 200, feedback: "That uses the convection film alone and treats the outer wall as if it were at 60 °C." }
      ],
      tryAgain: "Use the same area in the two resistances and add them before dividing the overall temperature difference.",
      hints: [
        ["Concept", "Follow the heat from the specified hot face to the air. Each stage carries the same steady heat rate."],
        ["Formula", "Q̇ = (T_hot − T_air)/(R_wall + R_conv), with R_wall = L/(kA) and R_conv = 1/(hA)."],
        ["Setup", "R_wall = 0.32 K/W and R_conv = 0.20 K/W. The overall drop is 40 K."]
      ],
      solution: ["R_total = 0.080/(0.50 × 0.50) + 1/(10 × 0.50) = 0.52 K/W.", "Q̇ = 40 K/(0.52 K/W) ≈ 77 W toward the air."]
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
        ["Formula", "With uniform positive generation and constant k, d²T/dx² = −q̇_g/k < 0."]
      ],
      solution: ["The profile is symmetric, so dT/dx = 0 at the centre. Its curvature is negative, so this stationary point is a maximum."]
    },
    {
      prompt: "A wall is 0.080 m thick and each face is held at 25 °C. It generates q̇_g = 36,000 W/m³ uniformly and has k = 2.4 W/(m·K). What is the steady centre temperature?",
      unit: "°C",
      answer: 37,
      tolerance: 0.1,
      feedback: "The centre is 12 K warmer than either face.",
      mistakes: [
        { value: 12, feedback: "That is the temperature rise above a face. Add the 25 °C face temperature." },
        { value: 73, feedback: "The distance from the centre to a face is 0.040 m. Using the full thickness exaggerates the rise by a factor of four." }
      ],
      tryAgain: "Use the half-thickness and add the centre-to-face rise to the known face temperature.",
      hints: [
        ["Concept", "Use the centre as x = 0, where symmetry sets dT/dx = 0."],
        ["Formula", "Integrating d²T/dx² = −q̇_g/k with zero centre slope gives T(0) − T(L) = q̇_g L²/(2k). Here L is half the thickness."],
        ["Setup", "Substitute L = 0.040 m into q̇_g L²/(2k), then add 25 °C."]
      ],
      solution: ["Integrating twice gives T(x) = T(0) − q̇_g x²/(2k).", "At x = 0.040 m the temperature is 25 °C. The rise to the centre is 36,000(0.040)²/(2 × 2.4) = 12 K, so T(0) = 37 °C."]
    }
  ],
  "04": [
    {
      prompt: "Which heat rate is the denominator of fin efficiency η_f?",
      options: [
        { label: "Convection from the bare base area covered by the fin", feedback: "That denominator is used for fin effectiveness. Efficiency uses the fin’s own exposed area." },
        { label: "Convection from the entire fin area if it were all at the base temperature", feedback: "Efficiency compares the actual temperature-varying fin to the same fin held at the base temperature throughout." },
        { label: "The heat rate conducted into the actual fin base", feedback: "At steady state that is the actual fin heat rate, which belongs in the numerator." }
      ],
      answer: 1,
      hints: [
        ["Concept", "Use the same fin area in both the actual case and its ideal comparison."],
        ["Formula", "The ideal all-at-base-temperature heat rate is hA_f(T_b − T∞)."]
      ],
      solution: ["Fin efficiency is η_f = Q̇_f/[hA_f(T_b − T∞)]. Temperature falls along a cooling fin, reducing its actual rate below that ideal."]
    },
    {
      prompt: "A fin has efficiency 0.80, exposed area 0.012 m², h = 25 W/(m²·K), and a base temperature 30 K above ambient. How much heat does the fin transfer?",
      unit: "W",
      answer: 7.2,
      tolerance: 0.05,
      feedback: "The actual rate is 80% of the ideal rate for the same fin area.",
      mistakes: [
        { value: 9, feedback: "That is the rate if the entire fin were at the base temperature. Multiply it by the fin efficiency." }
      ],
      tryAgain: "Multiply the ideal convective heat rate by the stated efficiency as a fraction.",
      hints: [
        ["Concept", "The base is hotter than much of the fin. Use efficiency to correct the ideal rate."],
        ["Formula", "Q̇_f = η_f h A_f (T_b − T∞). Use the exposed area associated with the given efficiency."],
        ["Setup", "Calculate 0.80 × 25 × 0.012 × 30."]
      ],
      solution: ["The ideal rate is 25 × 0.012 × 30 = 9.0 W. The actual rate is 0.80 × 9.0 W = 7.2 W."]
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
        ["Formula", "For isotropic conduction, the heat flux vector is −k∇T. The gradient is normal to an isotherm."]
      ],
      solution: ["For equal contour intervals ΔT, the magnitude of the normal gradient is approximately ΔT divided by the normal spacing. It is larger near A. Heat flows normal to the lines toward lower temperature."]
    },
    {
      prompt: "The interior node P lies on a uniform square grid in a steady solid with constant k and zero generation. Estimate its temperature from the four neighbours shown.",
      unit: "°C",
      diagram: {
        rows: [["", "North · 90 °C", ""], ["West · 50 °C", "Node P", "East · 70 °C"], ["", "South · 30 °C", ""]],
        caption: "The four neighbours are equally spaced from P."
      },
      answer: 60,
      tolerance: 0.1,
      feedback: "With equal conductances and no generation, P takes the average of the four neighbour temperatures.",
      tryAgain: "Include all four neighbours. They have equal weights on this square grid.",
      hints: [
        ["Concept", "Sum the four conductive heat rates into P. At steady state their sum is zero."],
        ["Formula", "For this interior stencil, 4T_P = T_N + T_S + T_E + T_W."],
        ["Setup", "Add 90, 30, 70, and 50 °C, then divide by four."]
      ],
      solution: ["With equal face conductances, each contributes a term proportional to T_neighbour − T_P. Setting their sum to zero gives T_P = (90 + 30 + 70 + 50)/4 = 60 °C."]
    }
  ],
  "06": [
    {
      prompt: "A flat solid convects on both faces. Its Biot number using V/A_s is 0.26. Which model is the better starting point for predicting its centre temperature during cooling?",
      options: [
        { label: "A single lumped temperature for the solid", feedback: "A Biot number of 0.26 is above the usual 0.1 guideline. Internal temperature differences can matter." },
        { label: "A transient plane-wall model that resolves position", feedback: "The Biot number signals appreciable internal resistance. A plane-wall model can distinguish the centre and surface temperatures." },
        { label: "A steady conduction model with a fixed temperature profile", feedback: "As the solid cools, its energy storage and temperature profile change with time." }
      ],
      answer: 1,
      hints: [
        ["Concept", "Bi compares internal conduction resistance with external convection resistance."],
        ["Formula", "For the usual lumped-capacitance check, Bi = h(V/A_s)/k and the guideline is Bi ≲ 0.1."]
      ],
      solution: ["Bi = 0.26 exceeds the usual lumped threshold. Use a transient plane-wall model with convection at the faces. For a slab cooled symmetrically from both faces, its spatial solution uses the half-thickness."]
    },
    {
      prompt: "A lumped solid starts at 100 °C in air at 20 °C. Its thermal capacitance is C = 160 J/K, h = 20 W/(m²·K), and A_s = 0.040 m². With no heat input, how long until it reaches 40 °C? Give the nearest second.",
      unit: "s",
      answer: 277.258872224,
      tolerance: 0.6,
      feedback: "The temperature excess drops to one quarter of its starting value in about 1.39 time constants.",
      mistakes: [
        { value: 200, feedback: "200 s is the time constant. Multiply it by the natural log of the initial excess divided by the final excess." },
        { value: 138.629436112, feedback: "That is the time to halve the excess temperature. Here it drops from 80 K to 20 K." }
      ],
      tryAgain: "Subtract the ambient temperature before forming the ratio and use a natural logarithm.",
      hints: [
        ["Concept", "The exponential describes the temperature excess above the air, which goes from 80 K to 20 K."],
        ["Formula", "With constant h and surrounding air temperature, t = [C/(hA_s)] ln[(T_i − T∞)/(T − T∞)]."],
        ["Setup", "The time constant is 160/(20 × 0.040) = 200 s. The logarithm is ln(80/20)."]
      ],
      solution: ["τ = C/(hA_s) = 200 s. The lumped balance gives (T − T∞)/(T_i − T∞) = exp(−t/τ).", "Solving gives t = 200 ln(80/20) ≈ 277 s."]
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
        ["Formula", "The penetration scale is proportional to √(αt). A semi-infinite approximation is useful when that scale is small compared with the slab thickness."]
      ],
      solution: ["The cooled surface perturbs a layer of thickness of order √(αt). At early time this is much smaller than the slab thickness, so the far boundary barely affects the near-surface temperature."]
    },
    {
      prompt: "Take one explicit time step at the middle node of a uniform 1-D grid with constant properties and zero generation. The step Fourier number is 0.20. What is the new middle-node temperature?",
      unit: "°C",
      diagram: {
        rows: [["Left old · 30 °C", "Middle old · 50 °C", "Right old · 90 °C"]],
        caption: "All three temperatures are at the start of the time step."
      },
      answer: 54,
      tolerance: 0.1,
      feedback: "The warmer right neighbour supplies more heat than the cooler left neighbour removes.",
      mistakes: [
        { value: 60, feedback: "That is the mean of the two neighbours. An explicit update retains part of the middle node’s old temperature." },
        { value: 20, feedback: "That is the second difference before multiplying by the step Fourier number. Add the computed increment to the old 50 °C." }
      ],
      tryAgain: "Use both old-time neighbours and include the old middle-node temperature in the update.",
      hints: [
        ["Concept", "The old temperature differences on the two faces determine the net heat into the middle node."],
        ["Formula", "T_new = T_old + Fo(T_left + T_right − 2T_old), with Fo = αΔt/(Δx)² for a uniform 1-D grid."],
        ["Setup", "Calculate 50 + 0.20(30 + 90 − 2 × 50)."]
      ],
      solution: ["The second difference is 30 + 90 − 2(50) = 20 K. The step changes the temperature by 0.20(20) = 4 K, giving 54 °C."]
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
        ["Formula", "For the blackbody wavelength spectrum, λ_peak T = b. Use absolute temperature in kelvins."]
      ],
      solution: ["Wien’s law gives λ_peak = b/T. Replacing T by 2T makes λ_peak half its initial value."]
    },
    {
      prompt: "An opaque diffuse-gray surface has emissivity 0.60 and blackbody emissive power E_b = 720 W/m² at its temperature. It receives irradiation G = 450 W/m². What is its radiosity J?",
      unit: "W/m²",
      answer: 612,
      tolerance: 0.5,
      feedback: "Radiosity includes both the emitted 432 W/m² and the reflected 180 W/m².",
      mistakes: [
        { value: 432, feedback: "That is the emitted part. Add the portion of the irradiation that reflects back out." },
        { value: 162, feedback: "That is the net outward flux J − G. Radiosity counts outgoing radiation before subtracting G." }
      ],
      tryAgain: "Add emission and reflection. Use the opaque gray surface’s reflectivity 1 − ε.",
      hints: [
        ["Concept", "Radiosity measures everything leaving the surface. Some is emitted and some is reflected."],
        ["Formula", "For an opaque diffuse-gray surface with absorptivity equal to emissivity, J = εE_b + (1 − ε)G."],
        ["Setup", "Use 0.60 × 720 for emission and 0.40 × 450 for reflection."]
      ],
      solution: ["J = 0.60(720) + 0.40(450) = 432 + 180 = 612 W/m². The net outward flux would be J − G = 162 W/m²."]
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
      solution: ["For large parallel black surfaces, each gap has radiation space resistance 1/A in the E_b circuit. The shield makes two equal series gaps, so the same end-to-end difference in E_b drives half the original heat rate."]
    },
    {
      prompt: "Surface 1 has area 0.40 m² and surface 2 has area 1.20 m². The direct view factor F₁₂ is 0.75. Find F₂₁.",
      unit: "dimensionless",
      answer: 0.25,
      tolerance: 0.005,
      feedback: "The same area-weighted exchange factor applies in both directions.",
      mistakes: [
        { value: 0.75, feedback: "The view factors themselves are equal only when the relevant surface areas are equal." },
        { value: 2.25, feedback: "A view factor cannot exceed 1. In this direction, multiply by A₁/A₂." }
      ],
      tryAgain: "Use reciprocity with each view factor weighted by the area radiation leaves.",
      hints: [
        ["Concept", "F₂₁ is the fraction leaving surface 2 that reaches 1. Its reference area is A₂."],
        ["Formula", "View-factor reciprocity gives A₁F₁₂ = A₂F₂₁."],
        ["Setup", "Use (0.40/1.20) × 0.75."]
      ],
      solution: ["F₂₁ = A₁F₁₂/A₂ = (0.40 × 0.75)/1.20 = 0.25."]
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
        ["Formula", "For the laminar isothermal plate correlation, Nuₓ ∝ Reₓ¹ᐟ² and Reₓ ∝ x. Since hₓ = Nuₓ k_f/x, hₓ ∝ x⁻¹ᐟ²."]
      ],
      solution: ["The thermal boundary layer thickens downstream. The wall gradient weakens and local heat flux decreases at the same wall-to-air temperature difference, so hₓ decreases."]
    },
    {
      prompt: "An isothermal plate has area 0.096 m² and flow length 0.32 m. Its average Nusselt number is 96 and the air conductivity is 0.026 W/(m·K). Find the plate’s convective heat loss at 75 °C in 25 °C air.",
      unit: "W",
      answer: 37.44,
      tolerance: 0.15,
      feedback: "The mean coefficient is 7.8 W/(m²·K). Multiplying by the whole heated area and the temperature difference gives the total rate.",
      mistakes: [
        { value: 7.8, feedback: "That is the mean convection coefficient. Multiply by area and the 50 K temperature difference." },
        { value: 390, feedback: "That is the mean heat flux in W/m². Multiply by the exposed plate area." }
      ],
      tryAgain: "Convert average Nusselt number to mean h using the flow length, then calculate the total rate.",
      hints: [
        ["Concept", "The question asks for heat loss over the whole plate, so use the supplied average Nusselt number."],
        ["Formula", "h_avg = Nu_avg k_f/L. For this isothermal plate, Q̇ = h_avg A(T_s − T∞)."],
        ["Setup", "h_avg = 96 × 0.026/0.32. Multiply it by 0.096 m² and 50 K."]
      ],
      solution: ["h_avg = 96(0.026)/0.32 = 7.8 W/(m²·K). Then Q̇ = 7.8(0.096)(75 − 25) = 37.44 W."]
    }
  ],
  "11": [
    {
      prompt: "Flow in a circular tube is laminar and fully developed both hydrodynamically and thermally. The wall temperature is uniform. Which Nusselt number applies under the usual constant-property assumptions?",
      options: [
        { label: "Nu_D = 4.36", feedback: "That is the circular-tube result for uniform wall heat flux." },
        { label: "Nu_D = 3.66", feedback: "3.66 applies to fully developed laminar circular-tube flow at uniform wall temperature." },
        { label: "Nu_D depends on how far downstream the section is.", feedback: "The local Nusselt number varies through the thermal entrance region. Here the temperature profile is fully developed." }
      ],
      answer: 1,
      hints: [
        ["Concept", "Read what the wall prescribes. Uniform temperature and uniform heat flux produce different fully developed temperature profiles."],
        ["Setup", "Select the constant-wall-temperature result for a round tube."]
      ],
      solution: ["Use Nu_D = 3.66 for fully developed laminar flow in a circular tube at uniform wall temperature under the stated assumptions. Uniform wall heat flux gives 4.36."]
    },
    {
      prompt: "A fluid enters a heated tube at 20 °C. The wall stays at 80 °C. Use a uniform h = 100 W/(m²·K), wetted perimeter P = 0.10 m, length L = 2.0 m, and fluid heat capacity rate ṁc_p = 40 W/K. Find the outlet bulk temperature.",
      unit: "°C",
      answer: 43.6081604172,
      tolerance: 0.15,
      feedback: "The fluid warms toward the wall temperature. Its outlet deficit from the wall is about 36.4 K.",
      mistakes: [
        { value: 36.3918395828, feedback: "That is the remaining difference from the wall, T_wall − T_out. Subtract it from 80 °C to obtain T_out." },
        { value: 50, feedback: "The driving temperature difference shrinks as the fluid warms. Integrating the balance gives an exponential approach." }
      ],
      tryAgain: "Form the inlet temperature difference from the wall, then apply the exponential decay to that difference.",
      hints: [
        ["Concept", "The fluid gains heat as long as its bulk temperature is below the wall temperature."],
        ["Formula", "For a constant wall temperature and uniform h, T_w − T_out = (T_w − T_in) exp[−hPL/(ṁc_p)]."],
        ["Setup", "Use hPL/(ṁc_p) = 0.50 and an inlet wall-to-fluid difference of 60 K."]
      ],
      solution: ["The duct balance is ṁc_p dT_m/dx = hP(T_w − T_m). The difference T_w − T_m decays exponentially.", "T_out = 80 °C − (60 K)e^(−0.50) ≈ 43.6 °C."]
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
      prompt: "A vertical warm plate has height 0.25 m and is 30 K warmer than the air. At the film temperature use β = 0.0034 K⁻¹, ν = 1.6 × 10⁻⁵ m²/s, α = 2.3 × 10⁻⁵ m²/s, and g = 9.81 m/s². Find Ra_L.",
      unit: "dimensionless",
      answer: 42485563.8587,
      tolerance: 450000,
      feedback: "The Rayleigh number uses plate height cubed and both momentum and thermal diffusivity.",
      mistakes: [
        { value: 61072998.0469, feedback: "That is the Grashof number, which uses ν² in the denominator. Multiply it by Pr = ν/α to obtain Ra." }
      ],
      tryAgain: "Use the vertical height as L, cube it, and divide by ν times α. Scientific notation such as 3e3 is accepted.",
      hints: [
        ["Concept", "Rayleigh number compares buoyant transport with the processes that diffuse momentum and heat."],
        ["Formula", "Ra_L = gβ|T_s − T∞|L³/(να). For a vertical plate, use its height."],
        ["Setup", "Substitute (9.81)(0.0034)(30)(0.25)³ divided by (1.6 × 10⁻⁵)(2.3 × 10⁻⁵)."]
      ],
      solution: ["Using L = 0.25 m gives Ra_L = 9.81(0.0034)(30)(0.25)³/[(1.6 × 10⁻⁵)(2.3 × 10⁻⁵)] ≈ 4.25 × 10⁷."]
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
        ["Formula", "NTU = UA/C_min, and Q̇ = ε C_min(T_h,in − T_c,in). Determine ε from NTU, flow arrangement, and the capacity-rate ratio."]
      ],
      solution: ["Effectiveness–NTU gives the actual heat rate from known inlet conditions, UA, and capacity rates. Then use Q̇ = C_h(T_h,in − T_h,out) = C_c(T_c,out − T_c,in) to find both outlets."]
    },
    {
      prompt: "Use the four terminal temperatures shown for a counterflow heat exchanger. Find the log-mean temperature difference to one decimal place.",
      unit: "K",
      diagram: {
        rows: [["Hot in · 110 °C", "Hot stream →", "Hot out · 65 °C"], ["Cold out · 95 °C", "← Cold stream", "Cold in · 20 °C"]],
        caption: "Each column pairs the streams at the same physical end."
      },
      answer: 27.3071767988,
      tolerance: 0.12,
      feedback: "The temperature differences at the two physical ends are 15 K and 45 K.",
      mistakes: [
        { value: 30, feedback: "30 K is the arithmetic mean. Use the logarithmic mean of these unequal gaps." },
        { value: 15, feedback: "That is the left-end gap. The logarithmic mean uses both end gaps." },
        { value: 45, feedback: "That is the right-end gap. The logarithmic mean uses both end gaps." }
      ],
      tryAgain: "Pair hot and cold at the same physical end before forming the logarithmic mean.",
      hints: [
        ["Concept", "At the left end, the hot inlet is beside the cold outlet. The opposite pairing holds at the right end."],
        ["Formula", "ΔT_lm = (ΔT₂ − ΔT₁)/ln(ΔT₂/ΔT₁) for two positive, unequal end gaps."],
        ["Setup", "Use ΔT₁ = 110 − 95 = 15 K and ΔT₂ = 65 − 20 = 45 K."]
      ],
      solution: ["The left end has ΔT₁ = 15 K. The right end has ΔT₂ = 45 K.", "ΔT_lm = (45 − 15)/ln(45/15) = 30/ln 3 ≈ 27.3 K."]
    }
  ],
  "14": [
    {
      prompt: "A surface convects to air at T∞ and radiates to large surroundings at T_sur. The two reference temperatures differ. Which expression gives the total heat loss?",
      options: [
        { label: "hA(T_s − T∞) + εσA(T_s⁴ − T_sur⁴), with radiation temperatures in kelvins", feedback: "Both paths share the surface temperature. Each has its own reference temperature." },
        { label: "(h + h_r)A(T_s − T∞), where h_r is evaluated with T_s and T_sur", feedback: "This applies the air temperature difference to the radiation term. Here radiation is driven by T_s − T_sur." },
        { label: "εσA(T_s⁴ − T_sur⁴) alone", feedback: "That accounts for radiation. Convection is a separate heat-loss path and must be included." }
      ],
      answer: 0,
      hints: [
        ["Concept", "Draw two paths from the same surface. One ends at the air, the other at the radiative surroundings."],
        ["Formula", "Adding h and h_r with a single temperature difference requires the same reference temperature for both paths."]
      ],
      solution: ["Use Q̇_total = hA(T_s − T∞) + εσA(T_s⁴ − T_sur⁴). If you use a linearized h_r, its term is h_r A(T_s − T_sur). Both radiative temperatures must be in kelvins for the fourth-power calculation."]
    },
    {
      prompt: "A steady heater supplies 250 W to an exposed 0.20 m² surface at 80 °C. The air is at 25 °C and radiation carries away 70 W. The only heat losses are convection and radiation. Infer h.",
      unit: "W/(m²·K)",
      answer: 16.3636363636,
      tolerance: 0.12,
      feedback: "After subtracting the measured radiative loss, 180 W remains for convection.",
      mistakes: [
        { value: 22.7272727273, feedback: "This attributes all heater power to convection. Radiation already accounts for 70 W of the loss." },
        { value: 6.3636363636, feedback: "This uses the radiation rate in the convection equation. Use the remaining 180 W instead." }
      ],
      tryAgain: "Apply the steady energy balance to isolate the convection rate before solving for h.",
      hints: [
        ["Concept", "At steady state all heater power leaves through the two stated paths."],
        ["Formula", "Q̇_in = Q̇_conv + Q̇_rad, and Q̇_conv = hA(T_s − T∞)."],
        ["Setup", "Use Q̇_conv = 250 − 70 = 180 W and A(T_s − T∞) = 0.20(80 − 25) = 11 m²·K."]
      ],
      solution: ["The balance gives Q̇_conv = 250 − 70 = 180 W. Then h = 180/[0.20(80 − 25)] ≈ 16.4 W/(m²·K)."]
    }
  ]
};
