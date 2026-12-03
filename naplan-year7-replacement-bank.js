window.NAPLAN_BANK = [
  {
    "id": "VM-NAP7-R-001",
    "strand": "Number",
    "skill": "Fractions",
    "prompt": "The shaded part of a strip represents the tickets already sold. There are 48 tickets altogether. How many are still available?",
    "answer": 18,
    "solution": "5 of 8 parts are shaded. The remaining 3 parts each represent 48 ÷ 8 = 6 tickets. 3 × 6 = 18.",
    "calculator": false,
    "difficulty": 3,
    "type": "choice",
    "verification": "verified",
    "options": [
      30,
      24,
      6,
      18
    ],
    "visual": {
      "kind": "fraction",
      "total": 8,
      "shaded": 5
    }
  },
  {
    "id": "VM-NAP7-R-002",
    "strand": "Statistics",
    "skill": "Comparing totals",
    "prompt": "The table shows books returned on four days. How many more were returned on the last two days combined than on the first two?",
    "answer": 7,
    "solution": "Last two: 12 + 9 = 21. First two: 6 + 8 = 14. Difference = 7.",
    "calculator": false,
    "difficulty": 2,
    "type": "numeric",
    "verification": "verified",
    "visual": {
      "kind": "table",
      "labels": [
        "Mon",
        "Tue",
        "Wed",
        "Thu"
      ],
      "values": [
        6,
        8,
        12,
        9
      ],
      "unit": "Books"
    }
  },
  {
    "id": "VM-NAP7-R-003",
    "strand": "Measurement",
    "skill": "Elapsed time",
    "prompt": "The clock shows when a film begins in the afternoon. It runs for 85 minutes. At what time does it finish?",
    "answer": "4:05 pm",
    "solution": "The clock reads 2:40 pm. Add 80 minutes to reach 4:00 pm, then 5 minutes.",
    "calculator": false,
    "difficulty": 2,
    "type": "choice",
    "verification": "verified",
    "options": [
      "3:55 pm",
      "4:05 pm",
      "3:45 pm",
      "4:15 pm"
    ],
    "visual": {
      "kind": "clock",
      "hour": 2,
      "minute": 40
    }
  },
  {
    "id": "VM-NAP7-R-004",
    "strand": "Space and geometry",
    "skill": "Coordinates",
    "prompt": "A robot starts at point 1. It moves 3 units right and 2 units up. At which labelled point does it finish?",
    "answer": 3,
    "solution": "Point 1 is (1,1). Adding (3,2) gives (4,3), point 3.",
    "calculator": false,
    "difficulty": 2,
    "type": "choice",
    "verification": "verified",
    "options": [
      1,
      2,
      3,
      4
    ],
    "visual": {
      "kind": "labelled-grid",
      "points": [
        [
          1,
          1
        ],
        [
          3,
          4
        ],
        [
          4,
          3
        ],
        [
          2,
          3
        ]
      ]
    }
  },
  {
    "id": "VM-NAP7-R-005",
    "strand": "Probability",
    "skill": "Chance comparison",
    "prompt": "A fair spinner is shown. Which event is most likely?",
    "answer": "A or C",
    "solution": "A or C occupies 5 of 8 sectors; B or D occupies 3; A alone 3; C alone 2.",
    "calculator": false,
    "difficulty": 2,
    "type": "choice",
    "verification": "verified",
    "options": [
      "C only",
      "A or C",
      "A only",
      "B or D"
    ],
    "visual": {
      "kind": "spinner",
      "sectors": [
        0,
        1,
        0,
        2,
        3,
        0,
        2,
        1
      ]
    }
  },
  {
    "id": "VM-NAP7-R-006",
    "strand": "Measurement",
    "skill": "Reading scales",
    "prompt": "A jug contains the amount shown. A recipe needs 750 mL. How much more water is needed, in mL?",
    "answer": 300,
    "solution": "The level is halfway between 400 and 500 mL, or 450 mL. 750 − 450 = 300.",
    "calculator": false,
    "difficulty": 2,
    "type": "numeric",
    "verification": "verified",
    "visual": {
      "kind": "scale",
      "value": 450
    }
  },
  {
    "id": "VM-NAP7-R-007",
    "strand": "Space and geometry",
    "skill": "Angles",
    "prompt": "A gate opens through the angle shown. How many more degrees must it open to make a straight angle?",
    "answer": 60,
    "solution": "The diagram shows 120°. A straight angle is 180°, so 180 − 120 = 60°.",
    "calculator": false,
    "difficulty": 2,
    "type": "choice",
    "verification": "verified",
    "options": [
      30,
      120,
      60,
      90
    ],
    "visual": {
      "kind": "angle",
      "degrees": 120
    }
  },
  {
    "id": "VM-NAP7-R-008",
    "strand": "Measurement",
    "skill": "Length",
    "prompt": "The line above the ruler represents a piece of ribbon. Two identical pieces are joined end to end. What is their total length in centimetres?",
    "answer": 9,
    "solution": "The endpoints are 1.5 and 6 cm. One piece is 4.5 cm; twice this is 9 cm.",
    "calculator": false,
    "difficulty": 2,
    "type": "numeric",
    "verification": "verified",
    "visual": {
      "kind": "ruler",
      "start": 1.5,
      "end": 6
    }
  },
  {
    "id": "VM-NAP7-R-009",
    "strand": "Number",
    "skill": "Equivalent calculations",
    "prompt": "A hall has 18 rows of 12 seats. Select all calculations that give the total number of seats.",
    "answer": [
      "18 × 12",
      "18 × 10 + 18 × 2",
      "9 × 24"
    ],
    "solution": "18 × 12 = 216. Splitting 12 into 10 + 2 gives 180 + 36 = 216. Halving 18 and doubling 12 gives 9 × 24 = 216. The other calculations give 30 and 108.",
    "calculator": false,
    "difficulty": 3,
    "type": "multi",
    "verification": "verified",
    "options": [
      "18 + 12",
      "18 × 12",
      "18 × 10 + 18 × 2",
      "9 × 12",
      "9 × 24"
    ],
    "visual": {
      "kind": "matrix",
      "headers": [
        "Rows",
        "Seats per row"
      ],
      "rows": [
        [
          18,
          12
        ]
      ]
    }
  },
  {
    "id": "VM-NAP7-R-010",
    "strand": "Statistics",
    "skill": "Data interpretation",
    "prompt": "The graph shows votes for four activities. Which activity, together with Art, received exactly half the votes?",
    "answer": "Music",
    "solution": "Total = 8 + 5 + 6 + 9 = 28. Art (5) and Music (9) total 14.",
    "calculator": false,
    "difficulty": 2,
    "type": "choice",
    "verification": "verified",
    "options": [
      "Sport",
      "Drama",
      "Music",
      "Art"
    ],
    "visual": {
      "kind": "bars",
      "labels": [
        "Sport",
        "Art",
        "Drama",
        "Music"
      ],
      "values": [
        8,
        5,
        6,
        9
      ],
      "unit": "Votes"
    }
  },
  {
    "id": "VM-NAP7-R-011",
    "strand": "Statistics",
    "skill": "Range",
    "prompt": "The graph shows daily rainfall. What is the difference between the wettest and driest days in millimetres?",
    "answer": 18,
    "solution": "Maximum 22, minimum 4; 22 − 4 = 18.",
    "calculator": true,
    "difficulty": 2,
    "type": "choice",
    "verification": "verified",
    "options": [
      18,
      20,
      22,
      12
    ],
    "visual": {
      "kind": "bars",
      "labels": [
        "Mon",
        "Tue",
        "Wed",
        "Thu"
      ],
      "values": [
        4,
        22,
        10,
        16
      ],
      "unit": "Rain (mm)"
    }
  },
  {
    "id": "VM-NAP7-R-012",
    "strand": "Measurement",
    "skill": "Timetable",
    "prompt": "A passenger reaches the station at 9:14 am. Which service gets them to the museum earliest?",
    "answer": "Express",
    "solution": "Local has already left. Express arrives at 9:42, before Shuttle at 9:49 and Rapid at 9:45.",
    "calculator": true,
    "difficulty": 2,
    "type": "choice",
    "verification": "verified",
    "options": [
      "Local",
      "Express",
      "Shuttle",
      "Rapid"
    ],
    "visual": {
      "kind": "matrix",
      "headers": [
        "Service",
        "Leaves",
        "Arrives"
      ],
      "rows": [
        [
          "Local",
          "9:10",
          "9:35"
        ],
        [
          "Express",
          "9:20",
          "9:42"
        ],
        [
          "Shuttle",
          "9:16",
          "9:49"
        ],
        [
          "Rapid",
          "9:25",
          "9:45"
        ]
      ]
    }
  },
  {
    "id": "VM-NAP7-R-013",
    "strand": "Space and geometry",
    "skill": "Coordinates",
    "prompt": "Which labelled point is directly above point 2?",
    "answer": 4,
    "solution": "Points 2 and 4 have x = 3; point 4 has the greater y-coordinate.",
    "calculator": true,
    "difficulty": 2,
    "type": "choice",
    "verification": "verified",
    "options": [
      4,
      2,
      3,
      1
    ],
    "visual": {
      "kind": "labelled-grid",
      "points": [
        [
          1,
          4
        ],
        [
          3,
          1
        ],
        [
          5,
          3
        ],
        [
          3,
          5
        ]
      ]
    }
  },
  {
    "id": "VM-NAP7-R-014",
    "strand": "Probability",
    "skill": "Complement",
    "prompt": "A fair spinner is shown. What fraction of spins would be expected not to land on B?",
    "answer": "5/6",
    "solution": "Only one of six equal sectors is B. Five are not B.",
    "calculator": true,
    "difficulty": 2,
    "type": "choice",
    "verification": "verified",
    "options": [
      "2/3",
      "1/6",
      "5/6",
      "1/3"
    ],
    "visual": {
      "kind": "spinner",
      "sectors": [
        0,
        2,
        1,
        3,
        0,
        2
      ]
    }
  },
  {
    "id": "VM-NAP7-R-015",
    "strand": "Number",
    "skill": "Fraction comparison",
    "prompt": "Four identical square gardens have different planted areas. Which two have the same planted fraction?",
    "answer": [
      "A",
      "C"
    ],
    "solution": "A has 2 of 4 squares planted. C has 4 of 8. Both are one half; B is 3/4 and D is 2/8.",
    "calculator": true,
    "difficulty": 2,
    "type": "multi",
    "verification": "verified",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "visual": {
      "kind": "shapes",
      "groups": [
        {
          "label": "A",
          "cells": [
            [
              0,
              0
            ],
            [
              1,
              0
            ],
            [
              0,
              1
            ],
            [
              1,
              1
            ]
          ],
          "filled": [
            [
              0,
              0
            ],
            [
              1,
              0
            ]
          ]
        },
        {
          "label": "B",
          "cells": [
            [
              0,
              0
            ],
            [
              1,
              0
            ],
            [
              0,
              1
            ],
            [
              1,
              1
            ]
          ],
          "filled": [
            [
              0,
              0
            ],
            [
              1,
              0
            ],
            [
              0,
              1
            ]
          ]
        },
        {
          "label": "C",
          "cells": [
            [
              0,
              0
            ],
            [
              1,
              0
            ],
            [
              2,
              0
            ],
            [
              3,
              0
            ],
            [
              0,
              1
            ],
            [
              1,
              1
            ],
            [
              2,
              1
            ],
            [
              3,
              1
            ]
          ],
          "filled": [
            [
              0,
              0
            ],
            [
              1,
              0
            ],
            [
              2,
              0
            ],
            [
              3,
              0
            ]
          ]
        },
        {
          "label": "D",
          "cells": [
            [
              0,
              0
            ],
            [
              1,
              0
            ],
            [
              2,
              0
            ],
            [
              3,
              0
            ],
            [
              0,
              1
            ],
            [
              1,
              1
            ],
            [
              2,
              1
            ],
            [
              3,
              1
            ]
          ],
          "filled": [
            [
              0,
              0
            ],
            [
              1,
              0
            ]
          ]
        }
      ]
    }
  },
  {
    "id": "VM-NAP7-R-016",
    "strand": "Measurement",
    "skill": "Time",
    "prompt": "The clock shows the time a train arrives in the morning. It was due at 8:55 am. How many minutes late is it?",
    "answer": 20,
    "solution": "Clock reads 9:15. From 8:55 to 9:00 is 5 minutes, then 15 more.",
    "calculator": true,
    "difficulty": 2,
    "type": "choice",
    "verification": "verified",
    "options": [
      40,
      20,
      15,
      25
    ],
    "visual": {
      "kind": "clock",
      "hour": 9,
      "minute": 15
    }
  },
  {
    "id": "VM-NAP7-R-017",
    "strand": "Space and geometry",
    "skill": "Angle classification",
    "prompt": "Which description fits the angle shown?",
    "answer": "Obtuse",
    "solution": "150° is greater than 90° and less than 180°.",
    "calculator": false,
    "difficulty": 1,
    "type": "choice",
    "verification": "verified",
    "options": [
      "Acute",
      "Right",
      "Obtuse",
      "Reflex"
    ],
    "visual": {
      "kind": "angle",
      "degrees": 150
    }
  },
  {
    "id": "VM-NAP7-R-018",
    "strand": "Space and geometry",
    "skill": "Cube nets",
    "prompt": "Each drawing contains six equal squares. Which drawing can fold into a cube?",
    "answer": "B",
    "solution": "B has four squares in a row with one above and one below the second square. The row wraps around four side faces and the extra squares close opposite ends. A and D contain a 2 × 2 block; C is a straight strip. None of these can fold into six distinct cube faces.",
    "calculator": true,
    "difficulty": 2,
    "type": "choice",
    "verification": "verified",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "visual": {
      "kind": "shapes",
      "groups": [
        {
          "label": "A",
          "cells": [
            [
              0,
              0
            ],
            [
              1,
              0
            ],
            [
              0,
              1
            ],
            [
              1,
              1
            ],
            [
              0,
              2
            ],
            [
              1,
              2
            ]
          ]
        },
        {
          "label": "B",
          "cells": [
            [
              0,
              1
            ],
            [
              1,
              1
            ],
            [
              2,
              1
            ],
            [
              3,
              1
            ],
            [
              1,
              0
            ],
            [
              1,
              2
            ]
          ]
        },
        {
          "label": "C",
          "cells": [
            [
              0,
              0
            ],
            [
              1,
              0
            ],
            [
              2,
              0
            ],
            [
              3,
              0
            ],
            [
              4,
              0
            ],
            [
              5,
              0
            ]
          ]
        },
        {
          "label": "D",
          "cells": [
            [
              0,
              0
            ],
            [
              1,
              0
            ],
            [
              0,
              1
            ],
            [
              1,
              1
            ],
            [
              2,
              1
            ],
            [
              2,
              2
            ]
          ]
        }
      ]
    }
  },
  {
    "id": "VM-NAP7-R-019",
    "strand": "Statistics",
    "skill": "Mean",
    "prompt": "The table shows the number of seedlings planted by four groups. If they had planted equal numbers but the same total, how many would each group have planted?",
    "answer": 15,
    "solution": "Total 10 + 20 + 12 + 18 = 60. Divide by 4 = 15.",
    "calculator": true,
    "difficulty": 2,
    "type": "numeric",
    "verification": "verified",
    "visual": {
      "kind": "table",
      "labels": [
        "A",
        "B",
        "C",
        "D"
      ],
      "values": [
        10,
        20,
        12,
        18
      ],
      "unit": "Seedlings"
    }
  },
  {
    "id": "VM-NAP7-R-020",
    "strand": "Algebra",
    "skill": "Patterns",
    "prompt": "The table shows the number of tiles in designs 1 to 4. The increase stays constant. How many tiles are in design 7?",
    "answer": 23,
    "solution": "The values 5,8,11,14 increase by 3. Three more steps give 14 + 9 = 23.",
    "calculator": true,
    "difficulty": 3,
    "type": "choice",
    "verification": "verified",
    "options": [
      20,
      21,
      23,
      26
    ],
    "visual": {
      "kind": "table",
      "labels": [
        "1",
        "2",
        "3",
        "4"
      ],
      "values": [
        5,
        8,
        11,
        14
      ],
      "unit": "Tiles"
    }
  },
  {
    "id": "VM-NAP7-R-021",
    "strand": "Probability",
    "skill": "Ordering likelihood",
    "prompt": "A fair six-sided die is rolled. Order these events from least likely to most likely.",
    "answer": [
      "Rolling a 6",
      "Rolling an even number",
      "Rolling less than 6"
    ],
    "solution": "The events have 1, 3 and 5 favourable faces out of 6 respectively.",
    "calculator": true,
    "difficulty": 2,
    "type": "order",
    "verification": "verified",
    "options": [
      "Rolling less than 6",
      "Rolling a 6",
      "Rolling an even number"
    ],
    "visual": {
      "kind": "matrix",
      "headers": [
        "Face"
      ],
      "rows": [
        [
          1
        ],
        [
          2
        ],
        [
          3
        ],
        [
          4
        ],
        [
          5
        ],
        [
          6
        ]
      ]
    },
    "items": [
      "Least likely",
      "Middle",
      "Most likely"
    ]
  },
  {
    "id": "VM-NAP7-R-022",
    "strand": "Number",
    "skill": "Fraction comparison",
    "prompt": "The shaded part of a strip represents the distance already walked. Which fraction is closest to the part still to walk?",
    "answer": "1/4",
    "solution": "2 of 9 parts remain. 2/9 ≈ 0.22, closest to 0.25.",
    "calculator": true,
    "difficulty": 3,
    "type": "choice",
    "verification": "verified",
    "options": [
      "1/4",
      "1/10",
      "1/2",
      "3/4"
    ],
    "visual": {
      "kind": "fraction",
      "total": 9,
      "shaded": 7
    }
  },
  {
    "id": "VM-NAP7-R-023",
    "strand": "Space and geometry",
    "skill": "Coordinate distance",
    "prompt": "Each grid unit represents 2 metres. How far apart are points 1 and 3 along their horizontal row?",
    "answer": 8,
    "solution": "Their x-coordinates are 0 and 4. Four units × 2 = 8 m.",
    "calculator": true,
    "difficulty": 2,
    "type": "choice",
    "verification": "verified",
    "options": [
      4,
      6,
      8,
      10
    ],
    "visual": {
      "kind": "labelled-grid",
      "points": [
        [
          0,
          2
        ],
        [
          2,
          4
        ],
        [
          4,
          2
        ],
        [
          5,
          5
        ]
      ]
    }
  },
  {
    "id": "VM-NAP7-R-024",
    "strand": "Measurement",
    "skill": "Time before",
    "prompt": "The clock shows when a swimming lesson ends in the afternoon. It lasted 50 minutes. When did it start?",
    "answer": "12:35 pm",
    "solution": "The clock reads 1:25 pm. Subtract 25 minutes to 1:00, then 25 more to 12:35.",
    "calculator": true,
    "difficulty": 3,
    "type": "choice",
    "verification": "verified",
    "options": [
      "12:35 pm",
      "12:25 pm",
      "12:45 pm",
      "1:35 pm"
    ],
    "visual": {
      "kind": "clock",
      "hour": 1,
      "minute": 25
    }
  },
  {
    "id": "VM-NAP7-R-025",
    "strand": "Statistics",
    "skill": "Missing table values",
    "prompt": "A library recorded 40 loans on Monday and 35 fiction loans over both days. Complete the two missing values.",
    "answer": [
      16,
      11
    ],
    "solution": "Monday non-fiction = 40 − 24 = 16. Tuesday fiction = 35 − 24 = 11.",
    "calculator": true,
    "difficulty": 2,
    "type": "fields",
    "verification": "verified",
    "visual": {
      "kind": "matrix",
      "headers": [
        "Day",
        "Fiction",
        "Non-fiction"
      ],
      "rows": [
        [
          "Monday",
          24,
          "? A"
        ],
        [
          "Tuesday",
          "? B",
          19
        ]
      ]
    },
    "items": [
      "A",
      "B"
    ]
  },
  {
    "id": "VM-NAP7-R-026",
    "strand": "Space and geometry",
    "skill": "Angle reasoning",
    "prompt": "The angle shown is split into two equal angles. What is the size of each?",
    "answer": 35,
    "solution": "The angle is 70°. Half is 35°.",
    "calculator": true,
    "difficulty": 2,
    "type": "choice",
    "verification": "verified",
    "options": [
      70,
      55,
      35,
      45
    ],
    "visual": {
      "kind": "angle",
      "degrees": 70
    }
  },
  {
    "id": "VM-NAP7-R-027",
    "strand": "Statistics",
    "skill": "Comparing data",
    "prompt": "The table shows four teams’ scores. Team C gains 6 points. Which team then has the highest score?",
    "answer": "C",
    "solution": "C rises from 13 to 19. The other scores are 12, 18 and 16.",
    "calculator": true,
    "difficulty": 2,
    "type": "choice",
    "verification": "verified",
    "options": [
      "A",
      "C",
      "B",
      "D"
    ],
    "visual": {
      "kind": "table",
      "labels": [
        "A",
        "B",
        "C",
        "D"
      ],
      "values": [
        12,
        18,
        13,
        16
      ],
      "unit": "Points"
    }
  },
  {
    "id": "VM-NAP7-R-028",
    "strand": "Space and geometry",
    "skill": "Packing",
    "prompt": "A rectangular sheet is divided into unit squares. Each label covers exactly 3 by 2 squares. What is the greatest number of whole labels that can be cut out without overlap?",
    "answer": 12,
    "solution": "The sheet has 9 × 8 = 72 squares. Each label uses 6. At most 72 ÷ 6 = 12 fit, and arranging 3 across and 4 down achieves this.",
    "calculator": true,
    "difficulty": 2,
    "type": "numeric",
    "verification": "verified",
    "visual": {
      "kind": "shapes",
      "groups": [
        {
          "label": "Sheet",
          "cells": [
            [
              0,
              0
            ],
            [
              0,
              1
            ],
            [
              0,
              2
            ],
            [
              0,
              3
            ],
            [
              0,
              4
            ],
            [
              0,
              5
            ],
            [
              0,
              6
            ],
            [
              0,
              7
            ],
            [
              1,
              0
            ],
            [
              1,
              1
            ],
            [
              1,
              2
            ],
            [
              1,
              3
            ],
            [
              1,
              4
            ],
            [
              1,
              5
            ],
            [
              1,
              6
            ],
            [
              1,
              7
            ],
            [
              2,
              0
            ],
            [
              2,
              1
            ],
            [
              2,
              2
            ],
            [
              2,
              3
            ],
            [
              2,
              4
            ],
            [
              2,
              5
            ],
            [
              2,
              6
            ],
            [
              2,
              7
            ],
            [
              3,
              0
            ],
            [
              3,
              1
            ],
            [
              3,
              2
            ],
            [
              3,
              3
            ],
            [
              3,
              4
            ],
            [
              3,
              5
            ],
            [
              3,
              6
            ],
            [
              3,
              7
            ],
            [
              4,
              0
            ],
            [
              4,
              1
            ],
            [
              4,
              2
            ],
            [
              4,
              3
            ],
            [
              4,
              4
            ],
            [
              4,
              5
            ],
            [
              4,
              6
            ],
            [
              4,
              7
            ],
            [
              5,
              0
            ],
            [
              5,
              1
            ],
            [
              5,
              2
            ],
            [
              5,
              3
            ],
            [
              5,
              4
            ],
            [
              5,
              5
            ],
            [
              5,
              6
            ],
            [
              5,
              7
            ],
            [
              6,
              0
            ],
            [
              6,
              1
            ],
            [
              6,
              2
            ],
            [
              6,
              3
            ],
            [
              6,
              4
            ],
            [
              6,
              5
            ],
            [
              6,
              6
            ],
            [
              6,
              7
            ],
            [
              7,
              0
            ],
            [
              7,
              1
            ],
            [
              7,
              2
            ],
            [
              7,
              3
            ],
            [
              7,
              4
            ],
            [
              7,
              5
            ],
            [
              7,
              6
            ],
            [
              7,
              7
            ],
            [
              8,
              0
            ],
            [
              8,
              1
            ],
            [
              8,
              2
            ],
            [
              8,
              3
            ],
            [
              8,
              4
            ],
            [
              8,
              5
            ],
            [
              8,
              6
            ],
            [
              8,
              7
            ]
          ]
        },
        {
          "label": "Label",
          "cells": [
            [
              0,
              0
            ],
            [
              0,
              1
            ],
            [
              1,
              0
            ],
            [
              1,
              1
            ],
            [
              2,
              0
            ],
            [
              2,
              1
            ]
          ]
        }
      ]
    }
  },
  {
    "id": "VM-NAP7-R-029",
    "strand": "Measurement",
    "skill": "Length comparison",
    "prompt": "A pencil must be at least 5 cm long to fit a holder. How much shorter than this is the object shown?",
    "answer": 1.5,
    "solution": "The object extends from 1 to 4.5 cm, length 3.5 cm. 5 − 3.5 = 1.5.",
    "calculator": true,
    "difficulty": 2,
    "type": "choice",
    "verification": "verified",
    "options": [
      0.5,
      1.5,
      3.5,
      2
    ],
    "visual": {
      "kind": "ruler",
      "start": 1,
      "end": 4.5
    }
  },
  {
    "id": "VM-NAP7-R-030",
    "strand": "Probability",
    "skill": "Probability",
    "prompt": "A fair spinner is spun 60 times. About how many times should it land on D?",
    "answer": 20,
    "solution": "D occupies 2 of 6 sectors. 60 × 2/6 = 20.",
    "calculator": true,
    "difficulty": 2,
    "type": "numeric",
    "verification": "verified",
    "visual": {
      "kind": "spinner",
      "sectors": [
        0,
        3,
        1,
        3,
        2,
        0
      ]
    }
  },
  {
    "id": "VM-NAP7-R-031",
    "strand": "Space and geometry",
    "skill": "Reflection",
    "prompt": "Which point is the reflection of point 1 across the vertical line x = 3? ",
    "answer": 2,
    "solution": "Point 1 is (1,4), two units left of x = 3. Its reflection is (5,4), point 2.",
    "calculator": true,
    "difficulty": 2,
    "type": "choice",
    "verification": "verified",
    "options": [
      1,
      4,
      3,
      2
    ],
    "visual": {
      "kind": "labelled-grid",
      "points": [
        [
          1,
          4
        ],
        [
          5,
          4
        ],
        [
          1,
          2
        ],
        [
          3,
          4
        ]
      ]
    }
  },
  {
    "id": "VM-NAP7-R-032",
    "strand": "Statistics",
    "skill": "Missing total",
    "prompt": "The table shows donations collected in four weeks. The target is $100. How much more is needed?",
    "answer": 25,
    "solution": "15 + 20 + 25 + 15 = 75. 100 − 75 = 25.",
    "calculator": true,
    "difficulty": 2,
    "type": "numeric",
    "verification": "verified",
    "visual": {
      "kind": "table",
      "labels": [
        "W1",
        "W2",
        "W3",
        "W4"
      ],
      "values": [
        15,
        20,
        25,
        15
      ],
      "unit": "Dollars"
    }
  },
  {
    "id": "VM-NAP7-R-033",
    "strand": "Algebra",
    "skill": "Growing pattern",
    "prompt": "The diagrams show stages of a tile pattern. Each new stage adds one square to each arm of the L. How many tiles are in stage 12?",
    "answer": 23,
    "solution": "Stage 1 has 1 tile, stage 2 has 3, stage 3 has 5. Stage 12 has two arms of 12 sharing one corner: 12 + 12 − 1 = 23.",
    "calculator": true,
    "difficulty": 2,
    "type": "numeric",
    "verification": "verified",
    "visual": {
      "kind": "shapes",
      "groups": [
        {
          "label": "Stage 1",
          "cells": [
            [
              0,
              0
            ]
          ]
        },
        {
          "label": "Stage 2",
          "cells": [
            [
              0,
              1
            ],
            [
              1,
              1
            ],
            [
              0,
              0
            ]
          ]
        },
        {
          "label": "Stage 3",
          "cells": [
            [
              0,
              2
            ],
            [
              1,
              2
            ],
            [
              2,
              2
            ],
            [
              0,
              0
            ],
            [
              0,
              1
            ]
          ]
        },
        {
          "label": "Stage 4",
          "cells": [
            [
              0,
              3
            ],
            [
              1,
              3
            ],
            [
              2,
              3
            ],
            [
              3,
              3
            ],
            [
              0,
              0
            ],
            [
              0,
              1
            ],
            [
              0,
              2
            ]
          ]
        }
      ]
    }
  },
  {
    "id": "VM-NAP7-R-034",
    "strand": "Algebra",
    "skill": "Multiplicative relationship",
    "prompt": "The table shows the cost of hiring 1, 2, 3 or 4 chairs. The same price applies to every chair. How many chairs can be hired for $42?",
    "answer": 7,
    "solution": "Each chair costs $6, as shown by the first row. 42 ÷ 6 = 7.",
    "calculator": true,
    "difficulty": 3,
    "type": "choice",
    "verification": "verified",
    "options": [
      8,
      7,
      9,
      6
    ],
    "visual": {
      "kind": "table",
      "labels": [
        "1",
        "2",
        "3",
        "4"
      ],
      "values": [
        6,
        12,
        18,
        24
      ],
      "unit": "Cost ($)"
    }
  },
  {
    "id": "VM-NAP7-R-035",
    "strand": "Number",
    "skill": "Fractions",
    "prompt": "The strip represents one whole chocolate bar. What fraction is unshaded? Give your answer in simplest form.",
    "answer": "2/3",
    "solution": "8 of 12 parts are unshaded. 8/12 simplifies to 2/3.",
    "calculator": false,
    "difficulty": 1,
    "type": "choice",
    "verification": "verified",
    "options": [
      "2/3",
      "1/3",
      "3/4",
      "4/8"
    ],
    "visual": {
      "kind": "fraction",
      "total": 12,
      "shaded": 4
    }
  },
  {
    "id": "VM-NAP7-R-036",
    "strand": "Measurement",
    "skill": "Elapsed time",
    "prompt": "The clock shows the time a bus leaves in the evening. The trip takes 2 hours and 35 minutes. When does it arrive?",
    "answer": "9:45 pm",
    "solution": "7:10 pm + 2 hours = 9:10 pm; add 35 minutes = 9:45 pm.",
    "calculator": true,
    "difficulty": 2,
    "type": "choice",
    "verification": "verified",
    "options": [
      "9:35 pm",
      "9:45 pm",
      "8:45 pm",
      "10:05 pm"
    ],
    "visual": {
      "kind": "clock",
      "hour": 7,
      "minute": 10
    }
  },
  {
    "id": "VM-NAP7-R-037",
    "strand": "Space and geometry",
    "skill": "Reflection",
    "prompt": "Which two designs have at least one line of reflection symmetry?",
    "answer": [
      "A",
      "D"
    ],
    "solution": "A is symmetric vertically and horizontally. D is symmetric vertically. B and C have unequal arrangements on either side of every possible reflection line.",
    "calculator": true,
    "difficulty": 3,
    "type": "multi",
    "verification": "verified",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "visual": {
      "kind": "shapes",
      "groups": [
        {
          "label": "A",
          "cells": [
            [
              0,
              1
            ],
            [
              1,
              0
            ],
            [
              1,
              1
            ],
            [
              1,
              2
            ],
            [
              2,
              1
            ]
          ]
        },
        {
          "label": "B",
          "cells": [
            [
              0,
              0
            ],
            [
              0,
              1
            ],
            [
              0,
              2
            ],
            [
              1,
              2
            ]
          ]
        },
        {
          "label": "C",
          "cells": [
            [
              0,
              0
            ],
            [
              1,
              0
            ],
            [
              1,
              1
            ],
            [
              2,
              1
            ]
          ]
        },
        {
          "label": "D",
          "cells": [
            [
              0,
              0
            ],
            [
              2,
              0
            ],
            [
              0,
              1
            ],
            [
              1,
              1
            ],
            [
              2,
              1
            ]
          ]
        }
      ]
    }
  },
  {
    "id": "VM-NAP7-R-038",
    "strand": "Probability",
    "skill": "Impossible event",
    "prompt": "Which result is impossible on the fair spinner shown?",
    "answer": "D",
    "solution": "The sectors contain A, B and C only. No sector is D.",
    "calculator": false,
    "difficulty": 1,
    "type": "choice",
    "verification": "verified",
    "options": [
      "D",
      "C",
      "B",
      "A"
    ],
    "visual": {
      "kind": "spinner",
      "sectors": [
        0,
        1,
        2,
        0,
        1,
        2
      ]
    }
  },
  {
    "id": "VM-NAP7-R-039",
    "strand": "Statistics",
    "skill": "Median",
    "prompt": "The table shows the number of goals scored by four players. What is the median number of goals?",
    "answer": 7,
    "solution": "Order the values: 3, 6, 8, 11. Median = (6 + 8) ÷ 2 = 7.",
    "calculator": true,
    "difficulty": 2,
    "type": "choice",
    "verification": "verified",
    "options": [
      6,
      7,
      8,
      9
    ],
    "visual": {
      "kind": "table",
      "labels": [
        "A",
        "B",
        "C",
        "D"
      ],
      "values": [
        8,
        3,
        11,
        6
      ],
      "unit": "Goals"
    }
  },
  {
    "id": "VM-NAP7-R-040",
    "strand": "Space and geometry",
    "skill": "Translation",
    "prompt": "Point 4 is moved 2 units left and 3 units down. Which point is its new position?",
    "answer": 1,
    "solution": "Point 4 is (4,5). Subtract (2,3) to get (2,2), point 1.",
    "calculator": true,
    "difficulty": 2,
    "type": "choice",
    "verification": "verified",
    "options": [
      2,
      4,
      1,
      3
    ],
    "visual": {
      "kind": "labelled-grid",
      "points": [
        [
          2,
          2
        ],
        [
          2,
          4
        ],
        [
          4,
          2
        ],
        [
          4,
          5
        ]
      ]
    }
  },
  {
    "id": "VM-NAP7-R-041",
    "strand": "Number",
    "skill": "Factor pairs",
    "prompt": "A rectangular display uses 77 square tiles with no gaps. Both side lengths are whole numbers greater than 1. Enter the two side lengths in tiles, smaller first.",
    "answer": [
      7,
      11
    ],
    "solution": "77 = 7 × 11. Its only positive factor pairs are 1 × 77 and 7 × 11. The first is excluded.",
    "calculator": true,
    "difficulty": 2,
    "type": "fields",
    "verification": "verified",
    "visual": {
      "kind": "matrix",
      "headers": [
        "Total tiles",
        "Side lengths"
      ],
      "rows": [
        [
          77,
          "? × ?"
        ]
      ]
    },
    "items": [
      "Shorter side",
      "Longer side"
    ]
  },
  {
    "id": "VM-NAP7-R-042",
    "strand": "Number",
    "skill": "Ratio",
    "prompt": "The shaded strip shows the ratio of green to white tiles. There are 24 white tiles. How many green tiles are there?",
    "answer": 16,
    "solution": "Green:white = 4:6 = 2:3. Each of six white parts is 4 tiles; 4 × 4 = 16.",
    "calculator": true,
    "difficulty": 2,
    "type": "choice",
    "verification": "verified",
    "options": [
      12,
      40,
      36,
      16
    ],
    "visual": {
      "kind": "fraction",
      "total": 10,
      "shaded": 4
    }
  },
  {
    "id": "VM-NAP7-R-043",
    "strand": "Statistics",
    "skill": "Reading data",
    "prompt": "The graph shows visitors to a stall. On which day were there twice as many visitors as on Tuesday?",
    "answer": "Friday",
    "solution": "Tuesday has 9 visitors; twice 9 is 18, shown on Friday.",
    "calculator": true,
    "difficulty": 2,
    "type": "choice",
    "verification": "verified",
    "options": [
      "Monday",
      "Friday",
      "Tuesday",
      "Wednesday"
    ],
    "visual": {
      "kind": "bars",
      "labels": [
        "Monday",
        "Tuesday",
        "Wed",
        "Friday"
      ],
      "values": [
        12,
        9,
        15,
        18
      ],
      "unit": "Visitors"
    }
  },
  {
    "id": "VM-NAP7-R-044",
    "strand": "Measurement",
    "skill": "Area excluding opening",
    "prompt": "A rectangular noticeboard is covered with paper except for the rectangular sign in the diagram. What area of paper is needed in square centimetres?",
    "answer": 1800,
    "solution": "Board area = 60 × 40 = 2400 cm². Sign area = 30 × 20 = 600 cm². Difference = 1800 cm².",
    "calculator": true,
    "difficulty": 2,
    "type": "numeric",
    "verification": "verified",
    "visual": {
      "kind": "board",
      "outer": [
        60,
        40
      ],
      "inner": [
        30,
        20
      ]
    }
  },
  {
    "id": "VM-NAP7-R-045",
    "strand": "Probability",
    "skill": "Chance",
    "prompt": "A fair spinner is shown. Which letter has a probability of exactly one half?",
    "answer": "C",
    "solution": "C occupies 4 of 8 equal sectors, exactly half.",
    "calculator": true,
    "difficulty": 2,
    "type": "choice",
    "verification": "verified",
    "options": [
      "B",
      "D",
      "C",
      "A"
    ],
    "visual": {
      "kind": "spinner",
      "sectors": [
        2,
        0,
        2,
        1,
        2,
        3,
        2,
        0
      ]
    }
  },
  {
    "id": "VM-NAP7-R-046",
    "strand": "Algebra",
    "skill": "Constant change",
    "prompt": "The table shows the height of a plant at the end of weeks 1 to 4. If the same increase continues, in which week will it first reach 30 cm?",
    "answer": 7,
    "solution": "Heights 6,10,14,18 increase by 4. Weeks 5,6,7 give 22,26,30.",
    "calculator": true,
    "difficulty": 3,
    "type": "choice",
    "verification": "verified",
    "options": [
      6,
      8,
      9,
      7
    ],
    "visual": {
      "kind": "table",
      "labels": [
        "1",
        "2",
        "3",
        "4"
      ],
      "values": [
        6,
        10,
        14,
        18
      ],
      "unit": "Height (cm)"
    }
  },
  {
    "id": "VM-NAP7-R-047",
    "strand": "Statistics",
    "skill": "Missing graph scale",
    "prompt": "The graph has lost its vertical scale. The difference between Monday and Tuesday is 18 visitors. How many visitors came on Wednesday?",
    "answer": 30,
    "solution": "Monday is 7 grid intervals and Tuesday is 4. Three intervals represent 18, so each is 6. Wednesday is 5 intervals: 30.",
    "calculator": true,
    "difficulty": 2,
    "type": "choice",
    "verification": "verified",
    "options": [
      5,
      18,
      30,
      42
    ],
    "visual": {
      "kind": "missing-bars",
      "labels": [
        "Mon",
        "Tue",
        "Wed"
      ],
      "values": [
        7,
        4,
        5
      ]
    }
  },
  {
    "id": "VM-NAP7-R-048",
    "strand": "Measurement",
    "skill": "Time",
    "prompt": "The clock shows the time a shop opens in the morning. It closes at 5:00 pm. How many hours and minutes is it open?",
    "answer": "8 h 15 min",
    "solution": "8:45 am to 9 am is 15 min, then 8 hours to 5 pm.",
    "calculator": true,
    "difficulty": 2,
    "type": "choice",
    "verification": "verified",
    "options": [
      "7 h 15 min",
      "8 h 15 min",
      "9 h 15 min",
      "8 h 45 min"
    ],
    "visual": {
      "kind": "clock",
      "hour": 8,
      "minute": 45
    }
  },
  {
    "id": "VM-NAP7-R-049",
    "strand": "Number",
    "skill": "Fraction reasoning",
    "prompt": "The shaded strip shows the part of a tank already filled. Another 12 litres would fill the tank. What is its capacity?",
    "answer": 30,
    "solution": "2 of 5 parts are empty and equal 12 L. Each part is 6 L; 5 × 6 = 30.",
    "calculator": true,
    "difficulty": 3,
    "type": "numeric",
    "verification": "verified",
    "visual": {
      "kind": "fraction",
      "total": 5,
      "shaded": 3
    }
  },
  {
    "id": "VM-NAP7-R-050",
    "strand": "Space and geometry",
    "skill": "Grid perimeter",
    "prompt": "The four points are corners of a rectangular pen. Each grid unit is 1 metre. What is its perimeter in metres?",
    "answer": 14,
    "solution": "Width 4 and height 3. Perimeter = 2 × (4 + 3) = 14.",
    "calculator": true,
    "difficulty": 2,
    "type": "choice",
    "verification": "verified",
    "options": [
      10,
      12,
      20,
      14
    ],
    "visual": {
      "kind": "labelled-grid",
      "points": [
        [
          0,
          1
        ],
        [
          4,
          1
        ],
        [
          4,
          4
        ],
        [
          0,
          4
        ]
      ]
    }
  },
  {
    "id": "VM-NAP7-R-051",
    "strand": "Statistics",
    "skill": "Data correction",
    "prompt": "The table shows items sold. The count for hats should be 3 higher. What is the corrected total?",
    "answer": 47,
    "solution": "Original total 8 + 12 + 10 + 14 = 44. Add 3 = 47.",
    "calculator": true,
    "difficulty": 2,
    "type": "choice",
    "verification": "verified",
    "options": [
      44,
      41,
      47,
      50
    ],
    "visual": {
      "kind": "table",
      "labels": [
        "Hats",
        "Bags",
        "Pins",
        "Mugs"
      ],
      "values": [
        8,
        12,
        10,
        14
      ],
      "unit": "Items"
    }
  },
  {
    "id": "VM-NAP7-R-052",
    "strand": "Number",
    "skill": "Number properties",
    "prompt": "Choose always, sometimes or never for each statement about whole numbers.",
    "answer": [
      "Always",
      "Never",
      "Sometimes"
    ],
    "solution": "Two even numbers sum to an even number. An odd plus an even is odd, never even. A product can be odd (3 × 5) or even (3 × 4).",
    "calculator": true,
    "difficulty": 2,
    "type": "match",
    "verification": "verified",
    "options": [
      "Always",
      "Sometimes",
      "Never"
    ],
    "items": [
      "The sum of two even numbers is even.",
      "The sum of an odd and an even number is even.",
      "The product of two whole numbers is odd."
    ]
  },
  {
    "id": "VM-NAP7-R-053",
    "strand": "Probability",
    "skill": "Probability comparison",
    "prompt": "On this fair spinner, how many times as likely is A as D?",
    "answer": 3,
    "solution": "A occupies 3 sectors and D occupies 1, so A is three times as likely.",
    "calculator": true,
    "difficulty": 2,
    "type": "choice",
    "verification": "verified",
    "options": [
      2,
      6,
      4,
      3
    ],
    "visual": {
      "kind": "spinner",
      "sectors": [
        0,
        1,
        0,
        2,
        0,
        3
      ]
    }
  },
  {
    "id": "VM-NAP7-R-054",
    "strand": "Space and geometry",
    "skill": "Rotation",
    "prompt": "Shape A is turned 90° clockwise. Which labelled shape shows the result? The shape may be moved but not flipped.",
    "answer": "C",
    "solution": "The long vertical arm becomes a horizontal arm along the top; the short arm points down from its left end.",
    "calculator": true,
    "difficulty": 2,
    "type": "choice",
    "verification": "verified",
    "options": [
      "B",
      "C",
      "D",
      "E"
    ],
    "visual": {
      "kind": "shapes",
      "groups": [
        {
          "label": "A",
          "cells": [
            [
              0,
              0
            ],
            [
              0,
              1
            ],
            [
              0,
              2
            ],
            [
              1,
              2
            ]
          ]
        },
        {
          "label": "B",
          "cells": [
            [
              0,
              0
            ],
            [
              1,
              0
            ],
            [
              2,
              0
            ],
            [
              2,
              1
            ]
          ]
        },
        {
          "label": "C",
          "cells": [
            [
              0,
              0
            ],
            [
              1,
              0
            ],
            [
              2,
              0
            ],
            [
              0,
              1
            ]
          ]
        },
        {
          "label": "D",
          "cells": [
            [
              0,
              0
            ],
            [
              1,
              0
            ],
            [
              1,
              1
            ],
            [
              1,
              2
            ]
          ]
        },
        {
          "label": "E",
          "cells": [
            [
              0,
              1
            ],
            [
              1,
              1
            ],
            [
              2,
              1
            ],
            [
              2,
              0
            ]
          ]
        }
      ]
    }
  },
  {
    "id": "VM-NAP7-R-055",
    "strand": "Number",
    "skill": "Percentage change",
    "prompt": "The shaded strip shows the fraction of seats occupied. What percentage of seats is occupied now?",
    "answer": 80,
    "solution": "8 of 10 equal parts are occupied, so 8/10 × 100 = 80%.",
    "calculator": true,
    "difficulty": 2,
    "type": "choice",
    "verification": "verified",
    "options": [
      20,
      75,
      80,
      60
    ],
    "visual": {
      "kind": "fraction",
      "total": 10,
      "shaded": 8
    }
  },
  {
    "id": "VM-NAP7-R-056",
    "strand": "Space and geometry",
    "skill": "Coordinates",
    "prompt": "Which labelled point has equal horizontal and vertical coordinates?",
    "answer": 3,
    "solution": "Point 3 is (4,4); the others are (1,3), (2,5), (5,1).",
    "calculator": false,
    "difficulty": 1,
    "type": "choice",
    "verification": "verified",
    "options": [
      1,
      3,
      2,
      4
    ],
    "visual": {
      "kind": "labelled-grid",
      "points": [
        [
          1,
          3
        ],
        [
          2,
          5
        ],
        [
          4,
          4
        ],
        [
          5,
          1
        ]
      ]
    }
  },
  {
    "id": "VM-NAP7-R-057",
    "strand": "Statistics",
    "skill": "Comparing proportions",
    "prompt": "The table shows 40 students’ favourite fruits. What percentage chose pears?",
    "answer": 25,
    "solution": "Pears have 10 votes out of 40. 10 ÷ 40 × 100 = 25%.",
    "calculator": true,
    "difficulty": 2,
    "type": "choice",
    "verification": "verified",
    "options": [
      25,
      40,
      20,
      10
    ],
    "visual": {
      "kind": "table",
      "labels": [
        "Apple",
        "Pear",
        "Plum",
        "Peach"
      ],
      "values": [
        12,
        10,
        8,
        10
      ],
      "unit": "Students"
    }
  },
  {
    "id": "VM-NAP7-R-058",
    "strand": "Measurement",
    "skill": "Distance between positions",
    "prompt": "Two markers are placed on a 12 m straight track. One is 2.75 m from the left end and the other is 4.6 m from the right end. How far apart are they in metres?",
    "answer": 4.65,
    "solution": "The right marker is 12 − 4.6 = 7.4 m from the left. Distance = 7.4 − 2.75 = 4.65 m.",
    "calculator": true,
    "difficulty": 2,
    "type": "numeric",
    "verification": "verified",
    "visual": {
      "kind": "track",
      "length": 12,
      "left": 2.75,
      "right": 4.6
    }
  },
  {
    "id": "VM-NAP7-R-059",
    "strand": "Space and geometry",
    "skill": "Angles",
    "prompt": "The angle shown is one of two adjacent angles on a straight line. What is the other angle?",
    "answer": 80,
    "solution": "Shown angle is 100°. Adjacent angles on a straight line total 180°, leaving 80°.",
    "calculator": true,
    "difficulty": 2,
    "type": "choice",
    "verification": "verified",
    "options": [
      80,
      100,
      90,
      260
    ],
    "visual": {
      "kind": "angle",
      "degrees": 100
    }
  },
  {
    "id": "VM-NAP7-R-060",
    "strand": "Algebra",
    "skill": "Linear pattern",
    "prompt": "The table shows the number of beads used in bracelets of sizes 1 to 4. Which rule gives the number of beads for size n?",
    "answer": "4n + 2",
    "solution": "The count increases by 4 each size. Size 1 has 6 = 4 × 1 + 2; the rule fits all four.",
    "calculator": true,
    "difficulty": 3,
    "type": "choice",
    "verification": "verified",
    "options": [
      "4n + 2",
      "2n + 4",
      "4n",
      "6n"
    ],
    "visual": {
      "kind": "table",
      "labels": [
        "1",
        "2",
        "3",
        "4"
      ],
      "values": [
        6,
        10,
        14,
        18
      ],
      "unit": "Beads"
    }
  },
  {
    "id": "VM-NAP7-R-061",
    "strand": "Probability",
    "skill": "Two dice",
    "prompt": "Two fair six-sided dice are rolled and their scores are added. Select the two events that have the same probability.",
    "answer": [
      "Sum is 4",
      "Sum is 10"
    ],
    "solution": "Sum 4: (1,3), (2,2), (3,1). Sum 10: (4,6), (5,5), (6,4). Both have 3 of 36 outcomes. Sum 2 has one and sum 7 has six.",
    "calculator": true,
    "difficulty": 3,
    "type": "multi",
    "verification": "verified",
    "options": [
      "Sum is 2",
      "Sum is 4",
      "Sum is 7",
      "Sum is 10"
    ],
    "visual": {
      "kind": "matrix",
      "headers": [
        "Die 1 / Die 2",
        1,
        2,
        3,
        4,
        5,
        6
      ],
      "rows": [
        [
          1,
          2,
          3,
          4,
          5,
          6,
          7
        ],
        [
          2,
          3,
          4,
          5,
          6,
          7,
          8
        ],
        [
          3,
          4,
          5,
          6,
          7,
          8,
          9
        ],
        [
          4,
          5,
          6,
          7,
          8,
          9,
          10
        ],
        [
          5,
          6,
          7,
          8,
          9,
          10,
          11
        ],
        [
          6,
          7,
          8,
          9,
          10,
          11,
          12
        ]
      ]
    }
  },
  {
    "id": "VM-NAP7-R-062",
    "strand": "Measurement",
    "skill": "Length",
    "prompt": "The ruler shows the length of a model bridge. Each centimetre represents 4 metres on the real bridge. How long is the real bridge?",
    "answer": 24,
    "solution": "Model length 7 − 1 = 6 cm. 6 × 4 = 24 m.",
    "calculator": true,
    "difficulty": 2,
    "type": "numeric",
    "verification": "verified",
    "visual": {
      "kind": "ruler",
      "start": 1,
      "end": 7
    }
  },
  {
    "id": "VM-NAP7-R-063",
    "strand": "Number",
    "skill": "Comparing offers",
    "prompt": "A school needs 24 identical notebooks. Which offer gives the lowest total cost?",
    "answer": "C",
    "solution": "A: 24 × $2.40 = $57.60. B: 8 × $7 = $56. C: 4 × $13 = $52. D: 2 × $27 = $54.",
    "calculator": true,
    "difficulty": 3,
    "type": "choice",
    "verification": "verified",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "visual": {
      "kind": "matrix",
      "headers": [
        "Offer",
        "Pack size",
        "Price"
      ],
      "rows": [
        [
          "A",
          1,
          "$2.40"
        ],
        [
          "B",
          3,
          "$7"
        ],
        [
          "C",
          6,
          "$13"
        ],
        [
          "D",
          12,
          "$27"
        ]
      ]
    }
  },
  {
    "id": "VM-NAP7-R-064",
    "strand": "Statistics",
    "skill": "Data reasoning",
    "prompt": "The table shows how many cans four classes collected. Class B gives 5 cans to class A. Which class now has the fewest?",
    "answer": "B",
    "solution": "New totals: A 15, B 9, C 12, D 11. B is lowest.",
    "calculator": true,
    "difficulty": 2,
    "type": "choice",
    "verification": "verified",
    "options": [
      "D",
      "A",
      "B",
      "C"
    ],
    "visual": {
      "kind": "table",
      "labels": [
        "A",
        "B",
        "C",
        "D"
      ],
      "values": [
        10,
        14,
        12,
        11
      ],
      "unit": "Cans"
    }
  },
  {
    "id": "VM-NAP7-R-065",
    "strand": "Space and geometry",
    "skill": "Grid area",
    "prompt": "The points mark the corners of a square. Each grid square represents 3 square metres. What area does the square cover?",
    "answer": 27,
    "solution": "The square is 3 grid units on each side, covering 9 grid squares. 9 × 3 = 27 m².",
    "calculator": true,
    "difficulty": 3,
    "type": "choice",
    "verification": "verified",
    "options": [
      9,
      27,
      12,
      36
    ],
    "visual": {
      "kind": "labelled-grid",
      "points": [
        [
          1,
          1
        ],
        [
          4,
          1
        ],
        [
          4,
          4
        ],
        [
          1,
          4
        ]
      ]
    }
  },
  {
    "id": "VM-NAP7-R-066",
    "strand": "Measurement",
    "skill": "Volume from layers",
    "prompt": "A box has three complete layers of cubes. The diagram shows one layer. Four cubes are removed. How many cubes remain?",
    "answer": 32,
    "solution": "One layer has 4 × 3 = 12 cubes. Three layers contain 36. Removing four leaves 32.",
    "calculator": true,
    "difficulty": 2,
    "type": "numeric",
    "verification": "verified",
    "visual": {
      "kind": "shapes",
      "groups": [
        {
          "label": "One layer",
          "cells": [
            [
              0,
              0
            ],
            [
              0,
              1
            ],
            [
              0,
              2
            ],
            [
              1,
              0
            ],
            [
              1,
              1
            ],
            [
              1,
              2
            ],
            [
              2,
              0
            ],
            [
              2,
              1
            ],
            [
              2,
              2
            ],
            [
              3,
              0
            ],
            [
              3,
              1
            ],
            [
              3,
              2
            ]
          ]
        }
      ]
    }
  },
  {
    "id": "VM-NAP7-R-067",
    "strand": "Probability",
    "skill": "Chance",
    "prompt": "A fair spinner is shown. What is the probability of landing on a letter other than A or B?",
    "answer": "3/8",
    "solution": "C and D occupy 3 of 8 sectors combined.",
    "calculator": true,
    "difficulty": 2,
    "type": "choice",
    "verification": "verified",
    "options": [
      "3/8",
      "1/2",
      "1/8",
      "5/8"
    ],
    "visual": {
      "kind": "spinner",
      "sectors": [
        0,
        1,
        2,
        0,
        3,
        1,
        2,
        0
      ]
    }
  },
  {
    "id": "VM-NAP7-R-068",
    "strand": "Measurement",
    "skill": "Time",
    "prompt": "The clock shows the time in Perth. A town is 2 hours ahead. What time is it there if the clock shows morning?",
    "answer": "12:20 pm",
    "solution": "10:20 am plus 2 hours is 12:20 pm.",
    "calculator": true,
    "difficulty": 2,
    "type": "choice",
    "verification": "verified",
    "options": [
      "11:20 am",
      "12:20 pm",
      "8:20 am",
      "12:20 am"
    ],
    "visual": {
      "kind": "clock",
      "hour": 10,
      "minute": 20
    }
  },
  {
    "id": "VM-NAP7-R-069",
    "strand": "Space and geometry",
    "skill": "Angles",
    "prompt": "A robot turns through the angle shown twice in the same direction. What total angle has it turned through?",
    "answer": 180,
    "solution": "The angle is 90°. Two turns total 180°.",
    "calculator": false,
    "difficulty": 1,
    "type": "choice",
    "verification": "verified",
    "options": [
      270,
      180,
      90,
      360
    ],
    "visual": {
      "kind": "angle",
      "degrees": 90
    }
  },
  {
    "id": "VM-NAP7-R-070",
    "strand": "Statistics",
    "skill": "Data interpretation",
    "prompt": "The graph shows four days of sales. The shop sold at least 15 items on how many days?",
    "answer": 3,
    "solution": "The values are 10,15,20,15. Three are at least 15.",
    "calculator": false,
    "difficulty": 1,
    "type": "choice",
    "verification": "verified",
    "options": [
      2,
      4,
      1,
      3
    ],
    "visual": {
      "kind": "bars",
      "labels": [
        "Mon",
        "Tue",
        "Wed",
        "Thu"
      ],
      "values": [
        10,
        15,
        20,
        15
      ],
      "unit": "Items"
    }
  },
  {
    "id": "VM-NAP7-R-071",
    "strand": "Number",
    "skill": "Remainders",
    "prompt": "A minibus seats 14 passengers. There are 83 students and 5 teachers travelling. What is the smallest number of minibuses needed?",
    "answer": 7,
    "solution": "88 passengers; 6 buses seat 84, so a seventh is needed.",
    "calculator": true,
    "difficulty": 3,
    "type": "numeric",
    "verification": "verified"
  },
  {
    "id": "VM-NAP7-R-072",
    "strand": "Number",
    "skill": "Money",
    "prompt": "A $50 voucher is used to buy three notebooks at $6.80 each and a bag for $24.50. How much credit remains?",
    "answer": 5.1,
    "solution": "3 × 6.80 = 20.40; total 44.90; 50 − 44.90 = 5.10.",
    "calculator": true,
    "difficulty": 2,
    "type": "numeric",
    "verification": "verified"
  },
  {
    "id": "VM-NAP7-R-073",
    "strand": "Number",
    "skill": "Estimation",
    "prompt": "A fundraiser sells 198 tickets at $9.95 each. Which amount is closest to the money collected?",
    "answer": 2000,
    "solution": "Round to 200 tickets at $10 each: about $2000.",
    "calculator": false,
    "difficulty": 2,
    "type": "choice",
    "verification": "verified",
    "options": [
      2000,
      200,
      1000,
      3000
    ]
  },
  {
    "id": "VM-NAP7-R-074",
    "strand": "Algebra",
    "skill": "Expressions",
    "prompt": "A club charges $12 to join and $4 for each visit. Which expression gives the total cost for v visits?",
    "answer": "12 + 4v",
    "solution": "The joining fee is paid once; the visit charge is multiplied by v.",
    "calculator": false,
    "difficulty": 2,
    "type": "choice",
    "verification": "verified",
    "options": [
      "16v",
      "4(v + 12)",
      "12 + 4v",
      "12v + 4"
    ]
  },
  {
    "id": "VM-NAP7-R-075",
    "strand": "Number",
    "skill": "Integers",
    "prompt": "A lift starts on level −2. It goes up 7 levels, then down 3. Which level does it reach?",
    "answer": 2,
    "solution": "−2 + 7 = 5; 5 − 3 = 2.",
    "calculator": false,
    "difficulty": 2,
    "type": "choice",
    "verification": "verified",
    "options": [
      -2,
      8,
      2,
      4
    ]
  },
  {
    "id": "VM-NAP7-R-076",
    "strand": "Measurement",
    "skill": "Mass",
    "prompt": "A parcel weighs 1.35 kg. Its packaging weighs 180 g. What is the mass of the contents in grams?",
    "answer": 1170,
    "solution": "1.35 kg = 1350 g; 1350 − 180 = 1170 g.",
    "calculator": true,
    "difficulty": 2,
    "type": "numeric",
    "verification": "verified"
  },
  {
    "id": "VM-NAP7-R-077",
    "strand": "Number",
    "skill": "Rates",
    "prompt": "A 750 g bag of rice costs $3.60. A 1 kg bag costs $4.50. Which is cheaper per kilogram?",
    "answer": "1 kg bag",
    "solution": "750 g bag costs 3.60 ÷ 0.75 = $4.80/kg, more than $4.50/kg.",
    "calculator": true,
    "difficulty": 3,
    "type": "choice",
    "verification": "verified",
    "options": [
      "Cannot be determined",
      "1 kg bag",
      "750 g bag",
      "Both cost the same"
    ]
  },
  {
    "id": "VM-NAP7-R-078",
    "strand": "Algebra",
    "skill": "Equations",
    "prompt": "Two identical sandwiches and a $3 drink cost $17. What does one sandwich cost?",
    "answer": 7,
    "solution": "Subtract the drink: 17 − 3 = 14. Divide by two = $7.",
    "calculator": false,
    "difficulty": 2,
    "type": "choice",
    "verification": "verified",
    "options": [
      14,
      7,
      10,
      8.5
    ]
  },
  {
    "id": "VM-NAP7-R-079",
    "strand": "Probability",
    "skill": "Without replacement",
    "prompt": "A box contains one red, one blue and one green token. Two are drawn without replacement. Which result cannot occur?",
    "answer": "Two green tokens",
    "solution": "There is only one green token and it cannot be drawn twice.",
    "calculator": false,
    "difficulty": 1,
    "type": "choice",
    "verification": "verified",
    "options": [
      "Green then red",
      "Two green tokens",
      "Red then blue",
      "Blue then green"
    ]
  },
  {
    "id": "VM-NAP7-R-080",
    "strand": "Space and geometry",
    "skill": "Direction",
    "prompt": "A cyclist faces south, turns left through a quarter turn, then turns around. Which direction is the cyclist facing?",
    "answer": "West",
    "solution": "Facing south, left is east. A half turn from east faces west.",
    "calculator": false,
    "difficulty": 2,
    "type": "choice",
    "verification": "verified",
    "options": [
      "East",
      "West",
      "South",
      "North"
    ]
  },
  {
    "id": "VM-NAP7-R-081",
    "strand": "Number",
    "skill": "Discount",
    "prompt": "A jacket priced at $80 is reduced by 15%. What is the sale price?",
    "answer": 68,
    "solution": "15% of 80 = 12. Subtract: 80 − 12 = 68.",
    "calculator": true,
    "difficulty": 2,
    "type": "choice",
    "verification": "verified",
    "options": [
      12,
      68,
      65,
      72
    ]
  },
  {
    "id": "VM-NAP7-R-082",
    "strand": "Algebra",
    "skill": "Inverse reasoning",
    "prompt": "A number machine doubles its input and subtracts 9. The output is 17. What was the input?",
    "answer": 13,
    "solution": "Reverse the subtraction: 17 + 9 = 26. Reverse doubling: 26 ÷ 2 = 13.",
    "calculator": true,
    "difficulty": 2,
    "type": "numeric",
    "verification": "verified"
  },
  {
    "id": "VM-NAP7-R-083",
    "strand": "Measurement",
    "skill": "Area",
    "prompt": "A rectangular room is 5 m by 4 m. A rug covers 6 square metres. How much floor remains uncovered?",
    "answer": 14,
    "solution": "Floor area 5 × 4 = 20 m². Subtract 6 = 14 m².",
    "calculator": true,
    "difficulty": 2,
    "type": "choice",
    "verification": "verified",
    "options": [
      14,
      20,
      9,
      26
    ]
  },
  {
    "id": "VM-NAP7-R-084",
    "strand": "Number",
    "skill": "Ratio",
    "prompt": "A drink is mixed using 2 cups of concentrate for every 5 cups of water. How many cups of water are needed for 6 cups of concentrate?",
    "answer": 15,
    "solution": "6 is three times 2, so use 3 × 5 = 15 cups.",
    "calculator": true,
    "difficulty": 2,
    "type": "choice",
    "verification": "verified",
    "options": [
      10,
      30,
      12,
      15
    ]
  },
  {
    "id": "VM-NAP7-R-085",
    "strand": "Statistics",
    "skill": "Median",
    "prompt": "Five race times in seconds are 24, 19, 22, 25 and 20. Which time is the middle value when ordered?",
    "answer": 22,
    "solution": "Order: 19,20,22,24,25. The third is 22.",
    "calculator": false,
    "difficulty": 2,
    "type": "choice",
    "verification": "verified",
    "options": [
      22,
      25,
      24,
      20
    ]
  },
  {
    "id": "VM-NAP7-R-086",
    "strand": "Number",
    "skill": "Decimal comparison",
    "prompt": "Four swimmers record 12.09, 12.9, 12.19 and 12.1 seconds. Which is the fastest time?",
    "answer": 12.09,
    "solution": "Compare hundredths: 12.09 < 12.10 < 12.19 < 12.90.",
    "calculator": false,
    "difficulty": 2,
    "type": "choice",
    "verification": "verified",
    "options": [
      12.19,
      12.1,
      12.09,
      12.9
    ]
  },
  {
    "id": "VM-NAP7-R-087",
    "strand": "Algebra",
    "skill": "Patterns",
    "prompt": "A fence has 4 posts in its first section. Each extra section adds 3 posts. How many sections can be built with exactly 25 posts?",
    "answer": 8,
    "solution": "After the first section, 21 posts remain. 21 ÷ 3 = 7 extra sections; total 8.",
    "calculator": true,
    "difficulty": 3,
    "type": "choice",
    "verification": "verified",
    "options": [
      9,
      6,
      8,
      7
    ]
  },
  {
    "id": "VM-NAP7-R-088",
    "strand": "Measurement",
    "skill": "Volume",
    "prompt": "A box holds 6 rows of 4 cubes in each layer. It has 3 complete layers. How many cubes fit?",
    "answer": 72,
    "solution": "One layer holds 6 × 4 = 24 cubes; 3 layers hold 72.",
    "calculator": false,
    "difficulty": 2,
    "type": "choice",
    "verification": "verified",
    "options": [
      24,
      72,
      48,
      36
    ]
  },
  {
    "id": "VM-NAP7-R-089",
    "strand": "Number",
    "skill": "Factors",
    "prompt": "A teacher has 36 pencils and 48 erasers. She makes identical packs with no leftovers. What is the greatest number of packs possible?",
    "answer": 12,
    "solution": "The greatest common factor of 36 and 48 is 12; each pack has 3 pencils and 4 erasers.",
    "calculator": true,
    "difficulty": 3,
    "type": "numeric",
    "verification": "verified"
  },
  {
    "id": "VM-NAP7-R-090",
    "strand": "Probability",
    "skill": "Experimental probability",
    "prompt": "A coin is tossed 50 times and lands heads 28 times. What percentage of these tosses were heads?",
    "answer": 56,
    "solution": "28 ÷ 50 × 100 = 56%.",
    "calculator": true,
    "difficulty": 2,
    "type": "choice",
    "verification": "verified",
    "options": [
      28,
      50,
      44,
      56
    ]
  },
  {
    "id": "VM-NAP7-R-091",
    "strand": "Space and geometry",
    "skill": "Properties",
    "prompt": "A quadrilateral has four equal sides and no right angles. Which name must describe it?",
    "answer": "Rhombus",
    "solution": "Four equal sides define a rhombus; the absence of right angles rules out a square.",
    "calculator": false,
    "difficulty": 2,
    "type": "choice",
    "verification": "verified",
    "options": [
      "Rhombus",
      "Square",
      "Rectangle",
      "Trapezium with exactly one pair of parallel sides"
    ]
  },
  {
    "id": "VM-NAP7-R-092",
    "strand": "Number",
    "skill": "Fraction comparison",
    "prompt": "Mia completes 3/5 of a trail and Leo completes 5/8 of the same trail. Who has walked further?",
    "answer": "Leo",
    "solution": "3/5 = 24/40; 5/8 = 25/40. Leo has walked further.",
    "calculator": true,
    "difficulty": 2,
    "type": "choice",
    "verification": "verified",
    "options": [
      "Leo",
      "Cannot be determined",
      "Both the same",
      "Mia"
    ]
  },
  {
    "id": "VM-NAP7-R-093",
    "strand": "Algebra",
    "skill": "Equality",
    "prompt": "A balance holds 3 identical bags and a 2 kg weight on one side, and 14 kg on the other. What is the mass of one bag in kilograms?",
    "answer": 4,
    "solution": "3 bags weigh 14 − 2 = 12 kg; one weighs 4 kg.",
    "calculator": false,
    "difficulty": 2,
    "type": "choice",
    "verification": "verified",
    "options": [
      6,
      3,
      12,
      4
    ]
  },
  {
    "id": "VM-NAP7-R-094",
    "strand": "Measurement",
    "skill": "Time planning",
    "prompt": "A bus leaves every 18 minutes starting at 7:00 am. A passenger arrives at 7:41 am. How many minutes must they wait?",
    "answer": 13,
    "solution": "Departures are 7:00, 7:18, 7:36, 7:54. Wait 54 − 41 = 13 minutes.",
    "calculator": true,
    "difficulty": 2,
    "type": "numeric",
    "verification": "verified"
  },
  {
    "id": "VM-NAP7-R-095",
    "strand": "Number",
    "skill": "Percent reasoning",
    "prompt": "A school has 240 students. One quarter are in the choir. Of the choir, 10% play guitar. How many choir members play guitar?",
    "answer": 6,
    "solution": "240 ÷ 4 = 60 choir members. 10% of 60 = 6.",
    "calculator": true,
    "difficulty": 3,
    "type": "choice",
    "verification": "verified",
    "options": [
      24,
      18,
      60,
      6
    ]
  },
  {
    "id": "VM-NAP7-R-096",
    "strand": "Statistics",
    "skill": "Mean reasoning",
    "prompt": "Four players average 12 points each. Three score 9, 15 and 11. What does the fourth score?",
    "answer": 13,
    "solution": "Total 4 × 12 = 48. Known total 35. Missing score 48 − 35 = 13.",
    "calculator": true,
    "difficulty": 3,
    "type": "numeric",
    "verification": "verified"
  },
  {
    "id": "VM-NAP7-R-097",
    "strand": "Number",
    "skill": "Division",
    "prompt": "A bakery packs 157 rolls into bags of 6. How many rolls are left after making as many full bags as possible?",
    "answer": 1,
    "solution": "26 × 6 = 156, leaving 1.",
    "calculator": false,
    "difficulty": 2,
    "type": "choice",
    "verification": "verified",
    "options": [
      1,
      6,
      25,
      5
    ]
  },
  {
    "id": "VM-NAP7-R-098",
    "strand": "Algebra",
    "skill": "Rules",
    "prompt": "A taxi charges $5 plus $2 per kilometre. Another charges $9 plus $1 per kilometre. At what distance do they cost the same?",
    "answer": 4,
    "solution": "5 + 2d = 9 + d, so d = 4 km. Both cost $13.",
    "calculator": true,
    "difficulty": 3,
    "type": "choice",
    "verification": "verified",
    "options": [
      4,
      5,
      2,
      9
    ]
  },
  {
    "id": "VM-NAP7-R-099",
    "strand": "Measurement",
    "skill": "Perimeter",
    "prompt": "A rectangular enclosure is 12 m long and 7 m wide. A 2 m opening is left for a gate. How many metres of fencing are needed?",
    "answer": 36,
    "solution": "Perimeter 2 × (12 + 7) = 38 m. Subtract opening 2 m = 36.",
    "calculator": true,
    "difficulty": 2,
    "type": "numeric",
    "verification": "verified"
  },
  {
    "id": "VM-NAP7-R-100",
    "strand": "Number",
    "skill": "Multiples",
    "prompt": "Two lights flash together now. One flashes every 6 seconds and the other every 8 seconds. After how many seconds will they next flash together?",
    "answer": 24,
    "solution": "Multiples of 6: 6,12,18,24. Multiples of 8: 8,16,24. First common multiple is 24.",
    "calculator": false,
    "difficulty": 3,
    "type": "choice",
    "verification": "verified",
    "options": [
      48,
      14,
      12,
      24
    ]
  },
  {
    "id": "VM-NAP7-R-101",
    "strand": "Probability",
    "skill": "Chance",
    "prompt": "A bag contains 4 red and 6 blue beads. How many red beads must be added to make red and blue equally likely?",
    "answer": 2,
    "solution": "There must be 6 red beads to match 6 blue. Add 2.",
    "calculator": false,
    "difficulty": 2,
    "type": "choice",
    "verification": "verified",
    "options": [
      10,
      6,
      2,
      4
    ]
  },
  {
    "id": "VM-NAP7-R-102",
    "strand": "Space and geometry",
    "skill": "Symmetry",
    "prompt": "A rectangle is twice as long as it is wide. How many lines of reflection symmetry does it have?",
    "answer": 2,
    "solution": "Only the horizontal and vertical lines through its centre work; diagonals do not.",
    "calculator": false,
    "difficulty": 2,
    "type": "choice",
    "verification": "verified",
    "options": [
      1,
      0,
      2,
      4
    ]
  },
  {
    "id": "VM-NAP7-R-103",
    "strand": "Number",
    "skill": "Money",
    "prompt": "A shop offers 3 pens for $5. Individual pens cost $2. How much is saved by buying 9 pens using the offer?",
    "answer": 3,
    "solution": "Three offers cost $15. Nine individual pens cost $18. Saving $3.",
    "calculator": true,
    "difficulty": 2,
    "type": "choice",
    "verification": "verified",
    "options": [
      5,
      3,
      9,
      6
    ]
  },
  {
    "id": "VM-NAP7-R-104",
    "strand": "Algebra",
    "skill": "Sequences",
    "prompt": "A sequence starts at 42 and decreases by 4 each term. Which number is not in the sequence?",
    "answer": "25",
    "solution": "Terms include 42,38,34,30,26,22. All are even; 25 is not.",
    "calculator": false,
    "difficulty": 2,
    "type": "choice",
    "verification": "verified",
    "options": [
      "34",
      "26",
      "25",
      "30"
    ]
  },
  {
    "id": "VM-NAP7-R-105",
    "strand": "Measurement",
    "skill": "Units",
    "prompt": "A walking track is 2.4 km long. A runner completes it twice and then runs another 350 m. How far does the runner travel in metres?",
    "answer": 5150,
    "solution": "2 × 2400 + 350 = 5150 m.",
    "calculator": true,
    "difficulty": 2,
    "type": "numeric",
    "verification": "verified"
  },
  {
    "id": "VM-NAP7-R-106",
    "strand": "Number",
    "skill": "Fraction sharing",
    "prompt": "Three friends share 2 pizzas equally. What fraction of one pizza does each receive?",
    "answer": "2/3",
    "solution": "Divide 2 whole pizzas by 3 people = 2/3 each.",
    "calculator": false,
    "difficulty": 2,
    "type": "choice",
    "verification": "verified",
    "options": [
      "1/6",
      "2/3",
      "3/2",
      "1/3"
    ]
  },
  {
    "id": "VM-NAP7-R-107",
    "strand": "Statistics",
    "skill": "Sampling",
    "prompt": "A school wants to estimate how many students walk to school. Which survey is most likely to represent the whole school?",
    "answer": "Random students from every year group",
    "solution": "Sampling across all year groups reduces bias from selecting a particular travel group.",
    "calculator": false,
    "difficulty": 2,
    "type": "choice",
    "verification": "verified",
    "options": [
      "Only students at the bike racks",
      "Random students from every year group",
      "Only students who arrive early",
      "Only students in one class"
    ]
  },
  {
    "id": "VM-NAP7-R-108",
    "strand": "Algebra",
    "skill": "Expressions",
    "prompt": "A garden has n rows of 8 plants and 5 extra plants. Which expression gives the total?",
    "answer": "8n + 5",
    "solution": "Each row contributes 8 plants, so n rows give 8n; add 5 once.",
    "calculator": false,
    "difficulty": 2,
    "type": "choice",
    "verification": "verified",
    "options": [
      "8n + 5",
      "13n",
      "5n + 8",
      "8(n + 5)"
    ]
  },
  {
    "id": "VM-NAP7-R-109",
    "strand": "Number",
    "skill": "Proportion",
    "prompt": "A recipe for 4 people uses 300 g of pasta. How much is needed for 10 people?",
    "answer": 750,
    "solution": "Each person needs 75 g; 10 × 75 = 750 g.",
    "calculator": true,
    "difficulty": 2,
    "type": "choice",
    "verification": "verified",
    "options": [
      900,
      600,
      750,
      1200
    ]
  },
  {
    "id": "VM-NAP7-R-110",
    "strand": "Measurement",
    "skill": "Capacity",
    "prompt": "A 3 L container is filled using a 400 mL cup. After seven full cups, how much more water is needed?",
    "answer": 200,
    "solution": "Seven cups = 2800 mL. 3000 − 2800 = 200 mL.",
    "calculator": true,
    "difficulty": 2,
    "type": "numeric",
    "verification": "verified"
  },
  {
    "id": "VM-NAP7-R-111",
    "strand": "Space and geometry",
    "skill": "Angles",
    "prompt": "A triangle has two equal angles and a third angle of 40°. What is the size of each equal angle?",
    "answer": 70,
    "solution": "Triangle angles sum to 180°. Remaining 140° is shared equally: 70°.",
    "calculator": true,
    "difficulty": 2,
    "type": "choice",
    "verification": "verified",
    "options": [
      70,
      80,
      40,
      140
    ]
  },
  {
    "id": "VM-NAP7-R-112",
    "strand": "Number",
    "skill": "Rounding",
    "prompt": "A stadium attendance is reported as 4600 rounded to the nearest hundred. Which actual attendance could give this result?",
    "answer": 4649,
    "solution": "Numbers 4550 through 4649 round to 4600.",
    "calculator": false,
    "difficulty": 3,
    "type": "choice",
    "verification": "verified",
    "options": [
      4700,
      4549,
      4649,
      4651
    ]
  },
  {
    "id": "VM-NAP7-R-113",
    "strand": "Algebra",
    "skill": "Unknown quantity",
    "prompt": "A school buys 5 boxes of markers. Each box has the same number. After giving away 8 markers, 52 remain. How many were in each box?",
    "answer": 12,
    "solution": "Originally 52 + 8 = 60 markers. Divide by 5 = 12.",
    "calculator": true,
    "difficulty": 2,
    "type": "numeric",
    "verification": "verified"
  },
  {
    "id": "VM-NAP7-R-114",
    "strand": "Probability",
    "skill": "Probability",
    "prompt": "A fair six-sided die is rolled. Which event is least likely?",
    "answer": "Rolling a multiple of 5",
    "solution": "Only 5 is a multiple of 5; other events have 3,3,4 outcomes.",
    "calculator": false,
    "difficulty": 2,
    "type": "choice",
    "verification": "verified",
    "options": [
      "Rolling more than 2",
      "Rolling less than 4",
      "Rolling a multiple of 5",
      "Rolling an even number"
    ]
  },
  {
    "id": "VM-NAP7-R-115",
    "strand": "Number",
    "skill": "Integer difference",
    "prompt": "At dawn the temperature is −4°C. By noon it is 9°C. By how many degrees has it risen?",
    "answer": 13,
    "solution": "From −4 to 0 is 4 degrees, then 9 more = 13.",
    "calculator": false,
    "difficulty": 2,
    "type": "choice",
    "verification": "verified",
    "options": [
      9,
      5,
      4,
      13
    ]
  },
  {
    "id": "VM-NAP7-R-116",
    "strand": "Measurement",
    "skill": "Scale",
    "prompt": "On a map, 1 cm represents 250 m. A path measures 6 cm. What is its real length in kilometres?",
    "answer": 1.5,
    "solution": "6 × 250 = 1500 m = 1.5 km.",
    "calculator": true,
    "difficulty": 2,
    "type": "choice",
    "verification": "verified",
    "options": [
      1.5,
      1500,
      0.15,
      15
    ]
  },
  {
    "id": "VM-NAP7-R-117",
    "strand": "Statistics",
    "skill": "Mode",
    "prompt": "A shoe shop records sizes 5, 6, 7, 6, 8, 7, 6. Which size should it restock first if it uses the most frequent size?",
    "answer": 6,
    "solution": "Size 6 appears three times, more than any other size.",
    "calculator": false,
    "difficulty": 2,
    "type": "choice",
    "verification": "verified",
    "options": [
      8,
      6,
      5,
      7
    ]
  },
  {
    "id": "VM-NAP7-R-118",
    "strand": "Number",
    "skill": "Percentages",
    "prompt": "A price rises from $40 to $50. What is the percentage increase?",
    "answer": 25,
    "solution": "Increase $10; divide by original $40 and multiply by 100 = 25%.",
    "calculator": true,
    "difficulty": 3,
    "type": "choice",
    "verification": "verified",
    "options": [
      20,
      25,
      125,
      10
    ]
  },
  {
    "id": "VM-NAP7-R-119",
    "strand": "Algebra",
    "skill": "Comparing rules",
    "prompt": "A hall has 10 seats in the first row and 2 more in each following row. How many seats are in row 6?",
    "answer": 20,
    "solution": "Five increases after row 1: 10 + 5 × 2 = 20.",
    "calculator": true,
    "difficulty": 2,
    "type": "choice",
    "verification": "verified",
    "options": [
      60,
      22,
      12,
      20
    ]
  },
  {
    "id": "VM-NAP7-R-120",
    "strand": "Space and geometry",
    "skill": "Turns",
    "prompt": "A wheel makes three quarter turns clockwise. What single anticlockwise turn ends in the same position?",
    "answer": "Quarter turn",
    "solution": "270° clockwise is equivalent to 90° anticlockwise.",
    "calculator": false,
    "difficulty": 2,
    "type": "choice",
    "verification": "verified",
    "options": [
      "Half turn",
      "Quarter turn",
      "Full turn",
      "Three-quarter turn"
    ]
  },
  {
    "id": "VM-NAP7-R-121",
    "strand": "Number",
    "skill": "Fractions",
    "prompt": "A bottle is 3/4 full. Half of the water is drunk. What fraction of the bottle is still filled?",
    "answer": "3/8",
    "solution": "Half of 3/4 is 3/8.",
    "calculator": false,
    "difficulty": 2,
    "type": "choice",
    "verification": "verified",
    "options": [
      "3/8",
      "1/4",
      "1/2",
      "3/4"
    ]
  },
  {
    "id": "VM-NAP7-R-122",
    "strand": "Measurement",
    "skill": "Mass",
    "prompt": "A scale can hold at most 5 kg. A basket weighs 650 g and each apple weighs 150 g. What is the greatest number of apples that can be weighed in the basket?",
    "answer": 29,
    "solution": "Available mass 5000 − 650 = 4350 g. 4350 ÷ 150 = 29.",
    "calculator": true,
    "difficulty": 3,
    "type": "numeric",
    "verification": "verified"
  },
  {
    "id": "VM-NAP7-R-123",
    "strand": "Algebra",
    "skill": "Reasoning",
    "prompt": "A number is increased by 6 and the result is tripled. Which expression represents this for a starting number x?",
    "answer": "3(x + 6)",
    "solution": "Add 6 first, then multiply the entire sum by 3.",
    "calculator": false,
    "difficulty": 2,
    "type": "choice",
    "verification": "verified",
    "options": [
      "3(x + 6)",
      "x + 18",
      "6(x + 3)",
      "3x + 6"
    ]
  },
  {
    "id": "VM-NAP7-R-124",
    "strand": "Number",
    "skill": "Financial reasoning",
    "prompt": "A student has $18 saved and adds $7 each week. After how many whole weeks can they first afford a $65 ticket?",
    "answer": 7,
    "solution": "Need $47 more. Six weeks gives $42; seven gives $49, enough.",
    "calculator": true,
    "difficulty": 3,
    "type": "choice",
    "verification": "verified",
    "options": [
      7,
      6,
      8,
      9
    ]
  },
  {
    "id": "VM-NAP7-R-125",
    "strand": "Space and geometry",
    "skill": "Spatial reasoning",
    "prompt": "A cube has a sticker on every face except the bottom. How many stickers are used?",
    "answer": 5,
    "solution": "A cube has six faces. Excluding one leaves five.",
    "calculator": false,
    "difficulty": 1,
    "type": "choice",
    "verification": "verified",
    "options": [
      6,
      4,
      5,
      8
    ]
  },
  {
    "id": "VM-NAP7-R-126",
    "strand": "Statistics",
    "skill": "Missing graph scale",
    "prompt": "The graph has lost its vertical scale. B represents 20 more responses than A. How many responses does C represent?",
    "answer": 5,
    "solution": "B is 4 grid intervals above A. Each interval is 20 ÷ 4 = 5. C has 1 intervals, so 1 × 5 = 5.",
    "calculator": true,
    "difficulty": 3,
    "type": "numeric",
    "verification": "verified",
    "visual": {
      "kind": "missing-bars",
      "values": [
        2,
        6,
        1
      ],
      "labels": [
        "A",
        "B",
        "C"
      ]
    }
  },
  {
    "id": "VM-NAP7-R-127",
    "strand": "Statistics",
    "skill": "Two-way table",
    "prompt": "The table records visitors. There were 21 morning visitors and 17 visitors who arrived by bus. Find the two missing values, X then Y.",
    "answer": [
      12,
      8
    ],
    "solution": "Morning: 21 − 9 = 12. Bus: 17 − 9 = 8.",
    "calculator": true,
    "difficulty": 3,
    "type": "fields",
    "verification": "verified",
    "visual": {
      "kind": "matrix",
      "headers": [
        "Time",
        "Walk",
        "Bus"
      ],
      "rows": [
        [
          "Morning",
          "X",
          9
        ],
        [
          "Afternoon",
          6,
          "Y"
        ]
      ]
    },
    "items": [
      "X",
      "Y"
    ]
  },
  {
    "id": "VM-NAP7-R-128",
    "strand": "Space and geometry",
    "skill": "Perimeter of tiles",
    "prompt": "Each square tile has side length 1 cm. What is the perimeter of shape A?",
    "answer": 14,
    "solution": "The horizontal edges total 8 cm and vertical edges total 6 cm. Perimeter = 14 cm.",
    "calculator": false,
    "difficulty": 2,
    "type": "numeric",
    "verification": "verified",
    "visual": {
      "kind": "shapes",
      "groups": [
        {
          "label": "A",
          "cells": [
            [
              0,
              0
            ],
            [
              1,
              0
            ],
            [
              2,
              0
            ],
            [
              3,
              0
            ],
            [
              0,
              1
            ],
            [
              0,
              2
            ]
          ]
        }
      ]
    }
  },
  {
    "id": "VM-NAP7-R-129",
    "strand": "Space and geometry",
    "skill": "Area comparison",
    "prompt": "Each small square has area 1 square unit. How many more square units are in B than A?",
    "answer": 3,
    "solution": "A contains 3 squares. B contains 3 × 2 = 6. Difference = 3.",
    "calculator": false,
    "difficulty": 2,
    "type": "numeric",
    "verification": "verified",
    "visual": {
      "kind": "shapes",
      "groups": [
        {
          "label": "A",
          "cells": [
            [
              0,
              0
            ],
            [
              1,
              0
            ],
            [
              2,
              0
            ]
          ]
        },
        {
          "label": "B",
          "cells": [
            [
              0,
              0
            ],
            [
              0,
              1
            ],
            [
              1,
              0
            ],
            [
              1,
              1
            ],
            [
              2,
              0
            ],
            [
              2,
              1
            ]
          ]
        }
      ]
    }
  },
  {
    "id": "VM-NAP7-R-130",
    "strand": "Algebra",
    "skill": "Pattern rule",
    "prompt": "The table shows the number of clips needed for a display. The same increase continues each time. How many clips are needed for display 7?",
    "answer": 23,
    "solution": "The increase is 3 clips. From display 1 to 7 there are 6 increases. 5 + 6 × 3 = 23.",
    "calculator": true,
    "difficulty": 3,
    "type": "numeric",
    "verification": "verified",
    "visual": {
      "kind": "matrix",
      "headers": [
        "Display",
        1,
        2,
        3,
        4
      ],
      "rows": [
        [
          "Clips",
          5,
          8,
          11,
          14
        ]
      ]
    }
  },
  {
    "id": "VM-NAP7-R-131",
    "strand": "Algebra",
    "skill": "Comparing plans",
    "prompt": "A club offers two payment plans. For 5 visits, how much cheaper is plan B than plan A?",
    "answer": 11,
    "solution": "A costs 5 × 8 = 40. B costs 9 + 5 × 4 = 29. Subtract to get 11.",
    "calculator": true,
    "difficulty": 3,
    "type": "numeric",
    "verification": "verified",
    "visual": {
      "kind": "matrix",
      "headers": [
        "Plan",
        "Joining fee ($)",
        "Each visit ($)"
      ],
      "rows": [
        [
          "A",
          0,
          8
        ],
        [
          "B",
          9,
          4
        ]
      ]
    }
  },
  {
    "id": "VM-NAP7-R-132",
    "strand": "Measurement",
    "skill": "Area excluding a section",
    "prompt": "The diagram shows a rectangular board with a rectangular sign. What area of the board is not covered by the sign, in square centimetres?",
    "answer": 26,
    "solution": "Board: 8 × 4 = 32. Sign: 3 × 2 = 6. Uncovered area = 26.",
    "calculator": true,
    "difficulty": 3,
    "type": "numeric",
    "verification": "verified",
    "visual": {
      "kind": "board",
      "outer": [
        8,
        4
      ],
      "inner": [
        3,
        2
      ]
    }
  },
  {
    "id": "VM-NAP7-R-133",
    "strand": "Measurement",
    "skill": "Distance between markers",
    "prompt": "Two markers are shown on a straight path. How far apart are they in metres?",
    "answer": 10,
    "solution": "Subtract both end distances from the total: 20 − 4 − 6 = 10.",
    "calculator": true,
    "difficulty": 3,
    "type": "numeric",
    "verification": "verified",
    "visual": {
      "kind": "track",
      "length": 20,
      "left": 4,
      "right": 6
    }
  },
  {
    "id": "VM-NAP7-R-134",
    "strand": "Statistics",
    "skill": "Comparing data",
    "prompt": "The graph shows the number of seedlings in four trays. How many seedlings must be moved from C to A so that these two trays contain equal numbers?",
    "answer": 3,
    "solution": "C has 8 and A has 2. The difference is 6. Moving one reduces the difference by 2, so move 3.",
    "calculator": true,
    "difficulty": 3,
    "type": "numeric",
    "verification": "verified",
    "visual": {
      "kind": "bars",
      "values": [
        2,
        5,
        8,
        4
      ],
      "labels": [
        "A",
        "B",
        "C",
        "D"
      ],
      "unit": "Seedlings"
    }
  },
  {
    "id": "VM-NAP7-R-135",
    "strand": "Number",
    "skill": "Fraction of a collection",
    "prompt": "The strip represents a collection of 32 badges. The shaded badges are damaged. How many undamaged badges are there?",
    "answer": 20,
    "solution": "5 of 8 equal parts are unshaded. Each part represents 4 badges. 5 × 4 = 20.",
    "calculator": false,
    "difficulty": 2,
    "type": "numeric",
    "verification": "verified",
    "visual": {
      "kind": "fraction",
      "total": 8,
      "shaded": 3
    }
  },
  {
    "id": "VM-NAP7-R-136",
    "strand": "Space and geometry",
    "skill": "Grid movement",
    "prompt": "A marker starts at point 2. It moves 1 units left and 3 units down. Which point does it reach?",
    "answer": 1,
    "solution": "Add the horizontal and vertical changes to the starting coordinates. The result is (1, 1), point 1.",
    "calculator": false,
    "difficulty": 1,
    "type": "choice",
    "verification": "verified",
    "visual": {
      "kind": "labelled-grid",
      "points": [
        [
          1,
          1
        ],
        [
          2,
          4
        ],
        [
          4,
          2
        ],
        [
          5,
          5
        ]
      ]
    },
    "options": [
      1,
      4,
      3,
      2
    ]
  },
  {
    "id": "VM-NAP7-R-137",
    "strand": "Probability",
    "skill": "Complement of an event",
    "prompt": "The spinner has equal sectors. How many sectors give a result other than A?",
    "answer": 5,
    "solution": "There are two B sectors and three C sectors. 2 + 3 = 5.",
    "calculator": false,
    "difficulty": 1,
    "type": "numeric",
    "verification": "verified",
    "visual": {
      "kind": "spinner",
      "sectors": [
        0,
        0,
        1,
        1,
        2,
        2,
        2
      ]
    }
  },
  {
    "id": "VM-NAP7-R-138",
    "strand": "Number",
    "skill": "Best value",
    "prompt": "The table shows two packs of pencils. Which pack has the lower price per pencil?",
    "answer": "B",
    "solution": "A costs 45 ÷ 15 = 3 cents each. B costs 20 ÷ 10 = 2 cents each.",
    "calculator": true,
    "difficulty": 3,
    "type": "choice",
    "verification": "verified",
    "visual": {
      "kind": "matrix",
      "headers": [
        "Pack",
        "Pencils",
        "Price (cents)"
      ],
      "rows": [
        [
          "A",
          15,
          45
        ],
        [
          "B",
          10,
          20
        ]
      ]
    },
    "options": [
      "Same price",
      "B",
      "A"
    ]
  },
  {
    "id": "VM-NAP7-R-139",
    "strand": "Number",
    "skill": "Capacity",
    "prompt": "A minibus carries at most 6 passengers. How many minibuses are needed for 23 passengers?",
    "answer": 4,
    "solution": "23 ÷ 6 = 3 remainder 5. A further bus is needed if any passengers remain.",
    "calculator": true,
    "difficulty": 2,
    "type": "numeric",
    "verification": "verified"
  },
  {
    "id": "VM-NAP7-R-140",
    "strand": "Number",
    "skill": "Common multiples",
    "prompt": "Two lights flash together at the start. One flashes every 4 seconds and the other every 6 seconds. How many times do they flash together in the next 40 seconds, excluding the start?",
    "answer": 3,
    "solution": "They coincide every 12 seconds. There are 3 positive multiples of this within 40 seconds.",
    "calculator": true,
    "difficulty": 3,
    "type": "numeric",
    "verification": "verified"
  },
  {
    "id": "VM-NAP7-R-141",
    "strand": "Algebra",
    "skill": "Equivalent expressions",
    "prompt": "A venue charges $20 once and $3 for each of n guests. Select all expressions for the total cost.",
    "answer": [
      "20 + 3n",
      "3n + 20"
    ],
    "solution": "The fixed fee is added once to 3 times n. Addition can be reversed.",
    "calculator": false,
    "difficulty": 2,
    "type": "multi",
    "verification": "verified",
    "options": [
      "20 + 3n",
      "3n + 20",
      "20n + 3",
      "(20 + 3)n"
    ]
  },
  {
    "id": "VM-NAP7-R-142",
    "strand": "Number",
    "skill": "Reverse calculation",
    "prompt": "A box contains 143 counters arranged in 11 equal rows. How many counters are in each row?",
    "answer": 13,
    "solution": "Divide 143 by 11 to obtain 13.",
    "calculator": false,
    "difficulty": 1,
    "type": "numeric",
    "verification": "verified"
  },
  {
    "id": "VM-NAP7-R-143",
    "strand": "Measurement",
    "skill": "Elapsed time",
    "prompt": "A train leaves at 9:35 am and travels for 42 minutes. How many minutes after 10 am does it arrive?",
    "answer": 17,
    "solution": "There are 25 minutes until 10 am. Subtract this from 42 to get 17.",
    "calculator": true,
    "difficulty": 3,
    "type": "numeric",
    "verification": "verified"
  },
  {
    "id": "VM-NAP7-R-144",
    "strand": "Number",
    "skill": "Discount",
    "prompt": "A jacket costs $40. Its price is reduced by 25%. What is the new price in dollars?",
    "answer": 30,
    "solution": "25% is one quarter. Discount = 10. New price = 40 − 10 = 30.",
    "calculator": true,
    "difficulty": 3,
    "type": "numeric",
    "verification": "verified"
  },
  {
    "id": "VM-NAP7-R-145",
    "strand": "Probability",
    "skill": "Without replacement",
    "prompt": "A bag contains 3 red and 5 blue tokens. All red tokens are removed. What is the probability that the next token drawn is blue?",
    "answer": "Certain",
    "solution": "Only blue tokens remain, so every possible draw is blue.",
    "calculator": false,
    "difficulty": 1,
    "type": "choice",
    "verification": "verified",
    "options": [
      "Even chance",
      "Unlikely",
      "Impossible",
      "Certain"
    ]
  },
  {
    "id": "VM-NAP7-R-146",
    "strand": "Algebra",
    "skill": "Balance",
    "prompt": "A shelf holds 5 identical boxes and 2 loose books. Each box contains 4 books. Another shelf has the same total number of books, with 6 loose books and some boxes. How many books are inside boxes on the second shelf?",
    "answer": 16,
    "solution": "Total = 5 × 4 + 2 = 22. Remove the 6 loose books: 16.",
    "calculator": true,
    "difficulty": 2,
    "type": "numeric",
    "verification": "verified"
  },
  {
    "id": "VM-NAP7-R-147",
    "strand": "Measurement",
    "skill": "Unit conversion",
    "prompt": "A walking route is 4 km and 500 m long. What is its length in metres?",
    "answer": 4500,
    "solution": "4 km = 4000 m. Add 500 m.",
    "calculator": true,
    "difficulty": 3,
    "type": "numeric",
    "verification": "verified"
  },
  {
    "id": "VM-NAP7-R-148",
    "strand": "Statistics",
    "skill": "Mean and total",
    "prompt": "Over 7 days a shop sells an average of 3 umbrellas per day. It sells none on the next day. How many umbrellas were sold over all 8 days?",
    "answer": 21,
    "solution": "Total over the first 7 days is 7 × 3 = 21. The extra day adds zero.",
    "calculator": true,
    "difficulty": 3,
    "type": "numeric",
    "verification": "verified"
  },
  {
    "id": "VM-NAP7-R-149",
    "strand": "Probability",
    "skill": "Comparing chances",
    "prompt": "A fair die has 2 red faces and 4 blue faces. A second fair die has 3 red faces and 3 blue faces. Which die is more likely to land red?",
    "answer": "Second die",
    "solution": "Compare the number of red faces out of six on each die.",
    "calculator": false,
    "difficulty": 2,
    "type": "choice",
    "verification": "verified",
    "options": [
      "Equal chances",
      "Second die",
      "First die"
    ]
  },
  {
    "id": "VM-NAP7-R-150",
    "strand": "Space and geometry",
    "skill": "Rectangular arrays",
    "prompt": "A rectangular mosaic has 3 rows and 4 columns of square tiles. A border uses only the tiles touching the outside edge. How many tiles are in the border?",
    "answer": 10,
    "solution": "Count the top and bottom rows (8), then the remaining side tiles (2). Total = 10.",
    "calculator": true,
    "difficulty": 3,
    "type": "numeric",
    "verification": "verified"
  },
  {
    "id": "VM-NAP7-R-151",
    "strand": "Statistics",
    "skill": "Missing graph scale",
    "prompt": "The graph has lost its vertical scale. B represents 20 more responses than A. How many responses does C represent?",
    "answer": 10,
    "solution": "B is 4 grid intervals above A. Each interval is 20 ÷ 4 = 5. C has 2 intervals, so 2 × 5 = 10.",
    "calculator": true,
    "difficulty": 3,
    "type": "numeric",
    "verification": "verified",
    "visual": {
      "kind": "missing-bars",
      "values": [
        3,
        7,
        2
      ],
      "labels": [
        "A",
        "B",
        "C"
      ]
    }
  },
  {
    "id": "VM-NAP7-R-152",
    "strand": "Statistics",
    "skill": "Two-way table",
    "prompt": "The table records visitors. There were 23 morning visitors and 19 visitors who arrived by bus. Find the two missing values, X then Y.",
    "answer": [
      13,
      9
    ],
    "solution": "Morning: 23 − 10 = 13. Bus: 19 − 10 = 9.",
    "calculator": true,
    "difficulty": 3,
    "type": "fields",
    "verification": "verified",
    "visual": {
      "kind": "matrix",
      "headers": [
        "Time",
        "Walk",
        "Bus"
      ],
      "rows": [
        [
          "Morning",
          "X",
          10
        ],
        [
          "Afternoon",
          7,
          "Y"
        ]
      ]
    },
    "items": [
      "X",
      "Y"
    ]
  },
  {
    "id": "VM-NAP7-R-153",
    "strand": "Space and geometry",
    "skill": "Perimeter of tiles",
    "prompt": "Each square tile has side length 1 cm. What is the perimeter of shape A?",
    "answer": 16,
    "solution": "The horizontal edges total 10 cm and vertical edges total 6 cm. Perimeter = 16 cm.",
    "calculator": false,
    "difficulty": 2,
    "type": "numeric",
    "verification": "verified",
    "visual": {
      "kind": "shapes",
      "groups": [
        {
          "label": "A",
          "cells": [
            [
              0,
              0
            ],
            [
              1,
              0
            ],
            [
              2,
              0
            ],
            [
              3,
              0
            ],
            [
              4,
              0
            ],
            [
              0,
              1
            ],
            [
              0,
              2
            ]
          ]
        }
      ]
    }
  },
  {
    "id": "VM-NAP7-R-154",
    "strand": "Space and geometry",
    "skill": "Area comparison",
    "prompt": "Each small square has area 1 square unit. How many more square units are in B than A?",
    "answer": 8,
    "solution": "A contains 4 squares. B contains 4 × 3 = 12. Difference = 8.",
    "calculator": false,
    "difficulty": 2,
    "type": "numeric",
    "verification": "verified",
    "visual": {
      "kind": "shapes",
      "groups": [
        {
          "label": "A",
          "cells": [
            [
              0,
              0
            ],
            [
              1,
              0
            ],
            [
              2,
              0
            ],
            [
              3,
              0
            ]
          ]
        },
        {
          "label": "B",
          "cells": [
            [
              0,
              0
            ],
            [
              0,
              1
            ],
            [
              0,
              2
            ],
            [
              1,
              0
            ],
            [
              1,
              1
            ],
            [
              1,
              2
            ],
            [
              2,
              0
            ],
            [
              2,
              1
            ],
            [
              2,
              2
            ],
            [
              3,
              0
            ],
            [
              3,
              1
            ],
            [
              3,
              2
            ]
          ]
        }
      ]
    }
  },
  {
    "id": "VM-NAP7-R-155",
    "strand": "Algebra",
    "skill": "Pattern rule",
    "prompt": "The table shows the number of clips needed for a display. The same increase continues each time. How many clips are needed for display 8?",
    "answer": 34,
    "solution": "The increase is 4 clips. From display 1 to 8 there are 7 increases. 6 + 7 × 4 = 34.",
    "calculator": true,
    "difficulty": 3,
    "type": "numeric",
    "verification": "verified",
    "visual": {
      "kind": "matrix",
      "headers": [
        "Display",
        1,
        2,
        3,
        4
      ],
      "rows": [
        [
          "Clips",
          6,
          10,
          14,
          18
        ]
      ]
    }
  },
  {
    "id": "VM-NAP7-R-156",
    "strand": "Algebra",
    "skill": "Comparing plans",
    "prompt": "A club offers two payment plans. For 6 visits, how much cheaper is plan B than plan A?",
    "answer": 20,
    "solution": "A costs 6 × 10 = 60. B costs 10 + 6 × 5 = 40. Subtract to get 20.",
    "calculator": true,
    "difficulty": 3,
    "type": "numeric",
    "verification": "verified",
    "visual": {
      "kind": "matrix",
      "headers": [
        "Plan",
        "Joining fee ($)",
        "Each visit ($)"
      ],
      "rows": [
        [
          "A",
          0,
          10
        ],
        [
          "B",
          10,
          5
        ]
      ]
    }
  },
  {
    "id": "VM-NAP7-R-157",
    "strand": "Measurement",
    "skill": "Area excluding a section",
    "prompt": "The diagram shows a rectangular board with a rectangular sign. What area of the board is not covered by the sign, in square centimetres?",
    "answer": 39,
    "solution": "Board: 9 × 5 = 45. Sign: 3 × 2 = 6. Uncovered area = 39.",
    "calculator": true,
    "difficulty": 3,
    "type": "numeric",
    "verification": "verified",
    "visual": {
      "kind": "board",
      "outer": [
        9,
        5
      ],
      "inner": [
        3,
        2
      ]
    }
  },
  {
    "id": "VM-NAP7-R-158",
    "strand": "Measurement",
    "skill": "Distance between markers",
    "prompt": "Two markers are shown on a straight path. How far apart are they in metres?",
    "answer": 10,
    "solution": "Subtract both end distances from the total: 22 − 5 − 7 = 10.",
    "calculator": true,
    "difficulty": 3,
    "type": "numeric",
    "verification": "verified",
    "visual": {
      "kind": "track",
      "length": 22,
      "left": 5,
      "right": 7
    }
  },
  {
    "id": "VM-NAP7-R-159",
    "strand": "Statistics",
    "skill": "Comparing data",
    "prompt": "The graph shows the number of seedlings in four trays. How many seedlings must be moved from C to A so that these two trays contain equal numbers?",
    "answer": 3,
    "solution": "C has 9 and A has 3. The difference is 6. Moving one reduces the difference by 2, so move 3.",
    "calculator": true,
    "difficulty": 3,
    "type": "numeric",
    "verification": "verified",
    "visual": {
      "kind": "bars",
      "values": [
        3,
        6,
        9,
        5
      ],
      "labels": [
        "A",
        "B",
        "C",
        "D"
      ],
      "unit": "Seedlings"
    }
  },
  {
    "id": "VM-NAP7-R-160",
    "strand": "Number",
    "skill": "Fraction of a collection",
    "prompt": "The strip represents a collection of 36 badges. The shaded badges are damaged. How many undamaged badges are there?",
    "answer": 20,
    "solution": "5 of 9 equal parts are unshaded. Each part represents 4 badges. 5 × 4 = 20.",
    "calculator": false,
    "difficulty": 2,
    "type": "numeric",
    "verification": "verified",
    "visual": {
      "kind": "fraction",
      "total": 9,
      "shaded": 4
    }
  },
  {
    "id": "VM-NAP7-R-161",
    "strand": "Space and geometry",
    "skill": "Grid movement",
    "prompt": "A marker starts at point 3. It moves 2 units left and 2 units up. Which point does it reach?",
    "answer": 2,
    "solution": "Add the horizontal and vertical changes to the starting coordinates. The result is (2, 4), point 2.",
    "calculator": false,
    "difficulty": 1,
    "type": "choice",
    "verification": "verified",
    "visual": {
      "kind": "labelled-grid",
      "points": [
        [
          1,
          1
        ],
        [
          2,
          4
        ],
        [
          4,
          2
        ],
        [
          5,
          5
        ]
      ]
    },
    "options": [
      2,
      4,
      3,
      1
    ]
  },
  {
    "id": "VM-NAP7-R-162",
    "strand": "Probability",
    "skill": "Complement of an event",
    "prompt": "The spinner has equal sectors. How many sectors give a result other than A?",
    "answer": 5,
    "solution": "There are two B sectors and three C sectors. 2 + 3 = 5.",
    "calculator": false,
    "difficulty": 1,
    "type": "numeric",
    "verification": "verified",
    "visual": {
      "kind": "spinner",
      "sectors": [
        0,
        0,
        0,
        1,
        1,
        2,
        2,
        2
      ]
    }
  },
  {
    "id": "VM-NAP7-R-163",
    "strand": "Number",
    "skill": "Best value",
    "prompt": "The table shows two packs of pencils. Which pack has the lower price per pencil?",
    "answer": "B",
    "solution": "A costs 60 ÷ 20 = 3 cents each. B costs 30 ÷ 15 = 2 cents each.",
    "calculator": true,
    "difficulty": 3,
    "type": "choice",
    "verification": "verified",
    "visual": {
      "kind": "matrix",
      "headers": [
        "Pack",
        "Pencils",
        "Price (cents)"
      ],
      "rows": [
        [
          "A",
          20,
          60
        ],
        [
          "B",
          15,
          30
        ]
      ]
    },
    "options": [
      "A",
      "Same price",
      "B"
    ]
  },
  {
    "id": "VM-NAP7-R-164",
    "strand": "Number",
    "skill": "Capacity",
    "prompt": "A minibus carries at most 7 passengers. How many minibuses are needed for 26 passengers?",
    "answer": 4,
    "solution": "26 ÷ 7 = 3 remainder 5. A further bus is needed if any passengers remain.",
    "calculator": true,
    "difficulty": 2,
    "type": "numeric",
    "verification": "verified"
  },
  {
    "id": "VM-NAP7-R-165",
    "strand": "Number",
    "skill": "Common multiples",
    "prompt": "Two lights flash together at the start. One flashes every 5 seconds and the other every 7 seconds. How many times do they flash together in the next 43 seconds, excluding the start?",
    "answer": 1,
    "solution": "They coincide every 35 seconds. There are 1 positive multiples of this within 43 seconds.",
    "calculator": true,
    "difficulty": 3,
    "type": "numeric",
    "verification": "verified"
  },
  {
    "id": "VM-NAP7-R-166",
    "strand": "Algebra",
    "skill": "Equivalent expressions",
    "prompt": "A venue charges $25 once and $4 for each of n guests. Select all expressions for the total cost.",
    "answer": [
      "25 + 4n",
      "4n + 25"
    ],
    "solution": "The fixed fee is added once to 4 times n. Addition can be reversed.",
    "calculator": false,
    "difficulty": 2,
    "type": "multi",
    "verification": "verified",
    "options": [
      "25n + 4",
      "4n + 25",
      "25 + 4n",
      "(25 + 4)n"
    ]
  },
  {
    "id": "VM-NAP7-R-167",
    "strand": "Number",
    "skill": "Reverse calculation",
    "prompt": "A box contains 168 counters arranged in 12 equal rows. How many counters are in each row?",
    "answer": 14,
    "solution": "Divide 168 by 12 to obtain 14.",
    "calculator": false,
    "difficulty": 1,
    "type": "numeric",
    "verification": "verified"
  },
  {
    "id": "VM-NAP7-R-168",
    "strand": "Measurement",
    "skill": "Elapsed time",
    "prompt": "A train leaves at 9:40 am and travels for 43 minutes. How many minutes after 10 am does it arrive?",
    "answer": 23,
    "solution": "There are 20 minutes until 10 am. Subtract this from 43 to get 23.",
    "calculator": true,
    "difficulty": 3,
    "type": "numeric",
    "verification": "verified"
  },
  {
    "id": "VM-NAP7-R-169",
    "strand": "Number",
    "skill": "Discount",
    "prompt": "A jacket costs $60. Its price is reduced by 25%. What is the new price in dollars?",
    "answer": 45,
    "solution": "25% is one quarter. Discount = 15. New price = 60 − 15 = 45.",
    "calculator": true,
    "difficulty": 3,
    "type": "numeric",
    "verification": "verified"
  },
  {
    "id": "VM-NAP7-R-170",
    "strand": "Probability",
    "skill": "Without replacement",
    "prompt": "A bag contains 4 red and 6 blue tokens. All red tokens are removed. What is the probability that the next token drawn is blue?",
    "answer": "Certain",
    "solution": "Only blue tokens remain, so every possible draw is blue.",
    "calculator": false,
    "difficulty": 1,
    "type": "choice",
    "verification": "verified",
    "options": [
      "Impossible",
      "Unlikely",
      "Even chance",
      "Certain"
    ]
  },
  {
    "id": "VM-NAP7-R-171",
    "strand": "Algebra",
    "skill": "Balance",
    "prompt": "A shelf holds 6 identical boxes and 3 loose books. Each box contains 4 books. Another shelf has the same total number of books, with 6 loose books and some boxes. How many books are inside boxes on the second shelf?",
    "answer": 21,
    "solution": "Total = 6 × 4 + 3 = 27. Remove the 6 loose books: 21.",
    "calculator": true,
    "difficulty": 2,
    "type": "numeric",
    "verification": "verified"
  },
  {
    "id": "VM-NAP7-R-172",
    "strand": "Measurement",
    "skill": "Unit conversion",
    "prompt": "A walking route is 5 km and 600 m long. What is its length in metres?",
    "answer": 5600,
    "solution": "5 km = 5000 m. Add 600 m.",
    "calculator": true,
    "difficulty": 3,
    "type": "numeric",
    "verification": "verified"
  },
  {
    "id": "VM-NAP7-R-173",
    "strand": "Statistics",
    "skill": "Mean and total",
    "prompt": "Over 8 days a shop sells an average of 4 umbrellas per day. It sells none on the next day. How many umbrellas were sold over all 9 days?",
    "answer": 32,
    "solution": "Total over the first 8 days is 8 × 4 = 32. The extra day adds zero.",
    "calculator": true,
    "difficulty": 3,
    "type": "numeric",
    "verification": "verified"
  },
  {
    "id": "VM-NAP7-R-174",
    "strand": "Probability",
    "skill": "Comparing chances",
    "prompt": "A fair die has 3 red faces and 3 blue faces. A second fair die has 4 red faces and 2 blue faces. Which die is more likely to land red?",
    "answer": "Second die",
    "solution": "Compare the number of red faces out of six on each die.",
    "calculator": false,
    "difficulty": 2,
    "type": "choice",
    "verification": "verified",
    "options": [
      "Second die",
      "Equal chances",
      "First die"
    ]
  },
  {
    "id": "VM-NAP7-R-175",
    "strand": "Space and geometry",
    "skill": "Rectangular arrays",
    "prompt": "A rectangular mosaic has 4 rows and 5 columns of square tiles. A border uses only the tiles touching the outside edge. How many tiles are in the border?",
    "answer": 14,
    "solution": "Count the top and bottom rows (10), then the remaining side tiles (4). Total = 14.",
    "calculator": true,
    "difficulty": 3,
    "type": "numeric",
    "verification": "verified"
  },
  {
    "id": "VM-NAP7-R-176",
    "strand": "Statistics",
    "skill": "Missing graph scale",
    "prompt": "The graph has lost its vertical scale. B represents 20 more responses than A. How many responses does C represent?",
    "answer": 15,
    "solution": "B is 4 grid intervals above A. Each interval is 20 ÷ 4 = 5. C has 3 intervals, so 3 × 5 = 15.",
    "calculator": true,
    "difficulty": 3,
    "type": "numeric",
    "verification": "verified",
    "visual": {
      "kind": "missing-bars",
      "values": [
        4,
        8,
        3
      ],
      "labels": [
        "A",
        "B",
        "C"
      ]
    }
  },
  {
    "id": "VM-NAP7-R-177",
    "strand": "Statistics",
    "skill": "Two-way table",
    "prompt": "The table records visitors. There were 25 morning visitors and 21 visitors who arrived by bus. Find the two missing values, X then Y.",
    "answer": [
      14,
      10
    ],
    "solution": "Morning: 25 − 11 = 14. Bus: 21 − 11 = 10.",
    "calculator": true,
    "difficulty": 3,
    "type": "fields",
    "verification": "verified",
    "visual": {
      "kind": "matrix",
      "headers": [
        "Time",
        "Walk",
        "Bus"
      ],
      "rows": [
        [
          "Morning",
          "X",
          11
        ],
        [
          "Afternoon",
          8,
          "Y"
        ]
      ]
    },
    "items": [
      "X",
      "Y"
    ]
  },
  {
    "id": "VM-NAP7-R-178",
    "strand": "Space and geometry",
    "skill": "Perimeter of tiles",
    "prompt": "Each square tile has side length 1 cm. What is the perimeter of shape A?",
    "answer": 18,
    "solution": "The horizontal edges total 12 cm and vertical edges total 6 cm. Perimeter = 18 cm.",
    "calculator": false,
    "difficulty": 2,
    "type": "numeric",
    "verification": "verified",
    "visual": {
      "kind": "shapes",
      "groups": [
        {
          "label": "A",
          "cells": [
            [
              0,
              0
            ],
            [
              1,
              0
            ],
            [
              2,
              0
            ],
            [
              3,
              0
            ],
            [
              4,
              0
            ],
            [
              5,
              0
            ],
            [
              0,
              1
            ],
            [
              0,
              2
            ]
          ]
        }
      ]
    }
  },
  {
    "id": "VM-NAP7-R-179",
    "strand": "Space and geometry",
    "skill": "Area comparison",
    "prompt": "Each small square has area 1 square unit. How many more square units are in B than A?",
    "answer": 15,
    "solution": "A contains 5 squares. B contains 5 × 4 = 20. Difference = 15.",
    "calculator": false,
    "difficulty": 2,
    "type": "numeric",
    "verification": "verified",
    "visual": {
      "kind": "shapes",
      "groups": [
        {
          "label": "A",
          "cells": [
            [
              0,
              0
            ],
            [
              1,
              0
            ],
            [
              2,
              0
            ],
            [
              3,
              0
            ],
            [
              4,
              0
            ]
          ]
        },
        {
          "label": "B",
          "cells": [
            [
              0,
              0
            ],
            [
              0,
              1
            ],
            [
              0,
              2
            ],
            [
              0,
              3
            ],
            [
              1,
              0
            ],
            [
              1,
              1
            ],
            [
              1,
              2
            ],
            [
              1,
              3
            ],
            [
              2,
              0
            ],
            [
              2,
              1
            ],
            [
              2,
              2
            ],
            [
              2,
              3
            ],
            [
              3,
              0
            ],
            [
              3,
              1
            ],
            [
              3,
              2
            ],
            [
              3,
              3
            ],
            [
              4,
              0
            ],
            [
              4,
              1
            ],
            [
              4,
              2
            ],
            [
              4,
              3
            ]
          ]
        }
      ]
    }
  },
  {
    "id": "VM-NAP7-R-180",
    "strand": "Algebra",
    "skill": "Pattern rule",
    "prompt": "The table shows the number of clips needed for a display. The same increase continues each time. How many clips are needed for display 9?",
    "answer": 47,
    "solution": "The increase is 5 clips. From display 1 to 9 there are 8 increases. 7 + 8 × 5 = 47.",
    "calculator": true,
    "difficulty": 3,
    "type": "numeric",
    "verification": "verified",
    "visual": {
      "kind": "matrix",
      "headers": [
        "Display",
        1,
        2,
        3,
        4
      ],
      "rows": [
        [
          "Clips",
          7,
          12,
          17,
          22
        ]
      ]
    }
  },
  {
    "id": "VM-NAP7-R-181",
    "strand": "Algebra",
    "skill": "Comparing plans",
    "prompt": "A club offers two payment plans. For 7 visits, how much cheaper is plan B than plan A?",
    "answer": 31,
    "solution": "A costs 7 × 12 = 84. B costs 11 + 7 × 6 = 53. Subtract to get 31.",
    "calculator": true,
    "difficulty": 3,
    "type": "numeric",
    "verification": "verified",
    "visual": {
      "kind": "matrix",
      "headers": [
        "Plan",
        "Joining fee ($)",
        "Each visit ($)"
      ],
      "rows": [
        [
          "A",
          0,
          12
        ],
        [
          "B",
          11,
          6
        ]
      ]
    }
  },
  {
    "id": "VM-NAP7-R-182",
    "strand": "Measurement",
    "skill": "Area excluding a section",
    "prompt": "The diagram shows a rectangular board with a rectangular sign. What area of the board is not covered by the sign, in square centimetres?",
    "answer": 54,
    "solution": "Board: 10 × 6 = 60. Sign: 3 × 2 = 6. Uncovered area = 54.",
    "calculator": true,
    "difficulty": 3,
    "type": "numeric",
    "verification": "verified",
    "visual": {
      "kind": "board",
      "outer": [
        10,
        6
      ],
      "inner": [
        3,
        2
      ]
    }
  },
  {
    "id": "VM-NAP7-R-183",
    "strand": "Measurement",
    "skill": "Distance between markers",
    "prompt": "Two markers are shown on a straight path. How far apart are they in metres?",
    "answer": 10,
    "solution": "Subtract both end distances from the total: 24 − 6 − 8 = 10.",
    "calculator": true,
    "difficulty": 3,
    "type": "numeric",
    "verification": "verified",
    "visual": {
      "kind": "track",
      "length": 24,
      "left": 6,
      "right": 8
    }
  },
  {
    "id": "VM-NAP7-R-184",
    "strand": "Statistics",
    "skill": "Comparing data",
    "prompt": "The graph shows the number of seedlings in four trays. How many seedlings must be moved from C to A so that these two trays contain equal numbers?",
    "answer": 3,
    "solution": "C has 10 and A has 4. The difference is 6. Moving one reduces the difference by 2, so move 3.",
    "calculator": true,
    "difficulty": 3,
    "type": "numeric",
    "verification": "verified",
    "visual": {
      "kind": "bars",
      "values": [
        4,
        7,
        10,
        6
      ],
      "labels": [
        "A",
        "B",
        "C",
        "D"
      ],
      "unit": "Seedlings"
    }
  },
  {
    "id": "VM-NAP7-R-185",
    "strand": "Number",
    "skill": "Fraction of a collection",
    "prompt": "The strip represents a collection of 40 badges. The shaded badges are damaged. How many undamaged badges are there?",
    "answer": 20,
    "solution": "5 of 10 equal parts are unshaded. Each part represents 4 badges. 5 × 4 = 20.",
    "calculator": false,
    "difficulty": 2,
    "type": "numeric",
    "verification": "verified",
    "visual": {
      "kind": "fraction",
      "total": 10,
      "shaded": 5
    }
  },
  {
    "id": "VM-NAP7-R-186",
    "strand": "Space and geometry",
    "skill": "Grid movement",
    "prompt": "A marker starts at point 4. It moves 1 units left and 3 units down. Which point does it reach?",
    "answer": 3,
    "solution": "Add the horizontal and vertical changes to the starting coordinates. The result is (4, 2), point 3.",
    "calculator": false,
    "difficulty": 1,
    "type": "choice",
    "verification": "verified",
    "visual": {
      "kind": "labelled-grid",
      "points": [
        [
          1,
          1
        ],
        [
          2,
          4
        ],
        [
          4,
          2
        ],
        [
          5,
          5
        ]
      ]
    },
    "options": [
      3,
      1,
      4,
      2
    ]
  },
  {
    "id": "VM-NAP7-R-187",
    "strand": "Probability",
    "skill": "Complement of an event",
    "prompt": "The spinner has equal sectors. How many sectors give a result other than A?",
    "answer": 5,
    "solution": "There are two B sectors and three C sectors. 2 + 3 = 5.",
    "calculator": false,
    "difficulty": 1,
    "type": "numeric",
    "verification": "verified",
    "visual": {
      "kind": "spinner",
      "sectors": [
        0,
        0,
        0,
        0,
        1,
        1,
        2,
        2,
        2
      ]
    }
  },
  {
    "id": "VM-NAP7-R-188",
    "strand": "Number",
    "skill": "Best value",
    "prompt": "The table shows two packs of pencils. Which pack has the lower price per pencil?",
    "answer": "B",
    "solution": "A costs 75 ÷ 25 = 3 cents each. B costs 40 ÷ 20 = 2 cents each.",
    "calculator": true,
    "difficulty": 3,
    "type": "choice",
    "verification": "verified",
    "visual": {
      "kind": "matrix",
      "headers": [
        "Pack",
        "Pencils",
        "Price (cents)"
      ],
      "rows": [
        [
          "A",
          25,
          75
        ],
        [
          "B",
          20,
          40
        ]
      ]
    },
    "options": [
      "B",
      "A",
      "Same price"
    ]
  },
  {
    "id": "VM-NAP7-R-189",
    "strand": "Number",
    "skill": "Capacity",
    "prompt": "A minibus carries at most 8 passengers. How many minibuses are needed for 29 passengers?",
    "answer": 4,
    "solution": "29 ÷ 8 = 3 remainder 5. A further bus is needed if any passengers remain.",
    "calculator": true,
    "difficulty": 2,
    "type": "numeric",
    "verification": "verified"
  },
  {
    "id": "VM-NAP7-R-190",
    "strand": "Number",
    "skill": "Common multiples",
    "prompt": "Two lights flash together at the start. One flashes every 6 seconds and the other every 8 seconds. How many times do they flash together in the next 46 seconds, excluding the start?",
    "answer": 1,
    "solution": "They coincide every 24 seconds. There are 1 positive multiples of this within 46 seconds.",
    "calculator": true,
    "difficulty": 3,
    "type": "numeric",
    "verification": "verified"
  },
  {
    "id": "VM-NAP7-R-191",
    "strand": "Algebra",
    "skill": "Equivalent expressions",
    "prompt": "A venue charges $30 once and $5 for each of n guests. Select all expressions for the total cost.",
    "answer": [
      "30 + 5n",
      "5n + 30"
    ],
    "solution": "The fixed fee is added once to 5 times n. Addition can be reversed.",
    "calculator": false,
    "difficulty": 2,
    "type": "multi",
    "verification": "verified",
    "options": [
      "5n + 30",
      "(30 + 5)n",
      "30n + 5",
      "30 + 5n"
    ]
  },
  {
    "id": "VM-NAP7-R-192",
    "strand": "Number",
    "skill": "Reverse calculation",
    "prompt": "A box contains 195 counters arranged in 13 equal rows. How many counters are in each row?",
    "answer": 15,
    "solution": "Divide 195 by 13 to obtain 15.",
    "calculator": false,
    "difficulty": 1,
    "type": "numeric",
    "verification": "verified"
  },
  {
    "id": "VM-NAP7-R-193",
    "strand": "Measurement",
    "skill": "Elapsed time",
    "prompt": "A train leaves at 9:45 am and travels for 44 minutes. How many minutes after 10 am does it arrive?",
    "answer": 29,
    "solution": "There are 15 minutes until 10 am. Subtract this from 44 to get 29.",
    "calculator": true,
    "difficulty": 3,
    "type": "numeric",
    "verification": "verified"
  },
  {
    "id": "VM-NAP7-R-194",
    "strand": "Number",
    "skill": "Discount",
    "prompt": "A jacket costs $80. Its price is reduced by 25%. What is the new price in dollars?",
    "answer": 60,
    "solution": "25% is one quarter. Discount = 20. New price = 80 − 20 = 60.",
    "calculator": true,
    "difficulty": 3,
    "type": "numeric",
    "verification": "verified"
  },
  {
    "id": "VM-NAP7-R-195",
    "strand": "Probability",
    "skill": "Without replacement",
    "prompt": "A bag contains 5 red and 7 blue tokens. All red tokens are removed. What is the probability that the next token drawn is blue?",
    "answer": "Certain",
    "solution": "Only blue tokens remain, so every possible draw is blue.",
    "calculator": false,
    "difficulty": 1,
    "type": "choice",
    "verification": "verified",
    "options": [
      "Unlikely",
      "Even chance",
      "Certain",
      "Impossible"
    ]
  },
  {
    "id": "VM-NAP7-R-196",
    "strand": "Algebra",
    "skill": "Balance",
    "prompt": "A shelf holds 7 identical boxes and 4 loose books. Each box contains 4 books. Another shelf has the same total number of books, with 6 loose books and some boxes. How many books are inside boxes on the second shelf?",
    "answer": 26,
    "solution": "Total = 7 × 4 + 4 = 32. Remove the 6 loose books: 26.",
    "calculator": true,
    "difficulty": 2,
    "type": "numeric",
    "verification": "verified"
  },
  {
    "id": "VM-NAP7-R-197",
    "strand": "Measurement",
    "skill": "Unit conversion",
    "prompt": "A walking route is 6 km and 700 m long. What is its length in metres?",
    "answer": 6700,
    "solution": "6 km = 6000 m. Add 700 m.",
    "calculator": true,
    "difficulty": 3,
    "type": "numeric",
    "verification": "verified"
  },
  {
    "id": "VM-NAP7-R-198",
    "strand": "Statistics",
    "skill": "Mean and total",
    "prompt": "Over 9 days a shop sells an average of 5 umbrellas per day. It sells none on the next day. How many umbrellas were sold over all 10 days?",
    "answer": 45,
    "solution": "Total over the first 9 days is 9 × 5 = 45. The extra day adds zero.",
    "calculator": true,
    "difficulty": 3,
    "type": "numeric",
    "verification": "verified"
  },
  {
    "id": "VM-NAP7-R-199",
    "strand": "Probability",
    "skill": "Comparing chances",
    "prompt": "A fair die has 4 red faces and 2 blue faces. A second fair die has 5 red faces and 1 blue faces. Which die is more likely to land red?",
    "answer": "Second die",
    "solution": "Compare the number of red faces out of six on each die.",
    "calculator": false,
    "difficulty": 2,
    "type": "choice",
    "verification": "verified",
    "options": [
      "Equal chances",
      "Second die",
      "First die"
    ]
  },
  {
    "id": "VM-NAP7-R-200",
    "strand": "Space and geometry",
    "skill": "Rectangular arrays",
    "prompt": "A rectangular mosaic has 5 rows and 6 columns of square tiles. A border uses only the tiles touching the outside edge. How many tiles are in the border?",
    "answer": 18,
    "solution": "Count the top and bottom rows (12), then the remaining side tiles (6). Total = 18.",
    "calculator": true,
    "difficulty": 3,
    "type": "numeric",
    "verification": "verified"
  },
  {
    "id": "VM-NAP7-R-201",
    "strand": "Statistics",
    "skill": "Missing graph scale",
    "prompt": "The graph has lost its vertical scale. B represents 20 more responses than A. How many responses does C represent?",
    "answer": 20,
    "solution": "B is 4 grid intervals above A. Each interval is 20 ÷ 4 = 5. C has 4 intervals, so 4 × 5 = 20.",
    "calculator": true,
    "difficulty": 3,
    "type": "numeric",
    "verification": "verified",
    "visual": {
      "kind": "missing-bars",
      "values": [
        2,
        6,
        4
      ],
      "labels": [
        "A",
        "B",
        "C"
      ]
    }
  },
  {
    "id": "VM-NAP7-R-202",
    "strand": "Statistics",
    "skill": "Two-way table",
    "prompt": "The table records visitors. There were 27 morning visitors and 23 visitors who arrived by bus. Find the two missing values, X then Y.",
    "answer": [
      15,
      11
    ],
    "solution": "Morning: 27 − 12 = 15. Bus: 23 − 12 = 11.",
    "calculator": true,
    "difficulty": 3,
    "type": "fields",
    "verification": "verified",
    "visual": {
      "kind": "matrix",
      "headers": [
        "Time",
        "Walk",
        "Bus"
      ],
      "rows": [
        [
          "Morning",
          "X",
          12
        ],
        [
          "Afternoon",
          9,
          "Y"
        ]
      ]
    },
    "items": [
      "X",
      "Y"
    ]
  },
  {
    "id": "VM-NAP7-R-203",
    "strand": "Space and geometry",
    "skill": "Perimeter of tiles",
    "prompt": "Each square tile has side length 1 cm. What is the perimeter of shape A?",
    "answer": 20,
    "solution": "The horizontal edges total 14 cm and vertical edges total 6 cm. Perimeter = 20 cm.",
    "calculator": false,
    "difficulty": 2,
    "type": "numeric",
    "verification": "verified",
    "visual": {
      "kind": "shapes",
      "groups": [
        {
          "label": "A",
          "cells": [
            [
              0,
              0
            ],
            [
              1,
              0
            ],
            [
              2,
              0
            ],
            [
              3,
              0
            ],
            [
              4,
              0
            ],
            [
              5,
              0
            ],
            [
              6,
              0
            ],
            [
              0,
              1
            ],
            [
              0,
              2
            ]
          ]
        }
      ]
    }
  },
  {
    "id": "VM-NAP7-R-204",
    "strand": "Space and geometry",
    "skill": "Area comparison",
    "prompt": "Each small square has area 1 square unit. How many more square units are in B than A?",
    "answer": 24,
    "solution": "A contains 6 squares. B contains 6 × 5 = 30. Difference = 24.",
    "calculator": false,
    "difficulty": 2,
    "type": "numeric",
    "verification": "verified",
    "visual": {
      "kind": "shapes",
      "groups": [
        {
          "label": "A",
          "cells": [
            [
              0,
              0
            ],
            [
              1,
              0
            ],
            [
              2,
              0
            ],
            [
              3,
              0
            ],
            [
              4,
              0
            ],
            [
              5,
              0
            ]
          ]
        },
        {
          "label": "B",
          "cells": [
            [
              0,
              0
            ],
            [
              0,
              1
            ],
            [
              0,
              2
            ],
            [
              0,
              3
            ],
            [
              0,
              4
            ],
            [
              1,
              0
            ],
            [
              1,
              1
            ],
            [
              1,
              2
            ],
            [
              1,
              3
            ],
            [
              1,
              4
            ],
            [
              2,
              0
            ],
            [
              2,
              1
            ],
            [
              2,
              2
            ],
            [
              2,
              3
            ],
            [
              2,
              4
            ],
            [
              3,
              0
            ],
            [
              3,
              1
            ],
            [
              3,
              2
            ],
            [
              3,
              3
            ],
            [
              3,
              4
            ],
            [
              4,
              0
            ],
            [
              4,
              1
            ],
            [
              4,
              2
            ],
            [
              4,
              3
            ],
            [
              4,
              4
            ],
            [
              5,
              0
            ],
            [
              5,
              1
            ],
            [
              5,
              2
            ],
            [
              5,
              3
            ],
            [
              5,
              4
            ]
          ]
        }
      ]
    }
  },
  {
    "id": "VM-NAP7-R-205",
    "strand": "Algebra",
    "skill": "Pattern rule",
    "prompt": "The table shows the number of clips needed for a display. The same increase continues each time. How many clips are needed for display 10?",
    "answer": 62,
    "solution": "The increase is 6 clips. From display 1 to 10 there are 9 increases. 8 + 9 × 6 = 62.",
    "calculator": true,
    "difficulty": 3,
    "type": "numeric",
    "verification": "verified",
    "visual": {
      "kind": "matrix",
      "headers": [
        "Display",
        1,
        2,
        3,
        4
      ],
      "rows": [
        [
          "Clips",
          8,
          14,
          20,
          26
        ]
      ]
    }
  },
  {
    "id": "VM-NAP7-R-206",
    "strand": "Algebra",
    "skill": "Comparing plans",
    "prompt": "A club offers two payment plans. For 8 visits, how much cheaper is plan B than plan A?",
    "answer": 44,
    "solution": "A costs 8 × 14 = 112. B costs 12 + 8 × 7 = 68. Subtract to get 44.",
    "calculator": true,
    "difficulty": 3,
    "type": "numeric",
    "verification": "verified",
    "visual": {
      "kind": "matrix",
      "headers": [
        "Plan",
        "Joining fee ($)",
        "Each visit ($)"
      ],
      "rows": [
        [
          "A",
          0,
          14
        ],
        [
          "B",
          12,
          7
        ]
      ]
    }
  },
  {
    "id": "VM-NAP7-R-207",
    "strand": "Measurement",
    "skill": "Area excluding a section",
    "prompt": "The diagram shows a rectangular board with a rectangular sign. What area of the board is not covered by the sign, in square centimetres?",
    "answer": 71,
    "solution": "Board: 11 × 7 = 77. Sign: 3 × 2 = 6. Uncovered area = 71.",
    "calculator": true,
    "difficulty": 3,
    "type": "numeric",
    "verification": "verified",
    "visual": {
      "kind": "board",
      "outer": [
        11,
        7
      ],
      "inner": [
        3,
        2
      ]
    }
  },
  {
    "id": "VM-NAP7-R-208",
    "strand": "Measurement",
    "skill": "Distance between markers",
    "prompt": "Two markers are shown on a straight path. How far apart are they in metres?",
    "answer": 10,
    "solution": "Subtract both end distances from the total: 26 − 7 − 9 = 10.",
    "calculator": true,
    "difficulty": 3,
    "type": "numeric",
    "verification": "verified",
    "visual": {
      "kind": "track",
      "length": 26,
      "left": 7,
      "right": 9
    }
  },
  {
    "id": "VM-NAP7-R-209",
    "strand": "Statistics",
    "skill": "Comparing data",
    "prompt": "The graph shows the number of seedlings in four trays. How many seedlings must be moved from C to A so that these two trays contain equal numbers?",
    "answer": 3,
    "solution": "C has 11 and A has 5. The difference is 6. Moving one reduces the difference by 2, so move 3.",
    "calculator": true,
    "difficulty": 3,
    "type": "numeric",
    "verification": "verified",
    "visual": {
      "kind": "bars",
      "values": [
        5,
        8,
        11,
        7
      ],
      "labels": [
        "A",
        "B",
        "C",
        "D"
      ],
      "unit": "Seedlings"
    }
  },
  {
    "id": "VM-NAP7-R-210",
    "strand": "Number",
    "skill": "Fraction of a collection",
    "prompt": "The strip represents a collection of 44 badges. The shaded badges are damaged. How many undamaged badges are there?",
    "answer": 20,
    "solution": "5 of 11 equal parts are unshaded. Each part represents 4 badges. 5 × 4 = 20.",
    "calculator": false,
    "difficulty": 2,
    "type": "numeric",
    "verification": "verified",
    "visual": {
      "kind": "fraction",
      "total": 11,
      "shaded": 6
    }
  },
  {
    "id": "VM-NAP7-R-211",
    "strand": "Space and geometry",
    "skill": "Grid movement",
    "prompt": "A marker starts at point 1. It moves 4 units right and 4 units up. Which point does it reach?",
    "answer": 4,
    "solution": "Add the horizontal and vertical changes to the starting coordinates. The result is (5, 5), point 4.",
    "calculator": false,
    "difficulty": 1,
    "type": "choice",
    "verification": "verified",
    "visual": {
      "kind": "labelled-grid",
      "points": [
        [
          1,
          1
        ],
        [
          2,
          4
        ],
        [
          4,
          2
        ],
        [
          5,
          5
        ]
      ]
    },
    "options": [
      4,
      3,
      2,
      1
    ]
  },
  {
    "id": "VM-NAP7-R-212",
    "strand": "Probability",
    "skill": "Complement of an event",
    "prompt": "The spinner has equal sectors. How many sectors give a result other than A?",
    "answer": 5,
    "solution": "There are two B sectors and three C sectors. 2 + 3 = 5.",
    "calculator": false,
    "difficulty": 1,
    "type": "numeric",
    "verification": "verified",
    "visual": {
      "kind": "spinner",
      "sectors": [
        0,
        0,
        0,
        0,
        0,
        1,
        1,
        2,
        2,
        2
      ]
    }
  },
  {
    "id": "VM-NAP7-R-213",
    "strand": "Number",
    "skill": "Best value",
    "prompt": "The table shows two packs of pencils. Which pack has the lower price per pencil?",
    "answer": "B",
    "solution": "A costs 90 ÷ 30 = 3 cents each. B costs 50 ÷ 25 = 2 cents each.",
    "calculator": true,
    "difficulty": 3,
    "type": "choice",
    "verification": "verified",
    "visual": {
      "kind": "matrix",
      "headers": [
        "Pack",
        "Pencils",
        "Price (cents)"
      ],
      "rows": [
        [
          "A",
          30,
          90
        ],
        [
          "B",
          25,
          50
        ]
      ]
    },
    "options": [
      "B",
      "Same price",
      "A"
    ]
  },
  {
    "id": "VM-NAP7-R-214",
    "strand": "Number",
    "skill": "Capacity",
    "prompt": "A minibus carries at most 9 passengers. How many minibuses are needed for 32 passengers?",
    "answer": 4,
    "solution": "32 ÷ 9 = 3 remainder 5. A further bus is needed if any passengers remain.",
    "calculator": true,
    "difficulty": 2,
    "type": "numeric",
    "verification": "verified"
  },
  {
    "id": "VM-NAP7-R-215",
    "strand": "Number",
    "skill": "Common multiples",
    "prompt": "Two lights flash together at the start. One flashes every 7 seconds and the other every 9 seconds. How many times do they flash together in the next 49 seconds, excluding the start?",
    "answer": 0,
    "solution": "They coincide every 63 seconds. There are 0 positive multiples of this within 49 seconds.",
    "calculator": true,
    "difficulty": 3,
    "type": "numeric",
    "verification": "verified"
  },
  {
    "id": "VM-NAP7-R-216",
    "strand": "Algebra",
    "skill": "Equivalent expressions",
    "prompt": "A venue charges $35 once and $6 for each of n guests. Select all expressions for the total cost.",
    "answer": [
      "35 + 6n",
      "6n + 35"
    ],
    "solution": "The fixed fee is added once to 6 times n. Addition can be reversed.",
    "calculator": false,
    "difficulty": 2,
    "type": "multi",
    "verification": "verified",
    "options": [
      "35n + 6",
      "(35 + 6)n",
      "6n + 35",
      "35 + 6n"
    ]
  },
  {
    "id": "VM-NAP7-R-217",
    "strand": "Number",
    "skill": "Reverse calculation",
    "prompt": "A box contains 224 counters arranged in 14 equal rows. How many counters are in each row?",
    "answer": 16,
    "solution": "Divide 224 by 14 to obtain 16.",
    "calculator": false,
    "difficulty": 1,
    "type": "numeric",
    "verification": "verified"
  },
  {
    "id": "VM-NAP7-R-218",
    "strand": "Measurement",
    "skill": "Elapsed time",
    "prompt": "A train leaves at 9:50 am and travels for 45 minutes. How many minutes after 10 am does it arrive?",
    "answer": 35,
    "solution": "There are 10 minutes until 10 am. Subtract this from 45 to get 35.",
    "calculator": true,
    "difficulty": 3,
    "type": "numeric",
    "verification": "verified"
  },
  {
    "id": "VM-NAP7-R-219",
    "strand": "Number",
    "skill": "Discount",
    "prompt": "A jacket costs $100. Its price is reduced by 25%. What is the new price in dollars?",
    "answer": 75,
    "solution": "25% is one quarter. Discount = 25. New price = 100 − 25 = 75.",
    "calculator": true,
    "difficulty": 3,
    "type": "numeric",
    "verification": "verified"
  },
  {
    "id": "VM-NAP7-R-220",
    "strand": "Probability",
    "skill": "Without replacement",
    "prompt": "A bag contains 6 red and 8 blue tokens. All red tokens are removed. What is the probability that the next token drawn is blue?",
    "answer": "Certain",
    "solution": "Only blue tokens remain, so every possible draw is blue.",
    "calculator": false,
    "difficulty": 1,
    "type": "choice",
    "verification": "verified",
    "options": [
      "Unlikely",
      "Impossible",
      "Certain",
      "Even chance"
    ]
  },
  {
    "id": "VM-NAP7-R-221",
    "strand": "Algebra",
    "skill": "Balance",
    "prompt": "A shelf holds 8 identical boxes and 5 loose books. Each box contains 4 books. Another shelf has the same total number of books, with 6 loose books and some boxes. How many books are inside boxes on the second shelf?",
    "answer": 31,
    "solution": "Total = 8 × 4 + 5 = 37. Remove the 6 loose books: 31.",
    "calculator": true,
    "difficulty": 2,
    "type": "numeric",
    "verification": "verified"
  },
  {
    "id": "VM-NAP7-R-222",
    "strand": "Measurement",
    "skill": "Unit conversion",
    "prompt": "A walking route is 7 km and 800 m long. What is its length in metres?",
    "answer": 7800,
    "solution": "7 km = 7000 m. Add 800 m.",
    "calculator": true,
    "difficulty": 3,
    "type": "numeric",
    "verification": "verified"
  },
  {
    "id": "VM-NAP7-R-223",
    "strand": "Statistics",
    "skill": "Mean and total",
    "prompt": "Over 10 days a shop sells an average of 6 umbrellas per day. It sells none on the next day. How many umbrellas were sold over all 11 days?",
    "answer": 60,
    "solution": "Total over the first 10 days is 10 × 6 = 60. The extra day adds zero.",
    "calculator": true,
    "difficulty": 3,
    "type": "numeric",
    "verification": "verified"
  },
  {
    "id": "VM-NAP7-R-224",
    "strand": "Probability",
    "skill": "Comparing chances",
    "prompt": "A fair die has 5 red faces and 1 blue faces. A second fair die has 6 red faces and 0 blue faces. Which die is more likely to land red?",
    "answer": "Second die",
    "solution": "Compare the number of red faces out of six on each die.",
    "calculator": false,
    "difficulty": 2,
    "type": "choice",
    "verification": "verified",
    "options": [
      "First die",
      "Second die",
      "Equal chances"
    ]
  },
  {
    "id": "VM-NAP7-R-225",
    "strand": "Space and geometry",
    "skill": "Rectangular arrays",
    "prompt": "A rectangular mosaic has 6 rows and 7 columns of square tiles. A border uses only the tiles touching the outside edge. How many tiles are in the border?",
    "answer": 22,
    "solution": "Count the top and bottom rows (14), then the remaining side tiles (8). Total = 22.",
    "calculator": true,
    "difficulty": 3,
    "type": "numeric",
    "verification": "verified"
  },
  {
    "id": "VM-NAP7-R-226",
    "strand": "Statistics",
    "skill": "Missing graph scale",
    "prompt": "The graph has lost its vertical scale. B represents 20 more responses than A. How many responses does C represent?",
    "answer": 25,
    "solution": "B is 4 grid intervals above A. Each interval is 20 ÷ 4 = 5. C has 5 intervals, so 5 × 5 = 25.",
    "calculator": true,
    "difficulty": 3,
    "type": "numeric",
    "verification": "verified",
    "visual": {
      "kind": "missing-bars",
      "values": [
        3,
        7,
        5
      ],
      "labels": [
        "A",
        "B",
        "C"
      ]
    }
  },
  {
    "id": "VM-NAP7-R-227",
    "strand": "Statistics",
    "skill": "Two-way table",
    "prompt": "The table records visitors. There were 29 morning visitors and 25 visitors who arrived by bus. Find the two missing values, X then Y.",
    "answer": [
      16,
      12
    ],
    "solution": "Morning: 29 − 13 = 16. Bus: 25 − 13 = 12.",
    "calculator": true,
    "difficulty": 3,
    "type": "fields",
    "verification": "verified",
    "visual": {
      "kind": "matrix",
      "headers": [
        "Time",
        "Walk",
        "Bus"
      ],
      "rows": [
        [
          "Morning",
          "X",
          13
        ],
        [
          "Afternoon",
          10,
          "Y"
        ]
      ]
    },
    "items": [
      "X",
      "Y"
    ]
  },
  {
    "id": "VM-NAP7-R-228",
    "strand": "Space and geometry",
    "skill": "Perimeter of tiles",
    "prompt": "Each square tile has side length 1 cm. What is the perimeter of shape A?",
    "answer": 22,
    "solution": "The horizontal edges total 16 cm and vertical edges total 6 cm. Perimeter = 22 cm.",
    "calculator": false,
    "difficulty": 2,
    "type": "numeric",
    "verification": "verified",
    "visual": {
      "kind": "shapes",
      "groups": [
        {
          "label": "A",
          "cells": [
            [
              0,
              0
            ],
            [
              1,
              0
            ],
            [
              2,
              0
            ],
            [
              3,
              0
            ],
            [
              4,
              0
            ],
            [
              5,
              0
            ],
            [
              6,
              0
            ],
            [
              7,
              0
            ],
            [
              0,
              1
            ],
            [
              0,
              2
            ]
          ]
        }
      ]
    }
  },
  {
    "id": "VM-NAP7-R-229",
    "strand": "Space and geometry",
    "skill": "Area comparison",
    "prompt": "Each small square has area 1 square unit. How many more square units are in B than A?",
    "answer": 35,
    "solution": "A contains 7 squares. B contains 7 × 6 = 42. Difference = 35.",
    "calculator": false,
    "difficulty": 2,
    "type": "numeric",
    "verification": "verified",
    "visual": {
      "kind": "shapes",
      "groups": [
        {
          "label": "A",
          "cells": [
            [
              0,
              0
            ],
            [
              1,
              0
            ],
            [
              2,
              0
            ],
            [
              3,
              0
            ],
            [
              4,
              0
            ],
            [
              5,
              0
            ],
            [
              6,
              0
            ]
          ]
        },
        {
          "label": "B",
          "cells": [
            [
              0,
              0
            ],
            [
              0,
              1
            ],
            [
              0,
              2
            ],
            [
              0,
              3
            ],
            [
              0,
              4
            ],
            [
              0,
              5
            ],
            [
              1,
              0
            ],
            [
              1,
              1
            ],
            [
              1,
              2
            ],
            [
              1,
              3
            ],
            [
              1,
              4
            ],
            [
              1,
              5
            ],
            [
              2,
              0
            ],
            [
              2,
              1
            ],
            [
              2,
              2
            ],
            [
              2,
              3
            ],
            [
              2,
              4
            ],
            [
              2,
              5
            ],
            [
              3,
              0
            ],
            [
              3,
              1
            ],
            [
              3,
              2
            ],
            [
              3,
              3
            ],
            [
              3,
              4
            ],
            [
              3,
              5
            ],
            [
              4,
              0
            ],
            [
              4,
              1
            ],
            [
              4,
              2
            ],
            [
              4,
              3
            ],
            [
              4,
              4
            ],
            [
              4,
              5
            ],
            [
              5,
              0
            ],
            [
              5,
              1
            ],
            [
              5,
              2
            ],
            [
              5,
              3
            ],
            [
              5,
              4
            ],
            [
              5,
              5
            ],
            [
              6,
              0
            ],
            [
              6,
              1
            ],
            [
              6,
              2
            ],
            [
              6,
              3
            ],
            [
              6,
              4
            ],
            [
              6,
              5
            ]
          ]
        }
      ]
    }
  },
  {
    "id": "VM-NAP7-R-230",
    "strand": "Algebra",
    "skill": "Pattern rule",
    "prompt": "The table shows the number of clips needed for a display. The same increase continues each time. How many clips are needed for display 11?",
    "answer": 79,
    "solution": "The increase is 7 clips. From display 1 to 11 there are 10 increases. 9 + 10 × 7 = 79.",
    "calculator": true,
    "difficulty": 3,
    "type": "numeric",
    "verification": "verified",
    "visual": {
      "kind": "matrix",
      "headers": [
        "Display",
        1,
        2,
        3,
        4
      ],
      "rows": [
        [
          "Clips",
          9,
          16,
          23,
          30
        ]
      ]
    }
  },
  {
    "id": "VM-NAP7-R-231",
    "strand": "Algebra",
    "skill": "Comparing plans",
    "prompt": "A club offers two payment plans. For 9 visits, how much cheaper is plan B than plan A?",
    "answer": 59,
    "solution": "A costs 9 × 16 = 144. B costs 13 + 9 × 8 = 85. Subtract to get 59.",
    "calculator": true,
    "difficulty": 3,
    "type": "numeric",
    "verification": "verified",
    "visual": {
      "kind": "matrix",
      "headers": [
        "Plan",
        "Joining fee ($)",
        "Each visit ($)"
      ],
      "rows": [
        [
          "A",
          0,
          16
        ],
        [
          "B",
          13,
          8
        ]
      ]
    }
  },
  {
    "id": "VM-NAP7-R-232",
    "strand": "Measurement",
    "skill": "Area excluding a section",
    "prompt": "The diagram shows a rectangular board with a rectangular sign. What area of the board is not covered by the sign, in square centimetres?",
    "answer": 90,
    "solution": "Board: 12 × 8 = 96. Sign: 3 × 2 = 6. Uncovered area = 90.",
    "calculator": true,
    "difficulty": 3,
    "type": "numeric",
    "verification": "verified",
    "visual": {
      "kind": "board",
      "outer": [
        12,
        8
      ],
      "inner": [
        3,
        2
      ]
    }
  },
  {
    "id": "VM-NAP7-R-233",
    "strand": "Measurement",
    "skill": "Distance between markers",
    "prompt": "Two markers are shown on a straight path. How far apart are they in metres?",
    "answer": 10,
    "solution": "Subtract both end distances from the total: 28 − 8 − 10 = 10.",
    "calculator": true,
    "difficulty": 3,
    "type": "numeric",
    "verification": "verified",
    "visual": {
      "kind": "track",
      "length": 28,
      "left": 8,
      "right": 10
    }
  },
  {
    "id": "VM-NAP7-R-234",
    "strand": "Statistics",
    "skill": "Comparing data",
    "prompt": "The graph shows the number of seedlings in four trays. How many seedlings must be moved from C to A so that these two trays contain equal numbers?",
    "answer": 3,
    "solution": "C has 12 and A has 6. The difference is 6. Moving one reduces the difference by 2, so move 3.",
    "calculator": true,
    "difficulty": 3,
    "type": "numeric",
    "verification": "verified",
    "visual": {
      "kind": "bars",
      "values": [
        6,
        9,
        12,
        8
      ],
      "labels": [
        "A",
        "B",
        "C",
        "D"
      ],
      "unit": "Seedlings"
    }
  },
  {
    "id": "VM-NAP7-R-235",
    "strand": "Number",
    "skill": "Fraction of a collection",
    "prompt": "The strip represents a collection of 48 badges. The shaded badges are damaged. How many undamaged badges are there?",
    "answer": 20,
    "solution": "5 of 12 equal parts are unshaded. Each part represents 4 badges. 5 × 4 = 20.",
    "calculator": false,
    "difficulty": 2,
    "type": "numeric",
    "verification": "verified",
    "visual": {
      "kind": "fraction",
      "total": 12,
      "shaded": 7
    }
  },
  {
    "id": "VM-NAP7-R-236",
    "strand": "Space and geometry",
    "skill": "Grid movement",
    "prompt": "A marker starts at point 2. It moves 1 units left and 3 units down. Which point does it reach?",
    "answer": 1,
    "solution": "Add the horizontal and vertical changes to the starting coordinates. The result is (1, 2), point 1.",
    "calculator": false,
    "difficulty": 1,
    "type": "choice",
    "verification": "verified",
    "visual": {
      "kind": "labelled-grid",
      "points": [
        [
          1,
          2
        ],
        [
          2,
          5
        ],
        [
          4,
          1
        ],
        [
          5,
          4
        ]
      ]
    },
    "options": [
      2,
      4,
      1,
      3
    ]
  },
  {
    "id": "VM-NAP7-R-237",
    "strand": "Probability",
    "skill": "Complement of an event",
    "prompt": "The spinner has equal sectors. How many sectors give a result other than A?",
    "answer": 5,
    "solution": "There are two B sectors and three C sectors. 2 + 3 = 5.",
    "calculator": false,
    "difficulty": 1,
    "type": "numeric",
    "verification": "verified",
    "visual": {
      "kind": "spinner",
      "sectors": [
        0,
        0,
        0,
        0,
        0,
        0,
        1,
        1,
        2,
        2,
        2
      ]
    }
  },
  {
    "id": "VM-NAP7-R-238",
    "strand": "Number",
    "skill": "Best value",
    "prompt": "The table shows two packs of pencils. Which pack has the lower price per pencil?",
    "answer": "B",
    "solution": "A costs 105 ÷ 35 = 3 cents each. B costs 60 ÷ 30 = 2 cents each.",
    "calculator": true,
    "difficulty": 3,
    "type": "choice",
    "verification": "verified",
    "visual": {
      "kind": "matrix",
      "headers": [
        "Pack",
        "Pencils",
        "Price (cents)"
      ],
      "rows": [
        [
          "A",
          35,
          105
        ],
        [
          "B",
          30,
          60
        ]
      ]
    },
    "options": [
      "Same price",
      "B",
      "A"
    ]
  },
  {
    "id": "VM-NAP7-R-239",
    "strand": "Number",
    "skill": "Capacity",
    "prompt": "A minibus carries at most 10 passengers. How many minibuses are needed for 35 passengers?",
    "answer": 4,
    "solution": "35 ÷ 10 = 3 remainder 5. A further bus is needed if any passengers remain.",
    "calculator": true,
    "difficulty": 2,
    "type": "numeric",
    "verification": "verified"
  },
  {
    "id": "VM-NAP7-R-240",
    "strand": "Number",
    "skill": "Common multiples",
    "prompt": "Two lights flash together at the start. One flashes every 8 seconds and the other every 10 seconds. How many times do they flash together in the next 52 seconds, excluding the start?",
    "answer": 1,
    "solution": "They coincide every 40 seconds. There are 1 positive multiples of this within 52 seconds.",
    "calculator": true,
    "difficulty": 3,
    "type": "numeric",
    "verification": "verified"
  },
  {
    "id": "VM-NAP7-R-241",
    "strand": "Algebra",
    "skill": "Equivalent expressions",
    "prompt": "A venue charges $40 once and $7 for each of n guests. Select all expressions for the total cost.",
    "answer": [
      "40 + 7n",
      "7n + 40"
    ],
    "solution": "The fixed fee is added once to 7 times n. Addition can be reversed.",
    "calculator": false,
    "difficulty": 2,
    "type": "multi",
    "verification": "verified",
    "options": [
      "40 + 7n",
      "(40 + 7)n",
      "40n + 7",
      "7n + 40"
    ]
  },
  {
    "id": "VM-NAP7-R-242",
    "strand": "Number",
    "skill": "Reverse calculation",
    "prompt": "A box contains 255 counters arranged in 15 equal rows. How many counters are in each row?",
    "answer": 17,
    "solution": "Divide 255 by 15 to obtain 17.",
    "calculator": false,
    "difficulty": 1,
    "type": "numeric",
    "verification": "verified"
  },
  {
    "id": "VM-NAP7-R-243",
    "strand": "Measurement",
    "skill": "Elapsed time",
    "prompt": "A train leaves at 9:55 am and travels for 46 minutes. How many minutes after 10 am does it arrive?",
    "answer": 41,
    "solution": "There are 5 minutes until 10 am. Subtract this from 46 to get 41.",
    "calculator": true,
    "difficulty": 3,
    "type": "numeric",
    "verification": "verified"
  },
  {
    "id": "VM-NAP7-R-244",
    "strand": "Number",
    "skill": "Discount",
    "prompt": "A jacket costs $120. Its price is reduced by 25%. What is the new price in dollars?",
    "answer": 90,
    "solution": "25% is one quarter. Discount = 30. New price = 120 − 30 = 90.",
    "calculator": true,
    "difficulty": 3,
    "type": "numeric",
    "verification": "verified"
  },
  {
    "id": "VM-NAP7-R-245",
    "strand": "Probability",
    "skill": "Without replacement",
    "prompt": "A bag contains 7 red and 9 blue tokens. All red tokens are removed. What is the probability that the next token drawn is blue?",
    "answer": "Certain",
    "solution": "Only blue tokens remain, so every possible draw is blue.",
    "calculator": false,
    "difficulty": 1,
    "type": "choice",
    "verification": "verified",
    "options": [
      "Certain",
      "Unlikely",
      "Even chance",
      "Impossible"
    ]
  },
  {
    "id": "VM-NAP7-R-246",
    "strand": "Algebra",
    "skill": "Balance",
    "prompt": "A shelf holds 9 identical boxes and 6 loose books. Each box contains 4 books. Another shelf has the same total number of books, with 6 loose books and some boxes. How many books are inside boxes on the second shelf?",
    "answer": 36,
    "solution": "Total = 9 × 4 + 6 = 42. Remove the 6 loose books: 36.",
    "calculator": true,
    "difficulty": 2,
    "type": "numeric",
    "verification": "verified"
  },
  {
    "id": "VM-NAP7-R-247",
    "strand": "Measurement",
    "skill": "Unit conversion",
    "prompt": "A walking route is 8 km and 900 m long. What is its length in metres?",
    "answer": 8900,
    "solution": "8 km = 8000 m. Add 900 m.",
    "calculator": true,
    "difficulty": 3,
    "type": "numeric",
    "verification": "verified"
  },
  {
    "id": "VM-NAP7-R-248",
    "strand": "Statistics",
    "skill": "Mean and total",
    "prompt": "Over 11 days a shop sells an average of 7 umbrellas per day. It sells none on the next day. How many umbrellas were sold over all 12 days?",
    "answer": 77,
    "solution": "Total over the first 11 days is 11 × 7 = 77. The extra day adds zero.",
    "calculator": true,
    "difficulty": 3,
    "type": "numeric",
    "verification": "verified"
  },
  {
    "id": "VM-NAP7-R-249",
    "strand": "Probability",
    "skill": "Certain events",
    "prompt": "A standard die is rolled. Which event is certain?",
    "answer": "Less than 7",
    "solution": "All six faces are numbered 1 to 6.",
    "calculator": false,
    "difficulty": 2,
    "type": "choice",
    "verification": "verified",
    "options": [
      "Exactly 6",
      "Less than 7",
      "Greater than 3",
      "Odd"
    ]
  },
  {
    "id": "VM-NAP7-R-250",
    "strand": "Space and geometry",
    "skill": "Rectangular arrays",
    "prompt": "A rectangular mosaic has 7 rows and 8 columns of square tiles. A border uses only the tiles touching the outside edge. How many tiles are in the border?",
    "answer": 26,
    "solution": "Count the top and bottom rows (16), then the remaining side tiles (10). Total = 26.",
    "calculator": true,
    "difficulty": 3,
    "type": "numeric",
    "verification": "verified"
  },
  {
    "id": "VM-NAP7-R-251",
    "strand": "Statistics",
    "skill": "Conditional comparison",
    "prompt": "The library records visitors. What percentage of morning visitors are children?",
    "answer": 60.0,
    "solution": "Morning total = 12+18 = 30. Children: 18 ÷ 30 × 100 = 60.0%.",
    "calculator": true,
    "difficulty": 3,
    "type": "numeric",
    "verification": "author checked",
    "visual": {
      "kind": "matrix",
      "headers": [
        "Session",
        "Adults",
        "Children"
      ],
      "rows": [
        [
          "Morning",
          12,
          18
        ],
        [
          "Afternoon",
          9,
          21
        ]
      ]
    }
  },
  {
    "id": "VM-NAP7-R-252",
    "strand": "Statistics",
    "skill": "Conditional comparison",
    "prompt": "The pool records visitors. What percentage of morning visitors are children?",
    "answer": 40.0,
    "solution": "Morning total = 24+16 = 40. Children: 16 ÷ 40 × 100 = 40.0%.",
    "calculator": true,
    "difficulty": 3,
    "type": "numeric",
    "verification": "author checked",
    "visual": {
      "kind": "matrix",
      "headers": [
        "Session",
        "Adults",
        "Children"
      ],
      "rows": [
        [
          "Morning",
          24,
          16
        ],
        [
          "Afternoon",
          30,
          10
        ]
      ]
    }
  },
  {
    "id": "VM-NAP7-R-253",
    "strand": "Statistics",
    "skill": "Conditional comparison",
    "prompt": "The museum records visitors. What percentage of morning visitors are children?",
    "answer": 62.5,
    "solution": "Morning total = 15+25 = 40. Children: 25 ÷ 40 × 100 = 62.5%.",
    "calculator": true,
    "difficulty": 3,
    "type": "numeric",
    "verification": "author checked",
    "visual": {
      "kind": "matrix",
      "headers": [
        "Session",
        "Adults",
        "Children"
      ],
      "rows": [
        [
          "Morning",
          15,
          25
        ],
        [
          "Afternoon",
          12,
          28
        ]
      ]
    }
  },
  {
    "id": "VM-NAP7-R-254",
    "strand": "Statistics",
    "skill": "Conditional comparison",
    "prompt": "The market records visitors. What percentage of morning visitors are children?",
    "answer": 36.0,
    "solution": "Morning total = 32+18 = 50. Children: 18 ÷ 50 × 100 = 36.0%.",
    "calculator": true,
    "difficulty": 3,
    "type": "numeric",
    "verification": "author checked",
    "visual": {
      "kind": "matrix",
      "headers": [
        "Session",
        "Adults",
        "Children"
      ],
      "rows": [
        [
          "Morning",
          32,
          18
        ],
        [
          "Afternoon",
          22,
          28
        ]
      ]
    }
  },
  {
    "id": "VM-NAP7-R-255",
    "strand": "Statistics",
    "skill": "Conditional comparison",
    "prompt": "The park records visitors. What percentage of morning visitors are children?",
    "answer": 65.0,
    "solution": "Morning total = 14+26 = 40. Children: 26 ÷ 40 × 100 = 65.0%.",
    "calculator": true,
    "difficulty": 3,
    "type": "numeric",
    "verification": "author checked",
    "visual": {
      "kind": "matrix",
      "headers": [
        "Session",
        "Adults",
        "Children"
      ],
      "rows": [
        [
          "Morning",
          14,
          26
        ],
        [
          "Afternoon",
          19,
          21
        ]
      ]
    }
  },
  {
    "id": "VM-NAP7-R-256",
    "strand": "Number",
    "skill": "Remainders",
    "prompt": "A ferry holds 38 passengers. There are 155 people waiting. How many trips are needed if everyone travels?",
    "answer": 5,
    "solution": "Four trips carry 152 people, so a fifth is needed.",
    "calculator": false,
    "difficulty": 3,
    "type": "choice",
    "verification": "author checked",
    "options": [
      4,
      5,
      6,
      3
    ]
  },
  {
    "id": "VM-NAP7-R-257",
    "strand": "Number",
    "skill": "Estimation",
    "prompt": "A hall has 19 rows of 48 seats. Which is the closest estimate of its capacity?",
    "answer": 1000,
    "solution": "20 × 50 = 1000, close to 19 × 48 = 912.",
    "calculator": false,
    "difficulty": 3,
    "type": "choice",
    "verification": "author checked",
    "options": [
      100,
      500,
      1000,
      2000
    ]
  },
  {
    "id": "VM-NAP7-R-258",
    "strand": "Number",
    "skill": "Fractions",
    "prompt": "A tank is one third full. Adding 24 L makes it two thirds full. What is its capacity in litres?",
    "answer": 72,
    "solution": "One third is 24 L, so three thirds are 72 L.",
    "calculator": false,
    "difficulty": 3,
    "type": "numeric",
    "verification": "author checked"
  },
  {
    "id": "VM-NAP7-R-259",
    "strand": "Algebra",
    "skill": "Inverse operations",
    "prompt": "A number machine doubles its input and subtracts 7. Its output is 19. What was the input?",
    "answer": 13,
    "solution": "Add 7 to 19, then divide 26 by 2.",
    "calculator": false,
    "difficulty": 3,
    "type": "numeric",
    "verification": "author checked"
  },
  {
    "id": "VM-NAP7-R-260",
    "strand": "Measurement",
    "skill": "Time",
    "prompt": "A bus leaves at 23:48 and arrives at 00:17 the next day. How many minutes is the journey?",
    "answer": 29,
    "solution": "12 minutes to midnight plus 17 minutes = 29.",
    "calculator": false,
    "difficulty": 3,
    "type": "numeric",
    "verification": "author checked"
  },
  {
    "id": "VM-NAP7-R-261",
    "strand": "Probability",
    "skill": "Without replacement",
    "prompt": "A bag contains 3 red and 2 blue counters. Two blue counters are removed. What is the chance the next counter is red?",
    "answer": "Certain",
    "solution": "All three remaining counters are red.",
    "calculator": false,
    "difficulty": 3,
    "type": "choice",
    "verification": "author checked",
    "options": [
      "Impossible",
      "Unlikely",
      "Even chance",
      "Certain"
    ]
  },
  {
    "id": "VM-NAP7-R-262",
    "strand": "Space and geometry",
    "skill": "Direction",
    "prompt": "A walker faces north, turns 135 degrees clockwise, then 90 degrees anticlockwise. Which direction is the walker facing?",
    "answer": "North-east",
    "solution": "135 − 90 = 45 degrees clockwise from north.",
    "calculator": false,
    "difficulty": 3,
    "type": "choice",
    "verification": "author checked",
    "options": [
      "North-west",
      "South-east",
      "North-east",
      "East"
    ]
  },
  {
    "id": "VM-NAP7-R-263",
    "strand": "Number",
    "skill": "Money",
    "prompt": "A $48 jacket is reduced by one quarter. A $5 voucher is then used. What is the final price in dollars?",
    "answer": 31,
    "solution": "48 ÷ 4 = 12; 48 − 12 − 5 = 31.",
    "calculator": false,
    "difficulty": 3,
    "type": "numeric",
    "verification": "author checked"
  },
  {
    "id": "VM-NAP7-R-264",
    "strand": "Algebra",
    "skill": "Equality",
    "prompt": "Three identical bags and a 2 kg weight balance a 14 kg weight. What is the mass of one bag in kg?",
    "answer": 4,
    "solution": "14 − 2 = 12; 12 ÷ 3 = 4.",
    "calculator": false,
    "difficulty": 3,
    "type": "numeric",
    "verification": "author checked"
  },
  {
    "id": "VM-NAP7-R-265",
    "strand": "Statistics",
    "skill": "Mean",
    "prompt": "Four scores average 12. A fifth score of 22 is added. What is the new average?",
    "answer": 14,
    "solution": "4 × 12 + 22 = 70; 70 ÷ 5 = 14.",
    "calculator": false,
    "difficulty": 3,
    "type": "numeric",
    "verification": "author checked"
  },
  {
    "id": "VM-NAP7-R-266",
    "strand": "Measurement",
    "skill": "Area of frame",
    "prompt": "A rectangular display has a smaller sign inside it. How many square centimetres of the display are outside the sign?",
    "answer": 74,
    "solution": "Outer area 8 × 10 = 80. Sign area 3 × 2 = 6. Subtract to get 74.",
    "calculator": false,
    "difficulty": 3,
    "type": "numeric",
    "verification": "author checked",
    "visual": {
      "kind": "board",
      "outer": [
        8,
        10
      ],
      "inner": [
        3,
        2
      ]
    }
  },
  {
    "id": "VM-NAP7-R-267",
    "strand": "Measurement",
    "skill": "Area of frame",
    "prompt": "A rectangular display has a smaller sign inside it. How many square centimetres of the display are outside the sign?",
    "answer": 87,
    "solution": "Outer area 9 × 11 = 99. Sign area 4 × 3 = 12. Subtract to get 87.",
    "calculator": false,
    "difficulty": 3,
    "type": "numeric",
    "verification": "author checked",
    "visual": {
      "kind": "board",
      "outer": [
        9,
        11
      ],
      "inner": [
        4,
        3
      ]
    }
  },
  {
    "id": "VM-NAP7-R-268",
    "strand": "Measurement",
    "skill": "Area of frame",
    "prompt": "A rectangular display has a smaller sign inside it. How many square centimetres of the display are outside the sign?",
    "answer": 100,
    "solution": "Outer area 10 × 12 = 120. Sign area 5 × 4 = 20. Subtract to get 100.",
    "calculator": false,
    "difficulty": 3,
    "type": "numeric",
    "verification": "author checked",
    "visual": {
      "kind": "board",
      "outer": [
        10,
        12
      ],
      "inner": [
        5,
        4
      ]
    }
  },
  {
    "id": "VM-NAP7-R-269",
    "strand": "Measurement",
    "skill": "Area of frame",
    "prompt": "A rectangular display has a smaller sign inside it. How many square centimetres of the display are outside the sign?",
    "answer": 131,
    "solution": "Outer area 11 × 13 = 143. Sign area 6 × 2 = 12. Subtract to get 131.",
    "calculator": false,
    "difficulty": 3,
    "type": "numeric",
    "verification": "author checked",
    "visual": {
      "kind": "board",
      "outer": [
        11,
        13
      ],
      "inner": [
        6,
        2
      ]
    }
  },
  {
    "id": "VM-NAP7-R-270",
    "strand": "Measurement",
    "skill": "Area of frame",
    "prompt": "A rectangular display has a smaller sign inside it. How many square centimetres of the display are outside the sign?",
    "answer": 159,
    "solution": "Outer area 12 × 14 = 168. Sign area 3 × 3 = 9. Subtract to get 159.",
    "calculator": false,
    "difficulty": 3,
    "type": "numeric",
    "verification": "author checked",
    "visual": {
      "kind": "board",
      "outer": [
        12,
        14
      ],
      "inner": [
        3,
        3
      ]
    }
  },
  {
    "id": "VM-NAP7-R-271",
    "strand": "Measurement",
    "skill": "Area of frame",
    "prompt": "A rectangular display has a smaller sign inside it. How many square centimetres of the display are outside the sign?",
    "answer": 179,
    "solution": "Outer area 13 × 15 = 195. Sign area 4 × 4 = 16. Subtract to get 179.",
    "calculator": false,
    "difficulty": 3,
    "type": "numeric",
    "verification": "author checked",
    "visual": {
      "kind": "board",
      "outer": [
        13,
        15
      ],
      "inner": [
        4,
        4
      ]
    }
  },
  {
    "id": "VM-NAP7-R-272",
    "strand": "Measurement",
    "skill": "Area of frame",
    "prompt": "A rectangular display has a smaller sign inside it. How many square centimetres of the display are outside the sign?",
    "answer": 214,
    "solution": "Outer area 14 × 16 = 224. Sign area 5 × 2 = 10. Subtract to get 214.",
    "calculator": false,
    "difficulty": 3,
    "type": "numeric",
    "verification": "author checked",
    "visual": {
      "kind": "board",
      "outer": [
        14,
        16
      ],
      "inner": [
        5,
        2
      ]
    }
  },
  {
    "id": "VM-NAP7-R-273",
    "strand": "Measurement",
    "skill": "Area of frame",
    "prompt": "A rectangular display has a smaller sign inside it. How many square centimetres of the display are outside the sign?",
    "answer": 237,
    "solution": "Outer area 15 × 17 = 255. Sign area 6 × 3 = 18. Subtract to get 237.",
    "calculator": false,
    "difficulty": 3,
    "type": "numeric",
    "verification": "author checked",
    "visual": {
      "kind": "board",
      "outer": [
        15,
        17
      ],
      "inner": [
        6,
        3
      ]
    }
  },
  {
    "id": "VM-NAP7-R-274",
    "strand": "Measurement",
    "skill": "Area of frame",
    "prompt": "A rectangular display has a smaller sign inside it. How many square centimetres of the display are outside the sign?",
    "answer": 276,
    "solution": "Outer area 16 × 18 = 288. Sign area 3 × 4 = 12. Subtract to get 276.",
    "calculator": false,
    "difficulty": 3,
    "type": "numeric",
    "verification": "author checked",
    "visual": {
      "kind": "board",
      "outer": [
        16,
        18
      ],
      "inner": [
        3,
        4
      ]
    }
  },
  {
    "id": "VM-NAP7-R-275",
    "strand": "Measurement",
    "skill": "Area of frame",
    "prompt": "A rectangular display has a smaller sign inside it. How many square centimetres of the display are outside the sign?",
    "answer": 315,
    "solution": "Outer area 17 × 19 = 323. Sign area 4 × 2 = 8. Subtract to get 315.",
    "calculator": false,
    "difficulty": 3,
    "type": "numeric",
    "verification": "author checked",
    "visual": {
      "kind": "board",
      "outer": [
        17,
        19
      ],
      "inner": [
        4,
        2
      ]
    }
  },
  {
    "id": "VM-NAP7-R-276",
    "strand": "Statistics",
    "skill": "Recovering scale",
    "prompt": "The tallest of the first two bars exceeds the shorter by 6 items. How many items does the third bar represent?",
    "answer": 8,
    "solution": "The difference is 3 grid intervals, so each interval is 2. Third bar: 4 × 2 = 8.",
    "calculator": false,
    "difficulty": 3,
    "type": "numeric",
    "verification": "author checked",
    "visual": {
      "kind": "missing-bars",
      "values": [
        2,
        5,
        4
      ],
      "labels": [
        "A",
        "B",
        "C"
      ]
    }
  },
  {
    "id": "VM-NAP7-R-277",
    "strand": "Statistics",
    "skill": "Recovering scale",
    "prompt": "The tallest of the first two bars exceeds the shorter by 9 items. How many items does the third bar represent?",
    "answer": 15,
    "solution": "The difference is 3 grid intervals, so each interval is 3. Third bar: 5 × 3 = 15.",
    "calculator": false,
    "difficulty": 3,
    "type": "numeric",
    "verification": "author checked",
    "visual": {
      "kind": "missing-bars",
      "values": [
        3,
        6,
        5
      ],
      "labels": [
        "A",
        "B",
        "C"
      ]
    }
  },
  {
    "id": "VM-NAP7-R-278",
    "strand": "Statistics",
    "skill": "Recovering scale",
    "prompt": "The tallest of the first two bars exceeds the shorter by 12 items. How many items does the third bar represent?",
    "answer": 24,
    "solution": "The difference is 3 grid intervals, so each interval is 4. Third bar: 6 × 4 = 24.",
    "calculator": false,
    "difficulty": 3,
    "type": "numeric",
    "verification": "author checked",
    "visual": {
      "kind": "missing-bars",
      "values": [
        4,
        7,
        6
      ],
      "labels": [
        "A",
        "B",
        "C"
      ]
    }
  },
  {
    "id": "VM-NAP7-R-279",
    "strand": "Statistics",
    "skill": "Recovering scale",
    "prompt": "The tallest of the first two bars exceeds the shorter by 30 items. How many items does the third bar represent?",
    "answer": 20,
    "solution": "The difference is 6 grid intervals, so each interval is 5. Third bar: 4 × 5 = 20.",
    "calculator": false,
    "difficulty": 3,
    "type": "numeric",
    "verification": "author checked",
    "visual": {
      "kind": "missing-bars",
      "values": [
        2,
        8,
        4
      ],
      "labels": [
        "A",
        "B",
        "C"
      ]
    }
  },
  {
    "id": "VM-NAP7-R-280",
    "strand": "Statistics",
    "skill": "Recovering scale",
    "prompt": "The tallest of the first two bars exceeds the shorter by 12 items. How many items does the third bar represent?",
    "answer": 30,
    "solution": "The difference is 2 grid intervals, so each interval is 6. Third bar: 5 × 6 = 30.",
    "calculator": false,
    "difficulty": 3,
    "type": "numeric",
    "verification": "author checked",
    "visual": {
      "kind": "missing-bars",
      "values": [
        3,
        5,
        5
      ],
      "labels": [
        "A",
        "B",
        "C"
      ]
    }
  },
  {
    "id": "VM-NAP7-R-281",
    "strand": "Statistics",
    "skill": "Recovering scale",
    "prompt": "The tallest of the first two bars exceeds the shorter by 14 items. How many items does the third bar represent?",
    "answer": 42,
    "solution": "The difference is 2 grid intervals, so each interval is 7. Third bar: 6 × 7 = 42.",
    "calculator": false,
    "difficulty": 3,
    "type": "numeric",
    "verification": "author checked",
    "visual": {
      "kind": "missing-bars",
      "values": [
        4,
        6,
        6
      ],
      "labels": [
        "A",
        "B",
        "C"
      ]
    }
  },
  {
    "id": "VM-NAP7-R-282",
    "strand": "Statistics",
    "skill": "Recovering scale",
    "prompt": "The tallest of the first two bars exceeds the shorter by 40 items. How many items does the third bar represent?",
    "answer": 32,
    "solution": "The difference is 5 grid intervals, so each interval is 8. Third bar: 4 × 8 = 32.",
    "calculator": false,
    "difficulty": 3,
    "type": "numeric",
    "verification": "author checked",
    "visual": {
      "kind": "missing-bars",
      "values": [
        2,
        7,
        4
      ],
      "labels": [
        "A",
        "B",
        "C"
      ]
    }
  },
  {
    "id": "VM-NAP7-R-283",
    "strand": "Statistics",
    "skill": "Recovering scale",
    "prompt": "The tallest of the first two bars exceeds the shorter by 45 items. How many items does the third bar represent?",
    "answer": 45,
    "solution": "The difference is 5 grid intervals, so each interval is 9. Third bar: 5 × 9 = 45.",
    "calculator": false,
    "difficulty": 3,
    "type": "numeric",
    "verification": "author checked",
    "visual": {
      "kind": "missing-bars",
      "values": [
        3,
        8,
        5
      ],
      "labels": [
        "A",
        "B",
        "C"
      ]
    }
  },
  {
    "id": "VM-NAP7-R-284",
    "strand": "Statistics",
    "skill": "Recovering scale",
    "prompt": "The tallest of the first two bars exceeds the shorter by 10 items. How many items does the third bar represent?",
    "answer": 60,
    "solution": "The difference is 1 grid intervals, so each interval is 10. Third bar: 6 × 10 = 60.",
    "calculator": false,
    "difficulty": 3,
    "type": "numeric",
    "verification": "author checked",
    "visual": {
      "kind": "missing-bars",
      "values": [
        4,
        5,
        6
      ],
      "labels": [
        "A",
        "B",
        "C"
      ]
    }
  },
  {
    "id": "VM-NAP7-R-285",
    "strand": "Statistics",
    "skill": "Recovering scale",
    "prompt": "The tallest of the first two bars exceeds the shorter by 44 items. How many items does the third bar represent?",
    "answer": 44,
    "solution": "The difference is 4 grid intervals, so each interval is 11. Third bar: 4 × 11 = 44.",
    "calculator": false,
    "difficulty": 3,
    "type": "numeric",
    "verification": "author checked",
    "visual": {
      "kind": "missing-bars",
      "values": [
        2,
        6,
        4
      ],
      "labels": [
        "A",
        "B",
        "C"
      ]
    }
  },
  {
    "id": "VM-NAP7-R-286",
    "strand": "Number",
    "skill": "Packing",
    "prompt": "A school has 7 seedlings. Each tray holds 3. How many empty spaces will there be if the fewest possible trays are used?",
    "answer": 2,
    "solution": "2 full trays hold 6. One extra seedling needs another tray, leaving 2 spaces.",
    "calculator": false,
    "difficulty": 3,
    "type": "choice",
    "verification": "author checked",
    "options": [
      2,
      1,
      3,
      4
    ]
  },
  {
    "id": "VM-NAP7-R-287",
    "strand": "Number",
    "skill": "Packing",
    "prompt": "A school has 13 seedlings. Each tray holds 4. How many empty spaces will there be if the fewest possible trays are used?",
    "answer": 3,
    "solution": "3 full trays hold 12. One extra seedling needs another tray, leaving 3 spaces.",
    "calculator": false,
    "difficulty": 3,
    "type": "choice",
    "verification": "author checked",
    "options": [
      3,
      1,
      4,
      5
    ]
  },
  {
    "id": "VM-NAP7-R-288",
    "strand": "Number",
    "skill": "Packing",
    "prompt": "A school has 21 seedlings. Each tray holds 5. How many empty spaces will there be if the fewest possible trays are used?",
    "answer": 4,
    "solution": "4 full trays hold 20. One extra seedling needs another tray, leaving 4 spaces.",
    "calculator": false,
    "difficulty": 3,
    "type": "choice",
    "verification": "author checked",
    "options": [
      4,
      1,
      5,
      6
    ]
  },
  {
    "id": "VM-NAP7-R-289",
    "strand": "Number",
    "skill": "Packing",
    "prompt": "A school has 13 seedlings. Each tray holds 6. How many empty spaces will there be if the fewest possible trays are used?",
    "answer": 5,
    "solution": "2 full trays hold 12. One extra seedling needs another tray, leaving 5 spaces.",
    "calculator": false,
    "difficulty": 3,
    "type": "choice",
    "verification": "author checked",
    "options": [
      5,
      1,
      6,
      7
    ]
  },
  {
    "id": "VM-NAP7-R-290",
    "strand": "Number",
    "skill": "Packing",
    "prompt": "A school has 22 seedlings. Each tray holds 7. How many empty spaces will there be if the fewest possible trays are used?",
    "answer": 6,
    "solution": "3 full trays hold 21. One extra seedling needs another tray, leaving 6 spaces.",
    "calculator": false,
    "difficulty": 3,
    "type": "choice",
    "verification": "author checked",
    "options": [
      6,
      1,
      7,
      8
    ]
  },
  {
    "id": "VM-NAP7-R-291",
    "strand": "Number",
    "skill": "Packing",
    "prompt": "A school has 33 seedlings. Each tray holds 8. How many empty spaces will there be if the fewest possible trays are used?",
    "answer": 7,
    "solution": "4 full trays hold 32. One extra seedling needs another tray, leaving 7 spaces.",
    "calculator": false,
    "difficulty": 3,
    "type": "choice",
    "verification": "author checked",
    "options": [
      7,
      1,
      8,
      9
    ]
  },
  {
    "id": "VM-NAP7-R-292",
    "strand": "Number",
    "skill": "Packing",
    "prompt": "A school has 19 seedlings. Each tray holds 9. How many empty spaces will there be if the fewest possible trays are used?",
    "answer": 8,
    "solution": "2 full trays hold 18. One extra seedling needs another tray, leaving 8 spaces.",
    "calculator": false,
    "difficulty": 3,
    "type": "choice",
    "verification": "author checked",
    "options": [
      8,
      1,
      9,
      10
    ]
  },
  {
    "id": "VM-NAP7-R-293",
    "strand": "Number",
    "skill": "Packing",
    "prompt": "A school has 31 seedlings. Each tray holds 10. How many empty spaces will there be if the fewest possible trays are used?",
    "answer": 9,
    "solution": "3 full trays hold 30. One extra seedling needs another tray, leaving 9 spaces.",
    "calculator": false,
    "difficulty": 3,
    "type": "choice",
    "verification": "author checked",
    "options": [
      9,
      1,
      10,
      11
    ]
  },
  {
    "id": "VM-NAP7-R-294",
    "strand": "Number",
    "skill": "Packing",
    "prompt": "A school has 45 seedlings. Each tray holds 11. How many empty spaces will there be if the fewest possible trays are used?",
    "answer": 10,
    "solution": "4 full trays hold 44. One extra seedling needs another tray, leaving 10 spaces.",
    "calculator": false,
    "difficulty": 3,
    "type": "choice",
    "verification": "author checked",
    "options": [
      10,
      1,
      11,
      12
    ]
  },
  {
    "id": "VM-NAP7-R-295",
    "strand": "Number",
    "skill": "Packing",
    "prompt": "A school has 25 seedlings. Each tray holds 12. How many empty spaces will there be if the fewest possible trays are used?",
    "answer": 11,
    "solution": "2 full trays hold 24. One extra seedling needs another tray, leaving 11 spaces.",
    "calculator": false,
    "difficulty": 3,
    "type": "choice",
    "verification": "author checked",
    "options": [
      11,
      1,
      12,
      13
    ]
  },
  {
    "id": "VM-NAP7-R-296",
    "strand": "Algebra",
    "skill": "Comparing plans",
    "prompt": "Two hire companies charge the amounts shown. At how many hours do the charges become equal?",
    "answer": 3,
    "solution": "Plan A starts 12 dollars higher but costs 4 dollars less per hour. 12 ÷ 4 = 3 hours.",
    "calculator": false,
    "difficulty": 3,
    "type": "numeric",
    "verification": "author checked",
    "visual": {
      "kind": "matrix",
      "headers": [
        "Plan",
        "Start fee ($)",
        "Hourly fee ($)"
      ],
      "rows": [
        [
          "A",
          12,
          2
        ],
        [
          "B",
          0,
          6
        ]
      ]
    }
  },
  {
    "id": "VM-NAP7-R-297",
    "strand": "Algebra",
    "skill": "Comparing plans",
    "prompt": "Two hire companies charge the amounts shown. At how many hours do the charges become equal?",
    "answer": 4,
    "solution": "Plan A starts 20 dollars higher but costs 5 dollars less per hour. 20 ÷ 5 = 4 hours.",
    "calculator": false,
    "difficulty": 3,
    "type": "numeric",
    "verification": "author checked",
    "visual": {
      "kind": "matrix",
      "headers": [
        "Plan",
        "Start fee ($)",
        "Hourly fee ($)"
      ],
      "rows": [
        [
          "A",
          20,
          2
        ],
        [
          "B",
          0,
          7
        ]
      ]
    }
  },
  {
    "id": "VM-NAP7-R-298",
    "strand": "Algebra",
    "skill": "Comparing plans",
    "prompt": "Two hire companies charge the amounts shown. At how many hours do the charges become equal?",
    "answer": 5,
    "solution": "Plan A starts 30 dollars higher but costs 6 dollars less per hour. 30 ÷ 6 = 5 hours.",
    "calculator": false,
    "difficulty": 3,
    "type": "numeric",
    "verification": "author checked",
    "visual": {
      "kind": "matrix",
      "headers": [
        "Plan",
        "Start fee ($)",
        "Hourly fee ($)"
      ],
      "rows": [
        [
          "A",
          30,
          2
        ],
        [
          "B",
          0,
          8
        ]
      ]
    }
  },
  {
    "id": "VM-NAP7-R-299",
    "strand": "Algebra",
    "skill": "Comparing plans",
    "prompt": "Two hire companies charge the amounts shown. At how many hours do the charges become equal?",
    "answer": 6,
    "solution": "Plan A starts 42 dollars higher but costs 7 dollars less per hour. 42 ÷ 7 = 6 hours.",
    "calculator": false,
    "difficulty": 3,
    "type": "numeric",
    "verification": "author checked",
    "visual": {
      "kind": "matrix",
      "headers": [
        "Plan",
        "Start fee ($)",
        "Hourly fee ($)"
      ],
      "rows": [
        [
          "A",
          42,
          2
        ],
        [
          "B",
          0,
          9
        ]
      ]
    }
  },
  {
    "id": "VM-NAP7-R-300",
    "strand": "Algebra",
    "skill": "Comparing plans",
    "prompt": "Two hire companies charge the amounts shown. At how many hours do the charges become equal?",
    "answer": 3,
    "solution": "Plan A starts 24 dollars higher but costs 8 dollars less per hour. 24 ÷ 8 = 3 hours.",
    "calculator": false,
    "difficulty": 3,
    "type": "numeric",
    "verification": "author checked",
    "visual": {
      "kind": "matrix",
      "headers": [
        "Plan",
        "Start fee ($)",
        "Hourly fee ($)"
      ],
      "rows": [
        [
          "A",
          24,
          2
        ],
        [
          "B",
          0,
          10
        ]
      ]
    }
  },
  {
    "id": "VM-NAP7-R-301",
    "strand": "Algebra",
    "skill": "Comparing plans",
    "prompt": "Two hire companies charge the amounts shown. At how many hours do the charges become equal?",
    "answer": 4,
    "solution": "Plan A starts 36 dollars higher but costs 9 dollars less per hour. 36 ÷ 9 = 4 hours.",
    "calculator": false,
    "difficulty": 3,
    "type": "numeric",
    "verification": "author checked",
    "visual": {
      "kind": "matrix",
      "headers": [
        "Plan",
        "Start fee ($)",
        "Hourly fee ($)"
      ],
      "rows": [
        [
          "A",
          36,
          2
        ],
        [
          "B",
          0,
          11
        ]
      ]
    }
  },
  {
    "id": "VM-NAP7-R-302",
    "strand": "Algebra",
    "skill": "Comparing plans",
    "prompt": "Two hire companies charge the amounts shown. At how many hours do the charges become equal?",
    "answer": 5,
    "solution": "Plan A starts 50 dollars higher but costs 10 dollars less per hour. 50 ÷ 10 = 5 hours.",
    "calculator": false,
    "difficulty": 3,
    "type": "numeric",
    "verification": "author checked",
    "visual": {
      "kind": "matrix",
      "headers": [
        "Plan",
        "Start fee ($)",
        "Hourly fee ($)"
      ],
      "rows": [
        [
          "A",
          50,
          2
        ],
        [
          "B",
          0,
          12
        ]
      ]
    }
  },
  {
    "id": "VM-NAP7-R-303",
    "strand": "Algebra",
    "skill": "Comparing plans",
    "prompt": "Two hire companies charge the amounts shown. At how many hours do the charges become equal?",
    "answer": 6,
    "solution": "Plan A starts 66 dollars higher but costs 11 dollars less per hour. 66 ÷ 11 = 6 hours.",
    "calculator": false,
    "difficulty": 3,
    "type": "numeric",
    "verification": "author checked",
    "visual": {
      "kind": "matrix",
      "headers": [
        "Plan",
        "Start fee ($)",
        "Hourly fee ($)"
      ],
      "rows": [
        [
          "A",
          66,
          2
        ],
        [
          "B",
          0,
          13
        ]
      ]
    }
  },
  {
    "id": "VM-NAP7-R-304",
    "strand": "Algebra",
    "skill": "Comparing plans",
    "prompt": "Two hire companies charge the amounts shown. At how many hours do the charges become equal?",
    "answer": 3,
    "solution": "Plan A starts 36 dollars higher but costs 12 dollars less per hour. 36 ÷ 12 = 3 hours.",
    "calculator": false,
    "difficulty": 3,
    "type": "numeric",
    "verification": "author checked",
    "visual": {
      "kind": "matrix",
      "headers": [
        "Plan",
        "Start fee ($)",
        "Hourly fee ($)"
      ],
      "rows": [
        [
          "A",
          36,
          2
        ],
        [
          "B",
          0,
          14
        ]
      ]
    }
  },
  {
    "id": "VM-NAP7-R-305",
    "strand": "Algebra",
    "skill": "Comparing plans",
    "prompt": "Two hire companies charge the amounts shown. At how many hours do the charges become equal?",
    "answer": 4,
    "solution": "Plan A starts 52 dollars higher but costs 13 dollars less per hour. 52 ÷ 13 = 4 hours.",
    "calculator": false,
    "difficulty": 3,
    "type": "numeric",
    "verification": "author checked",
    "visual": {
      "kind": "matrix",
      "headers": [
        "Plan",
        "Start fee ($)",
        "Hourly fee ($)"
      ],
      "rows": [
        [
          "A",
          52,
          2
        ],
        [
          "B",
          0,
          15
        ]
      ]
    }
  },
  {
    "id": "VM-NAP7-R-306",
    "strand": "Probability",
    "skill": "Complement",
    "prompt": "A counter is selected at random from the collection shown. What fraction of the counters are NOT green? Give the fraction in simplest form.",
    "answer": "2/3",
    "solution": "There are 6 counters, of which 4 are not green. Simplify 4/6.",
    "calculator": false,
    "difficulty": 3,
    "type": "choice",
    "verification": "author checked",
    "visual": {
      "kind": "matrix",
      "headers": [
        "Colour",
        "Counters"
      ],
      "rows": [
        [
          "Red",
          3
        ],
        [
          "Green",
          2
        ],
        [
          "Blue",
          1
        ]
      ]
    },
    "options": [
      "2/3",
      "1",
      "0",
      "1/2"
    ]
  },
  {
    "id": "VM-NAP7-R-307",
    "strand": "Probability",
    "skill": "Complement",
    "prompt": "A counter is selected at random from the collection shown. What fraction of the counters are NOT green? Give the fraction in simplest form.",
    "answer": "2/3",
    "solution": "There are 9 counters, of which 6 are not green. Simplify 6/9.",
    "calculator": false,
    "difficulty": 3,
    "type": "choice",
    "verification": "author checked",
    "visual": {
      "kind": "matrix",
      "headers": [
        "Colour",
        "Counters"
      ],
      "rows": [
        [
          "Red",
          4
        ],
        [
          "Green",
          3
        ],
        [
          "Blue",
          2
        ]
      ]
    },
    "options": [
      "2/3",
      "1",
      "0",
      "1/2"
    ]
  },
  {
    "id": "VM-NAP7-R-308",
    "strand": "Probability",
    "skill": "Complement",
    "prompt": "A counter is selected at random from the collection shown. What fraction of the counters are NOT green? Give the fraction in simplest form.",
    "answer": "3/5",
    "solution": "There are 10 counters, of which 6 are not green. Simplify 6/10.",
    "calculator": false,
    "difficulty": 3,
    "type": "choice",
    "verification": "author checked",
    "visual": {
      "kind": "matrix",
      "headers": [
        "Colour",
        "Counters"
      ],
      "rows": [
        [
          "Red",
          5
        ],
        [
          "Green",
          4
        ],
        [
          "Blue",
          1
        ]
      ]
    },
    "options": [
      "3/5",
      "1",
      "0",
      "1/2"
    ]
  },
  {
    "id": "VM-NAP7-R-309",
    "strand": "Probability",
    "skill": "Complement",
    "prompt": "A counter is selected at random from the collection shown. What fraction of the counters are NOT green? Give the fraction in simplest form.",
    "answer": "4/5",
    "solution": "There are 10 counters, of which 8 are not green. Simplify 8/10.",
    "calculator": false,
    "difficulty": 3,
    "type": "choice",
    "verification": "author checked",
    "visual": {
      "kind": "matrix",
      "headers": [
        "Colour",
        "Counters"
      ],
      "rows": [
        [
          "Red",
          6
        ],
        [
          "Green",
          2
        ],
        [
          "Blue",
          2
        ]
      ]
    },
    "options": [
      "4/5",
      "1",
      "0",
      "1/2"
    ]
  },
  {
    "id": "VM-NAP7-R-310",
    "strand": "Probability",
    "skill": "Complement",
    "prompt": "A counter is selected at random from the collection shown. What fraction of the counters are NOT green? Give the fraction in simplest form.",
    "answer": "4/7",
    "solution": "There are 7 counters, of which 4 are not green. Simplify 4/7.",
    "calculator": false,
    "difficulty": 3,
    "type": "choice",
    "verification": "author checked",
    "visual": {
      "kind": "matrix",
      "headers": [
        "Colour",
        "Counters"
      ],
      "rows": [
        [
          "Red",
          3
        ],
        [
          "Green",
          3
        ],
        [
          "Blue",
          1
        ]
      ]
    },
    "options": [
      "4/7",
      "1",
      "0",
      "1/2"
    ]
  },
  {
    "id": "VM-NAP7-R-311",
    "strand": "Probability",
    "skill": "Complement",
    "prompt": "A counter is selected at random from the collection shown. What fraction of the counters are NOT green? Give the fraction in simplest form.",
    "answer": "3/5",
    "solution": "There are 10 counters, of which 6 are not green. Simplify 6/10.",
    "calculator": false,
    "difficulty": 3,
    "type": "choice",
    "verification": "author checked",
    "visual": {
      "kind": "matrix",
      "headers": [
        "Colour",
        "Counters"
      ],
      "rows": [
        [
          "Red",
          4
        ],
        [
          "Green",
          4
        ],
        [
          "Blue",
          2
        ]
      ]
    },
    "options": [
      "3/5",
      "1",
      "0",
      "1/2"
    ]
  },
  {
    "id": "VM-NAP7-R-312",
    "strand": "Probability",
    "skill": "Complement",
    "prompt": "A counter is selected at random from the collection shown. What fraction of the counters are NOT green? Give the fraction in simplest form.",
    "answer": "3/4",
    "solution": "There are 8 counters, of which 6 are not green. Simplify 6/8.",
    "calculator": false,
    "difficulty": 3,
    "type": "choice",
    "verification": "author checked",
    "visual": {
      "kind": "matrix",
      "headers": [
        "Colour",
        "Counters"
      ],
      "rows": [
        [
          "Red",
          5
        ],
        [
          "Green",
          2
        ],
        [
          "Blue",
          1
        ]
      ]
    },
    "options": [
      "3/4",
      "1",
      "0",
      "1/2"
    ]
  },
  {
    "id": "VM-NAP7-R-313",
    "strand": "Probability",
    "skill": "Complement",
    "prompt": "A counter is selected at random from the collection shown. What fraction of the counters are NOT green? Give the fraction in simplest form.",
    "answer": "8/11",
    "solution": "There are 11 counters, of which 8 are not green. Simplify 8/11.",
    "calculator": false,
    "difficulty": 3,
    "type": "choice",
    "verification": "author checked",
    "visual": {
      "kind": "matrix",
      "headers": [
        "Colour",
        "Counters"
      ],
      "rows": [
        [
          "Red",
          6
        ],
        [
          "Green",
          3
        ],
        [
          "Blue",
          2
        ]
      ]
    },
    "options": [
      "8/11",
      "1",
      "0",
      "1/2"
    ]
  },
  {
    "id": "VM-NAP7-R-314",
    "strand": "Probability",
    "skill": "Complement",
    "prompt": "A counter is selected at random from the collection shown. What fraction of the counters are NOT green? Give the fraction in simplest form.",
    "answer": "1/2",
    "solution": "There are 8 counters, of which 4 are not green. Simplify 4/8.",
    "calculator": false,
    "difficulty": 3,
    "type": "choice",
    "verification": "author checked",
    "visual": {
      "kind": "matrix",
      "headers": [
        "Colour",
        "Counters"
      ],
      "rows": [
        [
          "Red",
          3
        ],
        [
          "Green",
          4
        ],
        [
          "Blue",
          1
        ]
      ]
    },
    "options": [
      "1/2",
      "1",
      "0",
      "1/3"
    ]
  },
  {
    "id": "VM-NAP7-R-315",
    "strand": "Probability",
    "skill": "Complement",
    "prompt": "A counter is selected at random from the collection shown. What fraction of the counters are NOT green? Give the fraction in simplest form.",
    "answer": "3/4",
    "solution": "There are 8 counters, of which 6 are not green. Simplify 6/8.",
    "calculator": false,
    "difficulty": 3,
    "type": "choice",
    "verification": "author checked",
    "visual": {
      "kind": "matrix",
      "headers": [
        "Colour",
        "Counters"
      ],
      "rows": [
        [
          "Red",
          4
        ],
        [
          "Green",
          2
        ],
        [
          "Blue",
          2
        ]
      ]
    },
    "options": [
      "3/4",
      "1",
      "0",
      "1/2"
    ]
  },
  {
    "id": "VM-NAP7-R-316",
    "strand": "Space and geometry",
    "skill": "Perimeter of joined tiles",
    "prompt": "The diagram shows a rectangular arrangement of unit squares. Each square has sides of 1 cm. What is the outside perimeter in centimetres?",
    "answer": 10,
    "solution": "There are 2 columns and 3 rows. Perimeter = 2 × (2+3) = 10.",
    "calculator": false,
    "difficulty": 3,
    "type": "numeric",
    "verification": "author checked",
    "visual": {
      "kind": "shapes",
      "groups": [
        {
          "label": "Arrangement",
          "cells": [
            [
              0,
              0
            ],
            [
              0,
              1
            ],
            [
              0,
              2
            ],
            [
              1,
              0
            ],
            [
              1,
              1
            ],
            [
              1,
              2
            ]
          ]
        }
      ]
    }
  },
  {
    "id": "VM-NAP7-R-317",
    "strand": "Space and geometry",
    "skill": "Perimeter of joined tiles",
    "prompt": "The diagram shows a rectangular arrangement of unit squares. Each square has sides of 1 cm. What is the outside perimeter in centimetres?",
    "answer": 14,
    "solution": "There are 3 columns and 4 rows. Perimeter = 2 × (3+4) = 14.",
    "calculator": false,
    "difficulty": 3,
    "type": "numeric",
    "verification": "author checked",
    "visual": {
      "kind": "shapes",
      "groups": [
        {
          "label": "Arrangement",
          "cells": [
            [
              0,
              0
            ],
            [
              0,
              1
            ],
            [
              0,
              2
            ],
            [
              0,
              3
            ],
            [
              1,
              0
            ],
            [
              1,
              1
            ],
            [
              1,
              2
            ],
            [
              1,
              3
            ],
            [
              2,
              0
            ],
            [
              2,
              1
            ],
            [
              2,
              2
            ],
            [
              2,
              3
            ]
          ]
        }
      ]
    }
  },
  {
    "id": "VM-NAP7-R-318",
    "strand": "Space and geometry",
    "skill": "Perimeter of joined tiles",
    "prompt": "The diagram shows a rectangular arrangement of unit squares. Each square has sides of 1 cm. What is the outside perimeter in centimetres?",
    "answer": 18,
    "solution": "There are 4 columns and 5 rows. Perimeter = 2 × (4+5) = 18.",
    "calculator": false,
    "difficulty": 3,
    "type": "numeric",
    "verification": "author checked",
    "visual": {
      "kind": "shapes",
      "groups": [
        {
          "label": "Arrangement",
          "cells": [
            [
              0,
              0
            ],
            [
              0,
              1
            ],
            [
              0,
              2
            ],
            [
              0,
              3
            ],
            [
              0,
              4
            ],
            [
              1,
              0
            ],
            [
              1,
              1
            ],
            [
              1,
              2
            ],
            [
              1,
              3
            ],
            [
              1,
              4
            ],
            [
              2,
              0
            ],
            [
              2,
              1
            ],
            [
              2,
              2
            ],
            [
              2,
              3
            ],
            [
              2,
              4
            ],
            [
              3,
              0
            ],
            [
              3,
              1
            ],
            [
              3,
              2
            ],
            [
              3,
              3
            ],
            [
              3,
              4
            ]
          ]
        }
      ]
    }
  },
  {
    "id": "VM-NAP7-R-319",
    "strand": "Space and geometry",
    "skill": "Perimeter of joined tiles",
    "prompt": "The diagram shows a rectangular arrangement of unit squares. Each square has sides of 1 cm. What is the outside perimeter in centimetres?",
    "answer": 16,
    "solution": "There are 2 columns and 6 rows. Perimeter = 2 × (2+6) = 16.",
    "calculator": false,
    "difficulty": 3,
    "type": "numeric",
    "verification": "author checked",
    "visual": {
      "kind": "shapes",
      "groups": [
        {
          "label": "Arrangement",
          "cells": [
            [
              0,
              0
            ],
            [
              0,
              1
            ],
            [
              0,
              2
            ],
            [
              0,
              3
            ],
            [
              0,
              4
            ],
            [
              0,
              5
            ],
            [
              1,
              0
            ],
            [
              1,
              1
            ],
            [
              1,
              2
            ],
            [
              1,
              3
            ],
            [
              1,
              4
            ],
            [
              1,
              5
            ]
          ]
        }
      ]
    }
  },
  {
    "id": "VM-NAP7-R-320",
    "strand": "Space and geometry",
    "skill": "Perimeter of joined tiles",
    "prompt": "The diagram shows a rectangular arrangement of unit squares. Each square has sides of 1 cm. What is the outside perimeter in centimetres?",
    "answer": 12,
    "solution": "There are 3 columns and 3 rows. Perimeter = 2 × (3+3) = 12.",
    "calculator": false,
    "difficulty": 3,
    "type": "numeric",
    "verification": "author checked",
    "visual": {
      "kind": "shapes",
      "groups": [
        {
          "label": "Arrangement",
          "cells": [
            [
              0,
              0
            ],
            [
              0,
              1
            ],
            [
              0,
              2
            ],
            [
              1,
              0
            ],
            [
              1,
              1
            ],
            [
              1,
              2
            ],
            [
              2,
              0
            ],
            [
              2,
              1
            ],
            [
              2,
              2
            ]
          ]
        }
      ]
    }
  },
  {
    "id": "VM-NAP7-R-321",
    "strand": "Space and geometry",
    "skill": "Perimeter of joined tiles",
    "prompt": "The diagram shows a rectangular arrangement of unit squares. Each square has sides of 1 cm. What is the outside perimeter in centimetres?",
    "answer": 16,
    "solution": "There are 4 columns and 4 rows. Perimeter = 2 × (4+4) = 16.",
    "calculator": false,
    "difficulty": 3,
    "type": "numeric",
    "verification": "author checked",
    "visual": {
      "kind": "shapes",
      "groups": [
        {
          "label": "Arrangement",
          "cells": [
            [
              0,
              0
            ],
            [
              0,
              1
            ],
            [
              0,
              2
            ],
            [
              0,
              3
            ],
            [
              1,
              0
            ],
            [
              1,
              1
            ],
            [
              1,
              2
            ],
            [
              1,
              3
            ],
            [
              2,
              0
            ],
            [
              2,
              1
            ],
            [
              2,
              2
            ],
            [
              2,
              3
            ],
            [
              3,
              0
            ],
            [
              3,
              1
            ],
            [
              3,
              2
            ],
            [
              3,
              3
            ]
          ]
        }
      ]
    }
  },
  {
    "id": "VM-NAP7-R-322",
    "strand": "Space and geometry",
    "skill": "Perimeter of joined tiles",
    "prompt": "The diagram shows a rectangular arrangement of unit squares. Each square has sides of 1 cm. What is the outside perimeter in centimetres?",
    "answer": 14,
    "solution": "There are 2 columns and 5 rows. Perimeter = 2 × (2+5) = 14.",
    "calculator": false,
    "difficulty": 3,
    "type": "numeric",
    "verification": "author checked",
    "visual": {
      "kind": "shapes",
      "groups": [
        {
          "label": "Arrangement",
          "cells": [
            [
              0,
              0
            ],
            [
              0,
              1
            ],
            [
              0,
              2
            ],
            [
              0,
              3
            ],
            [
              0,
              4
            ],
            [
              1,
              0
            ],
            [
              1,
              1
            ],
            [
              1,
              2
            ],
            [
              1,
              3
            ],
            [
              1,
              4
            ]
          ]
        }
      ]
    }
  },
  {
    "id": "VM-NAP7-R-323",
    "strand": "Space and geometry",
    "skill": "Perimeter of joined tiles",
    "prompt": "The diagram shows a rectangular arrangement of unit squares. Each square has sides of 1 cm. What is the outside perimeter in centimetres?",
    "answer": 18,
    "solution": "There are 3 columns and 6 rows. Perimeter = 2 × (3+6) = 18.",
    "calculator": false,
    "difficulty": 3,
    "type": "numeric",
    "verification": "author checked",
    "visual": {
      "kind": "shapes",
      "groups": [
        {
          "label": "Arrangement",
          "cells": [
            [
              0,
              0
            ],
            [
              0,
              1
            ],
            [
              0,
              2
            ],
            [
              0,
              3
            ],
            [
              0,
              4
            ],
            [
              0,
              5
            ],
            [
              1,
              0
            ],
            [
              1,
              1
            ],
            [
              1,
              2
            ],
            [
              1,
              3
            ],
            [
              1,
              4
            ],
            [
              1,
              5
            ],
            [
              2,
              0
            ],
            [
              2,
              1
            ],
            [
              2,
              2
            ],
            [
              2,
              3
            ],
            [
              2,
              4
            ],
            [
              2,
              5
            ]
          ]
        }
      ]
    }
  },
  {
    "id": "VM-NAP7-R-324",
    "strand": "Space and geometry",
    "skill": "Perimeter of joined tiles",
    "prompt": "The diagram shows a rectangular arrangement of unit squares. Each square has sides of 1 cm. What is the outside perimeter in centimetres?",
    "answer": 14,
    "solution": "There are 4 columns and 3 rows. Perimeter = 2 × (4+3) = 14.",
    "calculator": false,
    "difficulty": 3,
    "type": "numeric",
    "verification": "author checked",
    "visual": {
      "kind": "shapes",
      "groups": [
        {
          "label": "Arrangement",
          "cells": [
            [
              0,
              0
            ],
            [
              0,
              1
            ],
            [
              0,
              2
            ],
            [
              1,
              0
            ],
            [
              1,
              1
            ],
            [
              1,
              2
            ],
            [
              2,
              0
            ],
            [
              2,
              1
            ],
            [
              2,
              2
            ],
            [
              3,
              0
            ],
            [
              3,
              1
            ],
            [
              3,
              2
            ]
          ]
        }
      ]
    }
  },
  {
    "id": "VM-NAP7-R-325",
    "strand": "Space and geometry",
    "skill": "Perimeter of joined tiles",
    "prompt": "The diagram shows a rectangular arrangement of unit squares. Each square has sides of 1 cm. What is the outside perimeter in centimetres?",
    "answer": 12,
    "solution": "There are 2 columns and 4 rows. Perimeter = 2 × (2+4) = 12.",
    "calculator": false,
    "difficulty": 3,
    "type": "numeric",
    "verification": "author checked",
    "visual": {
      "kind": "shapes",
      "groups": [
        {
          "label": "Arrangement",
          "cells": [
            [
              0,
              0
            ],
            [
              0,
              1
            ],
            [
              0,
              2
            ],
            [
              0,
              3
            ],
            [
              1,
              0
            ],
            [
              1,
              1
            ],
            [
              1,
              2
            ],
            [
              1,
              3
            ]
          ]
        }
      ]
    }
  },
  {
    "id": "VM-NAP7-R-326",
    "strand": "Measurement",
    "skill": "Distance between markers",
    "prompt": "Two markers are shown on a straight track. How far apart are they in metres?",
    "answer": 5,
    "solution": "Subtract both end distances from the total: 10 − 2 − 3 = 5.",
    "calculator": false,
    "difficulty": 3,
    "type": "numeric",
    "verification": "author checked",
    "visual": {
      "kind": "track",
      "length": 10,
      "left": 2,
      "right": 3
    }
  },
  {
    "id": "VM-NAP7-R-327",
    "strand": "Measurement",
    "skill": "Distance between markers",
    "prompt": "Two markers are shown on a straight track. How far apart are they in metres?",
    "answer": 4,
    "solution": "Subtract both end distances from the total: 11 − 3 − 4 = 4.",
    "calculator": false,
    "difficulty": 3,
    "type": "numeric",
    "verification": "author checked",
    "visual": {
      "kind": "track",
      "length": 11,
      "left": 3,
      "right": 4
    }
  },
  {
    "id": "VM-NAP7-R-328",
    "strand": "Measurement",
    "skill": "Distance between markers",
    "prompt": "Two markers are shown on a straight track. How far apart are they in metres?",
    "answer": 3,
    "solution": "Subtract both end distances from the total: 12 − 4 − 5 = 3.",
    "calculator": false,
    "difficulty": 3,
    "type": "numeric",
    "verification": "author checked",
    "visual": {
      "kind": "track",
      "length": 12,
      "left": 4,
      "right": 5
    }
  },
  {
    "id": "VM-NAP7-R-329",
    "strand": "Measurement",
    "skill": "Distance between markers",
    "prompt": "Two markers are shown on a straight track. How far apart are they in metres?",
    "answer": 5,
    "solution": "Subtract both end distances from the total: 13 − 5 − 3 = 5.",
    "calculator": false,
    "difficulty": 3,
    "type": "numeric",
    "verification": "author checked",
    "visual": {
      "kind": "track",
      "length": 13,
      "left": 5,
      "right": 3
    }
  },
  {
    "id": "VM-NAP7-R-330",
    "strand": "Measurement",
    "skill": "Distance between markers",
    "prompt": "Two markers are shown on a straight track. How far apart are they in metres?",
    "answer": 8,
    "solution": "Subtract both end distances from the total: 14 − 2 − 4 = 8.",
    "calculator": false,
    "difficulty": 3,
    "type": "numeric",
    "verification": "author checked",
    "visual": {
      "kind": "track",
      "length": 14,
      "left": 2,
      "right": 4
    }
  },
  {
    "id": "VM-NAP7-R-331",
    "strand": "Measurement",
    "skill": "Distance between markers",
    "prompt": "Two markers are shown on a straight track. How far apart are they in metres?",
    "answer": 7,
    "solution": "Subtract both end distances from the total: 15 − 3 − 5 = 7.",
    "calculator": false,
    "difficulty": 3,
    "type": "numeric",
    "verification": "author checked",
    "visual": {
      "kind": "track",
      "length": 15,
      "left": 3,
      "right": 5
    }
  },
  {
    "id": "VM-NAP7-R-332",
    "strand": "Measurement",
    "skill": "Distance between markers",
    "prompt": "Two markers are shown on a straight track. How far apart are they in metres?",
    "answer": 9,
    "solution": "Subtract both end distances from the total: 16 − 4 − 3 = 9.",
    "calculator": false,
    "difficulty": 3,
    "type": "numeric",
    "verification": "author checked",
    "visual": {
      "kind": "track",
      "length": 16,
      "left": 4,
      "right": 3
    }
  },
  {
    "id": "VM-NAP7-R-333",
    "strand": "Measurement",
    "skill": "Distance between markers",
    "prompt": "Two markers are shown on a straight track. How far apart are they in metres?",
    "answer": 8,
    "solution": "Subtract both end distances from the total: 17 − 5 − 4 = 8.",
    "calculator": false,
    "difficulty": 3,
    "type": "numeric",
    "verification": "author checked",
    "visual": {
      "kind": "track",
      "length": 17,
      "left": 5,
      "right": 4
    }
  },
  {
    "id": "VM-NAP7-R-334",
    "strand": "Measurement",
    "skill": "Distance between markers",
    "prompt": "Two markers are shown on a straight track. How far apart are they in metres?",
    "answer": 11,
    "solution": "Subtract both end distances from the total: 18 − 2 − 5 = 11.",
    "calculator": false,
    "difficulty": 3,
    "type": "numeric",
    "verification": "author checked",
    "visual": {
      "kind": "track",
      "length": 18,
      "left": 2,
      "right": 5
    }
  },
  {
    "id": "VM-NAP7-R-335",
    "strand": "Measurement",
    "skill": "Distance between markers",
    "prompt": "Two markers are shown on a straight track. How far apart are they in metres?",
    "answer": 13,
    "solution": "Subtract both end distances from the total: 19 − 3 − 3 = 13.",
    "calculator": false,
    "difficulty": 3,
    "type": "numeric",
    "verification": "author checked",
    "visual": {
      "kind": "track",
      "length": 19,
      "left": 3,
      "right": 3
    }
  },
  {
    "id": "VM-NAP7-R-336",
    "strand": "Statistics",
    "skill": "Missing frequency",
    "prompt": "The table shows survey responses. There were 10 responses altogether. How many selected the missing category?",
    "answer": 3,
    "solution": "Subtract known counts: 10 − 5 − 2 = 3.",
    "calculator": false,
    "difficulty": 3,
    "type": "numeric",
    "verification": "author checked",
    "visual": {
      "kind": "matrix",
      "headers": [
        "Response",
        "Count"
      ],
      "rows": [
        [
          "Walk",
          5
        ],
        [
          "Bus",
          2
        ],
        [
          "Cycle",
          "?"
        ]
      ]
    }
  },
  {
    "id": "VM-NAP7-R-337",
    "strand": "Statistics",
    "skill": "Missing frequency",
    "prompt": "The table shows survey responses. There were 13 responses altogether. How many selected the missing category?",
    "answer": 4,
    "solution": "Subtract known counts: 13 − 6 − 3 = 4.",
    "calculator": false,
    "difficulty": 3,
    "type": "numeric",
    "verification": "author checked",
    "visual": {
      "kind": "matrix",
      "headers": [
        "Response",
        "Count"
      ],
      "rows": [
        [
          "Walk",
          6
        ],
        [
          "Bus",
          3
        ],
        [
          "Cycle",
          "?"
        ]
      ]
    }
  },
  {
    "id": "VM-NAP7-R-338",
    "strand": "Statistics",
    "skill": "Missing frequency",
    "prompt": "The table shows survey responses. There were 16 responses altogether. How many selected the missing category?",
    "answer": 5,
    "solution": "Subtract known counts: 16 − 7 − 4 = 5.",
    "calculator": false,
    "difficulty": 3,
    "type": "numeric",
    "verification": "author checked",
    "visual": {
      "kind": "matrix",
      "headers": [
        "Response",
        "Count"
      ],
      "rows": [
        [
          "Walk",
          7
        ],
        [
          "Bus",
          4
        ],
        [
          "Cycle",
          "?"
        ]
      ]
    }
  },
  {
    "id": "VM-NAP7-R-339",
    "strand": "Statistics",
    "skill": "Missing frequency",
    "prompt": "The table shows survey responses. There were 16 responses altogether. How many selected the missing category?",
    "answer": 3,
    "solution": "Subtract known counts: 16 − 8 − 5 = 3.",
    "calculator": false,
    "difficulty": 3,
    "type": "numeric",
    "verification": "author checked",
    "visual": {
      "kind": "matrix",
      "headers": [
        "Response",
        "Count"
      ],
      "rows": [
        [
          "Walk",
          8
        ],
        [
          "Bus",
          5
        ],
        [
          "Cycle",
          "?"
        ]
      ]
    }
  },
  {
    "id": "VM-NAP7-R-340",
    "strand": "Statistics",
    "skill": "Missing frequency",
    "prompt": "The table shows survey responses. There were 15 responses altogether. How many selected the missing category?",
    "answer": 4,
    "solution": "Subtract known counts: 15 − 9 − 2 = 4.",
    "calculator": false,
    "difficulty": 3,
    "type": "numeric",
    "verification": "author checked",
    "visual": {
      "kind": "matrix",
      "headers": [
        "Response",
        "Count"
      ],
      "rows": [
        [
          "Walk",
          9
        ],
        [
          "Bus",
          2
        ],
        [
          "Cycle",
          "?"
        ]
      ]
    }
  },
  {
    "id": "VM-NAP7-R-341",
    "strand": "Statistics",
    "skill": "Missing frequency",
    "prompt": "The table shows survey responses. There were 18 responses altogether. How many selected the missing category?",
    "answer": 5,
    "solution": "Subtract known counts: 18 − 10 − 3 = 5.",
    "calculator": false,
    "difficulty": 3,
    "type": "numeric",
    "verification": "author checked",
    "visual": {
      "kind": "matrix",
      "headers": [
        "Response",
        "Count"
      ],
      "rows": [
        [
          "Walk",
          10
        ],
        [
          "Bus",
          3
        ],
        [
          "Cycle",
          "?"
        ]
      ]
    }
  },
  {
    "id": "VM-NAP7-R-342",
    "strand": "Statistics",
    "skill": "Missing frequency",
    "prompt": "The table shows survey responses. There were 18 responses altogether. How many selected the missing category?",
    "answer": 3,
    "solution": "Subtract known counts: 18 − 11 − 4 = 3.",
    "calculator": false,
    "difficulty": 3,
    "type": "numeric",
    "verification": "author checked",
    "visual": {
      "kind": "matrix",
      "headers": [
        "Response",
        "Count"
      ],
      "rows": [
        [
          "Walk",
          11
        ],
        [
          "Bus",
          4
        ],
        [
          "Cycle",
          "?"
        ]
      ]
    }
  },
  {
    "id": "VM-NAP7-R-343",
    "strand": "Statistics",
    "skill": "Missing frequency",
    "prompt": "The table shows survey responses. There were 21 responses altogether. How many selected the missing category?",
    "answer": 4,
    "solution": "Subtract known counts: 21 − 12 − 5 = 4.",
    "calculator": false,
    "difficulty": 3,
    "type": "numeric",
    "verification": "author checked",
    "visual": {
      "kind": "matrix",
      "headers": [
        "Response",
        "Count"
      ],
      "rows": [
        [
          "Walk",
          12
        ],
        [
          "Bus",
          5
        ],
        [
          "Cycle",
          "?"
        ]
      ]
    }
  },
  {
    "id": "VM-NAP7-R-344",
    "strand": "Statistics",
    "skill": "Missing frequency",
    "prompt": "The table shows survey responses. There were 20 responses altogether. How many selected the missing category?",
    "answer": 5,
    "solution": "Subtract known counts: 20 − 13 − 2 = 5.",
    "calculator": false,
    "difficulty": 3,
    "type": "numeric",
    "verification": "author checked",
    "visual": {
      "kind": "matrix",
      "headers": [
        "Response",
        "Count"
      ],
      "rows": [
        [
          "Walk",
          13
        ],
        [
          "Bus",
          2
        ],
        [
          "Cycle",
          "?"
        ]
      ]
    }
  },
  {
    "id": "VM-NAP7-R-345",
    "strand": "Statistics",
    "skill": "Missing frequency",
    "prompt": "The table shows survey responses. There were 20 responses altogether. How many selected the missing category?",
    "answer": 3,
    "solution": "Subtract known counts: 20 − 14 − 3 = 3.",
    "calculator": false,
    "difficulty": 3,
    "type": "numeric",
    "verification": "author checked",
    "visual": {
      "kind": "matrix",
      "headers": [
        "Response",
        "Count"
      ],
      "rows": [
        [
          "Walk",
          14
        ],
        [
          "Bus",
          3
        ],
        [
          "Cycle",
          "?"
        ]
      ]
    }
  },
  {
    "id": "VM-NAP7-R-346",
    "strand": "Number",
    "skill": "Unit price",
    "prompt": "A pack of 3 identical notebooks costs $36. A single notebook costs $14. How much is saved by buying the pack instead of 3 singles?",
    "answer": 6,
    "solution": "Singles cost 3 × 14 = 42. Pack costs 36. Difference = 6.",
    "calculator": false,
    "difficulty": 3,
    "type": "numeric",
    "verification": "author checked"
  },
  {
    "id": "VM-NAP7-R-347",
    "strand": "Number",
    "skill": "Unit price",
    "prompt": "A pack of 4 identical notebooks costs $52. A single notebook costs $15. How much is saved by buying the pack instead of 4 singles?",
    "answer": 8,
    "solution": "Singles cost 4 × 15 = 60. Pack costs 52. Difference = 8.",
    "calculator": false,
    "difficulty": 3,
    "type": "numeric",
    "verification": "author checked"
  },
  {
    "id": "VM-NAP7-R-348",
    "strand": "Number",
    "skill": "Unit price",
    "prompt": "A pack of 5 identical notebooks costs $70. A single notebook costs $16. How much is saved by buying the pack instead of 5 singles?",
    "answer": 10,
    "solution": "Singles cost 5 × 16 = 80. Pack costs 70. Difference = 10.",
    "calculator": false,
    "difficulty": 3,
    "type": "numeric",
    "verification": "author checked"
  },
  {
    "id": "VM-NAP7-R-349",
    "strand": "Number",
    "skill": "Unit price",
    "prompt": "A pack of 3 identical notebooks costs $45. A single notebook costs $17. How much is saved by buying the pack instead of 3 singles?",
    "answer": 6,
    "solution": "Singles cost 3 × 17 = 51. Pack costs 45. Difference = 6.",
    "calculator": false,
    "difficulty": 3,
    "type": "numeric",
    "verification": "author checked"
  },
  {
    "id": "VM-NAP7-R-350",
    "strand": "Number",
    "skill": "Unit price",
    "prompt": "A pack of 4 identical notebooks costs $64. A single notebook costs $18. How much is saved by buying the pack instead of 4 singles?",
    "answer": 8,
    "solution": "Singles cost 4 × 18 = 72. Pack costs 64. Difference = 8.",
    "calculator": false,
    "difficulty": 3,
    "type": "numeric",
    "verification": "author checked"
  },
  {
    "id": "VM-NAP7-R-351",
    "strand": "Number",
    "skill": "Unit price",
    "prompt": "A pack of 5 identical notebooks costs $85. A single notebook costs $19. How much is saved by buying the pack instead of 5 singles?",
    "answer": 10,
    "solution": "Singles cost 5 × 19 = 95. Pack costs 85. Difference = 10.",
    "calculator": false,
    "difficulty": 3,
    "type": "numeric",
    "verification": "author checked"
  },
  {
    "id": "VM-NAP7-R-352",
    "strand": "Number",
    "skill": "Unit price",
    "prompt": "A pack of 3 identical notebooks costs $54. A single notebook costs $20. How much is saved by buying the pack instead of 3 singles?",
    "answer": 6,
    "solution": "Singles cost 3 × 20 = 60. Pack costs 54. Difference = 6.",
    "calculator": false,
    "difficulty": 3,
    "type": "numeric",
    "verification": "author checked"
  },
  {
    "id": "VM-NAP7-R-353",
    "strand": "Number",
    "skill": "Unit price",
    "prompt": "A pack of 4 identical notebooks costs $76. A single notebook costs $21. How much is saved by buying the pack instead of 4 singles?",
    "answer": 8,
    "solution": "Singles cost 4 × 21 = 84. Pack costs 76. Difference = 8.",
    "calculator": false,
    "difficulty": 3,
    "type": "numeric",
    "verification": "author checked"
  },
  {
    "id": "VM-NAP7-R-354",
    "strand": "Number",
    "skill": "Unit price",
    "prompt": "A pack of 5 identical notebooks costs $100. A single notebook costs $22. How much is saved by buying the pack instead of 5 singles?",
    "answer": 10,
    "solution": "Singles cost 5 × 22 = 110. Pack costs 100. Difference = 10.",
    "calculator": false,
    "difficulty": 3,
    "type": "numeric",
    "verification": "author checked"
  },
  {
    "id": "VM-NAP7-R-355",
    "strand": "Number",
    "skill": "Unit price",
    "prompt": "A pack of 3 identical notebooks costs $63. A single notebook costs $23. How much is saved by buying the pack instead of 3 singles?",
    "answer": 6,
    "solution": "Singles cost 3 × 23 = 69. Pack costs 63. Difference = 6.",
    "calculator": false,
    "difficulty": 3,
    "type": "numeric",
    "verification": "author checked"
  },
  {
    "id": "VM-NAP7-R-356",
    "strand": "Algebra",
    "skill": "Growing pattern",
    "prompt": "The table shows a constant increase in the number of tiles per stage. How many tiles are in stage 4?",
    "answer": 11,
    "solution": "Stage 1 has 2; each stage adds 3. Stage 4: 2 + 3 × 3 = 11.",
    "calculator": false,
    "difficulty": 3,
    "type": "numeric",
    "verification": "author checked",
    "visual": {
      "kind": "matrix",
      "headers": [
        "Stage",
        "Tiles"
      ],
      "rows": [
        [
          1,
          2
        ],
        [
          2,
          5
        ],
        [
          3,
          8
        ]
      ]
    }
  },
  {
    "id": "VM-NAP7-R-357",
    "strand": "Algebra",
    "skill": "Growing pattern",
    "prompt": "The table shows a constant increase in the number of tiles per stage. How many tiles are in stage 5?",
    "answer": 19,
    "solution": "Stage 1 has 3; each stage adds 4. Stage 5: 3 + 4 × 4 = 19.",
    "calculator": false,
    "difficulty": 3,
    "type": "numeric",
    "verification": "author checked",
    "visual": {
      "kind": "matrix",
      "headers": [
        "Stage",
        "Tiles"
      ],
      "rows": [
        [
          1,
          3
        ],
        [
          2,
          7
        ],
        [
          3,
          11
        ]
      ]
    }
  },
  {
    "id": "VM-NAP7-R-358",
    "strand": "Algebra",
    "skill": "Growing pattern",
    "prompt": "The table shows a constant increase in the number of tiles per stage. How many tiles are in stage 6?",
    "answer": 29,
    "solution": "Stage 1 has 4; each stage adds 5. Stage 6: 4 + 5 × 5 = 29.",
    "calculator": false,
    "difficulty": 3,
    "type": "numeric",
    "verification": "author checked",
    "visual": {
      "kind": "matrix",
      "headers": [
        "Stage",
        "Tiles"
      ],
      "rows": [
        [
          1,
          4
        ],
        [
          2,
          9
        ],
        [
          3,
          14
        ]
      ]
    }
  },
  {
    "id": "VM-NAP7-R-359",
    "strand": "Algebra",
    "skill": "Growing pattern",
    "prompt": "The table shows a constant increase in the number of tiles per stage. How many tiles are in stage 7?",
    "answer": 23,
    "solution": "Stage 1 has 5; each stage adds 3. Stage 7: 5 + 6 × 3 = 23.",
    "calculator": false,
    "difficulty": 3,
    "type": "numeric",
    "verification": "author checked",
    "visual": {
      "kind": "matrix",
      "headers": [
        "Stage",
        "Tiles"
      ],
      "rows": [
        [
          1,
          5
        ],
        [
          2,
          8
        ],
        [
          3,
          11
        ]
      ]
    }
  },
  {
    "id": "VM-NAP7-R-360",
    "strand": "Algebra",
    "skill": "Growing pattern",
    "prompt": "The table shows a constant increase in the number of tiles per stage. How many tiles are in stage 8?",
    "answer": 30,
    "solution": "Stage 1 has 2; each stage adds 4. Stage 8: 2 + 7 × 4 = 30.",
    "calculator": false,
    "difficulty": 3,
    "type": "numeric",
    "verification": "author checked",
    "visual": {
      "kind": "matrix",
      "headers": [
        "Stage",
        "Tiles"
      ],
      "rows": [
        [
          1,
          2
        ],
        [
          2,
          6
        ],
        [
          3,
          10
        ]
      ]
    }
  },
  {
    "id": "VM-NAP7-R-361",
    "strand": "Algebra",
    "skill": "Growing pattern",
    "prompt": "The table shows a constant increase in the number of tiles per stage. How many tiles are in stage 9?",
    "answer": 43,
    "solution": "Stage 1 has 3; each stage adds 5. Stage 9: 3 + 8 × 5 = 43.",
    "calculator": false,
    "difficulty": 3,
    "type": "numeric",
    "verification": "author checked",
    "visual": {
      "kind": "matrix",
      "headers": [
        "Stage",
        "Tiles"
      ],
      "rows": [
        [
          1,
          3
        ],
        [
          2,
          8
        ],
        [
          3,
          13
        ]
      ]
    }
  },
  {
    "id": "VM-NAP7-R-362",
    "strand": "Algebra",
    "skill": "Growing pattern",
    "prompt": "The table shows a constant increase in the number of tiles per stage. How many tiles are in stage 10?",
    "answer": 31,
    "solution": "Stage 1 has 4; each stage adds 3. Stage 10: 4 + 9 × 3 = 31.",
    "calculator": false,
    "difficulty": 3,
    "type": "numeric",
    "verification": "author checked",
    "visual": {
      "kind": "matrix",
      "headers": [
        "Stage",
        "Tiles"
      ],
      "rows": [
        [
          1,
          4
        ],
        [
          2,
          7
        ],
        [
          3,
          10
        ]
      ]
    }
  },
  {
    "id": "VM-NAP7-R-363",
    "strand": "Algebra",
    "skill": "Growing pattern",
    "prompt": "The table shows a constant increase in the number of tiles per stage. How many tiles are in stage 11?",
    "answer": 45,
    "solution": "Stage 1 has 5; each stage adds 4. Stage 11: 5 + 10 × 4 = 45.",
    "calculator": false,
    "difficulty": 3,
    "type": "numeric",
    "verification": "author checked",
    "visual": {
      "kind": "matrix",
      "headers": [
        "Stage",
        "Tiles"
      ],
      "rows": [
        [
          1,
          5
        ],
        [
          2,
          9
        ],
        [
          3,
          13
        ]
      ]
    }
  },
  {
    "id": "VM-NAP7-R-364",
    "strand": "Algebra",
    "skill": "Growing pattern",
    "prompt": "The table shows a constant increase in the number of tiles per stage. How many tiles are in stage 12?",
    "answer": 57,
    "solution": "Stage 1 has 2; each stage adds 5. Stage 12: 2 + 11 × 5 = 57.",
    "calculator": false,
    "difficulty": 3,
    "type": "numeric",
    "verification": "author checked",
    "visual": {
      "kind": "matrix",
      "headers": [
        "Stage",
        "Tiles"
      ],
      "rows": [
        [
          1,
          2
        ],
        [
          2,
          7
        ],
        [
          3,
          12
        ]
      ]
    }
  },
  {
    "id": "VM-NAP7-R-365",
    "strand": "Algebra",
    "skill": "Growing pattern",
    "prompt": "The table shows a constant increase in the number of tiles per stage. How many tiles are in stage 13?",
    "answer": 39,
    "solution": "Stage 1 has 3; each stage adds 3. Stage 13: 3 + 12 × 3 = 39.",
    "calculator": false,
    "difficulty": 3,
    "type": "numeric",
    "verification": "author checked",
    "visual": {
      "kind": "matrix",
      "headers": [
        "Stage",
        "Tiles"
      ],
      "rows": [
        [
          1,
          3
        ],
        [
          2,
          6
        ],
        [
          3,
          9
        ]
      ]
    }
  },
  {
    "id": "VM-NAP7-R-366",
    "strand": "Space and geometry",
    "skill": "Rectangular prism",
    "prompt": "A solid box is built from unit cubes. The base has 2 rows of 3 cubes. There are 2 identical layers. How many cubes are hidden or visible altogether?",
    "answer": 12,
    "solution": "Each layer contains 6 cubes. Multiply by 2 layers to get 12.",
    "calculator": false,
    "difficulty": 3,
    "type": "numeric",
    "verification": "author checked"
  },
  {
    "id": "VM-NAP7-R-367",
    "strand": "Space and geometry",
    "skill": "Rectangular prism",
    "prompt": "A solid box is built from unit cubes. The base has 3 rows of 4 cubes. There are 3 identical layers. How many cubes are hidden or visible altogether?",
    "answer": 36,
    "solution": "Each layer contains 12 cubes. Multiply by 3 layers to get 36.",
    "calculator": false,
    "difficulty": 3,
    "type": "numeric",
    "verification": "author checked"
  },
  {
    "id": "VM-NAP7-R-368",
    "strand": "Space and geometry",
    "skill": "Rectangular prism",
    "prompt": "A solid box is built from unit cubes. The base has 4 rows of 5 cubes. There are 4 identical layers. How many cubes are hidden or visible altogether?",
    "answer": 80,
    "solution": "Each layer contains 20 cubes. Multiply by 4 layers to get 80.",
    "calculator": false,
    "difficulty": 3,
    "type": "numeric",
    "verification": "author checked"
  },
  {
    "id": "VM-NAP7-R-369",
    "strand": "Space and geometry",
    "skill": "Rectangular prism",
    "prompt": "A solid box is built from unit cubes. The base has 2 rows of 6 cubes. There are 5 identical layers. How many cubes are hidden or visible altogether?",
    "answer": 60,
    "solution": "Each layer contains 12 cubes. Multiply by 5 layers to get 60.",
    "calculator": false,
    "difficulty": 3,
    "type": "numeric",
    "verification": "author checked"
  },
  {
    "id": "VM-NAP7-R-370",
    "strand": "Space and geometry",
    "skill": "Rectangular prism",
    "prompt": "A solid box is built from unit cubes. The base has 3 rows of 3 cubes. There are 6 identical layers. How many cubes are hidden or visible altogether?",
    "answer": 54,
    "solution": "Each layer contains 9 cubes. Multiply by 6 layers to get 54.",
    "calculator": false,
    "difficulty": 3,
    "type": "numeric",
    "verification": "author checked"
  },
  {
    "id": "VM-NAP7-R-371",
    "strand": "Space and geometry",
    "skill": "Rectangular prism",
    "prompt": "A solid box is built from unit cubes. The base has 4 rows of 4 cubes. There are 7 identical layers. How many cubes are hidden or visible altogether?",
    "answer": 112,
    "solution": "Each layer contains 16 cubes. Multiply by 7 layers to get 112.",
    "calculator": false,
    "difficulty": 3,
    "type": "numeric",
    "verification": "author checked"
  },
  {
    "id": "VM-NAP7-R-372",
    "strand": "Space and geometry",
    "skill": "Rectangular prism",
    "prompt": "A solid box is built from unit cubes. The base has 2 rows of 5 cubes. There are 8 identical layers. How many cubes are hidden or visible altogether?",
    "answer": 80,
    "solution": "Each layer contains 10 cubes. Multiply by 8 layers to get 80.",
    "calculator": false,
    "difficulty": 3,
    "type": "numeric",
    "verification": "author checked"
  },
  {
    "id": "VM-NAP7-R-373",
    "strand": "Space and geometry",
    "skill": "Rectangular prism",
    "prompt": "A solid box is built from unit cubes. The base has 3 rows of 6 cubes. There are 9 identical layers. How many cubes are hidden or visible altogether?",
    "answer": 162,
    "solution": "Each layer contains 18 cubes. Multiply by 9 layers to get 162.",
    "calculator": false,
    "difficulty": 3,
    "type": "numeric",
    "verification": "author checked"
  },
  {
    "id": "VM-NAP7-R-374",
    "strand": "Space and geometry",
    "skill": "Rectangular prism",
    "prompt": "A solid box is built from unit cubes. The base has 4 rows of 3 cubes. There are 10 identical layers. How many cubes are hidden or visible altogether?",
    "answer": 120,
    "solution": "Each layer contains 12 cubes. Multiply by 10 layers to get 120.",
    "calculator": false,
    "difficulty": 3,
    "type": "numeric",
    "verification": "author checked"
  },
  {
    "id": "VM-NAP7-R-375",
    "strand": "Space and geometry",
    "skill": "Rectangular prism",
    "prompt": "A solid box is built from unit cubes. The base has 2 rows of 4 cubes. There are 11 identical layers. How many cubes are hidden or visible altogether?",
    "answer": 88,
    "solution": "Each layer contains 8 cubes. Multiply by 11 layers to get 88.",
    "calculator": false,
    "difficulty": 3,
    "type": "numeric",
    "verification": "author checked"
  },
  {
    "id": "VM-NAP7-R-376",
    "strand": "Statistics",
    "skill": "Missing frequency",
    "prompt": "A survey has 26 responses. The table lists three of the four categories. How many responses were in the missing category?",
    "answer": 7,
    "solution": "Listed responses: 6+9+4=19. Subtract from 26 to get 7.",
    "calculator": false,
    "difficulty": 2,
    "type": "numeric",
    "verification": "verified",
    "visual": {
      "kind": "table",
      "labels": [
        "Walk",
        "Bus",
        "Bike"
      ],
      "values": [
        6,
        9,
        4
      ],
      "unit": "Responses"
    }
  },
  {
    "id": "VM-NAP7-R-377",
    "strand": "Algebra",
    "skill": "Reverse pattern",
    "prompt": "The table shows the cost of hiring identical items, including a fixed booking fee. What is the booking fee in dollars?",
    "answer": 3,
    "solution": "Each extra item costs 2 dollars. For two items, subtract 4 from 7 to get 3.",
    "calculator": false,
    "difficulty": 2,
    "type": "numeric",
    "verification": "verified",
    "visual": {
      "kind": "matrix",
      "headers": [
        "Items",
        "Cost ($)"
      ],
      "rows": [
        [
          2,
          7
        ],
        [
          3,
          9
        ],
        [
          5,
          13
        ]
      ]
    }
  },
  {
    "id": "VM-NAP7-R-378",
    "strand": "Space and geometry",
    "skill": "Boundary length",
    "prompt": "Each square in the floor plan has sides of 1 m. How many metres of edging are needed around the outside?",
    "answer": 10,
    "solution": "The missing corner removes two outside edges but adds two inside edges. The perimeter remains 2 × (3+2) = 10 m.",
    "calculator": false,
    "difficulty": 2,
    "type": "numeric",
    "verification": "verified",
    "visual": {
      "kind": "shapes",
      "groups": [
        {
          "label": "Floor plan",
          "cells": [
            [
              0,
              0
            ],
            [
              0,
              1
            ],
            [
              1,
              0
            ],
            [
              1,
              1
            ],
            [
              2,
              0
            ]
          ]
        }
      ]
    }
  },
  {
    "id": "VM-NAP7-R-379",
    "strand": "Measurement",
    "skill": "Uncovered area",
    "prompt": "A rectangular sign is fixed to a rectangular board. How many square centimetres of the board are not covered by the sign?",
    "answer": 84,
    "solution": "Board area 12 × 8 = 96. Sign area 4 × 3 = 12. Difference = 84.",
    "calculator": true,
    "difficulty": 2,
    "type": "numeric",
    "verification": "verified",
    "visual": {
      "kind": "board",
      "outer": [
        12,
        8
      ],
      "inner": [
        4,
        3
      ]
    }
  },
  {
    "id": "VM-NAP7-R-380",
    "strand": "Probability",
    "skill": "Complementary chance",
    "prompt": "A bag contains the counters listed. One is drawn without looking. How many counters give a result other than blue?",
    "answer": 5,
    "solution": "Only red and green qualify: 4+1=5.",
    "calculator": false,
    "difficulty": 2,
    "type": "numeric",
    "verification": "verified",
    "visual": {
      "kind": "table",
      "labels": [
        "Red",
        "Blue",
        "Green"
      ],
      "values": [
        4,
        2,
        1
      ],
      "unit": "Counters"
    }
  },
  {
    "id": "VM-NAP7-R-381",
    "strand": "Statistics",
    "skill": "Graph scale",
    "prompt": "The first bar represents 6 visitors. Each horizontal grid interval represents the same number. How many visitors does the second bar represent?",
    "answer": 12,
    "solution": "The first bar spans 2 intervals, so each interval is 3 visitors. The second spans 4: 4 × 3 = 12.",
    "calculator": false,
    "difficulty": 2,
    "type": "numeric",
    "verification": "verified",
    "visual": {
      "kind": "missing-bars",
      "labels": [
        "First",
        "Second",
        "Third"
      ],
      "values": [
        2,
        4,
        3
      ]
    }
  },
  {
    "id": "VM-NAP7-R-382",
    "strand": "Measurement",
    "skill": "Distance between markers",
    "prompt": "Two markers are shown on a straight path. How far apart are they in metres?",
    "answer": 9,
    "solution": "Subtract both end sections from the total: 20 − 5 − 6 = 9.",
    "calculator": false,
    "difficulty": 2,
    "type": "numeric",
    "verification": "verified",
    "visual": {
      "kind": "track",
      "length": 20,
      "left": 5,
      "right": 6
    }
  },
  {
    "id": "VM-NAP7-R-383",
    "strand": "Number",
    "skill": "Comparing unit prices",
    "prompt": "Which pack has the lower price per item?",
    "answer": "Pack A",
    "solution": "Compare the cost of six items: A costs 10 dollars and B costs 24 dollars. The cheaper pack is A.",
    "calculator": true,
    "difficulty": 2,
    "type": "choice",
    "verification": "verified",
    "options": [
      "Pack A",
      "Same price",
      "Pack B",
      "Cannot tell"
    ],
    "visual": {
      "kind": "matrix",
      "headers": [
        "Pack",
        "Items",
        "Price ($)"
      ],
      "rows": [
        [
          "A",
          3,
          5
        ],
        [
          "B",
          2,
          8
        ]
      ]
    }
  },
  {
    "id": "VM-NAP7-R-384",
    "strand": "Space and geometry",
    "skill": "Area comparison",
    "prompt": "The two shapes are made from identical unit squares. How many more squares are in shape B than shape A?",
    "answer": 3,
    "solution": "A contains 2 squares. B contains 5. Difference = 3.",
    "calculator": false,
    "difficulty": 2,
    "type": "numeric",
    "verification": "verified",
    "visual": {
      "kind": "shapes",
      "groups": [
        {
          "label": "A",
          "cells": [
            [
              0,
              0
            ],
            [
              1,
              0
            ]
          ]
        },
        {
          "label": "B",
          "cells": [
            [
              0,
              0
            ],
            [
              1,
              0
            ],
            [
              2,
              0
            ],
            [
              0,
              1
            ],
            [
              1,
              1
            ]
          ]
        }
      ]
    }
  },
  {
    "id": "VM-NAP7-R-385",
    "strand": "Statistics",
    "skill": "Median after removal",
    "prompt": "The largest recorded value is removed from this data set. What is the median of the remaining values?",
    "answer": 13,
    "solution": "The remaining ordered values are 8, 13, 17. The middle is 13.",
    "calculator": false,
    "difficulty": 2,
    "type": "numeric",
    "verification": "verified",
    "visual": {
      "kind": "table",
      "labels": [
        "A",
        "B",
        "C",
        "D"
      ],
      "values": [
        17,
        8,
        21,
        13
      ],
      "unit": "Score"
    }
  },
  {
    "id": "VM-NAP7-R-386",
    "strand": "Number",
    "skill": "Fraction of remainder",
    "prompt": "The shaded squares are reserved seats. Of the unreserved seats, half are sold online. How many seats are sold online if each square represents 2 seats?",
    "answer": 5,
    "solution": "There are 5 unshaded squares, or 10 seats. Half is 5.",
    "calculator": false,
    "difficulty": 2,
    "type": "numeric",
    "verification": "verified",
    "visual": {
      "kind": "fraction",
      "total": 7,
      "shaded": 2
    }
  },
  {
    "id": "VM-NAP7-R-387",
    "strand": "Measurement",
    "skill": "Timetable transfer",
    "prompt": "A passenger needs 10 minutes to walk between platforms. How many minutes of spare time are available between the arrival and departure shown?",
    "answer": 5,
    "solution": "The gap is 15 minutes. Subtract the 10-minute walk: 5.",
    "calculator": false,
    "difficulty": 2,
    "type": "numeric",
    "verification": "verified",
    "visual": {
      "kind": "matrix",
      "headers": [
        "Service",
        "Time"
      ],
      "rows": [
        [
          "Arrival",
          "9:00 am"
        ],
        [
          "Departure",
          "9:15 am"
        ]
      ]
    }
  },
  {
    "id": "VM-NAP7-R-388",
    "strand": "Probability",
    "skill": "Expected frequency",
    "prompt": "A fair spinner has the sectors shown. If it is spun 50 times, about how many times would you expect A?",
    "answer": 20,
    "solution": "A occupies 2 of 5 equal sectors. Multiply that fraction by 50 to get 20.",
    "calculator": true,
    "difficulty": 2,
    "type": "numeric",
    "verification": "verified",
    "visual": {
      "kind": "spinner",
      "sectors": [
        0,
        0,
        1,
        1,
        1
      ]
    }
  },
  {
    "id": "VM-NAP7-R-389",
    "strand": "Number",
    "skill": "Packing",
    "prompt": "A volunteer has 29 parcels. Each crate holds at most 7. What is the fewest crates needed?",
    "answer": 5,
    "solution": "4 full crates hold 28; one parcel remains, requiring another crate.",
    "calculator": false,
    "difficulty": 2,
    "type": "numeric",
    "verification": "verified"
  },
  {
    "id": "VM-NAP7-R-390",
    "strand": "Number",
    "skill": "Discount comparison",
    "prompt": "A jacket costs $40. A voucher takes 20% off. How many dollars does the voucher save?",
    "answer": 8,
    "solution": "20% is one fifth. Divide 40 by 5.",
    "calculator": true,
    "difficulty": 2,
    "type": "numeric",
    "verification": "verified"
  },
  {
    "id": "VM-NAP7-R-391",
    "strand": "Algebra",
    "skill": "Inverse operation",
    "prompt": "A game doubles a starting score and then subtracts 7. The result is 1. What was the starting score?",
    "answer": 4,
    "solution": "Add 7 back, giving 8. Divide by 2.",
    "calculator": false,
    "difficulty": 2,
    "type": "numeric",
    "verification": "verified"
  },
  {
    "id": "VM-NAP7-R-392",
    "strand": "Measurement",
    "skill": "Capacity conversion",
    "prompt": "A tank contains 7 litres. A bottle holds 250 mL. How many full bottles can be filled?",
    "answer": 28,
    "solution": "7 L = 7000 mL. Divide by 250.",
    "calculator": false,
    "difficulty": 2,
    "type": "numeric",
    "verification": "verified"
  },
  {
    "id": "VM-NAP7-R-393",
    "strand": "Space and geometry",
    "skill": "Angle reasoning",
    "prompt": "Two angles of a triangle are 40° and 65°. What is the third angle in degrees?",
    "answer": 75,
    "solution": "Angles total 180°. Subtract 40 and 65.",
    "calculator": false,
    "difficulty": 2,
    "type": "numeric",
    "verification": "verified"
  },
  {
    "id": "VM-NAP7-R-394",
    "strand": "Statistics",
    "skill": "Mean target",
    "prompt": "Four quiz scores have a mean of 7. Three scores are 5, 8 and 7. What is the fourth score?",
    "answer": 8,
    "solution": "Total needed is 28. Known scores total 20. Difference is 8.",
    "calculator": false,
    "difficulty": 2,
    "type": "numeric",
    "verification": "verified"
  },
  {
    "id": "VM-NAP7-R-395",
    "strand": "Probability",
    "skill": "Impossible event",
    "prompt": "A box contains numbered cards from 1 to 7. One card is drawn. Which event is impossible?",
    "answer": "Number greater than 7",
    "solution": "No card exceeds 7; all other events have at least one matching card.",
    "calculator": false,
    "difficulty": 2,
    "type": "choice",
    "verification": "verified",
    "options": [
      "An even number",
      "An odd number",
      "Number 1",
      "Number greater than 7"
    ]
  },
  {
    "id": "VM-NAP7-R-396",
    "strand": "Number",
    "skill": "Budget constraint",
    "prompt": "A group has $73 for tickets costing $10 each. How many tickets can they buy?",
    "answer": 7,
    "solution": "7 tickets cost $70, leaving $3, not enough for another.",
    "calculator": false,
    "difficulty": 2,
    "type": "numeric",
    "verification": "verified"
  },
  {
    "id": "VM-NAP7-R-397",
    "strand": "Algebra",
    "skill": "Rate rule",
    "prompt": "A printer produces 7 pages every minute. It has already printed 4 pages. How many pages will it have printed after 3 more minutes?",
    "answer": 25,
    "solution": "Add three lots of 7 to 4: 4+21=25.",
    "calculator": false,
    "difficulty": 2,
    "type": "numeric",
    "verification": "verified"
  },
  {
    "id": "VM-NAP7-R-398",
    "strand": "Measurement",
    "skill": "Scale drawing",
    "prompt": "On a map 1 cm represents 7 km. A route measures 3.5 cm. How long is the route in kilometres?",
    "answer": 24.5,
    "solution": "Multiply 3.5 by 7 to get 24.5 km.",
    "calculator": true,
    "difficulty": 2,
    "type": "numeric",
    "verification": "verified"
  },
  {
    "id": "VM-NAP7-R-399",
    "strand": "Space and geometry",
    "skill": "Turns",
    "prompt": "A dancer faces north and makes 7 quarter-turns clockwise. How many degrees has the dancer turned altogether?",
    "answer": 630,
    "solution": "Each quarter-turn is 90°. Multiply by 7.",
    "calculator": false,
    "difficulty": 2,
    "type": "numeric",
    "verification": "verified"
  },
  {
    "id": "VM-NAP7-R-400",
    "strand": "Number",
    "skill": "Ratio sharing",
    "prompt": "A drink uses 2 cups of juice for every 3 cups of water. How many cups of water are needed for 14 cups of juice?",
    "answer": 21,
    "solution": "The juice amount is multiplied by 7, so multiply 3 by 7.",
    "calculator": false,
    "difficulty": 2,
    "type": "numeric",
    "verification": "verified"
  },
  {
    "id": "VM-NAP7-R-401",
    "strand": "Statistics",
    "skill": "Missing frequency",
    "prompt": "A survey has 30 responses. The table lists three of the four categories. How many responses were in the missing category?",
    "answer": 7,
    "solution": "Listed responses: 7+11+5=23. Subtract from 30 to get 7.",
    "calculator": false,
    "difficulty": 2,
    "type": "numeric",
    "verification": "verified",
    "visual": {
      "kind": "table",
      "labels": [
        "Walk",
        "Bus",
        "Bike"
      ],
      "values": [
        7,
        11,
        5
      ],
      "unit": "Responses"
    }
  },
  {
    "id": "VM-NAP7-R-402",
    "strand": "Algebra",
    "skill": "Reverse pattern",
    "prompt": "The table shows the cost of hiring identical items, including a fixed booking fee. What is the booking fee in dollars?",
    "answer": 4,
    "solution": "Each extra item costs 3 dollars. For two items, subtract 6 from 10 to get 4.",
    "calculator": false,
    "difficulty": 2,
    "type": "numeric",
    "verification": "verified",
    "visual": {
      "kind": "matrix",
      "headers": [
        "Items",
        "Cost ($)"
      ],
      "rows": [
        [
          2,
          10
        ],
        [
          3,
          13
        ],
        [
          5,
          19
        ]
      ]
    }
  },
  {
    "id": "VM-NAP7-R-403",
    "strand": "Space and geometry",
    "skill": "Boundary length",
    "prompt": "Each square in the floor plan has sides of 1 m. How many metres of edging are needed around the outside?",
    "answer": 14,
    "solution": "The missing corner removes two outside edges but adds two inside edges. The perimeter remains 2 × (4+3) = 14 m.",
    "calculator": false,
    "difficulty": 2,
    "type": "numeric",
    "verification": "verified",
    "visual": {
      "kind": "shapes",
      "groups": [
        {
          "label": "Floor plan",
          "cells": [
            [
              0,
              0
            ],
            [
              0,
              1
            ],
            [
              0,
              2
            ],
            [
              1,
              0
            ],
            [
              1,
              1
            ],
            [
              1,
              2
            ],
            [
              2,
              0
            ],
            [
              2,
              1
            ],
            [
              2,
              2
            ],
            [
              3,
              0
            ],
            [
              3,
              1
            ]
          ]
        }
      ]
    }
  },
  {
    "id": "VM-NAP7-R-404",
    "strand": "Measurement",
    "skill": "Uncovered area",
    "prompt": "A rectangular sign is fixed to a rectangular board. How many square centimetres of the board are not covered by the sign?",
    "answer": 120,
    "solution": "Board area 14 × 10 = 140. Sign area 5 × 4 = 20. Difference = 120.",
    "calculator": true,
    "difficulty": 2,
    "type": "numeric",
    "verification": "verified",
    "visual": {
      "kind": "board",
      "outer": [
        14,
        10
      ],
      "inner": [
        5,
        4
      ]
    }
  },
  {
    "id": "VM-NAP7-R-405",
    "strand": "Probability",
    "skill": "Complementary chance",
    "prompt": "A bag contains the counters listed. One is drawn without looking. How many counters give a result other than blue?",
    "answer": 7,
    "solution": "Only red and green qualify: 5+2=7.",
    "calculator": false,
    "difficulty": 2,
    "type": "numeric",
    "verification": "verified",
    "visual": {
      "kind": "table",
      "labels": [
        "Red",
        "Blue",
        "Green"
      ],
      "values": [
        5,
        3,
        2
      ],
      "unit": "Counters"
    }
  },
  {
    "id": "VM-NAP7-R-406",
    "strand": "Statistics",
    "skill": "Graph scale",
    "prompt": "The first bar represents 9 visitors. Each horizontal grid interval represents the same number. How many visitors does the second bar represent?",
    "answer": 15,
    "solution": "The first bar spans 3 intervals, so each interval is 3 visitors. The second spans 5: 5 × 3 = 15.",
    "calculator": false,
    "difficulty": 2,
    "type": "numeric",
    "verification": "verified",
    "visual": {
      "kind": "missing-bars",
      "labels": [
        "First",
        "Second",
        "Third"
      ],
      "values": [
        3,
        5,
        3
      ]
    }
  },
  {
    "id": "VM-NAP7-R-407",
    "strand": "Measurement",
    "skill": "Distance between markers",
    "prompt": "Two markers are shown on a straight path. How far apart are they in metres?",
    "answer": 12,
    "solution": "Subtract both end sections from the total: 25 − 6 − 7 = 12.",
    "calculator": false,
    "difficulty": 2,
    "type": "numeric",
    "verification": "verified",
    "visual": {
      "kind": "track",
      "length": 25,
      "left": 6,
      "right": 7
    }
  },
  {
    "id": "VM-NAP7-R-408",
    "strand": "Number",
    "skill": "Comparing unit prices",
    "prompt": "Which pack has the lower price per item?",
    "answer": "Pack A",
    "solution": "Compare the cost of six items: A costs 12 dollars and B costs 27 dollars. The cheaper pack is A.",
    "calculator": true,
    "difficulty": 2,
    "type": "choice",
    "verification": "verified",
    "options": [
      "Pack B",
      "Same price",
      "Pack A",
      "Cannot tell"
    ],
    "visual": {
      "kind": "matrix",
      "headers": [
        "Pack",
        "Items",
        "Price ($)"
      ],
      "rows": [
        [
          "A",
          3,
          6
        ],
        [
          "B",
          2,
          9
        ]
      ]
    }
  },
  {
    "id": "VM-NAP7-R-409",
    "strand": "Space and geometry",
    "skill": "Area comparison",
    "prompt": "The two shapes are made from identical unit squares. How many more squares are in shape B than shape A?",
    "answer": 4,
    "solution": "A contains 3 squares. B contains 7. Difference = 4.",
    "calculator": false,
    "difficulty": 2,
    "type": "numeric",
    "verification": "verified",
    "visual": {
      "kind": "shapes",
      "groups": [
        {
          "label": "A",
          "cells": [
            [
              0,
              0
            ],
            [
              1,
              0
            ],
            [
              2,
              0
            ]
          ]
        },
        {
          "label": "B",
          "cells": [
            [
              0,
              0
            ],
            [
              1,
              0
            ],
            [
              2,
              0
            ],
            [
              0,
              1
            ],
            [
              1,
              1
            ],
            [
              2,
              1
            ],
            [
              0,
              2
            ]
          ]
        }
      ]
    }
  },
  {
    "id": "VM-NAP7-R-410",
    "strand": "Statistics",
    "skill": "Median after removal",
    "prompt": "The largest recorded value is removed from this data set. What is the median of the remaining values?",
    "answer": 14,
    "solution": "The remaining ordered values are 9, 14, 18. The middle is 14.",
    "calculator": false,
    "difficulty": 2,
    "type": "numeric",
    "verification": "verified",
    "visual": {
      "kind": "table",
      "labels": [
        "A",
        "B",
        "C",
        "D"
      ],
      "values": [
        18,
        9,
        22,
        14
      ],
      "unit": "Score"
    }
  },
  {
    "id": "VM-NAP7-R-411",
    "strand": "Number",
    "skill": "Fraction of remainder",
    "prompt": "The shaded squares are reserved seats. Of the unreserved seats, half are sold online. How many seats are sold online if each square represents 2 seats?",
    "answer": 6,
    "solution": "There are 6 unshaded squares, or 12 seats. Half is 6.",
    "calculator": false,
    "difficulty": 2,
    "type": "numeric",
    "verification": "verified",
    "visual": {
      "kind": "fraction",
      "total": 9,
      "shaded": 3
    }
  },
  {
    "id": "VM-NAP7-R-412",
    "strand": "Measurement",
    "skill": "Timetable transfer",
    "prompt": "A passenger needs 11 minutes to walk between platforms. How many minutes of spare time are available between the arrival and departure shown?",
    "answer": 5,
    "solution": "The gap is 16 minutes. Subtract the 11-minute walk: 5.",
    "calculator": false,
    "difficulty": 2,
    "type": "numeric",
    "verification": "verified",
    "visual": {
      "kind": "matrix",
      "headers": [
        "Service",
        "Time"
      ],
      "rows": [
        [
          "Arrival",
          "9:00 am"
        ],
        [
          "Departure",
          "9:16 am"
        ]
      ]
    }
  },
  {
    "id": "VM-NAP7-R-413",
    "strand": "Probability",
    "skill": "Expected frequency",
    "prompt": "A fair spinner has the sectors shown. If it is spun 70 times, about how many times would you expect A?",
    "answer": 30,
    "solution": "A occupies 3 of 7 equal sectors. Multiply that fraction by 70 to get 30.",
    "calculator": true,
    "difficulty": 2,
    "type": "numeric",
    "verification": "verified",
    "visual": {
      "kind": "spinner",
      "sectors": [
        0,
        0,
        0,
        1,
        1,
        1,
        1
      ]
    }
  },
  {
    "id": "VM-NAP7-R-414",
    "strand": "Number",
    "skill": "Packing",
    "prompt": "A volunteer has 41 parcels. Each crate holds at most 8. What is the fewest crates needed?",
    "answer": 6,
    "solution": "5 full crates hold 40; one parcel remains, requiring another crate.",
    "calculator": false,
    "difficulty": 2,
    "type": "numeric",
    "verification": "verified"
  },
  {
    "id": "VM-NAP7-R-415",
    "strand": "Number",
    "skill": "Discount comparison",
    "prompt": "A jacket costs $50. A voucher takes 20% off. How many dollars does the voucher save?",
    "answer": 10,
    "solution": "20% is one fifth. Divide 50 by 5.",
    "calculator": true,
    "difficulty": 2,
    "type": "numeric",
    "verification": "verified"
  },
  {
    "id": "VM-NAP7-R-416",
    "strand": "Algebra",
    "skill": "Inverse operation",
    "prompt": "A game doubles a starting score and then subtracts 8. The result is 2. What was the starting score?",
    "answer": 5,
    "solution": "Add 8 back, giving 10. Divide by 2.",
    "calculator": false,
    "difficulty": 2,
    "type": "numeric",
    "verification": "verified"
  },
  {
    "id": "VM-NAP7-R-417",
    "strand": "Measurement",
    "skill": "Capacity conversion",
    "prompt": "A tank contains 8 litres. A bottle holds 250 mL. How many full bottles can be filled?",
    "answer": 32,
    "solution": "8 L = 8000 mL. Divide by 250.",
    "calculator": false,
    "difficulty": 2,
    "type": "numeric",
    "verification": "verified"
  },
  {
    "id": "VM-NAP7-R-418",
    "strand": "Space and geometry",
    "skill": "Angle reasoning",
    "prompt": "Two angles of a triangle are 45° and 65°. What is the third angle in degrees?",
    "answer": 70,
    "solution": "Angles total 180°. Subtract 45 and 65.",
    "calculator": false,
    "difficulty": 2,
    "type": "numeric",
    "verification": "verified"
  },
  {
    "id": "VM-NAP7-R-419",
    "strand": "Statistics",
    "skill": "Mean target",
    "prompt": "Four quiz scores have a mean of 8. Three scores are 6, 9 and 8. What is the fourth score?",
    "answer": 9,
    "solution": "Total needed is 32. Known scores total 23. Difference is 9.",
    "calculator": false,
    "difficulty": 2,
    "type": "numeric",
    "verification": "verified"
  },
  {
    "id": "VM-NAP7-R-420",
    "strand": "Probability",
    "skill": "Impossible event",
    "prompt": "A box contains numbered cards from 1 to 8. One card is drawn. Which event is impossible?",
    "answer": "Number greater than 8",
    "solution": "No card exceeds 8; all other events have at least one matching card.",
    "calculator": false,
    "difficulty": 2,
    "type": "choice",
    "verification": "verified",
    "options": [
      "An odd number",
      "An even number",
      "Number 1",
      "Number greater than 8"
    ]
  },
  {
    "id": "VM-NAP7-R-421",
    "strand": "Number",
    "skill": "Budget constraint",
    "prompt": "A group has $83 for tickets costing $10 each. How many tickets can they buy?",
    "answer": 8,
    "solution": "8 tickets cost $80, leaving $3, not enough for another.",
    "calculator": false,
    "difficulty": 2,
    "type": "numeric",
    "verification": "verified"
  },
  {
    "id": "VM-NAP7-R-422",
    "strand": "Algebra",
    "skill": "Rate rule",
    "prompt": "A printer produces 8 pages every minute. It has already printed 5 pages. How many pages will it have printed after 3 more minutes?",
    "answer": 29,
    "solution": "Add three lots of 8 to 5: 5+24=29.",
    "calculator": false,
    "difficulty": 2,
    "type": "numeric",
    "verification": "verified"
  },
  {
    "id": "VM-NAP7-R-423",
    "strand": "Measurement",
    "skill": "Scale drawing",
    "prompt": "On a map 1 cm represents 8 km. A route measures 3.5 cm. How long is the route in kilometres?",
    "answer": 28.0,
    "solution": "Multiply 3.5 by 8 to get 28.0 km.",
    "calculator": true,
    "difficulty": 2,
    "type": "numeric",
    "verification": "verified"
  },
  {
    "id": "VM-NAP7-R-424",
    "strand": "Space and geometry",
    "skill": "Turns",
    "prompt": "A dancer faces north and makes 8 quarter-turns clockwise. How many degrees has the dancer turned altogether?",
    "answer": 720,
    "solution": "Each quarter-turn is 90°. Multiply by 8.",
    "calculator": false,
    "difficulty": 2,
    "type": "numeric",
    "verification": "verified"
  },
  {
    "id": "VM-NAP7-R-425",
    "strand": "Number",
    "skill": "Ratio sharing",
    "prompt": "A drink uses 2 cups of juice for every 3 cups of water. How many cups of water are needed for 16 cups of juice?",
    "answer": 24,
    "solution": "The juice amount is multiplied by 8, so multiply 3 by 8.",
    "calculator": false,
    "difficulty": 2,
    "type": "numeric",
    "verification": "verified"
  },
  {
    "id": "VM-NAP7-R-426",
    "strand": "Statistics",
    "skill": "Missing frequency",
    "prompt": "A survey has 34 responses. The table lists three of the four categories. How many responses were in the missing category?",
    "answer": 7,
    "solution": "Listed responses: 8+13+6=27. Subtract from 34 to get 7.",
    "calculator": false,
    "difficulty": 2,
    "type": "numeric",
    "verification": "verified",
    "visual": {
      "kind": "table",
      "labels": [
        "Walk",
        "Bus",
        "Bike"
      ],
      "values": [
        8,
        13,
        6
      ],
      "unit": "Responses"
    }
  },
  {
    "id": "VM-NAP7-R-427",
    "strand": "Algebra",
    "skill": "Reverse pattern",
    "prompt": "The table shows the cost of hiring identical items, including a fixed booking fee. What is the booking fee in dollars?",
    "answer": 5,
    "solution": "Each extra item costs 4 dollars. For two items, subtract 8 from 13 to get 5.",
    "calculator": false,
    "difficulty": 2,
    "type": "numeric",
    "verification": "verified",
    "visual": {
      "kind": "matrix",
      "headers": [
        "Items",
        "Cost ($)"
      ],
      "rows": [
        [
          2,
          13
        ],
        [
          3,
          17
        ],
        [
          5,
          25
        ]
      ]
    }
  },
  {
    "id": "VM-NAP7-R-428",
    "strand": "Space and geometry",
    "skill": "Boundary length",
    "prompt": "Each square in the floor plan has sides of 1 m. How many metres of edging are needed around the outside?",
    "answer": 18,
    "solution": "The missing corner removes two outside edges but adds two inside edges. The perimeter remains 2 × (5+4) = 18 m.",
    "calculator": false,
    "difficulty": 2,
    "type": "numeric",
    "verification": "verified",
    "visual": {
      "kind": "shapes",
      "groups": [
        {
          "label": "Floor plan",
          "cells": [
            [
              0,
              0
            ],
            [
              0,
              1
            ],
            [
              0,
              2
            ],
            [
              0,
              3
            ],
            [
              1,
              0
            ],
            [
              1,
              1
            ],
            [
              1,
              2
            ],
            [
              1,
              3
            ],
            [
              2,
              0
            ],
            [
              2,
              1
            ],
            [
              2,
              2
            ],
            [
              2,
              3
            ],
            [
              3,
              0
            ],
            [
              3,
              1
            ],
            [
              3,
              2
            ],
            [
              3,
              3
            ],
            [
              4,
              0
            ],
            [
              4,
              1
            ],
            [
              4,
              2
            ]
          ]
        }
      ]
    }
  },
  {
    "id": "VM-NAP7-R-429",
    "strand": "Measurement",
    "skill": "Uncovered area",
    "prompt": "A rectangular sign is fixed to a rectangular board. How many square centimetres of the board are not covered by the sign?",
    "answer": 162,
    "solution": "Board area 16 × 12 = 192. Sign area 6 × 5 = 30. Difference = 162.",
    "calculator": true,
    "difficulty": 2,
    "type": "numeric",
    "verification": "verified",
    "visual": {
      "kind": "board",
      "outer": [
        16,
        12
      ],
      "inner": [
        6,
        5
      ]
    }
  },
  {
    "id": "VM-NAP7-R-430",
    "strand": "Probability",
    "skill": "Complementary chance",
    "prompt": "A bag contains the counters listed. One is drawn without looking. How many counters give a result other than blue?",
    "answer": 9,
    "solution": "Only red and green qualify: 6+3=9.",
    "calculator": false,
    "difficulty": 2,
    "type": "numeric",
    "verification": "verified",
    "visual": {
      "kind": "table",
      "labels": [
        "Red",
        "Blue",
        "Green"
      ],
      "values": [
        6,
        4,
        3
      ],
      "unit": "Counters"
    }
  },
  {
    "id": "VM-NAP7-R-431",
    "strand": "Statistics",
    "skill": "Graph scale",
    "prompt": "The first bar represents 12 visitors. Each horizontal grid interval represents the same number. How many visitors does the second bar represent?",
    "answer": 18,
    "solution": "The first bar spans 4 intervals, so each interval is 3 visitors. The second spans 6: 6 × 3 = 18.",
    "calculator": false,
    "difficulty": 2,
    "type": "numeric",
    "verification": "verified",
    "visual": {
      "kind": "missing-bars",
      "labels": [
        "First",
        "Second",
        "Third"
      ],
      "values": [
        4,
        6,
        3
      ]
    }
  },
  {
    "id": "VM-NAP7-R-432",
    "strand": "Measurement",
    "skill": "Distance between markers",
    "prompt": "Two markers are shown on a straight path. How far apart are they in metres?",
    "answer": 15,
    "solution": "Subtract both end sections from the total: 30 − 7 − 8 = 15.",
    "calculator": false,
    "difficulty": 2,
    "type": "numeric",
    "verification": "verified",
    "visual": {
      "kind": "track",
      "length": 30,
      "left": 7,
      "right": 8
    }
  },
  {
    "id": "VM-NAP7-R-433",
    "strand": "Number",
    "skill": "Comparing unit prices",
    "prompt": "Which pack has the lower price per item?",
    "answer": "Pack A",
    "solution": "Compare the cost of six items: A costs 14 dollars and B costs 30 dollars. The cheaper pack is A.",
    "calculator": true,
    "difficulty": 2,
    "type": "choice",
    "verification": "verified",
    "options": [
      "Same price",
      "Pack B",
      "Cannot tell",
      "Pack A"
    ],
    "visual": {
      "kind": "matrix",
      "headers": [
        "Pack",
        "Items",
        "Price ($)"
      ],
      "rows": [
        [
          "A",
          3,
          7
        ],
        [
          "B",
          2,
          10
        ]
      ]
    }
  },
  {
    "id": "VM-NAP7-R-434",
    "strand": "Space and geometry",
    "skill": "Area comparison",
    "prompt": "The two shapes are made from identical unit squares. How many more squares are in shape B than shape A?",
    "answer": 5,
    "solution": "A contains 4 squares. B contains 9. Difference = 5.",
    "calculator": false,
    "difficulty": 2,
    "type": "numeric",
    "verification": "verified",
    "visual": {
      "kind": "shapes",
      "groups": [
        {
          "label": "A",
          "cells": [
            [
              0,
              0
            ],
            [
              1,
              0
            ],
            [
              2,
              0
            ],
            [
              0,
              1
            ]
          ]
        },
        {
          "label": "B",
          "cells": [
            [
              0,
              0
            ],
            [
              1,
              0
            ],
            [
              2,
              0
            ],
            [
              0,
              1
            ],
            [
              1,
              1
            ],
            [
              2,
              1
            ],
            [
              0,
              2
            ],
            [
              1,
              2
            ],
            [
              2,
              2
            ]
          ]
        }
      ]
    }
  },
  {
    "id": "VM-NAP7-R-435",
    "strand": "Statistics",
    "skill": "Median after removal",
    "prompt": "The largest recorded value is removed from this data set. What is the median of the remaining values?",
    "answer": 15,
    "solution": "The remaining ordered values are 10, 15, 19. The middle is 15.",
    "calculator": false,
    "difficulty": 2,
    "type": "numeric",
    "verification": "verified",
    "visual": {
      "kind": "table",
      "labels": [
        "A",
        "B",
        "C",
        "D"
      ],
      "values": [
        19,
        10,
        23,
        15
      ],
      "unit": "Score"
    }
  },
  {
    "id": "VM-NAP7-R-436",
    "strand": "Number",
    "skill": "Fraction of remainder",
    "prompt": "The shaded squares are reserved seats. Of the unreserved seats, half are sold online. How many seats are sold online if each square represents 2 seats?",
    "answer": 7,
    "solution": "There are 7 unshaded squares, or 14 seats. Half is 7.",
    "calculator": false,
    "difficulty": 2,
    "type": "numeric",
    "verification": "verified",
    "visual": {
      "kind": "fraction",
      "total": 11,
      "shaded": 4
    }
  },
  {
    "id": "VM-NAP7-R-437",
    "strand": "Measurement",
    "skill": "Timetable transfer",
    "prompt": "A passenger needs 12 minutes to walk between platforms. How many minutes of spare time are available between the arrival and departure shown?",
    "answer": 5,
    "solution": "The gap is 17 minutes. Subtract the 12-minute walk: 5.",
    "calculator": false,
    "difficulty": 2,
    "type": "numeric",
    "verification": "verified",
    "visual": {
      "kind": "matrix",
      "headers": [
        "Service",
        "Time"
      ],
      "rows": [
        [
          "Arrival",
          "9:00 am"
        ],
        [
          "Departure",
          "9:17 am"
        ]
      ]
    }
  },
  {
    "id": "VM-NAP7-R-438",
    "strand": "Probability",
    "skill": "Expected frequency",
    "prompt": "A fair spinner has the sectors shown. If it is spun 90 times, about how many times would you expect A?",
    "answer": 40,
    "solution": "A occupies 4 of 9 equal sectors. Multiply that fraction by 90 to get 40.",
    "calculator": true,
    "difficulty": 2,
    "type": "numeric",
    "verification": "verified",
    "visual": {
      "kind": "spinner",
      "sectors": [
        0,
        0,
        0,
        0,
        1,
        1,
        1,
        1,
        1
      ]
    }
  },
  {
    "id": "VM-NAP7-R-439",
    "strand": "Number",
    "skill": "Packing",
    "prompt": "A volunteer has 55 parcels. Each crate holds at most 9. What is the fewest crates needed?",
    "answer": 7,
    "solution": "6 full crates hold 54; one parcel remains, requiring another crate.",
    "calculator": false,
    "difficulty": 2,
    "type": "numeric",
    "verification": "verified"
  },
  {
    "id": "VM-NAP7-R-440",
    "strand": "Number",
    "skill": "Discount comparison",
    "prompt": "A jacket costs $60. A voucher takes 20% off. How many dollars does the voucher save?",
    "answer": 12,
    "solution": "20% is one fifth. Divide 60 by 5.",
    "calculator": true,
    "difficulty": 2,
    "type": "numeric",
    "verification": "verified"
  },
  {
    "id": "VM-NAP7-R-441",
    "strand": "Algebra",
    "skill": "Inverse operation",
    "prompt": "A game doubles a starting score and then subtracts 9. The result is 3. What was the starting score?",
    "answer": 6,
    "solution": "Add 9 back, giving 12. Divide by 2.",
    "calculator": false,
    "difficulty": 2,
    "type": "numeric",
    "verification": "verified"
  },
  {
    "id": "VM-NAP7-R-442",
    "strand": "Measurement",
    "skill": "Capacity conversion",
    "prompt": "A tank contains 9 litres. A bottle holds 250 mL. How many full bottles can be filled?",
    "answer": 36,
    "solution": "9 L = 9000 mL. Divide by 250.",
    "calculator": false,
    "difficulty": 2,
    "type": "numeric",
    "verification": "verified"
  },
  {
    "id": "VM-NAP7-R-443",
    "strand": "Space and geometry",
    "skill": "Angle reasoning",
    "prompt": "Two angles of a triangle are 50° and 65°. What is the third angle in degrees?",
    "answer": 65,
    "solution": "Angles total 180°. Subtract 50 and 65.",
    "calculator": false,
    "difficulty": 2,
    "type": "numeric",
    "verification": "verified"
  },
  {
    "id": "VM-NAP7-R-444",
    "strand": "Statistics",
    "skill": "Mean target",
    "prompt": "Four quiz scores have a mean of 9. Three scores are 7, 10 and 9. What is the fourth score?",
    "answer": 10,
    "solution": "Total needed is 36. Known scores total 26. Difference is 10.",
    "calculator": false,
    "difficulty": 2,
    "type": "numeric",
    "verification": "verified"
  },
  {
    "id": "VM-NAP7-R-445",
    "strand": "Probability",
    "skill": "Impossible event",
    "prompt": "A box contains numbered cards from 1 to 9. One card is drawn. Which event is impossible?",
    "answer": "Number greater than 9",
    "solution": "No card exceeds 9; all other events have at least one matching card.",
    "calculator": false,
    "difficulty": 2,
    "type": "choice",
    "verification": "verified",
    "options": [
      "Number 1",
      "An odd number",
      "Number greater than 9",
      "An even number"
    ]
  },
  {
    "id": "VM-NAP7-R-446",
    "strand": "Number",
    "skill": "Budget constraint",
    "prompt": "A group has $93 for tickets costing $10 each. How many tickets can they buy?",
    "answer": 9,
    "solution": "9 tickets cost $90, leaving $3, not enough for another.",
    "calculator": false,
    "difficulty": 2,
    "type": "numeric",
    "verification": "verified"
  },
  {
    "id": "VM-NAP7-R-447",
    "strand": "Algebra",
    "skill": "Rate rule",
    "prompt": "A printer produces 9 pages every minute. It has already printed 6 pages. How many pages will it have printed after 3 more minutes?",
    "answer": 33,
    "solution": "Add three lots of 9 to 6: 6+27=33.",
    "calculator": false,
    "difficulty": 2,
    "type": "numeric",
    "verification": "verified"
  },
  {
    "id": "VM-NAP7-R-448",
    "strand": "Measurement",
    "skill": "Scale drawing",
    "prompt": "On a map 1 cm represents 9 km. A route measures 3.5 cm. How long is the route in kilometres?",
    "answer": 31.5,
    "solution": "Multiply 3.5 by 9 to get 31.5 km.",
    "calculator": true,
    "difficulty": 2,
    "type": "numeric",
    "verification": "verified"
  },
  {
    "id": "VM-NAP7-R-449",
    "strand": "Space and geometry",
    "skill": "Turns",
    "prompt": "A dancer faces north and makes 9 quarter-turns clockwise. How many degrees has the dancer turned altogether?",
    "answer": 810,
    "solution": "Each quarter-turn is 90°. Multiply by 9.",
    "calculator": false,
    "difficulty": 2,
    "type": "numeric",
    "verification": "verified"
  },
  {
    "id": "VM-NAP7-R-450",
    "strand": "Number",
    "skill": "Ratio sharing",
    "prompt": "A drink uses 2 cups of juice for every 3 cups of water. How many cups of water are needed for 18 cups of juice?",
    "answer": 27,
    "solution": "The juice amount is multiplied by 9, so multiply 3 by 9.",
    "calculator": false,
    "difficulty": 2,
    "type": "numeric",
    "verification": "verified"
  },
  {
    "id": "VM-NAP7-R-451",
    "strand": "Statistics",
    "skill": "Missing frequency",
    "prompt": "A survey has 38 responses. The table lists three of the four categories. How many responses were in the missing category?",
    "answer": 7,
    "solution": "Listed responses: 9+15+7=31. Subtract from 38 to get 7.",
    "calculator": false,
    "difficulty": 2,
    "type": "numeric",
    "verification": "verified",
    "visual": {
      "kind": "table",
      "labels": [
        "Walk",
        "Bus",
        "Bike"
      ],
      "values": [
        9,
        15,
        7
      ],
      "unit": "Responses"
    }
  },
  {
    "id": "VM-NAP7-R-452",
    "strand": "Algebra",
    "skill": "Reverse pattern",
    "prompt": "The table shows the cost of hiring identical items, including a fixed booking fee. What is the booking fee in dollars?",
    "answer": 6,
    "solution": "Each extra item costs 5 dollars. For two items, subtract 10 from 16 to get 6.",
    "calculator": false,
    "difficulty": 2,
    "type": "numeric",
    "verification": "verified",
    "visual": {
      "kind": "matrix",
      "headers": [
        "Items",
        "Cost ($)"
      ],
      "rows": [
        [
          2,
          16
        ],
        [
          3,
          21
        ],
        [
          5,
          31
        ]
      ]
    }
  },
  {
    "id": "VM-NAP7-R-453",
    "strand": "Space and geometry",
    "skill": "Boundary length",
    "prompt": "Each square in the floor plan has sides of 1 m. How many metres of edging are needed around the outside?",
    "answer": 22,
    "solution": "The missing corner removes two outside edges but adds two inside edges. The perimeter remains 2 × (6+5) = 22 m.",
    "calculator": false,
    "difficulty": 2,
    "type": "numeric",
    "verification": "verified",
    "visual": {
      "kind": "shapes",
      "groups": [
        {
          "label": "Floor plan",
          "cells": [
            [
              0,
              0
            ],
            [
              0,
              1
            ],
            [
              0,
              2
            ],
            [
              0,
              3
            ],
            [
              0,
              4
            ],
            [
              1,
              0
            ],
            [
              1,
              1
            ],
            [
              1,
              2
            ],
            [
              1,
              3
            ],
            [
              1,
              4
            ],
            [
              2,
              0
            ],
            [
              2,
              1
            ],
            [
              2,
              2
            ],
            [
              2,
              3
            ],
            [
              2,
              4
            ],
            [
              3,
              0
            ],
            [
              3,
              1
            ],
            [
              3,
              2
            ],
            [
              3,
              3
            ],
            [
              3,
              4
            ],
            [
              4,
              0
            ],
            [
              4,
              1
            ],
            [
              4,
              2
            ],
            [
              4,
              3
            ],
            [
              4,
              4
            ],
            [
              5,
              0
            ],
            [
              5,
              1
            ],
            [
              5,
              2
            ],
            [
              5,
              3
            ]
          ]
        }
      ]
    }
  },
  {
    "id": "VM-NAP7-R-454",
    "strand": "Measurement",
    "skill": "Uncovered area",
    "prompt": "A rectangular sign is fixed to a rectangular board. How many square centimetres of the board are not covered by the sign?",
    "answer": 210,
    "solution": "Board area 18 × 14 = 252. Sign area 7 × 6 = 42. Difference = 210.",
    "calculator": true,
    "difficulty": 2,
    "type": "numeric",
    "verification": "verified",
    "visual": {
      "kind": "board",
      "outer": [
        18,
        14
      ],
      "inner": [
        7,
        6
      ]
    }
  },
  {
    "id": "VM-NAP7-R-455",
    "strand": "Probability",
    "skill": "Complementary chance",
    "prompt": "A bag contains the counters listed. One is drawn without looking. How many counters give a result other than blue?",
    "answer": 11,
    "solution": "Only red and green qualify: 7+4=11.",
    "calculator": false,
    "difficulty": 2,
    "type": "numeric",
    "verification": "verified",
    "visual": {
      "kind": "table",
      "labels": [
        "Red",
        "Blue",
        "Green"
      ],
      "values": [
        7,
        5,
        4
      ],
      "unit": "Counters"
    }
  },
  {
    "id": "VM-NAP7-R-456",
    "strand": "Statistics",
    "skill": "Graph scale",
    "prompt": "The first bar represents 15 visitors. Each horizontal grid interval represents the same number. How many visitors does the second bar represent?",
    "answer": 21,
    "solution": "The first bar spans 5 intervals, so each interval is 3 visitors. The second spans 7: 7 × 3 = 21.",
    "calculator": false,
    "difficulty": 2,
    "type": "numeric",
    "verification": "verified",
    "visual": {
      "kind": "missing-bars",
      "labels": [
        "First",
        "Second",
        "Third"
      ],
      "values": [
        5,
        7,
        3
      ]
    }
  },
  {
    "id": "VM-NAP7-R-457",
    "strand": "Measurement",
    "skill": "Distance between markers",
    "prompt": "Two markers are shown on a straight path. How far apart are they in metres?",
    "answer": 18,
    "solution": "Subtract both end sections from the total: 35 − 8 − 9 = 18.",
    "calculator": false,
    "difficulty": 2,
    "type": "numeric",
    "verification": "verified",
    "visual": {
      "kind": "track",
      "length": 35,
      "left": 8,
      "right": 9
    }
  },
  {
    "id": "VM-NAP7-R-458",
    "strand": "Number",
    "skill": "Comparing unit prices",
    "prompt": "Which pack has the lower price per item?",
    "answer": "Pack A",
    "solution": "Compare the cost of six items: A costs 16 dollars and B costs 33 dollars. The cheaper pack is A.",
    "calculator": true,
    "difficulty": 2,
    "type": "choice",
    "verification": "verified",
    "options": [
      "Same price",
      "Pack B",
      "Cannot tell",
      "Pack A"
    ],
    "visual": {
      "kind": "matrix",
      "headers": [
        "Pack",
        "Items",
        "Price ($)"
      ],
      "rows": [
        [
          "A",
          3,
          8
        ],
        [
          "B",
          2,
          11
        ]
      ]
    }
  },
  {
    "id": "VM-NAP7-R-459",
    "strand": "Space and geometry",
    "skill": "Area comparison",
    "prompt": "The two shapes are made from identical unit squares. How many more squares are in shape B than shape A?",
    "answer": 6,
    "solution": "A contains 5 squares. B contains 11. Difference = 6.",
    "calculator": false,
    "difficulty": 2,
    "type": "numeric",
    "verification": "verified",
    "visual": {
      "kind": "shapes",
      "groups": [
        {
          "label": "A",
          "cells": [
            [
              0,
              0
            ],
            [
              1,
              0
            ],
            [
              2,
              0
            ],
            [
              0,
              1
            ],
            [
              1,
              1
            ]
          ]
        },
        {
          "label": "B",
          "cells": [
            [
              0,
              0
            ],
            [
              1,
              0
            ],
            [
              2,
              0
            ],
            [
              0,
              1
            ],
            [
              1,
              1
            ],
            [
              2,
              1
            ],
            [
              0,
              2
            ],
            [
              1,
              2
            ],
            [
              2,
              2
            ],
            [
              0,
              3
            ],
            [
              1,
              3
            ]
          ]
        }
      ]
    }
  },
  {
    "id": "VM-NAP7-R-460",
    "strand": "Statistics",
    "skill": "Median after removal",
    "prompt": "The largest recorded value is removed from this data set. What is the median of the remaining values?",
    "answer": 16,
    "solution": "The remaining ordered values are 11, 16, 20. The middle is 16.",
    "calculator": false,
    "difficulty": 2,
    "type": "numeric",
    "verification": "verified",
    "visual": {
      "kind": "table",
      "labels": [
        "A",
        "B",
        "C",
        "D"
      ],
      "values": [
        20,
        11,
        24,
        16
      ],
      "unit": "Score"
    }
  },
  {
    "id": "VM-NAP7-R-461",
    "strand": "Number",
    "skill": "Fraction of remainder",
    "prompt": "The shaded squares are reserved seats. Of the unreserved seats, half are sold online. How many seats are sold online if each square represents 2 seats?",
    "answer": 8,
    "solution": "There are 8 unshaded squares, or 16 seats. Half is 8.",
    "calculator": false,
    "difficulty": 2,
    "type": "numeric",
    "verification": "verified",
    "visual": {
      "kind": "fraction",
      "total": 13,
      "shaded": 5
    }
  },
  {
    "id": "VM-NAP7-R-462",
    "strand": "Measurement",
    "skill": "Timetable transfer",
    "prompt": "A passenger needs 13 minutes to walk between platforms. How many minutes of spare time are available between the arrival and departure shown?",
    "answer": 5,
    "solution": "The gap is 18 minutes. Subtract the 13-minute walk: 5.",
    "calculator": false,
    "difficulty": 2,
    "type": "numeric",
    "verification": "verified",
    "visual": {
      "kind": "matrix",
      "headers": [
        "Service",
        "Time"
      ],
      "rows": [
        [
          "Arrival",
          "9:00 am"
        ],
        [
          "Departure",
          "9:18 am"
        ]
      ]
    }
  },
  {
    "id": "VM-NAP7-R-463",
    "strand": "Probability",
    "skill": "Expected frequency",
    "prompt": "A fair spinner has the sectors shown. If it is spun 110 times, about how many times would you expect A?",
    "answer": 50,
    "solution": "A occupies 5 of 11 equal sectors. Multiply that fraction by 110 to get 50.",
    "calculator": true,
    "difficulty": 2,
    "type": "numeric",
    "verification": "verified",
    "visual": {
      "kind": "spinner",
      "sectors": [
        0,
        0,
        0,
        0,
        0,
        1,
        1,
        1,
        1,
        1,
        1
      ]
    }
  },
  {
    "id": "VM-NAP7-R-464",
    "strand": "Number",
    "skill": "Packing",
    "prompt": "A volunteer has 71 parcels. Each crate holds at most 10. What is the fewest crates needed?",
    "answer": 8,
    "solution": "7 full crates hold 70; one parcel remains, requiring another crate.",
    "calculator": false,
    "difficulty": 2,
    "type": "numeric",
    "verification": "verified"
  },
  {
    "id": "VM-NAP7-R-465",
    "strand": "Number",
    "skill": "Discount comparison",
    "prompt": "A jacket costs $70. A voucher takes 20% off. How many dollars does the voucher save?",
    "answer": 14,
    "solution": "20% is one fifth. Divide 70 by 5.",
    "calculator": true,
    "difficulty": 2,
    "type": "numeric",
    "verification": "verified"
  },
  {
    "id": "VM-NAP7-R-466",
    "strand": "Algebra",
    "skill": "Inverse operation",
    "prompt": "A game doubles a starting score and then subtracts 10. The result is 4. What was the starting score?",
    "answer": 7,
    "solution": "Add 10 back, giving 14. Divide by 2.",
    "calculator": false,
    "difficulty": 2,
    "type": "numeric",
    "verification": "verified"
  },
  {
    "id": "VM-NAP7-R-467",
    "strand": "Measurement",
    "skill": "Capacity conversion",
    "prompt": "A tank contains 10 litres. A bottle holds 250 mL. How many full bottles can be filled?",
    "answer": 40,
    "solution": "10 L = 10000 mL. Divide by 250.",
    "calculator": false,
    "difficulty": 2,
    "type": "numeric",
    "verification": "verified"
  },
  {
    "id": "VM-NAP7-R-468",
    "strand": "Space and geometry",
    "skill": "Angle reasoning",
    "prompt": "Two angles of a triangle are 55° and 65°. What is the third angle in degrees?",
    "answer": 60,
    "solution": "Angles total 180°. Subtract 55 and 65.",
    "calculator": false,
    "difficulty": 2,
    "type": "numeric",
    "verification": "verified"
  },
  {
    "id": "VM-NAP7-R-469",
    "strand": "Statistics",
    "skill": "Mean target",
    "prompt": "Four quiz scores have a mean of 10. Three scores are 8, 11 and 10. What is the fourth score?",
    "answer": 11,
    "solution": "Total needed is 40. Known scores total 29. Difference is 11.",
    "calculator": false,
    "difficulty": 2,
    "type": "numeric",
    "verification": "verified"
  },
  {
    "id": "VM-NAP7-R-470",
    "strand": "Probability",
    "skill": "Impossible event",
    "prompt": "A box contains numbered cards from 1 to 10. One card is drawn. Which event is impossible?",
    "answer": "Number greater than 10",
    "solution": "No card exceeds 10; all other events have at least one matching card.",
    "calculator": false,
    "difficulty": 2,
    "type": "choice",
    "verification": "verified",
    "options": [
      "An even number",
      "An odd number",
      "Number greater than 10",
      "Number 1"
    ]
  },
  {
    "id": "VM-NAP7-R-471",
    "strand": "Number",
    "skill": "Budget constraint",
    "prompt": "A group has $103 for tickets costing $10 each. How many tickets can they buy?",
    "answer": 10,
    "solution": "10 tickets cost $100, leaving $3, not enough for another.",
    "calculator": false,
    "difficulty": 2,
    "type": "numeric",
    "verification": "verified"
  },
  {
    "id": "VM-NAP7-R-472",
    "strand": "Algebra",
    "skill": "Rate rule",
    "prompt": "A printer produces 10 pages every minute. It has already printed 7 pages. How many pages will it have printed after 3 more minutes?",
    "answer": 37,
    "solution": "Add three lots of 10 to 7: 7+30=37.",
    "calculator": false,
    "difficulty": 2,
    "type": "numeric",
    "verification": "verified"
  },
  {
    "id": "VM-NAP7-R-473",
    "strand": "Measurement",
    "skill": "Scale drawing",
    "prompt": "On a map 1 cm represents 10 km. A route measures 3.5 cm. How long is the route in kilometres?",
    "answer": 35.0,
    "solution": "Multiply 3.5 by 10 to get 35.0 km.",
    "calculator": true,
    "difficulty": 2,
    "type": "numeric",
    "verification": "verified"
  },
  {
    "id": "VM-NAP7-R-474",
    "strand": "Space and geometry",
    "skill": "Turns",
    "prompt": "A dancer faces north and makes 10 quarter-turns clockwise. How many degrees has the dancer turned altogether?",
    "answer": 900,
    "solution": "Each quarter-turn is 90°. Multiply by 10.",
    "calculator": false,
    "difficulty": 2,
    "type": "numeric",
    "verification": "verified"
  },
  {
    "id": "VM-NAP7-R-475",
    "strand": "Number",
    "skill": "Ratio sharing",
    "prompt": "A drink uses 2 cups of juice for every 3 cups of water. How many cups of water are needed for 20 cups of juice?",
    "answer": 30,
    "solution": "The juice amount is multiplied by 10, so multiply 3 by 10.",
    "calculator": false,
    "difficulty": 2,
    "type": "numeric",
    "verification": "verified"
  },
  {
    "id": "VM-NAP7-R-476",
    "strand": "Statistics",
    "skill": "Missing frequency",
    "prompt": "A survey has 42 responses. The table lists three of the four categories. How many responses were in the missing category?",
    "answer": 7,
    "solution": "Listed responses: 10+17+8=35. Subtract from 42 to get 7.",
    "calculator": false,
    "difficulty": 2,
    "type": "numeric",
    "verification": "verified",
    "visual": {
      "kind": "table",
      "labels": [
        "Walk",
        "Bus",
        "Bike"
      ],
      "values": [
        10,
        17,
        8
      ],
      "unit": "Responses"
    }
  },
  {
    "id": "VM-NAP7-R-477",
    "strand": "Algebra",
    "skill": "Reverse pattern",
    "prompt": "The table shows the cost of hiring identical items, including a fixed booking fee. What is the booking fee in dollars?",
    "answer": 7,
    "solution": "Each extra item costs 6 dollars. For two items, subtract 12 from 19 to get 7.",
    "calculator": false,
    "difficulty": 2,
    "type": "numeric",
    "verification": "verified",
    "visual": {
      "kind": "matrix",
      "headers": [
        "Items",
        "Cost ($)"
      ],
      "rows": [
        [
          2,
          19
        ],
        [
          3,
          25
        ],
        [
          5,
          37
        ]
      ]
    }
  },
  {
    "id": "VM-NAP7-R-478",
    "strand": "Space and geometry",
    "skill": "Boundary length",
    "prompt": "Each square in the floor plan has sides of 1 m. How many metres of edging are needed around the outside?",
    "answer": 26,
    "solution": "The missing corner removes two outside edges but adds two inside edges. The perimeter remains 2 × (7+6) = 26 m.",
    "calculator": false,
    "difficulty": 2,
    "type": "numeric",
    "verification": "verified",
    "visual": {
      "kind": "shapes",
      "groups": [
        {
          "label": "Floor plan",
          "cells": [
            [
              0,
              0
            ],
            [
              0,
              1
            ],
            [
              0,
              2
            ],
            [
              0,
              3
            ],
            [
              0,
              4
            ],
            [
              0,
              5
            ],
            [
              1,
              0
            ],
            [
              1,
              1
            ],
            [
              1,
              2
            ],
            [
              1,
              3
            ],
            [
              1,
              4
            ],
            [
              1,
              5
            ],
            [
              2,
              0
            ],
            [
              2,
              1
            ],
            [
              2,
              2
            ],
            [
              2,
              3
            ],
            [
              2,
              4
            ],
            [
              2,
              5
            ],
            [
              3,
              0
            ],
            [
              3,
              1
            ],
            [
              3,
              2
            ],
            [
              3,
              3
            ],
            [
              3,
              4
            ],
            [
              3,
              5
            ],
            [
              4,
              0
            ],
            [
              4,
              1
            ],
            [
              4,
              2
            ],
            [
              4,
              3
            ],
            [
              4,
              4
            ],
            [
              4,
              5
            ],
            [
              5,
              0
            ],
            [
              5,
              1
            ],
            [
              5,
              2
            ],
            [
              5,
              3
            ],
            [
              5,
              4
            ],
            [
              5,
              5
            ],
            [
              6,
              0
            ],
            [
              6,
              1
            ],
            [
              6,
              2
            ],
            [
              6,
              3
            ],
            [
              6,
              4
            ]
          ]
        }
      ]
    }
  },
  {
    "id": "VM-NAP7-R-479",
    "strand": "Measurement",
    "skill": "Uncovered area",
    "prompt": "A rectangular sign is fixed to a rectangular board. How many square centimetres of the board are not covered by the sign?",
    "answer": 264,
    "solution": "Board area 20 × 16 = 320. Sign area 8 × 7 = 56. Difference = 264.",
    "calculator": true,
    "difficulty": 2,
    "type": "numeric",
    "verification": "verified",
    "visual": {
      "kind": "board",
      "outer": [
        20,
        16
      ],
      "inner": [
        8,
        7
      ]
    }
  },
  {
    "id": "VM-NAP7-R-480",
    "strand": "Probability",
    "skill": "Complementary chance",
    "prompt": "A bag contains the counters listed. One is drawn without looking. How many counters give a result other than blue?",
    "answer": 13,
    "solution": "Only red and green qualify: 8+5=13.",
    "calculator": false,
    "difficulty": 2,
    "type": "numeric",
    "verification": "verified",
    "visual": {
      "kind": "table",
      "labels": [
        "Red",
        "Blue",
        "Green"
      ],
      "values": [
        8,
        6,
        5
      ],
      "unit": "Counters"
    }
  },
  {
    "id": "VM-NAP7-R-481",
    "strand": "Statistics",
    "skill": "Graph scale",
    "prompt": "The first bar represents 18 visitors. Each horizontal grid interval represents the same number. How many visitors does the second bar represent?",
    "answer": 24,
    "solution": "The first bar spans 6 intervals, so each interval is 3 visitors. The second spans 8: 8 × 3 = 24.",
    "calculator": false,
    "difficulty": 2,
    "type": "numeric",
    "verification": "verified",
    "visual": {
      "kind": "missing-bars",
      "labels": [
        "First",
        "Second",
        "Third"
      ],
      "values": [
        6,
        8,
        3
      ]
    }
  },
  {
    "id": "VM-NAP7-R-482",
    "strand": "Measurement",
    "skill": "Distance between markers",
    "prompt": "Two markers are shown on a straight path. How far apart are they in metres?",
    "answer": 21,
    "solution": "Subtract both end sections from the total: 40 − 9 − 10 = 21.",
    "calculator": false,
    "difficulty": 2,
    "type": "numeric",
    "verification": "verified",
    "visual": {
      "kind": "track",
      "length": 40,
      "left": 9,
      "right": 10
    }
  },
  {
    "id": "VM-NAP7-R-483",
    "strand": "Number",
    "skill": "Comparing unit prices",
    "prompt": "Which pack has the lower price per item?",
    "answer": "Pack A",
    "solution": "Compare the cost of six items: A costs 18 dollars and B costs 36 dollars. The cheaper pack is A.",
    "calculator": true,
    "difficulty": 2,
    "type": "choice",
    "verification": "verified",
    "options": [
      "Cannot tell",
      "Pack A",
      "Pack B",
      "Same price"
    ],
    "visual": {
      "kind": "matrix",
      "headers": [
        "Pack",
        "Items",
        "Price ($)"
      ],
      "rows": [
        [
          "A",
          3,
          9
        ],
        [
          "B",
          2,
          12
        ]
      ]
    }
  },
  {
    "id": "VM-NAP7-R-484",
    "strand": "Space and geometry",
    "skill": "Area comparison",
    "prompt": "The two shapes are made from identical unit squares. How many more squares are in shape B than shape A?",
    "answer": 7,
    "solution": "A contains 6 squares. B contains 13. Difference = 7.",
    "calculator": false,
    "difficulty": 2,
    "type": "numeric",
    "verification": "verified",
    "visual": {
      "kind": "shapes",
      "groups": [
        {
          "label": "A",
          "cells": [
            [
              0,
              0
            ],
            [
              1,
              0
            ],
            [
              2,
              0
            ],
            [
              0,
              1
            ],
            [
              1,
              1
            ],
            [
              2,
              1
            ]
          ]
        },
        {
          "label": "B",
          "cells": [
            [
              0,
              0
            ],
            [
              1,
              0
            ],
            [
              2,
              0
            ],
            [
              0,
              1
            ],
            [
              1,
              1
            ],
            [
              2,
              1
            ],
            [
              0,
              2
            ],
            [
              1,
              2
            ],
            [
              2,
              2
            ],
            [
              0,
              3
            ],
            [
              1,
              3
            ],
            [
              2,
              3
            ],
            [
              0,
              4
            ]
          ]
        }
      ]
    }
  },
  {
    "id": "VM-NAP7-R-485",
    "strand": "Statistics",
    "skill": "Median after removal",
    "prompt": "The largest recorded value is removed from this data set. What is the median of the remaining values?",
    "answer": 17,
    "solution": "The remaining ordered values are 12, 17, 21. The middle is 17.",
    "calculator": false,
    "difficulty": 2,
    "type": "numeric",
    "verification": "verified",
    "visual": {
      "kind": "table",
      "labels": [
        "A",
        "B",
        "C",
        "D"
      ],
      "values": [
        21,
        12,
        25,
        17
      ],
      "unit": "Score"
    }
  },
  {
    "id": "VM-NAP7-R-486",
    "strand": "Number",
    "skill": "Fraction of remainder",
    "prompt": "The shaded squares are reserved seats. Of the unreserved seats, half are sold online. How many seats are sold online if each square represents 2 seats?",
    "answer": 9,
    "solution": "There are 9 unshaded squares, or 18 seats. Half is 9.",
    "calculator": false,
    "difficulty": 2,
    "type": "numeric",
    "verification": "verified",
    "visual": {
      "kind": "fraction",
      "total": 15,
      "shaded": 6
    }
  },
  {
    "id": "VM-NAP7-R-487",
    "strand": "Measurement",
    "skill": "Timetable transfer",
    "prompt": "A passenger needs 14 minutes to walk between platforms. How many minutes of spare time are available between the arrival and departure shown?",
    "answer": 5,
    "solution": "The gap is 19 minutes. Subtract the 14-minute walk: 5.",
    "calculator": false,
    "difficulty": 2,
    "type": "numeric",
    "verification": "verified",
    "visual": {
      "kind": "matrix",
      "headers": [
        "Service",
        "Time"
      ],
      "rows": [
        [
          "Arrival",
          "9:00 am"
        ],
        [
          "Departure",
          "9:19 am"
        ]
      ]
    }
  },
  {
    "id": "VM-NAP7-R-488",
    "strand": "Probability",
    "skill": "Expected frequency",
    "prompt": "A fair spinner has the sectors shown. If it is spun 130 times, about how many times would you expect A?",
    "answer": 60,
    "solution": "A occupies 6 of 13 equal sectors. Multiply that fraction by 130 to get 60.",
    "calculator": true,
    "difficulty": 2,
    "type": "numeric",
    "verification": "verified",
    "visual": {
      "kind": "spinner",
      "sectors": [
        0,
        0,
        0,
        0,
        0,
        0,
        1,
        1,
        1,
        1,
        1,
        1,
        1
      ]
    }
  },
  {
    "id": "VM-NAP7-R-489",
    "strand": "Number",
    "skill": "Packing",
    "prompt": "A volunteer has 89 parcels. Each crate holds at most 11. What is the fewest crates needed?",
    "answer": 9,
    "solution": "8 full crates hold 88; one parcel remains, requiring another crate.",
    "calculator": false,
    "difficulty": 2,
    "type": "numeric",
    "verification": "verified"
  },
  {
    "id": "VM-NAP7-R-490",
    "strand": "Number",
    "skill": "Discount comparison",
    "prompt": "A jacket costs $80. A voucher takes 20% off. How many dollars does the voucher save?",
    "answer": 16,
    "solution": "20% is one fifth. Divide 80 by 5.",
    "calculator": true,
    "difficulty": 2,
    "type": "numeric",
    "verification": "verified"
  },
  {
    "id": "VM-NAP7-R-491",
    "strand": "Algebra",
    "skill": "Inverse operation",
    "prompt": "A game doubles a starting score and then subtracts 11. The result is 5. What was the starting score?",
    "answer": 8,
    "solution": "Add 11 back, giving 16. Divide by 2.",
    "calculator": false,
    "difficulty": 2,
    "type": "numeric",
    "verification": "verified"
  },
  {
    "id": "VM-NAP7-R-492",
    "strand": "Measurement",
    "skill": "Capacity conversion",
    "prompt": "A tank contains 11 litres. A bottle holds 250 mL. How many full bottles can be filled?",
    "answer": 44,
    "solution": "11 L = 11000 mL. Divide by 250.",
    "calculator": false,
    "difficulty": 2,
    "type": "numeric",
    "verification": "verified"
  },
  {
    "id": "VM-NAP7-R-493",
    "strand": "Space and geometry",
    "skill": "Angle reasoning",
    "prompt": "Two angles of a triangle are 60° and 65°. What is the third angle in degrees?",
    "answer": 55,
    "solution": "Angles total 180°. Subtract 60 and 65.",
    "calculator": false,
    "difficulty": 2,
    "type": "numeric",
    "verification": "verified"
  },
  {
    "id": "VM-NAP7-R-494",
    "strand": "Statistics",
    "skill": "Mean target",
    "prompt": "Four quiz scores have a mean of 11. Three scores are 9, 12 and 11. What is the fourth score?",
    "answer": 12,
    "solution": "Total needed is 44. Known scores total 32. Difference is 12.",
    "calculator": false,
    "difficulty": 2,
    "type": "numeric",
    "verification": "verified"
  },
  {
    "id": "VM-NAP7-R-495",
    "strand": "Probability",
    "skill": "Impossible event",
    "prompt": "A box contains numbered cards from 1 to 11. One card is drawn. Which event is impossible?",
    "answer": "Number greater than 11",
    "solution": "No card exceeds 11; all other events have at least one matching card.",
    "calculator": false,
    "difficulty": 2,
    "type": "choice",
    "verification": "verified",
    "options": [
      "An odd number",
      "Number 1",
      "An even number",
      "Number greater than 11"
    ]
  },
  {
    "id": "VM-NAP7-R-496",
    "strand": "Number",
    "skill": "Budget constraint",
    "prompt": "A group has $113 for tickets costing $10 each. How many tickets can they buy?",
    "answer": 11,
    "solution": "11 tickets cost $110, leaving $3, not enough for another.",
    "calculator": false,
    "difficulty": 2,
    "type": "numeric",
    "verification": "verified"
  },
  {
    "id": "VM-NAP7-R-497",
    "strand": "Algebra",
    "skill": "Rate rule",
    "prompt": "A printer produces 11 pages every minute. It has already printed 8 pages. How many pages will it have printed after 3 more minutes?",
    "answer": 41,
    "solution": "Add three lots of 11 to 8: 8+33=41.",
    "calculator": false,
    "difficulty": 2,
    "type": "numeric",
    "verification": "verified"
  },
  {
    "id": "VM-NAP7-R-498",
    "strand": "Measurement",
    "skill": "Scale drawing",
    "prompt": "On a map 1 cm represents 11 km. A route measures 3.5 cm. How long is the route in kilometres?",
    "answer": 38.5,
    "solution": "Multiply 3.5 by 11 to get 38.5 km.",
    "calculator": true,
    "difficulty": 2,
    "type": "numeric",
    "verification": "verified"
  },
  {
    "id": "VM-NAP7-R-499",
    "strand": "Space and geometry",
    "skill": "Turns",
    "prompt": "A dancer faces north and makes 11 quarter-turns clockwise. How many degrees has the dancer turned altogether?",
    "answer": 990,
    "solution": "Each quarter-turn is 90°. Multiply by 11.",
    "calculator": false,
    "difficulty": 2,
    "type": "numeric",
    "verification": "verified"
  },
  {
    "id": "VM-NAP7-R-500",
    "strand": "Number",
    "skill": "Ratio sharing",
    "prompt": "A drink uses 2 cups of juice for every 3 cups of water. How many cups of water are needed for 22 cups of juice?",
    "answer": 33,
    "solution": "The juice amount is multiplied by 11, so multiply 3 by 11.",
    "calculator": false,
    "difficulty": 2,
    "type": "numeric",
    "verification": "verified"
  }
];
