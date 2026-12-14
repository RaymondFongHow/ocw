// Original practice by Hao Fang. Keys keep each edition independent.
Object.assign(window.me3180PracticeQuestions, {
  "studio-01": [
    {
      "prompt": "A 150 mm bicycle crank points up and right. The pedal is 120 mm right of the axle and 90 mm above it. You press straight down. Which distance sets the turning effect?",
      "answer": 1,
      "options": [
        {
          "label": "90 mm",
          "feedback": "This distance runs parallel to the force. Try moving the force arrow along that line."
        },
        {
          "label": "120 mm",
          "feedback": "The perpendicular from the axle to the vertical force line runs horizontally."
        },
        {
          "label": "150 mm",
          "feedback": "The whole crank would be the arm if the push were perpendicular to the crank."
        }
      ],
      "hints": [
        [
          "Concept",
          "Extend the push to a line through the pedal."
        ],
        [
          "Setup",
          "Draw the shortest line from the axle to the force line."
        ]
      ],
      "solution": [
        "The push is vertical, so the shortest line is horizontal. Its length is 120 mm.",
        "If the pedal were directly above the axle, a downward push would have zero arm even though the crank would still be 150 mm long."
      ]
    },
    {
      "prompt": "Hold the pedal 120 mm right and 90 mm above the axle. How hard must you push straight down to balance a counterclockwise chain torque of 13.5 N·m?",
      "unit": "N",
      "answer": 112.5,
      "tolerance": 0.1,
      "hints": [
        [
          "Concept",
          "Your push has to provide 13.5 N·m clockwise."
        ],
        [
          "Setup",
          "Use \\(T=Fd\\) with the perpendicular distance in metres."
        ]
      ],
      "solution": [
        "The force line is 0.120 m from the axle. Balance the two torques, \\(Fd=13.5\\,\\mathrm{N\\,m}\\).",
        "Solve for the push, \\(F=13.5/0.120=112.5\\,\\mathrm{N}\\). A 100 N push would deliver only 12 N·m."
      ],
      "feedback": "The push supplies exactly the opposite torque.",
      "mistakes": [
        {
          "value": 90,
          "feedback": "That uses the full 150 mm crank length. Measure across to the vertical force line."
        },
        {
          "value": 150,
          "feedback": "The 90 mm rise lies along the push."
        },
        {
          "value": 0.1125,
          "feedback": "Convert the 120 mm arm to metres before dividing."
        }
      ],
      "tryAgain": "Your push has to provide 13.5 N·m clockwise. Use \\(T=Fd\\) with the perpendicular distance in metres."
    }
  ],
  "studio-02": [
    {
      "prompt": "A conveyor needs an 80 N tangential pull at a constant belt speed of 1.20 m/s. The roller radius grows from 60 to 90 mm. Which shaft specification changes if the belt never slips?",
      "answer": 2,
      "options": [
        {
          "label": "Same torque, lower speed",
          "feedback": "The same pull now acts farther from the axis."
        },
        {
          "label": "Higher torque and higher power",
          "feedback": "Each turn does more work, but each turn also takes longer."
        },
        {
          "label": "Higher torque, lower speed, same power",
          "feedback": "The changes cancel in the product of torque and angular speed."
        }
      ],
      "hints": [
        [
          "Concept",
          "Trace one mark on the roller through a complete turn."
        ],
        [
          "Setup",
          "Use \\(T=Fr\\) and \\(\\omega=v/r\\)."
        ]
      ],
      "solution": [
        "The required torque rises from 4.8 to 7.2 N·m. Angular speed falls from 20 to about 13.33 rad/s.",
        "Useful power stays at \\(T\\omega=Fv=96\\,\\mathrm W\\). A 6 N·m drive runs out of torque on the bigger roller."
      ]
    },
    {
      "prompt": "A belt moves at 1.20 m/s under an 80 N net pull. The motor and drive convert 80% of electrical power to useful belt power. What electrical input do they need?",
      "unit": "W",
      "answer": 120,
      "tolerance": 0.1,
      "hints": [
        [
          "Concept",
          "The electrical supply must cover both useful output and losses."
        ],
        [
          "Setup",
          "First find \\(Fv\\), then use \\(\\eta=P_{\\rm out}/P_{\\rm in}\\)."
        ]
      ],
      "solution": [
        "The belt receives \\(80(1.20)=96\\,\\mathrm W\\).",
        "Solve for the input, \\(96/0.80=120\\,\\mathrm W\\). The remaining 24 W goes to losses."
      ],
      "feedback": "That leaves 24 W for losses.",
      "mistakes": [
        {
          "value": 76.8,
          "feedback": "Multiplying by efficiency would make input smaller than useful output."
        },
        {
          "value": 96,
          "feedback": "This is the useful power at the belt."
        },
        {
          "value": 24,
          "feedback": "That is the loss alone."
        }
      ],
      "tryAgain": "The electrical supply must cover both useful output and losses. First find \\(Fv\\), then use \\(\\eta=P_{\\rm out}/P_{\\rm in}\\)."
    }
  ],
  "studio-03": [
    {
      "prompt": "Isolate a horizontal shaft and roller as a single body. The belt pulls horizontally across the shaft with 30 N. The assembly weighs 80 N. Which drawing shows the forces needed for the horizontal reaction calculation?",
      "answer": 0,
      "options": [
        {
          "label": "Top view with the belt pull and horizontal bearing reactions",
          "feedback": "Those forces can balance the sideways pull and its moment."
        },
        {
          "label": "Top view with the 30 N pull and the 80 N weight in the same direction",
          "feedback": "Weight points perpendicular to the bench. Represent it in the vertical balance."
        },
        {
          "label": "End view with the pull and motor torque only",
          "feedback": "A pure torque cannot supply the net force needed to hold the center still."
        }
      ],
      "hints": [
        [
          "Concept",
          "Keep the shaft and roller together. Mark contacts that cross the boundary."
        ],
        [
          "Setup",
          "Look down at the bench. Which forces act parallel to it?"
        ]
      ],
      "solution": [
        "The shaft receives horizontal pushes from the two bearings. Their sum must oppose the 30 N horizontal belt pull.",
        "In the side view the two vertical reactions support the 80 N weight. The end view explains the twisting effect of the belt."
      ]
    },
    {
      "prompt": "The same 80 N assembly is stationary vertically. The belt pulls horizontally and the motor coupling transmits a pure torque. If the left bearing pushes up with 32 N, how large is the upward push from the right bearing?",
      "unit": "N",
      "answer": 48,
      "tolerance": 0.05,
      "hints": [
        [
          "Concept",
          "Only the vertical components enter this balance."
        ],
        [
          "Setup",
          "Write \\(32+R_B-80=0\\) in newtons."
        ]
      ],
      "solution": [
        "Isolate the assembly. Its weight points down at the center of mass. Both bearing reactions point up.",
        "The two reactions supply 80 N in total. The remaining share is 80 − 32 = 48 N."
      ],
      "feedback": "Both reactions together support the full weight.",
      "mistakes": [
        {
          "value": 40,
          "feedback": "That assumes the bearings share the load equally. One already supplies 32 N."
        },
        {
          "value": 78,
          "feedback": "The extra 30 N acts horizontally."
        }
      ],
      "tryAgain": "Only the vertical components enter this balance. Write \\(32+R_B-80=0\\) in newtons."
    }
  ],
  "studio-04": [
    {
      "prompt": "A light tabletop rests on two supports 600 mm apart. A 120 N motor sits 150 mm to the right of the left support A. How large is the upward reaction at the right support B?",
      "unit": "N",
      "answer": 30,
      "tolerance": 0.05,
      "hints": [
        [
          "Concept",
          "Take moments about A to eliminate its unknown reaction."
        ],
        [
          "Setup",
          "Use \\(R_B L=Wa\\) with both distances measured from A."
        ]
      ],
      "solution": [
        "The motor turns the tabletop clockwise about A. The force at B turns it counterclockwise.",
        "\\(R_B=120(150/600)=30\\,\\mathrm N\\). The reaction at A must supply the other 90 N."
      ],
      "feedback": "The smaller load lands at the farther support.",
      "mistakes": [
        {
          "value": 60,
          "feedback": "Equal reactions would balance the forces but leave a net moment about A."
        },
        {
          "value": 90,
          "feedback": "That is the reaction at A. Check which support has the 600 mm arm."
        }
      ],
      "tryAgain": "Take moments about A to eliminate its unknown reaction. Use \\(R_B L=Wa\\) with both distances measured from A."
    },
    {
      "prompt": "The same tabletop extends beyond B. Slide the motor to 750 mm from A. Equilibrium gives a reaction of −30 N at A, taking upward as positive. Both supports are smooth and unattached underneath. What happens?",
      "answer": 1,
      "options": [
        {
          "label": "The left support pushes upward with 30 N.",
          "feedback": "Reversing only the sign breaks balance."
        },
        {
          "label": "The tabletop lifts off A and starts tipping about B.",
          "feedback": "The missing downward restraint makes the assumed level equilibrium impossible."
        },
        {
          "label": "A pulls down with 30 N.",
          "feedback": "A hold-down could supply that force. An unattached contact cannot."
        }
      ],
      "hints": [
        [
          "Concept",
          "Could the support restrain the tabletop if you lifted it?"
        ],
        [
          "Setup",
          "Locate the motor relative to B. Which way does its weight turn the top about B?"
        ]
      ],
      "solution": [
        "At 600 mm the load passes through B and A first unloads. Beyond 600 mm the motor turns the tabletop clockwise about B.",
        "The hypothetical solution needs a downward pull at A. A smooth support underneath loses contact."
      ]
    }
  ],
  "studio-05": [
    {
      "prompt": "A bracket carries 90 N downward at a point 240 mm right and 60 mm above the mounting center O. Replace the load by a force at O and a couple. What is the signed couple if counterclockwise is positive?",
      "unit": "N·m",
      "answer": -21.6,
      "tolerance": 0.05,
      "hints": [
        [
          "Concept",
          "Moving the force to O removes its moment about O. Restore that moment with a couple."
        ],
        [
          "Setup",
          "The arm perpendicular to the vertical load is \\(0.240\\,\\mathrm m\\)."
        ]
      ],
      "solution": [
        "The relocated force remains 90 N downward. At O its moment about O is zero.",
        "The original force turned clockwise, so add \\(M=-90(0.240)=-21.6\\,\\mathrm{N\\,m}\\)."
      ],
      "feedback": "The force and the clockwise couple together reproduce the original load.",
      "mistakes": [
        {
          "value": 21.6,
          "feedback": "Check the sense of rotation about O when the right end moves down."
        },
        {
          "value": -5.4,
          "feedback": "The 60 mm rise lies along the force line."
        },
        {
          "value": 0,
          "feedback": "A force at O by itself loses the original turning effect."
        }
      ],
      "tryAgain": "Moving the force to O removes its moment about O. Restore that moment with a couple. The arm perpendicular to the vertical load is \\(0.240\\,\\mathrm m\\)."
    },
    {
      "prompt": "Take moments about Q, 120 mm right of O. The replacement force of 90 N acts down at O and the accompanying couple is 21.6 N·m clockwise. What is the combined moment about Q?",
      "answer": 2,
      "options": [
        {
          "label": "32.4 N·m clockwise",
          "feedback": "The relocated force acts left of Q. Its turning effect reverses."
        },
        {
          "label": "21.6 N·m clockwise",
          "feedback": "Include the moment of the force about the new point."
        },
        {
          "label": "10.8 N·m clockwise",
          "feedback": "The moment of the force is counterclockwise and cancels half the clockwise couple."
        }
      ],
      "hints": [
        [
          "Concept",
          "A pure couple has the same moment about every point. A lone force usually does not."
        ],
        [
          "Setup",
          "Draw O left of Q. Push down at O and trace the rotation about Q."
        ]
      ],
      "solution": [
        "Use counterclockwise positive. The force at O contributes +10.8 N·m about Q. The couple still contributes −21.6 N·m.",
        "The net is −10.8 N·m. The original 90 N load 120 mm right of Q gives exactly the same result."
      ]
    }
  ],
  "studio-06": [
    {
      "prompt": "A horizontal sign arm extends to the right from a wall. A sign pulls down on its free end. Cut the arm between the wall and the sign. The wall-side piece feels downward shear and clockwise bending at that cut. What does the sign-side piece feel there?",
      "answer": 1,
      "options": [
        {
          "label": "Upward shear and clockwise bending",
          "feedback": "The shear reverses correctly. Keeping the moment clockwise on both pieces would leave a new couple when you put them back together."
        },
        {
          "label": "Upward shear and counterclockwise bending",
          "feedback": "Changing the isolated piece reverses each cut action. The internal force and moment each cancel when you reunite the arm."
        },
        {
          "label": "Downward shear and counterclockwise bending",
          "feedback": "The downward weight would join the downward cut force. The sign-side piece would accelerate downward."
        },
        {
          "label": "Zero force and zero moment",
          "feedback": "The cut is imaginary, but the two pieces already exchange forces and moments through the material."
        }
      ],
      "hints": [
        [
          "Concept",
          "Put the two free bodies back together. Which arrows should disappear from the drawing of the entire arm?"
        ],
        [
          "Setup",
          "Apply action and reaction at the same section. Reverse the force and the moment separately."
        ]
      ],
      "solution": [
        "The sign pulls the right-hand piece down and turns it clockwise about the cut. The missing piece must push up and turn it counterclockwise.",
        "These actual arrows have the opposite directions on the two faces. Using the lesson’s section convention, both drawings still report positive shear and negative bending moment."
      ]
    },
    {
      "prompt": "On a separate test stand, a 600 mm cantilever extends right from a clamp. A 40 N force pulls down at the free end. A motor fixture there applies a 3 N·m counterclockwise bending couple in the same side view. Ignore self-weight. What signed bending moment M passes through the cut 350 mm from the clamp? Positive M turns the left piece counterclockwise.",
      "unit": "N·m",
      "answer": -7,
      "tolerance": 0.025,
      "hints": [
        [
          "Concept",
          "Isolate the short piece to the right of the cut. The force at the tip and the applied couple turn it in opposite directions."
        ],
        [
          "Setup",
          "The remaining arm is \\(d=L-x\\). Positive \\(M\\) turns the right piece clockwise. Set the sum of counterclockwise moments about the cut to zero."
        ]
      ],
      "solution": [
        "The force arm is \\(d=600-350=250\\,\\mathrm{mm}=0.250\\,\\mathrm{m}\\). Its clockwise moment has magnitude \\(40(0.250)=10\\,\\mathrm{N\\,m}\\).",
        "The fixture contributes \\(+3\\,\\mathrm{N\\,m}\\). With counterclockwise positive, \\(-M-10+3=0\\) gives \\(M=-7\\,\\mathrm{N\\,m}\\).",
        "The right piece needs 7 N·m counterclockwise at its cut. The left piece feels 7 N·m clockwise."
      ],
      "feedback": "The fixture cancels 3 N·m of the weight’s 10 N·m clockwise contribution.",
      "mistakes": [
        {
          "value": 7,
          "feedback": "That is the counterclockwise moment acting on the right piece. Read the sign convention on the left piece before reporting M."
        },
        {
          "value": -13,
          "feedback": "The fixture turns counterclockwise. It opposes the moment of the weight."
        },
        {
          "value": -10,
          "feedback": "That accounts for the downward force alone. Include the fixture’s couple once."
        },
        {
          "value": -11,
          "feedback": "The 350 mm distance locates the cut from the clamp. Find the remaining arm from the cut to the tip."
        },
        {
          "value": -21,
          "feedback": "The full 600 mm arm would give the section moment at the clamp. Measure from the specified cut instead."
        }
      ],
      "tryAgain": "Isolate the short piece to the right of the cut. The force at the tip and the applied couple turn it in opposite directions. The remaining arm is \\(d=L-x\\). Positive \\(M\\) turns the right piece clockwise. Set the sum of counterclockwise moments about the cut to zero."
    },
    {
      "prompt": "A new test applies only a pure clockwise couple to the end of a round bar. Look along the bar from its free end toward the clamp. Which internal resultants must a transverse cut transmit?",
      "answer": 2,
      "options": [
        {
          "label": "Only a bending moment",
          "feedback": "Check the axis of the turn. A bending moment turns about an axis across the bar."
        },
        {
          "label": "A shear force and a torque",
          "feedback": "A pure couple exerts zero net force. There is no applied force on the end segment for a shear force to balance."
        },
        {
          "label": "Only a torque",
          "feedback": "The couple turns about the length of the bar. It requires torque, with no net force or bending moment."
        }
      ],
      "hints": [
        [
          "Concept",
          "Locate the axis through the center of the circular end view. Ask whether the applied couple pushes the center sideways."
        ],
        [
          "Setup",
          "Keep the piece with the free end. Balance the forces first, then the moments about the long axis."
        ]
      ],
      "solution": [
        "The isolated piece has no applied force, so the axial and transverse resultants are zero. The only moment axis runs along the bar.",
        "Keeping the same view, the cut turns the free-end piece counterclockwise and the clamp-side piece clockwise. The section torque is negative under the lecture convention."
      ]
    }
  ],
  "studio-07": [
    {
      "prompt": "Read a rail from left to right. Positive shear points down on the left piece and positive bending moment turns it counterclockwise. You cross a small fixture applying only a counterclockwise 4 N·m bending couple. What happens there?",
      "answer": 2,
      "options": [
        {
          "label": "The shear drops by 4 N and the moment stays continuous.",
          "feedback": "A couple has no net transverse force. Check which diagram has units of newton meters."
        },
        {
          "label": "The moment jumps up by 4 N·m and the shear stays continuous.",
          "feedback": "Keep the left piece. As the fixture enters that piece, the cut must supply an additional clockwise moment to balance it."
        },
        {
          "label": "The moment jumps down by 4 N·m and the shear stays continuous.",
          "feedback": "The counterclockwise couple adds no net force. The cut supplies its equal and opposite change in moment."
        }
      ],
      "hints": [
        [
          "Concept",
          "Take two cuts, one immediately before the fixture and the other immediately after. Compare free bodies of the left piece."
        ],
        [
          "Setup",
          "Let the gap between the cuts shrink to zero. The new fixture contributes +4 N·m to the balance of the larger piece."
        ]
      ],
      "solution": [
        "In the difference of the two force balances, no transverse load enters. The shear change is \\(\\Delta V=0\\).",
        "The difference of the moment balances is \\(\\Delta M+4=0\\) in N·m. The internal moment changes by \\(-4\\,\\mathrm{N\\,m}\\). The lines keep the same slope on both sides if no other load changes there."
      ]
    },
    {
      "prompt": "A light 600 mm shelf rests on a pin and a roller at its two ends. It carries 80 N spread uniformly over its full length. What is the largest bending moment magnitude?",
      "unit": "N·m",
      "answer": 6,
      "tolerance": 0.01,
      "hints": [
        [
          "Concept",
          "Draw the shear graph first. Its sign tells you where the moment rises and falls."
        ],
        [
          "Setup",
          "Each reaction is 40 N. The shear falls linearly to zero halfway along. The change in moment equals the signed area under the shear graph."
        ]
      ],
      "solution": [
        "Symmetry gives an upward reaction of \\(40\\,\\mathrm{N}\\) at each end. The moment starts at zero. The shear goes from +40 N to −40 N, so the moment peaks at \\(x=0.300\\,\\mathrm m\\).",
        "The positive triangular area is \\(\\tfrac12(0.300)(40)=6.00\\,\\mathrm{N\\,m}\\). The right triangle subtracts the same value, bringing the moment back to zero.",
        "A cut at the center confirms this result. On the left half, 40 N acts downward at its midpoint. The cut moment is \\(40(0.300)-40(0.150)=6.00\\,\\mathrm{N\\,m}\\)."
      ],
      "feedback": "The triangle gives 6 N·m. A single central 80 N force would give twice as much.",
      "mistakes": [
        {
          "value": 12,
          "feedback": "That rectangular area would apply to a single weight at the center. The distributed load reduces the shear continuously."
        },
        {
          "value": 6000,
          "feedback": "This value is in N·mm. Convert the 300 mm base to meters."
        },
        {
          "value": 0,
          "feedback": "Zero shear identifies a smooth moment peak. The accumulated area up to that point is positive."
        },
        {
          "value": 24,
          "feedback": "Only half the span contributes to the positive area, and its graph is a triangle."
        }
      ],
      "tryAgain": "Draw the shear graph first. Its sign tells you where the moment rises and falls. Each reaction is 40 N. The shear falls linearly to zero halfway along. The change in moment equals the signed area under the shear graph."
    },
    {
      "prompt": "A rail is clamped at the left. A housing at x = 300 mm applies a 25 N sideways force, pointing right when seen looking back from the free end. It acts 60 mm above the rail center. There are no other applied loads. What is the signed internal torque at x = 200 mm? Use counterclockwise positive on the left piece as viewed from the free end.",
      "unit": "N·m",
      "answer": -1.5,
      "tolerance": 0.01,
      "hints": [
        [
          "Concept",
          "If the force moved down to the center, which part of the equivalent loading would still cause twist?"
        ],
        [
          "Setup",
          "Look along the rail. Use the perpendicular height from its axis to the force line. The housing is to the right of the cut."
        ]
      ],
      "solution": [
        "The 25 N push acts to the right above the center, giving clockwise torque. Its magnitude is \\(25(0.060)=1.50\\,\\mathrm{N\\,m}\\).",
        "The portion to the right transmits this clockwise twist to the left portion, so \\(T=-1.50\\,\\mathrm{N\\,m}\\). A cut beyond the housing would instead carry zero torque."
      ],
      "feedback": "The twist passes through every cut between the clamp and the housing.",
      "mistakes": [
        {
          "value": 1.5,
          "feedback": "The magnitude is correct. Looking back from the tip, a rightward push above the axis turns clockwise."
        },
        {
          "value": -2.5,
          "feedback": "The 100 mm along the rail is an arm for bending. Look at the 60 mm offset in the end view."
        },
        {
          "value": 0,
          "feedback": "The housing is still to the right of this cut. The unloaded region starts beyond 300 mm."
        },
        {
          "value": -1500,
          "feedback": "Use the offset in meters when the answer is in N·m."
        }
      ],
      "tryAgain": "If the force moved down to the center, which part of the equivalent loading would still cause twist? Look along the rail. Use the perpendicular height from its axis to the force line. The housing is to the right of the cut."
    }
  ],
  "studio-08": [
    {
      "prompt": "A 300 mm steel link stretches 0.12 mm under a centered steady pull. The alignment limit is 0.08 mm. A replacement has the same dimensions and elastic modulus, but twice the yield strength. Both links remain linearly elastic. What changes under the same pull?",
      "answer": 2,
      "options": [
        {
          "label": "Extension falls to 0.06 mm.",
          "feedback": "Doubling the elastic modulus would halve the extension. Which material property changed here?"
        },
        {
          "label": "Stress falls by half and the link just meets the limit.",
          "feedback": "The pull and area stayed fixed. Check the stress before changing the strain."
        },
        {
          "label": "The replacement still stretches 0.12 mm and misses the limit.",
          "feedback": "Higher yield strength delays permanent damage. The same elastic slope gives the same strain at the same stress."
        }
      ],
      "hints": [
        [
          "Concept",
          "Draw both stress–strain curves near the origin. How do their slopes compare?"
        ],
        [
          "Setup",
          "Use \\(\\sigma=F/A_0\\), then \\(\\varepsilon=\\sigma/E\\) and \\(\\Delta L=\\varepsilon L_0\\)."
        ]
      ],
      "solution": [
        "The load and cross section fix the stress. Both steels have the same modulus, so both reach the same strain, \\(0.12/300=0.0004\\).",
        "The replacement stretches \\(0.0004(300)=0.12\\,\\mathrm{mm}\\). An area increase to 1.5 times the original would reduce the extension to the limit at this load."
      ]
    },
    {
      "prompt": "The designer now uses a hollow rectangular link under a centered 6 kN tensile load. The outside measures 20 mm by 12 mm. A rectangular opening measures 16 mm by 8 mm. Find the extension of a uniform 300 mm length. Use E = 200 GPa and assume linear elasticity. Enter at least four decimal places.",
      "unit": "mm",
      "answer": 0.080357142857,
      "tolerance": 5e-05,
      "hints": [
        [
          "Concept",
          "Only the solid material crosses the cut. First subtract the area of the opening from the outside area."
        ],
        [
          "Setup",
          "Use \\(F=6{,}000\\,\\mathrm{N}\\), \\(E=200{,}000\\,\\mathrm{MPa}\\) and \\(\\Delta L=(F/A_0)(L_0/E)\\)."
        ]
      ],
      "solution": [
        "The area is \\(20(12)-16(8)=112\\,\\mathrm{mm^2}\\). The stress is \\(6{,}000/112=53.57\\,\\mathrm{MPa}\\).",
        "Divide by the modulus to get \\(0.00026786\\) axial strain. The extension is \\(0.00026786(300)=0.08036\\,\\mathrm{mm}\\). Compare before rounding to two decimals. The 0.080 mm alignment limit would be exceeded."
      ],
      "feedback": "Keep the unrounded result for a close decision. The ideal extension is just above 0.080 mm.",
      "mistakes": [
        {
          "value": 0.08,
          "feedback": "The limit is close. Keep at least four decimal places when you calculate the extension."
        },
        {
          "value": 0.0375,
          "feedback": "That uses the full outside rectangle. Remove the opening from the area."
        },
        {
          "value": 0.0703125,
          "feedback": "That treats the opening as the load-bearing area. Find the area of steel."
        },
        {
          "value": 80.357,
          "feedback": "The modulus is 200,000 MPa when the dimensions are in millimeters and forces in newtons."
        },
        {
          "value": 53.57,
          "feedback": "That is the stress in megapascals. Divide by the modulus and multiply by the original length."
        },
        {
          "value": 0.000268,
          "feedback": "This is close to strain. Multiply by the 300 mm length to get the extension."
        }
      ],
      "tryAgain": "Only the solid material crosses the cut. First subtract the area of the opening from the outside area. Use \\(F=6{,}000\\,\\mathrm{N}\\), \\(E=200{,}000\\,\\mathrm{MPa}\\) and \\(\\Delta L=(F/A_0)(L_0/E)\\)."
    }
  ],
  "studio-09": [
    {
      "prompt": "A steel strip stretches along its length. Its sides are completely free, and the strain gauge across the width reads a negative value. What can you infer far from the grips?",
      "answer": 2,
      "options": [
        {
          "label": "The sides must be under compression.",
          "feedback": "That would require a sideways load. A lengthwise pull can account for the contraction."
        },
        {
          "label": "A free edge requires zero sideways strain.",
          "feedback": "A free edge can move. Holding its position fixed would require a restraint."
        },
        {
          "label": "The sideways stress can be zero while the strip narrows.",
          "feedback": "The material couples a lengthwise extension to a transverse contraction."
        }
      ],
      "hints": [
        [
          "Concept",
          "What does a free edge tell you about force?"
        ],
        [
          "Setup",
          "Imagine two marks on opposite sides. Must their separation stay fixed?"
        ]
      ],
      "solution": [
        "The unloaded side faces are free of traction. In a uniform tensile test the transverse stress is zero.",
        "For a material with a positive Poisson ratio, \\(\\varepsilon_y=-\\nu\\varepsilon_x\\). The strip narrows under tension."
      ]
    },
    {
      "prompt": "A thin steel sheet is pulled in two directions. Horizontal stress is 80 MPa and vertical stress is 12 MPa. Use E = 200 GPa and ν = 0.30. A gauge runs vertically. Find its signed reading in microstrain.",
      "unit": "µε",
      "answer": -60,
      "tolerance": 0.2,
      "hints": [
        [
          "Concept",
          "Separate direct extension from the sideways response to horizontal tension."
        ],
        [
          "Setup",
          "Use \\(\\varepsilon_y=(\\sigma_y-\\nu\\sigma_x)/E\\). Express the modulus in MPa."
        ]
      ],
      "solution": [
        "The vertical pull contributes \\(12/200{,}000=60\\,\\mu\\varepsilon\\).",
        "The other pull contributes \\(-0.30(80)/200{,}000=-120\\,\\mu\\varepsilon\\). The combined reading is −60 µε."
      ],
      "feedback": "The horizontal pull causes enough contraction to overcome the vertical extension.",
      "mistakes": [
        {
          "value": 60,
          "feedback": "That includes the vertical stress alone. Include the narrowing from the horizontal pull."
        },
        {
          "value": 382,
          "feedback": "This is the horizontal reading. Start with the stress along the vertical gauge."
        }
      ],
      "tryAgain": "Separate direct extension from the sideways response to horizontal tension. Use \\(\\varepsilon_y=(\\sigma_y-\\nu\\sigma_x)/E\\). Express the modulus in MPa."
    },
    {
      "prompt": "Replace the vertical grips with guides that hold the width fixed while the sheet is pulled horizontally at 80 MPa. Keep ν = 0.30. What vertical normal stress must the guides supply? Use tension positive.",
      "unit": "MPa",
      "answer": 24,
      "tolerance": 0.1,
      "hints": [
        [
          "Concept",
          "Fixed width sets the vertical strain to zero."
        ],
        [
          "Setup",
          "Set \\(\\sigma_y-\\nu\\sigma_x=0\\)."
        ]
      ],
      "solution": [
        "The guide must oppose the natural contraction. That takes tension.",
        "The required transverse stress is \\(0.30(80)=24\\,\\mathrm{MPa}\\)."
      ],
      "feedback": "An attached guide can exert the needed outward pull.",
      "mistakes": [
        {
          "value": 0,
          "feedback": "Zero vertical stress would allow the width to shrink."
        },
        {
          "value": -24,
          "feedback": "A compressive load would narrow the sheet further."
        }
      ],
      "tryAgain": "Fixed width sets the vertical strain to zero. Set \\(\\sigma_y-\\nu\\sigma_x=0\\)."
    }
  ],
  "studio-10": [
    {
      "prompt": "A tow link fits between two identical outer plates. One solid pin passes through all three. A centered 6 kN pull enters the middle link, and the outside plates share the load equally. Which force belongs in each calculation?",
      "answer": 2,
      "options": [
        {
          "label": "Pin cut 6 kN, center hole 6 kN, each outer hole 3 kN",
          "feedback": "Isolate the end of the pin that touches only one outer plate. Its cut balances that plate alone."
        },
        {
          "label": "Pin cut 3 kN, center hole 3 kN, each outer hole 3 kN",
          "feedback": "Two shear planes share the pull across the pin. The middle link still passes the full pull into its one hole."
        },
        {
          "label": "Pin cut 3 kN, center hole 6 kN, each outer hole 3 kN",
          "feedback": "Each outer plate takes half through one hole. Each nearby cut balances that same half. The center hole carries the full load."
        }
      ],
      "hints": [
        [
          "Concept",
          "Follow the force from the middle link through the pin to the two outer plates."
        ],
        [
          "Setup",
          "Sketch the pin by itself with one central force and two identical end forces. Then isolate one end."
        ]
      ],
      "solution": [
        "The two identical end forces must add to \\(6\\,\\mathrm{kN}\\), so each is \\(3\\,\\mathrm{kN}\\).",
        "One cut separates each end from the rest of the pin. Shear on that cut balances the 3 kN end force. The center hole receives all 6 kN."
      ]
    },
    {
      "prompt": "A lifting link uses a solid 12 mm pin in symmetric double shear. The middle plate transmits 9.0 kN. Neglect pin bending. Find the average direct shear stress on one pin cut.",
      "unit": "MPa",
      "answer": 39.7887358,
      "tolerance": 0.15,
      "hints": [
        [
          "Concept",
          "There are two shear planes and one central load. Either cut carries half of that load."
        ],
        [
          "Setup",
          "Use one circular area \\(A=\\pi d^2/4\\) and the force on one plane. Express kN in N."
        ]
      ],
      "solution": [
        "Each cut carries \\(9{,}000/2=4{,}500\\,\\mathrm N\\). Its area is \\(\\pi(12)^2/4=36\\pi\\,\\mathrm{mm^2}\\).",
        "The average is \\(4{,}500/(36\\pi)=39.8\\,\\mathrm{N/mm^2}=39.8\\,\\mathrm{MPa}\\)."
      ],
      "feedback": "The two planes share the total load. They each have the full circular area.",
      "mistakes": [
        {
          "value": 79.58,
          "feedback": "The full load divided by one area gives single shear."
        },
        {
          "value": 19.89,
          "feedback": "Use half the load with one area. Dividing by two twice makes the stress too small."
        },
        {
          "value": 0.03979,
          "feedback": "Convert the load from kilonewtons to newtons."
        }
      ],
      "tryAgain": "There are two shear planes and one central load. Either cut carries half of that load. Use one circular area \\(A=\\pi d^2/4\\) and the force on one plane. Express kN in N."
    },
    {
      "prompt": "A 12 mm pin joins an 8 mm thick center link and two 3 mm thick outer plates. A 9.0 kN pull is shared equally by the two outer plates. Find the nominal compressive bearing stress magnitude in one outer plate.",
      "unit": "MPa",
      "answer": 125,
      "tolerance": 0.2,
      "hints": [
        [
          "Concept",
          "Check one hole. Use the force carried by its own plate, along with that plate’s thickness."
        ],
        [
          "Setup",
          "Each outer plate carries \\(P/2\\). The projected area is pin diameter times that plate’s thickness."
        ]
      ],
      "solution": [
        "The outer plate carries \\(4{,}500\\,\\mathrm N\\). Its projected area is \\(12(3)=36\\,\\mathrm{mm^2}\\).",
        "The nominal bearing stress is \\(4{,}500/36=125\\,\\mathrm{MPa}\\) in compression. The center plate has \\(9{,}000/[12(8)]=93.75\\,\\mathrm{MPa}\\).",
        "Here the outer plates carry less force per hole, yet their thinner walls give higher nominal bearing stress."
      ],
      "feedback": "This is an average over the projected area. Actual pressure varies around the hole.",
      "mistakes": [
        {
          "value": 250,
          "feedback": "That puts the entire pull on one outer plate."
        },
        {
          "value": 93.75,
          "feedback": "That result belongs to the center link."
        },
        {
          "value": 39.79,
          "feedback": "The circular pin area belongs to the shear calculation."
        },
        {
          "value": -125,
          "feedback": "Compression is correct. Enter its positive magnitude here."
        }
      ],
      "tryAgain": "Check one hole. Use the force carried by its own plate, along with that plate’s thickness. Each outer plate carries \\(P/2\\). The projected area is pin diameter times that plate’s thickness."
    },
    {
      "prompt": "Two long, uniform strips have equal centered tensile forces, with zero applied moment about each end center. One load enters through a pin, the other through a broad grip. Which conclusion follows from Saint-Venant’s principle?",
      "answer": 1,
      "options": [
        {
          "label": "Both have the same peak pressure at the attachment.",
          "feedback": "The contact shape influences local pressure, even when the total forces and moments agree."
        },
        {
          "label": "Far from the attachments, the stress distributions become similar.",
          "feedback": "Equivalent loading gives similar distant fields in the same geometry. The local details can differ."
        },
        {
          "label": "The stresses are identical exactly one diameter from each pin.",
          "feedback": "There is no universal distance at which every stress pattern becomes identical."
        }
      ],
      "hints": [
        [
          "Concept",
          "What do the two loading arrangements have in common? What differs only near the load application?"
        ],
        [
          "Setup",
          "Compare the net forces and moments, then place an imaginary gauge on a long straight length away from either attachment."
        ]
      ],
      "solution": [
        "The loads are statically equivalent at a common reference section. Stress patterns nearby depend on contact details.",
        "Farther into the same uniform strip the local differences decay. A gauge near the hole can still see a much larger or different strain."
      ]
    }
  ],
  "studio-11": [
    {
      "prompt": "A U-shaped section has a 90 mm wide, 10 mm thick base. Two 10 mm by 30 mm upright sides sit on top. For elastic bending of this uniform material without axial load, how high is the neutral axis above the bottom?",
      "unit": "mm",
      "answer": 13,
      "tolerance": 0.05,
      "hints": [
        [
          "Concept",
          "The broad base contains more material than either upright. The neutral axis should lie below midheight."
        ],
        [
          "Setup",
          "Measure all three centroids from the bottom, then use \\(\\bar y=\\sum A_i y_i/\\sum A_i\\)."
        ]
      ],
      "solution": [
        "The base has area 900 mm² at 5 mm. Each upright has area 300 mm² at 25 mm. The total area is 1,500 mm².",
        "The first moment is \\(900(5)+600(25)=19{,}500\\,\\mathrm{mm^3}\\). Dividing by area gives 13 mm."
      ],
      "feedback": "The larger base moves the centroid downward.",
      "mistakes": [
        {
          "value": 20,
          "feedback": "Half the total height would work for a section symmetric top to bottom."
        },
        {
          "value": 18.33,
          "feedback": "The three rectangles have unequal areas. Weight each height by its area."
        },
        {
          "value": 9,
          "feedback": "Measure the upright centers up from the very bottom, including the 10 mm base."
        }
      ],
      "tryAgain": "The broad base contains more material than either upright. The neutral axis should lie below midheight. Measure all three centroids from the bottom, then use \\(\\bar y=\\sum A_i y_i/\\sum A_i\\)."
    },
    {
      "prompt": "The same channel sags under a load. Its neutral axis is 13 mm above the bottom and its full height is 40 mm. Which longitudinal strain gauge gives the larger absolute reading at the same cut?",
      "answer": 0,
      "options": [
        {
          "label": "The top gauge, in compression",
          "feedback": "It lies 27 mm from the neutral axis. The bottom gauge is only 13 mm away."
        },
        {
          "label": "The lower gauge, in tension",
          "feedback": "The bottom does stretch. The top is farther from the neutral axis and shortens more."
        },
        {
          "label": "Both readings have the same magnitude",
          "feedback": "That would require equal distances to the neutral axis."
        }
      ],
      "hints": [
        [
          "Concept",
          "Picture adjacent sections rotating toward one another at the top."
        ],
        [
          "Setup",
          "Compare 40 − 13 with 13. Which gauge is farther from zero strain?"
        ]
      ],
      "solution": [
        "For elastic bending, axial strain varies linearly with distance from the neutral axis. The top shortens and the bottom stretches.",
        "The ratio of strain magnitudes is \\(27/13\\approx 2.08\\)."
      ]
    }
  ],
  "studio-12": [
    {
      "prompt": "A solid section 40 mm wide and 20 mm tall is replaced by one 20 mm wide and 40 mm tall. How does its second moment about the horizontal centroidal axis change?",
      "answer": 1,
      "options": [
        {
          "label": "It doubles.",
          "feedback": "Depth enters three times. Width enters once."
        },
        {
          "label": "It quadruples.",
          "feedback": "The depth contributes a factor of eight and the width a factor of one half."
        },
        {
          "label": "It increases eightfold.",
          "feedback": "That would keep the original width."
        },
        {
          "label": "It stays fixed.",
          "feedback": "The area stays fixed, but the area farther from the axis now has more influence."
        }
      ],
      "hints": [
        [
          "Concept",
          "Trace the dimension perpendicular to the horizontal axis."
        ],
        [
          "Setup",
          "Compare \\(bh^3/12\\) for the two sections."
        ]
      ],
      "solution": [
        "The ratio is \\((20/40)(40/20)^3=4\\).",
        "For the same material in elastic bending, the new section needs four times the moment to reach the same curvature."
      ]
    },
    {
      "prompt": "A flange 40 mm wide and 10 mm deep has its center 25 mm BELOW the neutral axis of the rail. What does this flange contribute to the second moment about that axis?",
      "unit": "mm⁴",
      "answer": 253333.33333333334,
      "tolerance": 1,
      "hints": [
        [
          "Concept",
          "Square the signed offset from the flange centroid."
        ],
        [
          "Setup",
          "Use \\(I_f=bh^3/12+bh\\,d^2\\)."
        ]
      ],
      "solution": [
        "About the flange center, \\(\\bar I=40(10)^3/12=3333.33\\,\\mathrm{mm}^4\\).",
        "The shift contributes \\(400(-25)^2=250000\\,\\mathrm{mm}^4\\). Add the terms to get \\(253333.33\\,\\mathrm{mm}^4\\)."
      ],
      "feedback": "Both terms are positive for this solid flange.",
      "mistakes": [
        {
          "value": 250000,
          "feedback": "You found the shift. Include the flange’s own contribution."
        },
        {
          "value": 3333.33,
          "feedback": "Your axis goes through the flange. Move it to the rail’s neutral axis."
        },
        {
          "value": -246666.67,
          "feedback": "The negative offset belongs inside the square."
        }
      ],
      "tryAgain": "Square the signed offset from the flange centroid. Use \\(I_f=bh^3/12+bh\\,d^2\\)."
    },
    {
      "prompt": "An ideal rectangular tube has sharp corners. Its outside measures 50 mm wide by 40 mm tall. Its centered opening measures 30 mm wide by 20 mm tall. Find the second moment about the horizontal centroidal axis.",
      "unit": "mm⁴",
      "answer": 246666.66666666666,
      "tolerance": 1,
      "hints": [
        [
          "Concept",
          "The opening and outside have a common centerline."
        ],
        [
          "Setup",
          "Use \\(I=(b_o h_o^3-b_i h_i^3)/12\\)."
        ]
      ],
      "solution": [
        "The complete rectangle contributes \\(50(40)^3/12=266666.67\\,\\mathrm{mm}^4\\).",
        "Subtract \\(30(20)^3/12=20000\\,\\mathrm{mm}^4\\) for the opening. The result is \\(246666.67\\,\\mathrm{mm}^4\\).",
        "Check by splitting the tube into two full-width flanges and two short side walls without corner overlap."
      ],
      "feedback": "The result is smaller than the solid rectangle’s second moment.",
      "mistakes": [
        {
          "value": 266666.67,
          "feedback": "Account for the missing material."
        },
        {
          "value": 286666.67,
          "feedback": "An opening removes the contribution of that area."
        },
        {
          "value": 371666.67,
          "feedback": "You found the moment about the vertical centerline. Cube the height here."
        }
      ],
      "tryAgain": "The opening and outside have a common centerline. Use \\(I=(b_o h_o^3-b_i h_i^3)/12\\)."
    }
  ],
  "studio-13": [
    {
      "prompt": "A hoist bracket is a straight, uniform cantilever with a downward force at the right tip. At an interior section, far from either end, what does a lengthwise gauge on its upper face read?",
      "answer": 1,
      "options": [
        {
          "label": "Negative strain",
          "feedback": "A simply supported rail under a central downward force shortens on top. Sketch the shape of this cantilever instead."
        },
        {
          "label": "Positive strain",
          "feedback": "The top lies on the outside of the bend. The upper fibers lengthen."
        },
        {
          "label": "Zero strain",
          "feedback": "The centroidal layer has zero bending strain. An ordinary upper face is offset from it."
        }
      ],
      "hints": [
        [
          "Concept",
          "Imagine drawing two lengthwise stripes on a ruler, then holding its left end and bending the free end downward."
        ],
        [
          "Setup",
          "Use upward-positive \\(y\\) and the moment on the right face of the left piece. The tip force produces a negative internal bending moment."
        ]
      ],
      "solution": [
        "At the top face, \\(y>0\\). Throughout the interior, the curvature is negative and \\(M<0\\).",
        "For pure bending strain, \\(\\varepsilon_x=-My/(EI)\\), so the gauge gives a positive reading. The same downward force direction can produce opposite signs under different support conditions."
      ]
    },
    {
      "prompt": "A rectangular steel arm is 20 mm wide and 30 mm deep. At an interior cut its bending moment is −90 N·m. Using upward-positive y and positive sagging moment, find the signed normal stress at the top face. Assume bending alone.",
      "unit": "MPa",
      "answer": 30,
      "tolerance": 0.1,
      "hints": [
        [
          "Concept",
          "A negative moment puts the top in tension. Use the horizontal centroidal axis."
        ],
        [
          "Setup",
          "Convert the moment to N·mm. Use \\(I=bh^3/12\\), \\(y=+h/2\\), and \\(\\sigma_x=-My/I\\)."
        ]
      ],
      "solution": [
        "\\(I=20(30)^3/12=45{,}000\\,\\mathrm{mm}^4\\) and \\(y=+15\\,\\mathrm{mm}\\).",
        "\\(M=-90{,}000\\,\\mathrm{N\\,mm}\\), so \\(\\sigma_x=-(-90{,}000)(15)/45{,}000=+30\\,\\mathrm{MPa}\\)."
      ],
      "feedback": "The top stretches under this negative moment.",
      "mistakes": [
        {
          "value": -30,
          "feedback": "The top has positive y, and the moment is negative. Keep the leading minus sign."
        },
        {
          "value": 0.03,
          "feedback": "Convert the 90 N·m to 90,000 N·mm."
        },
        {
          "value": 60,
          "feedback": "Measure the top from the neutral axis, halfway up the section. The 30 mm is the full depth."
        },
        {
          "value": 67.5,
          "feedback": "The vertical depth is cubed when finding I about the horizontal axis."
        }
      ],
      "tryAgain": "A negative moment puts the top in tension. Use the horizontal centroidal axis. Convert the moment to N·mm. Use \\(I=bh^3/12\\), \\(y=+h/2\\), and \\(\\sigma_x=-My/I\\)."
    },
    {
      "prompt": "A new test gives +80 microstrain at a gauge 16 mm below a neutral axis. At the same section, what should a gauge 6 mm above the axis read? Both gauges run lengthwise. Assume bending alone.",
      "unit": "με",
      "answer": -30,
      "tolerance": 0.15,
      "hints": [
        [
          "Concept",
          "Both gauges see the same curvature at this cut. One is above the neutral line and the other lies below it."
        ],
        [
          "Setup",
          "Strain varies linearly with signed height. Use \\(\\varepsilon_2/\\varepsilon_1=y_2/y_1\\)."
        ]
      ],
      "solution": [
        "The two signed heights are \\(y_1=-16\\,\\mathrm{mm}\\) and \\(y_2=+6\\,\\mathrm{mm}\\).",
        "\\(\\varepsilon_2=(80)(6/-16)=-30\\,\\mu\\varepsilon\\). The upper gauge is closer to the axis and shortens."
      ],
      "feedback": "The smaller distance reduces the magnitude, and crossing the axis reverses the sign.",
      "mistakes": [
        {
          "value": 30,
          "feedback": "The gauges lie on opposite sides of the axis."
        },
        {
          "value": -213.33,
          "feedback": "The second gauge lies closer. Its reading must have smaller magnitude."
        },
        {
          "value": -80,
          "feedback": "That would require a second gauge exactly 16 mm above the axis."
        }
      ],
      "tryAgain": "Both gauges see the same curvature at this cut. One is above the neutral line and the other lies below it. Strain varies linearly with signed height. Use \\(\\varepsilon_2/\\varepsilon_1=y_2/y_1\\)."
    },
    {
      "prompt": "Replace a uniform elastic rail by one with exactly the same shape and twice the modulus. Keep the same supports and prescribed forces on a simply supported beam. Ignore self-weight. What changes at a section carrying a nonzero moment?",
      "answer": 2,
      "options": [
        {
          "label": "Peak stress and curvature both halve.",
          "feedback": "Check the free body. Forces and distances are unchanged, and so is the moment."
        },
        {
          "label": "Peak stress doubles, curvature stays fixed.",
          "feedback": "That would apply if the same curvature were imposed. Here the loads are prescribed."
        },
        {
          "label": "Peak stress stays fixed, curvature halves.",
          "feedback": "Doubling EI halves the curvature under a given moment. The geometric stress distribution must carry the same moment."
        }
      ],
      "hints": [
        [
          "Concept",
          "Separate the equilibrium calculation from the elastic response."
        ],
        [
          "Setup",
          "Compare \\(\\kappa=M/(EI)\\) with \\(|\\sigma|_{\\max}=|M|c/I\\)."
        ]
      ],
      "solution": [
        "The support reactions and internal moment are unchanged for this statically determinate beam. The shape fixes the outer distance and second moment of area.",
        "Doubling the modulus halves the curvature and the gauge strain at a given height. Multiplying that strain by twice the modulus gives the original stress."
      ]
    }
  ],
  "studio-14": [
    {
      "prompt": "A beam carries a constant, nonzero bending moment over a region with no applied couples or discontinuities. What longitudinal shear flow is needed there between bonded layers solely because of bending? Assume a uniform section.",
      "answer": 1,
      "options": [
        {
          "label": "Larger moments always require more flow.",
          "feedback": "Compare the axial force in the upper layer at two nearby cuts. Does the force change along the beam?"
        },
        {
          "label": "Zero, because the two end forces in each layer balance.",
          "feedback": "The transverse shear equals the slope of the moment diagram. A flat diagram requires zero shear flow even while bending stress is present."
        },
        {
          "label": "It depends only on the adhesive width.",
          "feedback": "Width converts shear flow to a mean stress. Find the flow first."
        }
      ],
      "hints": [
        [
          "Concept",
          "Sketch the moment diagram for this region."
        ],
        [
          "Setup",
          "With a constant section, compare \\(M_1Q/I\\) and \\(M_2Q/I\\)."
        ]
      ],
      "solution": [
        "The flange force has the same magnitude at both ends. The difference is zero, so the glue transfers no net longitudinal force in this region.",
        "Equivalently, \\(V=dM/dx=0\\). Thus \\(q=VQ/I=0\\), even though \\(\\sigma_x=-My/I\\) can be nonzero."
      ]
    },
    {
      "prompt": "A built-up beam has an upper plate 50 mm wide and 8 mm thick. Its center lies 15 mm above the neutral axis of the whole beam. Given a 900 N shear and a whole-section second moment of 300,000 mm⁴, find the magnitude of the shear flow along the joint below this plate.",
      "unit": "N/mm",
      "answer": 18,
      "tolerance": 0.03,
      "hints": [
        [
          "Concept",
          "Keep everything above the joint. The kept area is the entire upper plate."
        ],
        [
          "Setup",
          "Find \\(Q=A^\\prime\\bar y^\\prime\\), then use \\(q=|V|Q/I\\)."
        ]
      ],
      "solution": [
        "The plate has area \\(50(8)=400\\,\\mathrm{mm^2}\\). Its first moment is \\(Q=400(15)=6{,}000\\,\\mathrm{mm^3}\\).",
        "Then \\(q=900(6{,}000)/300{,}000=18\\,\\mathrm{N/mm}\\). The width in contact only enters when computing stress."
      ],
      "feedback": "Each millimeter of joint transfers 18 N under this uniform flow.",
      "mistakes": [
        {
          "value": 6000,
          "feedback": "That is the first moment in cubic millimeters. Use it with the given shear and second moment."
        },
        {
          "value": 0.36,
          "feedback": "Dividing by the 50 mm plate width changes the units to stress. Stop at force per length."
        },
        {
          "value": 1.2,
          "feedback": "Area alone misses the centroid distance from the neutral axis."
        }
      ],
      "tryAgain": "Keep everything above the joint. The kept area is the entire upper plate. Find \\(Q=A^\\prime\\bar y^\\prime\\), then use \\(q=|V|Q/I\\)."
    },
    {
      "prompt": "A bonded strip must transfer a uniform flow of 18 N/mm. Only a 6 mm wide band of the strip is bonded. What is the mean shear stress over this band?",
      "unit": "MPa",
      "answer": 3,
      "tolerance": 0.015,
      "hints": [
        [
          "Concept",
          "Picture a 1 mm length of bond. How many square millimeters of glue are carrying 18 N?"
        ],
        [
          "Setup",
          "Use \\(\\overline\\tau=q/b\\) and \\(1\\,\\mathrm{N/mm^2}=1\\,\\mathrm{MPa}\\)."
        ]
      ],
      "solution": [
        "The bonded area in 1 mm of joint is \\(6(1)=6\\,\\mathrm{mm^2}\\).",
        "The mean shear stress is \\(18/6=3\\,\\mathrm{MPa}\\). Actual stress may vary across this width."
      ],
      "feedback": "A narrower contact raises the mean stress at a given flow.",
      "mistakes": [
        {
          "value": 108,
          "feedback": "Multiplying by a length gives a force. Divide by the contact width to obtain a stress."
        },
        {
          "value": 18,
          "feedback": "That is the flow in N/mm. The bond is 6 mm wide."
        }
      ],
      "tryAgain": "Picture a 1 mm length of bond. How many square millimeters of glue are carrying 18 N? Use \\(\\overline\\tau=q/b\\) and \\(1\\,\\mathrm{N/mm^2}=1\\,\\mathrm{MPa}\\)."
    },
    {
      "prompt": "A single row of identical fasteners transfers a uniform shear flow of 18 N/mm. Each fastener has an allowable transverse load of 540 N. Find the largest spacing permitted by this load limit alone.",
      "unit": "mm",
      "answer": 30,
      "tolerance": 0.05,
      "hints": [
        [
          "Concept",
          "Assign each interior fastener the length halfway to its neighbors."
        ],
        [
          "Setup",
          "At the largest permitted spacing, \\(q s=F_{\\rm allow}\\)."
        ]
      ],
      "solution": [
        "Each interior fastener carries \\(18s\\) newtons for a spacing \\(s\\) in millimeters.",
        "At the limiting load, \\(s=540/18=30\\,\\mathrm{mm}\\). Spacing at 35 mm would require \\(630\\,\\mathrm N\\), above the allowable load."
      ],
      "feedback": "Spacing above 30 mm would overload an interior fastener under these assumptions.",
      "mistakes": [
        {
          "value": 60,
          "feedback": "One row carries all the flow. At 60 mm the force is 1,080 N."
        },
        {
          "value": 15,
          "feedback": "A 15 mm spacing is within the limit, but there is room to increase it. Each fastener serves one full spacing."
        }
      ],
      "tryAgain": "Assign each interior fastener the length halfway to its neighbors. At the largest permitted spacing, \\(q s=F_{\\rm allow}\\)."
    },
    {
      "prompt": "A symmetric I-beam carries 1,440 N of transverse shear. The web is 3 mm thick, each flange is 5 mm thick, and the overall depth is 90 mm. Estimate the peak stress using the thin-web approximation.",
      "unit": "MPa",
      "answer": 6,
      "tolerance": 0.015,
      "hints": [
        [
          "Concept",
          "Trace the clear web height between the two flanges."
        ],
        [
          "Setup",
          "Use \\(A_{\\rm web}=t_{\\rm web}(H-2t_{\\rm flange})\\), then \\(\\tau_{\\max}\\approx |V|/A_{\\rm web}\\)."
        ]
      ],
      "solution": [
        "The clear height is \\(90-2(5)=80\\,\\mathrm{mm}\\). The web area is \\(3(80)=240\\,\\mathrm{mm^2}\\).",
        "The estimate gives \\(1{,}440/240=6\\,\\mathrm{MPa}\\). It assigns essentially all vertical shear to the web."
      ],
      "feedback": "This web-area approximation is specific to thin-web sections.",
      "mistakes": [
        {
          "value": 5.333,
          "feedback": "The 90 mm dimension includes both flanges."
        },
        {
          "value": 5.647,
          "feedback": "Subtract both flange thicknesses before finding web area."
        },
        {
          "value": 9,
          "feedback": "The factor of three halves belongs to the solid rectangle formula."
        }
      ],
      "tryAgain": "Trace the clear web height between the two flanges. Use \\(A_{\\rm web}=t_{\\rm web}(H-2t_{\\rm flange})\\), then \\(\\tau_{\\max}\\approx |V|/A_{\\rm web}\\)."
    }
  ],
  "studio-15": [
    {
      "prompt": "The same internal torque acts at two sections of a uniform round shaft. A mark on the surface rotates 0.8° relative to the fixed end. A dot halfway out on that same cross section moves through what angle?",
      "answer": 1,
      "options": [
        {
          "label": "0.4°",
          "feedback": "Half the radius gives half the arc length. What happens to the angle?"
        },
        {
          "label": "0.8°",
          "feedback": "The whole circular section turns together. The halfway dot travels half the distance."
        },
        {
          "label": "1.6°",
          "feedback": "The smaller circle does not require extra rotation to stay attached to the outer material."
        }
      ],
      "hints": [
        [
          "Concept",
          "Sketch a radius passing through both points."
        ],
        [
          "Setup",
          "Rotate the radius once. Compare the angle and the two arcs."
        ]
      ],
      "solution": [
        "Both dots turn through \\(\\theta=0.8^\\circ\\).",
        "Arc length \\(s=\\rho\\theta\\) uses radians. For a fixed angle the distance is proportional to radius."
      ]
    },
    {
      "prompt": "A straight solid 16 mm shaft transmits 18 N·m. What is the shear stress at the surface, away from changes of section?",
      "unit": "MPa",
      "answer": 22.381163872297783,
      "tolerance": 0.04,
      "hints": [
        [
          "Concept",
          "Use 8 mm as the distance to the surface and 16 mm as the diameter."
        ],
        [
          "Setup",
          "Find \\(J=\\pi D^4/32\\), then \\(\\tau=TR/J\\)."
        ]
      ],
      "solution": [
        "The torque equals \\(18{,}000\\,\\mathrm{N\\,mm}\\). The polar second moment is \\(6433.98\\,\\mathrm{mm}^4\\).",
        "At the surface \\(\\tau=18{,}000(8)/6433.98=22.38\\,\\mathrm{MPa}\\)."
      ],
      "feedback": "The stress is proportional to the distance from the center.",
      "mistakes": [
        {
          "value": 44.76232774459557,
          "feedback": "You used the diameter as the moment arm. Use the radius."
        },
        {
          "value": 0.02238116387229778,
          "feedback": "Convert torque to N·mm first."
        },
        {
          "value": 11.190581936148892,
          "feedback": "This is the stress halfway out, at a 4 mm radius."
        }
      ],
      "tryAgain": "Use 8 mm as the distance to the surface and 16 mm as the diameter. Find \\(J=\\pi D^4/32\\), then \\(\\tau=TR/J\\)."
    },
    {
      "prompt": "Keep the solid 16 mm shaft, 18 N·m torque and polar second moment of 6433.98 mm⁴. Over a 600 mm length, how many degrees does it twist if the shear modulus is 75 GPa?",
      "unit": "degrees",
      "answer": 1.2823462304733375,
      "tolerance": 0.006,
      "hints": [
        [
          "Concept",
          "The stiffness of the material is needed for the twist."
        ],
        [
          "Setup",
          "Use \\(G=75{,}000\\,\\mathrm{MPa}\\) and \\(\\theta=TL/(GJ)\\) before converting units."
        ]
      ],
      "solution": [
        "The result in radians is \\((18{,}000)(600)/(75{,}000\\times6433.98)=0.02238\\).",
        "Multiply by \\(180/\\pi\\) to get \\(1.282^\\circ\\)."
      ],
      "feedback": "The angle carries the full length dependence.",
      "mistakes": [
        {
          "value": 0.02238116387229778,
          "feedback": "The numerical answer you have is in radians. Convert it to degrees."
        },
        {
          "value": 1282.3462304733375,
          "feedback": "Check the conversion from gigapascals to megapascals."
        }
      ],
      "tryAgain": "The stiffness of the material is needed for the twist. Use \\(G=75{,}000\\,\\mathrm{MPa}\\) and \\(\\theta=TL/(GJ)\\) before converting units."
    },
    {
      "prompt": "The 16 mm solid round shaft is replaced by a rectangular bar in pure torsion. Which point on the rectangular section should you check first for peak shear, well away from the ends?",
      "answer": 2,
      "options": [
        {
          "label": "A corner",
          "feedback": "Two free edges meet there. A shear vector tangent to both must vanish."
        },
        {
          "label": "Midpoint of a short side",
          "feedback": "The long side carries the higher peak."
        },
        {
          "label": "Midpoint of a long side",
          "feedback": "Use a rectangular torsion relation with the longer dimension identified explicitly."
        }
      ],
      "hints": [
        [
          "Concept",
          "The circular distribution relied on the section turning as a disk."
        ],
        [
          "Setup",
          "Mark the free boundaries and the midpoints of the long edges."
        ]
      ],
      "solution": [
        "Shear on the cross section runs parallel to each free boundary at its edge. At the corner two perpendicular edge directions meet.",
        "For the solid rectangle, maximum shear occurs at the long-side midpoints. Choose the stress factor using the long-to-short aspect ratio."
      ]
    }
  ],
  "studio-16": [
    {
      "prompt": "An inclined cut runs up and to the right at 30° above +x. You keep the piece below that line. Which angle describes the outward normal, measured counterclockwise from +x?",
      "answer": 2,
      "options": [
        {
          "label": "+30°",
          "feedback": "That direction runs along the cut. The normal must be perpendicular to it."
        },
        {
          "label": "−60°",
          "feedback": "That is the normal pointing into the piece below the line. It belongs to the opposite face."
        },
        {
          "label": "+120°",
          "feedback": "The outward normal of the piece below the line must point above it. Adding 90° to 30° gives 120°."
        },
        {
          "label": "+60°",
          "feedback": "The angle between this direction and the cut would be only 30°. Check for a right angle."
        }
      ],
      "hints": [
        [
          "Concept",
          "Draw a short arrow that points out of the material you kept."
        ],
        [
          "Setup",
          "Two possible normal directions are separated by 180°. Take the one that points up and left."
        ]
      ],
      "solution": [
        "Rotate the drawn line by \\(90^\\circ\\). The upper-left candidate has angle \\(30^\\circ+90^\\circ=120^\\circ\\).",
        "The opposite normal belongs to the other piece. Both are normals to the same physical cut but only one points out of the retained piece."
      ]
    },
    {
      "prompt": "A bar carries a uniform tensile stress of 48 MPa along +x. A face normal points 60° counterclockwise from +x. Find the normal stress on that face. Use tension positive.",
      "unit": "MPa",
      "answer": 12,
      "tolerance": 0.03,
      "hints": [
        [
          "Concept",
          "Both the projection of the force and the area of the inclined face depend on the angle."
        ],
        [
          "Setup",
          "Use \\(\\sigma=\\sigma_x\\cos^2\\phi\\) for a bar loaded in tension alone."
        ]
      ],
      "solution": [
        "The perpendicular component of the force is \\(F\\cos 60^\\circ=F/2\\). The face has area \\(A_0/\\cos60^\\circ=2A_0\\).",
        "Thus \\(\\sigma=(F/2)/(2A_0)=48/4=12\\,\\mathrm{MPa}\\)."
      ],
      "feedback": "One factor of one half comes from the force, and another comes from the area.",
      "mistakes": [
        {
          "value": 24,
          "feedback": "You projected the force once. The exposed area is also larger."
        },
        {
          "value": 36,
          "feedback": "Check whether the 60° describes the face or its normal."
        },
        {
          "value": -12,
          "feedback": "A tensile bar pulls outward across this face."
        }
      ],
      "tryAgain": "Both the projection of the force and the area of the inclined face depend on the angle. Use \\(\\sigma=\\sigma_x\\cos^2\\phi\\) for a bar loaded in tension alone."
    },
    {
      "prompt": "The same 48 MPa tensile bar has a face normal at −30° from +x. Define positive tangent as 90° counterclockwise from the normal. Find the signed shear stress on this face.",
      "unit": "MPa",
      "answer": 20.78460969,
      "tolerance": 0.04,
      "hints": [
        [
          "Concept",
          "Draw the tangent. It points up and right. The rightward force has a positive component along it."
        ],
        [
          "Setup",
          "Use \\(\\tau=-(\\sigma_x/2)\\sin(2\\phi)\\) for simple tension."
        ]
      ],
      "solution": [
        "Twice the normal angle is \\(-60^\\circ\\). Its sine is \\(-\\sqrt{3}/2\\).",
        "\\(\\tau=-24(-\\sqrt3/2)=+20.78\\,\\mathrm{MPa}\\)."
      ],
      "feedback": "The positive tangent points partly in the direction of the tensile force.",
      "mistakes": [
        {
          "value": -20.78460969,
          "feedback": "The minus sign in the formula multiplies a negative sine."
        },
        {
          "value": 12,
          "feedback": "Use the doubled angle inside the sine."
        },
        {
          "value": 24,
          "feedback": "That is the largest possible magnitude. This normal is 15° away from the maximum-shear orientation."
        }
      ],
      "tryAgain": "Draw the tangent. It points up and right. The rightward force has a positive component along it. Use \\(\\tau=-(\\sigma_x/2)\\sin(2\\phi)\\) for simple tension."
    },
    {
      "prompt": "At a new point the only stress on the original faces is negative shear, −18 MPa. Which pair acts on a face with its normal at +45° from +x?",
      "answer": 0,
      "options": [
        {
          "label": "18 MPa compression, zero shear",
          "feedback": "Reversing both original shear pairs reverses the diagonal pull into compression."
        },
        {
          "label": "18 MPa tension, zero shear",
          "feedback": "That result would require a positive shear on the original faces."
        },
        {
          "label": "Zero normal stress, 18 MPa shear",
          "feedback": "These components occur on the original faces. Rotate the normal first."
        }
      ],
      "hints": [
        [
          "Concept",
          "Reverse every pure-shear arrow in the shaft example."
        ],
        [
          "Setup",
          "With \\(\\sigma_x=\\sigma_y=0\\), use \\(\\sigma=\\tau_{xy}\\sin2\\phi\\) and \\(\\tau=\\tau_{xy}\\cos2\\phi\\)."
        ]
      ],
      "solution": [
        "The doubled angle is \\(90^\\circ\\). Its sine is one and its cosine is zero.",
        "The original shear therefore gives \\(\\sigma=-18\\,\\mathrm{MPa}\\) and \\(\\tau=0\\). The face is in compression."
      ]
    },
    {
      "prompt": "A new plane stress state has σx = 65 MPa, σy = −15 MPa and τxy = +10 MPa. On a face with its outward normal 30° counterclockwise from +x, find the signed shear stress. Use the tangent 90° counterclockwise from the normal.",
      "unit": "MPa",
      "answer": -29.64101615,
      "tolerance": 0.05,
      "hints": [
        [
          "Concept",
          "Keep the order x minus y throughout. The second normal stress is compressive."
        ],
        [
          "Setup",
          "Use \\(\\tau=-[(\\sigma_x-\\sigma_y)/2]\\sin 2\\phi+\\tau_{xy}\\cos 2\\phi\\)."
        ]
      ],
      "solution": [
        "Half the difference is \\([65-(-15)]/2=40\\,\\mathrm{MPa}\\). The doubled angle is \\(60^\\circ\\).",
        "\\(\\tau=-40\\sin60^\\circ+10\\cos60^\\circ=-34.64+5=-29.64\\,\\mathrm{MPa}\\). This shear points opposite the chosen tangent."
      ],
      "feedback": "The shear points opposite the positive tangent.",
      "mistakes": [
        {
          "value": 39.641,
          "feedback": "Check the negative sign on the sine term."
        },
        {
          "value": -11.34,
          "feedback": "Use the angle 60°, twice the physical rotation."
        },
        {
          "value": -16.65,
          "feedback": "Check the subtraction of the negative normal stress. The half difference is 40 MPa."
        }
      ],
      "tryAgain": "Keep the order x minus y throughout. The second normal stress is compressive. Use \\(\\tau=-[(\\sigma_x-\\sigma_y)/2]\\sin 2\\phi+\\tau_{xy}\\cos 2\\phi\\)."
    }
  ],
  "studio-17": [
    {
      "prompt": "A cut with outward normal pointing right carries 70 MPa tension and 40 MPa shear pointing down. Using Shigley’s clockwise-up convention, where does this face plot?",
      "answer": 1,
      "options": [
        {
          "label": "70 to the right and 40 down",
          "feedback": "The arrow points down on the physical face. Think about its turning effect around the center."
        },
        {
          "label": "70 to the right and 40 up",
          "feedback": "A downward force on the right turns the square clockwise. Clockwise plots above the normal stress axis."
        },
        {
          "label": "70 to the left and 40 up",
          "feedback": "The face is in tension. Tensile stresses plot on the right."
        }
      ],
      "hints": [
        [
          "Concept",
          "Draw the shear arrow on the right side of a wheel."
        ],
        [
          "Setup",
          "Pick the horizontal coordinate from the normal stress and the vertical coordinate from the sense of rotation."
        ]
      ],
      "solution": [
        "The horizontal coordinate is +70 MPa. The arrow tends to spin the element clockwise, so the plotted vertical coordinate is +40 MPa in this convention.",
        "The corresponding signed tensor shear is −40 MPa. The drawing convention specifies which way the vertical coordinate increases."
      ]
    },
    {
      "prompt": "For \\(\\sigma_x=70\\), \\(\\sigma_y=10\\), \\(\\tau_{xy}=-40\\) MPa, find the larger in-plane principal stress.",
      "unit": "MPa",
      "answer": 90.0,
      "tolerance": 0.02,
      "hints": [
        [
          "Concept",
          "At a principal point the shear is zero."
        ],
        [
          "Setup",
          "The center is the average. The radius uses the half-difference and the shear magnitude."
        ]
      ],
      "solution": [
        "\\(C=(70+10)/2=40\\) MPa. \\(R=\\sqrt{30^2+40^2}=50\\) MPa.",
        "\\(\\sigma_\\mathrm{high}=40+50=90\\) MPa. The other intercept is −10 MPa."
      ],
      "feedback": "The normal stress at the right edge exceeds either original tensile reading.",
      "mistakes": [
        {
          "value": 40,
          "feedback": "That is the center of the circle."
        },
        {
          "value": 50,
          "feedback": "That is the radius. Add the center coordinate."
        },
        {
          "value": -10,
          "feedback": "This is the left intercept."
        }
      ],
      "tryAgain": "At a principal point the shear is zero. The center is the average. The radius uses the half-difference and the shear magnitude."
    },
    {
      "prompt": "Use the same state \\((70,10,-40)\\) MPa. What signed angle from the positive x direction to a face normal gives the larger principal stress? Use the range −90° to +90°, with counterclockwise positive.",
      "unit": "degrees",
      "answer": -26.56505117707799,
      "tolerance": 0.06,
      "hints": [
        [
          "Concept",
          "The original right face plots above the axis. Choose the shorter turn from there to the right intercept."
        ],
        [
          "Setup",
          "The radius from the center to the original point goes 30 right and 40 up. Turn it clockwise, then halve that angle."
        ]
      ],
      "solution": [
        "Moving to the right intercept requires a clockwise turn of \\(\\tan^{-1}(40/30)=53.13^\\circ\\) on the plot.",
        "The actual normal turns \\(-53.13^\\circ/2=-26.565^\\circ\\). Substituting gives zero shear and 90 MPa tension."
      ],
      "feedback": "You turned the face normal clockwise and halved the plotted angle.",
      "mistakes": [
        {
          "value": -53.13010235415598,
          "feedback": "This is the turn on the circle. Halve it for the physical face."
        },
        {
          "value": 26.56505117707799,
          "feedback": "Check the clockwise direction from the starting point."
        },
        {
          "value": 63.43494882292201,
          "feedback": "That direction gives the smaller principal stress."
        }
      ],
      "tryAgain": "The original right face plots above the axis. Choose the shorter turn from there to the right intercept. The radius from the center to the original point goes 30 right and 40 up. Turn it clockwise, then halve that angle."
    },
    {
      "prompt": "A plane-stress element has in-plane principal stresses of −95 and −35 MPa. Find the absolute maximum shear magnitude in three dimensions.",
      "unit": "MPa",
      "answer": 47.5,
      "tolerance": 0.02,
      "hints": [
        [
          "Concept",
          "What does zero stress through the thickness do to the range?"
        ],
        [
          "Setup",
          "Order all three principal stresses and take half the largest gap."
        ]
      ],
      "solution": [
        "In descending order the stresses are 0, −35 and −95 MPa.",
        "The largest radius is \\([0-(-95)]/2=47.5\\) MPa. In-plane rotation alone would give 30 MPa."
      ],
      "feedback": "A free surface supplies the zero principal stress above both compressive values.",
      "mistakes": [
        {
          "value": 30,
          "feedback": "That is the in-plane result. Include the thickness direction."
        },
        {
          "value": 95,
          "feedback": "This is the diameter. The maximum shear magnitude is a radius."
        }
      ],
      "tryAgain": "What does zero stress through the thickness do to the range? Order all three principal stresses and take half the largest gap."
    }
  ],
  "studio-18": [
    {
      "prompt": "A T rail has 1000 mm² area, a horizontal second moment of 208333 mm⁴, and the top surface 15 mm above the centroid. Keep a sagging moment of 120000 N·mm. How large a centric pull makes just the top surface stress zero?",
      "unit": "N",
      "answer": 8640,
      "tolerance": 1,
      "hints": [
        [
          "Concept",
          "Find the size of the bending compression at the top."
        ],
        [
          "Setup",
          "At the top set \\(N/A-My/I=0\\)."
        ]
      ],
      "solution": [
        "Bending compression is \\(120000(15)/208333\\approx8.64\\) MPa.",
        "The necessary tension is \\(8.64(1000)=8640\\) N. Any further increase leaves the whole section in tension."
      ],
      "feedback": "The centric pull cancels the bending compression at the upper edge.",
      "mistakes": [
        {
          "value": 8.64,
          "feedback": "That is the stress in MPa. Multiply by the cross-sectional area."
        },
        {
          "value": 20160,
          "feedback": "Use the distance to the top surface."
        }
      ],
      "tryAgain": "Find the size of the bending compression at the top. At the top set \\(N/A-My/I=0\\)."
    },
    {
      "prompt": "Use the 20 mm solid shaft. The 2000 N pull has offsets y = −12 mm and z = +9 mm. At a point 6 mm above and 8 mm to the right of the center, what is the total normal stress? Use positive tension and I = 7853.98 mm⁴.",
      "unit": "MPa",
      "answer": 6.366197723675813,
      "tolerance": 0.02,
      "hints": [
        [
          "Concept",
          "The two bending contributions can cancel at a point on the rim."
        ],
        [
          "Setup",
          "Use \\(\\sigma_x=N/A+(18000z-24000y)/I\\)."
        ]
      ],
      "solution": [
        "Here \\(18000(8)-24000(6)=0\\). The bending neutral line passes through this point.",
        "The axial contribution remains \\(2000/(100\\pi)=6.37\\) MPa."
      ],
      "feedback": "This point lies on the bending neutral line. The axial stress is still present.",
      "mistakes": [
        {
          "value": 0,
          "feedback": "You stopped after adding the two bending contributions."
        },
        {
          "value": 44.56,
          "feedback": "That is the value at a different location on the rim."
        }
      ],
      "tryAgain": "The two bending contributions can cancel at a point on the rim. Use \\(\\sigma_x=N/A+(18000z-24000y)/I\\)."
    },
    {
      "prompt": "The link pulls in the opposite direction along the very same eccentric line. The independent torque stays fixed. Which of the loads change sign?",
      "answer": 2,
      "options": [
        {
          "label": "The axial force only",
          "feedback": "The position vector remains fixed and the entire force reverses."
        },
        {
          "label": "Both bending moments and the independent torque",
          "feedback": "The twisting couple has a separate source."
        },
        {
          "label": "The axial force and both bending moments",
          "feedback": "Reversing the eccentric force reverses its cross product with the unchanged offset."
        }
      ],
      "hints": [
        [
          "Concept",
          "Distinguish this experiment from adding a separate centric compression."
        ],
        [
          "Setup",
          "Compare \\(\\mathbf r\\times\\mathbf F\\) with \\(\\mathbf r\\times(-\\mathbf F)\\)."
        ]
      ],
      "solution": [
        "Both bending moments arise from the same eccentric link. Both change sign when its force reverses. The independently supplied torque remains as before."
      ]
    },
    {
      "prompt": "Another surface point has 60 MPa axial tension, no normal stress in the tangent direction, and 40 MPa shear. Find the largest principal stress at this point.",
      "unit": "MPa",
      "answer": 80,
      "tolerance": 0.01,
      "hints": [
        [
          "Concept",
          "Use a circle for this one point."
        ],
        [
          "Setup",
          "Find \\(C=\\sigma_x/2\\), then \\(R=\\sqrt{C^2+\\tau^2}\\)."
        ]
      ],
      "solution": [
        "\\(C=30\\) MPa and \\(R=50\\) MPa. The principal values in the plane are 80 and −20 MPa.",
        "The free radial direction adds zero. The largest of the three is 80 MPa."
      ],
      "feedback": "Keeping the shear and normal entries separate gives the correct principal value.",
      "mistakes": [
        {
          "value": 100,
          "feedback": "Adding the normal stress and shear magnitude does not give a principal stress."
        },
        {
          "value": 50,
          "feedback": "That is the radius. Add the center coordinate."
        }
      ],
      "tryAgain": "Use a circle for this one point. Find \\(C=\\sigma_x/2\\), then \\(R=\\sqrt{C^2+\\tau^2}\\)."
    }
  ],
  "studio-19": [
    {
      "prompt": "One straight cylindrical pin lies across two separate flat pads. The pin bears on its curved side. The left pad carries 80 N along 8 mm of pin length. The right carries 120 N along 10 mm. Which model gives the local pressure at the left pad, away from its ends?",
      "answer": 1,
      "options": [
        {
          "label": "Sphere on a plane, 80 N",
          "feedback": "An end view hides the pin length. Follow the straight generator of the pin along the pad."
        },
        {
          "label": "Cylinder on a plane, 80 N over 8 mm",
          "feedback": "The local strip has its own normal load and its own loaded length."
        },
        {
          "label": "Cylinder on a plane, 200 N over 18 mm",
          "feedback": "Those totals mix two regions that carry different forces per unit length."
        },
        {
          "label": "Cylinder inside a hole, 80 N over 8 mm",
          "feedback": "The supporting surface stays flat. Only a concave seat contributes a negative reciprocal diameter."
        }
      ],
      "hints": [
        [
          "Concept",
          "Imagine a thin coat of ink on the pin. Which part of the ink would reach the left pad?"
        ],
        [
          "Setup",
          "Draw a view along the pin and one across it. Trace only the contact on the left."
        ]
      ],
      "solution": [
        "The curved side first meets the plane along a line. Pressing creates a strip of length \\(L=8\\,\\mathrm{mm}\\). A ball would start at one point.",
        "Use \\(F/L=80/8=10\\,\\mathrm{N/mm}\\) for the left strip. The right pad carries \\(120/10=12\\,\\mathrm{N/mm}\\), which belongs in a separate calculation."
      ]
    },
    {
      "prompt": "A straight steel pin 25 mm in diameter presses its curved side against a steel flat. At this contact 80 N acts over 8 mm of length. Both materials have E = 200,000 MPa and Poisson’s ratio 0.30. Assuming smooth elastic contact, what is the full width of the loaded strip in micrometers?",
      "unit": "µm",
      "answer": 76.11,
      "tolerance": 0.3,
      "hints": [
        [
          "Concept",
          "The footprint is a long strip. Measure across it from one edge to the other."
        ],
        [
          "Setup",
          "For a flat, \\(D=1/25\\) in inverse millimeters. Both parts deform. Evaluate \\(\\mathcal C=2(1-0.30^2)/200{,}000\\), then \\(b^2=2F\\mathcal C/(\\pi L D)\\)."
        ]
      ],
      "solution": [
        "Compliance is \\(9.10\\times 10^{-6}\\,\\mathrm{MPa^{-1}}\\). The flat contributes zero curvature and retains its material term.",
        "Insert the normal load and length. \\(b=\\sqrt{2(80)(9.10\\times10^{-6})/[\\pi(8)(0.040)]}=0.03806\\,\\mathrm{mm}\\).",
        "The full width is \\(2b=0.07611\\,\\mathrm{mm}=76.11\\,\\mathrm{\\mu m}\\). This is small compared with the 8 mm length and 12.5 mm pin radius."
      ],
      "feedback": "The strip spans just over 76 micrometers. Its half width is the value to use in the peak pressure formula.",
      "mistakes": [
        {
          "value": 38.06,
          "feedback": "You found the distance from the centerline to one edge. The strip has another half."
        },
        {
          "value": 0.07611,
          "feedback": "This value is in millimeters. There are 1,000 micrometers in each millimeter."
        },
        {
          "value": 53.82,
          "feedback": "Check two details. The geometry term uses the 25 mm diameter and the material sum includes both pieces."
        },
        {
          "value": 152.23,
          "feedback": "The root gives the half width. Double it just once."
        }
      ],
      "tryAgain": "The footprint is a long strip. Measure across it from one edge to the other. For a flat, \\(D=1/25\\) in inverse millimeters. Both parts deform. Evaluate \\(\\mathcal C=2(1-0.30^2)/200{,}000\\), then \\(b^2=2F\\mathcal C/(\\pi L D)\\)."
    },
    {
      "prompt": "A 25 mm steel ball under 80 N gives a peak pressure of 1,062 MPa on a steel flat. The flat is replaced by a matching-material concave spherical seat with inside diameter 50 mm. The load stays the same. Assuming small elastic contact, what is the new peak pressure?",
      "unit": "MPa",
      "answer": 669,
      "tolerance": 1.0,
      "hints": [
        [
          "Concept",
          "The new surface cups around the ball. Predict how the footprint area and pressure change before calculating."
        ],
        [
          "Setup",
          "Use the internal sign, \\(D=1/25-1/50\\). Keep the material sum and load fixed. For a ball, \\(a^3\\) varies as \\(1/D\\), and \\(p_{\\max}\\) varies as \\(1/a^2\\)."
        ]
      ],
      "solution": [
        "The reciprocal diameter sum falls from \\(0.040\\) to \\(0.020\\,\\mathrm{mm^{-1}}\\). Halving this sum doubles the cube of the contact radius.",
        "The new patch radius grows by \\(2^{1/3}\\), so its area grows by \\(2^{2/3}\\).",
        "With the same force, the new peak is \\(1062/2^{2/3}\\approx669\\,\\mathrm{MPa}\\). The center pressure decreases as expected."
      ],
      "feedback": "The seat spreads the force over a larger disk. Its peak is about 63% of the original value.",
      "mistakes": [
        {
          "value": 751,
          "feedback": "A square root describes a roller. This contact begins at a point and grows into a disk."
        },
        {
          "value": 843,
          "feedback": "You scaled by the radius. For a disk, pressure scales inversely with the square of the radius."
        },
        {
          "value": 531,
          "feedback": "The reciprocal diameter sum halves. Follow its effect through the cube root and the area."
        },
        {
          "value": 1392,
          "feedback": "An inside surface needs a negative reciprocal diameter. The seat makes the gap open more slowly."
        }
      ],
      "tryAgain": "The new surface cups around the ball. Predict how the footprint area and pressure change before calculating. Use the internal sign, \\(D=1/25-1/50\\). Keep the material sum and load fixed. For a ball, \\(a^3\\) varies as \\(1/D\\), and \\(p_{\\max}\\) varies as \\(1/a^2\\)."
    },
    {
      "prompt": "Under a ball, one point on the centerline has principal stresses −160 MPa, −160 MPa and −680 MPa. The contact is frictionless. What is the maximum shear stress on any plane through this point?",
      "unit": "MPa",
      "answer": 260,
      "tolerance": 0.1,
      "hints": [
        [
          "Concept",
          "The contact surface and a tilted interior cut are different planes. Keep all three interior stresses."
        ],
        [
          "Setup",
          "Order the signed principal stresses and take \\((\\sigma_1-\\sigma_3)/2\\)."
        ]
      ],
      "solution": [
        "The least compressive stress is \\(-160\\,\\mathrm{MPa}\\). The most compressive is \\(-680\\,\\mathrm{MPa}\\).",
        "The extreme values span \\(520\\,\\mathrm{MPa}\\). Half the span gives \\(260\\,\\mathrm{MPa}\\). The two equal pressures do not remove the third direction."
      ],
      "feedback": "Shear can act on a tilted interior plane even with purely normal loading at the surface.",
      "mistakes": [
        {
          "value": 340,
          "feedback": "Using zero as the largest stress would introduce an assumed plane-stress direction. All three values are given."
        },
        {
          "value": 520,
          "feedback": "That is the full span of the extreme stresses. The maximum shear equals the radius on Mohr’s circle."
        },
        {
          "value": 0,
          "feedback": "A frictionless surface has zero tangential traction. Inside the solid the three compressions differ."
        }
      ],
      "tryAgain": "The contact surface and a tilted interior cut are different planes. Keep all three interior stresses. Order the signed principal stresses and take \\((\\sigma_1-\\sigma_3)/2\\)."
    }
  ],
  "studio-20": [
    {
      "prompt": "A round shaft steps from 36 mm to 24 mm through a 3 mm radius. The section carries pure torque. Which lookup is consistent with a chart whose reference diameter is the smaller one?",
      "answer": 2,
      "options": [
        {
          "label": "Bending, D/d = 1.50 and r/d = 0.125",
          "feedback": "The ratios fit. Which load produces the shear stress you are correcting?"
        },
        {
          "label": "Torsion, D/d = 1.50 and r/d = 0.083",
          "feedback": "The second ratio used the large diameter. Use the reference diameter in both ratios."
        },
        {
          "label": "Torsion, D/d = 1.50 and r/d = 0.125",
          "feedback": "The mode, geometry and reference section all match."
        },
        {
          "label": "Tension, D/d = 1.50 and r/d = 0.125",
          "feedback": "The shaft carries a couple around its axis. There is no axial pull here."
        }
      ],
      "hints": [
        [
          "Concept",
          "Make a cut and name the internal load before looking for a chart."
        ],
        [
          "Setup",
          "Use the small diameter of 24 mm for each denominator."
        ]
      ],
      "solution": [
        "The internal torque produces shear. Select the round shoulder in torsion and read \\(K_{ts}\\).",
        "\\(D/d=36/24=1.50\\) and \\(r/d=3/24=0.125\\). The nominal stress is \\(16T/(\\pi d^3)\\)."
      ]
    },
    {
      "prompt": "A different round shoulder carries a bending moment of 42 N·m. Its small diameter is 24 mm and its large diameter is 36 mm. The bending chart gives a factor of 1.80 based on the small diameter. Estimate the tensile peak at the fillet.",
      "unit": "MPa",
      "answer": 55.70423008216338,
      "tolerance": 0.15,
      "hints": [
        [
          "Concept",
          "The stress concentration factor multiplies the nominal bending stress at the shoulder."
        ],
        [
          "Setup",
          "Use \\(M=42\\,000\\ \\mathrm{N\\,mm}\\) and \\(\\sigma_0=32M/(\\pi d^3)\\)."
        ]
      ],
      "solution": [
        "Using the small diameter gives \\(\\sigma_0=32(42\\,000)/[\\pi(24)^3]\\approx30.95\\ \\mathrm{MPa}\\).",
        "The peak is \\(1.80(30.95)\\approx55.7\\ \\mathrm{MPa}\\)."
      ],
      "feedback": "Correct. Both the moment and the diameter belong to this shoulder.",
      "mistakes": [
        {
          "value": 30.946794490090763,
          "feedback": "That gives the nominal stress. Apply the chart factor once."
        },
        {
          "value": 16.504957061381738,
          "feedback": "Revisit which section the chart uses."
        },
        {
          "value": 0.05570423008216338,
          "feedback": "Convert the bending moment to newton millimeters before using a diameter in millimeters."
        }
      ],
      "tryAgain": "The stress concentration factor multiplies the nominal bending stress at the shoulder. Use \\(M=42\\,000\\ \\mathrm{N\\,mm}\\) and \\(\\sigma_0=32M/(\\pi d^3)\\)."
    },
    {
      "prompt": "At a smooth location the tensile stress is 75 MPa. A shoulder on the same shaft has a nominal tensile stress of 45 MPa. At what theoretical concentration factor do the two locations tie?",
      "unit": "",
      "answer": 1.6666666666666667,
      "tolerance": 0.012,
      "hints": [
        [
          "Concept",
          "The two local peaks must be equal at the crossover."
        ],
        [
          "Setup",
          "Write \\(45 K_t=75\\), with both stresses in MPa."
        ]
      ],
      "solution": [
        "Dividing by 45 gives \\(K_t=75/45\\approx1.67\\).",
        "Any larger factor makes the shoulder govern this comparison. The factor is dimensionless."
      ],
      "feedback": "Correct. This threshold lets you predict which location matters before completing the chart lookup.",
      "mistakes": [
        {
          "value": 0.6,
          "feedback": "The shoulder nominal value is the smaller stress. Its multiplier must exceed one."
        }
      ],
      "tryAgain": "The two local peaks must be equal at the crossover. Write \\(45 K_t=75\\), with both stresses in MPa."
    },
    {
      "prompt": "A detailed local elastic model resolves a tensile stress of 82 MPa at the fillet. The handbook concentration factor is 1.7. Which value should you compare with another local elastic stress?",
      "answer": 1,
      "options": [
        {
          "label": "48.2 MPa",
          "feedback": "Dividing by the factor estimates a nominal value, losing the local effect."
        },
        {
          "label": "82 MPa",
          "feedback": "The model already resolved the fillet. Both values now represent local stresses."
        },
        {
          "label": "139.4 MPa",
          "feedback": "Applying the factor to an existing local result counts the geometric effect twice."
        }
      ],
      "hints": [
        [
          "Concept",
          "Check whether the number describes an ordinary smooth section or a resolved fillet."
        ],
        [
          "Setup",
          "The model includes the actual corner and reports the value there."
        ]
      ],
      "solution": [
        "The geometric stress rise is already present in the 82 MPa result.",
        "A chart multiplier would be appropriate if the starting stress came from the specified nominal section."
      ]
    }
  ],
  "studio-21": [
    {
      "prompt": "A thin sheet has in-plane principal stresses of −30 and −110 MPa. Its two broad surfaces are free. The material has a yield strength of 220 MPa in either tension or compression. What safety factor does Tresca predict?",
      "answer": 1,
      "options": [
        {
          "label": "2.75",
          "feedback": "That uses the range between the two in-plane stresses. Can a face tilted out of the sheet see a larger shear?"
        },
        {
          "label": "2.00",
          "feedback": "The largest principal stress is zero. The most negative is −110 MPa. Their full span sets the Tresca stress."
        },
        {
          "label": "4.00",
          "feedback": "A maximum shear of 55 MPa must be compared with the shear limit of 110 MPa in Tresca."
        },
        {
          "label": "No yield limit applies in compression.",
          "feedback": "A ductile metal can yield under compressive loading. The signs matter when finding the extremes."
        }
      ],
      "hints": [
        [
          "Concept",
          "Find the missing principal stress from the free surfaces. Place all three signed values on a number line."
        ],
        [
          "Setup",
          "Order \\(\\sigma_1\\ge\\sigma_2\\ge\\sigma_3\\). For Tresca the equivalent tensile stress is the full range, \\(\\sigma_1-\\sigma_3\\)."
        ]
      ],
      "solution": [
        "The ordered stresses in MPa are \\(0,-30,-110\\). The full range is \\(110\\,\\mathrm{MPa}\\).",
        "The factor is \\(220/110=2.00\\). Equivalently the absolute maximum shear is 55 MPa and the shear yield strength by Tresca is 110 MPa."
      ]
    },
    {
      "prompt": "A thin bracket has \\(\\sigma_x=120\\,\\mathrm{MPa}\\), \\(\\sigma_y=40\\,\\mathrm{MPa}\\) and \\(\\tau_{xy}=-40\\,\\mathrm{MPa}\\) at the same surface point. The isotropic ductile material yields at 300 MPa in tension or compression. Find the distortion-energy safety factor under proportional loading.",
      "unit": "",
      "answer": 2.372,
      "tolerance": 0.01,
      "hints": [
        [
          "Concept",
          "Both normal stresses are tensile. Keep their product with its minus sign. Squaring negative shear makes a positive term."
        ],
        [
          "Setup",
          "Use the plane stress form \\({\\sigma^\\prime}^2=\\sigma_x^2-\\sigma_x\\sigma_y+\\sigma_y^2+3\\tau_{xy}^2\\), then \\(n=S_y/\\sigma^\\prime\\)."
        ]
      ],
      "solution": [
        "Substitute all three signed components. \\({\\sigma^\\prime}^2=120^2-120(40)+40^2+3(-40)^2=16{,}000\\,\\mathrm{MPa^2}\\).",
        "Take the square root to obtain \\(\\sigma^\\prime=126.49\\,\\mathrm{MPa}\\). The factor \\(300/126.49\\approx2.37\\) has no units."
      ],
      "feedback": "This point clears a factor of two. It would fall short of 2.5.",
      "mistakes": [
        {
          "value": 2.17,
          "feedback": "That value drops the second normal stress. Keep its square and its cross term."
        },
        {
          "value": 1.875,
          "feedback": "Check the sign on the product of the two normal stresses. Both are positive here."
        },
        {
          "value": 126.49,
          "feedback": "This is the equivalent stress in MPa. The question asks for a dimensionless safety factor."
        },
        {
          "value": 0.422,
          "feedback": "The applied equivalent stress divided by strength gives the reciprocal of the safety factor."
        }
      ],
      "tryAgain": "Both normal stresses are tensile. Keep their product with its minus sign. Squaring negative shear makes a positive term. Use the plane stress form \\({\\sigma^\\prime}^2=\\sigma_x^2-\\sigma_x\\sigma_y+\\sigma_y^2+3\\tau_{xy}^2\\), then \\(n=S_y/\\sigma^\\prime\\)."
    },
    {
      "prompt": "Keep the same local principal stresses of +90, 0 and −10 MPa from the lecture. Now evaluate an idealized brittle casting with ultimate strengths of 120 MPa in tension and 360 MPa in compression. Which statement follows from modified Mohr?",
      "answer": 2,
      "options": [
        {
          "label": "Use 250 MPa over 95.4 MPa to get 2.62.",
          "feedback": "That checks the earlier ductile steel against yielding. Identify the limit for this casting."
        },
        {
          "label": "Use both fractions to get 1.29.",
          "feedback": "Adding the two fractions is the brittle Coulomb–Mohr result. Compare the magnitudes of the two signed stresses before choosing a modified Mohr branch."
        },
        {
          "label": "Tension controls and the factor is 1.33.",
          "feedback": "The 90 MPa tensile stress exceeds the 10 MPa compression magnitude. Use the tensile branch of modified Mohr."
        }
      ],
      "hints": [
        [
          "Concept",
          "Changing material changes the relevant strength and failure mechanism. Hold the specified local stresses fixed for this comparison."
        ],
        [
          "Setup",
          "The signs differ. Compare \\(|-10|\\) with \\(90\\) in MPa before dividing by any strength."
        ]
      ],
      "solution": [
        "For mixed signs with \\(|\\sigma_B|\\le \\sigma_A\\), modified Mohr gives \\(1/n=\\sigma_A/S_{\\rm ut}=90/120\\).",
        "The factor is \\(120/90\\approx1.33\\). Brittle Coulomb–Mohr gives \\(1/(90/120+10/360)\\approx1.29\\). A grade change can require a fresh stress analysis in an actual machine."
      ]
    },
    {
      "prompt": "A brittle casting has tensile and compressive ultimate strengths of 150 and 450 MPa, respectively. At a different point, the principal stresses in the plane are +30 MPa and −150 MPa. Find the modified Mohr safety factor for proportional loading.",
      "unit": "",
      "answer": 2.143,
      "tolerance": 0.01,
      "hints": [
        [
          "Concept",
          "The compression magnitude exceeds the tension magnitude. The sloping part of the modified boundary controls."
        ],
        [
          "Setup",
          "Use \\(u=30/150\\), \\(v=-(-150)/450\\), and \\(k=150/450\\). On the sloping segment, \\(1/n=(1-k)u+v\\)."
        ]
      ],
      "solution": [
        "The tensile fraction \\(u=1/5\\), compression fraction \\(v=1/3\\), and strength ratio \\(k=1/3\\).",
        "The reciprocal is \\((1-1/3)(1/5)+1/3=7/15\\). Invert it to get \\(n=15/7\\approx2.14\\)."
      ],
      "feedback": "The result lies above the brittle Coulomb–Mohr factor of 1.875 and below the separate-limit factor of 3.",
      "mistakes": [
        {
          "value": 0.467,
          "feedback": "That is the reciprocal of the safety factor."
        },
        {
          "value": 1.875,
          "feedback": "Adding the fractions gives the unmodified brittle Coulomb–Mohr model."
        },
        {
          "value": 3,
          "feedback": "This checks compression in isolation. Modified Mohr accounts for the simultaneous tensile stress."
        },
        {
          "value": 5,
          "feedback": "The tension-only branch requires the tensile magnitude to be at least as large as the compression magnitude."
        }
      ],
      "tryAgain": "The compression magnitude exceeds the tension magnitude. The sloping part of the modified boundary controls. Use \\(u=30/150\\), \\(v=-(-150)/450\\), and \\(k=150/450\\). On the sloping segment, \\(1/n=(1-k)u+v\\)."
    }
  ],
  "studio-22": [
    {
      "prompt": "A 300 mm steel link of area 60 mm² carries 6 kN of tension. Take E = 200 GPa. How much longer does the link get?",
      "unit": "mm",
      "answer": 0.15,
      "tolerance": 0.001,
      "hints": [
        [
          "Concept",
          "Extension means change in length. The material stays in its linear range."
        ],
        [
          "Setup",
          "Use \\(\\delta=FL/(AE)\\) with newtons and millimeters."
        ]
      ],
      "solution": [
        "Convert 6 kN to 6,000 N and 200 GPa to 200,000 N/mm².",
        "\\(\\delta=6000(300)/[60(200\\,000)]=0.150\\ \\mathrm{mm}\\)."
      ],
      "feedback": "Correct. As a check the strain is 0.150/300 = 0.0005.",
      "mistakes": [
        {
          "value": 150,
          "feedback": "Convert the modulus from gigapascals to megapascals."
        },
        {
          "value": 0.0005,
          "feedback": "That is the strain. Multiply by the length to get extension."
        },
        {
          "value": 300.15,
          "feedback": "Enter the change in length, excluding the original length."
        }
      ],
      "tryAgain": "Extension means change in length. The material stays in its linear range. Use \\(\\delta=FL/(AE)\\) with newtons and millimeters."
    },
    {
      "prompt": "A plate moves without rotating. Two ties connect it to a wall in parallel. The upper tie has three times the stiffness of the lower one. The pull on the plate is 12 kN. What does the upper tie carry?",
      "answer": 1,
      "options": [
        {
          "label": "6 kN",
          "feedback": "Equal displacement would give equal force if the stiffnesses were equal."
        },
        {
          "label": "9 kN",
          "feedback": "The stiffer tie carries three parts of a four-part total."
        },
        {
          "label": "12 kN",
          "feedback": "A full common force acts through elements connected in series. Here two ties share it."
        },
        {
          "label": "3 kN",
          "feedback": "That is the load in the less stiff tie."
        }
      ],
      "hints": [
        [
          "Concept",
          "The guided plate gives both ties the same displacement."
        ],
        [
          "Setup",
          "Call the lower stiffness \\(k\\). Then \\(12=(3k+k)\\delta\\) in consistent units."
        ]
      ],
      "solution": [
        "At a common displacement the forces have ratio 3 to 1.",
        "The upper share is \\(12(3/4)=9\\) kN. The remaining 3 kN restores force balance."
      ]
    },
    {
      "prompt": "A rigid vertical guide arm is 75 mm tall. Its base moves 0.20 mm right. The shaft turns counterclockwise through 0.008 radians in the end view. Use small-angle motion. Find the signed horizontal displacement of the top, taking right as positive.",
      "unit": "mm",
      "answer": -0.4,
      "tolerance": 0.002,
      "hints": [
        [
          "Concept",
          "Track the eye, then assign a sign to each contribution."
        ],
        [
          "Setup",
          "Counterclockwise rotation sends an upright arm left. Use \\(u=+0.20-R|\\theta|\\)."
        ]
      ],
      "solution": [
        "The magnitude of the rotational movement is \\(75(0.008)=0.600\\) mm.",
        "Add the two signed translations, \\(+0.200-0.600=-0.400\\) mm. The eye ends on the left."
      ],
      "feedback": "Correct. A negative sign locates the eye to the left of its original position.",
      "mistakes": [
        {
          "value": 0.8,
          "feedback": "The two motions point in opposite directions."
        },
        {
          "value": 0.4,
          "feedback": "Check which direction you chose as positive."
        },
        {
          "value": -0.6,
          "feedback": "Include the motion of the base too."
        }
      ],
      "tryAgain": "Track the eye, then assign a sign to each contribution. Counterclockwise rotation sends an upright arm left. Use \\(u=+0.20-R|\\theta|\\)."
    },
    {
      "prompt": "A stepped tie consists of two segments in series. Their axial stiffnesses are 30 and 60 kN/mm. Find the equivalent stiffness.",
      "unit": "kN/mm",
      "answer": 20,
      "tolerance": 0.02,
      "hints": [
        [
          "Concept",
          "Both segments transmit the same force. The extensions add."
        ],
        [
          "Setup",
          "Apply a 1 kN test load. Find \\(1/k_1+1/k_2\\) millimeters of movement, then divide force by total movement."
        ]
      ],
      "solution": [
        "One segment extends \\(1/30\\) mm and the other \\(1/60\\) mm. Together they extend \\(1/20\\) mm.",
        "The equivalent stiffness is \\(1/(1/20)=20\\) kN/mm. The series pair is more flexible than either segment alone."
      ],
      "feedback": "Correct. A common force makes the compliances additive.",
      "mistakes": [
        {
          "value": 90,
          "feedback": "Adding the two stiffnesses directly corresponds to the parallel arrangement."
        },
        {
          "value": 0.05,
          "feedback": "You have the compliance in mm/kN. Take its reciprocal."
        }
      ],
      "tryAgain": "Both segments transmit the same force. The extensions add. Apply a 1 kN test load. Find \\(1/k_1+1/k_2\\) millimeters of movement, then divide force by total movement."
    }
  ],
  "studio-23": [
    {
      "prompt": "A cantilever carries a point force at its midpoint and no other applied loads. A gauge reads the vertical motion of its free end. Which expression applies? Use F for the downward force magnitude, L for the full span and a = L/2 for the load location.",
      "answer": 1,
      "options": [
        {
          "label": "\\(-Fa^3/(3EI)\\)",
          "feedback": "This gives the motion under the force, at the midpoint. The straight overhang also moves."
        },
        {
          "label": "\\(Fa^2(a-3L)/(6EI)\\)",
          "feedback": "Correct. The overhang continues along the tangent at the force location."
        },
        {
          "label": "\\(-FL^3/(3EI)\\)",
          "feedback": "That formula places the force at the free end."
        },
        {
          "label": "\\(0\\)",
          "feedback": "Zero bending moment in the overhang makes it straight. It can still move and rotate."
        }
      ],
      "hints": [
        [
          "Concept",
          "Draw the force and the gauge as two different marks."
        ],
        [
          "Setup",
          "Read the branch beyond the force and substitute x = L."
        ]
      ],
      "solution": [
        "At the force, \\(y(a)=-Fa^3/(3EI)\\) and \\(\\theta(a)=-Fa^2/(2EI)\\).",
        "Add the extra movement along the tangent, \\(y(L)=y(a)+(L-a)\\theta(a)=Fa^2(a-3L)/(6EI)\\)."
      ]
    },
    {
      "prompt": "A 400 mm cantilever carries a 150 N downward force at its free end. Its flexural rigidity is 8.0 × 10⁹ N·mm². Find the signed free-end displacement. Up is positive.",
      "unit": "mm",
      "answer": -0.4,
      "tolerance": 0.002,
      "hints": [
        [
          "Concept",
          "The clamp fixes both movement and rotation at the left. The free end can move down."
        ],
        [
          "Setup",
          "Use \\(y(L)=-FL^3/(3EI)\\). The supplied stiffness is the full product \\(EI\\)."
        ]
      ],
      "solution": [
        "Substitute \\(y(L)=-150(400)^3/[3(8.0\\times10^9)]\\).",
        "One length remains after cancellation. \\(y(L)=-0.400\\) mm."
      ],
      "feedback": "Correct. The tip is below its original height.",
      "mistakes": [
        {
          "value": 0.4,
          "feedback": "The magnitude is right. Decide whether the tip is above or below the unloaded level."
        },
        {
          "value": -0.0015,
          "feedback": "This is the tip slope in radians. The deflection uses the cube of length."
        }
      ],
      "tryAgain": "The clamp fixes both movement and rotation at the left. The free end can move down. Use \\(y(L)=-FL^3/(3EI)\\). The supplied stiffness is the full product \\(EI\\)."
    },
    {
      "prompt": "A 500 mm cantilever has flexural rigidity 10¹⁰ N·mm². It carries a uniform load of 1.6 N/mm over the whole span. Find the magnitude of the free-end drop.",
      "unit": "mm",
      "answer": 1.25,
      "tolerance": 0.003,
      "hints": [
        [
          "Concept",
          "Keep the load distributed when finding curvature. A point resultant only preserves overall force and moment."
        ],
        [
          "Setup",
          "Use the uniform-load row with \\(|y(L)|=wL^4/(8EI)\\)."
        ]
      ],
      "solution": [
        "The intensity is \\(1.6\\) N/mm. With \\(L=500\\) mm, the numerator has units of N·mm³.",
        "Divide by \\(8(10^{10})\\) N·mm² to obtain \\(1.25\\) mm."
      ],
      "feedback": "Correct. Doubling the span at this same intensity would multiply the drop by sixteen.",
      "mistakes": [
        {
          "value": 1.0416666667,
          "feedback": "A concentrated resultant at midspan does not reproduce the distributed curvature."
        },
        {
          "value": -1.25,
          "feedback": "The signed displacement is negative. This question asks for its magnitude."
        }
      ],
      "tryAgain": "Keep the load distributed when finding curvature. A point resultant only preserves overall force and moment. Use the uniform-load row with \\(|y(L)|=wL^4/(8EI)\\)."
    },
    {
      "prompt": "A rail is clamped on the left and carries a downward tip load. Rotate its rectangular cross section so the vertical dimension doubles and the horizontal dimension halves. Keep span, material and load fixed. What happens to the free-end drop?",
      "answer": 2,
      "options": [
        {
          "label": "Unchanged",
          "feedback": "The area stays constant. The second moment changes with orientation."
        },
        {
          "label": "It falls to one eighth.",
          "feedback": "That counts the cube of the depth but misses the reduction in width."
        },
        {
          "label": "It falls to one quarter.",
          "feedback": "The second moment grows by four and the load and span stay fixed."
        },
        {
          "label": "It doubles.",
          "feedback": "The section is deeper, increasing its bending rigidity."
        }
      ],
      "hints": [
        [
          "Concept",
          "Pick the bending axis first. The dimension perpendicular to it is cubed."
        ],
        [
          "Setup",
          "Use \\(I=bh^3/12\\). Replace \\(b\\) by \\(b/2\\) and \\(h\\) by \\(2h\\)."
        ]
      ],
      "solution": [
        "The ratio of second moments is \\((1/2)2^3=4\\).",
        "Deflection at fixed load is proportional to \\(1/I\\), so the new drop is one quarter of the original."
      ]
    }
  ],
  "studio-24": [
    {
      "prompt": "A rail is clamped on the left. A smooth roller sits 2.8 mm below the unloaded tip on the right. The given downward loading would drop that tip 2.4 mm without the roller. Which final position and force are possible? Take upward as positive.",
      "answer": 2,
      "options": [
        {
          "label": "Tip −2.8 mm, downward roller force",
          "feedback": "That would require the roller to pull the beam down through the last 0.4 mm. It can only push."
        },
        {
          "label": "Tip 0 mm, upward roller force",
          "feedback": "The roller top is below the original height. A condition of zero tip movement only applies to a flush, rigid prop in contact."
        },
        {
          "label": "Tip −2.4 mm, zero roller force",
          "feedback": "The tip stops 0.4 mm above the support, so no reaction can develop."
        }
      ],
      "hints": [
        [
          "Concept",
          "Compare the unsupported tip height with the actual height of the roller."
        ],
        [
          "Setup",
          "The freely loaded tip would have \\(y=-2.4\\) mm. The roller surface is at \\(y=-2.8\\) mm."
        ]
      ],
      "solution": [
        "The freely loaded tip is higher than the prop. The contact remains open.",
        "The reaction vanishes and the clearance is \\((-2.4)-(-2.8)=0.4\\,\\mathrm{mm}\\)."
      ]
    },
    {
      "prompt": "A cantilever of length 800 mm carries 1.5 N/mm downward across its whole span. Its constant bending rigidity is \\(3.2\\times10^{10}\\,\\mathrm{N\\,mm^2}\\). A rigid roller starts 0.80 mm below the unloaded tip. Find the upward roller reaction.",
      "unit": "N",
      "answer": 300,
      "tolerance": 1,
      "hints": [
        [
          "Concept",
          "Find the tip drop without the roller. The roller only needs to undo the part of that movement beyond the gap."
        ],
        [
          "Setup",
          "Use \\(y_w=-wL^4/(8EI)\\), \\(f=L^3/(3EI)\\) and \\(y_w+fR=-0.80\\,\\mathrm{mm}\\) if contact occurs."
        ]
      ],
      "solution": [
        "Without the prop the tip drops \\(1.5(800)^4/[8(3.2\\times10^{10})]=2.40\\,\\mathrm{mm}\\). The 0.80 mm gap closes, leaving 1.60 mm to undo.",
        "The tip stiffness is \\(1/f=3EI/L^3=187.5\\,\\mathrm{N/mm}\\). The reaction is \\(187.5(1.60)=300\\,\\mathrm N\\).",
        "Check the actual displacement, \\(-2.40+300/187.5=-0.80\\,\\mathrm{mm}\\)."
      ],
      "feedback": "The clamp carries the remaining 900 N, and the prop carries 300 N.",
      "mistakes": [
        {
          "value": 450,
          "feedback": "That would restore the tip all the way to its unloaded height. Account for the 0.80 mm gap."
        },
        {
          "value": 600,
          "feedback": "An equal split does not enforce the tip displacement at a clamped beam with a lower prop."
        },
        {
          "value": 150,
          "feedback": "Use the movement left to undo after contact. The tip can drop the first 0.80 mm freely."
        },
        {
          "value": 0,
          "feedback": "The unsupported drop exceeds the gap, so contact occurs."
        }
      ],
      "tryAgain": "Find the tip drop without the roller. The roller only needs to undo the part of that movement beyond the gap. Use \\(y_w=-wL^4/(8EI)\\), \\(f=L^3/(3EI)\\) and \\(y_w+fR=-0.80\\,\\mathrm{mm}\\) if contact occurs."
    },
    {
      "prompt": "A beam is fixed at the left end and supported on a flush roller at the right. A 1,000 N force acts downward 200 mm from the right end of the 500 mm span. Find the upward roller force for a uniform prismatic beam.",
      "unit": "N",
      "answer": 432,
      "tolerance": 1,
      "hints": [
        [
          "Concept",
          "Check whether the distance in the problem is measured from the same support as the distance in the formula."
        ],
        [
          "Setup",
          "For this propped beam, \\(R_B=Fa^2(3L-a)/(2L^3)\\), where \\(a\\) is measured from the clamp."
        ]
      ],
      "solution": [
        "The force is \\(a=500-200=300\\,\\mathrm{mm}\\) from the left clamp.",
        "The upward reaction is \\(1000(300)^2[3(500)-300]/[2(500)^3]=432\\,\\mathrm N\\). Its direction is compatible with a roller beneath the beam."
      ],
      "feedback": "The left clamp carries the remaining 568 N and supplies a moment.",
      "mistakes": [
        {
          "value": 208,
          "feedback": "You used the distance from the right. Measure from the clamp before substituting."
        },
        {
          "value": 648,
          "feedback": "That value belongs to the fixed–fixed configuration. The roller allows rotation."
        },
        {
          "value": 600,
          "feedback": "A simply supported beam could split the load by arms alone. Here the clamp also carries a couple."
        }
      ],
      "tryAgain": "Check whether the distance in the problem is measured from the same support as the distance in the formula. For this propped beam, \\(R_B=Fa^2(3L-a)/(2L^3)\\), where \\(a\\) is measured from the clamp."
    },
    {
      "prompt": "A different beam has both ends clamped. It spans 500 mm and carries 1,000 N downward at a point 200 mm from the right end. What signed external moment does the right clamp apply to the beam? Use counterclockwise positive.",
      "unit": "N·m",
      "answer": -72,
      "tolerance": 0.15,
      "hints": [
        [
          "Concept",
          "Find the moment magnitude from the table, then inspect the direction of the external couple at the right support."
        ],
        [
          "Setup",
          "The left and right distances are \\(a\\) and \\(b\\). The right moment magnitude is \\(Fa^2b/L^2\\) for this load."
        ]
      ],
      "solution": [
        "The distances are \\(a=0.300\\) m and \\(b=0.200\\) m. The right magnitude is \\(1000(0.300)^2(0.200)/(0.500)^2=72\\,\\mathrm{N\\,m}\\).",
        "The right clamp applies a clockwise couple. Enter \\(-72\\,\\mathrm{N\\,m}\\). The left couple is \\(+48\\,\\mathrm{N\\,m}\\).",
        "The right vertical force is 648 N. About the left end, \\(48-72+648(0.500)-1000(0.300)=0\\) in N·m."
      ],
      "feedback": "Right clockwise, left counterclockwise. Both adjacent internal end moments are negative under the sagging-positive convention.",
      "mistakes": [
        {
          "value": 72,
          "feedback": "That is the magnitude. The right clamp turns the beam clockwise."
        },
        {
          "value": -48,
          "feedback": "The 48 N·m magnitude belongs to the left clamp. Square the distance from the left for the right moment."
        },
        {
          "value": 0,
          "feedback": "A clamp can supply a reaction couple. The end slope is zero."
        },
        {
          "value": -72000,
          "feedback": "This is in N·mm. Convert the lengths to meters before using the formula."
        }
      ],
      "tryAgain": "Find the moment magnitude from the table, then inspect the direction of the external couple at the right support. The left and right distances are \\(a\\) and \\(b\\). The right moment magnitude is \\(Fa^2b/L^2\\) for this load."
    }
  ],
  "studio-25": [
    {
      "prompt": "A pinned joint carries 900 N downward. Its horizontal tie runs to the left. The other bar runs down to the left with 3 units of rise per 4 units of horizontal run. Find the magnitude of the compressive force in that diagonal.",
      "unit": "N",
      "answer": 1500,
      "tolerance": 1,
      "hints": [
        [
          "Concept",
          "Isolate the end pin. Only one member can supply a vertical component."
        ],
        [
          "Setup",
          "The vertical direction cosine has magnitude \\(3/5\\). Balance the vertical force."
        ]
      ],
      "solution": [
        "\\((3/5)P-900=0\\), so the diagonal pushes with \\(P=1\\,500\\) N.",
        "The horizontal tie carries \\(4P/5=1\\,200\\) N in tension."
      ],
      "feedback": "Correct. The diagonal push points up and to the right on the joint.",
      "mistakes": [
        {
          "value": 900,
          "feedback": "That is the vertical component of the member force."
        },
        {
          "value": 1200,
          "feedback": "That is the horizontal tie force."
        },
        {
          "value": 540,
          "feedback": "The known vertical force is a fraction of the unknown total force. Divide by the fraction."
        }
      ],
      "tryAgain": "Isolate the end pin. Only one member can supply a vertical component. The vertical direction cosine has magnitude \\(3/5\\). Balance the vertical force."
    },
    {
      "prompt": "An upright rigid arm of length 0.50 m has a rotational spring of 90 N·m/rad at the base. The applied force stays vertical and acts at the moving top. Find the small-angle critical force for this model.",
      "unit": "N",
      "answer": 180,
      "tolerance": 0.1,
      "hints": [
        [
          "Concept",
          "At the threshold, the small-angle restoring moment and load moment change at the same rate with angle."
        ],
        [
          "Setup",
          "Write \\(PL\\theta-k_\\theta\\theta=0\\) for a tiny nonzero tilt."
        ]
      ],
      "solution": [
        "Cancel the common tilt, giving \\(PL=k_\\theta\\).",
        "The critical force is \\(90/0.50=180\\) N. This result applies to the rigid arm on its spring."
      ],
      "feedback": "Correct. This model stores elastic energy at the hinge.",
      "mistakes": [
        {
          "value": 45,
          "feedback": "Compare the units of spring stiffness divided by length with those of spring stiffness times length."
        }
      ],
      "tryAgain": "At the threshold, the small-angle restoring moment and load moment change at the same rate with angle. Write \\(PL\\theta-k_\\theta\\theta=0\\) for a tiny nonzero tilt."
    },
    {
      "prompt": "For the same rigid arm and spring, a downward force of 240 N is applied at the tip. With a clockwise tilt of 0.02 rad, what does the first-order model predict?",
      "answer": 2,
      "options": [
        {
          "label": "A 0.60 N·m restoring moment",
          "feedback": "The spring opposes the tilt. Check which of the two moments is larger."
        },
        {
          "label": "A zero moment because the upright arm is balanced",
          "feedback": "The question concerns a small nonzero tilt. Follow the force line to its new position."
        },
        {
          "label": "A 0.60 N·m clockwise net moment",
          "feedback": "The load supplies 2.40 N·m and the spring opposes it with 1.80 N·m."
        },
        {
          "label": "A 2.40 N·m clockwise net moment",
          "feedback": "This is the applied contribution alone. Include the spring."
        }
      ],
      "hints": [
        [
          "Concept",
          "Use the positive clockwise convention and compare the two signed moments."
        ],
        [
          "Setup",
          "Compute \\(M_{\\rm net}\\simeq(PL-k_\\theta)\\theta\\)."
        ]
      ],
      "solution": [
        "The load contributes \\(240(0.50)(0.02)=2.40\\) N·m. The spring contributes \\(-90(0.02)=-1.80\\) N·m.",
        "The net is \\(+0.60\\) N·m, so the initial rotation tends to increase."
      ]
    },
    {
      "prompt": "Two pinned elastic braces have the same material, area and section shape. One is twice as long. Give them the same small midpoint offset in a half-sine shape and the same axial load. Which comparison is correct?",
      "answer": 1,
      "options": [
        {
          "label": "The long brace has twice the load moment.",
          "feedback": "The lever arm is the sideways offset at the cut. That offset was held fixed."
        },
        {
          "label": "The load moments match, and the long brace provides a quarter of the restoring moment.",
          "feedback": "The load moment is P times offset. The curvature at the midpoint scales as the inverse square of the span."
        },
        {
          "label": "Both moments match because the axial stresses match.",
          "feedback": "Equal axial stress leaves out the curvature and bending stiffness."
        }
      ],
      "hints": [
        [
          "Concept",
          "Draw one upper-half free body for each brace."
        ],
        [
          "Setup",
          "Keep \\(P\\), midpoint offset and \\(EI\\) fixed. Compare \\(P\\delta\\) and \\(EI|\\kappa|\\) separately."
        ]
      ],
      "solution": [
        "Doubling span leaves \\(P\\delta\\) unchanged. Each derivative with respect to position brings in a factor of one half.",
        "The curvature and the restoring moment each fall to one quarter."
      ]
    }
  ],
  "studio-26": [
    {
      "prompt": "A solid steel rod 17 mm in diameter is pinned at both ends, 800 mm apart. Its elastic modulus is 200,000 MPa. Its slenderness is 188.2 and the transition is 125.7. Find the ideal buckling load.",
      "unit": "kN",
      "answer": 12.64,
      "tolerance": 0.05,
      "hints": [
        [
          "Concept",
          "Above the transition use the elastic branch. A critical stress and a critical force have different units."
        ],
        [
          "Setup",
          "For a solid circle \\(I=\\pi d^4/64\\). With two pins \\(P_{\\rm cr}=\\pi^2 EI/L^2\\)."
        ]
      ],
      "solution": [
        "The section gives \\(I\\approx4{,}100\\,\\mathrm{mm^4}\\). Using millimetres with MPa gives a force in newtons.",
        "The ideal load is about \\(12{,}645\\,\\mathrm N\\), or \\(12.64\\,\\mathrm{kN}\\). A 12 kN service load leaves a factor of only 1.05."
      ],
      "feedback": "The rod clears 12 kN, but a factor of two would require 24 kN.",
      "mistakes": [
        {
          "value": 9.92,
          "feedback": "That value belongs to the original 16 mm rod. In the elastic branch, load scales with the fourth power of diameter."
        },
        {
          "value": 24,
          "feedback": "That is the target for a factor of two. Find the capacity of the rod as drawn."
        }
      ],
      "tryAgain": "Above the transition use the elastic branch. A critical stress and a critical force have different units. For a solid circle \\(I=\\pi d^4/64\\). With two pins \\(P_{\\rm cr}=\\pi^2 EI/L^2\\)."
    },
    {
      "prompt": "A 16 mm steel rod has slenderness 200. With pins its transition is 125.7. For ideal fixed ends the end coefficient increases from 1 to 4 and the transition scales with its square root. Can we multiply the pinned Euler load by four?",
      "answer": 1,
      "options": [
        {
          "label": "Yes, the slenderness stays the same.",
          "feedback": "The geometric ratio stays the same. The transition changes with end restraint."
        },
        {
          "label": "No, the new transition is 251.4 and the course model now uses Johnson.",
          "feedback": "The rod moved below the transition even though its dimensions stayed fixed."
        },
        {
          "label": "No, the new transition is 62.85.",
          "feedback": "For the coefficient convention in the question, multiply the transition by the square root of four."
        }
      ],
      "hints": [
        [
          "Concept",
          "Check the model selection before scaling a load."
        ],
        [
          "Setup",
          "Compare 200 with \\(125.7\\sqrt{4}\\)."
        ]
      ],
      "solution": [
        "The transition doubles. The same rod now falls in the intermediate range of the course model.",
        "Ideal fixed ends are a modeling assumption. For an actual support use the specified restraint or recommended coefficient, then repeat the comparison."
      ]
    }
  ],
  "studio-27": [
    {
      "prompt": "For an 800 mm pinned rod with E = 200 GPa, a 12 kN working load and a required buckling safety factor of 2, estimate the minimum solid round diameter. Use the Euler branch and verify the choice with a transition ratio of 125.7.",
      "unit": "mm",
      "answer": 19.95367498681653,
      "tolerance": 0.015,
      "hints": [
        [
          "Concept",
          "Set the critical load to the required safety factor times the working load."
        ],
        [
          "Setup",
          "Use \\(I=\\pi d^4/64\\) and \\(P_{\\rm cr}=\\pi^2 EI/L^2\\)."
        ]
      ],
      "solution": [
        "Take the fourth root of \\(64(24\\,000)(800)^2/[\\pi^3(200\\,000)]\\) to get 19.954 mm.",
        "The slenderness \\(4L/d\\) is about 160.4, above 125.7. The assumed elastic branch is valid."
      ],
      "feedback": "Correct. Specify a lower diameter limit if stock tolerances can cross this bound.",
      "mistakes": [
        {
          "value": 16.779,
          "feedback": "You sized for the working load alone. Include the required margin."
        }
      ],
      "tryAgain": "Set the critical load to the required safety factor times the working load. Use \\(I=\\pi d^4/64\\) and \\(P_{\\rm cr}=\\pi^2 EI/L^2\\)."
    },
    {
      "prompt": "A vertical brace runs along z. Its cross section measures 10 mm along x and 24 mm along y. The center moves in the x direction. Which second moment applies?",
      "answer": 1,
      "options": [
        {
          "label": "\\(I_x=11\\,520\\ \\mathrm{mm}^4\\)",
          "feedback": "This uses the axis parallel to the movement. Look at the perpendicular bending axis."
        },
        {
          "label": "\\(I_y=2\\,000\\ \\mathrm{mm}^4\\)",
          "feedback": "The bow is along x, so distances from the bending axis run along x."
        },
        {
          "label": "\\(I_y=11\\,520\\ \\mathrm{mm}^4\\)",
          "feedback": "The axis is correct, but you cubed the height instead of the width."
        }
      ],
      "hints": [
        [
          "Concept",
          "Which coordinate measures distance from a vertical line in the end view?"
        ],
        [
          "Setup",
          "The bending axis is perpendicular to the plane of the bow. Use \\(I_y=\\int x^2\\,dA\\)."
        ]
      ],
      "solution": [
        "The motion is in the xz plane. The y axis is normal to it.",
        "Cube the horizontal dimension to obtain \\(I_y=24(10)^3/12=2\\,000\\ \\mathrm{mm}^4\\)."
      ]
    },
    {
      "prompt": "Two mode calculations for the same brace give critical loads of 28.2 kN and 17.6 kN. The working load is 11 kN and the required safety factor is 2. Find the predicted buckling safety factor.",
      "unit": "",
      "answer": 1.6,
      "tolerance": 0.005,
      "hints": [
        [
          "Concept",
          "Imagine increasing the force continuously from zero. Which threshold comes first?"
        ],
        [
          "Setup",
          "Use the smaller predicted critical load divided by the single working load."
        ]
      ],
      "solution": [
        "The limiting mode reaches its threshold at 17.6 kN.",
        "The predicted factor is \\(17.6/11=1.60\\), below the required 2. The factor required is a design criterion, not another multiplier on the computed result."
      ],
      "feedback": "Correct. This brace clears the working load but misses its required margin.",
      "mistakes": [
        {
          "value": 2.5636363636363635,
          "feedback": "That is the higher threshold. The other mode buckles earlier."
        },
        {
          "value": 0.8,
          "feedback": "The requirement must be compared with the safety factor after calculating it."
        }
      ],
      "tryAgain": "Imagine increasing the force continuously from zero. Which threshold comes first? Use the smaller predicted critical load divided by the single working load."
    },
    {
      "prompt": "A brace has slenderness 200. The transition ratio for pinned ends is 125.7. In the plane being checked, the end factor is revised from 4 to 1.2. Which calculation must change?",
      "answer": 2,
      "options": [
        {
          "label": "Multiply the previous Johnson load by 1.2/4.",
          "feedback": "The Johnson correction depends on C inside a subtraction. First check which branch applies."
        },
        {
          "label": "Keep the same transition because the steel is unchanged.",
          "feedback": "The end factor also enters the transition."
        },
        {
          "label": "Recompute the transition and switch from Johnson to Euler.",
          "feedback": "For C = 4 the transition is 251.4. For C = 1.2 the transition is about 137.7. The actual ratio now exceeds the transition."
        }
      ],
      "hints": [
        [
          "Concept",
          "The geometry stays the same, but the transition depends on the end restraint."
        ],
        [
          "Setup",
          "Multiply 125.7 by \\(\\sqrt C\\) in each model."
        ]
      ],
      "solution": [
        "The first transition is about 251.4. At 200 the original idealization uses Johnson.",
        "The revised transition is about 137.7, so the new model uses Euler. Recalculate this mode and compare it with the other mode."
      ]
    }
  ],
  "studio-28": [
    {
      "prompt": "Two pins have fixed parallel axes exactly 400.00 mm apart. Two holes in the mating rail have parallel axes 400.09 mm apart. Each pin is 11.98 mm in diameter and each hole is 12.06 mm. Ignore elastic distortion. Can both pins enter at once?",
      "answer": 2,
      "options": [
        {
          "label": "Yes. Any positive diameter clearance guarantees assembly.",
          "feedback": "Test the spacing between the two centerlines as well as each individual hole."
        },
        {
          "label": "Yes. Together the holes can absorb a 0.16 mm spacing error.",
          "feedback": "That adds two full diameter clearances. A pin center can move only half its diameter clearance from the hole center."
        },
        {
          "label": "No. At best the two holes can absorb a 0.08 mm spacing error.",
          "feedback": "Each pin center can be displaced 0.04 mm toward the other. The allowed total falls 0.01 mm short."
        },
        {
          "label": "No. Together the centers can move only 0.04 mm.",
          "feedback": "That counts the radial movement at one pin. Both pins can sit off center in opposite directions."
        }
      ],
      "hints": [
        [
          "Concept",
          "Imagine the pins sliding toward the inner edges of both holes. How far can each pin center move from its hole center?"
        ],
        [
          "Setup",
          "Compare the spacing mismatch to twice the radial gap, \\(2(H-d)/2\\)."
        ]
      ],
      "solution": [
        "Each radial gap equals \\((12.06-11.98)/2=0.04\\,\\mathrm{mm}\\). The two ends can absorb \\(2(0.04)=0.08\\,\\mathrm{mm}\\) together.",
        "The spacing mismatch is \\(400.09-400.00=0.09\\,\\mathrm{mm}\\). Even the best placement is short by \\(0.01\\,\\mathrm{mm}\\). Adjust a base or revise the tolerances."
      ]
    },
    {
      "prompt": "A 500 mm simply supported rail has \\(EI=1.20\\times10^{10}\\,\\mathrm{N\\,mm^2}\\). A 900 N downward force acts 200 mm from the fixed-height left pin. The right pin rests on an axial brace of stiffness 15,000 N/mm. Both contacts are seated. Find the downward movement under the force, measured from the floor.",
      "unit": "mm",
      "answer": 0.1896,
      "tolerance": 0.00055,
      "hints": [
        [
          "Concept",
          "Add the bending drop below the line between the supports to the drop of that line at the load."
        ],
        [
          "Setup",
          "For left distance \\(u\\), right distance \\(v\\) and span \\(L\\), use \\(R_B=Fu/L\\), \\(\\delta_{\\rm bend}=Fu^2v^2/(3EIL)\\), and \\(\\delta_{\\rm support}=(u/L)R_B/k\\)."
        ]
      ],
      "solution": [
        "The right distance is \\(v=500-200=300\\,\\mathrm{mm}\\). The brace carries \\(900(200/500)=360\\,\\mathrm N\\).",
        "The right pin settles \\(360/15\\,000=0.024\\,\\mathrm{mm}\\). The line between the supports drops \\(0.024(200/500)=0.0096\\,\\mathrm{mm}\\) under the force.",
        "Bending adds \\(900(200)^2(300)^2/[3(1.20\\times10^{10})(500)]=0.180\\,\\mathrm{mm}\\).",
        "The gauge reads \\(0.180+0.0096=0.1896\\,\\mathrm{mm}\\) downward."
      ],
      "feedback": "A floor-mounted gauge sees the movement of the support line as well as the bending below it.",
      "mistakes": [
        {
          "value": 0.18,
          "feedback": "That is the bending term alone. Include the motion of the support line at the gauge."
        },
        {
          "value": 0.204,
          "feedback": "That adds the entire movement of the right pin. The gauge lies only two fifths of the way across."
        },
        {
          "value": 0.192,
          "feedback": "Half the right support movement applies at midspan. Your gauge is 200 mm along a 500 mm span."
        },
        {
          "value": 0.0096,
          "feedback": "That is the movement of the support line. Include the bending drop below the line."
        }
      ],
      "tryAgain": "Add the bending drop below the line between the supports to the drop of that line at the load. For left distance \\(u\\), right distance \\(v\\) and span \\(L\\), use \\(R_B=Fu/L\\), \\(\\delta_{\\rm bend}=Fu^2v^2/(3EIL)\\), and \\(\\delta_{\\rm support}=(u/L)R_B/k\\)."
    },
    {
      "prompt": "A supplier lists a guaranteed minimum double-shear breaking load of 16 kN for a pin. A matching fixture applies a static joint force of 2 kN in symmetric double shear. Which statement can you defend from that listing alone?",
      "answer": 1,
      "options": [
        {
          "label": "The yield factor is at least 8.",
          "feedback": "The listing establishes a breaking load. Permanent deformation can begin earlier."
        },
        {
          "label": "The rupture factor is at least 8. A yield check needs more evidence.",
          "feedback": "The load case matches and the rating covers the whole joint. No yield load is given."
        },
        {
          "label": "The rupture factor is at least 16 because each cut takes only 1 kN.",
          "feedback": "The catalog rating already covers both cuts. Use the whole applied force for this comparison."
        },
        {
          "label": "The rating proves that the fork ears cannot yield in bearing.",
          "feedback": "Ear pressure also depends on ear thickness, projected contact area and the material limit."
        }
      ],
      "hints": [
        [
          "Concept",
          "First name the failure mode associated with the catalog test."
        ],
        [
          "Setup",
          "Use the same load definition in the numerator and denominator. The rating already includes both shear planes."
        ]
      ],
      "solution": [
        "The listed lower bound gives \\(n_{\\rm rupture}\\geq16/2=8\\).",
        "For a permanent-set check, ask for a suitable yield rating or verified pin material, geometry and an applicable stress model."
      ]
    },
    {
      "prompt": "A steel rail is cut to 540 mm from the only available 700 mm blank, priced at $32. The finished width is 16 mm and height is 30 mm. Two 10 mm diameter holes pass through the width. Use density \\(7\\,850\\,\\mathrm{kg/m^3}\\). Find the installed mass of the rail alone.",
      "unit": "kg",
      "answer": 2.01499,
      "tolerance": 0.002,
      "hints": [
        [
          "Concept",
          "Make one sketch of the installed part and another of the purchased blank. The rail contains two cylindrical voids."
        ],
        [
          "Setup",
          "In cubic millimeters, \\(V=540(30)(16)-2(\\pi/4)(10)^2(16)\\). Convert to cubic meters before multiplying by density."
        ]
      ],
      "solution": [
        "The gross cut volume is \\(259\\,200\\,\\mathrm{mm^3}\\). The holes remove \\(800\\pi\\approx2\\,513\\,\\mathrm{mm^3}\\).",
        "The net volume is \\(2.56687\\times10^{-4}\\,\\mathrm{m^3}\\). The installed rail mass is approximately \\(2.015\\,\\mathrm{kg}\\).",
        "The purchaser still pays $32 for the entire 700 mm blank."
      ],
      "feedback": "Finished material sets mass. The stock quotation sets the purchase cost.",
      "mistakes": [
        {
          "value": 2.035,
          "feedback": "That is the mass of the cut bar before drilling both holes."
        },
        {
          "value": 2.638,
          "feedback": "That is near the mass of the original blank. Use the length after cutting and remove the holes."
        },
        {
          "value": 19.77,
          "feedback": "That is close to the weight in newtons. The question asks for mass in kilograms."
        }
      ],
      "tryAgain": "Make one sketch of the installed part and another of the purchased blank. The rail contains two cylindrical voids. In cubic millimeters, \\(V=540(30)(16)-2(\\pi/4)(10)^2(16)\\). Convert to cubic meters before multiplying by density."
    }
  ],
  "studio-29": [
    {
      "prompt": "A painted spot on a circular shaft passes through tension and compression under a stationary transverse pull. The motor also applies steady torque. In axes attached to the spot, which history would you draw?",
      "answer": 1,
      "options": [
        {
          "label": "Both stresses fully reversed",
          "feedback": "Follow a little arrow tangent to the spot. The torque keeps twisting the material in the same sense."
        },
        {
          "label": "Fully reversed axial stress and constant shear",
          "feedback": "Bending changes sign at the material point. Torque has the same sign throughout the turn in these axes."
        },
        {
          "label": "Both constant",
          "feedback": "The external forces are steady, but a single material point travels from bottom to top."
        }
      ],
      "hints": [
        [
          "Concept",
          "Follow one spot through half a turn."
        ],
        [
          "Setup",
          "Compare the signed distance from the neutral axis with the direction of torque relative to that spot."
        ]
      ],
      "solution": [
        "In bending, \\(\\sigma=-My/I\\). After half a turn the sign of \\(y\\) has reversed.",
        "In torsion \\(\\tau=Tc/J\\). The radius and torque are constant in the local axial and tangential directions."
      ]
    },
    {
      "prompt": "During a cycle the maximum normal stress is −20 MPa and the minimum is −100 MPa. Find the mean stress.",
      "unit": "MPa",
      "answer": -60,
      "tolerance": 0.01,
      "hints": [
        [
          "Concept",
          "Work on a signed stress axis. Both endpoints are compressive."
        ],
        [
          "Setup",
          "Put the mean at the midpoint of the two extremes."
        ]
      ],
      "solution": [
        "\\(\\sigma_m=(-20-100)/2=-60\\) MPa.",
        "With amplitude \\(40\\) MPa the reconstructed extremes are \\(-60\\pm40\\) MPa."
      ],
      "feedback": "Correct. Even the upper extreme remains compressive.",
      "mistakes": [
        {
          "value": 60,
          "feedback": "Compression is negative here."
        },
        {
          "value": 40,
          "feedback": "That gives the amplitude."
        },
        {
          "value": -40,
          "feedback": "Use the sum of the signed limits to find the mean."
        }
      ],
      "tryAgain": "Work on a signed stress axis. Both endpoints are compressive. Put the mean at the midpoint of the two extremes."
    },
    {
      "prompt": "A tie cycles between −20 and +140 MPa. Assembly preload now adds +35 MPa at every instant. Find the new alternating stress.",
      "unit": "MPa",
      "answer": 80,
      "tolerance": 0.01,
      "hints": [
        [
          "Concept",
          "Slide the entire graph upward. Which vertical distances change?"
        ],
        [
          "Setup",
          "Compute the new limits, then take half of their difference."
        ]
      ],
      "solution": [
        "The new limits are \\(+15\\) and \\(+175\\) MPa.",
        "\\(\\sigma_a=(175-15)/2=80\\) MPa. The mean rises to \\(95\\) MPa."
      ],
      "feedback": "The amplitude stayed fixed as the mean rose.",
      "mistakes": [
        {
          "value": 160,
          "feedback": "That is the range. Measure from the midpoint to the peak."
        },
        {
          "value": 95,
          "feedback": "That is the new mean."
        },
        {
          "value": 115,
          "feedback": "The preload moves both limits together."
        }
      ],
      "tryAgain": "Slide the entire graph upward. Which vertical distances change? Compute the new limits, then take half of their difference."
    },
    {
      "prompt": "A cam gives a follower two identical stress pulses per revolution. Between pulses the stress returns to its minimum. At 450 rpm, how many stress cycles does the follower see in 12 minutes?",
      "unit": "cycles",
      "answer": 10800,
      "tolerance": 0.1,
      "hints": [
        [
          "Concept",
          "A complete return to the starting stress pattern counts once."
        ],
        [
          "Setup",
          "Find revolutions first and then apply the pulses per revolution."
        ]
      ],
      "solution": [
        "The cam makes \\(450(12)=5400\\) revolutions.",
        "The follower sees \\(2(5400)=10{,}800\\) cycles. The earlier shaft had one cycle per turn."
      ],
      "feedback": "The speed and the number of pulses per revolution both matter.",
      "mistakes": [
        {
          "value": 5400,
          "feedback": "That counts revolutions. Each one includes two cycles."
        },
        {
          "value": 180,
          "feedback": "The time is already in minutes, just like the speed denominator."
        }
      ],
      "tryAgain": "A complete return to the starting stress pattern counts once. Find revolutions first and then apply the pulses per revolution."
    }
  ],
  "studio-30": [
    {
      "prompt": "The straight part of a fully reversed stress–life curve joins 640 MPa at 1,000 cycles to 250 MPa at 1,000,000 cycles. What strength lies halfway across this segment on a log–log plot?",
      "unit": "MPa",
      "answer": 400.0,
      "tolerance": 0.1,
      "hints": [
        [
          "Concept",
          "Equal vertical steps multiply stress by equal factors."
        ],
        [
          "Setup",
          "If the midpoint is M, the ratio 640/M equals M/250."
        ]
      ],
      "solution": [
        "Cross multiplication gives \\(M^2=640(250)=160{,}000\\).",
        "The positive root gives \\(400\\) MPa. Each half divides stress by \\(1.6\\)."
      ],
      "feedback": "Correct. The geometric mean locates the halfway point on this vertical scale.",
      "mistakes": [
        {
          "value": 445,
          "feedback": "An arithmetic average would split a linear scale in half."
        }
      ],
      "tryAgain": "Equal vertical steps multiply stress by equal factors. If the midpoint is M, the ratio 640/M equals M/250."
    },
    {
      "prompt": "A fully reversed test has a fitted strength \\(S_f=1000N^{-0.1}\\) MPa from \\(10^3\\) to \\(10^6\\) cycles. Estimate the life at 398.107 MPa.",
      "unit": "cycles",
      "answer": 10000,
      "tolerance": 10,
      "hints": [
        [
          "Concept",
          "Undo the exponent after dividing the stresses."
        ],
        [
          "Setup",
          "Raise the ratio 398.107/1000 to the power −10."
        ]
      ],
      "solution": [
        "\\(N_f=(398.107/1000)^{1/(-0.1)}\\approx10{,}000\\) cycles.",
        "Check the interval. The predicted life is inside the fitted segment."
      ],
      "feedback": "The negative reciprocal exponent gives a large positive cycle count.",
      "mistakes": [
        {
          "value": 0.0001,
          "feedback": "Keep the minus sign in the exponent."
        },
        {
          "value": 100000,
          "feedback": "Check the inverse power and the location on the plot."
        }
      ],
      "tryAgain": "Undo the exponent after dividing the stresses. Raise the ratio 398.107/1000 to the power −10."
    },
    {
      "prompt": "A compressor runs for 100,000 cycles at a level with life 500,000, then 60,000 cycles at a level with life 100,000. What damage sum does Miner’s rule predict?",
      "unit": "",
      "answer": 0.8,
      "tolerance": 0.001,
      "hints": [
        [
          "Concept",
          "Divide the cycles spent at each amplitude by the life for that amplitude."
        ],
        [
          "Setup",
          "Write one fraction per level and add them."
        ]
      ],
      "solution": [
        "\\(D_1=100{,}000/500{,}000=0.20\\).",
        "\\(D_2=60{,}000/100{,}000=0.60\\). The total is \\(0.80\\). The model leaves \\(0.20\\) to its nominal threshold."
      ],
      "feedback": "The shorter block contributed more damage.",
      "mistakes": [
        {
          "value": 0.2,
          "feedback": "That is the first term alone, or the model’s remaining fraction."
        },
        {
          "value": 0.6,
          "feedback": "Include the first block as well."
        },
        {
          "value": 0.267,
          "feedback": "Adding counts before taking the ratio gives the wrong weights."
        }
      ],
      "tryAgain": "Divide the cycles spent at each amplitude by the life for that amplitude. Write one fraction per level and add them."
    },
    {
      "prompt": "Three specimens fail near 200,000 cycles. A fourth test at the same amplitude ends after 300,000 cycles with the specimen intact. What does the fourth result establish?",
      "answer": 2,
      "options": [
        {
          "label": "It failed at 300,000 cycles.",
          "feedback": "The test ended while the bar was still intact."
        },
        {
          "label": "The material has unlimited life at this stress.",
          "feedback": "One finite observation cannot establish that conclusion."
        },
        {
          "label": "The specimen survived at least 300,000 cycles.",
          "feedback": "Correct. The runout sets a lower bound on life for that specimen."
        }
      ],
      "hints": [
        [
          "Concept",
          "Ask which event stopped the test."
        ],
        [
          "Setup",
          "A recorded failure gives an endpoint. Stopping an intact test gives a bound."
        ]
      ],
      "solution": [
        "Mark the fourth result with a right-facing arrow. Its actual failure count remains unknown.",
        "Keep the other three test results. Scatter at a single stress level is normal."
      ]
    }
  ],
  "studio-31": [
    {
      "prompt": "A steel has minimum tensile strength 1,600 MPa. Without test data, use the rotating-beam estimate from the lesson. What is the specimen endurance limit?",
      "unit": "MPa",
      "answer": 700,
      "tolerance": 0.1,
      "hints": [
        [
          "Concept",
          "Check the strength range before using half the tensile strength."
        ],
        [
          "Setup",
          "The steel estimate reaches its cap at 1,400 MPa."
        ]
      ],
      "solution": [
        "Half the tensile strength would be \\(800\\) MPa.",
        "The specimen estimate is capped at \\(700\\) MPa. The part factors are a separate step."
      ],
      "feedback": "The capped branch controls.",
      "mistakes": [
        {
          "value": 800,
          "feedback": "That extends the lower branch past its stated range."
        },
        {
          "value": 1400,
          "feedback": "This is the value on the horizontal axis at the knee."
        }
      ],
      "tryAgain": "Check the strength range before using half the tensile strength. The steel estimate reaches its cap at 1,400 MPa."
    },
    {
      "prompt": "For a machined steel shaft, \\(S_{ut}=800\\) MPa. Use \\(k_a=aS_{ut}^{b}\\) with \\(b=-0.217\\). The coefficient is 2.00 for ksi or 3.04 for MPa. Find the surface factor.",
      "unit": "",
      "answer": 0.7126939242502034,
      "tolerance": 0.002,
      "hints": [
        [
          "Concept",
          "Pick the column matching the numerical value of strength."
        ],
        [
          "Setup",
          "Use the negative exponent on the strength alone."
        ]
      ],
      "solution": [
        "The strength is already in MPa. Use \\(a=3.04\\).",
        "\\(k_a=3.04(800)^{-0.217}=0.713\\) to three decimals."
      ],
      "feedback": "The coefficient and strength units match.",
      "mistakes": [
        {
          "value": 0.46887758174355487,
          "feedback": "The coefficient 2.00 applies to the strength expressed in ksi."
        }
      ],
      "tryAgain": "Pick the column matching the numerical value of strength. Use the negative exponent on the strength alone."
    },
    {
      "prompt": "A rotating shaft has diameter 80 mm. Use (d/7.62)⁻⁰·¹⁰⁷ from 7.62 to 51 mm and 1.51 d⁻⁰·¹⁵⁷ above 51 through 254 mm. What size factor applies?",
      "unit": "",
      "answer": 0.7589126978353281,
      "tolerance": 0.002,
      "hints": [
        [
          "Concept",
          "Locate the diameter in its interval first."
        ],
        [
          "Setup",
          "Eighty lies above 51 and below 254."
        ]
      ],
      "solution": [
        "Choose \\(k_b=1.51d^{-0.157}\\), with the diameter entered in mm.",
        "\\(1.51(80)^{-0.157}=0.759\\)."
      ],
      "feedback": "You used the large-diameter branch.",
      "mistakes": [
        {
          "value": 0.7775683114889044,
          "feedback": "That extrapolates the smaller-diameter branch."
        }
      ],
      "tryAgain": "Locate the diameter in its interval first. Eighty lies above 51 and below 254."
    },
    {
      "prompt": "A shaft already has a corrected endurance limit of 168 MPa with a surface factor of 0.72. A new finish raises that factor to 0.90. Everything else stays fixed. What is the new limit?",
      "unit": "MPa",
      "answer": 210,
      "tolerance": 0.1,
      "hints": [
        [
          "Concept",
          "The old number already includes the old surface factor."
        ],
        [
          "Setup",
          "Divide out the old multiplier before applying the new one."
        ]
      ],
      "solution": [
        "The common part of the product is \\(168/0.72=233.33\\) MPa.",
        "The new endurance limit is \\(168(0.90/0.72)=210\\) MPa. The applied bending stress is unchanged."
      ],
      "feedback": "The new finish raises the limit by 25 percent.",
      "mistakes": [
        {
          "value": 151.2,
          "feedback": "That applies a second surface penalty on top of the first."
        },
        {
          "value": 134.4,
          "feedback": "Use the new factor over the old factor. The finish improved."
        }
      ],
      "tryAgain": "The old number already includes the old surface factor. Divide out the old multiplier before applying the new one."
    }
  ],
  "studio-32": [
    {
      "prompt": "A shoulder on a rotating shaft connects a 24 mm seat to a 36 mm section. The bending chart defines its reference with the smaller diameter. The bending moment is 85 N·m at the shoulder and 110 N·m at a smooth section farther along the shaft. Which input belongs in the shoulder fatigue check?",
      "answer": 2,
      "options": [
        {
          "label": "110 N·m and 24 mm, using the largest available moment",
          "feedback": "The largest moment occurs elsewhere. A shoulder factor applies to the moment and nominal stress at that shoulder."
        },
        {
          "label": "85 N·m and 36 mm, using the larger shoulder diameter",
          "feedback": "The section on the drawing specified for this chart is the small side. Cubing the larger diameter would understate the reference stress."
        },
        {
          "label": "85 N·m and 24 mm, using the chart reference at the shoulder",
          "feedback": "This pairs the station moment and the correct section. Check the smooth location separately."
        },
        {
          "label": "85 N·m and 24 mm, multiplying first by the elastic factor and then by the fatigue factor",
          "feedback": "Both factors start from the same nominal reference. The fatigue factor already incorporates the effect of the notch."
        }
      ],
      "hints": [
        [
          "Concept",
          "Circle the point you are checking. Read the moment at that point before choosing the section modulus."
        ],
        [
          "Setup",
          "For this chart the nominal reference is \\(32M/(\\pi d^3)\\), with \\(M\\) at the shoulder and \\(d\\) the smaller diameter."
        ]
      ],
      "solution": [
        "The nominal shoulder amplitude is \\(32(85\\,000)/[\\pi(24)^3]\\approx62.6\\,\\mathrm{MPa}\\).",
        "With a fatigue-factor model, multiply this reference by the bending fatigue factor once. Compare the other station using its own geometry, local moment and applicable modifiers."
      ]
    },
    {
      "prompt": "A steel shoulder has radius \\(r=2.25\\) mm. For reversed bending use \\(\\sqrt a=0.300\\sqrt{\\mathrm{mm}}\\), \\(K_t=1.60\\) and nominal amplitude 80 MPa. Find the effective fatigue stress amplitude.",
      "unit": "MPa",
      "answer": 120,
      "tolerance": 0.15,
      "hints": [
        [
          "Concept",
          "Only the amount of elastic concentration above one is scaled by notch sensitivity."
        ],
        [
          "Setup",
          "Use \\(q=1/(1+\\sqrt a/\\sqrt r)\\), then \\(K_f=1+q(K_t-1)\\)."
        ]
      ],
      "solution": [
        "The radius term is \\(\\sqrt r=1.5\\sqrt{\\mathrm{mm}}\\). The ratio is \\(0.300/1.5=0.20\\).",
        "The sensitivity is \\(1/1.20=5/6\\), giving \\(K_f=1+(5/6)(0.60)=1.50\\).",
        "The fatigue demand is \\(1.50(80)=120\\,\\mathrm{MPa}\\). The elastic peak separately equals \\(1.6(80)=128\\,\\mathrm{MPa}\\)."
      ],
      "feedback": "The fatigue demand lies between the nominal amplitude and the full elastic peak.",
      "mistakes": [
        {
          "value": 128,
          "feedback": "This is the full elastic peak. This question asks for the fatigue demand under the stated sensitivity model."
        },
        {
          "value": 192,
          "feedback": "That applies the fatigue factor to the elastic peak. Return to the nominal 80 MPa."
        },
        {
          "value": 106.67,
          "feedback": "Scale only the excess above one, then restore the smooth baseline."
        },
        {
          "value": 1.5,
          "feedback": "That is the fatigue concentration factor. A stress still requires multiplication by the nominal amplitude."
        }
      ],
      "tryAgain": "Only the amount of elastic concentration above one is scaled by notch sensitivity. Use \\(q=1/(1+\\sqrt a/\\sqrt r)\\), then \\(K_f=1+q(K_t-1)\\)."
    },
    {
      "prompt": "In a separate fully reversed torsion test, the nominal shear amplitude is 50 MPa. For the same notch, bending uses \\(K_t=2.0,\\ q=0.75\\), and torsion uses \\(K_{ts}=1.50,\\ q_s=0.90\\). Find the torsional fatigue stress amplitude.",
      "unit": "MPa",
      "answer": 72.5,
      "tolerance": 0.1,
      "hints": [
        [
          "Concept",
          "Select both quantities from the loading mode that creates shear at this shoulder."
        ],
        [
          "Setup",
          "Use \\(K_{fs}=1+q_s(K_{ts}-1)\\), then \\(\\tau_a=K_{fs}\\tau_{a0}\\)."
        ]
      ],
      "solution": [
        "The torsion pair gives \\(1+0.90(1.50-1)=1.45\\).",
        "The effective shear amplitude is \\(1.45(50)=72.5\\,\\mathrm{MPa}\\).",
        "The elastic peak shear is \\(1.50(50)=75\\,\\mathrm{MPa}\\). The bending pair belongs to a different stress component."
      ],
      "feedback": "Use the torsion chart and torsion sensitivity together.",
      "mistakes": [
        {
          "value": 75,
          "feedback": "The theoretical shear concentration gives the local elastic peak. Include the supplied shear sensitivity for fatigue."
        },
        {
          "value": 87.5,
          "feedback": "That uses both bending inputs for torsion."
        },
        {
          "value": 68.75,
          "feedback": "The bending sensitivity slipped into the torsion calculation. Use 0.90."
        },
        {
          "value": 95,
          "feedback": "This answer combines the torsional sensitivity with the theoretical bending concentration."
        }
      ],
      "tryAgain": "Select both quantities from the loading mode that creates shear at this shoulder. Use \\(K_{fs}=1+q_s(K_{ts}-1)\\), then \\(\\tau_a=K_{fs}\\tau_{a0}\\)."
    },
    {
      "prompt": "A shaft sizing equation explicitly contains \\(K_t M_a\\). The problem supplies \\(K_t=1.80\\), \\(K_f=1.60\\), and a nominal alternating moment of 100 N·m. You are asked to evaluate the equation exactly as printed. What value replaces that product?",
      "answer": 1,
      "options": [
        {
          "label": "160 N·m",
          "feedback": "That follows a different equation using the fatigue factor. Read the specified symbol in this one."
        },
        {
          "label": "180 N·m",
          "feedback": "Use the requested theoretical factor once on the original moment."
        },
        {
          "label": "288 N·m",
          "feedback": "The equation already includes a concentration factor. Pre-correcting the moment with the fatigue factor counts the feature twice."
        }
      ],
      "hints": [
        [
          "Concept",
          "Underline the subscript printed on the factor multiplying the nominal moment."
        ],
        [
          "Setup",
          "The requested product is \\(K_t M_a\\) with \\(M_a\\) taken before any notch correction."
        ]
      ],
      "solution": [
        "Use the theoretical factor \\(1.80\\) once. Its product with \\(100\\,\\mathrm{N\\,m}\\) is \\(180\\,\\mathrm{N\\,m}\\).",
        "The textbook fatigue convention would instead produce \\(K_fM_a=160\\,\\mathrm{N\\,m}\\). State which equation you are using."
      ]
    }
  ],
  "studio-33": [
    {
      "prompt": "A spring changes the steady axial pull on a shaft. Its bending amplitude stays fixed. In a diagram with mean stress on the horizontal axis, how does the point move as the pull increases?",
      "answer": 1,
      "options": [
        {
          "label": "Straight up",
          "feedback": "A vertical movement changes the amplitude."
        },
        {
          "label": "Horizontally to the right",
          "feedback": "The steady pull raises the mean while the alternating stress remains fixed."
        },
        {
          "label": "Outward along the line through the origin",
          "feedback": "That multiplies both coordinates by the same factor."
        }
      ],
      "hints": [
        [
          "Concept",
          "Imagine sliding a stress history upward with its shape fixed."
        ],
        [
          "Setup",
          "Identify which coordinate changed."
        ]
      ],
      "solution": [
        "Adding constant tension raises both extremes by the same amount.",
        "The half-range stays fixed. Plot the new mean at the old height."
      ]
    },
    {
      "prompt": "Use modified Goodman with \\(S_e=160\\) MPa and \\(S_{ut}=600\\) MPa. If the tensile mean stays fixed at 150 MPa, what amplitude reaches the boundary?",
      "unit": "MPa",
      "answer": 120,
      "tolerance": 0.1,
      "hints": [
        [
          "Concept",
          "The target is the height at a fixed horizontal coordinate."
        ],
        [
          "Setup",
          "Subtract the mean fraction from one and multiply by the endurance limit."
        ]
      ],
      "solution": [
        "\\(\\sigma_m/S_{ut}=150/600=0.25\\).",
        "\\(\\sigma_{a,\\mathrm{lim}}=160(1-0.25)=120\\) MPa."
      ],
      "feedback": "At this mean one quarter of the original amplitude limit is lost.",
      "mistakes": [
        {
          "value": 160,
          "feedback": "The full endurance limit applies at zero mean."
        },
        {
          "value": 40,
          "feedback": "You found the reduction in amplitude."
        }
      ],
      "tryAgain": "The target is the height at a fixed horizontal coordinate. Subtract the mean fraction from one and multiply by the endurance limit."
    },
    {
      "prompt": "A smooth bar cycles between +20 and +180 MPa. The entire loading scales proportionally. Use the modified Goodman fatigue criterion with an endurance limit of 160 MPa and ultimate strength of 600 MPa. Find the fatigue factor.",
      "unit": "",
      "answer": 1.5,
      "tolerance": 0.005,
      "hints": [
        [
          "Concept",
          "Calculate the midpoint and the half-range of the two extremes."
        ],
        [
          "Setup",
          "Add the amplitude fraction and the mean fraction, then invert."
        ]
      ],
      "solution": [
        "\\(\\sigma_m=100\\) MPa and \\(\\sigma_a=80\\) MPa.",
        "\\(n_f=1/(80/160+100/600)=1.50\\). The scaled point is \\((150,120)\\) MPa."
      ],
      "feedback": "The scaled point satisfies the straight-line equation.",
      "mistakes": [
        {
          "value": 0.6666666666666666,
          "feedback": "This is the sum of the two fractions. Take its reciprocal."
        },
        {
          "value": 2,
          "feedback": "The mean consumes part of the fatigue margin."
        }
      ],
      "tryAgain": "Calculate the midpoint and the half-range of the two extremes. Add the amplitude fraction and the mean fraction, then invert."
    },
    {
      "prompt": "A ductile steel has yield strength 400 MPa, tensile strength 600 MPa and part endurance limit 160 MPa. It operates at a mean of 360 MPa and amplitude of 50 MPa. Which check fails at the current load?",
      "answer": 0,
      "options": [
        {
          "label": "Yield only",
          "feedback": "The peak is 410 MPa. The modified Goodman sum is below one."
        },
        {
          "label": "Modified Goodman fatigue only",
          "feedback": "Check the peak stress against 400 MPa and then the sum against one."
        },
        {
          "label": "Both checks",
          "feedback": "The fatigue fractions add to 0.9125."
        },
        {
          "label": "Neither check",
          "feedback": "The tensile peak exceeds the yield strength."
        }
      ],
      "hints": [
        [
          "Concept",
          "Test the full excursion and the two fatigue coordinates separately."
        ],
        [
          "Setup",
          "Compare mean plus amplitude with yield, then evaluate the modified Goodman sum."
        ]
      ],
      "solution": [
        "\\(360+50=410\\) MPa, above yield.",
        "\\(50/160+360/600=0.9125\\). A passing fatigue screen does not make the yielded design acceptable."
      ]
    }
  ],
  "studio-34": [
    {
      "prompt": "At one point, a shaft has fully reversed normal stress of amplitude 75 MPa and steady torsional shear of 32 MPa. Find the equivalent alternating stress.",
      "unit": "MPa",
      "answer": 75,
      "tolerance": 0.01,
      "hints": [
        [
          "Concept",
          "Sort the signed components by mean and amplitude."
        ],
        [
          "Setup",
          "The shear has the same value at both extremes."
        ]
      ],
      "solution": [
        "\\(\\sigma_a=75\\) MPa and \\(\\tau_a=(32-32)/2=0\\).",
        "\\(\\sigma^\\prime_a=\\sqrt{75^2+3(0)^2}=75\\) MPa."
      ],
      "feedback": "The steady shear enters the mean element.",
      "mistakes": [
        {
          "value": 93.25770745627409,
          "feedback": "You computed the instantaneous equivalent peak."
        },
        {
          "value": 37.5,
          "feedback": "Use the original signed extremes before forming an equivalent."
        }
      ],
      "tryAgain": "Sort the signed components by mean and amplitude. The shear has the same value at both extremes."
    },
    {
      "prompt": "The same point has mean normal stress zero and steady shear 32 MPa. Find the equivalent mean stress.",
      "unit": "MPa",
      "answer": 55.42562584220407,
      "tolerance": 0.05,
      "hints": [
        [
          "Concept",
          "The mean element contains only shear."
        ],
        [
          "Setup",
          "Use the square root of three times the shear magnitude."
        ]
      ],
      "solution": [
        "\\(\\sigma^\\prime_m=\\sqrt{0^2+3(32)^2}\\).",
        "This gives \\(55.43\\) MPa for the mean coordinate."
      ],
      "feedback": "The shear stress contributes through the factor of three under the square root.",
      "mistakes": [
        {
          "value": 32,
          "feedback": "Convert the shear to an equivalent normal stress."
        },
        {
          "value": 96,
          "feedback": "The factor of three goes inside the square root."
        }
      ],
      "tryAgain": "The mean element contains only shear. Use the square root of three times the shear magnitude."
    },
    {
      "prompt": "A smooth bar has equivalent stress amplitude 80 MPa, equivalent mean 90 MPa, corrected endurance limit 160 MPa and ultimate strength 600 MPa. Both loads grow proportionally. Find the modified Goodman fatigue factor.",
      "unit": "",
      "answer": 1.5384615384615383,
      "tolerance": 0.005,
      "hints": [
        [
          "Concept",
          "Pair the amplitude with the endurance limit."
        ],
        [
          "Setup",
          "Use the reciprocal of the sum of the two stress ratios."
        ]
      ],
      "solution": [
        "\\(1/n_f=80/160+90/600=0.65\\).",
        "\\(n_f=1/0.65=1.538\\). Yield still needs its own check."
      ],
      "feedback": "This is the proportional load multiplier for the fatigue model.",
      "mistakes": [
        {
          "value": 0.65,
          "feedback": "You calculated the reciprocal of the factor."
        },
        {
          "value": 2,
          "feedback": "Include the mean stress contribution."
        }
      ],
      "tryAgain": "Pair the amplitude with the endurance limit. Use the reciprocal of the sum of the two stress ratios."
    },
    {
      "prompt": "A material point sees normal stress proportional to cosine and shear proportional to sine at the same frequency. Which procedure gives the actual peak for a first-cycle yield check?",
      "answer": 2,
      "options": [
        {
          "label": "Combine the two individual maxima.",
          "feedback": "The two maxima occur a quarter period apart. Their combination can serve as an upper bound."
        },
        {
          "label": "Add the mean and alternating equivalents.",
          "feedback": "That sum can overestimate the largest instantaneous value."
        },
        {
          "label": "Maximize the equivalent stress evaluated at matching times.",
          "feedback": "A shared time coordinate preserves the physical pairs of stress components."
        }
      ],
      "hints": [
        [
          "Concept",
          "Trace a vertical guide across the synchronized histories."
        ],
        [
          "Setup",
          "Every candidate for the peak must be a stress state that can occur."
        ]
      ],
      "solution": [
        "Compute \\(\\sqrt{\\sigma(t)^2+3\\tau(t)^2}\\) for simultaneous values over the complete cycle.",
        "Compare the maximum with yield strength. A separate fatigue analysis must account for the phase difference."
      ]
    }
  ],
  "studio-35": [
    {
      "prompt": "Two vertical belt runs leave a pulley in the same downward direction. Their pulls are 700 and 200 N, with a 60 mm pulley radius. A separate spool balances the drive torque. Which magnitudes enter the pulley station on the bending and torque diagrams?",
      "answer": 1,
      "options": [
        {
          "label": "500 N and 30 N·m",
          "feedback": "The difference gives the tangential effort for torque. Both vertical forces still pull down."
        },
        {
          "label": "900 N and 30 N·m",
          "feedback": "The transverse force adds the two pulls. Their moments about the axis oppose."
        },
        {
          "label": "900 N and 54 N·m",
          "feedback": "The moment arms are on opposite sides, so use the difference for torque."
        },
        {
          "label": "500 N and 54 N·m",
          "feedback": "Trace the arrows at opposite sides of the pulley. Their force effects add and their moments oppose."
        }
      ],
      "hints": [
        [
          "Concept",
          "Sketch both arrows where the belt leaves the pulley. Sum force first, then take moments about the center."
        ],
        [
          "Setup",
          "Use \\(F=F_1+F_2\\) for the common force direction and \\(|T|=(F_1-F_2)r\\) with the larger pull first."
        ]
      ],
      "solution": [
        "The transverse magnitude is \\(700+200=900\\,\\mathrm N\\).",
        "The torque magnitude is \\((700-200)(0.060)=30\\,\\mathrm{N\\,m}\\). It acts in the interval between input and output."
      ]
    },
    {
      "prompt": "The two bending diagrams peak at 90 N·m and 120 N·m at different hub centers. At a shoulder between them, the signed bending readings are +72 N·m and −54 N·m. The shaft transmits 48 N·m of steady torque there. What is the alternating bending moment amplitude at that shoulder under steady transverse loading and shaft rotation?",
      "unit": "N·m",
      "answer": 90,
      "tolerance": 0.05,
      "hints": [
        [
          "Concept",
          "Drop a line through the shoulder and take only the bending readings touched by it."
        ],
        [
          "Setup",
          "For rotating bending use \\(M_a=\\sqrt{M_y^2+M_z^2}\\) at one position. Torque belongs to a separate stress component."
        ]
      ],
      "solution": [
        "The resultant at the shoulder is \\(\\sqrt{72^2+(-54)^2}=\\sqrt{8100}=90\\,\\mathrm{N\\,m}\\).",
        "The fixed bending field fully reverses at a material point passing through opposite sides. Treat the steady torque separately in the mean shear term."
      ],
      "feedback": "The local bending amplitude is 90 N·m. The two remote maxima cannot occur at that shoulder.",
      "mistakes": [
        {
          "value": 150,
          "feedback": "That combines the two highest readings from different stations."
        },
        {
          "value": 102,
          "feedback": "That includes torque in the bending resultant. Keep the 48 N·m as steady torque."
        },
        {
          "value": 18,
          "feedback": "Perpendicular moments combine as a vector. Do not add signed components as if they lay on one axis."
        }
      ],
      "tryAgain": "Drop a line through the shoulder and take only the bending readings touched by it. For rotating bending use \\(M_a=\\sqrt{M_y^2+M_z^2}\\) at one position. Torque belongs to a separate stress component."
    },
    {
      "prompt": "A ring groove carries 35 N·m of fully reversed bending and zero torque. Use the printed-factor model with \\(K_t=4.0\\), \\(S_e=160\\) MPa and target fatigue factor 1.50. The groove depth is 1.00 mm radially. Choose the smallest compatible seat in the series 24, 25, 26, 28, 30 mm.",
      "unit": "mm",
      "answer": 26,
      "tolerance": 0.05,
      "hints": [
        [
          "Concept",
          "Solve for the root diameter first. Add back the stock removed on each side before rounding the seat upward."
        ],
        [
          "Setup",
          "Use \\(d_{\\rm root}^3=32n_f K_tM_a/(\\pi S_e)\\) with the moment in N·mm. The seat must be at least \\(d_{\\rm root}+2t\\)."
        ]
      ],
      "solution": [
        "Use \\(M_a=35\\,000\\,\\mathrm{N\\,mm}\\). The required root is \\([32(1.50)(4)(35\\,000)/(\\pi\\,160)]^{1/3}=23.734\\,\\mathrm{mm}\\).",
        "Add \\(2(1.00)\\) mm for the cut. The seat needs at least \\(25.734\\) mm, so choose 26 mm.",
        "The actual root is 24 mm. With the given factors, \\(32(4)(35\\,000)/[\\pi(24)^3]=103.16\\,\\mathrm{MPa}\\), giving \\(n_f=160/103.16\\approx1.55\\)."
      ],
      "feedback": "Rounding the seat to 26 mm leaves 24 mm at the groove root.",
      "mistakes": [
        {
          "value": 24,
          "feedback": "The required 23.734 mm applies at the root. A 24 mm seat would leave only 22 mm."
        },
        {
          "value": 25,
          "feedback": "Add the radial depth twice before rounding."
        },
        {
          "value": 25.734,
          "feedback": "That is the continuous minimum. Choose one of the offered sizes."
        },
        {
          "value": 28,
          "feedback": "That size works, but the 26 mm seat already clears the stated limit."
        }
      ],
      "tryAgain": "Solve for the root diameter first. Add back the stock removed on each side before rounding the seat upward. Use \\(d_{\\rm root}^3=32n_f K_tM_a/(\\pi S_e)\\) with the moment in N·mm. The seat must be at least \\(d_{\\rm root}+2t\\)."
    },
    {
      "prompt": "A pulley slides closer to the left bearing. The tape spool remains to its right. The original belt pulls, radii, tape pull and bearing span stay fixed. Which diagrams must change?",
      "answer": 2,
      "options": [
        {
          "label": "Only the belt-plane bending diagram",
          "feedback": "The torque magnitude stays the same, but its left endpoint follows the input pulley."
        },
        {
          "label": "Both bending diagrams and the torque magnitude",
          "feedback": "The spool force stays at its original position in its separate plane. The belt pulls and radius still give the same torque."
        },
        {
          "label": "The belt-plane bending diagram and the length of the torque plateau",
          "feedback": "The belt moment arm changes. Torque starts farther left while the strip plane stays unchanged."
        }
      ],
      "hints": [
        [
          "Concept",
          "Track the application point of each transverse force and the two endpoints of the transmitted torque."
        ],
        [
          "Setup",
          "If \\(p\\) is the pulley location from the left, the right vertical reaction is \\(F p/L\\). The torque-carrying length runs from \\(p\\) to the unchanged spool."
        ]
      ],
      "solution": [
        "Moving the pulley toward the left bearing shortens the belt moment arm and changes the vertical reactions. The perpendicular spool force has the same moment arm as before.",
        "The unchanged applied torques balance over a longer segment. Recheck the new bending at each feature and the resulting angle of twist."
      ]
    }
  ],
  "studio-36": [
    {
      "prompt": "A spool driven through a parallel key needs 72 N·m. The shaft is 36 mm in diameter, and the tape winds at a radius of 60 mm. Find the tangential force on the key.",
      "unit": "N",
      "answer": 4000,
      "tolerance": 0.5,
      "hints": [
        [
          "Concept",
          "Use the radius at the key."
        ],
        [
          "Setup",
          "Convert torque to N·mm and divide by half the shaft diameter."
        ]
      ],
      "solution": [
        "\\(r=36/2=18\\) mm and \\(T=72{,}000\\) N·mm.",
        "\\(F=72{,}000/18=4000\\) N. The tape force is smaller because the winding radius is larger."
      ],
      "feedback": "The key transmits the shaft torque at the shaft radius.",
      "mistakes": [
        {
          "value": 2000,
          "feedback": "You used the diameter as a radius."
        },
        {
          "value": 1200,
          "feedback": "That force acts on the tape."
        },
        {
          "value": 4,
          "feedback": "Keep torque and radius in the same length units."
        }
      ],
      "tryAgain": "Use the radius at the key. Convert torque to N·mm and divide by half the shaft diameter."
    },
    {
      "prompt": "The key transmits 4,000 N through an effective length of 25 mm. It is 10 mm wide. The actual hub contact depth is 3.2 mm. Find the average pressure on the hub flank.",
      "unit": "MPa",
      "answer": 50,
      "tolerance": 0.05,
      "hints": [
        [
          "Concept",
          "Sketch the one rectangular side in contact with the hub."
        ],
        [
          "Setup",
          "Use its engaged depth and length."
        ]
      ],
      "solution": [
        "\\(A_b=3.2(25)=80\\) mm².",
        "\\(p=4000/80=50\\) MPa. The width belongs in the shear area."
      ],
      "feedback": "You used the actual engagement of one flank.",
      "mistakes": [
        {
          "value": 16,
          "feedback": "That is the average shear stress."
        },
        {
          "value": 25,
          "feedback": "The two contacts transmit the same force in sequence."
        }
      ],
      "tryAgain": "Sketch the one rectangular side in contact with the hub. Use its engaged depth and length."
    },
    {
      "prompt": "A rectangular key must transmit 4,000 N. Its width is 10 mm and its engaged depth is 4 mm. The allowable shear and bearing stresses are 40 and 50 MPa. Find the minimum effective length satisfying both.",
      "unit": "mm",
      "answer": 20,
      "tolerance": 0.01,
      "hints": [
        [
          "Concept",
          "Treat each requirement as a lower bound on length."
        ],
        [
          "Setup",
          "Calculate one bound with the width and the other with the engaged depth."
        ]
      ],
      "solution": [
        "Shear gives \\(4000/[10(40)]=10\\) mm.",
        "Bearing gives \\(4000/[4(50)]=20\\) mm. Choose the larger minimum, then verify fit."
      ],
      "feedback": "Bearing controls this example.",
      "mistakes": [
        {
          "value": 10,
          "feedback": "That length satisfies shear. Check bearing as well."
        },
        {
          "value": 30,
          "feedback": "A single length resists both modes. Take the larger bound."
        }
      ],
      "tryAgain": "Treat each requirement as a lower bound on length. Calculate one bound with the width and the other with the engaged depth."
    },
    {
      "prompt": "A retaining ring fits in a groove near a shaft shoulder. A wider ring has a higher catalog thrust capacity. What still needs checking before substituting it?",
      "answer": 2,
      "options": [
        {
          "label": "Only the nominal shaft diameter",
          "feedback": "The new width can change groove geometry and the available assembly space."
        },
        {
          "label": "Only the torque on the key",
          "feedback": "A key in the hub does not restore lost shaft section at the groove."
        },
        {
          "label": "Groove strength, ring seating, root stress, endplay and assembly access",
          "feedback": "The ring rating covers only one part of the load path."
        }
      ],
      "hints": [
        [
          "Concept",
          "Follow the thrust through the ring into the groove."
        ],
        [
          "Setup",
          "Draw the new ring alongside the shoulder and compare both limiting stack lengths."
        ]
      ],
      "solution": [
        "Verify the supplier’s groove dimensions and the shaft material capacity. Re-evaluate the local concentration and available section.",
        "Check ring access and endplay in the complete assembly. Revise the drawing and parts list together."
      ]
    }
  ],
  "studio-37": [
    {
      "prompt": "A removable hub has hole limits 40.000 to 40.025 mm. The shaft limits are 39.975 to 39.991 mm. Find the minimum diametral clearance.",
      "unit": "mm",
      "answer": 0.009,
      "tolerance": 0.0001,
      "hints": [
        [
          "Concept",
          "Match the two edges nearest one another."
        ],
        [
          "Setup",
          "Subtract the largest shaft from the smallest hole."
        ]
      ],
      "solution": [
        "\\(C_{\\min}=40.000-39.991=0.009\\) mm.",
        "All pairs have positive diametral clearance. The centered radial gap at this limit is \\(0.0045\\) mm."
      ],
      "feedback": "That pair gives the tightest allowed fit.",
      "mistakes": [
        {
          "value": 0.05,
          "feedback": "The largest bore and smallest shaft give maximum clearance."
        },
        {
          "value": 0.0045,
          "feedback": "That is the centered radial gap on one side."
        }
      ],
      "tryAgain": "Match the two edges nearest one another. Subtract the largest shaft from the smallest hole."
    },
    {
      "prompt": "The hole can range from 0 to +21 μm above basic size. A shaft ranges from +2 to +15 μm. What kind of fit results?",
      "answer": 1,
      "options": [
        {
          "label": "Clearance for every pair",
          "feedback": "The largest shaft can exceed the smallest hole."
        },
        {
          "label": "Transition fit",
          "feedback": "The intervals overlap and the sign depends on the actual parts."
        },
        {
          "label": "Interference for every pair",
          "feedback": "The largest hole can exceed the smallest shaft."
        }
      ],
      "hints": [
        [
          "Concept",
          "Plot the two intervals relative to the same zero."
        ],
        [
          "Setup",
          "Find both limiting values of hole minus shaft."
        ]
      ],
      "solution": [
        "\\(C_{\\min}=0-15=-15\\) μm and \\(C_{\\max}=21-2=19\\) μm.",
        "The possible clearance changes sign. Some assemblies will slide and some will require pressure."
      ]
    },
    {
      "prompt": "In the unloaded span between a hub and a bearing, a groove moves from 50 to 75 mm from the bearing. The reactions and groove geometry stay fixed. If the original fully reversed bending amplitude was 64 MPa, what is the new amplitude?",
      "unit": "MPa",
      "answer": 96,
      "tolerance": 0.1,
      "hints": [
        [
          "Concept",
          "Isolate the bearing side. At that cut the only external force is the reaction."
        ],
        [
          "Setup",
          "The local moment scales with the reaction arm. The geometry multiplier stays the same."
        ]
      ],
      "solution": [
        "\\(M_2/M_1=75/50=1.5\\).",
        "With fixed diameter and concentration, \\(\\sigma_{a2}=64(1.5)=96\\) MPa."
      ],
      "feedback": "The increased reaction arm raises the bending stress.",
      "mistakes": [
        {
          "value": 64,
          "feedback": "The force is unchanged, but the distance to the cut grew."
        },
        {
          "value": 42.67,
          "feedback": "Check which arm belongs in the numerator."
        }
      ],
      "tryAgain": "Isolate the bearing side. At that cut the only external force is the reaction. The local moment scales with the reaction arm. The geometry multiplier stays the same."
    },
    {
      "prompt": "A plain inner spacer must reach the shoulder. A key protrudes above the shaft surface farther outboard. The spacer has no slot. What is the practical first step?",
      "answer": 0,
      "options": [
        {
          "label": "Slide the relieved spacer over the bare seat and up to the shoulder.",
          "feedback": "The key is not in the way and the spacer relief clears the corner."
        },
        {
          "label": "Fit the key before the inner spacer.",
          "feedback": "The plain spacer may be blocked by the projecting key."
        },
        {
          "label": "Fit the outer ring and then all the other parts.",
          "feedback": "A seated external ring is an axial stop for those parts."
        }
      ],
      "hints": [
        [
          "Concept",
          "Trace every part from the open shaft end to its final position."
        ],
        [
          "Setup",
          "Ask which part has the smallest uninterrupted bore."
        ]
      ],
      "solution": [
        "First pass the plain spacer over the seat. Check its corner relief.",
        "Then install the key, align the hub slot, fit the outer spacer and seat the retaining ring. Verify endplay and ring engagement."
      ]
    }
  ],
  "studio-38": [
    {
      "prompt": "A shaft warms up. Bearing B fixes its axial position at the right. Bearing A at the left carries radial load and can slide along the housing. The shaft grows more than the housing. What happens at A?",
      "answer": 1,
      "options": [
        {
          "label": "The radial reaction falls to zero.",
          "feedback": "The sliding direction runs along the shaft. The housing still provides a radial constraint."
        },
        {
          "label": "The bearing moves left and continues supporting the shaft radially.",
          "feedback": "With the right end located, the extra length appears at the free left end."
        },
        {
          "label": "The bearing must push toward B with half the thrust.",
          "feedback": "Sharing thrust would require an axial restraint at A."
        }
      ],
      "hints": [
        [
          "Concept",
          "Separate the free direction from the constrained directions."
        ],
        [
          "Setup",
          "Hold the right end of your sketch still and make the shaft a little longer."
        ]
      ],
      "solution": [
        "The left end moves away from B as the shaft grows.",
        "With enough room to slide, this motion avoids a large thermal thrust. Radial forces can still pass through A."
      ]
    },
    {
      "prompt": "At a locating bearing, the axial reaction is −280 N. The two perpendicular reactions across the shaft are 600 N and −800 N. Find the radial force magnitude.",
      "unit": "N",
      "answer": 1000,
      "tolerance": 0.2,
      "hints": [
        [
          "Concept",
          "First identify the plane normal to the shaft."
        ],
        [
          "Setup",
          "Use the two components in that plane."
        ]
      ],
      "solution": [
        "\\(F_r=\\sqrt{600^2+(-800)^2}=1000\\) N.",
        "Keep \\(F_a=280\\) N separate for the equivalent load calculation."
      ],
      "feedback": "These two components are perpendicular and both enter the radial load.",
      "mistakes": [
        {
          "value": 1400,
          "feedback": "The components act in different directions."
        },
        {
          "value": 1038.46,
          "feedback": "That includes the axial force in the vector length."
        },
        {
          "value": 200,
          "feedback": "The signs describe different axes."
        }
      ],
      "tryAgain": "First identify the plane normal to the shaft. Use the two components in that plane."
    },
    {
      "prompt": "A rotating inner ring runs under a stationary load. The radial load is 1000 N, thrust is 280 N and the static rating is 10 kN. For a thrust to static rating ratio of 0.028, use e = 0.22. Below or at e use X = 1 and Y = 0. Above e use X = 0.56 and Y = 1.99. Find the equivalent dynamic radial load with V = 1.",
      "unit": "N",
      "answer": 1117.2,
      "tolerance": 0.25,
      "hints": [
        [
          "Concept",
          "The static rating picks the table row. A second ratio selects the pair of factors."
        ],
        [
          "Setup",
          "Compare \\(F_a/(VF_r)\\) with \\(e\\), then evaluate \\(XVF_r+YF_a\\)."
        ]
      ],
      "solution": [
        "\\(280/10{,}000=0.028\\) selects the given row.",
        "\\(280/1000=0.28>0.22\\) selects the second pair.",
        "\\(F_e=0.56(1000)+1.99(280)=1117.2\\) N."
      ],
      "feedback": "The two tests do different jobs.",
      "mistakes": [
        {
          "value": 1000,
          "feedback": "Compare 0.28 with e. The smaller ratio of 0.028 picks the row."
        },
        {
          "value": 1280,
          "feedback": "Each component has a weight."
        },
        {
          "value": 1038.46,
          "feedback": "A vector length cannot reproduce the life weighting."
        }
      ],
      "tryAgain": "The static rating picks the table row. A second ratio selects the pair of factors. Compare \\(F_a/(VF_r)\\) with \\(e\\), then evaluate \\(XVF_r+YF_a\\)."
    },
    {
      "prompt": "Keep the same bearing and thrust of 280 N. Increase the radial load to 1400 N. Take V = 1 and e = 0.22. Use X = 1 and Y = 0 at or below the threshold, X = 0.56 and Y = 1.99 above it. What equivalent dynamic load follows?",
      "unit": "N",
      "answer": 1400,
      "tolerance": 0.25,
      "hints": [
        [
          "Concept",
          "The static rating and thrust still select the same row."
        ],
        [
          "Setup",
          "Recalculate the ratio with the new radial force."
        ]
      ],
      "solution": [
        "\\(F_a/(VF_r)=280/1400=0.20\\leq 0.22\\).",
        "\\(F_e=1(1400)+0(280)=1400\\) N. The real 280 N thrust still belongs in the axial force balance."
      ],
      "feedback": "Raising radial load changed the applicable columns.",
      "mistakes": [
        {
          "value": 1341.2,
          "feedback": "That uses the previous branch. The new load ratio is only 0.20."
        },
        {
          "value": 1680,
          "feedback": "The equivalent life model uses the selected weights."
        }
      ],
      "tryAgain": "The static rating and thrust still select the same row. Recalculate the ratio with the new radial force."
    }
  ],
  "studio-39": [
    {
      "prompt": "A test rig runs a ball bearing at 750 rpm. A second test doubles the speed and keeps the bearing, equivalent dynamic load and lubrication conditions unchanged. Both speeds are allowed. What does the basic fatigue-life model predict?",
      "answer": 2,
      "options": [
        {
          "label": "Half as many revolutions and half as many hours",
          "feedback": "The load and dynamic rating still set the same number of turns."
        },
        {
          "label": "The same number of revolutions and hours",
          "feedback": "A faster shaft uses up a fixed turn count more quickly."
        },
        {
          "label": "The same number of revolutions and half as many hours",
          "feedback": "Doubling speed doubles the revolutions in each hour."
        },
        {
          "label": "One eighth of the hours",
          "feedback": "The cubic penalty concerns doubling the equivalent load. This experiment changes the speed."
        }
      ],
      "hints": [
        [
          "Concept",
          "Ask first how many turns the bearing can sustain. Next ask how long the rig takes to complete those turns."
        ],
        [
          "Setup",
          "Use \\(L_{10}=L_R(C_{10}/F)^3\\) in revolutions. Divide by \\(60n\\) for hours at \\(n\\) rpm."
        ]
      ],
      "solution": [
        "The ratio \\(C_{10}/F\\) is fixed, so \\(L_{10}\\) in revolutions is unchanged.",
        "At 750 rpm the rig makes 45,000 turns per hour. At 1,500 rpm it makes 90,000 turns per hour. The same turn count takes half as many hours."
      ]
    },
    {
      "prompt": "A ball bearing must last 6,000 h at 600 rpm with 90% survival. Its equivalent operating load is 1.20 kN before a 1.25 application factor. The catalog uses one million revolutions as its reference life. What minimum dynamic rating is required?",
      "unit": "kN",
      "answer": 9.0,
      "tolerance": 0.02,
      "hints": [
        [
          "Concept",
          "Count turns using minutes per hour. Apply the impact allowance to the operating load once."
        ],
        [
          "Setup",
          "Use \\(C_{\\rm req}=a_f F_e(60n\\,t/10^6)^{1/3}\\)."
        ]
      ],
      "solution": [
        "The design load is \\(1.25(1.20)=1.50\\,\\mathrm{kN}\\). The required turn count is \\(600(60)(6000)=216\\,000\\,000\\).",
        "There are 216 reference lives in this duty. The cube root is six, so \\(C_{\\rm req}=1.50(6)=9.00\\,\\mathrm{kN}\\).",
        "A candidate at or above that rating still needs a bore, speed and static capacity check."
      ],
      "feedback": "The minimum dynamic rating is 9.00 kN for the specified reference life.",
      "mistakes": [
        {
          "value": 7.2,
          "feedback": "That uses the unadjusted operating load. Include the 1.25 allowance."
        },
        {
          "value": 11.25,
          "feedback": "That includes the same allowance twice."
        },
        {
          "value": 7.524,
          "feedback": "The three-tenths power belongs to roller bearings. This unit has balls."
        },
        {
          "value": 2.299,
          "feedback": "The speed is in revolutions per minute. Convert 6,000 hours to minutes."
        }
      ],
      "tryAgain": "Count turns using minutes per hour. Apply the impact allowance to the operating load once. Use \\(C_{\\rm req}=a_f F_e(60n\\,t/10^6)^{1/3}\\)."
    },
    {
      "prompt": "A parked fixture applies 2.0 kN radial load and 2.4 kN thrust to one bearing. Its specified static rule is \\(P_0=\\max(F_r,0.6F_r+0.5F_a)\\). A static safety factor of 2.5 is required. What minimum basic static rating would meet this one check?",
      "unit": "kN",
      "answer": 6.0,
      "tolerance": 0.01,
      "hints": [
        [
          "Concept",
          "Evaluate both candidates in the static rule. A stopped bearing can still experience permanent deformation."
        ],
        [
          "Setup",
          "Find \\(P_0\\) first, then use \\(C_{0,\\rm req}=2.5P_0\\)."
        ]
      ],
      "solution": [
        "The weighted load is \\(0.6(2.0)+0.5(2.4)=2.4\\,\\mathrm{kN}\\), larger than the radial floor of 2.0 kN.",
        "Multiply the larger load by the required factor, \\(2.5(2.4)=6.0\\,\\mathrm{kN}\\).",
        "A running-life check would need separate dynamic factors and a speed and duty specification."
      ],
      "feedback": "The 6.0 kN requirement is for the specified static case.",
      "mistakes": [
        {
          "value": 5.0,
          "feedback": "The weighted term now exceeds the radial floor."
        },
        {
          "value": 2.4,
          "feedback": "That is the equivalent static load before allowing for the required margin."
        },
        {
          "value": 11.0,
          "feedback": "Use the specified static combination. Adding radial and thrust magnitudes directly changes the model."
        }
      ],
      "tryAgain": "Evaluate both candidates in the static rule. A stopped bearing can still experience permanent deformation. Find \\(P_0\\) first, then use \\(C_{0,\\rm req}=2.5P_0\\)."
    },
    {
      "prompt": "Both bearings must survive to the overhaul. Assume independent failures and require 96% survival for the pair. One support has a predicted survival of 98%. What minimum survival percentage must the other support achieve? Give your answer to two decimal places.",
      "unit": "%",
      "answer": 97.95918367346938,
      "tolerance": 0.015,
      "hints": [
        [
          "Concept",
          "The machine reaches the overhaul only when both supports survive."
        ],
        [
          "Setup",
          "Write \\(0.98\\,R_B\\ge0.96\\). Solve for \\(R_B\\), then express it as a percentage."
        ]
      ],
      "solution": [
        "For independent survival events, \\(R_{\\rm pair}=R_A R_B\\). Divide the system target by the known survival.",
        "\\(R_B\\ge0.96/0.98=0.9795918\\ldots\\), or about 97.96%.",
        "An individual 96% target on the other end gives only 94.08% for the pair. If the bearings have a common failure cause, reassess independence."
      ],
      "feedback": "The second bearing must reach about 97.96% survival at the same overhaul interval.",
      "mistakes": [
        {
          "value": 0.9796,
          "feedback": "Convert the probability to percent."
        },
        {
          "value": 96,
          "feedback": "The known bearing can fail too. Include its chance of survival in the product."
        },
        {
          "value": 98,
          "feedback": "That rounds upward to a workable target. Give the minimum more precisely, to two decimal places."
        },
        {
          "value": 94.08,
          "feedback": "That is the resulting pair survival if the second bearing reaches only 96%."
        }
      ],
      "tryAgain": "The machine reaches the overhaul only when both supports survive. Write \\(0.98\\,R_B\\ge0.96\\). Solve for \\(R_B\\), then express it as a percentage."
    }
  ],
  "studio-40": [
    {
      "prompt": "A standard external spur pair has 24 and 60 teeth, both at module 1.5 mm. What nominal distance should separate their shafts?",
      "unit": "mm",
      "answer": 63,
      "tolerance": 0.05,
      "hints": [
        [
          "Concept",
          "Imagine replacing the gears with the two rolling pitch circles."
        ],
        [
          "Setup",
          "Use the pitch diameters to get two radii, then add them."
        ]
      ],
      "solution": [
        "\\(d_1=1.5(24)=36\\) mm and \\(d_2=1.5(60)=90\\) mm.",
        "\\(a=(36+90)/2=63\\) mm. The tips extend beyond the pitch circles."
      ],
      "feedback": "The housing should locate the shafts from the pitch diameters.",
      "mistakes": [
        {
          "value": 126,
          "feedback": "That adds the diameters. Each gear contributes one radius."
        },
        {
          "value": 66,
          "feedback": "Subtract the two addenda from your result."
        },
        {
          "value": 27,
          "feedback": "A radius difference applies to an internal mesh."
        }
      ],
      "tryAgain": "Imagine replacing the gears with the two rolling pitch circles. Use the pitch diameters to get two radii, then add them."
    },
    {
      "prompt": "Use standard full-depth teeth for the same pair. The pitch diameters are 36 and 90 mm, the module is 1.5 mm, and the shaft spacing is 63 mm. What overall span do the two outside circles occupy on the line through the centers? Ignore housing clearance.",
      "unit": "mm",
      "answer": 129,
      "tolerance": 0.05,
      "hints": [
        [
          "Concept",
          "Sketch the left edge, two centers and right edge."
        ],
        [
          "Setup",
          "Add one outside radius, the center distance and the other outside radius."
        ]
      ],
      "solution": [
        "\\(r_{o1}=18+1.5=19.5\\) mm and \\(r_{o2}=45+1.5=46.5\\) mm.",
        "The span is \\(19.5+63+46.5=129\\) mm. A housing must also allow running clearance."
      ],
      "feedback": "Each outer edge lies one module beyond its pitch circle.",
      "mistakes": [
        {
          "value": 126,
          "feedback": "The two outer tips project beyond their pitch circles."
        },
        {
          "value": 132,
          "feedback": "Adding the outside diameters counts the overlap between tip circles twice."
        },
        {
          "value": 63,
          "feedback": "The shafts sit inside the envelope."
        }
      ],
      "tryAgain": "Sketch the left edge, two centers and right edge. Add one outside radius, the center distance and the other outside radius."
    },
    {
      "prompt": "A gear at module 2 mm and pressure angle 20° needs a standard spur mate. Which specification passes the first two compatibility checks?",
      "answer": 2,
      "options": [
        {
          "label": "12 teeth per inch at 20°",
          "feedback": "The matching value is 25.4/2 = 12.7 teeth per inch."
        },
        {
          "label": "Module 2 mm at 25°",
          "feedback": "The pitch matches, but the tooth angle differs."
        },
        {
          "label": "Module 2 mm at 20°",
          "feedback": "The spacing and pressure angle match. Check the rest of the tooth system and installation before accepting it."
        }
      ],
      "hints": [
        [
          "Concept",
          "Convert diametral pitch and module using consistent units."
        ],
        [
          "Setup",
          "Look at tooth spacing and pressure angle separately."
        ]
      ],
      "solution": [
        "For \\(m=2\\) mm, \\(P=25.4/2=12.7\\) teeth per inch.",
        "The pressure angle must also match for the standard pair in this exercise."
      ]
    },
    {
      "prompt": "A 2 to 1 reduction drives a spindle at 30 rad/s and delivers 18 N·m of torque. Gearbox efficiency is 90%. Find the required input torque magnitude.",
      "unit": "N·m",
      "answer": 10,
      "tolerance": 0.02,
      "hints": [
        [
          "Concept",
          "Input and output shafts have different speeds. The gearbox dissipates some power."
        ],
        [
          "Setup",
          "Find the output power. Divide by efficiency, then by input angular speed."
        ]
      ],
      "solution": [
        "\\(P_{\\rm out}=18(30)=540\\) W and \\(P_{\\rm in}=540/0.90=600\\) W.",
        "The input speed is \\(2(30)=60\\) rad/s. The required input torque is \\(600/60=10\\) N·m."
      ],
      "feedback": "The input torque exceeds the lossless value of 9 N·m.",
      "mistakes": [
        {
          "value": 9,
          "feedback": "This would work in a lossless gearbox."
        },
        {
          "value": 8.1,
          "feedback": "Losses increase the required mechanical input."
        },
        {
          "value": 20,
          "feedback": "The input shaft turns twice as fast as the output."
        }
      ],
      "tryAgain": "Input and output shafts have different speeds. The gearbox dissipates some power. Find the output power. Divide by efficiency, then by input angular speed."
    }
  ],
  "studio-41": [
    {
      "prompt": "A pair of external involute spur gears runs on slightly wider centers than intended. The gears still have continuous contact. What changes when the shaft spacing increases and both tooth profiles stay the same?",
      "answer": 1,
      "options": [
        {
          "label": "The ratio magnitude increases because the two working pitch radii grow.",
          "feedback": "Both working pitch radii grow in the same proportion. Their ratio stays fixed."
        },
        {
          "label": "The pressure angle rises, the speed ratio stays fixed and the contact path shortens.",
          "feedback": "The base circles are unchanged. A larger spacing reduces the cosine of the operating pressure angle and uses up more of the available tip reach."
        },
        {
          "label": "Pressure angle falls and contact length grows.",
          "feedback": "The sum of the base radii stays fixed. Dividing by a larger spacing gives a smaller cosine."
        },
        {
          "label": "The speed ratio changes sign.",
          "feedback": "External contact still makes the two shafts turn in opposite directions."
        }
      ],
      "hints": [
        [
          "Concept",
          "Identify which two circles are built into the tooth profiles and which two circles depend on installation."
        ],
        [
          "Setup",
          "Use \\(\\cos\\phi_w=(r_{b1}+r_{b2})/a\\) and \\(L=u_1+u_2-\\sqrt{a^2-(r_{b1}+r_{b2})^2}\\)."
        ]
      ],
      "solution": [
        "The base radii and tip reaches are unchanged. Increasing \\(a\\) decreases the cosine and increases \\(\\phi_w\\).",
        "The span between tangency points grows. Less of the two tip reaches overlaps.",
        "The signed speed ratio still equals \\(-N_1/N_2\\) for the external mesh."
      ]
    },
    {
      "prompt": "Standard, unshifted 20° full-depth spur gears must give exactly a four-to-one reduction. Use \\(G=4,\\ k=1,\\ s=(1+2G)\\sin^2\\phi\\). Find the smallest whole pinion count for the ideal mating pair only. Check rack generation separately afterward.",
      "unit": "teeth",
      "answer": 16,
      "tolerance": 0.01,
      "hints": [
        [
          "Concept",
          "This is the finite gear-pair limit. Round the calculated minimum upward."
        ],
        [
          "Setup",
          "Use \\(N_{\\rm pinion}\\ge2k(G+\\sqrt{G^2+s})/s\\). Use degrees for the sine."
        ]
      ],
      "solution": [
        "\\(s=9\\sin^220^\\circ\\approx1.0528\\). The limiting count is \\(2(4+\\sqrt{16+s})/s\\approx15.444\\).",
        "Choose 16 teeth for the pinion and 64 for its mate. Fifteen falls below the limit.",
        "Standard unshifted rack generation gives \\(2/\\sin^220^\\circ\\approx17.10\\). If that limit applies, choose at least 18 teeth and revisit the gear count."
      ],
      "feedback": "Sixteen teeth clears the ideal mating-pair limit only.",
      "mistakes": [
        {
          "value": 15,
          "feedback": "The fractional limit exceeds fifteen. Round upward."
        },
        {
          "value": 18,
          "feedback": "That is the separate standard rack limit. Apply the finite pair expression first."
        },
        {
          "value": 64,
          "feedback": "That is the larger gear. Enter the pinion count."
        },
        {
          "value": 15.444,
          "feedback": "The pinion must complete a full revolution with a whole number of teeth."
        }
      ],
      "tryAgain": "This is the finite gear-pair limit. Round the calculated minimum upward. Use \\(N_{\\rm pinion}\\ge2k(G+\\sqrt{G^2+s})/s\\). Use degrees for the sine."
    },
    {
      "prompt": "Gear 1 has 24 teeth and runs at −750 rpm. It drives a 60 tooth gear 2 externally. Gear 3 has 20 teeth and is locked to the shaft of gear 2. It drives an 80 tooth internal ring with a fixed center. Find the signed speed of the ring, counterclockwise positive.",
      "unit": "rpm",
      "answer": 75,
      "tolerance": 0.05,
      "hints": [
        [
          "Concept",
          "Mark the sign at each contact. Crossing a rigid shaft preserves the angular speed."
        ],
        [
          "Setup",
          "Use \\(n_2=-(24/60)n_1,\\ n_3=n_2,\\ n_4=+(20/80)n_3\\)."
        ]
      ],
      "solution": [
        "The first contact gives \\(n_2=-(24/60)(-750)=+300\\) rpm. Gear 3 also turns at +300 rpm.",
        "The internal contact preserves direction, giving \\(n_4=+(20/80)(300)=+75\\) rpm.",
        "The 60 tooth and 20 tooth counts belong to different gears. They share angular speed but have different pitch radii."
      ],
      "feedback": "The ring turns counterclockwise at 75 rpm.",
      "mistakes": [
        {
          "value": -75,
          "feedback": "Only the external contact reverses the sign."
        },
        {
          "value": 225,
          "feedback": "The two middle gears are locked to each other. Their different tooth counts cannot cancel as an idler."
        },
        {
          "value": 300,
          "feedback": "This is the intermediate shaft speed. Include the internal mesh."
        },
        {
          "value": 1200,
          "feedback": "Use the driving gear count over the driven count at the internal mesh."
        }
      ],
      "tryAgain": "Mark the sign at each contact. Crossing a rigid shaft preserves the angular speed. Use \\(n_2=-(24/60)n_1,\\ n_3=n_2,\\ n_4=+(20/80)n_3\\)."
    },
    {
      "prompt": "A simple planetary gear train has a 24 tooth sun, 24 tooth planet and 72 tooth internal ring. The ring is held fixed. The sun turns at −480 rpm. What is the signed carrier speed, counterclockwise positive?",
      "unit": "rpm",
      "answer": -120,
      "tolerance": 0.05,
      "hints": [
        [
          "Concept",
          "Imagine the camera turning with the carrier. The fixed ring then appears to turn opposite to the carrier."
        ],
        [
          "Setup",
          "Use \\((n_R-n_C)/(n_S-n_C)=-N_S/N_R\\). Both numerator and denominator are speeds relative to the same carrier."
        ]
      ],
      "solution": [
        "Insert the stationary ring and the signed sun speed. \\((0-n_C)/(-480-n_C)=-24/72=-1/3\\).",
        "Cross multiply to get \\(-3n_C=480+n_C\\). Thus \\(n_C=-120\\) rpm.",
        "In the carrier view the ring turns at +120 rpm and the sun at −360 rpm. The relative ratio is \\(-1/3\\) as required."
      ],
      "feedback": "The carrier runs clockwise at 120 rpm.",
      "mistakes": [
        {
          "value": 120,
          "feedback": "A fixed ring makes this carrier follow the sun. Keep the negative sign on the sun speed."
        },
        {
          "value": 160,
          "feedback": "The fixed-centers mesh ratio describes relative speeds. Subtract the carrier speed from both ground speeds."
        },
        {
          "value": 0,
          "feedback": "The ring is locked. The carrier can move."
        }
      ],
      "tryAgain": "Imagine the camera turning with the carrier. The fixed ring then appears to turn opposite to the carrier. Use \\((n_R-n_C)/(n_S-n_C)=-N_S/N_R\\). Both numerator and denominator are speeds relative to the same carrier."
    }
  ],
  "studio-42": [
    {
      "prompt": "A standard spur gear has a 100 mm pitch diameter and receives a 24 N·m torque. What tangential tooth force balances the torque?",
      "unit": "N",
      "answer": 480,
      "tolerance": 0.15,
      "hints": [
        [
          "Concept",
          "Only the tangential part turns the gear."
        ],
        [
          "Setup",
          "Measure the moment arm from the center to the pitch circle."
        ]
      ],
      "solution": [
        "\\(r=100/2=50\\) mm or \\(0.050\\) m.",
        "\\(W_t=T/r=24/0.050=480\\) N."
      ],
      "feedback": "The pitch radius supplies the torque arm.",
      "mistakes": [
        {
          "value": 240,
          "feedback": "You used the whole diameter as the lever arm."
        },
        {
          "value": 0.48,
          "feedback": "Convert the radius to meters if torque is in N·m."
        }
      ],
      "tryAgain": "Only the tangential part turns the gear. Measure the moment arm from the center to the pitch circle."
    },
    {
      "prompt": "With the tangential load held at 480 N, the new pair uses a 25° pressure angle. Find the separating force.",
      "unit": "N",
      "answer": 223.83,
      "tolerance": 0.3,
      "hints": [
        [
          "Concept",
          "The pressure angle starts at the tangent."
        ],
        [
          "Setup",
          "The radial force lies opposite that angle."
        ]
      ],
      "solution": [
        "\\(\\tan\\phi=W_r/W_t\\).",
        "\\(W_r=480\\tan25^\\circ=223.8\\) N. This component loads the shaft even though its torque about the shaft is zero."
      ],
      "feedback": "The larger angle increases the separating force.",
      "mistakes": [
        {
          "value": 174.7,
          "feedback": "The new pair uses 25°, not 20°."
        },
        {
          "value": 529.62,
          "feedback": "That is the magnitude along the common normal."
        }
      ],
      "tryAgain": "The pressure angle starts at the tangent. The radial force lies opposite that angle."
    },
    {
      "prompt": "A clockwise idler has an upward mesh force on its left edge. The three centers are in a horizontal line. At steady speed, with no torque from the shaft, which direction does the other tangential force on the idler point?",
      "answer": 2,
      "options": [
        {
          "label": "Down at the right edge",
          "feedback": "Both forces would create clockwise moments."
        },
        {
          "label": "Toward the center",
          "feedback": "That direction produces no balancing torque."
        },
        {
          "label": "Up at the right edge",
          "feedback": "Upward forces at opposite sides create opposing torques."
        }
      ],
      "hints": [
        [
          "Concept",
          "Isolate the middle gear. Work about the gear axis first."
        ],
        [
          "Setup",
          "The left contact drives clockwise. Choose the right arrow to oppose that rotation."
        ]
      ],
      "solution": [
        "The right force must give a counterclockwise moment. Its point of application lies to the right, so it must act upward.",
        "The shaft supplies a downward reaction to balance both upward forces."
      ]
    },
    {
      "prompt": "Two equal 480 N tangential forces push up on a centered idler. Its horizontal forces cancel. The shaft bearings are 120 mm apart and the idler sits 30 mm from the left bearing. Find the magnitude of the left bearing force on the shaft.",
      "unit": "N",
      "answer": 720,
      "tolerance": 0.2,
      "hints": [
        [
          "Concept",
          "Transfer the net load from gear to shaft. Then isolate the shaft."
        ],
        [
          "Setup",
          "Take moments about the right bearing to eliminate its reaction."
        ]
      ],
      "solution": [
        "The gear pushes up with \\(480+480=960\\) N.",
        "The left bearing pushes down. Its arm is 120 mm and the gear arm is \\(120-30=90\\) mm.",
        "\\(A_y=960(90/120)=720\\) N. The other 240 N comes from the right bearing."
      ],
      "feedback": "The nearer bearing takes the larger share.",
      "mistakes": [
        {
          "value": 240,
          "feedback": "That is the right bearing force."
        },
        {
          "value": 480,
          "feedback": "The force lies away from the midpoint."
        },
        {
          "value": 360,
          "feedback": "Both contacts load the shaft."
        }
      ],
      "tryAgain": "Transfer the net load from gear to shaft. Then isolate the shaft. Take moments about the right bearing to eliminate its reaction."
    }
  ],
  "studio-43": [
    {
      "prompt": "A straight spur tooth has a 16 mm face width, module 2.5 mm and Lewis form factor 0.350. The tangential load is 560 N. Find the nominal static bending stress.",
      "unit": "MPa",
      "answer": 40,
      "tolerance": 0.08,
      "hints": [
        [
          "Concept",
          "The form factor represents tooth geometry. The force acts tangentially."
        ],
        [
          "Setup",
          "Use \\(W_t/(FmY)\\) in millimeters and newtons."
        ]
      ],
      "solution": [
        "\\(FmY=16(2.5)(0.350)=14\\) mm².",
        "\\(560/14=40\\) MPa. Both lengths have to appear in the denominator."
      ],
      "feedback": "This is the simplified single-tooth estimate before motion effects.",
      "mistakes": [
        {
          "value": 14,
          "feedback": "This is the effective area in the denominator."
        },
        {
          "value": 100,
          "feedback": "Include the module."
        }
      ],
      "tryAgain": "The form factor represents tooth geometry. The force acts tangentially. Use \\(W_t/(FmY)\\) in millimeters and newtons."
    },
    {
      "prompt": "A hobbed pair runs at a pitch-line speed of 2.25 m/s. Use the simplified metric expression Kᵥ = 1 + √V / 3.56. Find the velocity factor.",
      "unit": "",
      "answer": 1.42135,
      "tolerance": 0.002,
      "hints": [
        [
          "Concept",
          "Check that the speed uses meters per second."
        ],
        [
          "Setup",
          "Take the square root of speed only. Divide by 3.56 and then add one."
        ]
      ],
      "solution": [
        "\\(\\sqrt{2.25}=1.50\\).",
        "\\(K_v=1+1.50/3.56=1.4213\\)."
      ],
      "feedback": "This multiplier acts on the load.",
      "mistakes": [
        {
          "value": 0.4213,
          "feedback": "Include the original static load."
        },
        {
          "value": 1.632,
          "feedback": "The hobbed model uses a square root of speed."
        }
      ],
      "tryAgain": "Check that the speed uses meters per second. Take the square root of speed only. Divide by 3.56 and then add one."
    },
    {
      "prompt": "A contact formula uses the curvature of the tooth flank at the pitch point. The pitch diameter is 80 mm and the pressure angle is 20°. Which length belongs in the curvature term?",
      "answer": 0,
      "options": [
        {
          "label": "13.68 mm",
          "feedback": "The local radius equals pitch radius times the sine of the pressure angle."
        },
        {
          "label": "40 mm",
          "feedback": "This is the torque arm on the pitch circle."
        },
        {
          "label": "37.59 mm",
          "feedback": "Multiplication by cosine gives the base-circle radius."
        }
      ],
      "hints": [
        [
          "Concept",
          "Reconstruct the right triangle from the involute."
        ],
        [
          "Setup",
          "Use the side opposite the pressure angle."
        ]
      ],
      "solution": [
        "The pitch radius is \\(80/2=40\\) mm.",
        "The curvature radius is \\(40\\sin20^\\circ=13.68\\) mm."
      ]
    },
    {
      "prompt": "All other model inputs fixed, a 12 mm face carries a contact stress magnitude of 600 MPa. How wide must the working face be to bring it down to 480 MPa?",
      "unit": "mm",
      "answer": 18.75,
      "tolerance": 0.025,
      "hints": [
        [
          "Concept",
          "Width enters under a square root in the contact equation."
        ],
        [
          "Setup",
          "Square the stress ratio before multiplying by the initial width."
        ]
      ],
      "solution": [
        "\\(480/600=\\sqrt{12/F_2}\\).",
        "\\(F_2=12(600/480)^2=18.75\\) mm. Verify load distribution and clearance after changing width."
      ],
      "feedback": "The width ratio equals the square of the inverse stress ratio.",
      "mistakes": [
        {
          "value": 15,
          "feedback": "That would be the result for bending."
        },
        {
          "value": 7.68,
          "feedback": "A smaller face would increase pressure."
        }
      ],
      "tryAgain": "Width enters under a square root in the contact equation. Square the stress ratio before multiplying by the initial width."
    }
  ],
  "studio-44": [
    {
      "prompt": "A single idler transfers steady torque between two external spur gears. One marked tooth passes the two mesh points on opposite sides each turn. Which treatment matches the textbook two-way bending recommendation?",
      "answer": 2,
      "options": [
        {
          "label": "Multiply the nominal tangential load at each contact by 0.70.",
          "feedback": "That would reduce the applied load and incorrectly increase the safety margin."
        },
        {
          "label": "Keep 70% of the bending and contact strengths.",
          "feedback": "A particular flank sees one-sided contact. The reversal concerns bending at the root."
        },
        {
          "label": "Use 70% of the one-way bending strength at both idler root checks. Keep each flank check separate.",
          "feedback": "The same tooth bends in both senses. The two contacts load opposite flanks."
        },
        {
          "label": "Count the two tangential reactions together as one tooth force.",
          "feedback": "The combined reaction belongs to the shaft diagram. Each mesh transmits its own force."
        }
      ],
      "hints": [
        [
          "Concept",
          "Draw a dot on one flank of one tooth. Turn the idler halfway and follow that same dot."
        ],
        [
          "Setup",
          "Apply the multiplier to \\(S_t\\) for a root that bends in two senses. Ask whether that one flank also receives reverse pressure."
        ]
      ],
      "solution": [
        "As the tooth moves to the opposite mesh, its lever arm reverses relative to the transverse force. The other flank takes contact.",
        "Use \\(0.70S_t\\) in each idler bending check. Find a separate contact stress and strength at each flank."
      ]
    },
    {
      "prompt": "A mesh transmits 420 N tangentially. Use \\(K_o=1.10,\\ K_v=1.18,\\ K_s=1,\\ K_H=1.15,\\ K_B=1\\). The narrower working face is 18 mm, module 2 mm and \\(J=0.35\\). What root stress does the metric AGMA equation give?",
      "unit": "MPa",
      "answer": 49.7566666667,
      "tolerance": 0.06,
      "hints": [
        [
          "Concept",
          "Apply the four common multipliers once before using the bending geometry factor."
        ],
        [
          "Setup",
          "Use \\(\\sigma_b=W_t K_o K_v K_s K_H K_B/(bmJ)\\). The denominator has units of square millimeters."
        ]
      ],
      "solution": [
        "Adjusted load \\(=420(1.10)(1.18)(1)(1.15)=626.934\\) N.",
        "The denominator is \\(18(2)(0.35)=12.6\\) mm². The bending stress is \\(626.934/12.6=49.76\\) MPa."
      ],
      "feedback": "The result uses one face, one transmitted component and one set of load factors.",
      "mistakes": [
        {
          "value": 33.33,
          "feedback": "That uses only the nominal load."
        },
        {
          "value": 43.27,
          "feedback": "Include the distribution factor as well."
        },
        {
          "value": 626.934,
          "feedback": "That is the adjusted force before dividing by the bending denominator."
        }
      ],
      "tryAgain": "Apply the four common multipliers once before using the bending geometry factor. Use \\(\\sigma_b=W_t K_o K_v K_s K_H K_B/(bmJ)\\). The denominator has units of square millimeters."
    },
    {
      "prompt": "A supplier gives 240 MPa for one-way bending with the specified reliability already included. An idler has \\(Y_N=0.95,\\ K_T=1\\) and a calculated root stress of 80 MPa. Find its bending stress safety factor.",
      "unit": "",
      "answer": 1.995,
      "tolerance": 0.006,
      "hints": [
        [
          "Concept",
          "Identify which corrections are still missing from the supplier value."
        ],
        [
          "Setup",
          "Use \\(S_F=0.70\\bar S_tY_N/(K_T\\sigma_b)\\)."
        ]
      ],
      "solution": [
        "The available root strength is \\(0.70(240)(0.95)=159.6\\) MPa.",
        "The stress margin is \\(159.6/80=1.995\\). The stated reliability is included once."
      ],
      "feedback": "The bending margin is about two.",
      "mistakes": [
        {
          "value": 2.85,
          "feedback": "That omits the two-way bending correction."
        },
        {
          "value": 1.596,
          "feedback": "Dividing by 1.25 would repeat a reliability correction already included."
        },
        {
          "value": 2.1,
          "feedback": "Include the cycle factor as well as reversal."
        }
      ],
      "tryAgain": "Identify which corrections are still missing from the supplier value. Use \\(S_F=0.70\\bar S_tY_N/(K_T\\sigma_b)\\)."
    },
    {
      "prompt": "A 24 mm trial face gives \\(S_F=2.40\\) and \\(S_H=1.40\\). Both stress factors must reach at least 1.75. Hold the distribution and all other factors fixed for a first estimate. What minimum common width does the estimate require?",
      "unit": "mm",
      "answer": 37.5,
      "tolerance": 0.04,
      "hints": [
        [
          "Concept",
          "One margin grows with width. The other grows with its square root."
        ],
        [
          "Setup",
          "Take the larger of \\(24(1.75/2.40)\\) and \\(24(1.75/1.40)^2\\)."
        ]
      ],
      "solution": [
        "Bending requires 17.5 mm. Contact requires \\(24(1.25)^2=37.5\\) mm.",
        "The surface controls. A design decision also requires recalculating the distribution factor at the selected stock width."
      ],
      "feedback": "The estimate is 37.5 mm before distribution is updated.",
      "mistakes": [
        {
          "value": 30,
          "feedback": "That scales contact margin linearly. Square the ratio."
        },
        {
          "value": 17.5,
          "feedback": "That is the bending-only threshold."
        },
        {
          "value": 24,
          "feedback": "The trial misses the required surface margin."
        }
      ],
      "tryAgain": "One margin grows with width. The other grows with its square root. Take the larger of \\(24(1.75/2.40)\\) and \\(24(1.75/1.40)^2\\)."
    }
  ],
  "studio-45": [
    {
      "prompt": "A supplier describes the teeth as hobbed. At the operating speed your process estimate gives a dynamic factor of 1.28. The legacy quality equation predicts 1.33 for Q = 4, 1.29 for Q = 5 and 1.24 for Q = 6. Which conclusion follows?",
      "answer": 2,
      "options": [
        {
          "label": "Hobbing guarantees Q = 5.",
          "feedback": "A cutting process alone cannot certify the actual tooth errors."
        },
        {
          "label": "Multiply 1.28 by 1.29 for a conservative calculation.",
          "feedback": "Both estimates model dynamics. Their product would double count that effect."
        },
        {
          "label": "Use Q = 5 as the closest estimate at this speed and verify the supplier specification.",
          "feedback": "The gap is 0.01. Treat the match as an estimate until accuracy is verified."
        },
        {
          "label": "Select Q = 6 because it gives the smallest stress.",
          "feedback": "The desired result cannot establish the tooth accuracy."
        }
      ],
      "hints": [
        [
          "Concept",
          "Hold the pitch speed fixed and compare how closely each prediction matches the process estimate."
        ],
        [
          "Setup",
          "Find the smallest absolute difference. Separate the engineering estimate from what the supplier certifies."
        ]
      ],
      "solution": [
        "The three gaps are 0.05, 0.01 and 0.04, respectively. Select the quality number five estimate here.",
        "Use one dynamic multiplier. Verify the accuracy system and the measured quality before purchasing."
      ]
    },
    {
      "prompt": "Match a supplier that gives 200 MPa in bending and 720 MPa in contact with reliability already included. The reliability divisor is 1.25. For through-hardened Grade 1 use \\(S_t=0.533 HB+88.3\\) and \\(S_c=2.22 HB+200\\) in MPa before that correction. What minimum whole Brinell number meets both?",
      "unit": "HB",
      "answer": 316,
      "tolerance": 0.01,
      "hints": [
        [
          "Concept",
          "Restore the two base strengths first. Solve both lines for hardness and round the larger lower bound upward."
        ],
        [
          "Setup",
          "Compare \\([1.25(200)-88.3]/0.533\\) and \\([1.25(720)-200]/2.22\\)."
        ]
      ],
      "solution": [
        "The base requirements are 250 MPa in bending and 900 MPa in contact.",
        "The two lower bounds are \\(303.38\\) and \\(315.32\\). Contact controls. Specify at least 316 HB within the applicable grade and material range."
      ],
      "feedback": "A minimum of 316 HB satisfies both base-strength inequalities.",
      "mistakes": [
        {
          "value": 304,
          "feedback": "That is the rounded bending-only lower bound."
        },
        {
          "value": 315,
          "feedback": "Rounding down misses the required contact strength."
        },
        {
          "value": 235,
          "feedback": "Recover the base strengths by multiplying by 1.25 before inverting the lines."
        }
      ],
      "tryAgain": "Restore the two base strengths first. Solve both lines for hardness and round the larger lower bound upward. Compare \\([1.25(200)-88.3]/0.533\\) and \\([1.25(720)-200]/2.22\\)."
    },
    {
      "prompt": "Two flat working faces of widths 24 and 22 mm have their midplanes offset axially by 3 mm. Ignore edge relief and assume uniform contact on the common strip. How much effective face width is available?",
      "unit": "mm",
      "answer": 20,
      "tolerance": 0.04,
      "hints": [
        [
          "Concept",
          "Give the center of the wider face coordinate zero. Mark both ends of each face."
        ],
        [
          "Setup",
          "The first face spans \\([-12,12]\\) mm. The other has half-width 11 mm centered at +3 mm. Find their intersection."
        ]
      ],
      "solution": [
        "The second face spans \\([3-11,3+11]=[-8,14]\\) mm.",
        "The common strip is \\([-8,12]\\) mm, so the working width is \\(12-(-8)=20\\) mm.",
        "Update the distribution and check edge loading if the offset is important to the real installation."
      ],
      "feedback": "The effective overlapping strip is 20 mm wide.",
      "mistakes": [
        {
          "value": 22,
          "feedback": "Using the narrower face assumes it lies entirely inside the other face."
        },
        {
          "value": 19,
          "feedback": "Subtracting the full offset from the narrower width misses the initial 1 mm overhang on each side."
        },
        {
          "value": 24,
          "feedback": "The narrower gear cannot carry contact over 24 mm."
        }
      ],
      "tryAgain": "Give the center of the wider face coordinate zero. Mark both ends of each face. The first face spans \\([-12,12]\\) mm. The other has half-width 11 mm centered at +3 mm. Find their intersection."
    },
    {
      "prompt": "A steady-load gear set has contact factor \\(S_H=1.80\\) at \\(K_o=1\\). A torque survey leads you to use \\(K_o=1.21\\). With all other factors and strengths unchanged, what is the revised contact stress safety factor?",
      "unit": "",
      "answer": 1.6363636363636362,
      "tolerance": 0.005,
      "hints": [
        [
          "Concept",
          "The overload factor multiplies load inside the square root for contact stress."
        ],
        [
          "Setup",
          "Use \\(S_{H,\\rm new}=S_{H,\\rm old}\\sqrt{K_{o,\\rm old}/K_{o,\\rm new}}\\)."
        ]
      ],
      "solution": [
        "The contact stress increases by \\(\\sqrt{1.21}=1.10\\).",
        "Strength is unchanged, so \\(S_{H,\\rm new}=1.80/1.10\\approx1.636\\). It would miss a target of 1.70."
      ],
      "feedback": "The updated contact factor is about 1.636.",
      "mistakes": [
        {
          "value": 1.488,
          "feedback": "A linear reduction applies to the root factor. Contact uses a square root."
        },
        {
          "value": 1.98,
          "feedback": "Greater load increases stress. The available strength divided by stress must decrease."
        },
        {
          "value": 1.8,
          "feedback": "The torque survey changed the local load estimate."
        }
      ],
      "tryAgain": "The overload factor multiplies load inside the square root for contact stress. Use \\(S_{H,\\rm new}=S_{H,\\rm old}\\sqrt{K_{o,\\rm old}/K_{o,\\rm new}}\\)."
    }
  ],
  "studio-46": [
    {
      "prompt": "Two bearing bores have maximum diameters 52.030 and 47.025 mm. The smallest possible distance between their centers is 55.98 mm. How much material remains between them in the tightest case?",
      "unit": "mm",
      "answer": 6.4525,
      "tolerance": 0.005,
      "hints": [
        [
          "Concept",
          "Walk straight from center to center and identify the metal between the two holes."
        ],
        [
          "Setup",
          "Subtract one radius of each bore from the center spacing."
        ]
      ],
      "solution": [
        "\\(w=55.98-52.030/2-47.025/2=6.4525\\) mm.",
        "This checks geometry. The ligament still needs a stress and stiffness check."
      ],
      "feedback": "You used the two largest permitted holes and the smallest separation.",
      "mistakes": [
        {
          "value": 6.5,
          "feedback": "That would use nominal dimensions."
        },
        {
          "value": -43.075,
          "feedback": "Use one radius per hole."
        }
      ],
      "tryAgain": "Walk straight from center to center and identify the metal between the two holes. Subtract one radius of each bore from the center spacing."
    },
    {
      "prompt": "A bearing plate is ordered at 18.0 ± 0.10 mm thickness. The deepest permitted bearing seat is 15.07 mm. What is the minimum remaining axial shoulder thickness?",
      "unit": "mm",
      "answer": 2.83,
      "tolerance": 0.005,
      "hints": [
        [
          "Concept",
          "Start with the thinnest acceptable blank."
        ],
        [
          "Setup",
          "Subtract the deepest permitted recess from that thickness."
        ]
      ],
      "solution": [
        "\\(T_{\\min}=18.00-0.10=17.90\\) mm.",
        "\\(t_{\\min}=17.90-15.07=2.83\\) mm. Compare with the structural and machining requirements."
      ],
      "feedback": "These two limits leave the smallest residual.",
      "mistakes": [
        {
          "value": 2.93,
          "feedback": "Include the plate thickness tolerance."
        },
        {
          "value": 3.03,
          "feedback": "Use the thin limit on the plate."
        }
      ],
      "tryAgain": "Start with the thinnest acceptable blank. Subtract the deepest permitted recess from that thickness."
    },
    {
      "prompt": "A bearing outside diameter ranges from 39.989 to 40.000 mm. The housing bore ranges from 40.000 to 40.025 mm. What can be concluded about free sliding?",
      "answer": 1,
      "options": [
        {
          "label": "A 0.011 mm minimum clearance guarantees sliding.",
          "feedback": "That uses the smallest bearing. Use the largest ring for minimum gap."
        },
        {
          "label": "Minimum diametral clearance is zero. Verify the running fit before depending on sliding.",
          "feedback": "The smallest hole and largest ring meet at 40.000 mm."
        },
        {
          "label": "Every assembly has interference.",
          "feedback": "Even the largest ring is no larger than the smallest cold bore."
        }
      ],
      "hints": [
        [
          "Concept",
          "Compare the closest limits first."
        ],
        [
          "Setup",
          "Free movement can also be affected by temperature and housing distortion."
        ]
      ],
      "solution": [
        "\\(C_{\\min}=40.000-40.000=0\\) mm and \\(C_{\\max}=40.025-39.989=0.036\\) mm.",
        "Select a controlled floating interface and provide travel."
      ]
    },
    {
      "prompt": "A ball bearing must run twice as fast for the same hours and reliability. Its equivalent load, shock factor and operating conditions stay fixed. What factor multiplies the required dynamic load rating?",
      "unit": "",
      "answer": 1.2599210498948732,
      "tolerance": 0.005,
      "hints": [
        [
          "Concept",
          "Doubling speed doubles the number of revolutions."
        ],
        [
          "Setup",
          "Use the cube root in the ball bearing rating equation."
        ]
      ],
      "solution": [
        "\\(C_{10,2}/C_{10,1}=(L_2/L_1)^{1/3}=2^{1/3}=1.260\\).",
        "Verify the actual operating speed against the supplier limit separately."
      ],
      "feedback": "The required rating rises about 26%.",
      "mistakes": [
        {
          "value": 2,
          "feedback": "That is the life ratio."
        },
        {
          "value": 1,
          "feedback": "The duration stayed fixed but the bearing now makes more turns."
        }
      ],
      "tryAgain": "Doubling speed doubles the number of revolutions. Use the cube root in the ball bearing rating equation."
    }
  ],
  "studio-47": [
    {
      "prompt": "An M8 × 1.00 screw replaces an M8 × 1.25 screw. The fine row lists a tensile area of 39.2 mm² and a minor area of 36.0 mm². Which area converts the proof stress to a proof load?",
      "answer": 2,
      "options": [
        {
          "label": "36.0 mm²",
          "feedback": "That circle fits the minor diameter. Use the specified tensile area."
        },
        {
          "label": "36.6 mm²",
          "feedback": "That value belongs to the coarse pitch."
        },
        {
          "label": "39.2 mm²",
          "feedback": "Both the pitch and the area column match the new screw."
        },
        {
          "label": "50.27 mm²",
          "feedback": "That is the smooth shank area."
        }
      ],
      "hints": [
        [
          "Concept",
          "Read the pitch as well as the diameter."
        ],
        [
          "Setup",
          "Use \\(F_p=A_t S_p\\)."
        ]
      ],
      "solution": [
        "Choose the M8 row with 1.00 mm pitch. Read the tensile area, 39.2 mm².",
        "Changing pitch also requires checking the mating threads."
      ]
    },
    {
      "prompt": "A through bolt clamps 8 mm and 13 mm plates. Two washers each measure 2 mm. The bolt is 35 mm long with 22 mm threaded from the tip. How much of the grip is threaded?",
      "unit": "mm",
      "answer": 12,
      "tolerance": 0.02,
      "hints": [
        [
          "Concept",
          "The head and nut sit outside the grip."
        ],
        [
          "Setup",
          "Calculate the grip and subtract the smooth length \\(L-L_T\\)."
        ]
      ],
      "solution": [
        "\\(\\ell=8+13+2(2)=25\\) mm. The smooth part measures \\(35-22=13\\) mm.",
        "\\(\\ell_t=25-13=12\\) mm. The remaining 10 mm of thread lies beyond the clamped stack."
      ],
      "feedback": "Only twelve millimeters of thread lie between the bearing faces.",
      "mistakes": [
        {
          "value": 22,
          "feedback": "This includes thread outside the grip."
        },
        {
          "value": 8,
          "feedback": "Include both washers."
        },
        {
          "value": 13,
          "feedback": "That is the smooth length."
        }
      ],
      "tryAgain": "The head and nut sit outside the grip. Calculate the grip and subtract the smooth length \\(L-L_T\\)."
    },
    {
      "prompt": "A tapped M8 screw passes through a 9 mm cover and a 2 mm washer into a 6 mm thick threaded part. For the stretch model, what effective grip should you use?",
      "unit": "mm",
      "answer": 14,
      "tolerance": 0.02,
      "hints": [
        [
          "Concept",
          "Use half the smaller of the nominal diameter and the tapped member thickness."
        ],
        [
          "Setup",
          "\\(\\ell=h+\\tfrac12\\min(d,t_2)\\)."
        ]
      ],
      "solution": [
        "\\(h=9+2=11\\) mm. The threaded part is thinner than the 8 mm screw diameter.",
        "The effective grip is \\(11+6/2=14\\) mm. Check thread engagement separately."
      ],
      "feedback": "Only 3 mm of the tapped part enters this grip estimate.",
      "mistakes": [
        {
          "value": 15,
          "feedback": "Six is smaller than eight."
        },
        {
          "value": 17,
          "feedback": "Only half the thinner dimension enters the model."
        },
        {
          "value": 11,
          "feedback": "Add the modeled depth of load transfer."
        }
      ],
      "tryAgain": "Use half the smaller of the nominal diameter and the tapped member thickness. \\(\\ell=h+\\tfrac12\\min(d,t_2)\\)."
    },
    {
      "prompt": "A fine-thread bolt has a tensile area of 39.2 mm² and minimum proof stress of 380 MPa. What is its proof load in kilonewtons?",
      "unit": "kN",
      "answer": 14.896000000000003,
      "tolerance": 0.01,
      "hints": [
        [
          "Concept",
          "Stress times area gives a force."
        ],
        [
          "Setup",
          "One MPa equals one N/mm². Convert the resulting newtons to kilonewtons."
        ]
      ],
      "solution": [
        "\\(F_p=39.2(380)=14{,}896\\) N.",
        "\\(F_p=14.896\\) kN. A preload choice is a separate decision."
      ],
      "feedback": "The proof load increases in proportion to tensile area at fixed proof stress.",
      "mistakes": [
        {
          "value": 14896,
          "feedback": "Convert newtons to kilonewtons."
        },
        {
          "value": 13.908,
          "feedback": "That uses the coarse thread area of 36.6 mm²."
        }
      ],
      "tryAgain": "Stress times area gives a force. One MPa equals one N/mm². Convert the resulting newtons to kilonewtons."
    }
  ],
  "studio-48": [
    {
      "prompt": "A bolt has a 400 kN/mm smooth section and a 600 kN/mm threaded section inside the grip. What is the bolt rate?",
      "unit": "kN/mm",
      "answer": 240.0,
      "tolerance": 0.1,
      "hints": [
        [
          "Concept",
          "The same force passes through both sections."
        ],
        [
          "Setup",
          "Add the two compliances and invert their sum."
        ]
      ],
      "solution": [
        "\\(k_b=(1/400+1/600)^{-1}=240\\) kN/mm.",
        "The bolt is more flexible than either part alone."
      ],
      "feedback": "The same force produces both extensions, which add.",
      "mistakes": [
        {
          "value": 1000,
          "feedback": "Rates add when both springs span the same displacement."
        },
        {
          "value": 500,
          "feedback": "An arithmetic average overlooks one of the two extensions."
        },
        {
          "value": 400,
          "feedback": "The threaded region also stretches."
        }
      ],
      "tryAgain": "The same force passes through both sections. Add the two compliances and invert their sum."
    },
    {
      "prompt": "A steel washer and plate have a combined thickness of 4.5 mm. A pressure cone begins at 12 mm diameter and spreads at a 30° half angle. Aluminum begins before the grip midpoint. What diameter starts its cone segment?",
      "unit": "mm",
      "answer": 17.196152422706632,
      "tolerance": 0.01,
      "hints": [
        [
          "Concept",
          "The cone continues across the change in material."
        ],
        [
          "Setup",
          "Add twice the radial spread \\(t\\tan\\alpha\\) to the starting diameter."
        ]
      ],
      "solution": [
        "\\(D_{\\rm Al}=12+2(4.5)\\tan30^\\circ=17.196\\) mm.",
        "Start the next calculation at this diameter and switch to the aluminum modulus."
      ],
      "feedback": "The interface has one diameter shared by the two segments.",
      "mistakes": [
        {
          "value": 12,
          "feedback": "Retain the spread through the steel."
        },
        {
          "value": 14.598,
          "feedback": "That accounts for growth on only one side of the bore."
        }
      ],
      "tryAgain": "The cone continues across the change in material. Add twice the radial spread \\(t\\tan\\alpha\\) to the starting diameter."
    },
    {
      "prompt": "The three compression regions of another joint have individual rates of 3250, 1600 and 2900 kN/mm. Calculate the stiffness of the compressed members together.",
      "unit": "kN/mm",
      "answer": 782.7666753179341,
      "tolerance": 0.1,
      "hints": [
        [
          "Concept",
          "Do the three regions carry the same force or the same deformation?"
        ],
        [
          "Setup",
          "Use \\(1/k_m=\\sum 1/k_i\\)."
        ]
      ],
      "solution": [
        "\\(1/k_m=1/3250+1/1600+1/2900\\) mm/kN.",
        "Take the reciprocal to get \\(782.77\\) kN/mm. The complete rate is smaller than 1600 kN/mm."
      ],
      "feedback": "The softest piece contributes the largest share of the shortening.",
      "mistakes": [
        {
          "value": 7750,
          "feedback": "Those springs would all need to span the same motion."
        },
        {
          "value": 1600,
          "feedback": "Each of the other two pieces also shortens."
        }
      ],
      "tryAgain": "Do the three regions carry the same force or the same deformation? Use \\(1/k_m=\\sum 1/k_i\\)."
    },
    {
      "prompt": "The plates stay the same. A fully threaded replacement of the same material and pitch removes the smooth part inside the grip. How does the joint constant change?",
      "answer": 1,
      "options": [
        {
          "label": "It rises.",
          "feedback": "Reducing the area in the former shank region makes the bolt more compliant."
        },
        {
          "label": "It falls.",
          "feedback": "The numerator shrinks proportionally more than the denominator."
        },
        {
          "label": "It stays the same.",
          "feedback": "The unchanged plates keep the member rate fixed. The bolt rate changes."
        }
      ],
      "hints": [
        [
          "Concept",
          "Follow the change in bolt area, then the change in bolt rate."
        ],
        [
          "Setup",
          "For a fixed \\(k_m\\), write \\(C=1/(1+k_m/k_b)\\)."
        ]
      ],
      "solution": [
        "More of the grip uses the smaller tensile area. The bolt stiffness falls.",
        "That raises \\(k_m/k_b\\) and lowers \\(C\\). The proof load stays fixed for the same thread and proof strength."
      ]
    }
  ],
  "studio-49": [
    {
      "prompt": "A service cover uses a reusable fastener with 58 mm² tensile area and 600 MPa proof strength. Take 75% of proof. Find the initial tension.",
      "unit": "kN",
      "answer": 26.1,
      "tolerance": 0.01,
      "hints": [
        [
          "Concept",
          "Convert proof stress to proof force first."
        ],
        [
          "Setup",
          "\\(F_i=0.75 A_t S_p\\)."
        ]
      ],
      "solution": [
        "\\(F_p=58(600)=34{,}800\\) N.",
        "\\(F_i=0.75(34{,}800)=26{,}100\\) N, or 26.1 kN."
      ],
      "feedback": "The stack also carries 26.1 kN in compression before an external pull.",
      "mistakes": [
        {
          "value": 34.8,
          "feedback": "That is the full proof load."
        },
        {
          "value": 26100,
          "feedback": "The answer box uses kilonewtons."
        },
        {
          "value": 31.32,
          "feedback": "That fraction belongs to the permanent example."
        }
      ],
      "tryAgain": "Convert proof stress to proof force first. \\(F_i=0.75 A_t S_p\\)."
    },
    {
      "prompt": "A 10 mm nominal diameter fastener needs 26.1 kN of initial tension. The supplier gives a torque coefficient of 0.18. Estimate the tightening torque.",
      "unit": "N·m",
      "answer": 46.980000000000004,
      "tolerance": 0.02,
      "hints": [
        [
          "Concept",
          "Use the specified coefficient and the nominal diameter."
        ],
        [
          "Setup",
          "\\(T=K F_i d\\). Convert diameter to meters for N·m."
        ]
      ],
      "solution": [
        "\\(T=0.18(26{,}100)(0.010)=46.98\\) N·m.",
        "This is an estimate for the stated condition."
      ],
      "feedback": "At the same target tension a lower torque coefficient needs a smaller torque.",
      "mistakes": [
        {
          "value": 52.2,
          "feedback": "Use the supplied 0.18 instead of the sheet default."
        },
        {
          "value": 46980,
          "feedback": "The raw product is in N·mm when you use 10 mm. Divide by 1000."
        }
      ],
      "tryAgain": "Use the specified coefficient and the nominal diameter. \\(T=K F_i d\\). Convert diameter to meters for N·m."
    },
    {
      "prompt": "For a 10 mm bolt, every preload must lie between 20 and 24 kN. The coefficient can vary from 0.16 to 0.22. Which torque works for every allowed coefficient?",
      "answer": 2,
      "options": [
        {
          "label": "40 N·m",
          "feedback": "With the high coefficient this yields just 18.18 kN."
        },
        {
          "label": "44 N·m",
          "feedback": "With the low coefficient this yields 27.5 kN."
        },
        {
          "label": "No single setting",
          "feedback": "The minimum torque to reach the lower force exceeds the largest torque allowed by the upper force."
        }
      ],
      "hints": [
        [
          "Concept",
          "The largest friction factor gives the least tension at fixed torque."
        ],
        [
          "Setup",
          "Compare \\(K_{\\max}F_{\\min}d\\) and \\(K_{\\min}F_{\\max}d\\)."
        ]
      ],
      "solution": [
        "The lower torque bound is \\(0.22(20{,}000)(0.010)=44\\) N·m.",
        "The upper bound is \\(0.16(24{,}000)(0.010)=38.4\\) N·m. The intervals do not overlap."
      ]
    },
    {
      "prompt": "A bolt has stiffness 300 kN/mm. The members have stiffness 1200 kN/mm. An ideal nut advances 0.05 mm relative to the bolt after seating. What preload does the model predict?",
      "unit": "kN",
      "answer": 12.0,
      "tolerance": 0.01,
      "hints": [
        [
          "Concept",
          "Nut advance takes up both stretch and shortening."
        ],
        [
          "Setup",
          "\\(u=F_i(1/k_b+1/k_m)\\)."
        ]
      ],
      "solution": [
        "\\(F_i=0.05/(1/300+1/1200)=12\\) kN.",
        "The bolt gains 0.04 mm and the stack loses 0.01 mm, accounting for the full 0.05 mm."
      ],
      "feedback": "Here the same force produces both deformations.",
      "mistakes": [
        {
          "value": 15,
          "feedback": "The members also shorten."
        },
        {
          "value": 60,
          "feedback": "Include bolt stretch."
        },
        {
          "value": 75,
          "feedback": "Adding the rates assumes equal displacement of both parts."
        }
      ],
      "tryAgain": "Nut advance takes up both stretch and shortening. \\(u=F_i(1/k_b+1/k_m)\\)."
    }
  ],
  "studio-50": [
    {
      "prompt": "A central pull of 48 kN acts on a rigid cover held by six identical symmetrically placed bolts. Each has 12 kN initial tension and a joint constant of 0.20. Find the highest bolt tension under this steady pull.",
      "unit": "kN",
      "answer": 13.6,
      "tolerance": 0.01,
      "hints": [
        [
          "Concept",
          "Divide the outside pull among the bolt locations first."
        ],
        [
          "Setup",
          "\\(P=48/6\\) kN. Check contact before using \\(F_b=F_i+CP\\)."
        ]
      ],
      "solution": [
        "Each share is 8 kN. The first opening load is \\(12/(1-0.2)=15\\) kN per bolt.",
        "Contact remains. Each bolt carries \\(12+0.2(8)=13.6\\) kN."
      ],
      "feedback": "The bolt gains only its share of the outside load increment.",
      "mistakes": [
        {
          "value": 20,
          "feedback": "The stack recovers some of its original compression."
        },
        {
          "value": 21.6,
          "feedback": "The 48 kN pull is shared across six locations."
        },
        {
          "value": 1.6,
          "feedback": "Add the initial tension."
        }
      ],
      "tryAgain": "Divide the outside pull among the bolt locations first. \\(P=48/6\\) kN. Check contact before using \\(F_b=F_i+CP\\)."
    },
    {
      "prompt": "One bolt starts at 12 kN preload and receives an outside pull of 8 kN. With C = 0.20, what signed force acts in the members if tension is positive?",
      "unit": "kN",
      "answer": -5.6,
      "tolerance": 0.01,
      "hints": [
        [
          "Concept",
          "A compressed member has negative force."
        ],
        [
          "Setup",
          "\\(F_m=-F_i+(1-C)P\\)."
        ]
      ],
      "solution": [
        "\\(F_m=-12+0.80(8)=-5.6\\) kN.",
        "Check with the bolt tension. \\(13.6-5.6=8\\) kN."
      ],
      "feedback": "The contact magnitude is 5.6 kN and the signed force is negative.",
      "mistakes": [
        {
          "value": 5.6,
          "feedback": "The question asks for the signed member force."
        },
        {
          "value": -10.4,
          "feedback": "The member increment uses the complement of C."
        },
        {
          "value": 6.4,
          "feedback": "That is the change in member force."
        }
      ],
      "tryAgain": "A compressed member has negative force. \\(F_m=-F_i+(1-C)P\\)."
    },
    {
      "prompt": "A centered joint has 9 kN initial preload. The bolt rate is 150 kN/mm and the stack rate is 450 kN/mm. What outside pull just removes all compression?",
      "unit": "kN",
      "answer": 12.0,
      "tolerance": 0.01,
      "hints": [
        [
          "Concept",
          "Find the rate fraction carried by the stack."
        ],
        [
          "Setup",
          "\\(P_{\\rm sep}=F_i/(1-C)\\)."
        ]
      ],
      "solution": [
        "\\(C=150/(150+450)=0.25\\).",
        "Each additional kilonewton of applied pull removes 0.75 kN of compression. Nine divided by 0.75 gives 12 kN."
      ],
      "feedback": "At this point tension equals the entire applied pull.",
      "mistakes": [
        {
          "value": 36,
          "feedback": "Use the share that unloads the plates."
        },
        {
          "value": 9,
          "feedback": "The bolt stretches as the clamp unloads."
        }
      ],
      "tryAgain": "Find the rate fraction carried by the stack. \\(P_{\\rm sep}=F_i/(1-C)\\)."
    },
    {
      "prompt": "At a pull of 12 kN a simple axial joint just opens. Raise the pull to 14 kN with the bolt still elastic and the faces clear. Which pair gives bolt tension and contact magnitude?",
      "answer": 1,
      "options": [
        {
          "label": "12.5 kN and −1.5 kN",
          "feedback": "Negative contact would require adhesion."
        },
        {
          "label": "14 kN and zero",
          "feedback": "Only the bolt can carry force across the open interface."
        },
        {
          "label": "14 kN and 2 kN",
          "feedback": "The force difference here is only 12 kN."
        }
      ],
      "hints": [
        [
          "Concept",
          "Determine whether contact is still available."
        ],
        [
          "Setup",
          "Use \\(F_b-Q=P\\) with the physical constraint \\(Q\\ge0\\)."
        ]
      ],
      "solution": [
        "Above the separation pull the pressure vanishes.",
        "The contact magnitude is zero, leaving \\(F_b=P=14\\) kN."
      ]
    }
  ],
  "studio-51": [
    {
      "prompt": "A bolt starts at 8 kN tension. Its joint constant is 0.20. A 5 kN outside pull acts per bolt. Proof load is 12 kN. Find the proof factor using present total tension.",
      "unit": "",
      "answer": 1.3333333333333333,
      "tolerance": 0.005,
      "hints": [
        [
          "Concept",
          "Use the full tension including preload."
        ],
        [
          "Setup",
          "Check opening, then use \\(n_p=F_p/(F_i+CP)\\)."
        ]
      ],
      "solution": [
        "Opening starts at \\(8/0.8=10\\) kN per bolt. The 5 kN service pull stays below this.",
        "The tension is \\(8+0.20(5)=9\\) kN. The proof factor is \\(12/9=1.333\\)."
      ],
      "feedback": "This compares proof with total tension at the stated service condition.",
      "mistakes": [
        {
          "value": 4,
          "feedback": "That is the multiplier from extending the closed force law."
        },
        {
          "value": 2,
          "feedback": "This is the separation multiplier."
        },
        {
          "value": 2.4,
          "feedback": "This compares proof directly with outside pull."
        }
      ],
      "tryAgain": "Use the full tension including preload. Check opening, then use \\(n_p=F_p/(F_i+CP)\\)."
    },
    {
      "prompt": "Keep the same 8 kN preload, 0.20 joint constant and 12 kN proof load. At what outside pull does tension actually reach proof if the faces can open?",
      "unit": "kN",
      "answer": 12,
      "tolerance": 0.01,
      "hints": [
        [
          "Concept",
          "Check the order of opening and proof along the applied-load axis."
        ],
        [
          "Setup",
          "Compare \\(P_{\\rm sep}=F_i/(1-C)\\) with \\((F_p-F_i)/C\\)."
        ]
      ],
      "solution": [
        "The closed law would predict proof at 20 kN, but the joint opens at 10 kN.",
        "Once open, \\(F_b=P\\). The bolt reaches proof at 12 kN."
      ],
      "feedback": "An open contact has zero remaining compression.",
      "mistakes": [
        {
          "value": 20,
          "feedback": "The joint has opened earlier."
        },
        {
          "value": 10,
          "feedback": "This is the first loss of compression."
        },
        {
          "value": 4,
          "feedback": "This is how much bolt tension can be added."
        }
      ],
      "tryAgain": "Check the order of opening and proof along the applied-load axis. Compare \\(P_{\\rm sep}=F_i/(1-C)\\) with \\((F_p-F_i)/C\\)."
    },
    {
      "prompt": "A closed connection sees 2 to 10 kN outside pull per bolt. The joint constant is 0.25, preload is 12 kN and tensile area is 50 mm². What is the nominal alternating bolt stress?",
      "unit": "MPa",
      "answer": 20.0,
      "tolerance": 0.05,
      "hints": [
        [
          "Concept",
          "Take half the range of actual bolt force and divide by the tensile area."
        ],
        [
          "Setup",
          "\\(\\sigma_a=C(P_{\\max}-P_{\\min})/(2A_t)\\)."
        ]
      ],
      "solution": [
        "The bolt force varies from \\(12.5\\) to \\(14.5\\) kN. The force amplitude is 1 kN.",
        "\\(1000/50=20\\) MPa. The mean is 270 MPa."
      ],
      "feedback": "The preload cancels out of the range while the joint stays closed.",
      "mistakes": [
        {
          "value": 40,
          "feedback": "That is the full stress range."
        },
        {
          "value": 25,
          "feedback": "The minimum outside pull exceeds zero."
        },
        {
          "value": 80,
          "feedback": "Only a quarter of the range reaches the bolt."
        }
      ],
      "tryAgain": "Take half the range of actual bolt force and divide by the tensile area. \\(\\sigma_a=C(P_{\\max}-P_{\\min})/(2A_t)\\)."
    },
    {
      "prompt": "A gasket makes the member stack more compliant while the retained preload and bolt stiffness stay fixed. The cover stays closed over the cycle. What happens at a fixed peak pull?",
      "answer": 1,
      "options": [
        {
          "label": "Both bolt tension and clamp fall.",
          "feedback": "The bolt takes a larger fraction of the added pull."
        },
        {
          "label": "Both bolt tension and remaining clamp rise.",
          "feedback": "The bolt sees more extra tension and the stack gives up less compression."
        },
        {
          "label": "The bolt force stays fixed because preload stays fixed.",
          "feedback": "Initial force and service force differ."
        }
      ],
      "hints": [
        [
          "Concept",
          "Follow the change in the stiffness ratio first."
        ],
        [
          "Setup",
          "\\(C=k_b/(k_b+k_m)\\), \\(F_b=F_i+CP\\), and \\(Q=F_b-P\\)."
        ]
      ],
      "solution": [
        "Lower stack stiffness raises C. The present tension and the remaining clamp both increase.",
        "With the same pull range, the bolt sees a larger stress amplitude. Recheck the fatigue margin."
      ]
    }
  ],
  "studio-52": [
    {
      "prompt": "A three-start power screw has 1.5 mm pitch. A guided nut must move 18 mm. How many complete revolutions are needed?",
      "unit": "turns",
      "answer": 4,
      "tolerance": 0.01,
      "hints": [
        [
          "Concept",
          "Track a single thread for an entire turn."
        ],
        [
          "Setup",
          "The lead per revolution is the number of starts times the pitch. Divide the required motion by that lead."
        ]
      ],
      "solution": [
        "One turn advances \\(3(1.5)=4.5\\) mm.",
        "The travel requires \\(18/4.5=4\\) turns."
      ],
      "feedback": "Four turns give the required travel.",
      "mistakes": [
        {
          "value": 12,
          "feedback": "That uses the pitch alone. There are three starts."
        },
        {
          "value": 4.5,
          "feedback": "This is the distance per turn. Divide the travel by that distance."
        },
        {
          "value": 6,
          "feedback": "The number of starts multiplies the pitch to obtain travel per turn."
        }
      ],
      "tryAgain": "Track a single thread for an entire turn. The lead per revolution is the number of starts times the pitch. Divide the required motion by that lead."
    },
    {
      "prompt": "A square screw of mean diameter 12 mm and lead 3 mm raises 60 N. Sliding friction is 0.10 at the thread and 0.05 at a mean collar diameter of 18 mm. What positive input torque maintains a steady lift?",
      "unit": "N·mm",
      "answer": 92.16646803209859,
      "tolerance": 0.1,
      "hints": [
        [
          "Concept",
          "Unwrap one turn, then add the torque at the collar."
        ],
        [
          "Setup",
          "Use \\(t=\\ell/(\\pi d_m)\\) and \\(T_{\\mathrm{in}}=(Fd_m/2)(f+t)/(1-ft)+f_c Fd_c/2\\)."
        ]
      ],
      "solution": [
        "The slope is \\(3/(12\\pi)=0.07958\\). The thread requires \\(60(6)(0.10+0.07958)/(1-0.10(0.07958))=65.17\\) N·mm.",
        "The collar adds \\(0.05(60)(9)=27\\) N·mm. Total input torque is \\(92.17\\) N·mm."
      ],
      "feedback": "Both sliding contacts are included.",
      "mistakes": [
        {
          "value": 65.16646803209859,
          "feedback": "Include the resisting collar."
        },
        {
          "value": 119.16646803209859,
          "feedback": "The collar arm is half its diameter."
        },
        {
          "value": 34.2940659112085,
          "feedback": "That fraction describes lowering."
        },
        {
          "value": 0.092,
          "feedback": "Convert the result to newton millimeters."
        }
      ],
      "tryAgain": "Unwrap one turn, then add the torque at the collar. Use \\(t=\\ell/(\\pi d_m)\\) and \\(T_{\\mathrm{in}}=(Fd_m/2)(f+t)/(1-ft)+f_c Fd_c/2\\)."
    },
    {
      "prompt": "Double the lead to 6 mm on a 12 mm mean-diameter square screw under 60 N. Use sliding coefficients 0.10 at the thread and 0.05 at the 18 mm mean-diameter collar. What is the signed input torque for steady descent? Positive acts toward lowering.",
      "unit": "N·mm",
      "answer": 6.037843568314511,
      "tolerance": 0.1,
      "hints": [
        [
          "Concept",
          "The load may overpower the thread alone. Include every resisting interface before interpreting the sign."
        ],
        [
          "Setup",
          "Form \\(t=6/(12\\pi)\\) and use \\(T_{L,\\mathrm{in}}=(60)(6)(0.10-t)/(1+0.10t)+(0.05)(60)(9)\\)."
        ]
      ],
      "solution": [
        "The slope rises to 0.15915. The thread contribution is \\(-20.96\\) N·mm.",
        "The collar adds \\(27\\) N·mm. The result \\(+6.04\\) N·mm means a small push toward lowering is required."
      ],
      "feedback": "The resisting collar more than offsets the negative thread torque.",
      "mistakes": [
        {
          "value": -20.96215643168549,
          "feedback": "That is the signed thread contribution. Add the collar."
        },
        {
          "value": 47.962156431685486,
          "feedback": "Retain the negative sign when adding the thread torque."
        },
        {
          "value": -6.037843568314511,
          "feedback": "Positive along lowering was specified."
        }
      ],
      "tryAgain": "The load may overpower the thread alone. Include every resisting interface before interpreting the sign. Form \\(t=6/(12\\pi)\\) and use \\(T_{L,\\mathrm{in}}=(60)(6)(0.10-t)/(1+0.10t)+(0.05)(60)(9)\\)."
    },
    {
      "prompt": "A square thread has slope 0.090, estimated sliding coefficient 0.080 and measured static coefficient 0.11 under clean test conditions. Ignore collar drag. Which prediction fits this model?",
      "answer": 1,
      "options": [
        {
          "label": "The load immediately drives the screw at rest.",
          "feedback": "Check the available static grip at rest."
        },
        {
          "label": "It can hold at rest under the test conditions and need braking during steady descent.",
          "feedback": "Static grip exceeds the slope. During sliding, the slope exceeds friction."
        },
        {
          "label": "It needs a positive lowering push all the way down.",
          "feedback": "Once sliding, the smaller coefficient controls."
        },
        {
          "label": "It is guaranteed to hold under vibration.",
          "feedback": "A static test under one surface condition gives no such guarantee."
        }
      ],
      "hints": [
        [
          "Concept",
          "Separate the onset of motion from sliding at constant speed."
        ],
        [
          "Setup",
          "Compare both coefficients with 0.090. Which belongs in each test?"
        ]
      ],
      "solution": [
        "At rest \\(0.11>0.090\\), so the available static grip suffices in the test.",
        "While sliding, \\(0.080-0.090<0\\). The signed lowering torque is negative. A brake would control slow descent."
      ]
    }
  ],
  "studio-53": [
    {
      "prompt": "An unloaded linear compression spring starts at zero force. The installed position compresses it by 5 mm and service adds 3 mm. The permitted force range is 18 to 27 N. Which rate works over the whole stroke?",
      "answer": 3,
      "options": [
        {
          "label": "3.0 N/mm",
          "feedback": "Connecting the force limits over the extra motion misses the required starting force."
        },
        {
          "label": "3.375 N/mm",
          "feedback": "This gives 27 N at 8 mm but less than 18 N at 5 mm."
        },
        {
          "label": "3.6 N/mm",
          "feedback": "The first point reaches 18 N, but the last exceeds 27 N."
        },
        {
          "label": "None at this fixed setting",
          "feedback": "The lower bound exceeds the upper bound. Change the setting, travel or permissible force window."
        }
      ],
      "hints": [
        [
          "Concept",
          "Check the absolute compression at the two endpoints."
        ],
        [
          "Setup",
          "Require both \\(5k\\ge18\\) and \\(8k\\le27\\)."
        ]
      ],
      "solution": [
        "The first bound gives \\(k\\ge3.60\\) N/mm. The second gives \\(k\\le3.375\\) N/mm.",
        "There is no acceptable rate at this setting. A change to the installed compression could restore feasibility."
      ]
    },
    {
      "prompt": "A spring has squared and ground ends, 12 total turns, 2 mm wire, 20 mm outside diameter and shear modulus 81,000 MPa. Estimate the linear rate.",
      "unit": "N/mm",
      "answer": 2.7777777777777777,
      "tolerance": 0.005,
      "hints": [
        [
          "Concept",
          "Use mean coil diameter and active turns."
        ],
        [
          "Setup",
          "Find \\(D=D_{\\rm out}-d\\), \\(N_a=N_t-2\\), then \\(k=Gd^4/(8D^3N_a)\\)."
        ]
      ],
      "solution": [
        "Use \\(D=20-2=18\\) mm and \\(N_a=12-2=10\\).",
        "The result is \\(81000(2)^4/[8(18)^3(10)]=2.778\\) N/mm."
      ],
      "feedback": "Both the coil diameter and the active turn count refer to the twisting wire.",
      "mistakes": [
        {
          "value": 2.025,
          "feedback": "That uses the outside diameter instead of the mean."
        },
        {
          "value": 2.314814814814815,
          "feedback": "The two closed ends contribute to solid height but are inactive for rate."
        },
        {
          "value": 1.6875,
          "feedback": "Check both the diameter and the number of active coils."
        }
      ],
      "tryAgain": "Use mean coil diameter and active turns. Find \\(D=D_{\\rm out}-d\\), \\(N_a=N_t-2\\), then \\(k=Gd^4/(8D^3N_a)\\)."
    },
    {
      "prompt": "A 40 N spring force acts through a coil of mean diameter 18 mm made of 2 mm wire. Use the combined shear factor \\(K_B=(4C+2)/(4C-3)\\). Find the corrected inside shear stress.",
      "unit": "MPa",
      "answer": 263.9078329087428,
      "tolerance": 0.25,
      "hints": [
        [
          "Concept",
          "Start with torsion at the wire surface and apply the combined correction once."
        ],
        [
          "Setup",
          "Calculate \\(C=D/d\\) and \\(\\tau=K_B\\,8FD/(\\pi d^3)\\)."
        ]
      ],
      "solution": [
        "The index is 9. The combined factor is \\(38/33=1.1515\\).",
        "Torsion contributes \\(8(40)(18)/[\\pi(2)^3]=229.18\\) MPa. Apply \\(38/33\\) once to obtain \\(263.91\\) MPa."
      ],
      "feedback": "This includes the direct shear and curvature corrections.",
      "mistakes": [
        {
          "value": 229.1831180523293,
          "feedback": "This is straight-wire torsion alone."
        },
        {
          "value": 278.56937918145076,
          "feedback": "The combined correction already accounts for direct shear."
        },
        {
          "value": 527.8156658174856,
          "feedback": "The torque arm is half the mean diameter."
        }
      ],
      "tryAgain": "Start with torsion at the wire surface and apply the combined correction once. Calculate \\(C=D/d\\) and \\(\\tau=K_B\\,8FD/(\\pi d^3)\\)."
    },
    {
      "prompt": "A screw imposes 9 mm total motion across a 3 N/mm spring and a flexible frame in series. Assuming no other compliance, what minimum linear frame stiffness gives at least 24 N?",
      "unit": "N/mm",
      "answer": 24,
      "tolerance": 0.05,
      "hints": [
        [
          "Concept",
          "Both elements carry the same force and their displacements add."
        ],
        [
          "Setup",
          "At \\(F=24\\) N subtract \\(F/k\\) from the 9 mm motion. That remainder is the allowed frame movement."
        ]
      ],
      "solution": [
        "The spring takes \\(24/3=8\\) mm. The frame can take at most \\(9-8=1\\) mm.",
        "The lower bound is \\(k_f=24/1=24\\) N/mm. Check \\(9/(1/3+1/24)=24\\) N."
      ],
      "feedback": "The frame consumes one millimeter at the minimum acceptable load.",
      "mistakes": [
        {
          "value": 2.6666666666666665,
          "feedback": "That is the required stiffness of the whole series combination."
        },
        {
          "value": 3,
          "feedback": "That is the spring rate alone."
        },
        {
          "value": 1,
          "feedback": "That is the allowable frame deflection in millimeters."
        }
      ],
      "tryAgain": "Both elements carry the same force and their displacements add. At \\(F=24\\) N subtract \\(F/k\\) from the 9 mm motion. That remainder is the allowed frame movement."
    }
  ],
  "studio-54": [
    {
      "prompt": "A 500 mm test rail has a pin at the left and a roller at the right. A downward 960 N load acts 200 mm from the pin. A solver gives 480 N upward at each end. What should the right reaction be?",
      "unit": "N",
      "answer": 384.0,
      "tolerance": 0.1,
      "hints": [
        [
          "Concept",
          "The two reported forces add correctly. Test the moments too."
        ],
        [
          "Setup",
          "Take moments about the pin. Only the 960 N load and the right reaction \\(R_2\\) have nonzero arms."
        ]
      ],
      "solution": [
        "\\(500R_2=960(200)\\) in N·mm, so \\(R_2=384\\) N.",
        "The left reaction must be 576 N. Equal reactions would leave a net moment of 48,000 N·mm. Check where the force was applied."
      ],
      "feedback": "Only the smaller share belongs to the more distant support.",
      "mistakes": [
        {
          "value": 480,
          "feedback": "Equal reactions would put the load at the center."
        },
        {
          "value": 576,
          "feedback": "That is the force at the pin."
        },
        {
          "value": 960,
          "feedback": "The two supports together supply this much."
        }
      ],
      "tryAgain": "The two reported forces add correctly. Test the moments too. Take moments about the pin. Only the 960 N load and the right reaction \\(R_2\\) have nonzero arms."
    },
    {
      "prompt": "A model of a simply supported rail has correct force balance. Its end slopes are both zero and the solver reports nonzero end moments. What should you inspect first?",
      "answer": 2,
      "options": [
        {
          "label": "Increase the number of beam elements.",
          "feedback": "Refining preserves any mistaken constraints."
        },
        {
          "label": "Increase the modulus to reduce the end moments.",
          "feedback": "A free turn at a simple support requires zero reaction moment independently of the modulus."
        },
        {
          "label": "Check which end rotations were locked.",
          "feedback": "The specified pin and roller both allow turning."
        }
      ],
      "hints": [
        [
          "Concept",
          "Think about the motion each physical support permits."
        ],
        [
          "Setup",
          "Ask what must be present to keep the ends horizontal while the middle bends."
        ]
      ],
      "solution": [
        "A locked turn produces a support moment. A pin or roller has no such moment reaction in this model.",
        "Free both turns. Retain the pin translations and the roller height. Recheck the deformed shape and both balances."
      ]
    },
    {
      "prompt": "A team refines a mesh without changing the physical model. The positive drop at the same gauge changes from 0.1220 mm to 0.1250 mm. What is the absolute percentage change relative to the finer result?",
      "unit": "%",
      "answer": 2.4,
      "tolerance": 0.01,
      "hints": [
        [
          "Concept",
          "Keep the output, location and sign convention fixed."
        ],
        [
          "Setup",
          "Use \\(100|d_{\\rm fine}-d_{\\rm coarse}|/|d_{\\rm fine}|\\)."
        ]
      ],
      "solution": [
        "The absolute change is \\(0.0030\\) mm. Divide by \\(0.1250\\) mm and multiply by 100 to obtain 2.40%.",
        "This is a difference between two approximations. A tighter tolerance calls for another refinement."
      ],
      "feedback": "The finer result supplies the denominator. This test alone does not measure physical accuracy.",
      "mistakes": [
        {
          "value": 2.459,
          "feedback": "That uses the coarser result as the reference."
        },
        {
          "value": 0.024,
          "feedback": "Convert the ratio to percent."
        },
        {
          "value": 0.003,
          "feedback": "That is the change in millimeters."
        }
      ],
      "tryAgain": "Keep the output, location and sign convention fixed. Use \\(100|d_{\\rm fine}-d_{\\rm coarse}|/|d_{\\rm fine}|\\)."
    },
    {
      "prompt": "A 2D model routes a 400 N support force through one node. Successive refinements give 8, 16 and 32 MPa at the nearest cell center. A real pad measures 10 by 8 mm. Which conclusion is supported?",
      "answer": 0,
      "options": [
        {
          "label": "With full contact, the pad averages 5 MPa. Model its footprint before using a peak.",
          "feedback": "A finite area gives a mean pressure. The growing point result has no demonstrated limit."
        },
        {
          "label": "Use 32 MPa as the converged peak.",
          "feedback": "The nearest reading still doubles each time."
        },
        {
          "label": "Average all three peaks for a design pressure.",
          "feedback": "The mesh changes the sampling distance from the restraint. A mean of those samples has no fixed physical meaning."
        }
      ],
      "hints": [
        [
          "Concept",
          "Separate load divided by real area from a point stress."
        ],
        [
          "Setup",
          "Use \\(\\bar p=F/A\\) for the average. Track a physically defined local quantity separately."
        ]
      ],
      "solution": [
        "\\(400/(10\\times8)=5\\) N/mm², or 5 MPa, with full contact.",
        "Include the real pad shape, load transfer and edge geometry before interpreting a local stress."
      ]
    },
    {
      "prompt": "A guide has 8 mm total travel at its light setting and a 2.53125 N/mm spring. Another load already opens the seat by 0.030 mm. What minimum linear support stiffness still gives 20 N?",
      "unit": "N/mm",
      "answer": 290.8438061041285,
      "tolerance": 0.05,
      "hints": [
        [
          "Concept",
          "The separate opening uses some of the available travel before the guide force flexes the support."
        ],
        [
          "Setup",
          "At the limit use \\(8=0.030+20/2.53125+20/k_b\\) in millimeters."
        ]
      ],
      "solution": [
        "Guide spring compression is \\(20/2.53125=7.901235\\) mm. The support may open another \\(8-0.030-7.901235=0.068765\\) mm.",
        "The limiting support rate is \\(20/0.068765\\approx290.84\\) N/mm. A 250 N/mm support fails this revised requirement."
      ],
      "feedback": "The independent opening raises the required stiffness. There is still no tolerance margin at equality.",
      "mistakes": [
        {
          "value": 202.5,
          "feedback": "That threshold assumed zero independent opening."
        },
        {
          "value": 666.667,
          "feedback": "The 0.030 mm is travel already lost. Find what remains for the support."
        },
        {
          "value": 2.5,
          "feedback": "That calculation allocates the full travel to a single spring."
        }
      ],
      "tryAgain": "The separate opening uses some of the available travel before the guide force flexes the support. At the limit use \\(8=0.030+20/2.53125+20/k_b\\) in millimeters."
    }
  ],
  "studio-55": [
    {
      "prompt": "A strip runs at 1.2 m/s under 25 N tension. The finished radius increases to 0.36 m. What angular speed maintains line speed at the finish?",
      "unit": "rad/s",
      "answer": 3.3333333333333335,
      "tolerance": 0.005,
      "hints": [
        [
          "Concept",
          "The surface speed should match the strip speed."
        ],
        [
          "Setup",
          "\\(\\omega=v/R\\)."
        ]
      ],
      "solution": [
        "\\(\\omega=1.2/0.36=3.333\\) rad/s.",
        "Check power with \\(T=25(0.36)=9\\) N·m. The product is 30 W, also \\(25(1.2)\\)."
      ],
      "feedback": "A larger radius needs a lower angular speed at the same strip speed.",
      "mistakes": [
        {
          "value": 0.432,
          "feedback": "Divide line speed by the radius."
        },
        {
          "value": 9,
          "feedback": "That is the torque in N·m."
        }
      ],
      "tryAgain": "The surface speed should match the strip speed. \\(\\omega=v/R\\)."
    },
    {
      "prompt": "A second motor has an absolute torque limit of 4 N·m and no useful torque at 22 rad/s or higher. A drum needs 9 N·m at the finish and 10 rad/s at the core. A fixed reducer has efficiency 0.90. Which ratio can work over the range?",
      "answer": 2,
      "options": [
        {
          "label": "2.0",
          "feedback": "The maximum geared torque is 7.2 N·m."
        },
        {
          "label": "2.5",
          "feedback": "The motor would need 25 rad/s at the core."
        },
        {
          "label": "No fixed ratio",
          "feedback": "The lower torque bound exceeds the speed upper bound."
        }
      ],
      "hints": [
        [
          "Concept",
          "Use a favorable bound on output torque at the finish and a hard speed bound at the core."
        ],
        [
          "Setup",
          "Use \\(\\eta iT_m\\ge9\\) and \\(10i<22\\)."
        ]
      ],
      "solution": [
        "Required torque forces \\(i\\ge9/(0.9\\cdot4)=2.50\\).",
        "The motor speed requires \\(i<2.20\\). The intervals have no shared value."
      ]
    },
    {
      "prompt": "A roll has 0.10 m inner radius, 0.30 m outer radius and 0.25 m width. Its packed bulk density is 300 kg/m³. Find the cloth mass, excluding the core.",
      "unit": "kg",
      "answer": 18.849555921538755,
      "tolerance": 0.02,
      "hints": [
        [
          "Concept",
          "Use the volume between the inner and outer cylindrical surfaces."
        ],
        [
          "Setup",
          "\\(m=\\rho\\pi b(R^2-r^2)\\)."
        ]
      ],
      "solution": [
        "The volume is \\(\\pi(0.25)(0.09-0.01)=0.06283\\) m³.",
        "The material mass is 18.85 kg."
      ],
      "feedback": "The supplied density already accounts for packing.",
      "mistakes": [
        {
          "value": 21.21,
          "feedback": "Remove the core volume."
        },
        {
          "value": 9.42,
          "feedback": "Subtract squared radii. Squaring the difference gives a different result."
        }
      ],
      "tryAgain": "Use the volume between the inner and outer cylindrical surfaces. \\(m=\\rho\\pi b(R^2-r^2)\\)."
    },
    {
      "prompt": "A shaft drops 0.11 mm relative to the bearings. The left support drops 0.02 mm, and the right support drops 0.04 mm. Find the downward movement at the midpoint relative to the bench.",
      "unit": "mm",
      "answer": 0.14,
      "tolerance": 0.0005,
      "hints": [
        [
          "Concept",
          "At the midpoint interpolate the straight line between the two support positions."
        ],
        [
          "Setup",
          "\\(\\delta=\\delta_{\\rm bend}+(\\delta_L+\\delta_R)/2\\)."
        ]
      ],
      "solution": [
        "The support line descends 0.03 mm at the center.",
        "Add the 0.11 mm of bending to get 0.14 mm total."
      ],
      "feedback": "The tilt of the support line is accounted for by interpolation.",
      "mistakes": [
        {
          "value": 0.17,
          "feedback": "The drops at the two supports occur side by side."
        },
        {
          "value": 0.11,
          "feedback": "Include the support motion."
        }
      ],
      "tryAgain": "At the midpoint interpolate the straight line between the two support positions. \\(\\delta=\\delta_{\\rm bend}+(\\delta_L+\\delta_R)/2\\)."
    }
  ],
  "studio-56": [
    {
      "prompt": "A simply supported shaft carries a central force. The bearing span and body diameter have independent tolerances. The centered roll width and bearing widths are fixed. Which combination should be checked?",
      "answer": 1,
      "options": [
        {
          "label": "Use maximum span for both sag and axial room.",
          "feedback": "Longer span gives the roll more space."
        },
        {
          "label": "Use maximum span and minimum diameter for sag, then minimum span for axial room.",
          "feedback": "The two checks have different worst cases."
        },
        {
          "label": "Use minimum span and maximum diameter for both.",
          "feedback": "That combination makes bending unusually small."
        }
      ],
      "hints": [
        [
          "Concept",
          "Write one relationship per requirement."
        ],
        [
          "Setup",
          "Bending varies as \\(L^3/d^4\\) and centered axial room grows with span."
        ]
      ],
      "solution": [
        "For sag, use the most flexible permitted geometry.",
        "For axial room, bring the supports together. Include face width tolerances and centering error in a detailed stack."
      ]
    },
    {
      "prompt": "A 320 mm wide centered roll fits between identical 18 mm bearings. Their center distance is 390 ± 2 mm. Find minimum room on one side between the roll and bearing faces. Ignore housing projections.",
      "unit": "mm",
      "answer": 25.0,
      "tolerance": 0.01,
      "hints": [
        [
          "Concept",
          "Use the shortest span for minimum space."
        ],
        [
          "Setup",
          "Two half bearing widths together use 18 mm."
        ]
      ],
      "solution": [
        "\\(g=(388-320-18)/2=25\\) mm.",
        "Allocate housing projections and service access before accepting the arrangement."
      ],
      "feedback": "The two sides share one total available gap.",
      "mistakes": [
        {
          "value": 50,
          "feedback": "Divide the total room equally."
        },
        {
          "value": 26,
          "feedback": "Use the lower span limit."
        },
        {
          "value": 16,
          "feedback": "Only half of each bearing width lies between the two centers."
        }
      ],
      "tryAgain": "Use the shortest span for minimum space. Two half bearing widths together use 18 mm."
    },
    {
      "prompt": "In a stationary test the shaft center drops 0.145 mm. Its supports move down 0.030 and 0.050 mm. What part of the center movement comes from bending?",
      "unit": "mm",
      "answer": 0.105,
      "tolerance": 0.0005,
      "hints": [
        [
          "Concept",
          "Subtract movement of the support line at the midpoint."
        ],
        [
          "Setup",
          "\\(\\delta_b=y_C-(y_L+y_R)/2\\)."
        ]
      ],
      "solution": [
        "The support line moves \\(0.040\\) mm.",
        "The shaft bends 0.105 mm relative to that line. Use the full 0.145 mm to check alignment to the bench."
      ],
      "feedback": "Measurement reference determines the useful comparison.",
      "mistakes": [
        {
          "value": 0.145,
          "feedback": "This includes both support motion and bending."
        },
        {
          "value": 0.065,
          "feedback": "Interpolate the support movements before subtracting."
        }
      ],
      "tryAgain": "Subtract movement of the support line at the midpoint. \\(\\delta_b=y_C-(y_L+y_R)/2\\)."
    },
    {
      "prompt": "A direct motor costs $45 more than a geared drive. It saves 5 W for 12,000 steady hours at $0.20/kWh. What extra service cost on the geared drive would make the two totals equal?",
      "unit": "USD",
      "answer": 33,
      "tolerance": 0.01,
      "hints": [
        [
          "Concept",
          "Subtract the energy savings from the up-front premium."
        ],
        [
          "Setup",
          "Convert watt hours to kilowatt hours before multiplying by the tariff."
        ]
      ],
      "solution": [
        "The saving is 60 kWh or $12.",
        "After energy, the geared drive remains $33 cheaper. Exactly $33 in extra service makes them equal."
      ],
      "feedback": "A larger service difference would favor the direct motor if it meets the technical requirements.",
      "mistakes": [
        {
          "value": 12,
          "feedback": "That is only the saving on electricity."
        },
        {
          "value": 45,
          "feedback": "Include electricity in both totals."
        },
        {
          "value": 57,
          "feedback": "Energy savings offset some of the initial premium."
        }
      ],
      "tryAgain": "Subtract the energy savings from the up-front premium. Convert watt hours to kilowatt hours before multiplying by the tariff."
    }
  ]
});
