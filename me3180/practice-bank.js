// Original ME 3180 practice for the Rev D lectures. Hao Fang.
window.me3180PracticeQuestions = {
  "01": [
    {
      "prompt": "A strain gauge spans 25 mm on a uniform tensile specimen. A second gauge spans 50 mm in the same uniform region. What does the longer gauge measure under the same elastic load?",
      "options": [
        {
          "label": "The same extension and half the strain.",
          "feedback": "Equal strain means equal extension per unit length. A longer gauge contains more length to stretch."
        },
        {
          "label": "Twice the extension and the same strain.",
          "feedback": "Doubling the gauge length doubles the change in length while preserving their ratio."
        },
        {
          "label": "Twice the extension and twice the strain.",
          "feedback": "The strain calculation divides that longer extension by a gauge length that doubled too."
        }
      ],
      "answer": 1,
      "hints": [
        [
          "Concept",
          "Imagine two identical short gauges placed end to end."
        ],
        [
          "Setup",
          "Strain is \\(\\epsilon=\\Delta L/L\\). Both gauges see the same stress and modulus."
        ]
      ],
      "solution": [
        "Each 25 mm interval stretches by the same amount. The longer gauge covers two such intervals.",
        "If one interval gains \\(\\delta\\), the longer one gains \\(2\\delta\\). Their strains agree because \\(2\\delta/50=\\delta/25\\)."
      ]
    },
    {
      "prompt": "A tie rod carries 7.2 kN in tension over a uniform area of 90 mm². Taking tension as positive, find the signed normal stress.",
      "unit": "\\(\\mathrm{MPa}\\)",
      "answer": 80,
      "tolerance": 0.05,
      "feedback": "The positive sign denotes tension. One newton per square millimeter equals one megapascal.",
      "mistakes": [
        {
          "value": 0.08,
          "feedback": "Convert kilonewtons to newtons before using square millimeters."
        },
        {
          "value": -80,
          "feedback": "The rod is being stretched. Under this convention tensile stress is positive."
        },
        {
          "value": 80000000,
          "feedback": "That value is in pascals. Divide by a million for megapascals."
        }
      ],
      "tryAgain": "Check the load units and the tension sign.",
      "hints": [
        [
          "Concept",
          "Spread the axial force uniformly over the area of a cut perpendicular to the rod."
        ],
        [
          "Formula",
          "For a centered axial load \\(N\\), use \\[\\sigma=\\frac{N}{A}.\\]"
        ],
        [
          "Setup",
          "Enter \\(N=7200\\,\\mathrm N\\) and \\(A=90\\,\\mathrm{mm^2}\\)."
        ]
      ],
      "solution": [
        "Convert the tensile force to \\(+7200\\,\\mathrm N\\). The section stress is \\[\\sigma=\\frac{7200}{90}\\,\\mathrm{N/mm^2}=+80\\,\\mathrm{MPa}.\\]"
      ]
    }
  ],
  "02": [
    {
      "prompt": "A roller on a link touches a smooth vertical wall on its right. The wall pushes against the roller. What reaction belongs on the isolated link?",
      "options": [
        {
          "label": "An upward force.",
          "feedback": "That direction lies along the wall. A smooth wall supplies no tangential friction."
        },
        {
          "label": "A rightward force and a moment.",
          "feedback": "The wall can push the link away from itself. The rolling contact also leaves rotation free."
        },
        {
          "label": "A leftward force only.",
          "feedback": "The wall normal points left into the link. A smooth roller transmits no couple."
        }
      ],
      "answer": 2,
      "hints": [
        [
          "Concept",
          "Identify which movement the wall prevents."
        ],
        [
          "Setup",
          "Draw a line perpendicular to the wall through the roller center. Choose the direction that pushes the roller away."
        ]
      ],
      "solution": [
        "The wall prevents motion into its surface. It allows vertical sliding and free rotation. The only possible reaction in contact is horizontal, directed to the left."
      ]
    },
    {
      "prompt": "A weightless beam rests on a pin at A and a roller at B. One downward force acts at C. How large is the upward reaction at B?",
      "unit": "\\(\\mathrm{kN}\\)",
      "answer": 3,
      "tolerance": 0.005,
      "feedback": "The load is closer to A, so A carries the larger share.",
      "mistakes": [
        {
          "value": 6,
          "feedback": "That is the pin reaction at A. Taking moments about A leaves the reaction at B as the only unknown."
        },
        {
          "value": 4.5,
          "feedback": "Equal reactions require a centered load. C lies one third of the way from A to B."
        },
        {
          "value": -3,
          "feedback": "The moment of the reaction at B must oppose the downward load’s clockwise moment."
        }
      ],
      "tryAgain": "Measure both moment arms from A. Use the entire support spacing for the reaction.",
      "hints": [
        [
          "Concept",
          "Choosing A as the moment center removes both pin reactions."
        ],
        [
          "Formula",
          "With counterclockwise positive, \\[\\sum M_A=B_y L-Px_C=0.\\]"
        ],
        [
          "Setup",
          "Use \\(L=1.2\\,\\mathrm m\\), \\(x_C=0.4\\,\\mathrm m\\), and \\(P=9\\,\\mathrm{kN}\\)."
        ]
      ],
      "solution": [
        "The downward force creates a clockwise moment of \\(9(0.4)=3.6\\,\\mathrm{kN\\,m}\\). Balance it with the roller reaction.",
        "\\[B_y=\\frac{3.6}{1.2}=3\\,\\mathrm{kN}.\\]The remaining \\(6\\,\\mathrm{kN}\\) acts upward at A."
      ],
      "diagram": {
        "rows": [
          [
            "A · pin",
            "0.4 m →",
            "C · 9 kN ↓"
          ],
          [
            "C",
            "0.8 m →",
            "B · roller"
          ]
        ],
        "caption": "Distances are horizontal. C lies between the supports."
      }
    }
  ],
  "03": [
    {
      "prompt": "A solid circular shaft transmits a fixed torque. Its diameter doubles. How does the maximum torsional shear stress change?",
      "options": [
        {
          "label": "It falls to one eighth.",
          "feedback": "The polar second moment grows sixteenfold and the outer radius doubles."
        },
        {
          "label": "It falls to one sixteenth.",
          "feedback": "The polar second moment increases sixteenfold, but the stress is evaluated at a radius that also doubles."
        },
        {
          "label": "It falls to one quarter.",
          "feedback": "A diameter squared relationship would describe area. Torsion also depends on where the material lies."
        }
      ],
      "answer": 0,
      "hints": [
        [
          "Concept",
          "Compare both the outer radius and the polar second moment before and after the change."
        ],
        [
          "Setup",
          "Use \\(\\tau_{\\max}=Tc/J\\), with \\(c=d/2\\) and \\(J=\\pi d^4/32\\)."
        ]
      ],
      "solution": [
        "Combining the two section properties gives \\(\\tau_{\\max}=16T/(\\pi d^3)\\).",
        "The diameter doubles while the torque stays fixed. The stress ratio is \\(1/2^3=1/8\\)."
      ]
    },
    {
      "prompt": "A solid 10 mm pin connects a central plate to two outer lugs. A 6 kN load splits equally across the two shear planes. Find the average shear stress on either plane, to one decimal place.",
      "unit": "\\(\\mathrm{MPa}\\)",
      "answer": 38.1971863421,
      "tolerance": 0.06,
      "feedback": "Each plane carries 3 kN over one circular cross section.",
      "mistakes": [
        {
          "value": 76.3943726841,
          "feedback": "This uses the full load on one plane. The connection has two equally loaded shear planes."
        },
        {
          "value": 9.5492965855,
          "feedback": "The radius is 5 mm. Using 10 mm as the radius quadruples the area."
        }
      ],
      "tryAgain": "Check the number of planes and whether you used the radius or diameter.",
      "hints": [
        [
          "Concept",
          "Each outside lug takes half the central plate force."
        ],
        [
          "Formula",
          "For equal sharing use \\[\\tau=\\frac{P}{2A},\\qquad A=\\frac{\\pi d^2}{4}.\\]"
        ],
        [
          "Setup",
          "Each shear face has area \\(25\\pi\\,\\mathrm{mm^2}\\). Use the force on one face."
        ]
      ],
      "solution": [
        "The force at each interface is \\(6000/2=3000\\,\\mathrm{N}\\).",
        "\\[\\tau=\\frac{3000}{25\\pi}\\,\\mathrm{N/mm^2}\\approx38.2\\,\\mathrm{MPa}.\\]"
      ],
      "diagram": {
        "rows": [
          [
            "Lug · 3 kN ↑",
            "Plate · 6 kN ↓",
            "Lug · 3 kN ↑"
          ]
        ],
        "caption": "Each interface between a lug and the plate is a shear plane."
      }
    }
  ],
  "04": [
    {
      "prompt": "In a symmetric I-beam, cross from the wide flange into the thin web just below it. The width falls to one quarter while the internal shear force stays constant. What happens immediately across that interface in elementary beam theory?",
      "options": [
        {
          "label": "The shear flow and average shear stress both quadruple.",
          "feedback": "The first moment of the area above the cut changes continuously. The width enters only after calculating flow."
        },
        {
          "label": "The shear stress stays continuous and the shear flow falls to one quarter.",
          "feedback": "Track the same area above the cut on either side of the junction. A narrower strip must carry practically the same flow."
        },
        {
          "label": "The shear flow stays continuous and average shear stress quadruples.",
          "feedback": "The same force per unit beam length passes through one quarter of the width."
        }
      ],
      "answer": 2,
      "hints": [
        [
          "Concept",
          "Imagine cutting just above and just below the flange junction. The area above those cuts is nearly identical."
        ],
        [
          "Setup",
          "Calculate flow \\(q=VQ/I\\) first, then width-averaged stress \\(\\tau=q/b\\)."
        ]
      ],
      "solution": [
        "In the limit, \\(Q\\) is the same on the two sides. The shear flow therefore agrees across the junction.",
        "With \\(b_{\\rm web}=b_{\\rm flange}/4\\), the web stress is four times the flange value. This approximation averages across each width."
      ]
    },
    {
      "prompt": "A beam segment has constant internal shear of −3 kN over 0.80 m. The bending moment starts at +5 kN·m. Use the convention that positive shear increases moment to the right. Find the signed moment at the right end.",
      "unit": "\\(\\mathrm{kN\\,m}\\)",
      "answer": 2.6,
      "tolerance": 0.005,
      "feedback": "The signed shear area subtracts 2.4 kN·m from the starting moment.",
      "mistakes": [
        {
          "value": -2.4,
          "feedback": "That is the moment change across the segment. Include the starting moment."
        },
        {
          "value": 7.4,
          "feedback": "Negative shear makes the bending moment decrease as you move right."
        }
      ],
      "tryAgain": "Add the signed area under the shear diagram to the initial moment.",
      "hints": [
        [
          "Concept",
          "The slope of the bending moment is the shear."
        ],
        [
          "Formula",
          "For constant shear, \\[M_R=M_L+V\\Delta x.\\]"
        ],
        [
          "Setup",
          "The rectangular shear area is \\((-3)(0.80)\\,\\mathrm{kN\\,m}\\)."
        ]
      ],
      "solution": [
        "The moment decreases by \\(2.4\\,\\mathrm{kN\\,m}\\).",
        "\\[M_R=5+(-3)(0.80)=+2.6\\,\\mathrm{kN\\,m}.\\]"
      ],
      "diagram": {
        "rows": [
          [
            "\\(M_L=+5\\)",
            "\\(V=-3\\) kN",
            "\\(M_R=?\\)"
          ]
        ],
        "caption": "No applied couples occur between the ends."
      }
    }
  ],
  "05": [
    {
      "prompt": "A thin sheet has in-plane principal stresses of +90 and +30 MPa under plane stress. Which pair of principal stresses defines the largest shear stress in three dimensions?",
      "options": [
        {
          "label": "+90 and +30 MPa.",
          "feedback": "This pair gives the in-plane circle. Plane stress also supplies a third principal stress."
        },
        {
          "label": "+90 and 0 MPa.",
          "feedback": "These are the most widely separated principal stresses once the plane-stress direction is included."
        },
        {
          "label": "+30 and 0 MPa.",
          "feedback": "This pair omits the largest tensile principal stress."
        }
      ],
      "answer": 1,
      "hints": [
        [
          "Concept",
          "What is the principal stress normal to a free surface in plane stress?"
        ],
        [
          "Setup",
          "Arrange all three principal stresses from greatest to least. The largest Mohr circle spans the two extremes."
        ]
      ],
      "solution": [
        "The ordered stresses are \\(90,30,0\\) MPa. The largest radius is \\((90-0)/2=45\\) MPa. The in-plane circle alone gives only \\(30\\) MPa."
      ]
    },
    {
      "prompt": "At a point, \\(\\sigma_x=70\\), \\(\\sigma_y=10\\) and \\(\\tau_{xy}=40\\), all in MPa. Find the larger in-plane principal stress.",
      "unit": "\\(\\mathrm{MPa}\\)",
      "answer": 90,
      "tolerance": 0.05,
      "feedback": "The major principal stress lies one radius to the right of the circle center.",
      "mistakes": [
        {
          "value": 50,
          "feedback": "That is the radius. Add the center coordinate to get the rightmost point."
        },
        {
          "value": 40,
          "feedback": "That is the center. The circle extends farther right."
        },
        {
          "value": -10,
          "feedback": "That is the smaller principal stress, at the left edge of the circle."
        }
      ],
      "tryAgain": "Compute the center and the radius as separate quantities before using them.",
      "hints": [
        [
          "Concept",
          "Mohr’s circle has its center at the average normal stress."
        ],
        [
          "Formula",
          "\\[C=\\frac{\\sigma_x+\\sigma_y}{2},\\qquad R=\\sqrt{\\left(\\frac{\\sigma_x-\\sigma_y}{2}\\right)^2+\\tau_{xy}^2}.\\]"
        ],
        [
          "Setup",
          "The center is 40 MPa and the radius comes from a right triangle of legs 30 and 40 MPa."
        ]
      ],
      "solution": [
        "The center is \\((70+10)/2=40\\) MPa, and the radius is \\(\\sqrt{30^2+40^2}=50\\) MPa.",
        "The right intercept gives \\(\\sigma_1=40+50=90\\,\\mathrm{MPa}\\)."
      ]
    }
  ],
  "06": [
    {
      "prompt": "The von Mises safety factor for a ductile part is 0.85. The elastic stresses scale with a single applied force. What does 0.85 mean?",
      "options": [
        {
          "label": "The model reaches first yield at 85% of the requested force.",
          "feedback": "The multiplier needed to reach first yield is smaller than one."
        },
        {
          "label": "The requested force uses 85% of the yield strength.",
          "feedback": "This reverses the ratio of strength to equivalent stress."
        },
        {
          "label": "The force may increase by 85% before first yield.",
          "feedback": "That interpretation would require a load multiplier of 1.85."
        }
      ],
      "answer": 0,
      "hints": [
        [
          "Concept",
          "Picture increasing the load continuously from zero until first yield."
        ],
        [
          "Setup",
          "Use \\(n_y=S_y/\\sigma_{\\rm vm}\\). Under proportional loading, scale the force by \\(n_y\\) to reach the model limit."
        ]
      ],
      "solution": [
        "At the requested force, \\(\\sigma_{\\rm vm}=S_y/0.85\\approx1.18S_y\\).",
        "First yield is predicted earlier, at \\(0.85F\\). This comparison cannot determine the eventual fracture load."
      ]
    },
    {
      "prompt": "A ductile shaft has tensile yield strength 360 MPa and carries pure shear of 90 MPa. Calculate the distortion-energy safety factor to two decimals.",
      "unit": "factor",
      "answer": 2.3094010768,
      "tolerance": 0.006,
      "feedback": "Under pure shear the equivalent tensile stress is about 156 MPa.",
      "mistakes": [
        {
          "value": 2,
          "feedback": "That is the Tresca result for pure shear. Distortion energy uses a different shear multiplier."
        },
        {
          "value": 4,
          "feedback": "The tensile yield strength must be compared with an equivalent normal stress."
        },
        {
          "value": 0.4330127019,
          "feedback": "This is the fraction of the strength used. Invert it for the safety factor."
        }
      ],
      "tryAgain": "Convert pure shear to the von Mises equivalent stress, then divide the strength by that stress.",
      "hints": [
        [
          "Concept",
          "Von Mises weights squared shear by three when no normal stresses act."
        ],
        [
          "Formula",
          "\\[\\sigma_{\\rm vm}=\\sqrt3|\\tau|,\\qquad n_y=\\frac{S_y}{\\sigma_{\\rm vm}}.\\]"
        ],
        [
          "Setup",
          "Keep the square root in the denominator. Use \\(S_y=360\\) and \\(|\\tau|=90\\) in the same units."
        ]
      ],
      "solution": [
        "\\[\\sigma_{\\rm vm}=\\sqrt3(90)=155.88\\,\\mathrm{MPa}.\\]",
        "\\[n_y=\\frac{360}{155.88}\\approx2.31.\\]"
      ]
    }
  ],
  "07": [
    {
      "prompt": "A rigid pointer extends radially from the axis at the end of a twisting shaft. Its length doubles while the shaft, applied torque and clamp remain unchanged. Ignore the pointer’s weight. How do the shaft twist and small-angle tip travel change?",
      "options": [
        {
          "label": "Both the shaft twist and the travel double.",
          "feedback": "The shaft still carries the same torque and has the same torsional stiffness."
        },
        {
          "label": "The shaft twist halves and the travel stays fixed.",
          "feedback": "No added constraint fixes the tip travel. The longer pointer simply sweeps a larger arc."
        },
        {
          "label": "The shaft twist stays fixed and the travel doubles.",
          "feedback": "The same angle sweeps an arc twice as long at twice the radius."
        }
      ],
      "answer": 2,
      "hints": [
        [
          "Concept",
          "Separate the shaft’s elastic response from the rigid pointer’s geometry."
        ],
        [
          "Setup",
          "For the shaft use \\(\\theta=TL/(GJ)\\). Then use radians in \\(u_t\\approx r_p\\theta\\)."
        ]
      ],
      "solution": [
        "The pointer radius appears only in the travel calculation. The shaft twist is unchanged.",
        "\\[u_{t,\\rm new}\\approx(2r_p)\\theta=2u_{t,\\rm old}.\\]"
      ]
    },
    {
      "prompt": "A 600 mm cantilever carries an 80 N downward tip force and a 15 N·m tip couple that lifts the end. Take downward displacement as positive. Use \\(E=200{,}000\\,\\mathrm{MPa}\\) and \\(I=100{,}000\\,\\mathrm{mm^4}\\). Find the signed tip travel to three decimals.",
      "unit": "\\(\\mathrm{mm}\\)",
      "answer": 0.153,
      "tolerance": 0.00055,
      "feedback": "The downward contribution is larger, leaving a small positive travel.",
      "mistakes": [
        {
          "value": 0.423,
          "feedback": "Those two magnitudes were added. The couple lifts the tip and therefore contributes a negative displacement."
        },
        {
          "value": 0.288,
          "feedback": "That is the force contribution alone. Include the upward motion caused by the couple."
        },
        {
          "value": -0.153,
          "feedback": "The magnitude agrees. The downward force causes more travel here, so the signed result is positive."
        }
      ],
      "tryAgain": "Use the two cantilever end-load cases at the same tip and convert the moment to N·mm.",
      "hints": [
        [
          "Concept",
          "Linear elastic superposition adds the two signed deflections at one point."
        ],
        [
          "Formula",
          "\\[\\delta=\\frac{PL^3}{3EI}-\\frac{ML^2}{2EI}.\\]"
        ],
        [
          "Setup",
          "Use \\(M=15{,}000\\,\\mathrm{N\\,mm}\\) and \\(L=600\\,\\mathrm{mm}\\) in the second term."
        ]
      ],
      "solution": [
        "The tip force gives \\(+0.288\\,\\mathrm{mm}\\). The couple gives \\(-0.135\\,\\mathrm{mm}\\).",
        "\\[\\delta=0.288-0.135=+0.153\\,\\mathrm{mm}.\\]"
      ]
    }
  ],
  "08": [
    {
      "prompt": "A beam is clamped on the left. Its right end rests on a frictionless roller that remains in contact. Remove the roller temporarily and represent it by an unknown upward force. What condition determines that force?",
      "options": [
        {
          "label": "Zero slope at the right end.",
          "feedback": "A roller allows rotation. A clamp would restrain it."
        },
        {
          "label": "Zero total vertical deflection at the right end.",
          "feedback": "The roller fixes the height of the end while contact lasts."
        },
        {
          "label": "Zero vertical deflection everywhere on the beam.",
          "feedback": "The beam can still bend between its supports."
        }
      ],
      "answer": 1,
      "hints": [
        [
          "Concept",
          "Look at the movement blocked by the actual roller."
        ],
        [
          "Setup",
          "Add the tip displacement caused by the original load to that caused by the unknown reaction."
        ]
      ],
      "solution": [
        "At the roller, the two signed tip deflections must cancel. Under a uniform load \\(w\\), \\[\\frac{wL^4}{8EI}-\\frac{B_yL^3}{3EI}=0.\\]",
        "The resulting reaction \\(B_y=3wL/8\\) restores the required tip height."
      ]
    },
    {
      "prompt": "A cylindrical roller carries 1.00 kN over an axial length of 40 mm. The full contact strip is 0.50 mm wide. Find the peak Hertz pressure to one decimal place.",
      "unit": "\\(\\mathrm{MPa}\\)",
      "answer": 63.6619772368,
      "tolerance": 0.06,
      "feedback": "The peak exceeds the 50 MPa average across the strip.",
      "mistakes": [
        {
          "value": 31.8309886184,
          "feedback": "Using the full strip width in the half-width slot halves the calculated peak."
        },
        {
          "value": 50,
          "feedback": "This is the mean pressure over the footprint. The pressure peaks at the centerline."
        }
      ],
      "tryAgain": "Use the half-width in the line-contact peak formula. Work in newtons and millimeters.",
      "hints": [
        [
          "Concept",
          "The strip starts at minus one half-width and ends at plus one half-width."
        ],
        [
          "Formula",
          "For cylinder contact, \\[p_0=\\frac{2F}{\\pi b L_c}.\\]"
        ],
        [
          "Setup",
          "Take \\(b=0.50/2\\,\\mathrm{mm}\\), \\(F=1000\\,\\mathrm{N}\\) and \\(L_c=40\\,\\mathrm{mm}\\)."
        ]
      ],
      "solution": [
        "The full width is \\(2b\\), so \\(b=0.25\\,\\mathrm{mm}\\).",
        "\\[p_0=\\frac{2(1000)}{\\pi(0.25)(40)}\\approx63.7\\,\\mathrm{MPa}.\\]",
        "Check \\(p_0/p_{\\rm avg}=4/\\pi\\), which exceeds one."
      ],
      "diagram": {
        "rows": [
          [
            "Left edge",
            "Centerline",
            "Right edge"
          ],
          [
            "\\(-b\\)",
            "\\(s=0\\)",
            "\\(+b\\)"
          ]
        ],
        "caption": "Top view across the strip. The roller axis runs along the centerline."
      }
    }
  ],
  "09": [
    {
      "prompt": "A column has slenderness \\(\\lambda=120\\), and the Johnson–Euler transition is \\(\\lambda_1=140\\). Only the length increases by 25%. Which model applies before and after?",
      "options": [
        {
          "label": "Johnson first, then Euler.",
          "feedback": "Slenderness grows in proportion to length, passing the unchanged transition."
        },
        {
          "label": "Euler first, then Johnson.",
          "feedback": "Euler describes the more slender side of the transition."
        },
        {
          "label": "Johnson in both cases.",
          "feedback": "The radius of gyration stays fixed, so the increased length can move the column across the boundary."
        }
      ],
      "answer": 0,
      "hints": [
        [
          "Concept",
          "The transition depends on material and end restraint. Both stay the same."
        ],
        [
          "Setup",
          "Use \\(\\lambda=L/k_g\\). Multiply the original slenderness by the length ratio."
        ]
      ],
      "solution": [
        "The original value \\(120\\) lies below \\(140\\), on the Johnson branch. The new value \\(1.25(120)=150\\) exceeds \\(140\\), on the Euler branch."
      ]
    },
    {
      "prompt": "For an Euler column use \\(C=1.2\\), \\(E=200{,}000\\,\\mathrm{MPa}\\), \\(I=45{,}000\\,\\mathrm{mm^4}\\) and length 1,200 mm. With a design factor of 2, find the allowable load to one decimal place.",
      "unit": "\\(\\mathrm{kN}\\)",
      "answer": 37.0110165041,
      "tolerance": 0.06,
      "feedback": "The predicted critical load is twice the allowable load.",
      "mistakes": [
        {
          "value": 74.0220330082,
          "feedback": "That is the critical load. Divide it by the design factor."
        },
        {
          "value": 30.8425137534,
          "feedback": "Include the end-restraint coefficient given for this plane."
        },
        {
          "value": 37011.0165040851,
          "feedback": "This is the allowable force in newtons. The requested unit is kilonewtons."
        }
      ],
      "tryAgain": "Apply the end coefficient once and divide the critical force by the design factor.",
      "hints": [
        [
          "Concept",
          "Distinguish the onset of buckling from the load permitted by the design."
        ],
        [
          "Formula",
          "\\[P_{\\rm cr}=\\frac{C\\pi^2 EI}{L^2},\\qquad P_{\\rm allow}=\\frac{P_{\\rm cr}}{n_d}.\\]"
        ],
        [
          "Setup",
          "Keeping \\(E\\) in \\(\\mathrm{N/mm^2}\\) and dimensions in mm produces newtons. Divide by 1000 for kN."
        ]
      ],
      "solution": [
        "\\[P_{\\rm cr}=\\frac{1.2\\pi^2(200000)(45000)}{1200^2}\\,\\mathrm N\\approx74.02\\,\\mathrm{kN}.\\]",
        "The allowable load is \\(74.02/2\\approx37.0\\,\\mathrm{kN}\\)."
      ]
    }
  ],
  "10": [
    {
      "prompt": "A rotating round shaft carries a bending moment fixed in space and a constant transmitted torque. A surface point starts in maximum bending compression. What does that same point experience after half a revolution?",
      "options": [
        {
          "label": "The same compression and reversed torque shear.",
          "feedback": "The material point crosses the neutral axis. The transmitted torque keeps its direction."
        },
        {
          "label": "Equal bending tension and unchanged torque shear in local shaft coordinates.",
          "feedback": "The point reaches the opposite side of the bending field while the transmitted torque stays steady."
        },
        {
          "label": "Zero bending stress and unchanged torque shear.",
          "feedback": "The point crosses the neutral axis after one quarter turn, then reaches the other extreme after half a turn."
        }
      ],
      "answer": 1,
      "hints": [
        [
          "Concept",
          "Follow a dot painted on the shaft rather than watching the top of the section."
        ],
        [
          "Setup",
          "In \\(\\sigma_x=-M_z y/I_z\\), the material point’s signed \\(y\\) coordinate reverses after half a turn."
        ]
      ],
      "solution": [
        "The bending stress changes sign with the vertical coordinate. A full revolution completes one bending cycle.",
        "The torque stays constant. Its shear has a nonzero mean and zero alternating component in local coordinates."
      ]
    },
    {
      "prompt": "A surface stress varies between −30 and +150 MPa. A tensile preload then shifts the whole cycle upward by 20 MPa. Find the new stress amplitude.",
      "unit": "\\(\\mathrm{MPa}\\)",
      "answer": 90,
      "tolerance": 0.05,
      "feedback": "A constant offset changes the mean and leaves the amplitude unchanged.",
      "mistakes": [
        {
          "value": 80,
          "feedback": "This is the new mean stress. Amplitude measures half the distance between the extremes."
        },
        {
          "value": 180,
          "feedback": "That is the full range. The amplitude is half as large."
        },
        {
          "value": 110,
          "feedback": "Both extremes shift by 20 MPa. Their separation stays unchanged."
        }
      ],
      "tryAgain": "Write down both shifted extremes before taking their difference.",
      "hints": [
        [
          "Concept",
          "Amplitude is measured from the midpoint to an extreme."
        ],
        [
          "Formula",
          "\\[\\sigma_a=\\frac{\\sigma_{\\max}-\\sigma_{\\min}}{2}.\\]"
        ],
        [
          "Setup",
          "After adding preload the limits are \\(-10\\) and \\(+170\\) MPa. Subtract the signed minimum."
        ]
      ],
      "solution": [
        "\\[\\sigma_a=\\frac{170-(-10)}{2}=90\\,\\mathrm{MPa}.\\]",
        "The new mean is \\(80\\,\\mathrm{MPa}\\). Subtracting and adding the amplitude recovers both shifted extremes."
      ]
    }
  ],
  "11": [
    {
      "prompt": "A hanging weight creates a fixed tensile mean stress while a separate vibrator produces an alternating stress. You increase only the vibration. On a Goodman plot with mean stress horizontal, which path describes the operating point?",
      "options": [
        {
          "label": "A ray from the origin.",
          "feedback": "That would increase the mean stress along with the amplitude. The hanging weight is unchanged."
        },
        {
          "label": "A horizontal line to the right.",
          "feedback": "This path increases only mean stress. The vibrator changes the amplitude."
        },
        {
          "label": "A vertical line upward.",
          "feedback": "The mean coordinate stays fixed as amplitude increases."
        }
      ],
      "answer": 2,
      "hints": [
        [
          "Concept",
          "Match each independent load with one graph coordinate."
        ],
        [
          "Setup",
          "The starting point is \\((\\sigma_m,\\sigma_a)\\). Hold \\(\\sigma_m\\) fixed and change only the second entry."
        ]
      ],
      "solution": [
        "The fixed weight sets one horizontal coordinate. Move vertically to the line \\(\\sigma_{a,\\lim}=S_e(1-\\sigma_m/S_{ut})\\).",
        "The vibration multiplier is \\(\\sigma_{a,\\lim}/\\sigma_a\\). A proportional load factor would answer a different loading question."
      ]
    },
    {
      "prompt": "A machine has accumulated 25,000 cycles at a load whose constant-amplitude life is 100,000 cycles. It will now operate only at a lower load with a life of 600,000 cycles. Using linear Miner damage, how many additional low-load cycles reach the predicted limit?",
      "unit": "cycles",
      "answer": 450000,
      "tolerance": 0.5,
      "feedback": "One quarter of the life fraction was consumed, leaving three quarters at the new load level.",
      "mistakes": [
        {
          "value": 150000,
          "feedback": "You used the fraction already consumed. The new cycles can use the remaining damage capacity."
        },
        {
          "value": 575000,
          "feedback": "A high-load cycle consumes more life than a low-load cycle. Subtract their damage fractions instead of their cycle counts."
        },
        {
          "value": 600000,
          "feedback": "That would be the low-load life of an unused part. Include the earlier damage."
        }
      ],
      "tryAgain": "Set the sum of the two damage fractions equal to one and solve for the second count.",
      "hints": [
        [
          "Concept",
          "For each load level divide cycles already applied by life at that same level."
        ],
        [
          "Formula",
          "\\[D=\\sum_i\\frac{n_i}{N_i},\\qquad D_{\\rm limit}=1.\\]"
        ],
        [
          "Setup",
          "\\[\\frac{25000}{100000}+\\frac{n_2}{600000}=1.\\]"
        ]
      ],
      "solution": [
        "The first load consumes \\(0.25\\) of the damage allowance. The remaining fraction is \\(0.75\\).",
        "\\[n_2=0.75(600000)=450000\\text{ cycles}.\\]This is a model estimate."
      ]
    }
  ],
  "12": [
    {
      "prompt": "At cut A the two perpendicular bending components are 80 and 0 N·m. At cut B they are 60 and 55 N·m. The shaft diameter is uniform. Which comparison locates the larger nominal bending stress of these two cuts?",
      "options": [
        {
          "label": "A, because 80 is the largest individual component.",
          "feedback": "The second bending component at B may raise its resultant above 80 N·m."
        },
        {
          "label": "Combine 80 and 55 N·m because each is a maximum in its own plane.",
          "feedback": "Those values occur on different cross sections. No single point carries that pair."
        },
        {
          "label": "B, because the two moments acting at B combine to more than 80 N·m.",
          "feedback": "The resultant at B is about 81.4 N·m and the sections have equal diameter."
        }
      ],
      "answer": 2,
      "hints": [
        [
          "Concept",
          "Pair both bending components at a single station before comparing stations."
        ],
        [
          "Setup",
          "Compute \\(M=\\sqrt{M_y^2+M_z^2}\\) twice, once for each cut."
        ]
      ],
      "solution": [
        "\\[M_A=80\\,\\mathrm{N\\,m},\\quad M_B=\\sqrt{60^2+55^2}=81.4\\,\\mathrm{N\\,m}.\\]",
        "With diameter held fixed, surface bending stress scales with the local resultant. B therefore has the larger stress."
      ]
    },
    {
      "prompt": "At the same bearing, the signed reaction components perpendicular to the shaft are −360 N vertically and +480 N sideways. The bearing also carries 250 N of axial thrust. Find the magnitude of the radial reaction.",
      "unit": "\\(\\mathrm{N}\\)",
      "answer": 600,
      "tolerance": 0.5,
      "feedback": "The radial load combines the two transverse components. The thrust enters a separate bearing calculation.",
      "mistakes": [
        {
          "value": 650,
          "feedback": "This includes the axial thrust. The radial plane contains only vertical and sideways components."
        },
        {
          "value": 840,
          "feedback": "The transverse reactions are perpendicular. Adding their magnitudes assumes parallel forces."
        },
        {
          "value": 120,
          "feedback": "Subtracting magnitudes treats the two reactions as collinear."
        }
      ],
      "tryAgain": "Use just the two components perpendicular to the shaft axis.",
      "hints": [
        [
          "Concept",
          "Visualize the bearing end-on. Thrust points along the viewing direction."
        ],
        [
          "Formula",
          "If the shaft axis is \\(x\\), \\[F_r=\\sqrt{R_y^2+R_z^2}.\\]"
        ],
        [
          "Setup",
          "Square \\(-360\\) and \\(480\\) separately, add, then take the square root."
        ]
      ],
      "solution": [
        "\\[F_r=\\sqrt{(-360)^2+480^2}=600\\,\\mathrm N.\\]",
        "Reserve \\(F_a=250\\,\\mathrm N\\) for the axial load check."
      ]
    }
  ],
  "13": [
    {
      "prompt": "A hole can range from 25.010 to 25.030 mm. A shaft can range from 25.000 to 25.015 mm. Which statement is true before measuring the actual parts?",
      "options": [
        {
          "label": "Either clearance or interference is possible.",
          "feedback": "The largest shaft exceeds the smallest hole, while the smallest shaft fits freely in the largest hole."
        },
        {
          "label": "Every pair has clearance.",
          "feedback": "The 25.015 mm shaft is larger than the 25.010 mm hole."
        },
        {
          "label": "Every pair has interference.",
          "feedback": "The largest hole has room for even the largest shaft."
        }
      ],
      "answer": 0,
      "hints": [
        [
          "Concept",
          "Check both extremes of hole diameter minus shaft diameter."
        ],
        [
          "Setup",
          "Subtract the largest shaft from the smallest hole, then the smallest shaft from the largest hole."
        ]
      ],
      "solution": [
        "The minimum clearance is \\(25.010-25.015=-0.005\\,\\mathrm{mm}\\). The maximum is \\(25.030-25.000=+0.030\\,\\mathrm{mm}\\).",
        "The interval crosses zero, so the dimensions permit a transition fit."
      ]
    },
    {
      "prompt": "A 30 mm diameter shaft transmits 90 N·m through a rectangular key. The key is 10 mm wide and 8 mm high, with 25 mm of engagement. Half its height bears against the hub. Find the average bearing pressure on the hub face.",
      "unit": "\\(\\mathrm{MPa}\\)",
      "answer": 60,
      "tolerance": 0.05,
      "feedback": "The contact face measures 4 mm by 25 mm. The shaft radius sets the torque arm.",
      "mistakes": [
        {
          "value": 30,
          "feedback": "Check both factors of two. The lever arm is half the shaft diameter and the contact height is half the key height."
        },
        {
          "value": 24,
          "feedback": "That uses the full key width for the shear plane. Bearing pressure acts on the side face."
        },
        {
          "value": 0.06,
          "feedback": "Convert the torque from N·m to N·mm to use the radius in millimeters."
        }
      ],
      "tryAgain": "Convert torque to a tangential force, then divide by the projected face in the hub.",
      "hints": [
        [
          "Concept",
          "The hub presses against the side of the key along its engaged length."
        ],
        [
          "Formula",
          "\\[F=\\frac{2T}{d},\\qquad p=\\frac{F}{(h/2)L}.\\]"
        ],
        [
          "Setup",
          "Use \\(T=90000\\) N·mm, \\(r=15\\) mm and a contact height of 4 mm."
        ]
      ],
      "solution": [
        "The tangential load is \\(90000/15=6000\\,\\mathrm N\\).",
        "\\[p=\\frac{6000}{4(25)}=60\\,\\mathrm{MPa}.\\]The wider shear area would give a different stress."
      ]
    }
  ],
  "14": [
    {
      "prompt": "A bearing runs for an hour at 600 rpm under low load, then an hour at 1,800 rpm under high load. Which share of the revolutions belongs to the high-load interval?",
      "options": [
        {
          "label": "One half.",
          "feedback": "The time intervals are equal. The faster hour contains more revolutions."
        },
        {
          "label": "Three quarters.",
          "feedback": "Three times as many turns occur in the high-load hour as in the low-load hour."
        },
        {
          "label": "Nine tenths.",
          "feedback": "A load-life exponent acts on load, while the weights are the fractions of actual revolutions."
        }
      ],
      "answer": 1,
      "hints": [
        [
          "Concept",
          "Imagine a counter that increments once per bearing revolution."
        ],
        [
          "Setup",
          "The number of turns during each interval is \\(60\\,n_{\\rm rpm}t_{\\rm hours}\\)."
        ]
      ],
      "solution": [
        "The two intervals contain 36,000 and 108,000 revolutions. The high-load fraction is \\[w_H=\\frac{108000}{36000+108000}=0.75.\\]"
      ]
    },
    {
      "prompt": "A ball bearing carries a constant equivalent load of 4 kN at 1,000 rpm. Find the basic dynamic rating required for 4,500 hours of basic rating life. Use a life exponent of three and report to one decimal place.",
      "unit": "\\(\\mathrm{kN}\\)",
      "answer": 25.8532162804,
      "tolerance": 0.05,
      "feedback": "The target represents 270 million revolutions. The rating scales with the cube root of that count.",
      "mistakes": [
        {
          "value": 66.0385449779,
          "feedback": "Hours must be converted to millions of revolutions before using the rating equation."
        },
        {
          "value": 6.6038544978,
          "feedback": "Include all 60 minutes of each operating hour."
        },
        {
          "value": 21.4520658084,
          "feedback": "That exponent belongs to a different bearing model. Use the cube root here."
        }
      ],
      "tryAgain": "Convert life to millions of revolutions and take the cube root before multiplying by the load.",
      "hints": [
        [
          "Concept",
          "Basic rating life is measured against a reference of one million revolutions."
        ],
        [
          "Formula",
          "\\[L_{10}=\\left(\\frac{C}{P}\\right)^3,\\quad L_{10}=\\frac{60nt_h}{10^6}.\\]"
        ],
        [
          "Setup",
          "Compute \\(60(1000)(4500)/10^6\\), then multiply its cube root by 4 kN."
        ]
      ],
      "solution": [
        "The bearing makes \\(270\\times10^6\\) revolutions, so \\(L_{10}=270\\) in the rating equation.",
        "\\[C=4\\sqrt[3]{270}\\approx25.9\\,\\mathrm{kN}.\\]"
      ]
    }
  ],
  "15": [
    {
      "prompt": "An 18-tooth external pinion drives a 54-tooth output gear through a separate 30-tooth idler. How does the output turn relative to the pinion?",
      "options": [
        {
          "label": "Opposite direction at one third speed.",
          "feedback": "Two external meshes reverse the direction twice."
        },
        {
          "label": "Same direction at three times the speed.",
          "feedback": "The larger driven gear turns more slowly for a given pitch-line speed."
        },
        {
          "label": "Same direction at one third speed.",
          "feedback": "The two reversals cancel. The idler tooth count cancels from the speed ratio too."
        }
      ],
      "answer": 2,
      "hints": [
        [
          "Concept",
          "Trace the rotation direction once per external mesh."
        ],
        [
          "Setup",
          "The signed speed ratio across a mesh is \\(-N_{\\rm driver}/N_{\\rm driven}\\). Multiply both ratios."
        ]
      ],
      "solution": [
        "\\[\\frac{\\omega_{\\rm out}}{\\omega_{\\rm in}}=\\left(-\\frac{18}{30}\\right)\\left(-\\frac{30}{54}\\right)=+\\frac13.\\]The positive sign means the same rotation direction."
      ],
      "diagram": {
        "rows": [
          [
            "18 teeth",
            "30 teeth",
            "54 teeth"
          ]
        ],
        "caption": "Adjacent gears mesh externally. Each gear has its own shaft."
      }
    },
    {
      "prompt": "In a simple planetary set the 72-tooth ring is fixed and the 24-tooth sun rotates at +1,600 rpm. What is the signed carrier speed?",
      "unit": "rpm",
      "answer": 400,
      "tolerance": 0.5,
      "feedback": "The carrier turns in the sun’s direction at one quarter of the sun speed.",
      "mistakes": [
        {
          "value": -400,
          "feedback": "The relative gear ratio has a minus sign. With the ring grounded, the carrier still turns in the sun’s direction."
        },
        {
          "value": 533.3333333333,
          "feedback": "Use speeds relative to the moving carrier on both sides of the equation."
        },
        {
          "value": 1200,
          "feedback": "This is the speed of the sun relative to the carrier. The requested output is the carrier speed relative to ground."
        }
      ],
      "tryAgain": "Subtract the unknown carrier speed from both the sun and the ring before applying the signed ratio.",
      "hints": [
        [
          "Concept",
          "Lock the carrier mentally by viewing the gears from its moving frame."
        ],
        [
          "Formula",
          "\\[\\frac{n_s-n_c}{n_r-n_c}=-\\frac{N_r}{N_s}.\\]"
        ],
        [
          "Setup",
          "The ring speed is zero. Solve \\((1600-n_c)/(-n_c)=-3\\)."
        ]
      ],
      "solution": [
        "Multiply through to get \\(1600-n_c=3n_c\\).",
        "Therefore \\(4n_c=1600\\), giving \\(n_c=+400\\,\\mathrm{rpm}\\)."
      ]
    }
  ],
  "16": [
    {
      "prompt": "For a gear pair, allowable stress divided by actual stress is 1.8 for tooth-root bending and 1.4 for contact. Keep geometry and all correction factors fixed. Which mode reaches its limit first as transmitted load increases?",
      "options": [
        {
          "label": "Bending, at 1.8 times the initial load.",
          "feedback": "Contact stress rises only with the square root of load, giving a larger contact load multiplier."
        },
        {
          "label": "Contact, at 1.4 times the initial load.",
          "feedback": "The 1.4 ratio compares stresses. Convert that ratio to a load multiplier."
        },
        {
          "label": "Contact, at 1.96 times the initial load.",
          "feedback": "The conversion for contact is right, but root bending reaches its limit sooner."
        }
      ],
      "answer": 0,
      "hints": [
        [
          "Concept",
          "Compare limits in terms of the same physical quantity, transmitted load."
        ],
        [
          "Setup",
          "Root stress varies as \\(W_t\\). Contact stress varies as \\(\\sqrt{W_t}\\)."
        ]
      ],
      "solution": [
        "The bending load multiplier is \\(1.8\\). The contact load multiplier is \\(1.4^2=1.96\\).",
        "The smaller multiplier controls. Bending reaches its limit first."
      ]
    },
    {
      "prompt": "A spur pinion transmits 75 N·m through a pitch diameter of 75 mm. For a 20° pressure angle, what is the radial separating force to the nearest newton?",
      "unit": "\\(\\mathrm{N}\\)",
      "answer": 727.9404685324,
      "tolerance": 0.51,
      "feedback": "The tangential force is 2,000 N. The radial force is smaller at this pressure angle.",
      "mistakes": [
        {
          "value": 2000,
          "feedback": "This is the tangential force. Resolve the radial component using the pressure angle."
        },
        {
          "value": 363.9702342662,
          "feedback": "Use the pitch radius as the moment arm. The diameter is twice that length."
        },
        {
          "value": 684,
          "feedback": "The tangential component is adjacent to the angle. The ratio of radial to tangential uses tangent."
        }
      ],
      "tryAgain": "Use the pitch radius for torque and set the calculator to degrees for the pressure angle.",
      "hints": [
        [
          "Concept",
          "The tangential force creates torque. The radial component pushes the gear centers apart."
        ],
        [
          "Formula",
          "\\[W_t=\\frac{2T}{d_p},\\qquad W_r=W_t\\tan\\phi.\\]"
        ],
        [
          "Setup",
          "Use \\(d_p=0.075\\,\\mathrm m\\), \\(T=75\\,\\mathrm{N\\,m}\\) and \\(\\phi=20^\\circ\\)."
        ]
      ],
      "solution": [
        "The tangential component is \\(2(75)/0.075=2000\\,\\mathrm N\\).",
        "\\[W_r=2000\\tan(20^\\circ)\\approx728\\,\\mathrm N.\\]"
      ]
    }
  ],
  "17": [
    {
      "prompt": "A square-thread screw has a lead-angle tangent of 0.09. Thread friction drops from 0.14 to 0.06 after lubrication. Ignore collar friction. What changes under the same axial load?",
      "options": [
        {
          "label": "It remains self-locking because friction is positive.",
          "feedback": "Positive friction still may be too small to resist the tendency to slide down the thread ramp."
        },
        {
          "label": "It changes from self-locking to potentially backdriving.",
          "feedback": "The friction coefficient crosses below the tangent of the lead angle."
        },
        {
          "label": "It changes from backdriving to self-locking.",
          "feedback": "Reducing friction reduces resistance to motion down the ramp."
        }
      ],
      "answer": 1,
      "hints": [
        [
          "Concept",
          "Unwrap a turn into an inclined plane. Compare the ramp slope to the friction coefficient."
        ],
        [
          "Setup",
          "The signed lowering torque contains a factor \\((\\mu-\\tan\\lambda)/(1+\\mu\\tan\\lambda)\\). Check the numerator before and after lubrication."
        ]
      ],
      "solution": [
        "Initially \\(0.14-0.09=+0.05\\), so a lowering torque is needed. After lubrication \\(0.06-0.09=-0.03\\). The load can drive the screw in this idealized model."
      ]
    },
    {
      "prompt": "A three-start screw has pitch 2.5 mm. It rotates through 4.5 revolutions without axial motion of the screw itself. The nut cannot rotate. How far does the nut travel?",
      "unit": "\\(\\mathrm{mm}\\)",
      "answer": 33.75,
      "tolerance": 0.005,
      "feedback": "Each full turn advances the nut three pitches.",
      "mistakes": [
        {
          "value": 11.25,
          "feedback": "That would be the travel of a single-start screw. Include all three starts."
        },
        {
          "value": 7.5,
          "feedback": "That is the lead for one revolution. Multiply it by the actual turn count."
        },
        {
          "value": 3.75,
          "feedback": "A multiple-start thread advances more than one pitch in each turn. Multiply pitch by the number of starts."
        }
      ],
      "tryAgain": "Calculate lead per revolution first, then multiply by the turns.",
      "hints": [
        [
          "Concept",
          "Pitch counts adjacent thread spacing. Lead follows one helix around a complete turn."
        ],
        [
          "Formula",
          "\\[\\ell=n_s p,\\qquad \\Delta x=N_{\\rm turns}\\ell.\\]"
        ],
        [
          "Setup",
          "The lead comes from three starts and a 2.5 mm pitch. Include the final half revolution."
        ]
      ],
      "solution": [
        "One turn advances \\(3(2.5)=7.5\\) mm.",
        "The nut moves \\(4.5(7.5)=33.75\\,\\mathrm{mm}\\)."
      ]
    }
  ],
  "18": [
    {
      "prompt": "An ideal single-bolt joint has 12 kN of preload. While the plates touch, the bolt takes one quarter of an opening load. What happens at an opening load of 18 kN?",
      "options": [
        {
          "label": "Bolt tension is 16.5 kN and 1.5 kN of clamp remains.",
          "feedback": "The extrapolated compression would be negative. The interface has opened."
        },
        {
          "label": "The joint just reaches separation at 18 kN.",
          "feedback": "The clamping force falls to zero at 16 kN. The bolt remains in tension."
        },
        {
          "label": "The plates have separated and the bolt carries 18 kN.",
          "feedback": "At separation the compressive contact force vanishes. The bolt carries the full opening load in this idealization."
        }
      ],
      "answer": 2,
      "hints": [
        [
          "Concept",
          "An unbonded interface can push in compression but cannot carry tensile contact pressure."
        ],
        [
          "Setup",
          "Before separation, remaining clamp is \\(F_i-(1-C)P\\). Find where it reaches zero."
        ]
      ],
      "solution": [
        "\\[P_{\\rm sep}=\\frac{12}{1-0.25}=16\\,\\mathrm{kN}.\\]",
        "At \\(18\\,\\mathrm{kN}\\) the joint has opened. Set clamp to zero and use force balance to obtain \\(18\\,\\mathrm{kN}\\) bolt tension."
      ]
    },
    {
      "prompt": "A preloaded joint stays closed as an external opening load cycles between 2 and 14 kN. The bolt receives 20% of each change in external load. For a tensile area of 48 mm², find the alternating bolt stress before notch corrections.",
      "unit": "\\(\\mathrm{MPa}\\)",
      "answer": 25,
      "tolerance": 0.05,
      "feedback": "The bolt force range is 2.4 kN. Its amplitude is half that amount.",
      "mistakes": [
        {
          "value": 50,
          "feedback": "This is the bolt stress range. The alternating stress is half the range."
        },
        {
          "value": 125,
          "feedback": "This uses the entire applied amplitude. The bolt receives only 20% while the stack stays closed."
        },
        {
          "value": 1.2,
          "feedback": "That is the force amplitude in kilonewtons. Convert to newtons and divide by tensile area."
        }
      ],
      "tryAgain": "A fixed preload cancels when you take the difference between bolt-force extremes.",
      "hints": [
        [
          "Concept",
          "While the joint stays closed, the stiffness fraction multiplies the variation in external force."
        ],
        [
          "Formula",
          "\\[\\sigma_a=\\frac{C(P_{\\max}-P_{\\min})}{2A_t}.\\]"
        ],
        [
          "Setup",
          "The applied range is 12,000 N. First take 20% of this, then halve it."
        ]
      ],
      "solution": [
        "Bolt force amplitude is \\(0.20(14000-2000)/2=1200\\,\\mathrm N\\).",
        "The alternating stress is \\(1200/48=25\\,\\mathrm{MPa}\\)."
      ]
    }
  ],
  "19": [
    {
      "prompt": "A centered pattern of four identical bolts carries an in-plane downward force applied to the right of the pattern. Consider loads on the bolts. How does the moment-induced load at the upper-right bolt combine with direct shear?",
      "options": [
        {
          "label": "It points down and right, adding to direct shear vertically.",
          "feedback": "A clockwise tangent at the upper-right bolt points toward the lower right."
        },
        {
          "label": "It points up and left, opposing direct shear vertically.",
          "feedback": "That is the opposite tangent. Check the sense of the applied moment and which body you kept."
        },
        {
          "label": "It points radially away from the center.",
          "feedback": "A moment is resisted by tangential bolt forces. A radial force has zero moment about the centroid."
        }
      ],
      "answer": 0,
      "hints": [
        [
          "Concept",
          "Move the applied force to the centroid and preserve its clockwise turning effect."
        ],
        [
          "Setup",
          "Draw a clockwise circle around the group center through the upper-right bolt. The arrow is tangent there."
        ]
      ],
      "solution": [
        "The downward force acts to the right of the centroid, producing a clockwise moment. Its contribution at the upper-right bolt has positive horizontal and negative vertical components.",
        "Add the downward component to the direct shear before computing the vector magnitude."
      ],
      "diagram": {
        "rows": [
          [
            "A ●",
            "Upper row",
            "● B"
          ],
          [
            "C ●",
            "Lower row",
            "● D"
          ]
        ],
        "caption": "View normal to the bracket. The force acts to the right of the bolt group."
      }
    },
    {
      "prompt": "A single equal-leg fillet weld has a 6 mm leg and 100 mm effective length. An 8.4 kN shear force passes through the weld-group centroid. Use an effective throat of 0.707 times the leg. Find the average direct shear stress to one decimal place.",
      "unit": "\\(\\mathrm{MPa}\\)",
      "answer": 19.801980198,
      "tolerance": 0.06,
      "feedback": "The throat area is 424.2 mm². Zero eccentricity removes the moment contribution.",
      "mistakes": [
        {
          "value": 14,
          "feedback": "This uses the full leg height as the throat. The effective throat is smaller."
        },
        {
          "value": 9.900990099,
          "feedback": "This would require two equal welds sharing the force. There is only one weld."
        }
      ],
      "tryAgain": "Use one effective throat area and convert the force to newtons.",
      "hints": [
        [
          "Concept",
          "For a centered in-plane force only direct shear enters this average-stress model."
        ],
        [
          "Formula",
          "\\[t=0.707a,\\qquad \\tau=\\frac{F}{tL}.\\]"
        ],
        [
          "Setup",
          "Use \\(a=6\\) mm, \\(L=100\\) mm, and \\(F=8400\\) N."
        ]
      ],
      "solution": [
        "The effective throat is \\(0.707(6)=4.242\\,\\mathrm{mm}\\).",
        "\\[\\tau=\\frac{8400}{4.242(100)}\\approx19.8\\,\\mathrm{MPa}.\\]"
      ]
    }
  ],
  "20": [
    {
      "prompt": "A helical compression spring keeps the same mean coil diameter, active turn count and shear modulus. Its wire diameter increases by 10%. Approximately how much does its stiffness increase?",
      "options": [
        {
          "label": "10%.",
          "feedback": "Stiffness depends on a higher power of wire diameter."
        },
        {
          "label": "33%.",
          "feedback": "Cubing the diameter ratio gives about 1.33. The wire diameter enters the spring rate to the fourth power."
        },
        {
          "label": "46%.",
          "feedback": "The fourth power of 1.10 is about 1.46."
        }
      ],
      "answer": 2,
      "hints": [
        [
          "Concept",
          "Distinguish the thickness of the wire from the diameter of a whole coil."
        ],
        [
          "Setup",
          "For a helical compression spring, \\(k=Gd^4/(8D^3N_a)\\). Only \\(d\\) changes."
        ]
      ],
      "solution": [
        "\\[\\frac{k_2}{k_1}=(1.10)^4=1.4641.\\]Subtract the original one to get a 46.41% increase."
      ]
    },
    {
      "prompt": "A closed and ground compression spring has 9 active turns, 11 total turns, wire diameter 3 mm and free length 54 mm. Its stiffness is 8 N/mm. Under a 120 N load, how much clearance remains above solid height?",
      "unit": "\\(\\mathrm{mm}\\)",
      "answer": 6,
      "tolerance": 0.01,
      "feedback": "The spring is 39 mm long under load and 33 mm long at solid height.",
      "mistakes": [
        {
          "value": 12,
          "feedback": "Use all turns in the solid-height estimate. The inactive ends still occupy space."
        },
        {
          "value": 15,
          "feedback": "That is the load deflection. Subtract it from free length, then subtract solid height."
        },
        {
          "value": 39,
          "feedback": "That is the working length. Subtract the stack height when the coils touch."
        }
      ],
      "tryAgain": "Get the working length and solid height separately, then take their difference.",
      "hints": [
        [
          "Concept",
          "The loaded spring is shorter than its free length but must still exceed the height of the stacked turns."
        ],
        [
          "Formula",
          "\\[L_{\\rm work}=L_0-F/k,\\qquad L_s=N_t d.\\]"
        ],
        [
          "Setup",
          "The spring shortens \\(120/8\\) mm. Count 11 turns for the solid height."
        ]
      ],
      "solution": [
        "The working length is \\(54-120/8=39\\) mm. The coils occupy \\(11(3)=33\\) mm at solid height.",
        "The remaining clearance is \\(39-33=6\\,\\mathrm{mm}\\)."
      ]
    }
  ],
  "21": [
    {
      "prompt": "A belt runs at fixed speed with nearly parallel spans. The tight-side and slack-side tensions each increase by 100 N. Assume the pulley radius stays fixed. What changes?",
      "options": [
        {
          "label": "Power increases while bearing load stays fixed.",
          "feedback": "Power depends on the tension difference. The two increases cancel in that difference."
        },
        {
          "label": "Power stays fixed and the belt’s radial pull increases by about 200 N.",
          "feedback": "The torque contributions oppose each other, but the nearly parallel pulls on the shaft add."
        },
        {
          "label": "Both power and radial pull stay fixed.",
          "feedback": "The tensions have an unchanged difference, but their sum has increased."
        }
      ],
      "answer": 1,
      "hints": [
        [
          "Concept",
          "For power, compare the torques. For bearing load, compare the directions in which the spans pull."
        ],
        [
          "Setup",
          "\\[P=(T_1-T_2)v,\\qquad F_r\\approx T_1+T_2.\\]"
        ]
      ],
      "solution": [
        "The difference changes by \\(100-100=0\\) N. The sum changes by \\(100+100=200\\) N. Hence transmitted power is unchanged and the radial load grows."
      ]
    },
    {
      "prompt": "A brake provides a constant resisting torque of 24 N·m at 1,500 rpm. Assume all mechanical power removed becomes heat. Find the heat generation rate to two decimal places.",
      "unit": "\\(\\mathrm{kW}\\)",
      "answer": 3.7699111843,
      "tolerance": 0.006,
      "feedback": "The brake absorbs about 3,770 joules per second.",
      "mistakes": [
        {
          "value": 36,
          "feedback": "Revolutions per minute must be converted to radians per second before multiplying by torque."
        },
        {
          "value": 0.6,
          "feedback": "You converted minutes to seconds. Include the factor of two pi radians per turn."
        },
        {
          "value": 3769.9111843078,
          "feedback": "That is power in watts. Divide by 1000 for kilowatts."
        }
      ],
      "tryAgain": "Use the magnitude of torque and convert the speed to radians per second.",
      "hints": [
        [
          "Concept",
          "Braking converts the mechanical power taken from the rotating shaft into heat in this model."
        ],
        [
          "Formula",
          "\\[\\dot Q=T\\omega,\\qquad\\omega=\\frac{2\\pi n}{60}.\\]"
        ],
        [
          "Setup",
          "At 1,500 rpm there are 25 turns per second, each covering \\(2\\pi\\) radians."
        ]
      ],
      "solution": [
        "\\(\\omega=50\\pi\\,\\mathrm{rad/s}\\). The heating rate is positive because the question asks for energy absorbed.",
        "\\[\\dot Q=24(50\\pi)\\,\\mathrm W\\approx3.77\\,\\mathrm{kW}.\\]"
      ]
    }
  ],
  "22": [
    {
      "prompt": "As an elastic finite element mesh is refined, deflection at a remote point settles to a stable value. The largest stress at an idealized point load keeps increasing. What should you do before reporting a local design stress?",
      "options": [
        {
          "label": "Model the physical load footprint, then test convergence of the relevant stress again.",
          "feedback": "A finite contact area can remove a singularity caused by an idealized point force."
        },
        {
          "label": "Use the last peak because deflection has converged.",
          "feedback": "A converged global response does not establish convergence of a local stress."
        },
        {
          "label": "Average the last two peaks and report that value as converged.",
          "feedback": "Averaging two values on a rising trend does not demonstrate a limiting value."
        }
      ],
      "answer": 0,
      "hints": [
        [
          "Concept",
          "Check whether the idealized load introduces an arbitrarily small loaded area."
        ],
        [
          "Setup",
          "Keep the resultant force fixed and distribute it over the physical pad. Compare the same stress quantity at the same physical location across refinements."
        ]
      ],
      "solution": [
        "A single point can produce a singular stress field in a continuum model. The peak may grow as the mesh resolves smaller distances from the point.",
        "Represent the actual contact area, refine again, and report the local result only after checking that the quantity of interest settles."
      ]
    },
    {
      "prompt": "Two axial bar elements meet at a shared node. Both outer nodes are fixed. Element stiffnesses are 1,800 and 1,200 N/mm. What signed external force holds the middle node 0.20 mm to the right? Take rightward as positive.",
      "unit": "\\(\\mathrm{N}\\)",
      "answer": 600,
      "tolerance": 0.5,
      "feedback": "Both bars resist the rightward shift, so the holding force acts right.",
      "mistakes": [
        {
          "value": 120,
          "feedback": "The left bar pulls left and the right bar pushes left. Both restoring actions point the same way."
        },
        {
          "value": -600,
          "feedback": "That is the internal restoring force on the node. The requested external force balances it."
        },
        {
          "value": 144,
          "feedback": "This treats the bars as a series pair loaded at an outer end. Here both outer ends are fixed and the middle moves."
        }
      ],
      "tryAgain": "Sketch both forces on the displaced middle node before balancing the external load.",
      "hints": [
        [
          "Concept",
          "The left bar stretches and the right bar shortens by the same amount."
        ],
        [
          "Formula",
          "For the middle row with fixed end nodes, \\[F_2=(k_1+k_2)u_2.\\]"
        ],
        [
          "Setup",
          "Use \\(u_2=+0.20\\) mm. Each bar contributes its own positive stiffness to the middle diagonal entry."
        ]
      ],
      "solution": [
        "The internal forces on the node are \\(360\\) N leftward and \\(240\\) N leftward. Their sum is \\(600\\) N leftward.",
        "Equilibrium requires an external \\(+600\\,\\mathrm N\\)."
      ],
      "diagram": {
        "rows": [
          [
            "1 · fixed",
            "2 · moves →",
            "3 · fixed"
          ],
          [
            "Left element",
            "1,800 N/mm",
            "1 to 2"
          ],
          [
            "Right element",
            "1,200 N/mm",
            "2 to 3"
          ]
        ],
        "caption": "The prescribed displacement belongs to node 2."
      }
    }
  ],
  "23": [
    {
      "prompt": "A gear-driven shaft gets a larger uniform diameter. Keep the gear pitch diameter, transmitted torque, bearing positions and gear location fixed. Neglect shaft weight. Which quantity decreases?",
      "options": [
        {
          "label": "The tangential force at the gear pitch circle.",
          "feedback": "The gear pitch radius and torque are unchanged. Their ratio still sets the tooth force."
        },
        {
          "label": "The reactions at the two ideal simple supports.",
          "feedback": "The external forces and their moment arms have stayed fixed. The same equilibrium equations give the same reactions."
        },
        {
          "label": "The tangential force through a key at the shaft surface.",
          "feedback": "The larger shaft radius transmits the same torque with less force on the key."
        }
      ],
      "answer": 2,
      "hints": [
        [
          "Concept",
          "Distinguish the shaft radius from the gear pitch radius."
        ],
        [
          "Setup",
          "Each interface uses \\(F_t=T/r\\). Only one of the two radii increases."
        ]
      ],
      "solution": [
        "At the teeth, \\(F_t=T/r_{\\rm pitch}\\) stays fixed. At the key, \\(F_k=T/r_{\\rm shaft}\\) decreases.",
        "Because the external gear load and support geometry stay the same, the bearing reactions are unchanged. Check fit and shoulder geometry again after resizing."
      ]
    },
    {
      "prompt": "A uniform solid shaft of diameter 30 mm has center deflection 0.300 mm and fatigue factor 1.80. Require deflection no greater than 0.150 mm and fatigue factor at least 2.00. Keep length, material, loads, supports, strengths and notch factors fixed. Use bending and torsion only. Neglect transverse shear deflection. Available diameters are 32, 35, 36 and 40 mm. Choose the smallest acceptable stock diameter.",
      "unit": "\\(\\mathrm{mm}\\)",
      "answer": 36,
      "tolerance": 0.001,
      "feedback": "The deflection requirement controls. The 36 mm stock size is the first above both lower bounds.",
      "mistakes": [
        {
          "value": 32,
          "feedback": "The fatigue factor is adequate at 32 mm. Check the fourth-power deflection requirement too."
        },
        {
          "value": 35,
          "feedback": "At 35 mm the predicted deflection is about 0.162 mm. Round the lower bound upward."
        },
        {
          "value": 40,
          "feedback": "This size works, but a smaller available size satisfies both limits."
        },
        {
          "value": 35.6762134501,
          "feedback": "This is the continuous minimum for deflection. Choose the next available stock diameter."
        }
      ],
      "tryAgain": "Find two minimum diameters and take the smallest listed size that meets both.",
      "hints": [
        [
          "Concept",
          "In this fixed model, center deflection falls with the fourth power of diameter and fatigue factor grows with the third power."
        ],
        [
          "Formula",
          "\\[d_\\delta=d_0\\sqrt[4]{\\frac{\\delta_0}{\\delta_{\\rm lim}}},\\qquad d_f=d_0\\sqrt[3]{\\frac{n_{\\rm req}}{n_0}}.\\]"
        ],
        [
          "Setup",
          "Compare \\(30\\sqrt[4]{2}\\) with \\(30\\sqrt[3]{2/1.8}\\) before looking at the stock sizes."
        ]
      ],
      "solution": [
        "The deflection bound is \\(35.68\\) mm. The fatigue bound is \\(31.07\\) mm. Choose the first listed size at least 35.68 mm.",
        "At \\(36\\) mm, \\(\\delta=0.300(30/36)^4\\approx0.145\\) mm and \\(n_f=1.80(36/30)^3\\approx3.11\\). Both conditions hold."
      ]
    }
  ]
};
