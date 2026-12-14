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
  ]
});
