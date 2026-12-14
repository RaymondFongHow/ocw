window.me3017PracticeQuestions = {
  E01: [
    {
      prompt: String.raw`A car cruises at a constant speed \(v_0\). You model small changes with \(\Delta v=v-v_0\). What does \(\Delta v=0\) mean?`,
      options: [
        { label: "The car has stopped.", feedback: String.raw`A stopped car has \(v=0\), so \(\Delta v=-v_0\).` },
        { label: "The car is traveling at the reference speed.", feedback: "The deviation measures how far the speed is from its operating value." },
        { label: "The acceleration must be zero.", feedback: "The car can pass through its reference speed while accelerating." }
      ],
      answer: 1,
      hints: [
        ["Concept", "Identify the origin of the new speed coordinate."],
        ["Setup", String.raw`Set \(v-v_0=0\) and solve for the actual speed.`]
      ],
      solution: [String.raw`Rearranging gives \(v=v_0+\Delta v\). At zero deviation the car has speed \(v_0\). Its instantaneous acceleration still depends on the net force.`]
    },
    {
      prompt: String.raw`At positive speed \(v\), drag has magnitude \(D=0.4v^2\) in SI units. Around \(20\,\mathrm{m/s}\), what increase in drag does the linearized model predict for a \(2\,\mathrm{m/s}\) increase in speed?`,
      unit: String.raw`\(\mathrm N\)`,
      answer: 32, tolerance: 0.05,
      feedback: "You multiplied the tangent slope at the cruise speed by the speed change.",
      mistakes: [
        { value: 33.6, feedback: "That is the exact nonlinear change. Use the tangent at the starting speed for the linear prediction." },
        { value: 16, feedback: "You found the slope. Multiply it by the speed increment." }
      ],
      tryAgain: "Compute the change in the magnitude, using the slope at the operating point.",
      hints: [
        ["Concept", "The tangent line approximates the drag curve near cruise."],
        ["Formula", String.raw`\(\Delta D\approx D'(v_0)\Delta v\).`],
        ["Setup", String.raw`Differentiate first to get \(D'(v)=0.8v\). Evaluate at \(v_0=20\,\mathrm{m/s}\).`]
      ],
      solution: [String.raw`The local slope is \(0.8(20)=16\,\mathrm{N\,s/m}\). Multiplying by the speed change gives \(\Delta D\approx16(2)=32\,\mathrm N\).`, "Drag points backward, so its magnitude increases while its signed contribution to the forward force decreases."]
    }
  ],
  E02: [
    {
      prompt: String.raw`A force switches from zero to \(12\,\mathrm N\) at \(t=2\,\mathrm s\) and stays there. Which expression is its Laplace transform?`,
      options: [
        { label: String.raw`\(12e^{-2s}\)`, feedback: "This represents a delayed impulse. The force here persists after the switch." },
        { label: String.raw`\(12/s\)`, feedback: "This step starts at zero seconds. Include the delay." },
        { label: String.raw`\(12e^{-2s}/s\)`, feedback: String.raw`The step supplies the factor \(1/s\) and the delay supplies the exponential.` }
      ],
      answer: 2,
      hints: [
        ["Concept", "Sketch a horizontal line that begins two seconds late."],
        ["Formula", String.raw`A delay \(a\) multiplies a causal transform by \(e^{-as}\). A unit step transforms to \(1/s\).`]
      ],
      solution: [String.raw`With \(u\) the unit step, the force is \(12u(t-2)\). Direct integration gives\[\int_2^\infty 12e^{-st}\,dt=\frac{12e^{-2s}}{s}.\]`]
    },
    {
      prompt: String.raw`A displacement has transform \(X(s)=6/[s(s+2)^2]\) in SI units. Find \(x(1\,\mathrm s)\) to three decimal places.`,
      unit: String.raw`\(\mathrm m\)`,
      answer: 0.8909912254, tolerance: 0.001,
      feedback: "Both terms associated with the repeated pole contribute at one second.",
      mistakes: [
        { value: 1.5, feedback: "This is the final displacement. The transient still contributes at one second." },
        { value: 1.297, feedback: "Include the term from the squared pole. Its inverse contains a factor of time." }
      ],
      tryAgain: "Keep a separate fraction for each power of the repeated factor.",
      hints: [
        ["Concept", String.raw`A double pole at \(-2\) contributes both \(e^{-2t}\) and \(te^{-2t}\).`],
        ["Formula", String.raw`\[X=\frac A s+\frac B{s+2}+\frac C{(s+2)^2}.\]`],
        ["Setup", String.raw`Multiply through by \(s(s+2)^2\). Set \(s=0,-2\) for \(A,C\), then use \(A+B=0\).`]
      ],
      solution: [String.raw`Clearing denominators gives\[6=A(s+2)^2+Bs(s+2)+Cs.\]At \(s=0\), \(6=4A\). At \(s=-2\), \(6=-2C\). Matching the quadratic terms gives \(B=-A\).`, String.raw`Invert each term and substitute.\[\begin{aligned}x(t)&=1.5-1.5e^{-2t}-3te^{-2t},\\x(1)&=1.5-4.5e^{-2}\\&\approx0.891\,\mathrm m.\end{aligned}\]`]
    }
  ],
  E03: [
    {
      prompt: "Two carts move right at the same speed. A spring between them is stretched and a parallel viscous damper connects the same carts. Which force does the left cart feel from the pair?",
      options: [
        { label: "A rightward spring force only.", feedback: "The stretched spring pulls the carts together. The damper sees zero relative speed." },
        { label: "A leftward damping force only.", feedback: "The damper responds to relative motion. Both attachment points are moving together." },
        { label: "Zero force from both elements.", feedback: "Equal speeds preserve the existing stretch. The spring still pulls." }
      ],
      answer: 0,
      hints: [
        ["Concept", "Imagine riding on the left cart and watching the gap."],
        ["Formula", String.raw`With extension \(e\), the force on the left cart is \(ke+c\dot e\).`]
      ],
      solution: [String.raw`Write \(e=x_R-x_L-\ell_0\) for free length \(\ell_0\). The gap is constant, so \(\dot e=0\). The stretch \(e>0\) leaves a positive force \(ke\) on the left cart.`]
    },
    {
      prompt: String.raw`A motor pinion with 15 teeth drives a 45-tooth gear. The load inertia on the driven shaft is \(0.72\,\mathrm{kg\,m^2}\). What inertia does the load alone contribute at the motor shaft? Assume ideal gears.`,
      diagram: { rows: [["Motor", "15 ↔ 45 teeth", "Load"]], caption: "The two gears have the same pitch-line speed." },
      unit: String.raw`\(\mathrm{kg\,m^2}\)`,
      answer: 0.08, tolerance: 0.0005,
      feedback: "The load turns at one third of motor speed, so its reflected inertia is one ninth of its shaft value.",
      mistakes: [
        { value: 0.24, feedback: "The speed ratio enters twice because kinetic energy depends on speed squared." },
        { value: 6.48, feedback: "You reflected in the reverse direction. Express load speed in terms of motor speed." }
      ],
      tryAgain: "Equate the kinetic energy of the actual load to that of an equivalent inertia running at motor speed.",
      hints: [
        ["Concept", "The larger gear turns more slowly."],
        ["Formula", String.raw`\(J_{\rm ref}=J_L(\omega_L/\omega_m)^2\).`],
        ["Setup", String.raw`For this external gear pair, \(\omega_L/\omega_m=-15/45\).`]
      ],
      solution: [String.raw`Equal pitch-line speeds give \(\omega_L=-\omega_m/3\). Set the two descriptions of stored energy equal.\[\tfrac12J_{\rm ref}\omega_m^2=\tfrac12J_L\omega_L^2.\]`, String.raw`Cancel the common factor to get \(J_{\rm ref}=0.72(-1/3)^2=0.080\,\mathrm{kg\,m^2}\). The sign drops out when the ratio is squared.`]
    }
  ],
  E04: [
    {
      prompt: String.raw`A mass starts with nonzero velocity. You want the transfer function from applied force to displacement. How should you handle the initial motion?`,
      options: [
        { label: "Divide the complete displacement transform by the force transform.", feedback: "The complete motion includes a free response that would make this ratio depend on the chosen force." },
        { label: "Set initial conditions to zero for the ratio and add the free response separately.", feedback: "This isolates the response caused by the input." },
        { label: "Replace the initial velocity with a constant force.", feedback: "A constant force continues to act. Initial velocity describes momentum present at the start." }
      ],
      answer: 1,
      hints: [
        ["Concept", "Imagine removing the applied force. Can the mass still move?"],
        ["Setup", String.raw`Split the total response as \(X=X_{\rm free}+G F\).`]
      ],
      solution: [String.raw`For \(m\ddot x+c\dot x+kx=f\) with \(x(0)=0\) and speed \(v_0\),\[(ms^2+cs+k)X=F+mv_0.\]The coefficient of \(F\) in \(X\) is \(G=1/(ms^2+cs+k)\). The term \(mv_0G\) describes the initial motion.`]
    },
    {
      prompt: String.raw`A stable negative-feedback loop obeys \(E=R-0.5Y\) and \(Y=G E\), with \(G(s)=6/(s+2)\). Starting from rest, what is the final output for a step of height 4? All signals are dimensionless.`,
      unit: "dimensionless",
      answer: 4.8, tolerance: 0.005,
      feedback: "The sensor returns half the output, so the output can exceed the reference.",
      mistakes: [
        { value: 1.2, feedback: "That is the closed-loop DC gain. Apply the step height." },
        { value: 3, feedback: "This would be the final output with a unity sensor. Keep the sensor gain in the return path." },
        { value: 12, feedback: "That is the open-loop response. Account for the subtracted signal." }
      ],
      tryAgain: "Substitute the comparator equation into the plant and collect the output terms.",
      hints: [
        ["Concept", "The return signal changes as the output grows."],
        ["Formula", String.raw`For sensor gain \(H\), \(Y/R=G/(1+GH)\).`],
        ["Setup", String.raw`At DC use \(G(0)=3\) and \(H=0.5\), then multiply the ratio by 4.`]
      ],
      solution: [String.raw`Substitute \(E\) and clear the denominator.\[\begin{aligned}(s+2)Y&=6(R-0.5Y),\\(s+5)Y&=6R.\end{aligned}\]`, String.raw`The pole at \(-5\) is stable. With \(R=4/s\), \(y_\infty=\lim_{s\to0}sY=24/5=4.8\).`]
    }
  ],
  E05: [
    {
      prompt: String.raw`A cart obeys \(m\ddot x+c\dot x+kx=u\). Its states are position and velocity. Which output has direct feedthrough from force \(u\)?`,
      options: [
        { label: "Acceleration", feedback: String.raw`The input coefficient in acceleration is \(1/m\).` },
        { label: "Position", feedback: "A finite force step takes time to change position." },
        { label: "Velocity", feedback: "Velocity integrates acceleration and stays continuous through a finite force step." }
      ],
      answer: 0,
      hints: [
        ["Concept", "Hold the states fixed and change the applied force."],
        ["Setup", String.raw`Look for an explicit \(u\) in \(y=Cz+Du\).`]
      ],
      solution: [String.raw`Solve the balance for \(\ddot x\).\[\ddot x=-\frac{k}{m}x-\frac{c}{m}\dot x+\frac{u}{m}.\]Acceleration has \(D=1/m\). Position and velocity are read directly from the state, so each has \(D=0\).`]
    },
    {
      prompt: String.raw`In SI units a cart obeys \(2\dot v=6-4v-10x\) with position \(x\) and velocity \(v=\dot x\). From \(x=0.20\,\mathrm m\), \(v=0.50\,\mathrm{m/s}\), find the velocity after one forward Euler step of \(0.10\,\mathrm s\).`,
      unit: String.raw`\(\mathrm{m/s}\)`,
      answer: 0.60, tolerance: 0.001,
      feedback: "Both force terms used the state at the start of the step.",
      mistakes: [
        { value: 0.575, feedback: "You updated position first. Forward Euler evaluates every derivative at the old state." },
        { value: 0.7, feedback: "Divide the net force by the mass before updating velocity." }
      ],
      tryAgain: "Add the velocity increment to the initial velocity.",
      hints: [
        ["Concept", "Follow the initial tangent for one time step."],
        ["Formula", String.raw`\(v_{n+1}=v_n+\Delta t\,\dot v_n\).`],
        ["Setup", String.raw`Evaluate \(\dot v_n=[6-4(0.50)-10(0.20)]/2\).`]
      ],
      solution: [String.raw`The damper and spring each subtract \(2\,\mathrm N\), so \(\dot v_n=(6-2-2)/2=1\,\mathrm{m/s^2}\).`, String.raw`The velocity rises by \(0.10(1)=0.10\,\mathrm{m/s}\), giving \(v_{n+1}=0.60\,\mathrm{m/s}\).`]
    }
  ],
  E06: [
    {
      prompt: "A finite voltage step drives an ideal series RLC circuit initially at rest. Which pair must remain continuous at the switch?",
      options: [
        { label: "Inductor voltage and capacitor current", feedback: "Inductor voltage can jump immediately to balance the source." },
        { label: "Source voltage and resistor voltage", feedback: "The specified step makes the source voltage jump." },
        { label: "Inductor current and capacitor voltage", feedback: "A jump in either storage variable would require an impulse." }
      ],
      answer: 2,
      hints: [
        ["Concept", "Think about which derivatives the circuit laws determine."],
        ["Formula", String.raw`\(v_L=L\,di/dt\) and \(i_C=C\,dv_C/dt\).`]
      ],
      solution: [String.raw`Integrate each storage law across the switching instant. Finite voltage and current give \(\Delta i_L=0\) and \(\Delta v_C=0\). Both states start at zero, so the resistor drop is zero and the inductor takes the full source step.`]
    },
    {
      prompt: String.raw`A capacitor starts at \(2\,\mathrm V\). It charges through \(3\,\mathrm{k\Omega}\) toward a constant \(10\,\mathrm V\) source. With \(C=200\,\mu\mathrm F\), find its voltage after \(0.60\,\mathrm s\).`,
      unit: String.raw`\(\mathrm V\)`,
      answer: 7.05696, tolerance: 0.01,
      feedback: "One time constant leaves about 37% of the original voltage gap.",
      mistakes: [
        { value: 6.3212, feedback: "That assumes zero initial charge. The initial voltage is 2 V." },
        { value: 2.943, feedback: "That is the remaining gap. Subtract it from the source voltage." }
      ],
      tryAgain: "Apply exponential decay to the voltage difference from equilibrium.",
      hints: [
        ["Concept", "Start from the pre-switch capacitor voltage."],
        ["Formula", String.raw`\(v_C=v_\infty+(v_0-v_\infty)e^{-t/(RC)}\).`],
        ["Setup", String.raw`\(RC=3000(200\times10^{-6})\,\mathrm s\). The initial gap is \(8\,\mathrm V\).`]
      ],
      solution: [String.raw`The time constant is \(0.60\,\mathrm s\). The initial deviation from the final voltage is \(2-10=-8\,\mathrm V\). Thus\[v_C(0.60)=10-8e^{-1}\approx7.057\,\mathrm V.\]`]
    }
  ],
  E07: [
    {
      prompt: "A DC motor runs at a fixed positive voltage with negligible armature inductance. An opposing load slows the shaft. What happens electrically as speed falls?",
      options: [
        { label: "Back emf increases and current falls.", feedback: "Back emf is proportional to shaft speed." },
        { label: "Current stays fixed because voltage is fixed.", feedback: "The resistance sees the supply voltage minus the changing back emf." },
        { label: "Back emf falls and current rises.", feedback: "More supply voltage now appears across the winding resistance." }
      ],
      answer: 2,
      hints: [
        ["Concept", "The spinning motor generates a voltage opposing the supply."],
        ["Formula", String.raw`\(i=(V-K_b\omega)/R\).`]
      ],
      solution: [String.raw`Slowing the shaft reduces \(K_b\omega\). The difference \(V-K_b\omega\) grows, so current and motor torque \(K_ti\) rise. This opposes the slowdown.`]
    },
    {
      prompt: String.raw`A motor has \(V=12\,\mathrm V\), \(R=2\,\Omega\), \(K_t=0.20\,\mathrm{N\,m/A}\) and \(K_b=0.20\,\mathrm{V\,s/rad}\). A \(0.40\,\mathrm{N\,m}\) load opposes rotation. Neglect friction. Find the steady speed.`,
      unit: String.raw`\(\mathrm{rad/s}\)`,
      answer: 40, tolerance: 0.05,
      feedback: "The load requires a 4 V resistive drop, leaving 8 V for back emf.",
      mistakes: [
        { value: 60, feedback: "That is the no-load speed. The opposing torque requires current." },
        { value: 2, feedback: "That is the current in amperes. Use voltage balance for speed." }
      ],
      tryAgain: "Apply torque balance first, then account for the voltage drop.",
      hints: [
        ["Concept", "At constant speed, the net shaft torque vanishes."],
        ["Formula", String.raw`\(K_ti=T_L\) and \(V=Ri+K_b\omega\).`],
        ["Setup", String.raw`Find \(i=0.40/0.20\) and substitute into \(\omega=(12-2i)/0.20\).`]
      ],
      solution: [String.raw`Torque balance gives \(i=0.40/0.20=2\,\mathrm A\). The resistor drops \(Ri=4\,\mathrm V\).`, String.raw`The remaining \(8\,\mathrm V\) equals \(K_b\omega\), so \(\omega=8/0.20=40\,\mathrm{rad/s}\).`]
    }
  ],
  E08: [
    {
      prompt: "Two open tanks connect through a long horizontal pipe. Liquid is moving toward tank 2 when the end pressures become equal. Neglect resistance. What happens at that instant?",
      options: [
        { label: "Flow stops.", feedback: "The moving liquid has inertia. Equal pressure cannot instantly erase its momentum." },
        { label: "Flow stays positive with zero instantaneous derivative.", feedback: "The pressure difference sets the rate of change of flow." },
        { label: "Flow reverses immediately.", feedback: "Reversal takes time and a pressure difference that decelerates the liquid." }
      ],
      answer: 1,
      hints: [
        ["Concept", "Treat the fluid in the pipe as a moving mass."],
        ["Formula", String.raw`For pipe inertance \(I>0\), \(I\dot q=p_1-p_2\).`]
      ],
      solution: [String.raw`At equal pressures \(\dot q=0\). The existing flow \(q>0\) continues transferring mass. As the levels change, a pressure difference can develop again.`]
    },
    {
      prompt: String.raw`An empty tank has area \(0.30\,\mathrm{m^2}\). Water of density \(1000\,\mathrm{kg/m^3}\) enters at \(6\,\mathrm{kg/s}\). The only outlet is \(0.40\,\mathrm m\) above the bottom. When does water first reach it?`,
      unit: String.raw`\(\mathrm s\)`,
      answer: 20, tolerance: 0.01,
      feedback: "The tank fills at a constant rate until the outlet becomes wet.",
      mistakes: [
        { value: 0.02, feedback: "The level rises at 0.02 m/s. Divide the height by that speed." },
        { value: 120, feedback: "That is the required mass in kilograms. Divide by the mass entering each second." }
      ],
      tryAgain: "Convert the required volume to mass to match the inlet units.",
      hints: [
        ["Concept", "Below the outlet, all incoming water stays in the tank."],
        ["Formula", String.raw`With area \(A\) and height \(h\), \(\rho A\dot h=q_{\rm in}\) until first contact.`],
        ["Setup", String.raw`The volume to fill is \(0.30(0.40)\,\mathrm{m^3}\).`]
      ],
      solution: [String.raw`The required volume is \(0.12\,\mathrm{m^3}\). Its mass is \(1000(0.12)=120\,\mathrm{kg}\).`, String.raw`At constant inflow the time is \(120/6=20\,\mathrm s\). Above this level include the outlet in the mass balance.`]
    }
  ],
  E09: [
    {
      prompt: "Two insulated blocks with unequal heat capacities exchange heat only with each other. What stays constant while their temperatures approach one another?",
      options: [
        { label: String.raw`\(C_1T_1+C_2T_2\), with constant heat capacities \(C_i\)`, feedback: "Heat leaving one block enters the other, so their total stored energy stays fixed." },
        { label: "The arithmetic mean of the temperatures", feedback: "The block with lower heat capacity changes temperature faster for the same heat transfer." },
        { label: "The temperature difference", feedback: "A temperature difference drives heat flow and shrinks as the blocks equilibrate." }
      ],
      answer: 0,
      hints: [
        ["Concept", "Put the system boundary around both blocks."],
        ["Setup", String.raw`Add \(C_1\dot T_1=-q\) and \(C_2\dot T_2=q\).`]
      ],
      solution: [String.raw`The internal heat rate cancels, giving \(C_1\dot T_1+C_2\dot T_2=0\). Integrating shows that the heat-capacity-weighted sum is constant. At equilibrium divide this sum by \(C_1+C_2\) to get the shared temperature.`]
    },
    {
      prompt: String.raw`A heater delivers \(60\,\mathrm W\) to a well-mixed bath initially at room temperature, \(20^\circ\mathrm C\). Its heat capacity is \(300\,\mathrm{J/K}\) and its thermal resistance to the room is \(0.50\,\mathrm{K/W}\). How long until it reaches \(40^\circ\mathrm C\)?`,
      unit: String.raw`\(\mathrm s\)`,
      answer: 164.79184, tolerance: 0.25,
      feedback: "The remaining temperature gap is one third of its initial value.",
      mistakes: [
        { value: 100, feedback: "This assumes perfect insulation. The bath loses more heat as it warms." },
        { value: 150, feedback: "That is one time constant. Use the fraction of the temperature gap remaining." }
      ],
      tryAgain: "Find the steady temperature first, then solve the exponential for time.",
      hints: [
        ["Concept", "At equilibrium, heat loss balances the input power."],
        ["Formula", String.raw`\(T_\infty=T_a+PR\) and \(T_\infty-T=(T_\infty-T_0)e^{-t/(RC)}\).`],
        ["Setup", String.raw`Use \(T_\infty=50^\circ\mathrm C\). The gap drops from \(30\,\mathrm K\) to \(10\,\mathrm K\).`]
      ],
      solution: [String.raw`The balance is \(C\dot T=P-(T-T_a)/R\). Thus \(T_\infty=20+60(0.5)=50^\circ\mathrm C\) and \(RC=150\,\mathrm s\).`, String.raw`\[\begin{aligned}e^{-t/150}&=\frac{50-40}{50-20}=\frac13,\\t&=150\ln3\approx164.8\,\mathrm s.\end{aligned}\]`]
    }
  ],
  E10: [
    {
      prompt: String.raw`A resting first-order system has unit-step response \(g(t)=1-e^{-2t}\) for \(t\ge0\). A unit pulse lasts from \(0\) to \(3\,\mathrm s\). What is the output for \(t>3\,\mathrm s\)?`,
      options: [
        { label: "Zero", feedback: "The input turns off, but the state still contains the value reached during the pulse." },
        { label: String.raw`\(g(t-3)\)`, feedback: "This starts a new positive step at three seconds and loses the earlier motion." },
        { label: String.raw`\(g(t)-g(t-3)\)`, feedback: "The falling edge contributes a delayed negative step." }
      ],
      answer: 2,
      hints: [
        ["Concept", "Build the rectangle from two changes in level."],
        ["Setup", String.raw`Write the input as \(u(t)-u(t-3)\) using the unit step \(u\).`]
      ],
      solution: [String.raw`Superpose a positive step at zero and a negative step at three seconds. For \(t>3\),\[\begin{aligned}y&=g(t)-g(t-3)\\&=(1-e^{-6})e^{-2(t-3)}.\end{aligned}\]The stored response decays continuously from \(g(3)\).`]
    },
    {
      prompt: String.raw`A freely vibrating mass has successive positive peaks of \(12\) and \(6\,\mathrm{mm}\) above equilibrium, separated by \(0.40\,\mathrm s\). Find the decay rate \(\sigma\) in the envelope \(Ae^{-\sigma t}\).`,
      unit: String.raw`\(\mathrm{s^{-1}}\)`,
      answer: 1.732868, tolerance: 0.006,
      feedback: "A positive decay rate halves the envelope every 0.40 s.",
      mistakes: [
        { value: -1.732868, feedback: "The minus sign already appears in the exponent. The decay rate is positive." },
        { value: 0.693147, feedback: "That is the dimensionless logarithmic decrement. Divide by the time between peaks." }
      ],
      tryAgain: "Use a ratio of peaks to eliminate the unknown amplitude.",
      hints: [
        ["Concept", "At successive positive peaks the oscillation repeats its phase."],
        ["Formula", String.raw`\(x_2/x_1=e^{-\sigma(t_2-t_1)}\).`],
        ["Setup", String.raw`Take the natural logarithm of \(6/12=e^{-0.40\sigma}\).`]
      ],
      solution: [String.raw`Each cycle multiplies the peak by \(6/12=1/2\). Thus \(-0.40\sigma=\ln(1/2)\). Solving gives \(\sigma=\ln(2)/0.40\approx1.733\,\mathrm{s^{-1}}\).`]
    }
  ],
  E11: [
    {
      prompt: String.raw`In a Bode plot, replace a numerator factor \(1+s/5\) with \(1-s/5\). At \(\omega=5\,\mathrm{rad/s}\), how does this factor’s contribution change?`,
      options: [
        { label: "Its magnitude slope changes from rising to falling.", feedback: "Both factors are zeros. Each adds a rising asymptote after the corner." },
        { label: String.raw`Its magnitude stays the same and phase changes from \(+45^\circ\) to \(-45^\circ\).`, feedback: "The two complex values are reflections across the real axis." },
        { label: String.raw`It adds \(180^\circ\) of phase at every frequency.`, feedback: "The constant term stays positive. At zero frequency both phases are zero." }
      ],
      answer: 1,
      hints: [
        ["Concept", "Compare the lengths and angles of the two complex numbers."],
        ["Setup", String.raw`Substitute \(s=j5\) to obtain \(1+j\) and \(1-j\).`]
      ],
      solution: [String.raw`Both lengths equal \(\sqrt{1^2+1^2}=\sqrt2\). Their real parts are positive, so their angles are \(\arctan(1)=45^\circ\) and \(\arctan(-1)=-45^\circ\). The net phase change is \(-90^\circ\).`]
    },
    {
      prompt: String.raw`A stable plant has \(G(s)=12/(s^2+2s+8)\). For input \(\sin(4t)\), find the signed steady-state output phase relative to the input, between \(-180^\circ\) and \(180^\circ\).`,
      unit: String.raw`\({}^\circ\)`,
      answer: -135, tolerance: 0.1,
      feedback: "The denominator lies in quadrant II. Division reverses its angle.",
      mistakes: [
        { value: 45, feedback: "A one-argument arctangent lost the quadrant. The denominator has negative real part and positive imaginary part." },
        { value: 135, feedback: "That is the denominator phase. Subtract it from the numerator phase." },
        { value: -45, feedback: "Check the sign of the real part after squaring the imaginary frequency." }
      ],
      tryAgain: "Use the real and imaginary parts separately to determine the quadrant.",
      hints: [
        ["Concept", "Evaluate the transfer function at the input angular frequency."],
        ["Formula", String.raw`For \(G=N/D\), \(\angle G=\angle N-\angle D\).`],
        ["Setup", String.raw`\(D(j4)=-16+j8+8=-8+j8\). Use \(\operatorname{atan2}(8,-8)\).`]
      ],
      solution: [String.raw`The numerator is positive real. The denominator points left and up at \(180^\circ-45^\circ=135^\circ\).`, String.raw`Hence \(\angle G=0^\circ-135^\circ=-135^\circ\). Equivalently \(G(j4)=-0.75-0.75j\), in quadrant III.`]
    }
  ],
  E12: [
    {
      prompt: "Two equal masses each have an identical spring to ground and share a coupling spring. In the undamped mode where both masses move equally in the same direction, what happens if only the coupling stiffness is doubled?",
      options: [
        { label: "The mode frequency stays the same.", feedback: "The coupling spring never changes length in this mode." },
        { label: "The mode frequency doubles.", feedback: "The coupling spring contributes no restoring force when both displacements are equal." },
        { label: "The mode disappears.", feedback: "Equal motion still satisfies both mass balances, even with a stiffer coupling." }
      ],
      answer: 0,
      hints: [
        ["Concept", "Watch the distance between the masses during the motion."],
        ["Formula", String.raw`The coupling force on mass 1 is \(k_c(x_2-x_1)\).`]
      ],
      solution: [String.raw`Set \(x_1=x_2=x\). The coupling term vanishes, leaving \(m\ddot x+kx=0\) on each mass. The in-phase frequency \(\sqrt{k/m}\) depends only on the ground spring and mass.`]
    },
    {
      prompt: String.raw`A machine is excited at \(5\,\mathrm{Hz}\). An undamped absorber mass of \(0.50\,\mathrm{kg}\) attaches to it by a spring. What spring stiffness places a zero of the machine’s displacement response at the forcing frequency?`,
      unit: String.raw`\(\mathrm{N/m}\)`,
      answer: 493.48022, tolerance: 0.51,
      feedback: "The absorber is tuned to the forcing angular frequency.",
      mistakes: [
        { value: 12.5, feedback: "Convert cycles per second to radians per second before squaring." },
        { value: 1973.92, feedback: "Multiply the squared angular frequency by the absorber mass." }
      ],
      tryAgain: "Set the natural frequency of the absorber with its base held fixed equal to the forcing frequency.",
      hints: [
        ["Concept", "At the ideal response zero the primary mass stays still while the absorber moves."],
        ["Formula", String.raw`\(\sqrt{k_a/m_a}=2\pi f\).`],
        ["Setup", String.raw`Use \(\omega=10\pi\,\mathrm{rad/s}\) and \(m_a=0.50\,\mathrm{kg}\).`]
      ],
      solution: [String.raw`With primary amplitude zero, the absorber equation becomes \((k_a-m_a\omega^2)X_a=0\). A moving absorber requires the coefficient to vanish.`, String.raw`\[k_a=0.50(10\pi)^2\approx493.48\,\mathrm{N/m}.\]`]
    }
  ],
  E13: [
    {
      prompt: "A speed controller holds a motor at its target under a constant opposing load. The steady speed error is zero. Which term in an ideal PID acting on error can still supply a constant nonzero torque?",
      options: [
        { label: "Proportional", feedback: "Proportional torque vanishes when the current error is zero." },
        { label: "Integral", feedback: "Accumulated error can retain the command needed to balance the load." },
        { label: "Derivative", feedback: "At steady speed the error is constant, so its derivative vanishes." }
      ],
      answer: 1,
      hints: [
        ["Concept", "Which controller term has memory?"],
        ["Setup", String.raw`Let \(\dot z=e\). When \(e=0\), what can you say about \(z\) itself?`]
      ],
      solution: [String.raw`The command is \(K_Pe+K_Iz+K_D\dot e\), with \(z\) the accumulated error. At steady tracking \(e=\dot e=0\), while \(z\) holds its last value. The term \(K_Iz\) supplies the balancing torque.`]
    },
    {
      prompt: String.raw`A rotary plant satisfies \(2\ddot\theta+3\dot\theta=T\) in SI units. Apply \(T=18(r-\theta)-K_D\dot\theta\), where \(r\) is the target angle. Which derivative gain gives critical damping?`,
      unit: String.raw`\(\mathrm{N\,m\,s/rad}\)`,
      answer: 9, tolerance: 0.01,
      feedback: "The controller supplies the difference between the required damping and the existing damping.",
      mistakes: [
        { value: 12, feedback: "That is the total damping required. The plant already provides 3." },
        { value: 3, feedback: "Match the coefficient after dividing the entire equation by the inertia." }
      ],
      tryAgain: "Collect the velocity terms on the left before matching the characteristic polynomial.",
      hints: [
        ["Concept", "Critical damping means a repeated negative real pole."],
        ["Formula", String.raw`For inertia \(I\) and stiffness \(k\), the critical damping is \(2\sqrt{Ik}\).`],
        ["Setup", String.raw`Here \(3+K_D=2\sqrt{2(18)}\).`]
      ],
      solution: [String.raw`Collect the feedback terms.\[2\ddot\theta+(3+K_D)\dot\theta+18\theta=18r.\]Divide by 2 to get \(s^2+[(3+K_D)/2]s+9\).`, String.raw`Match \((s+3)^2=s^2+6s+9\). Then \(3+K_D=12\), giving \(K_D=9\,\mathrm{N\,m\,s/rad}\).`]
    }
  ],
  E14: [
    {
      prompt: String.raw`A characteristic polynomial factors as \((s+4)(s^2+9)\). How does an unforced response behave for generic initial conditions?`,
      options: [
        { label: "Every term decays to zero.", feedback: "The negative real pole decays, but the imaginary pair has zero real part." },
        { label: String.raw`A bounded \(3\,\mathrm{rad/s}\) oscillation persists.`, feedback: "The simple imaginary pair gives a constant-amplitude oscillation." },
        { label: "It grows exponentially.", feedback: "Exponential growth requires a pole with positive real part." }
      ],
      answer: 1,
      hints: [
        ["Concept", "Separate growth or decay from oscillation frequency."],
        ["Setup", String.raw`Solve \(s+4=0\) and \(s^2=-9\) separately.`]
      ],
      solution: [String.raw`The roots are \(-4\) and \(\pm3j\). The response has terms \(Ae^{-4t}+B\cos(3t)+C\sin(3t)\). The exponential dies out. The remaining motion is bounded but fails the asymptotic stability test.`]
    },
    {
      prompt: String.raw`A closed loop has characteristic polynomial \(s^3+4s^2+5s+(2+K)\), with dimensionless \(K\ge0\). At what gain does it first reach the stability boundary as gain increases?`,
      unit: "dimensionless",
      answer: 18, tolerance: 0.001,
      feedback: "The boundary has an imaginary pole pair. Strict stability requires a gain below this value.",
      mistakes: [
        { value: 20, feedback: "The constant coefficient is 2 plus the gain. Subtract the existing 2." },
        { value: -2, feedback: "This would put a pole at the origin for negative gain. Increase the gain from zero." }
      ],
      tryAgain: "Find when the entry in the linear-power row of the Routh array reaches zero.",
      hints: [
        ["Concept", "Positive coefficients alone do not establish stability of a cubic."],
        ["Formula", String.raw`For \(s^3+as^2+bs+c\) with positive coefficients, strict stability requires \(ab>c\).`],
        ["Setup", String.raw`At the boundary set \(4(5)=2+K\).`]
      ],
      solution: [String.raw`The first column of the Routh array is\[1,\quad4,\quad\frac{20-(2+K)}4,\quad2+K.\]The third entry reaches zero at \(K=18\).`, String.raw`At that gain the polynomial is \((s+4)(s^2+5)\). Its roots include \(\pm j\sqrt5\), so the strict range is \(0\le K<18\).`]
    }
  ],
  E15: [
    {
      prompt: String.raw`The comparator error is \(e=r-2y\). A stable loop with integral control drives that error to zero for a constant reference \(r=6\). What output does the sensor arrangement imply?`,
      options: [
        { label: String.raw`\(y=6\)`, feedback: "That would require a unity sensor. Here the comparator sees twice the output." },
        { label: String.raw`\(y=12\)`, feedback: "The sensor gain multiplies the output on the return path. Solve for the physical output by dividing." },
        { label: String.raw`\(y=3\)`, feedback: "The sensor doubles the output before comparison with the reference." }
      ],
      answer: 2,
      hints: [
        ["Concept", "Identify the quantity that must equal the reference."],
        ["Setup", String.raw`Set the comparator equation to \(0=6-2y_\infty\).`]
      ],
      solution: [String.raw`At zero comparator error, \(2y_\infty=6\), giving \(y_\infty=3\). The physical difference \(r-y_\infty=3\) persists because the measured value is scaled.`]
    },
    {
      prompt: String.raw`A stable unity negative-feedback position loop has \(L(s)=12/[s(s+3)]\) in SI units. Its reference is a ramp \(r(t)=2t\) metres for \(t\ge0\). Find the final tracking error \(r-y\).`,
      unit: String.raw`\(\mathrm m\)`,
      answer: 0.5, tolerance: 0.001,
      feedback: "A single loop integrator leaves a finite offset for a ramp.",
      mistakes: [
        { value: 0, feedback: "One integrator removes step error. This reference keeps moving." },
        { value: 0.25, feedback: "That is the unit-ramp result. The given ramp has slope 2." },
        { value: 4, feedback: "That is the velocity error constant. Divide reference speed by it." }
      ],
      tryAgain: "Use the ramp slope and the velocity error constant, or apply the final-value theorem to the error.",
      hints: [
        ["Concept", "The output eventually moves at the commanded speed with a fixed position lag."],
        ["Formula", String.raw`\(K_v=\lim_{s\to0}sL(s)\) and \(e_\infty=\dot r/K_v\) for a constant-slope ramp.`],
        ["Setup", String.raw`Cancel \(s\) before substituting zero into \(12/(s+3)\).`]
      ],
      solution: [String.raw`The ramp transforms to \(R=2/s^2\). With unity feedback, \(E=R/(1+L)\).`, String.raw`\[\begin{aligned}e_\infty&=\lim_{s\to0}sE(s)\\&=\lim_{s\to0}\frac{2(s+3)}{s(s+3)+12}\\&=\frac{6}{12}=0.50\,\mathrm m.\end{aligned}\]`]
    }
  ],
  E16: [
    {
      prompt: "A rigid vehicle body has identical front and rear springs at equal distances from its center of mass. From rest, both road inputs rise by the same amount at the same time. Which motion do they excite?",
      options: [
        { label: "Bounce only", feedback: "Equal forces add vertically and cancel in the moment balance." },
        { label: "Pitch only", feedback: "A pitching moment requires an imbalance between the spring moments." },
        { label: "Both bounce and pitch", feedback: "Symmetry cancels the pitching moment throughout this motion." }
      ],
      answer: 0,
      hints: [
        ["Concept", "Draw the two upward spring forces on opposite sides of the center."],
        ["Formula", String.raw`With equal arms \(L\), the moment is \(L(F_{\rm front}-F_{\rm rear})\).`]
      ],
      solution: [String.raw`For equal springs \(k\) and road displacements \(u_1,u_2\), the bounce forcing is \(k(u_1+u_2)\) and the pitch forcing is \(kL(u_2-u_1)\). Equal inputs drive bounce while pitch stays zero from rest.`]
    },
    {
      prompt: String.raw`A normalized plant \(P=1/(s^2-1)\) uses unity negative feedback with \(C=8s+17\) acting on the error. For a unit step from rest, find the signed steady error \(e_\infty=r_\infty-y_\infty\).`,
      unit: "dimensionless",
      answer: -0.0625, tolerance: 0.00051,
      feedback: "The output settles above the command, making the signed error negative.",
      mistakes: [
        { value: 0.0625, feedback: "That is the magnitude. Compute reference minus output, keeping the sign." },
        { value: 1.0625, feedback: "That is the final output. Subtract it from the unit reference." },
        { value: 0, feedback: "Critical damping fixes the poles. Check the DC gain of the complete closed loop." }
      ],
      tryAgain: "Form the closed loop before evaluating the DC gain. Keep the negative stiffness term.",
      hints: [
        ["Concept", "A repeated stable pole controls decay. The numerator affects the final value."],
        ["Formula", String.raw`\(T=CP/(1+CP)\) and \(e_\infty=1-T(0)\) for this unit step.`],
        ["Setup", String.raw`Combine \(s^2-1+8s+17=(s+4)^2\). Keep \(8s+17\) in the numerator.`]
      ],
      solution: [String.raw`The transfer function is\[T(s)=\frac{8s+17}{(s+4)^2}.\]Both poles are at \(-4\), so the final-value theorem applies.`, String.raw`For \(Y=T/s\), the output tends to \(T(0)=17/16\). Thus \(e_\infty=1-17/16=-1/16=-0.0625\).`]
    }
  ]
};
