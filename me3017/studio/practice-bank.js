// ME 3017 System Dynamics Studio · original practice by Hao Fang
window.me3017PracticeQuestions = {
  "E01": [
    {
      "prompt": "Two cars have identical motors and the same resistance at each speed. One carries a heavy load. Both start at the same speed with the same constant drive force, larger than the initial resistance. What changes in the heavier car?",
      "answer": 2,
      "options": [
        {
          "label": "Higher terminal speed.",
          "feedback": "At constant speed the motor balances the same drag law for both cars."
        },
        {
          "label": "Same initial acceleration.",
          "feedback": "The same net force acts on more mass. Compare the force per kilogram."
        },
        {
          "label": "Smaller initial acceleration and the same terminal speed.",
          "feedback": "Mass governs how fast the speed changes. The steady balance depends only on drive and drag."
        }
      ],
      "hints": [
        [
          "Concept",
          "Compare the instant the motor switches on with the eventual steady motion."
        ],
        [
          "Setup",
          "Let drive force be \\(F\\), resistance \\(bv\\) and mass \\(m\\). Which term drops out of \\(m\\dot v=F-bv\\) at constant speed?"
        ]
      ],
      "solution": [
        "At the shared starting speed \\(v_0\\), the two net forces are the same. The initial acceleration is \\((F-bv_0)/m\\), so adding mass reduces it.",
        "At equilibrium \\(\\dot v=0\\). Solving \\(0=F-bv_\\infty\\) gives \\(v_\\infty=F/b\\). This comparison assumes the extra load leaves resistance unchanged."
      ]
    },
    {
      "prompt": "A \\(1200\\,\\mathrm{kg}\\) car moves forward at \\(8\\,\\mathrm{m/s}\\). The motor begins to exert \\(1800\\,\\mathrm N\\) forward. On level ground the only resistance has magnitude \\(150v\\) newtons for forward speed \\(v\\) in m/s. Find the signed acceleration just after switching.",
      "unit": "\\(\\mathrm{m/s^2}\\)",
      "answer": 0.5,
      "tolerance": 0.002,
      "feedback": "A finite force step changes acceleration immediately while speed remains continuous.",
      "mistakes": [
        {
          "value": 1.5,
          "feedback": "The car was already moving. Include the drag at 8 m/s."
        },
        {
          "value": 2.5,
          "feedback": "Drag points opposite the direction of travel."
        },
        {
          "value": 600,
          "feedback": "That is the net force in newtons. Divide by mass."
        }
      ],
      "tryAgain": "Put forward forces on the positive side and evaluate drag at the starting speed.",
      "hints": [
        [
          "Concept",
          "The motor has just switched on. The car still has its original speed."
        ],
        [
          "Formula",
          "Use \\(ma=F-bv\\), with \\(b=150\\,\\mathrm{N\\,s/m}\\)."
        ],
        [
          "Setup",
          "Compute \\(150(8)\\) in newtons before dividing the net force by 1200 kg."
        ]
      ],
      "solution": [
        "The drag is \\(bv_0=150(8)=1200\\,\\mathrm N\\) backward. The net forward force is \\(1800-1200=600\\,\\mathrm N\\).",
        "Thus \\(a=(F-bv_0)/m=600/1200=0.50\\,\\mathrm{m/s^2}\\). The motor wins initially, so the speed increases."
      ]
    },
    {
      "prompt": "An electric cart must hold \\(6\\,\\mathrm{m/s}\\) uphill. Rolling resistance and drag together equal \\(45v\\) newtons for speed \\(v\\) in m/s. Gravity adds a separate \\(120\\,\\mathrm N\\) downhill component. What forward force is required?",
      "unit": "\\(\\mathrm N\\)",
      "answer": 390,
      "tolerance": 0.1,
      "feedback": "The drive must balance both contributions at the requested speed.",
      "mistakes": [
        {
          "value": 270,
          "feedback": "That is the resistance on level ground. Include the downhill weight component."
        },
        {
          "value": 150,
          "feedback": "Gravity and drag both oppose uphill motion."
        },
        {
          "value": 0,
          "feedback": "Zero net force means that the drive balances the resistance."
        }
      ],
      "tryAgain": "Write the force sum along the hill and set acceleration to zero.",
      "hints": [
        [
          "Concept",
          "A moving cart can have zero acceleration."
        ],
        [
          "Formula",
          "For uphill positive, \\(ma=F-bv-W_\\parallel\\)."
        ],
        [
          "Setup",
          "Use \\(a=0\\) and \\(W_\\parallel=120\\,\\mathrm N\\)."
        ]
      ],
      "solution": [
        "Constant speed means \\(F-bv-W_\\parallel=0\\). Rearranging gives \\(F=bv+W_\\parallel\\).",
        "The cart needs \\(45(6)+120=390\\,\\mathrm N\\). Removing the hill would reduce this by exactly \\(120\\,\\mathrm N\\)."
      ]
    }
  ],
  "E02": [
    {
      "prompt": "A speed rises exponentially from 4 m/s toward 12 m/s. What remains after one time constant?",
      "answer": 1,
      "options": [
        {
          "label": "About 37% of the final speed.",
          "feedback": "The exponentially decaying quantity is measured relative to the final value."
        },
        {
          "label": "About 37% of the initial gap to 12 m/s.",
          "feedback": "At one time constant the gap is multiplied by the reciprocal of the exponential constant."
        },
        {
          "label": "No gap. The speed reaches 12 m/s exactly.",
          "feedback": "An exponential approaches zero continuously but remains positive at finite times."
        }
      ],
      "hints": [
        [
          "Concept",
          "Track how much speed is still missing."
        ],
        [
          "Setup",
          "Define \\(g=v_\\infty-v\\). Then \\(g(t)=g(0)e^{-t/\\tau}\\)."
        ]
      ],
      "solution": [
        "The initial gap is \\(12-4=8\\,\\mathrm{m/s}\\). At \\(t=\\tau\\), it is \\(8/e\\approx2.94\\,\\mathrm{m/s}\\).",
        "The speed is \\(12-2.94=9.06\\,\\mathrm{m/s}\\), between the initial and limiting values."
      ]
    },
    {
      "prompt": "An \\(800\\,\\mathrm{kg}\\) car starts at \\(5\\,\\mathrm{m/s}\\). The drive becomes a constant \\(2000\\,\\mathrm N\\) and the drag coefficient is \\(200\\,\\mathrm{N\\,s/m}\\). How long until it first reaches \\(9\\,\\mathrm{m/s}\\)?",
      "unit": "\\(\\mathrm s\\)",
      "answer": 6.437751649736401,
      "tolerance": 0.015,
      "feedback": "One fifth of the starting gap remains at the target.",
      "mistakes": [
        {
          "value": 4,
          "feedback": "That is the time constant. Check whether one time constant closes four fifths of the gap."
        },
        {
          "value": 9.210340371976184,
          "feedback": "That assumes a start from rest. The initial speed is 5 m/s."
        },
        {
          "value": -6.437751649736401,
          "feedback": "A shrinking gap has a negative logarithm. The exponent also carries a minus sign."
        }
      ],
      "tryAgain": "Divide the remaining gap by the starting gap before taking the logarithm.",
      "hints": [
        [
          "Concept",
          "First check that the target lies below the terminal speed."
        ],
        [
          "Formula",
          "With \\(\\tau=m/b\\), use \\(t=\\tau\\ln[(v_\\infty-v_0)/(v_\\infty-v)]\\)."
        ],
        [
          "Setup",
          "The terminal speed is \\(F/b=10\\,\\mathrm{m/s}\\). The initial gap is 5 m/s."
        ]
      ],
      "solution": [
        "Force balance gives \\(v_\\infty=2000/200=10\\,\\mathrm{m/s}\\). The time constant is \\(\\tau=800/200=4\\,\\mathrm s\\).",
        "\\[\\begin{aligned}10-9&=(10-5)e^{-t/4},\\\\\\ln(1/5)&=-t/4,\\\\t&=4\\ln 5\\approx6.44\\,\\mathrm s.\\end{aligned}\\]",
        "The car has closed 80% of the gap. This takes longer than the 63% rise at one time constant."
      ]
    },
    {
      "prompt": "A test cart starts from rest under \\(3600\\,\\mathrm N\\) of constant drive with linear drag. Its final speed is \\(12\\,\\mathrm{m/s}\\). At \\(t=3\\,\\mathrm s\\) its speed is \\(9\\,\\mathrm{m/s}\\). Estimate the mass.",
      "unit": "\\(\\mathrm{kg}\\)",
      "answer": 649.2127684000336,
      "tolerance": 0.5,
      "feedback": "The limiting speed determines drag. The remaining gap determines the time constant.",
      "mistakes": [
        {
          "value": 900,
          "feedback": "The speed has closed 75% of its gap. Three seconds is longer than one time constant."
        },
        {
          "value": 64.92127684000336,
          "feedback": "Check the factor of ten in the drag coefficient. Multiply your coefficient by 12 to recover the force."
        },
        {
          "value": 300,
          "feedback": "That is the drag coefficient in N s/m. Use the measured time to recover mass."
        }
      ],
      "tryAgain": "Use the final speed and the transient reading in separate equations.",
      "hints": [
        [
          "Concept",
          "Changing mass alters the speed trace even when the final speed stays fixed."
        ],
        [
          "Formula",
          "\\(b=F/v_\\infty\\), \\(\\tau=m/b\\), and \\(1-v/v_\\infty=e^{-t/\\tau}\\)."
        ],
        [
          "Setup",
          "At 3 seconds the remaining gap fraction is \\(3/12\\)."
        ]
      ],
      "solution": [
        "The steady balance gives \\(b=3600/12=300\\,\\mathrm{N\\,s/m}\\). The remaining gap fraction gives \\(e^{-3/\\tau}=1/4\\).",
        "Taking logarithms, \\(3/\\tau=\\ln4\\). Thus \\(m=b\\tau=300(3/\\ln4)\\approx649.2\\,\\mathrm{kg}\\).",
        "Check the scale. A time constant just over 2 s multiplied by 300 N s/m should give just over 600 kg."
      ]
    }
  ],
  "E03": [
    {
      "prompt": "A force switches from zero to \\(12\\,\\mathrm N\\) at \\(t=2\\,\\mathrm s\\) and stays there. Which expression is its Laplace transform?",
      "options": [
        {
          "label": "\\(12e^{-2s}\\)",
          "feedback": "This represents a delayed impulse. The force here persists after the switch."
        },
        {
          "label": "\\(12/s\\)",
          "feedback": "This step starts at zero seconds. Include the delay."
        },
        {
          "label": "\\(12e^{-2s}/s\\)",
          "feedback": "The step supplies the factor \\(1/s\\) and the delay supplies the exponential."
        }
      ],
      "answer": 2,
      "hints": [
        [
          "Concept",
          "Sketch a horizontal line that begins two seconds late."
        ],
        [
          "Formula",
          "A delay \\(a\\) multiplies a causal transform by \\(e^{-as}\\). A unit step transforms to \\(1/s\\)."
        ]
      ],
      "solution": [
        "With \\(u\\) the unit step, the force is \\(12u(t-2)\\). Direct integration gives\\[\\int_2^\\infty 12e^{-st}\\,dt=\\frac{12e^{-2s}}{s}.\\]",
        "The undelayed answer is recovered when the switch time is zero. A sustained force also gives \\(\\lim_{s\\to0}sF(s)=12\\,\\mathrm N\\)."
      ]
    },
    {
      "prompt": "A \\(3\\,\\mathrm{kg}\\) cart travels to the right at \\(2\\,\\mathrm{m/s}\\) just before \\(t=0\\). It receives an instantaneous leftward impulse of \\(3\\,\\mathrm{N\\,s}\\). A viscous damper then supplies the only force, \\(-6v\\) in SI units. Find the signed velocity at \\(t=0.50\\,\\mathrm s\\), with right positive.",
      "unit": "\\(\\mathrm{m/s}\\)",
      "answer": 0.36787944117144233,
      "tolerance": 0.002,
      "feedback": "The impulse first changes the initial speed. The damper then removes speed continuously.",
      "mistakes": [
        {
          "value": 0.7357588823428847,
          "feedback": "You used the pre-impact speed throughout. Include the jump in momentum."
        },
        {
          "value": 1.103638323514327,
          "feedback": "The impulse points left. Subtract it from the initial momentum."
        },
        {
          "value": 1,
          "feedback": "That is the speed immediately after the impulse. Account for damping over the next half second."
        }
      ],
      "tryAgain": "Separate the jump at zero from the ordinary motion that follows.",
      "hints": [
        [
          "Concept",
          "A finite damping force has negligible impulse over an instant."
        ],
        [
          "Formula",
          "Impulse equals momentum change, \\(J=m[v(0^+)-v(0^-)]\\)."
        ],
        [
          "Setup",
          "Use \\(J=-3\\,\\mathrm{N\\,s}\\), then solve \\(3\\dot v+6v=0\\) with the post-impact speed."
        ]
      ],
      "solution": [
        "Across the impulse, \\(3[v(0^+)-2]=-3\\), hence \\(v(0^+)=1\\,\\mathrm{m/s}\\). This already accounts for the entire impulse.",
        "For subsequent motion the decay rate is \\(6/3=2\\,\\mathrm{s^{-1}}\\). Thus \\(v(t)=e^{-2t}\\,\\mathrm{m/s}\\) and \\(v(0.50)=e^{-1}\\approx0.368\\,\\mathrm{m/s}\\).",
        "Using the unilateral transform from \\(0^-\\) gives the same result. \\(3(sV-2)+6V=-3\\), so \\(V=1/(s+2)\\). Including the impulse again after starting at \\(0^+\\) would count it twice."
      ]
    },
    {
      "prompt": "The drive is zero until \\(t=1\\,\\mathrm s\\), holds \\(8\\,\\mathrm N\\) until \\(t=4\\,\\mathrm s\\), then returns to zero. What is the limit of the force transform \\(F(s)\\) as \\(s\\) approaches zero from above?",
      "unit": "\\(\\mathrm{N\\,s}\\)",
      "answer": 24,
      "tolerance": 0.01,
      "feedback": "At zero transform frequency the integral measures impulse, the area under the pulse.",
      "mistakes": [
        {
          "value": 0,
          "feedback": "The final force vanishes, but its time integral retains the full pulse area."
        },
        {
          "value": 32,
          "feedback": "The force starts at one second. Its duration is three seconds."
        },
        {
          "value": 8,
          "feedback": "That is force amplitude in newtons. Include the duration of the pulse."
        }
      ],
      "tryAgain": "Start from the defining integral and look at the weighting factor when s approaches zero.",
      "hints": [
        [
          "Concept",
          "The integration interval is finite because the force switches off."
        ],
        [
          "Formula",
          "\\(F(s)=\\int_0^\\infty f(t)e^{-st}\\,dt\\)."
        ],
        [
          "Setup",
          "Integrate only from 1 to 4 seconds. On that interval \\(e^{-st}\\) approaches one."
        ]
      ],
      "solution": [
        "The pulse is \\(8[u(t-1)-u(t-4)]\\). Therefore \\(F(s)=8(e^{-s}-e^{-4s})/s\\). Direct substitution yields an indeterminate fraction.",
        "The defining integral has no such difficulty. \\(\\int_1^4 8\\,dt=8(4-1)=24\\,\\mathrm{N\\,s}\\). Shifting the entire pulse later leaves its area unchanged."
      ]
    }
  ],
  "E04": [
    {
      "prompt": "An inverse transform includes \\(6/(s+3)^2\\). A form asks for \\(A\\) and \\(a\\) in \\(At\\,e^{-at}\\). Which entries reproduce the term?",
      "answer": 2,
      "options": [
        {
          "label": "\\(A=6,\\ a=-3\\)",
          "feedback": "That would make the exponential grow. The pole at negative three is decaying."
        },
        {
          "label": "\\(A=1,\\ a=3\\)",
          "feedback": "Keep the numerator when taking the inverse transform."
        },
        {
          "label": "\\(A=6,\\ a=3\\)",
          "feedback": "The template already contains the minus sign. The repeated factor supplies the time multiplier."
        }
      ],
      "hints": [
        [
          "Concept",
          "Write the full time function before filling in the parameters."
        ],
        [
          "Setup",
          "\\(\\mathcal L\\{t e^{-at}\\}=1/(s+a)^2\\)."
        ]
      ],
      "solution": [
        "The inverse is \\(6te^{-3t}\\). Matching factors gives \\(A=6\\) and \\(a=3\\).",
        "This term starts at zero, initially rises with slope 6 and eventually decays. These checks catch a lost coefficient and a reversed sign."
      ]
    },
    {
      "prompt": "A displacement has transform \\(X(s)=6/[s(s+2)^2]\\) in SI units. Find \\(x(1\\,\\mathrm s)\\) to three decimal places.",
      "unit": "\\(\\mathrm m\\)",
      "answer": 0.8909912254352428,
      "tolerance": 0.001,
      "feedback": "Both terms associated with the repeated pole contribute at one second.",
      "mistakes": [
        {
          "value": 1.5,
          "feedback": "This is the final displacement. The transient still contributes at one second."
        },
        {
          "value": 1.297,
          "feedback": "Include the term from the squared pole. Its inverse contains a factor of time."
        }
      ],
      "tryAgain": "Keep a separate fraction for each power of the repeated factor.",
      "hints": [
        [
          "Concept",
          "A double pole at \\(-2\\) contributes both \\(e^{-2t}\\) and \\(te^{-2t}\\)."
        ],
        [
          "Formula",
          "\\[X=\\frac A s+\\frac B{s+2}+\\frac C{(s+2)^2}.\\]"
        ],
        [
          "Setup",
          "Multiply through by \\(s(s+2)^2\\). Set \\(s=0,-2\\) for \\(A,C\\), then use \\(A+B=0\\)."
        ]
      ],
      "solution": [
        "Clearing denominators gives\\[6=A(s+2)^2+Bs(s+2)+Cs.\\]At \\(s=0\\), \\(6=4A\\). At \\(s=-2\\), \\(6=-2C\\). Matching the quadratic terms gives \\(B=-A\\).",
        "Invert each term and substitute.\\[\\begin{aligned}x(t)&=1.5-1.5e^{-2t}-3te^{-2t},\\\\x(1)&=1.5-4.5e^{-2}\\\\&\\approx0.891\\,\\mathrm m.\\end{aligned}\\]",
        "At \\(t=0\\) the two constants cancel. At large \\(t\\) the exponentials vanish and the displacement approaches \\(1.5\\,\\mathrm m\\)."
      ]
    },
    {
      "prompt": "A displacement has transform \\(X(s)=(2s+10)/(s^2+4s+13)\\) in SI units. In \\(x(t)=e^{-2t}[2\\cos(3t)+B\\sin(3t)]\\), what is \\(B\\)?",
      "unit": "\\(\\mathrm m\\)",
      "answer": 2,
      "tolerance": 0.002,
      "feedback": "The shifted cosine term uses part of the constant numerator. Match the rest to the sine transform.",
      "mistakes": [
        {
          "value": 6,
          "feedback": "The sine transform has 3 in its numerator. Divide the leftover constant by 3."
        },
        {
          "value": 3.3333333333333335,
          "feedback": "Expanding the shifted cosine numerator already contributes 4."
        },
        {
          "value": -2,
          "feedback": "The remaining numerator is positive. Check the shift of the cosine term."
        }
      ],
      "tryAgain": "Complete the square below and use the same shifted variable above.",
      "hints": [
        [
          "Concept",
          "The real part of the poles fixes the exponential decay rate."
        ],
        [
          "Formula",
          "The cosine pair has numerator \\(s+2\\) and the sine pair has numerator 3 over \\((s+2)^2+9\\)."
        ],
        [
          "Setup",
          "Rewrite \\(2s+10=2(s+2)+6\\)."
        ]
      ],
      "solution": [
        "Complete the square to get \\(s^2+4s+13=(s+2)^2+3^2\\). Then \\[X=\\frac{2(s+2)}{(s+2)^2+9}+\\frac{6}{(s+2)^2+9}.\\]",
        "The second numerator is \\(2(3)\\). The sine coefficient is \\(B=2\\,\\mathrm m\\). Differentiation gives \\(\\dot x(0)=-4+6=2\\,\\mathrm{m/s}\\), consistent with \\(\\lim_{s\\to\\infty}s(sX-2)=2\\)."
      ]
    }
  ],
  "E05": [
    {
      "prompt": "Two carts move right at the same speed. A spring between them is stretched and a parallel viscous damper connects the same carts. Taking right as positive, which force does the left cart feel from the pair?",
      "options": [
        {
          "label": "A rightward spring force only.",
          "feedback": "The stretched spring pulls the carts together. The damper sees zero relative speed."
        },
        {
          "label": "A leftward damping force only.",
          "feedback": "The damper responds to relative motion. Both attachment points are moving together."
        },
        {
          "label": "Zero force from both elements.",
          "feedback": "Equal speeds preserve the existing stretch. The spring still pulls."
        }
      ],
      "answer": 0,
      "hints": [
        [
          "Concept",
          "Imagine riding on the left cart and watching the gap."
        ],
        [
          "Formula",
          "With extension \\(e\\), the force on the left cart is \\(ke+c\\dot e\\)."
        ]
      ],
      "solution": [
        "Write \\(e=x_R-x_L-\\ell_0\\) for free length \\(\\ell_0\\). The gap is constant, so \\(\\dot e=0\\). The stretch \\(e>0\\) leaves a positive force \\(ke\\) on the left cart."
      ]
    },
    {
      "prompt": "A motor pinion with 15 teeth drives a 45-tooth gear. The load inertia on the driven shaft is \\(0.72\\,\\mathrm{kg\\,m^2}\\). What inertia does the load alone contribute at the motor shaft? Assume ideal gears.",
      "diagram": {
        "rows": [
          [
            "Motor",
            "15 ↔ 45 teeth",
            "Load"
          ]
        ],
        "caption": "The two gears have the same pitch-line speed."
      },
      "unit": "\\(\\mathrm{kg\\,m^2}\\)",
      "answer": 0.08,
      "tolerance": 0.0005,
      "feedback": "The load turns at one third of motor speed, so its reflected inertia is one ninth of its shaft value.",
      "mistakes": [
        {
          "value": 0.24,
          "feedback": "The speed ratio enters twice because kinetic energy depends on speed squared."
        },
        {
          "value": 6.48,
          "feedback": "You reflected in the reverse direction. Express load speed in terms of motor speed."
        }
      ],
      "tryAgain": "Equate the kinetic energy of the actual load to that of an equivalent inertia running at motor speed.",
      "hints": [
        [
          "Concept",
          "The larger gear turns more slowly."
        ],
        [
          "Formula",
          "\\(J_{\\rm ref}=J_L(\\omega_L/\\omega_m)^2\\)."
        ],
        [
          "Setup",
          "For this external gear pair, \\(\\omega_L/\\omega_m=-15/45\\)."
        ]
      ],
      "solution": [
        "Equal pitch-line speeds give \\(\\omega_L=-\\omega_m/3\\). Set the two descriptions of stored energy equal.\\[\\tfrac12J_{\\rm ref}\\omega_m^2=\\tfrac12J_L\\omega_L^2.\\]",
        "Cancel the common factor to get \\(J_{\\rm ref}=0.72(-1/3)^2=0.080\\,\\mathrm{kg\\,m^2}\\). The sign drops out when the ratio is squared.",
        "The reflected value must be smaller than the load inertia because the equivalent inertia spins faster for the same energy."
      ]
    },
    {
      "prompt": "A horizontal rack of mass \\(4\\,\\mathrm{kg}\\) meshes without slip with a fixed-axis pinion of radius \\(0.10\\,\\mathrm m\\) and inertia \\(0.020\\,\\mathrm{kg\\,m^2}\\). A constant \\(3\\,\\mathrm{N\\,m}\\) torque drives the rack right. With no losses, find its acceleration.",
      "unit": "\\(\\mathrm{m/s^2}\\)",
      "answer": 5,
      "tolerance": 0.005,
      "feedback": "The torque accelerates both the rack and the pinion.",
      "mistakes": [
        {
          "value": 7.5,
          "feedback": "That gives all the drive torque to the rack. The pinion also gains angular speed."
        },
        {
          "value": 50,
          "feedback": "That is the angular acceleration in radians per second squared. Convert it to rack acceleration."
        },
        {
          "value": 30,
          "feedback": "That is the equivalent drive force in newtons. Divide by the effective mass."
        }
      ],
      "tryAgain": "Use one coordinate for both inertias, then write the force or torque balance.",
      "hints": [
        [
          "Concept",
          "No slip ties the rack velocity to the tangential velocity of the pinion."
        ],
        [
          "Formula",
          "If the contact force on the rack is \\(F\\), then \\(ma=F\\) and \\(J\\alpha=T-Fr\\)."
        ],
        [
          "Setup",
          "With positive rotation driving the rack right, \\(\\alpha=a/r\\). Eliminate \\(F\\)."
        ]
      ],
      "solution": [
        "Choose rightward rack acceleration and the corresponding pinion rotation as positive. The rack experiences \\(F=ma\\). Its reaction torque on the pinion opposes the drive.",
        "\\[\\begin{aligned}Ja/r&=T-mar,\\\\(m+J/r^2)a&=T/r,\\\\(4+0.020/0.10^2)a&=30.\\end{aligned}\\]Hence \\(a=30/6=5\\,\\mathrm{m/s^2}\\).",
        "The rack needs 20 N, taking \\(2\\,\\mathrm{N\\,m}\\) of drive torque. The remaining \\(1\\,\\mathrm{N\\,m}\\) accelerates the pinion at \\(50\\,\\mathrm{rad/s^2}\\)."
      ],
      "diagram": {
        "rows": [
          [
            "Drive torque",
            "Pinion, radius 0.10 m",
            "Rack, 4 kg"
          ]
        ],
        "caption": "The rack and the contacting tooth share tangential speed."
      }
    }
  ],
  "E06": [
    {
      "prompt": "A mass starts with nonzero velocity. You want the transfer function from applied force to displacement. How should you handle the initial motion?",
      "options": [
        {
          "label": "Divide the complete displacement transform by the force transform.",
          "feedback": "The complete motion includes a free response that would make this ratio depend on the chosen force."
        },
        {
          "label": "Set initial conditions to zero for the ratio and add the free response separately.",
          "feedback": "This isolates the response caused by the input."
        },
        {
          "label": "Replace the initial velocity with a constant force.",
          "feedback": "A constant force continues to act. Initial velocity describes momentum present at the start."
        }
      ],
      "answer": 1,
      "hints": [
        [
          "Concept",
          "Imagine removing the applied force. Can the mass still move?"
        ],
        [
          "Setup",
          "Split the total response as \\(X=X_{\\rm free}+G F\\)."
        ]
      ],
      "solution": [
        "For \\(m\\ddot x+c\\dot x+kx=f\\) with \\(x(0)=0\\) and speed \\(v_0\\),\\[(ms^2+cs+k)X=F+mv_0.\\]The coefficient of \\(F\\) in \\(X\\) is \\(G=1/(ms^2+cs+k)\\). The term \\(mv_0G\\) describes the initial motion."
      ]
    },
    {
      "prompt": "A first-order linear time-invariant system initially at rest has unit-step response \\(S(t)=1-e^{-2t}\\) for \\(t\\ge0\\). A unit pulse lasts from \\(0\\) to \\(3\\,\\mathrm s\\). What is the output for \\(t>3\\,\\mathrm s\\)?",
      "options": [
        {
          "label": "Zero",
          "feedback": "The input turns off, but the state still contains the value reached during the pulse."
        },
        {
          "label": "\\(S(t-3)\\)",
          "feedback": "This starts a new positive step at three seconds and loses the earlier motion."
        },
        {
          "label": "\\(S(t)-S(t-3)\\)",
          "feedback": "The falling edge contributes a delayed negative step."
        }
      ],
      "answer": 2,
      "hints": [
        [
          "Concept",
          "Build the rectangle from two changes in level."
        ],
        [
          "Setup",
          "Write the input as \\(u(t)-u(t-3)\\) using the unit step \\(u\\)."
        ]
      ],
      "solution": [
        "Superpose a positive step at zero and a negative step at three seconds. For \\(t>3\\),\\[\\begin{aligned}y&=S(t)-S(t-3)\\\\&=(1-e^{-6})e^{-2(t-3)}.\\end{aligned}\\]The stored response decays continuously from \\(S(3)\\)."
      ]
    },
    {
      "prompt": "A causal linear time-invariant filter initially at rest has impulse response \\(g(t)=2e^{-2t}\\) for \\(t\\ge0\\). The input is a rectangular pulse of height 3 from \\(t=0\\) to \\(t=1\\,\\mathrm s\\), then zero. Find the output at \\(t=1.5\\,\\mathrm s\\).",
      "unit": "dimensionless",
      "answer": 0.9542771184107351,
      "tolerance": 0.003,
      "feedback": "Both edges matter. The tail decays after the pulse turns off.",
      "mistakes": [
        {
          "value": 0,
          "feedback": "The input has stopped, but the filter still stores a response."
        },
        {
          "value": 2.8506387948964083,
          "feedback": "That is the output if the input stays on. Include the falling edge."
        },
        {
          "value": 2.593994150290162,
          "feedback": "That is the output at turn-off. Allow another half second of decay."
        }
      ],
      "tryAgain": "Evaluate the response to the rising edge and subtract the response to the falling edge.",
      "hints": [
        [
          "Concept",
          "Each edge launches the same step response with an opposite sign."
        ],
        [
          "Formula",
          "The unit-step response is \\(S(t)=\\int_0^t g(\\tau)\\,d\\tau\\)."
        ],
        [
          "Setup",
          "At \\(t=1.5\\) the positive step has run for 1.5 s and the negative step for 0.5 s."
        ]
      ],
      "solution": [
        "Integrate the impulse response to obtain \\(S(t)=[-e^{-2\\tau}]_0^t=1-e^{-2t}\\). The input is \\(3u(t)-3u(t-1)\\), where \\(u\\) is the unit step.",
        "\\[\\begin{aligned}y(1.5)&=3[S(1.5)-S(0.5)]\\\\&=3[(1-e^{-3})-(1-e^{-1})]\\\\&\\approx0.9543.\\end{aligned}\\]",
        "At turn-off the output was \\(3(1-e^{-2})\\). Half a second equals one time constant, so multiplying that value by \\(e^{-1}\\) gives the same answer."
      ]
    }
  ],
  "E07": [
    {
      "prompt": "A cart obeys \\(m\\ddot x+c\\dot x+kx=u\\). Its states are position and velocity. Which output has direct feedthrough from force \\(u\\)?",
      "options": [
        {
          "label": "Acceleration",
          "feedback": "The input coefficient in acceleration is \\(1/m\\)."
        },
        {
          "label": "Position",
          "feedback": "A finite force step takes time to change position."
        },
        {
          "label": "Velocity",
          "feedback": "Velocity integrates acceleration and stays continuous through a finite force step."
        }
      ],
      "answer": 0,
      "hints": [
        [
          "Concept",
          "Hold the states fixed and change the applied force."
        ],
        [
          "Setup",
          "Look for an explicit \\(u\\) in \\(y=Cz+Du\\)."
        ]
      ],
      "solution": [
        "Solve the balance for \\(\\ddot x\\).\\[\\ddot x=-\\frac{k}{m}x-\\frac{c}{m}\\dot x+\\frac{u}{m}.\\]Acceleration has \\(D=1/m\\). Position and velocity are read directly from the state, so each has \\(D=0\\)."
      ]
    },
    {
      "prompt": "In SI units a cart obeys \\(2\\dot v=6-4v-10x\\) with position \\(x\\) and velocity \\(v=\\dot x\\). From \\(x=0.20\\,\\mathrm m\\), \\(v=0.50\\,\\mathrm{m/s}\\), find the velocity after one forward Euler step of \\(0.10\\,\\mathrm s\\).",
      "unit": "\\(\\mathrm{m/s}\\)",
      "answer": 0.6,
      "tolerance": 0.001,
      "feedback": "Both force terms used the state at the start of the step.",
      "mistakes": [
        {
          "value": 0.575,
          "feedback": "You updated position first. Forward Euler evaluates every derivative at the old state."
        },
        {
          "value": 0.7,
          "feedback": "Divide the net force by the mass before updating velocity."
        }
      ],
      "tryAgain": "Add the velocity increment to the initial velocity.",
      "hints": [
        [
          "Concept",
          "Follow the initial tangent for one time step."
        ],
        [
          "Formula",
          "\\(v_{n+1}=v_n+\\Delta t\\,\\dot v_n\\)."
        ],
        [
          "Setup",
          "Evaluate \\(\\dot v_n=[6-4(0.50)-10(0.20)]/2\\)."
        ]
      ],
      "solution": [
        "The damper and spring each subtract \\(2\\,\\mathrm N\\), so \\(\\dot v_n=(6-2-2)/2=1\\,\\mathrm{m/s^2}\\).",
        "The velocity rises by \\(0.10(1)=0.10\\,\\mathrm{m/s}\\), giving \\(v_{n+1}=0.60\\,\\mathrm{m/s}\\).",
        "The position update uses the same old state, \\(x_{n+1}=0.20+0.10(0.50)=0.25\\,\\mathrm m\\). Using that new position for this velocity update would change the integration rule."
      ]
    },
    {
      "prompt": "In a Simulink model, two integrators in series turn acceleration into velocity, then position. A cart obeys \\(2\\ddot x+6\\dot x+8x=F\\) in SI units. At the start \\(F=4\\,\\mathrm N\\), \\(x=0.50\\,\\mathrm m\\), and \\(\\dot x=1\\,\\mathrm{m/s}\\). What signed signal must enter the first integrator?",
      "unit": "\\(\\mathrm{m/s^2}\\)",
      "answer": -3,
      "tolerance": 0.005,
      "feedback": "The first integrator accumulates acceleration. Its initial output is the specified velocity.",
      "mistakes": [
        {
          "value": -6,
          "feedback": "You found the net force in newtons. Divide by the mass."
        },
        {
          "value": 1,
          "feedback": "That is the initial output of the first integrator. Its input is the rate of change of velocity."
        },
        {
          "value": 3,
          "feedback": "The damper opposes the positive velocity. Check the sign at the force summation."
        }
      ],
      "tryAgain": "Evaluate the net force using both starting states, then divide by mass.",
      "hints": [
        [
          "Concept",
          "An integrator stores its output. Its input is the derivative of that output."
        ],
        [
          "Formula",
          "Let \\(v=\\dot x\\). Write \\(\\dot v=(F-6v-8x)/2\\)."
        ],
        [
          "Setup",
          "Use 1 for velocity and 0.50 for position before advancing time."
        ]
      ],
      "solution": [
        "The first block starts at \\(v_0=1\\,\\mathrm{m/s}\\). The second starts at \\(x_0=0.50\\,\\mathrm m\\). The damping and spring forces are \\(-6(1)=-6\\,\\mathrm N\\) and \\(-8(0.50)=-4\\,\\mathrm N\\).",
        "The net force is \\(4-6-4=-6\\,\\mathrm N\\), so the first input is \\(-6/2=-3\\,\\mathrm{m/s^2}\\).",
        "The initial slope is negative while velocity is still positive. In a MATLAB state model with \\(z=[x,v]^T\\), the same derivative is \\(\\dot z=[1,-3]^T\\) in SI units."
      ],
      "diagram": {
        "rows": [
          [
            "Acceleration",
            "Integrate once",
            "Velocity"
          ],
          [
            "Velocity",
            "Integrate again",
            "Position"
          ]
        ],
        "caption": "Feedback from both block outputs sets the next acceleration."
      }
    }
  ],
  "E08": [
    {
      "prompt": "A finite voltage step drives an ideal series RLC circuit initially at rest. Which pair must remain continuous at the switch?",
      "options": [
        {
          "label": "Inductor voltage and capacitor current",
          "feedback": "Inductor voltage can jump immediately to balance the source."
        },
        {
          "label": "Source voltage and resistor voltage",
          "feedback": "The specified step makes the source voltage jump."
        },
        {
          "label": "Inductor current and capacitor voltage",
          "feedback": "A jump in either storage variable would require an impulse."
        }
      ],
      "answer": 2,
      "hints": [
        [
          "Concept",
          "Think about which derivatives the circuit laws determine."
        ],
        [
          "Formula",
          "\\(v_L=L\\,di/dt\\) and \\(i_C=C\\,dv_C/dt\\)."
        ]
      ],
      "solution": [
        "Integrate each storage law across the switching instant. Finite voltage and current give \\(\\Delta i_L=0\\) and \\(\\Delta v_C=0\\). Both states start at zero, so the resistor drop is zero and the inductor takes the full source step."
      ]
    },
    {
      "prompt": "A capacitor starts at \\(3\\,\\mathrm V\\). It charges through \\(2\\,\\mathrm{k\\Omega}\\) toward a constant \\(9\\,\\mathrm V\\) source. With \\(C=250\\,\\mu\\mathrm F\\), find its voltage after \\(0.50\\,\\mathrm s\\).",
      "unit": "\\(\\mathrm V\\)",
      "answer": 6.792723352971346,
      "tolerance": 0.01,
      "feedback": "One time constant leaves about 37% of the original voltage gap.",
      "mistakes": [
        {
          "value": 5.6890850294570185,
          "feedback": "That assumes zero initial charge. The initial voltage is 3 V."
        },
        {
          "value": 2.207276647028654,
          "feedback": "That is the remaining gap. Subtract it from the source voltage."
        }
      ],
      "tryAgain": "Apply exponential decay to the voltage difference from equilibrium.",
      "hints": [
        [
          "Concept",
          "Start from the pre-switch capacitor voltage."
        ],
        [
          "Formula",
          "\\(v_C=v_\\infty+(v_0-v_\\infty)e^{-t/(RC)}\\)."
        ],
        [
          "Setup",
          "\\(RC=2000(250\\times10^{-6})\\,\\mathrm s\\). The initial gap is \\(6\\,\\mathrm V\\)."
        ]
      ],
      "solution": [
        "The resistor carries the capacitor current. Thus \\((9-v_C)/R=C\\dot v_C\\). The gap \\(9-v_C\\) falls exponentially because its rate of change is proportional to the gap itself.",
        "The time constant is \\(0.50\\,\\mathrm s\\). The initial deviation from the final voltage is \\(3-9=-6\\,\\mathrm V\\). Thus\\[v_C(0.50)=9-6e^{-1}\\approx6.793\\,\\mathrm V.\\]",
        "The voltage rises from 3 V toward 9 V. At one time constant it has covered about 63% of the 6 V rise."
      ]
    },
    {
      "prompt": "A series branch has \\(R=3\\,\\Omega\\), \\(L=0.20\\,\\mathrm H\\) and \\(C=0.010\\,\\mathrm F\\). Its source is \\(v_s(t)=10\\sin(10t)\\,\\mathrm V\\). Find the peak steady-state current.",
      "unit": "\\(\\mathrm A\\)",
      "answer": 1.1704114719613057,
      "tolerance": 0.004,
      "feedback": "The capacitive and inductive reactances oppose one another in series.",
      "mistakes": [
        {
          "value": 0.8084520834544433,
          "feedback": "The capacitor contributes negative imaginary impedance. Subtract its reactance from the inductive value."
        },
        {
          "value": 3.3333333333333335,
          "feedback": "This would require the two reactances to cancel. Evaluate them at the given frequency."
        },
        {
          "value": 0.827605888602368,
          "feedback": "That is the RMS current. The source amplitude and requested current are peak values."
        }
      ],
      "tryAgain": "Add complex impedances before taking the magnitude.",
      "hints": [
        [
          "Concept",
          "The inductor and capacitor store energy at different phases."
        ],
        [
          "Formula",
          "\\(Z=R+j(\\omega L-1/(\\omega C))\\) and \\(I_{\\rm pk}=V_{\\rm pk}/|Z|\\)."
        ],
        [
          "Setup",
          "The angular frequency is \\(10\\,\\mathrm{rad/s}\\). The two reactance magnitudes are 2 and 10 ohms."
        ]
      ],
      "solution": [
        "At \\(10\\,\\mathrm{rad/s}\\), \\(Z_L=j2\\,\\Omega\\) and \\(Z_C=1/(j0.10)=-j10\\,\\Omega\\).",
        "The total is \\(Z=3-j8\\,\\Omega\\), hence \\(|Z|=\\sqrt{3^2+8^2}=\\sqrt{73}\\,\\Omega\\). The peak current is \\(10/\\sqrt{73}\\approx1.170\\,\\mathrm A\\).",
        "The magnitude exceeds \\(3\\,\\Omega\\), so the current must fall below the purely resistive value \\(10/3\\,\\mathrm A\\)."
      ]
    }
  ],
  "E09": [
    {
      "prompt": "A DC motor runs at a fixed positive voltage with negligible armature inductance. An opposing load slows the shaft. What happens electrically as speed falls?",
      "options": [
        {
          "label": "Back emf increases and current falls.",
          "feedback": "Back emf is proportional to shaft speed."
        },
        {
          "label": "Current stays fixed because voltage is fixed.",
          "feedback": "The resistance sees the supply voltage minus the changing back emf."
        },
        {
          "label": "Back emf falls and current rises.",
          "feedback": "More supply voltage now appears across the winding resistance."
        }
      ],
      "answer": 2,
      "hints": [
        [
          "Concept",
          "The spinning motor generates a voltage opposing the supply."
        ],
        [
          "Formula",
          "\\(i=(V-K_b\\omega)/R\\)."
        ]
      ],
      "solution": [
        "Slowing the shaft reduces \\(K_b\\omega\\). The difference \\(V-K_b\\omega\\) grows, so current and motor torque \\(K_ti\\) rise. This opposes the slowdown."
      ]
    },
    {
      "prompt": "A motor has \\(V=12\\,\\mathrm V\\), \\(R=2\\,\\Omega\\), \\(K_t=0.20\\,\\mathrm{N\\,m/A}\\) and \\(K_b=0.20\\,\\mathrm{V\\,s/rad}\\). A \\(0.40\\,\\mathrm{N\\,m}\\) load opposes rotation. Neglect friction. Find the steady speed.",
      "unit": "\\(\\mathrm{rad/s}\\)",
      "answer": 40,
      "tolerance": 0.05,
      "feedback": "The load requires a 4 V resistive drop, leaving 8 V for back emf.",
      "mistakes": [
        {
          "value": 60,
          "feedback": "That is the no-load speed. The opposing torque requires current."
        },
        {
          "value": 2,
          "feedback": "That is the current in amperes. Use voltage balance for speed."
        }
      ],
      "tryAgain": "Apply torque balance first, then account for the voltage drop.",
      "hints": [
        [
          "Concept",
          "At constant speed, the net shaft torque vanishes."
        ],
        [
          "Formula",
          "\\(K_ti=T_L\\) and \\(V=Ri+K_b\\omega\\)."
        ],
        [
          "Setup",
          "Find \\(i=0.40/0.20\\) and substitute into \\(\\omega=(12-2i)/0.20\\)."
        ]
      ],
      "solution": [
        "Torque balance gives \\(i=0.40/0.20=2\\,\\mathrm A\\). The resistor drops \\(Ri=4\\,\\mathrm V\\).",
        "The remaining \\(8\\,\\mathrm V\\) equals \\(K_b\\omega\\), so \\(\\omega=8/0.20=40\\,\\mathrm{rad/s}\\).",
        "Check power. The source supplies \\(12(2)=24\\,\\mathrm W\\). Winding loss is \\(2^2(2)=8\\,\\mathrm W\\) and the load receives \\(0.40(40)=16\\,\\mathrm W\\)."
      ]
    },
    {
      "prompt": "A loudspeaker coil has resistance \\(4\\,\\Omega\\). It produces \\(5\\,\\mathrm{N/A}\\) of force and a back voltage of \\(5\\,\\mathrm{V/(m/s)}\\) opposing the supply during forward motion. At a certain instant the cone moves forward at \\(0.40\\,\\mathrm{m/s}\\) and the supply is \\(6\\,\\mathrm V\\). Neglect inductance. Find the forward electromagnetic force.",
      "unit": "\\(\\mathrm N\\)",
      "answer": 5,
      "tolerance": 0.005,
      "feedback": "The moving coil generates a voltage that reduces its own current.",
      "mistakes": [
        {
          "value": 7.5,
          "feedback": "That is the force with the cone held still. Include the voltage generated by its motion."
        },
        {
          "value": 10,
          "feedback": "The generated voltage opposes the supply in this direction. Subtract it."
        },
        {
          "value": 1,
          "feedback": "That is current in amperes. Convert current into force."
        }
      ],
      "tryAgain": "Use the speed to determine back voltage, then solve the electrical balance.",
      "hints": [
        [
          "Concept",
          "Treat cone speed like shaft speed in the DC motor model."
        ],
        [
          "Formula",
          "For conversion factor \\(B\\ell\\), \\(V=Ri+B\\ell v\\) and \\(F=B\\ell i\\)."
        ],
        [
          "Setup",
          "The generated voltage is \\(5(0.40)=2\\,\\mathrm V\\). The resistor sees the difference."
        ]
      ],
      "solution": [
        "The coil moves forward, so its back voltage is \\(5(0.40)=2\\,\\mathrm V\\). Current is \\((6-2)/4=1\\,\\mathrm A\\).",
        "The force is \\(5(1)=5\\,\\mathrm N\\). Mechanical power \\(Fv=5(0.40)=2\\,\\mathrm W\\) matches the conversion power \\(2\\,\\mathrm V\\times1\\,\\mathrm A\\).",
        "The other 4 W goes to winding heat. The 6 W total matches the supply."
      ],
      "diagram": {
        "rows": [
          [
            "Supply voltage",
            "Subtract back voltage",
            "Resistor voltage"
          ],
          [
            "Coil current",
            "Force per ampere",
            "Cone force"
          ]
        ],
        "caption": "Motion feeds back through the coil voltage."
      }
    }
  ],
  "E10": [
    {
      "prompt": "A tank drains through an outlet \\(0.40\\,\\mathrm m\\) above its bottom. Its reference level is \\(h_0=0.70\\,\\mathrm m\\). At a certain moment the deviation \\(\\Delta h=h-h_0\\) is \\(-0.20\\,\\mathrm m\\). Is the outlet submerged?",
      "options": [
        {
          "label": "Yes, with 0.10 m of water above it.",
          "feedback": "Add the deviation to the reference level, then subtract the outlet elevation."
        },
        {
          "label": "No, because the deviation is negative.",
          "feedback": "A negative deviation means the level is below its reference. The outlet lies below that reference too."
        },
        {
          "label": "Yes, with 0.50 m above it.",
          "feedback": "That is the level above the tank bottom. The outlet is elevated."
        }
      ],
      "answer": 0,
      "hints": [
        [
          "Concept",
          "Use a common datum for the water surface and the outlet."
        ],
        [
          "Setup",
          "The actual depth is \\(h=h_0+\\Delta h\\). Compare it with the outlet height."
        ]
      ],
      "solution": [
        "The surface lies at \\(0.70-0.20=0.50\\,\\mathrm m\\) above the bottom. The head above the outlet is \\(0.50-0.40=0.10\\,\\mathrm m\\).",
        "At the threshold the deviation would be \\(0.40-0.70=-0.30\\,\\mathrm m\\). This also confirms the outlet is submerged."
      ]
    },
    {
      "prompt": "An empty tank has area \\(0.30\\,\\mathrm{m^2}\\). Water of density \\(1000\\,\\mathrm{kg/m^3}\\) enters at \\(6\\,\\mathrm{kg/s}\\). The only outlet is \\(0.40\\,\\mathrm m\\) above the bottom. When does water first reach it?",
      "unit": "\\(\\mathrm s\\)",
      "answer": 20,
      "tolerance": 0.01,
      "feedback": "The tank fills at a constant rate until the outlet becomes wet.",
      "mistakes": [
        {
          "value": 0.02,
          "feedback": "The level rises at 0.02 m/s. Divide the height by that speed."
        },
        {
          "value": 120,
          "feedback": "That is the required mass in kilograms. Divide by the mass entering each second."
        }
      ],
      "tryAgain": "Convert the required volume to mass to match the inlet units.",
      "hints": [
        [
          "Concept",
          "Below the outlet, all incoming water stays in the tank."
        ],
        [
          "Formula",
          "Below the outlet, \\(\\rho A\\dot h=\\dot m_{\\rm in}\\). The inlet rate is given in kilograms per second."
        ],
        [
          "Setup",
          "The volume to fill is \\(0.30(0.40)\\,\\mathrm{m^3}\\)."
        ]
      ],
      "solution": [
        "The required volume is \\(0.12\\,\\mathrm{m^3}\\). Its mass is \\(1000(0.12)=120\\,\\mathrm{kg}\\).",
        "At constant inflow the time is \\(120/6=20\\,\\mathrm s\\). Above this level include the outlet in the mass balance.",
        "The level rises at \\(6/[1000(0.30)]=0.020\\,\\mathrm{m/s}\\). In 20 s the rise is exactly 0.40 m."
      ]
    },
    {
      "prompt": "A tank receives a steady flow of \\(0.60\\,\\mathrm{m^3/s}\\) at depth \\(h_0=4\\,\\mathrm m\\). Its outflow varies as \\(\\sqrt h\\). The inlet rises by \\(0.030\\,\\mathrm{m^3/s}\\). Using the tangent at \\(h_0\\), estimate the new steady depth, measured from the bottom.",
      "unit": "\\(\\mathrm m\\)",
      "answer": 4.4,
      "tolerance": 0.002,
      "feedback": "Adding the predicted rise to the original depth gives the new level.",
      "mistakes": [
        {
          "value": 0.4,
          "feedback": "That is the predicted rise. The question asks for depth above the bottom."
        },
        {
          "value": 4.41,
          "feedback": "That is the exact nonlinear prediction. Use the outlet tangent to estimate the rise."
        },
        {
          "value": 4.2,
          "feedback": "The square-root law has half the local slope of a line from the origin to the operating point."
        }
      ],
      "tryAgain": "At steady state the change in outflow equals the change in inflow.",
      "hints": [
        [
          "Concept",
          "A higher inlet rate eventually produces a greater depth, which drives more water out."
        ],
        [
          "Formula",
          "Write \\(q_o=K\\sqrt h\\). The local slope is \\(dq_o/dh=K/(2\\sqrt{h_0})\\)."
        ],
        [
          "Setup",
          "Find \\(K=0.60/\\sqrt 4\\), then divide the added flow by the slope."
        ]
      ],
      "solution": [
        "At the initial equilibrium \\(K\\sqrt4=0.60\\), so \\(K=0.30\\,\\mathrm{m^{5/2}/s}\\). The derivative at 4 m is \\(0.30/(2\\sqrt4)=0.075\\,\\mathrm{m^2/s}\\).",
        "Linearized flow balance gives \\[0.030=0.075\\,\\Delta h.\\]Thus \\(\\Delta h=0.40\\,\\mathrm m\\). Adding the baseline gives \\(h_{\\rm new}=4.40\\,\\mathrm m\\).",
        "The exact depth is \\((0.63/0.30)^2=4.41\\,\\mathrm m\\). The small difference comes from the curvature discarded by the tangent."
      ]
    },
    {
      "prompt": "Apply the tank tangent method to a car. At positive speed \\(v\\), drag has magnitude \\(D=0.4v^2\\) in SI units. Around \\(20\\,\\mathrm{m/s}\\), what increase in drag does the linearized model predict for a \\(2\\,\\mathrm{m/s}\\) increase in speed?",
      "unit": "\\(\\mathrm N\\)",
      "answer": 32,
      "tolerance": 0.05,
      "feedback": "You multiplied the tangent slope at the cruise speed by the speed change.",
      "mistakes": [
        {
          "value": 33.6,
          "feedback": "That is the exact nonlinear change. Use the tangent at the starting speed for the linear prediction."
        },
        {
          "value": 16,
          "feedback": "You found the slope. Multiply it by the speed increment."
        }
      ],
      "tryAgain": "Compute the change in the magnitude, using the slope at the operating point.",
      "hints": [
        [
          "Concept",
          "The tangent line approximates the drag curve near cruise."
        ],
        [
          "Formula",
          "\\(\\Delta D\\approx D'(v_0)\\Delta v\\)."
        ],
        [
          "Setup",
          "Differentiate first to get \\(D'(v)=0.8v\\). Evaluate at \\(v_0=20\\,\\mathrm{m/s}\\)."
        ]
      ],
      "solution": [
        "The local slope is \\(0.8(20)=16\\,\\mathrm{N\\,s/m}\\). Multiplying by the speed change gives \\(\\Delta D\\approx16(2)=32\\,\\mathrm N\\).",
        "Drag points backward, so its magnitude increases while its signed contribution to the forward force decreases.",
        "Check against the curve. The exact change is \\(0.4(22^2-20^2)=33.6\\,\\mathrm N\\). The tangent misses the positive quadratic term \\(0.4(2)^2=1.6\\,\\mathrm N\\)."
      ]
    }
  ],
  "E11": [
    {
      "prompt": "Two open tanks connect through a long horizontal pipe. Liquid is moving toward tank 2 when the end pressures become equal. Neglect resistance. What happens at that instant?",
      "options": [
        {
          "label": "Flow stops.",
          "feedback": "The moving liquid has inertia. Equal pressure cannot instantly erase its momentum."
        },
        {
          "label": "Flow stays positive with zero instantaneous derivative.",
          "feedback": "The pressure difference sets the rate of change of flow."
        },
        {
          "label": "Flow reverses immediately.",
          "feedback": "Reversal takes time and a pressure difference that decelerates the liquid."
        }
      ],
      "answer": 1,
      "hints": [
        [
          "Concept",
          "Treat the fluid in the pipe as a moving mass."
        ],
        [
          "Formula",
          "For pipe inertance \\(I>0\\), \\(I\\dot q=p_1-p_2\\)."
        ]
      ],
      "solution": [
        "At equal pressures \\(\\dot q=0\\). The existing flow \\(q>0\\) continues transferring mass. As the levels change, a pressure difference can develop again."
      ]
    },
    {
      "prompt": "A pump sends \\(0.90\\,\\mathrm{L/s}\\) into an accumulator and a piston chamber. The piston moves outward at \\(0.10\\,\\mathrm{m/s}\\), increasing chamber volume. Its area is \\(0.0040\\,\\mathrm{m^2}\\). The accumulator stores \\(0.020\\,\\mathrm L\\) per kPa. Ignoring leaks and line compression, find the instantaneous pressure rate.",
      "unit": "\\(\\mathrm{kPa/s}\\)",
      "answer": 25,
      "tolerance": 0.02,
      "feedback": "Only the flow left over after piston motion charges the accumulator.",
      "mistakes": [
        {
          "value": 45,
          "feedback": "That result treats the piston as blocked. Moving the piston consumes some inlet flow."
        },
        {
          "value": 65,
          "feedback": "The piston moves outward and consumes flow. Subtract its volume rate."
        },
        {
          "value": 0.5,
          "feedback": "That is the leftover flow in liters per second. Divide by the stored volume per kPa."
        }
      ],
      "tryAgain": "Convert the piston volume rate to liters per second before taking a difference.",
      "hints": [
        [
          "Concept",
          "Pump flow splits between the growing chamber and the accumulator."
        ],
        [
          "Formula",
          "The volume balance is \\(Q=A\\dot x+C\\dot p\\) with compliance \\(C=dV/dp\\)."
        ],
        [
          "Setup",
          "\\(1\\,\\mathrm{m^3}=1000\\,\\mathrm L\\). Multiply piston area by speed, then convert."
        ]
      ],
      "solution": [
        "The piston takes \\(0.0040(0.10)=0.00040\\,\\mathrm{m^3/s}\\), or \\(0.40\\,\\mathrm{L/s}\\).",
        "The accumulator takes \\(0.90-0.40=0.50\\,\\mathrm{L/s}\\). Thus \\(\\dot p=0.50/0.020=25\\,\\mathrm{kPa/s}\\).",
        "With the piston blocked all \\(0.90\\,\\mathrm{L/s}\\) would enter the accumulator. The pressure would rise faster, at \\(45\\,\\mathrm{kPa/s}\\)."
      ],
      "diagram": {
        "rows": [
          [
            "Pump",
            "Growing chamber",
            "Piston motion"
          ],
          [
            "Pump",
            "Accumulator",
            "Pressure rise"
          ]
        ],
        "caption": "The two branches share the inlet flow."
      }
    },
    {
      "prompt": "A horizontal pipe carries \\(0.40\\,\\mathrm{L/s}\\) toward tank 2. Its inertance is \\(2\\,\\mathrm{kPa\\,s^2/L}\\), its resistance is \\(5\\,\\mathrm{kPa\\,s/L}\\), and both tank pressures are momentarily equal. Find the signed rate of change of flow, positive toward tank 2.",
      "unit": "\\(\\mathrm{L/s^2}\\)",
      "answer": -1,
      "tolerance": 0.005,
      "feedback": "With no imposed pressure difference, resistance slows the moving fluid.",
      "mistakes": [
        {
          "value": 0,
          "feedback": "Equal tank pressures give zero derivative only if the pipe has no losses or the flow is zero."
        },
        {
          "value": 1,
          "feedback": "Resistance opposes the positive flow. Its pressure drop enters with a minus sign."
        },
        {
          "value": -2,
          "feedback": "You found the net pressure in kPa. Divide by inertance to get the flow derivative."
        }
      ],
      "tryAgain": "Include both the fluid inertia and the pressure loss.",
      "hints": [
        [
          "Concept",
          "The liquid already carries momentum. It takes time to stop."
        ],
        [
          "Formula",
          "The pipe balance is \\(I\\dot Q=p_1-p_2-RQ\\)."
        ],
        [
          "Setup",
          "At equal pressures, \\(\\dot Q=-RQ/I\\)."
        ]
      ],
      "solution": [
        "The positive flow creates a drop of \\(5(0.40)=2\\,\\mathrm{kPa}\\). There is no net driving pressure, so the pressure available for acceleration is \\(-2\\,\\mathrm{kPa}\\).",
        "Thus \\(\\dot Q=-2/2=-1\\,\\mathrm{L/s^2}\\). The flow itself is still positive. With zero resistance the derivative here would vanish."
      ]
    }
  ],
  "E12": [
    {
      "prompt": "Two insulated blocks with unequal heat capacities exchange heat only with each other. What stays constant while their temperatures approach one another?",
      "options": [
        {
          "label": "\\(C_1T_1+C_2T_2\\), with constant heat capacities \\(C_i\\)",
          "feedback": "Heat leaving one block enters the other, so their total stored energy stays fixed."
        },
        {
          "label": "The arithmetic mean of the temperatures",
          "feedback": "The block with lower heat capacity changes temperature faster for the same heat transfer."
        },
        {
          "label": "The temperature difference",
          "feedback": "A temperature difference drives heat flow and shrinks as the blocks equilibrate."
        }
      ],
      "answer": 0,
      "hints": [
        [
          "Concept",
          "Put the system boundary around both blocks."
        ],
        [
          "Setup",
          "Add \\(C_1\\dot T_1=-q\\) and \\(C_2\\dot T_2=q\\)."
        ]
      ],
      "solution": [
        "The internal heat rate cancels, giving \\(C_1\\dot T_1+C_2\\dot T_2=0\\). Integrating shows that the heat-capacity-weighted sum is constant. At equilibrium divide this sum by \\(C_1+C_2\\) to get the shared temperature."
      ]
    },
    {
      "prompt": "A heater delivers \\(60\\,\\mathrm W\\) to a well-mixed bath initially at room temperature, \\(20^\\circ\\mathrm C\\). Its heat capacity is \\(300\\,\\mathrm{J/K}\\) and its thermal resistance to the room is \\(0.50\\,\\mathrm{K/W}\\). How long until it reaches \\(40^\\circ\\mathrm C\\)?",
      "unit": "\\(\\mathrm s\\)",
      "answer": 164.79184330021647,
      "tolerance": 0.25,
      "feedback": "The remaining temperature gap is one third of its initial value.",
      "mistakes": [
        {
          "value": 100,
          "feedback": "This assumes perfect insulation. The bath loses more heat as it warms."
        },
        {
          "value": 150,
          "feedback": "That is one time constant. Use the fraction of the temperature gap remaining."
        }
      ],
      "tryAgain": "Find the steady temperature first, then solve the exponential for time.",
      "hints": [
        [
          "Concept",
          "At equilibrium, heat loss balances the input power."
        ],
        [
          "Formula",
          "\\(T_\\infty=T_a+PR\\) and \\(T_\\infty-T=(T_\\infty-T_0)e^{-t/(RC)}\\)."
        ],
        [
          "Setup",
          "Use \\(T_\\infty=50^\\circ\\mathrm C\\). The gap drops from \\(30\\,\\mathrm K\\) to \\(10\\,\\mathrm K\\)."
        ]
      ],
      "solution": [
        "The balance is \\(C\\dot T=P-(T-T_a)/R\\). Thus \\(T_\\infty=20+60(0.5)=50^\\circ\\mathrm C\\) and \\(RC=150\\,\\mathrm s\\).",
        "\\[\\begin{aligned}e^{-t/150}&=\\frac{50-40}{50-20}=\\frac13,\\\\t&=150\\ln3\\approx164.8\\,\\mathrm s.\\end{aligned}\\]",
        "Even without any heat loss the bath needs \\(300(40-20)/60=100\\,\\mathrm s\\). Loss to the room makes the longer time plausible."
      ]
    },
    {
      "prompt": "Two insulated blocks initially sit at \\(80^\\circ\\mathrm C\\) and \\(20^\\circ\\mathrm C\\). Their heat capacities are 300 and 100 J/K respectively. They exchange heat through a thermal resistance of 2 K/W with no other heat loss. What common temperature do they reach?",
      "unit": "\\({}^\\circ\\mathrm C\\)",
      "answer": 65,
      "tolerance": 0.01,
      "feedback": "The hotter block stores three times as much energy per degree, so the final temperature lies closer to 80°C.",
      "mistakes": [
        {
          "value": 50,
          "feedback": "The arithmetic mean works for identical heat capacities. Weight each temperature by its heat capacity."
        },
        {
          "value": 35,
          "feedback": "That result swaps the heat capacities of the hot and cold blocks."
        },
        {
          "value": 30,
          "feedback": "That is the initial heat flow in watts. The question asks for the final temperature."
        }
      ],
      "tryAgain": "Set the energy lost by the hotter block equal to the energy gained by the cooler one.",
      "hints": [
        [
          "Concept",
          "Resistance affects how fast the temperatures converge."
        ],
        [
          "Formula",
          "At equilibrium \\(C_1(T_1-T_f)=C_2(T_f-T_2)\\)."
        ],
        [
          "Setup",
          "Collect both terms containing \\(T_f\\) on the same side."
        ]
      ],
      "solution": [
        "The heat transferred within the pair conserves total energy. Thus \\(300(80-T_f)=100(T_f-20)\\), with temperature differences in kelvin.",
        "Rearrange to obtain \\(400T_f=26000\\), giving \\(T_f=65^\\circ\\mathrm C\\).",
        "The hotter block loses \\(300(15)=4500\\,\\mathrm J\\) and the cooler one gains \\(100(45)=4500\\,\\mathrm J\\). The check is independent of the resistance."
      ]
    }
  ],
  "E13": [
    {
      "prompt": "A sensor’s displacement after a tap contains modes \\(e^{-8t}\\), \\(0.2e^{-t}\\) and \\(0.02e^{-0.1t}\\), all in millimeters for \\(t\\) in seconds. Which term dominates far into the decay?",
      "answer": 0,
      "options": [
        {
          "label": "\\(0.02e^{-0.1t}\\)",
          "feedback": "Its smaller starting amplitude is eventually outweighed by its slower decay."
        },
        {
          "label": "\\(0.2e^{-t}\\)",
          "feedback": "Compare all three time constants. One mode loses only about a tenth of its value each second."
        },
        {
          "label": "\\(e^{-8t}\\)",
          "feedback": "A large initial contribution can disappear quickly. Check how much remains at ten seconds."
        }
      ],
      "hints": [
        [
          "Concept",
          "A pole determines the rate of decay. Its coefficient determines the starting size."
        ],
        [
          "Setup",
          "For \\(e^{-at}\\), the time constant is \\(1/a\\). Evaluate the terms at 10 seconds."
        ]
      ],
      "solution": [
        "The time constants are \\(0.125\\), \\(1\\) and \\(10\\,\\mathrm s\\). At 10 s the last term is \\(0.02/e\\approx0.00736\\,\\mathrm{mm}\\).",
        "The middle term is only \\(0.2e^{-10}\\approx0.0000091\\,\\mathrm{mm}\\), and the first is much smaller. An approximation that discards the slow term may fit the initial drop but miss the tail."
      ]
    },
    {
      "prompt": "A freely vibrating mass has successive positive peaks of \\(12\\) and \\(6\\,\\mathrm{mm}\\) above equilibrium, separated by \\(0.40\\,\\mathrm s\\). Find the decay rate \\(\\sigma\\) in the envelope \\(Ae^{-\\sigma t}\\).",
      "unit": "\\(\\mathrm{s^{-1}}\\)",
      "answer": 1.732867951399863,
      "tolerance": 0.006,
      "feedback": "A positive decay rate halves the envelope every 0.40 s.",
      "mistakes": [
        {
          "value": -1.732868,
          "feedback": "The minus sign already appears in the exponent. The decay rate is positive."
        },
        {
          "value": 0.693147,
          "feedback": "That is the dimensionless logarithmic decrement. Divide by the time between peaks."
        }
      ],
      "tryAgain": "Use a ratio of peaks to eliminate the unknown amplitude.",
      "hints": [
        [
          "Concept",
          "At successive positive peaks the oscillation repeats its phase."
        ],
        [
          "Formula",
          "\\(x_2/x_1=e^{-\\sigma(t_2-t_1)}\\)."
        ],
        [
          "Setup",
          "Take the natural logarithm of \\(6/12=e^{-0.40\\sigma}\\)."
        ]
      ],
      "solution": [
        "Each cycle multiplies the peak by \\(6/12=1/2\\). Thus \\(-0.40\\sigma=\\ln(1/2)\\). Solving gives \\(\\sigma=\\ln(2)/0.40\\approx1.733\\,\\mathrm{s^{-1}}\\).",
        "After two periods the peak should be \\(12e^{-0.80\\sigma}=3\\,\\mathrm{mm}\\), consistent with two successive halvings."
      ]
    },
    {
      "prompt": "A mass of \\(2\\,\\mathrm{kg}\\) rings down freely with viscous damping. Consecutive positive peaks above equilibrium are separated by \\(\\pi/4\\,\\mathrm s\\). A fit to the envelope gives \\(e^{-6t}\\) for \\(t\\) in seconds. Estimate the spring stiffness.",
      "unit": "\\(\\mathrm{N/m}\\)",
      "answer": 200,
      "tolerance": 0.1,
      "feedback": "The damped oscillation frequency and decay rate form the two components of the pole.",
      "mistakes": [
        {
          "value": 128,
          "feedback": "The oscillation frequency is damped. Include the square of the decay rate to recover the spring stiffness."
        },
        {
          "value": 100,
          "feedback": "You have found the square of the natural frequency. Multiply by mass."
        },
        {
          "value": 104,
          "feedback": "Successive positive peaks are separated by a full cycle. Use two pi divided by the period."
        }
      ],
      "tryAgain": "Convert the peak spacing to radians per second before combining it with the decay rate.",
      "hints": [
        [
          "Concept",
          "Damping lowers the frequency you observe relative to the undamped natural frequency."
        ],
        [
          "Formula",
          "For decay rate \\(\\sigma\\), \\(\\omega_n^2=\\omega_d^2+\\sigma^2\\) and \\(k=m\\omega_n^2\\)."
        ],
        [
          "Setup",
          "Compute \\(\\omega_d=2\\pi/(\\pi/4)\\). The envelope gives \\(\\sigma=6\\,\\mathrm{s^{-1}}\\)."
        ]
      ],
      "solution": [
        "The period gives \\(\\omega_d=8\\,\\mathrm{rad/s}\\). The two poles are \\(-6\\pm8j\\) in inverse seconds.",
        "Their characteristic polynomial is \\((s+6)^2+8^2=s^2+12s+100\\). Matching the constant term to \\(k/m\\) gives \\(k=2(100)=200\\,\\mathrm{N/m}\\).",
        "Check \\(\\zeta=\\sigma/\\omega_n=6/10=0.6\\). A damping ratio below one permits the observed peaks."
      ]
    }
  ],
  "E14": [
    {
      "prompt": "In a Bode plot, replace a numerator factor \\(1+s/5\\) with \\(1-s/5\\). At \\(\\omega=5\\,\\mathrm{rad/s}\\), how does this factor’s contribution change?",
      "options": [
        {
          "label": "Its magnitude slope changes from rising to falling.",
          "feedback": "Both factors are zeros. Each adds a rising asymptote after the corner."
        },
        {
          "label": "Its magnitude stays the same and phase changes from \\(+45^\\circ\\) to \\(-45^\\circ\\).",
          "feedback": "The two complex values are reflections across the real axis."
        },
        {
          "label": "It adds \\(180^\\circ\\) of phase at every frequency.",
          "feedback": "The constant term stays positive. At zero frequency both phases are zero."
        }
      ],
      "answer": 1,
      "hints": [
        [
          "Concept",
          "Compare the lengths and angles of the two complex numbers."
        ],
        [
          "Setup",
          "Substitute \\(s=j5\\) to obtain \\(1+j\\) and \\(1-j\\)."
        ]
      ],
      "solution": [
        "Both lengths equal \\(\\sqrt{1^2+1^2}=\\sqrt2\\). Their real parts are positive, so their angles are \\(\\arctan(1)=45^\\circ\\) and \\(\\arctan(-1)=-45^\\circ\\). The net phase change is \\(-90^\\circ\\)."
      ]
    },
    {
      "prompt": "A stable plant has \\(G(s)=12/(s^2+2s+8)\\). For input \\(\\sin(4t)\\), find the signed steady-state output phase relative to the input, between \\(-180^\\circ\\) and \\(180^\\circ\\).",
      "unit": "\\({}^\\circ\\)",
      "answer": -135,
      "tolerance": 0.1,
      "feedback": "The denominator lies in quadrant II. Division reverses its angle.",
      "mistakes": [
        {
          "value": 45,
          "feedback": "A one-argument arctangent lost the quadrant. The denominator has negative real part and positive imaginary part."
        },
        {
          "value": 135,
          "feedback": "That is the denominator phase. Subtract it from the numerator phase."
        },
        {
          "value": -45,
          "feedback": "Check the sign of the real part after squaring the imaginary frequency."
        }
      ],
      "tryAgain": "Use the real and imaginary parts separately to determine the quadrant.",
      "hints": [
        [
          "Concept",
          "Evaluate the transfer function at the input angular frequency."
        ],
        [
          "Formula",
          "For \\(G=N/D\\), \\(\\angle G=\\angle N-\\angle D\\)."
        ],
        [
          "Setup",
          "\\(D(j4)=-16+j8+8=-8+j8\\). Use \\(\\operatorname{atan2}(8,-8)\\)."
        ]
      ],
      "solution": [
        "The numerator is positive real. The denominator points left and up at \\(180^\\circ-45^\\circ=135^\\circ\\).",
        "Hence \\(\\angle G=0^\\circ-135^\\circ=-135^\\circ\\). Equivalently \\(G(j4)=-0.75-0.75j\\), in quadrant III.",
        "Both real and imaginary parts are negative. On the requested phase interval the angle must lie between \\(-180^\\circ\\) and \\(-90^\\circ\\)."
      ]
    },
    {
      "prompt": "A stable filter has gain \\(-6.0206\\,\\mathrm{dB}\\) and phase \\(-45^\\circ\\) at \\(12\\,\\mathrm{rad/s}\\). The desired output is \\(3\\sin(12t)\\,\\mathrm V\\). What input peak amplitude is required?",
      "unit": "\\(\\mathrm V\\)",
      "answer": 6,
      "tolerance": 0.01,
      "feedback": "The filter halves the amplitude, so the input must be twice the desired output.",
      "mistakes": [
        {
          "value": 1.5,
          "feedback": "That is what a 3 V input would produce. Here the specified quantity is the output."
        },
        {
          "value": 0.5,
          "feedback": "That is the linear gain. Divide the desired output by it."
        },
        {
          "value": 12,
          "feedback": "Voltage amplitude ratios use 20 times the base-ten logarithm. The factor 10 applies to power ratios."
        }
      ],
      "tryAgain": "Convert decibels to a positive linear amplitude ratio, then solve for the input.",
      "hints": [
        [
          "Concept",
          "Negative dB indicates attenuation. The input must exceed 3 V."
        ],
        [
          "Formula",
          "If \\(M_{\\rm dB}=20\\log_{10}M\\), then \\(M=10^{M_{\\rm dB}/20}\\)."
        ],
        [
          "Setup",
          "Use \\(3=M A_{\\rm in}\\). The phase affects timing, independently of amplitude."
        ]
      ],
      "solution": [
        "The gain is \\(M=10^{-6.0206/20}\\approx0.50\\). Thus \\(A_{\\rm in}=3/0.50=6\\,\\mathrm V\\).",
        "To produce zero output phase the input must lead by \\(45^\\circ\\). Applying \\(6\\sin(12t+\\pi/4)\\) gives the required 3 V peak with zero net phase."
      ]
    }
  ],
  "E15": [
    {
      "prompt": "A machine on a spring and damper is driven by a moving base. The forcing frequency is four times the undamped natural frequency. What happens to the machine’s absolute displacement amplitude if the damping increases while base amplitude stays fixed?",
      "answer": 1,
      "options": [
        {
          "label": "It falls because damping dissipates more energy.",
          "feedback": "The damper also transmits base motion. Compare numerator and denominator in the displacement ratio."
        },
        {
          "label": "It rises because the damper couples the machine to the moving base.",
          "feedback": "Far above resonance the damper transmits additional motion even though it reduces the resonant peak."
        },
        {
          "label": "It stays fixed because only mass and stiffness matter.",
          "feedback": "Base velocity enters the damper force. Changing damping changes this forcing path."
        }
      ],
      "hints": [
        [
          "Concept",
          "A damper attached to the moving support transmits a force when the support moves relative to the machine."
        ],
        [
          "Setup",
          "With frequency ratio \\(r=4\\) and damping ratio \\(\\zeta\\), the squared displacement ratio is \\([1+(2\\zeta r)^2]/[225+(2\\zeta r)^2]\\)."
        ]
      ],
      "solution": [
        "The support excites both elements. For \\(r=4\\), the squared transmissibility is \\((1+u)/(225+u)\\), with \\(u=(8\\zeta)^2\\).",
        "Write this as \\(1-224/(225+u)\\). Raising \\(u\\) shrinks the subtracted term. More damping increases transmission here, despite helping near resonance."
      ]
    },
    {
      "prompt": "A road repeats every \\(4\\,\\mathrm m\\). A car travels at \\(36\\,\\mathrm{km/h}\\). Its suspension has an undamped natural angular frequency of \\(10\\,\\mathrm{rad/s}\\). What is the ratio of the road excitation frequency to the natural frequency?",
      "unit": "dimensionless",
      "answer": 1.5707963267948966,
      "tolerance": 0.004,
      "feedback": "Travel speed converts the road wavelength to a time period. The ratio then uses matching angular units.",
      "mistakes": [
        {
          "value": 0.25,
          "feedback": "The number of road cycles per second must be converted to radians per second."
        },
        {
          "value": 5.655,
          "feedback": "Convert kilometers per hour to meters per second first."
        },
        {
          "value": 15.708,
          "feedback": "That is the forcing angular frequency. Divide by the natural angular frequency."
        }
      ],
      "tryAgain": "Convert the travel speed, compute road cycles per second, and then form the angular frequency ratio.",
      "hints": [
        [
          "Concept",
          "Every four meters of travel gives one cycle."
        ],
        [
          "Formula",
          "For wavelength \\(\\lambda\\) and travel speed \\(v\\), \\(f=v/\\lambda\\) and \\(r=2\\pi f/\\omega_n\\)."
        ],
        [
          "Setup",
          "The speed is \\(36/3.6=10\\,\\mathrm{m/s}\\)."
        ]
      ],
      "solution": [
        "The car crosses \\(10/4=2.5\\) wavelengths each second. Therefore \\(\\Omega=2\\pi(2.5)=5\\pi\\,\\mathrm{rad/s}\\).",
        "The ratio is \\(r=5\\pi/10\\approx1.571\\). For a linear, viscously damped base-excited mass, \\(r>\\sqrt2\\) places the absolute displacement ratio below one."
      ]
    },
    {
      "prompt": "An eccentric mass of \\(50\\,\\mathrm g\\) turns at \\(1200\\,\\mathrm{rpm}\\) with a \\(5\\,\\mathrm{mm}\\) offset from the shaft. Find the peak horizontal exciting force on the housing from this unbalance.",
      "unit": "\\(\\mathrm N\\)",
      "answer": 3.947841760435743,
      "tolerance": 0.005,
      "feedback": "The force grows with the square of angular speed.",
      "mistakes": [
        {
          "value": 0.1,
          "feedback": "Twenty cycles per second still needs conversion to angular speed before squaring."
        },
        {
          "value": 360,
          "feedback": "The speed is in revolutions per minute. Convert to radians per second."
        },
        {
          "value": 3947.84,
          "feedback": "One of the mass or length conversions is missing. Use kilograms and meters."
        }
      ],
      "tryAgain": "Find the angular speed, then multiply the centripetal acceleration amplitude by the eccentric mass.",
      "hints": [
        [
          "Concept",
          "Projecting a rotating force onto the horizontal direction produces a sinusoid with that same peak magnitude."
        ],
        [
          "Formula",
          "For eccentricity \\(e\\) and eccentric mass \\(m_e\\), \\(F_0=m_e e\\Omega^2\\)."
        ],
        [
          "Setup",
          "Use \\(0.050\\,\\mathrm{kg}\\), \\(0.005\\,\\mathrm m\\), and \\(\\Omega=2\\pi(1200/60)\\)."
        ]
      ],
      "solution": [
        "The shaft spins at 20 revolutions per second, so \\(\\Omega=40\\pi\\,\\mathrm{rad/s}\\).",
        "The peak force is \\(0.050(0.005)(40\\pi)^2=3.948\\,\\mathrm N\\). Doubling the speed would quadruple this excitation. Predicting the force transmitted to the floor requires the support dynamics too."
      ]
    }
  ],
  "E16": [
    {
      "prompt": "Two equal masses each have an identical spring to ground and share a coupling spring. In the undamped mode where both masses move equally in the same direction, what happens if only the coupling stiffness is doubled?",
      "options": [
        {
          "label": "The mode frequency stays the same.",
          "feedback": "The coupling spring never changes length in this mode."
        },
        {
          "label": "The mode frequency doubles.",
          "feedback": "The coupling spring contributes no restoring force when both displacements are equal."
        },
        {
          "label": "The mode disappears.",
          "feedback": "Equal motion still satisfies both mass balances, even with a stiffer coupling."
        }
      ],
      "answer": 0,
      "hints": [
        [
          "Concept",
          "Watch the distance between the masses during the motion."
        ],
        [
          "Formula",
          "The coupling force on mass 1 is \\(k_c(x_2-x_1)\\)."
        ]
      ],
      "solution": [
        "Set \\(x_1=x_2=x\\). The coupling term vanishes, leaving \\(m\\ddot x+kx=0\\) on each mass. The in-phase frequency \\(\\sqrt{k/m}\\) depends only on the ground spring and mass."
      ]
    },
    {
      "prompt": "A machine is excited at \\(5\\,\\mathrm{Hz}\\). An undamped absorber mass of \\(0.50\\,\\mathrm{kg}\\) attaches to it by a spring. What spring stiffness places a zero of the machine’s displacement response at the forcing frequency?",
      "unit": "\\(\\mathrm{N/m}\\)",
      "answer": 493.4802200544679,
      "tolerance": 0.51,
      "feedback": "The absorber is tuned to the forcing angular frequency.",
      "mistakes": [
        {
          "value": 12.5,
          "feedback": "Convert cycles per second to radians per second before squaring."
        },
        {
          "value": 1973.92,
          "feedback": "Multiply the squared angular frequency by the absorber mass."
        }
      ],
      "tryAgain": "Set the natural frequency of the absorber with its base held fixed equal to the forcing frequency.",
      "hints": [
        [
          "Concept",
          "At the ideal response zero the primary mass stays still while the absorber moves."
        ],
        [
          "Formula",
          "\\(\\sqrt{k_a/m_a}=2\\pi f\\)."
        ],
        [
          "Setup",
          "Use \\(\\omega=10\\pi\\,\\mathrm{rad/s}\\) and \\(m_a=0.50\\,\\mathrm{kg}\\)."
        ]
      ],
      "solution": [
        "With primary amplitude zero, the absorber equation becomes \\((k_a-m_a\\omega^2)X_a=0\\). A moving absorber requires the coefficient to vanish.",
        "\\[k_a=0.50(10\\pi)^2\\approx493.48\\,\\mathrm{N/m}.\\]",
        "As a units check, \\(\\mathrm{kg/s^2}=\\mathrm{N/m}\\). Tuning cancels steady primary motion at this one frequency. A transient or a different frequency can still move the primary mass."
      ]
    },
    {
      "prompt": "Two identical \\(2\\,\\mathrm{kg}\\) carts each have a \\(100\\,\\mathrm{N/m}\\) spring to ground. Between them is one \\(50\\,\\mathrm{N/m}\\) coupling spring. In the undamped mode where the carts move equal distances in opposite directions, find the natural angular frequency.",
      "unit": "\\(\\mathrm{rad/s}\\)",
      "answer": 10,
      "tolerance": 0.01,
      "feedback": "The coupling spring stretches by twice the displacement of either cart.",
      "mistakes": [
        {
          "value": 7.0710678118654755,
          "feedback": "That is the equal-motion mode, where the coupling spring does not stretch."
        },
        {
          "value": 8.660254037844387,
          "feedback": "Include the motion of the other end of the coupling spring. Its extension is twice the one-cart displacement."
        },
        {
          "value": 100,
          "feedback": "This is the square of angular frequency. Take the positive square root."
        }
      ],
      "tryAgain": "Write the first cart’s force law and substitute equal and opposite displacements.",
      "hints": [
        [
          "Concept",
          "Let the rightward displacement of cart 1 be positive. What is the displacement of cart 2?"
        ],
        [
          "Formula",
          "\\(m\\ddot x_1=-kx_1+k_c(x_2-x_1)\\)."
        ],
        [
          "Setup",
          "Substitute \\(x_2=-x_1\\). The coupling force on the first cart is \\(-2k_c x_1\\)."
        ]
      ],
      "solution": [
        "With opposite motion, \\(x_2-x_1=-2x_1\\). Thus \\(m\\ddot x_1+(k+2k_c)x_1=0\\).",
        "The angular frequency is \\(\\sqrt{[100+2(50)]/2}=10\\,\\mathrm{rad/s}\\). This exceeds the equal-motion frequency \\(\\sqrt{100/2}\\approx7.07\\,\\mathrm{rad/s}\\), as the extra restoring force suggests."
      ],
      "diagram": {
        "rows": [
          [
            "Fixed wall",
            "100 N/m",
            "Cart 1"
          ],
          [
            "Cart 1",
            "50 N/m",
            "Cart 2"
          ],
          [
            "Cart 2",
            "100 N/m",
            "Fixed wall"
          ]
        ],
        "caption": "The middle spring sees motion of both ends."
      }
    }
  ],
  "E17": [
    {
      "prompt": "The comparator error is \\(e=r-2y\\). A stable loop with integral control drives that error to zero for a constant reference \\(r=6\\). What output does the sensor arrangement imply?",
      "options": [
        {
          "label": "\\(y=6\\)",
          "feedback": "That would require a unity sensor. Here the comparator sees twice the output."
        },
        {
          "label": "\\(y=12\\)",
          "feedback": "The sensor gain multiplies the output on the return path. Solve for the physical output by dividing."
        },
        {
          "label": "\\(y=3\\)",
          "feedback": "The sensor doubles the output before comparison with the reference."
        }
      ],
      "answer": 2,
      "hints": [
        [
          "Concept",
          "Identify the quantity that must equal the reference."
        ],
        [
          "Setup",
          "Set the comparator equation to \\(0=6-2y_\\infty\\)."
        ]
      ],
      "solution": [
        "At zero comparator error, \\(2y_\\infty=6\\), giving \\(y_\\infty=3\\). The physical difference \\(r-y_\\infty=3\\) persists because the measured value is scaled."
      ]
    },
    {
      "prompt": "A stable negative-feedback loop obeys \\(E=R-0.5Y\\) and \\(Y=G E\\), with \\(G(s)=6/(s+2)\\). Starting from rest, what is the final output for a step of height 4? All signals are dimensionless.",
      "unit": "dimensionless",
      "answer": 4.8,
      "tolerance": 0.005,
      "feedback": "The sensor returns half the output, so the output can exceed the reference.",
      "mistakes": [
        {
          "value": 1.2,
          "feedback": "That is the closed-loop DC gain. Apply the step height."
        },
        {
          "value": 3,
          "feedback": "This would be the final output with a unity sensor. Keep the sensor gain in the return path."
        },
        {
          "value": 12,
          "feedback": "That is the open-loop response. Account for the subtracted signal."
        }
      ],
      "tryAgain": "Substitute the comparator equation into the plant and collect the output terms.",
      "hints": [
        [
          "Concept",
          "The return signal changes as the output grows."
        ],
        [
          "Formula",
          "For sensor gain \\(H\\), \\(Y/R=G/(1+GH)\\)."
        ],
        [
          "Setup",
          "At DC use \\(G(0)=3\\) and \\(H=0.5\\), then multiply the ratio by 4."
        ]
      ],
      "solution": [
        "Substitute \\(E\\) and clear the denominator.\\[\\begin{aligned}(s+2)Y&=6(R-0.5Y),\\\\(s+5)Y&=6R.\\end{aligned}\\]",
        "The pole at \\(-5\\) is stable. With \\(R=4/s\\), \\(y_\\infty=\\lim_{s\\to0}sY=24/5=4.8\\).",
        "Check the summing junction. The remaining input is \\(4-0.5(4.8)=1.6\\). The plant multiplies it by 3, giving 4.8 again."
      ]
    },
    {
      "prompt": "In a stable negative-feedback loop all quantities are normalized. The controller gain is 3. A disturbance \\(D\\) adds to the controller output just before the plant \\(P(s)=2/(s+1)\\). A unity sensor feeds back the output. With zero reference, find the final output for a positive disturbance step of height 7.",
      "unit": "dimensionless",
      "answer": 2,
      "tolerance": 0.005,
      "feedback": "The disturbance acts through the plant. The loop reduces the open-loop response by a factor of seven.",
      "mistakes": [
        {
          "value": 6,
          "feedback": "The disturbance enters after the controller. Its direct path skips the controller gain."
        },
        {
          "value": 14,
          "feedback": "That is the open-loop result. The measured output produces a correcting command."
        },
        {
          "value": -2,
          "feedback": "The disturbance adds at the plant input. The controller opposes the resulting positive output."
        }
      ],
      "tryAgain": "Write the plant input as the sum of the controller command and the disturbance.",
      "hints": [
        [
          "Concept",
          "When the reference is zero, the controller output is minus three times the measured output."
        ],
        [
          "Formula",
          "Write \\(Y=P(-3Y+D)\\)."
        ],
        [
          "Setup",
          "Collect \\(Y\\) to obtain \\(Y/D=P/(1+3P)\\)."
        ]
      ],
      "solution": [
        "Expanding gives \\((1+3P)Y=PD\\). Substitution yields \\[Y/D=\\frac{2}{s+1+6}=\\frac{2}{s+7}.\\]",
        "The closed-loop pole is negative. A step of height 7 gives \\(y_\\infty=(2/7)7=2\\). At this output the controller contributes \\(-6\\), leaving a plant input of \\(7-6=1\\)."
      ],
      "diagram": {
        "rows": [
          [
            "Zero command",
            "Subtract output",
            "Error"
          ],
          [
            "Error",
            "Gain 3",
            "Control"
          ],
          [
            "Control",
            "Add disturbance",
            "Plant input"
          ]
        ],
        "caption": "The disturbance joins the signal downstream of the gain."
      }
    }
  ],
  "E18": [
    {
      "prompt": "A characteristic polynomial factors as \\((s+4)(s^2+9)\\). How does an unforced response behave for generic initial conditions?",
      "options": [
        {
          "label": "Every term decays to zero.",
          "feedback": "The negative real pole decays, but the imaginary pair has zero real part."
        },
        {
          "label": "A bounded \\(3\\,\\mathrm{rad/s}\\) oscillation persists.",
          "feedback": "The simple imaginary pair gives a constant-amplitude oscillation."
        },
        {
          "label": "It grows exponentially.",
          "feedback": "Exponential growth requires a pole with positive real part."
        }
      ],
      "answer": 1,
      "hints": [
        [
          "Concept",
          "Separate growth or decay from oscillation frequency."
        ],
        [
          "Setup",
          "Solve \\(s+4=0\\) and \\(s^2=-9\\) separately."
        ]
      ],
      "solution": [
        "The roots are \\(-4\\) and \\(\\pm3j\\). The response has terms \\(Ae^{-4t}+B\\cos(3t)+C\\sin(3t)\\). The exponential dies out. The remaining motion is bounded but fails the asymptotic stability test.",
        "A sustained input at this same frequency can produce a growing resonant response. Bounded free motion and bounded response to every bounded input are different tests."
      ]
    },
    {
      "prompt": "A closed loop has characteristic polynomial \\(s^3+4s^2+5s+(2+K)\\), with dimensionless \\(K\\ge0\\). At what gain does it first reach the stability boundary as gain increases?",
      "unit": "dimensionless",
      "answer": 18,
      "tolerance": 0.001,
      "feedback": "The boundary has an imaginary pole pair. Strict stability requires a gain below this value.",
      "mistakes": [
        {
          "value": 20,
          "feedback": "The constant coefficient is 2 plus the gain. Subtract the existing 2."
        },
        {
          "value": -2,
          "feedback": "This would put a pole at the origin for negative gain. Increase the gain from zero."
        }
      ],
      "tryAgain": "Find when the entry in the linear-power row of the Routh array reaches zero.",
      "hints": [
        [
          "Concept",
          "Positive coefficients alone do not establish stability of a cubic."
        ],
        [
          "Formula",
          "For \\(s^3+as^2+bs+c\\) with positive coefficients, strict stability requires \\(ab>c\\)."
        ],
        [
          "Setup",
          "At the boundary set \\(4(5)=2+K\\)."
        ]
      ],
      "solution": [
        "The first column of the Routh array is\\[1,\\quad4,\\quad\\frac{20-(2+K)}4,\\quad2+K.\\]The third entry reaches zero at \\(K=18\\).",
        "At that gain the polynomial is \\((s+4)(s^2+5)\\). Its roots include \\(\\pm j\\sqrt5\\), so the strict range is \\(0\\le K<18\\)."
      ]
    },
    {
      "prompt": "A proposed controller gives the characteristic polynomial \\(s^3+2s^2+3s+12\\). How many roots have positive real part?",
      "unit": "roots",
      "answer": 2,
      "tolerance": 1e-06,
      "feedback": "Two changes of sign in the first Routh column imply two right-half-plane roots.",
      "mistakes": [
        {
          "value": 0,
          "feedback": "All coefficients are positive, but a cubic requires another test."
        },
        {
          "value": 1,
          "feedback": "Count the change back to a positive entry at the bottom as well."
        },
        {
          "value": 3,
          "feedback": "Count neighboring sign changes in the first column. The first two entries have the same sign."
        }
      ],
      "tryAgain": "Write all four first-column entries in descending powers of s.",
      "hints": [
        [
          "Concept",
          "Routh counts unstable roots without locating them individually."
        ],
        [
          "Formula",
          "For \\(s^3+as^2+bs+c\\), the first column is \\(1,a,(ab-c)/a,c\\)."
        ],
        [
          "Setup",
          "The third entry is \\((2\\cdot3-12)/2\\)."
        ]
      ],
      "solution": [
        "For this cubic the first column is \\(1,\\ 2,\\ -3,\\ 12\\). There is one change from 2 to \\(-3\\) and a second from \\(-3\\) to 12.",
        "Two roots lie in the right half-plane. A positive real value of \\(s\\) makes every term positive, so neither root is positive real. They form a complex conjugate pair."
      ]
    }
  ],
  "E19": [
    {
      "prompt": "A speed controller holds a motor at its target under a constant opposing load. The steady speed error is zero. Which term in an ideal PID acting on error can still supply a constant nonzero torque?",
      "options": [
        {
          "label": "Proportional",
          "feedback": "Proportional torque vanishes when the current error is zero."
        },
        {
          "label": "Integral",
          "feedback": "Accumulated error can retain the command needed to balance the load."
        },
        {
          "label": "Derivative",
          "feedback": "At steady speed the error is constant, so its derivative vanishes."
        }
      ],
      "answer": 1,
      "hints": [
        [
          "Concept",
          "Which controller term has memory?"
        ],
        [
          "Setup",
          "Let \\(\\dot z=e\\). When \\(e=0\\), what can you say about \\(z\\) itself?"
        ]
      ],
      "solution": [
        "The command is \\(K_Pe+K_Iz+K_D\\dot e\\), with \\(z\\) the accumulated error. At steady tracking \\(e=\\dot e=0\\), while \\(z\\) holds its last value. The term \\(K_Iz\\) supplies the balancing torque."
      ]
    },
    {
      "prompt": "A rotary plant satisfies \\(2\\ddot\\theta+3\\dot\\theta=T\\) in SI units. Apply \\(T=18(r-\\theta)-K_D\\dot\\theta\\), where \\(r\\) is the target angle. Which derivative gain gives critical damping?",
      "unit": "\\(\\mathrm{N\\,m\\,s/rad}\\)",
      "answer": 9,
      "tolerance": 0.01,
      "feedback": "The controller supplies the difference between the required damping and the existing damping.",
      "mistakes": [
        {
          "value": 12,
          "feedback": "That is the total damping required. The plant already provides 3."
        },
        {
          "value": 3,
          "feedback": "Match the coefficient after dividing the entire equation by the inertia."
        }
      ],
      "tryAgain": "Collect the velocity terms on the left before matching the characteristic polynomial.",
      "hints": [
        [
          "Concept",
          "Critical damping means a repeated negative real pole."
        ],
        [
          "Formula",
          "For inertia \\(I\\) and stiffness \\(k\\), the critical damping is \\(2\\sqrt{Ik}\\)."
        ],
        [
          "Setup",
          "Here \\(3+K_D=2\\sqrt{2(18)}\\)."
        ]
      ],
      "solution": [
        "Collect the feedback terms.\\[2\\ddot\\theta+(3+K_D)\\dot\\theta+18\\theta=18r.\\]Set \\(r=0\\) for the natural motion and try \\(\\theta=e^{st}\\). Divide out \\(2e^{st}\\) to obtain \\(s^2+[(3+K_D)/2]s+9=0\\).",
        "Match \\((s+3)^2=s^2+6s+9\\). Then \\(3+K_D=12\\), giving \\(K_D=9\\,\\mathrm{N\\,m\\,s/rad}\\).",
        "The repeated pole is \\(-3\\,\\mathrm{s^{-1}}\\), so the free response decays without oscillating."
      ]
    },
    {
      "prompt": "A normalized speed plant \\(P(s)=1/(2s+4)\\) uses unity negative feedback and PI control \\(C(s)=K_P+K_I/s\\). The two desired closed-loop poles are both at \\(-3\\,\\mathrm{s^{-1}}\\). What integral gain is required?",
      "unit": "normalized gain",
      "answer": 18,
      "tolerance": 0.005,
      "feedback": "The constant coefficient contains the integral gain. Match the leading coefficient before comparing it.",
      "mistakes": [
        {
          "value": 9,
          "feedback": "The target monic polynomial must be scaled to match the plant’s leading coefficient of two."
        },
        {
          "value": 8,
          "feedback": "That is the proportional gain, obtained from the coefficient of s."
        },
        {
          "value": 12,
          "feedback": "That is the desired total coefficient of s. The integral gain enters the constant term."
        }
      ],
      "tryAgain": "Form the characteristic equation, clear the integrator and match coefficients.",
      "hints": [
        [
          "Concept",
          "A repeated pole gives a squared linear factor."
        ],
        [
          "Formula",
          "For unity negative feedback use \\(1+CP=0\\)."
        ],
        [
          "Setup",
          "Compare \\(2s^2+(4+K_P)s+K_I\\) against \\(2(s+3)^2\\)."
        ]
      ],
      "solution": [
        "Multiply \\(1+(K_Ps+K_I)/[s(2s+4)]=0\\) by \\(s(2s+4)\\). The resulting polynomial is \\(2s^2+(4+K_P)s+K_I\\).",
        "Expand \\(2(s+3)^2=2s^2+12s+18\\). Hence \\(K_I=18\\) and \\(K_P=12-4=8\\).",
        "The reference transfer numerator is \\(8s+18\\). Its zero at \\(-2.25\\) matters for the step shape even though the poles coincide."
      ]
    }
  ],
  "E20": [
    {
      "prompt": "A stable unity-feedback loop with integral control tracks a constant speed command against a constant opposing load. No actuator saturates. The speed error has settled to zero. What now holds up the load?",
      "answer": 0,
      "options": [
        {
          "label": "The integral state can hold a constant command.",
          "feedback": "A zero integrator input stops further change while preserving the stored value."
        },
        {
          "label": "The proportional term supplies a constant command.",
          "feedback": "A proportional term acting on zero error produces zero."
        },
        {
          "label": "The speed must drift because all controller states immediately reset.",
          "feedback": "An integrator with zero input retains its current value until a reset or further error."
        }
      ],
      "hints": [
        [
          "Concept",
          "Distinguish a state from its rate of change."
        ],
        [
          "Setup",
          "If \\(\\dot z=e\\), what does \\(e=0\\) imply about \\(z\\)?"
        ]
      ],
      "solution": [
        "At zero error, \\(\\dot z=0\\). The value of \\(z\\) can be nonzero because it accumulated the earlier speed error.",
        "The command \\(K_I z\\) then supplies a constant balancing effort. This conclusion requires a stable unsaturated operating point."
      ]
    },
    {
      "prompt": "A stable unity negative-feedback position loop has \\(L(s)=12/[s(s+3)]\\) in SI units. Its reference is a ramp \\(r(t)=2t\\) metres for \\(t\\ge0\\). Find the final tracking error \\(r-y\\).",
      "unit": "\\(\\mathrm m\\)",
      "answer": 0.5,
      "tolerance": 0.001,
      "feedback": "A single loop integrator leaves a finite offset for a ramp.",
      "mistakes": [
        {
          "value": 0,
          "feedback": "One integrator removes step error. This reference keeps moving."
        },
        {
          "value": 0.25,
          "feedback": "That is the unit-ramp result. The given ramp has slope 2."
        },
        {
          "value": 4,
          "feedback": "That is the velocity error constant. Divide reference speed by it."
        }
      ],
      "tryAgain": "Use the ramp slope and the velocity error constant, or apply the final-value theorem to the error.",
      "hints": [
        [
          "Concept",
          "The output eventually moves at the commanded speed with a fixed position lag."
        ],
        [
          "Formula",
          "\\(K_v=\\lim_{s\\to0}sL(s)\\) and \\(e_\\infty=\\dot r/K_v\\) for a constant-slope ramp."
        ],
        [
          "Setup",
          "Cancel \\(s\\) before substituting zero into \\(12/(s+3)\\)."
        ]
      ],
      "solution": [
        "The ramp transforms to \\(R=2/s^2\\). With unity feedback, \\(E=R/(1+L)\\).",
        "\\[\\begin{aligned}e_\\infty&=\\lim_{s\\to0}sE(s)\\\\&=\\lim_{s\\to0}\\frac{2(s+3)}{s(s+3)+12}\\\\&=\\frac{6}{12}=0.50\\,\\mathrm m.\\end{aligned}\\]",
        "Check the closed-loop denominator \\(s^2+3s+12\\). Its roots have real part \\(-1.5\\), so the error settles even though the reference keeps growing."
      ]
    },
    {
      "prompt": "At \\(4\\,\\mathrm{rad/s}\\), the loop gain in a stable unity negative-feedback system is \\(L(j4)=-1+2j\\). The reference is \\(6\\sin(4t)\\,\\mathrm{mm}\\) and there is no disturbance. What is the peak amplitude of the steady tracking error?",
      "unit": "\\(\\mathrm{mm}\\)",
      "answer": 3,
      "tolerance": 0.005,
      "feedback": "The error gain is the reciprocal of the magnitude of one plus the complex loop gain.",
      "mistakes": [
        {
          "value": 2.6832815729997477,
          "feedback": "Dividing by the loop magnitude alone omits the one from the error equation."
        },
        {
          "value": 1.8541019662496845,
          "feedback": "Add one to the complex number before taking its magnitude."
        },
        {
          "value": 0,
          "feedback": "A sinusoid probes the loop at its own frequency. A zero DC error need not eliminate this oscillation."
        }
      ],
      "tryAgain": "Write output as loop gain times error, then substitute in the comparator equation.",
      "hints": [
        [
          "Concept",
          "The requested signal is the difference between command and output."
        ],
        [
          "Formula",
          "Use \\(E=R-Y\\) and \\(Y=LE\\), so \\(E/R=1/(1+L)\\)."
        ],
        [
          "Setup",
          "At this frequency \\(1+L=1-1+2j=2j\\)."
        ]
      ],
      "solution": [
        "The complex error ratio is \\(E/R=1/(2j)=-j/2\\). Its magnitude is \\(1/2\\), so the error amplitude is \\(6/2=3\\,\\mathrm{mm}\\).",
        "The negative imaginary ratio adds a \\(90^\\circ\\) lag. The error is a persistent oscillation, so a constant final-value calculation would miss the quantity being asked for."
      ]
    }
  ],
  "E21": [
    {
      "prompt": "A rotor starts at \\(2\\,\\mathrm{rad/s}\\) and obeys \\(3\\dot\\omega+6\\omega=T(t)\\) in SI units. At time zero the drive switches to \\(18\\,\\mathrm{N\\,m}\\) and stays there. Which transformed equation follows from the derivative and step rows of a formula sheet, with \\(\\Omega=\\mathcal L\\{\\omega\\}\\)?",
      "answer": 1,
      "options": [
        {
          "label": "\\((3s+6)\\Omega=18+6\\)",
          "feedback": "The drive is a sustained torque. A constant in the transform domain would represent an impulse."
        },
        {
          "label": "\\((3s+6)\\Omega=18/s+6\\)",
          "feedback": "The drive step contributes 18 divided by s. Initial speed enters through the derivative, multiplied by inertia."
        },
        {
          "label": "\\((3s+6)\\Omega=18/s+2\\)",
          "feedback": "The inertia multiplies the entire derivative transform, including the initial speed."
        }
      ],
      "hints": [
        [
          "Concept",
          "Mark the physical input and the starting state separately."
        ],
        [
          "Setup",
          "Use \\(\\mathcal L\\{\\dot\\omega\\}=s\\Omega-\\omega(0^-)\\) and \\(\\mathcal L\\{u(t)\\}=1/s\\)."
        ]
      ],
      "solution": [
        "Write \\(T(t)=18u(t)\\) for the drive from zero onward. The transformed equation is \\(3(s\\Omega-2)+6\\Omega=18/s\\).",
        "Expand and move \\(-6\\) to the right to obtain \\((3s+6)\\Omega=18/s+6\\). The initial speed is retained even though the applied torque is a finite step."
      ]
    },
    {
      "prompt": "A shaft starts at \\(2\\,\\mathrm{rad/s}\\). With a constant \\(18\\,\\mathrm{N\\,m}\\) applied from zero onward, it obeys \\(3\\dot\\omega+6\\omega=18\\) in SI units. Find the signed speed at \\(0.50\\,\\mathrm s\\).",
      "unit": "\\(\\mathrm{rad/s}\\)",
      "answer": 2.6321205588285577,
      "tolerance": 0.003,
      "feedback": "The speed climbs from 2 toward 3 rad/s. One time constant leaves a gap of one over e.",
      "mistakes": [
        {
          "value": 1.896361676485673,
          "feedback": "This would be the speed from rest. Retain the original speed through the derivative transform."
        },
        {
          "value": 3,
          "feedback": "This is the long-run balance. Some of the starting gap remains."
        },
        {
          "value": 3.3678794411714423,
          "feedback": "The initial speed is below equilibrium. Subtract the remaining gap."
        }
      ],
      "tryAgain": "Use the derivative row and the step row independently, then invert two simple fractions.",
      "hints": [
        [
          "Concept",
          "A finite torque cannot jump the speed. Test any candidate at zero."
        ],
        [
          "Formula",
          "\\((3s+6)\\Omega=18/s+6\\). Divide by three and combine the right side over a common denominator."
        ],
        [
          "Setup",
          "Write \\(\\Omega=(2s+6)/[s(s+2)]=A/s+B/(s+2)\\)."
        ]
      ],
      "solution": [
        "After clearing denominators, \\(2s+6=A(s+2)+Bs\\). At zero, \\(6=2A\\) gives \\(A=3\\). At \\(-2\\), \\(2=-2B\\) gives \\(B=-1\\).",
        "Invert to get \\(\\omega(t)=3-e^{-2t}\\). At half a second this is \\(3-e^{-1}\\approx2.632\\,\\mathrm{rad/s}\\).",
        "Check both limits. The initial speed is \\(3-1=2\\), and at 3 rad/s the drag torque \\(6(3)\\) balances the full drive."
      ]
    },
    {
      "prompt": "A different flywheel has inertia \\(2\\,\\mathrm{kg\\,m^2}\\), drag coefficient \\(4\\,\\mathrm{N\\,m\\,s/rad}\\) and initial speed \\(3\\,\\mathrm{rad/s}\\). The drive is switched off. A brief braking impulse of \\(-2\\,\\mathrm{N\\,m\\,s}\\) acts at the switch. Find its speed \\(0.50\\,\\mathrm s\\) later.",
      "unit": "\\(\\mathrm{rad/s}\\)",
      "answer": 0.7357588823428847,
      "tolerance": 0.003,
      "feedback": "The impulse changes speed instantly. The bearing then removes angular momentum continuously.",
      "mistakes": [
        {
          "value": 1.103638323514327,
          "feedback": "Include the initial change from the braking impulse."
        },
        {
          "value": 1.4715177646857693,
          "feedback": "The braking impulse subtracts angular momentum."
        },
        {
          "value": 2,
          "feedback": "This is the speed immediately after braking. The bearing then dissipates energy for half a second."
        }
      ],
      "tryAgain": "Read the impulse row for the instantaneous event, then apply free decay to the new state.",
      "hints": [
        [
          "Concept",
          "The braking impulse has units of angular momentum. The subsequent drive is zero."
        ],
        [
          "Formula",
          "\\(J[\\omega(0^+)-\\omega(0^-)]=\\int T\\,dt\\)."
        ],
        [
          "Setup",
          "After the impulse use \\(\\omega(t)=\\omega(0^+)e^{-bt/J}\\)."
        ]
      ],
      "solution": [
        "The jump law gives \\(2[\\omega(0^+)-3]=-2\\), so \\(\\omega(0^+)=2\\,\\mathrm{rad/s}\\).",
        "Then \\(2\\dot\\omega+4\\omega=0\\), so \\(\\omega(0.50)=2e^{-1}\\approx0.736\\,\\mathrm{rad/s}\\).",
        "The unilateral transform confirms it. \\(2(s\\Omega-3)+4\\Omega=-2\\), giving \\(\\Omega=2/(s+2)\\). The impulse appears as a constant in this equation."
      ]
    }
  ],
  "E22": [
    {
      "prompt": "A rigid vehicle body has identical front and rear springs at equal distances from its center of mass. From rest, both road inputs rise by the same amount at the same time. Which motion do they excite?",
      "options": [
        {
          "label": "Bounce only",
          "feedback": "Equal forces add vertically and cancel in the moment balance."
        },
        {
          "label": "Pitch only",
          "feedback": "A pitching moment requires an imbalance between the spring moments."
        },
        {
          "label": "Both bounce and pitch",
          "feedback": "Symmetry cancels the pitching moment throughout this motion."
        }
      ],
      "answer": 0,
      "hints": [
        [
          "Concept",
          "Draw the two upward spring forces on opposite sides of the center."
        ],
        [
          "Formula",
          "With equal arms \\(L\\), the moment is \\(L(F_{\\rm front}-F_{\\rm rear})\\)."
        ]
      ],
      "solution": [
        "Let \\(u_1\\) be rear road height, \\(u_2\\) front height, and take nose-up pitch as positive. For equal springs \\(k\\) and arms \\(L\\), the bounce forcing is \\(k(u_1+u_2)\\) and the pitch forcing is \\(kL(u_2-u_1)\\). Equal inputs drive bounce while pitch stays zero from rest."
      ]
    },
    {
      "prompt": "A normalized plant \\(P=1/(s^2-1)\\) uses unity negative feedback with \\(C=8s+17\\) acting on the error. For a unit step from rest, find the signed steady error \\(e_\\infty=r_\\infty-y_\\infty\\).",
      "unit": "dimensionless",
      "answer": -0.0625,
      "tolerance": 0.00051,
      "feedback": "The output settles above the command, making the signed error negative.",
      "mistakes": [
        {
          "value": 0.0625,
          "feedback": "That is the magnitude. Compute reference minus output, keeping the sign."
        },
        {
          "value": 1.0625,
          "feedback": "That is the final output. Subtract it from the unit reference."
        },
        {
          "value": 0,
          "feedback": "Critical damping fixes the poles. Check the DC gain of the complete closed loop."
        }
      ],
      "tryAgain": "Form the closed loop before evaluating the DC gain. Keep the negative stiffness term.",
      "hints": [
        [
          "Concept",
          "A repeated stable pole controls decay. The numerator affects the final value."
        ],
        [
          "Formula",
          "\\(T=CP/(1+CP)\\) and \\(e_\\infty=1-T(0)\\) for this unit step."
        ],
        [
          "Setup",
          "Combine \\(s^2-1+8s+17=(s+4)^2\\). Keep \\(8s+17\\) in the numerator."
        ]
      ],
      "solution": [
        "The transfer function is\\[T(s)=\\frac{8s+17}{(s+4)^2}.\\]Both poles are at \\(-4\\), so the final-value theorem applies.",
        "For \\(Y=T/s\\), the output tends to \\(T(0)=17/16\\). Thus \\(e_\\infty=1-17/16=-1/16=-0.0625\\).",
        "Cross-check directly. At steady state \\(-y=17(1-y)\\), so \\(16y=17\\). The controller must maintain a negative error to offset the plant’s destabilizing term."
      ]
    },
    {
      "prompt": "A hydraulic actuator has displacement per inlet flow \\(G(s)=4/(s+2)\\) in mm/(L/s), with time in seconds. The pump delivers \\(3+2\\sin(2t)\\) liters per second. What is the maximum displacement in the settled periodic motion?",
      "unit": "\\(\\mathrm{mm}\\)",
      "answer": 8.82842712474619,
      "tolerance": 0.01,
      "feedback": "Add the steady offset and the oscillation amplitude. The phase sets when the peak occurs.",
      "mistakes": [
        {
          "value": 6,
          "feedback": "The DC term gives the mean position. Add the oscillation amplitude to get the maximum."
        },
        {
          "value": 2.8284271247461903,
          "feedback": "This is the oscillation amplitude about the mean. Include the constant flow."
        },
        {
          "value": 10,
          "feedback": "The DC gain applies only to the constant term. Evaluate the sinusoidal gain at 2 rad/s."
        }
      ],
      "tryAgain": "Separate the constant and fluctuating parts of the flow before using the transfer function.",
      "hints": [
        [
          "Concept",
          "The pole at negative two makes free motion decay."
        ],
        [
          "Formula",
          "Use \\(x_{\\max}=3G(0)+2|G(j2)|\\)."
        ],
        [
          "Setup",
          "The magnitude of \\(2+2j\\) is \\(\\sqrt8\\)."
        ]
      ],
      "solution": [
        "The DC gain is \\(4/2=2\\). A constant \\(3\\,\\mathrm{L/s}\\) therefore gives \\(6\\,\\mathrm{mm}\\).",
        "The harmonic gain is \\(4/(2+2j)=1-j\\), with magnitude \\(\\sqrt2\\) and phase \\(-45^\\circ\\). The sinusoidal displacement amplitude is \\(2\\sqrt2\\,\\mathrm{mm}\\).",
        "The maximum is \\(6+2\\sqrt2\\approx8.83\\,\\mathrm{mm}\\). The minimum is \\(6-2\\sqrt2\\approx3.17\\,\\mathrm{mm}\\), symmetric about the mean."
      ]
    }
  ]
};
