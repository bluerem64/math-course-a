window.axisCourses ??= {};
window.axisCourses.algebra2 = {
  "title": "Algebra 2",
  "level": "Intermediate",
  "hours": "75–95",
  "prereq": "Algebra 1 & Geometry",
  "prereqLong": "Fluency with Algebra 1 and familiarity with triangles and coordinate geometry.",
  "intro": "Connect polynomials, logarithms, and advanced functions.",
  "accent": "#76499e",
  "soft": "#f0e8f8",
  "artAlt": "A purple parabola with its vertex and intercepts marked on a grid.",
  "lab": "Parabola explorer",
  "labDescription": "Move the vertex, stretch the curve, and check your target points.",
  "outcomes": [
    "Analyze polynomial, rational, radical, and exponential functions.",
    "Solve nonlinear systems and use logarithms and complex numbers.",
    "Build models with sequences, trigonometry, probability, and conics."
  ],
  "id": "algebra2",
  "units": [
    {
      "title": "Functions and their graphs",
      "summary": "Read, transform, combine, and reverse functions while tracking the inputs each rule allows.",
      "lessons": [
        {
          "title": "Domain, range, and rate of change",
          "body": "A function assigns exactly one output to each input in its domain. The range collects the outputs it actually reaches. Average rate of change divides the change in output by the change in input, so its units matter.",
          "example": "A tank holds 150 liters at minute 2 and 102 liters at minute 8. Find the average rate.",
          "steps": [
            "The volume changes by 102 − 150 = −48 liters.",
            "The time changes by 8 − 2 = 6 minutes.",
            "Divide to get −8 liters per minute. This describes the interval as a whole."
          ],
          "activity": {
            "kind": "match",
            "title": "Match the results",
            "prompt": "Match each prompt with its correct result.",
            "pairs": [
              {
                "label": "For f(x) = x², what is the average rate of change from x = 1 to x = 4?",
                "answer": "5"
              },
              {
                "label": "What is the real domain of f(x) = √(x − 6)?",
                "answer": "x ≥ 6"
              },
              {
                "label": "What is the range of y = (x − 7)² − 3 for all real x?",
                "answer": "y ≥ −3"
              }
            ],
            "hint": "A function assigns exactly one output to each input in its domain.",
            "solution": "Read the worked example again to check the method."
          },
          "questions": [
            {
              "type": "choice",
              "prompt": "For f(x) = x², what is the average rate of change from x = 1 to x = 4?",
              "options": [
                "3",
                "4",
                "5",
                "15"
              ],
              "answer": "5",
              "hint": "A function assigns exactly one output to each input in its domain.",
              "steps": [
                "A function assigns exactly one output to each input in its domain.",
                "(16 − 1)/(4 − 1) = 5."
              ],
              "id": "algebra2.1.1q0",
              "topic": [
                0,
                0
              ]
            },
            {
              "type": "order",
              "prompt": "Rebuild the worked solution in the sequence shown in your lesson. A tank holds 150 liters at minute 2 and 102 liters at minute 8. Find the average rate.",
              "options": [
                "The volume changes by 102 − 150 = −48 liters.",
                "The time changes by 8 − 2 = 6 minutes.",
                "Divide to get −8 liters per minute. This describes the interval as a whole."
              ],
              "answer": [
                "The volume changes by 102 − 150 = −48 liters.",
                "The time changes by 8 − 2 = 6 minutes.",
                "Divide to get −8 liters per minute. This describes the interval as a whole."
              ],
              "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
              "steps": [
                "The volume changes by 102 − 150 = −48 liters.",
                "The time changes by 8 − 2 = 6 minutes.",
                "Divide to get −8 liters per minute. This describes the interval as a whole."
              ],
              "id": "algebra2.1.1q1",
              "topic": [
                0,
                0
              ]
            },
            {
              "type": "choice",
              "prompt": "What is the real domain of f(x) = √(x − 6)?",
              "options": [
                "x > 6",
                "x ≥ 6",
                "x ≤ 6",
                "All real x"
              ],
              "answer": "x ≥ 6",
              "hint": "A function assigns exactly one output to each input in its domain.",
              "steps": [
                "A function assigns exactly one output to each input in its domain.",
                "The radicand must be at least zero."
              ],
              "id": "algebra2.1.1q2",
              "topic": [
                0,
                0
              ]
            },
            {
              "type": "choice",
              "prompt": "What is the range of y = (x − 7)² − 3 for all real x?",
              "options": [
                "y ≥ −3",
                "y ≥ 7",
                "y ≤ −3",
                "All real y"
              ],
              "answer": "y ≥ −3",
              "hint": "A function assigns exactly one output to each input in its domain.",
              "steps": [
                "A function assigns exactly one output to each input in its domain.",
                "The squared term has minimum zero, attained at x = 7."
              ],
              "id": "algebra2.1.1q3",
              "topic": [
                0,
                0
              ]
            },
            {
              "type": "multi",
              "prompt": "Select the inputs in the real domain of f(x) = √(x − 3).",
              "options": [
                "3",
                "7",
                "0",
                "−4"
              ],
              "answer": [
                "3",
                "7"
              ],
              "hint": "An even root requires a nonnegative radicand.",
              "steps": [
                "An even root requires a nonnegative radicand.",
                "Solve x − 3 ≥ 0. Both 3 and 7 satisfy x ≥ 3."
              ],
              "id": "algebra2.1.1q4",
              "topic": [
                0,
                0
              ]
            }
          ],
          "mathWise": {
            "id": "1c7eILT2ELY",
            "title": "Function notation and domain"
          }
        },
        {
          "title": "Graph transformations",
          "body": "In y = a f(x − h) + k, the graph moves h units horizontally and k units vertically. The factor a scales vertical distances. A negative a also reflects the original outputs across the horizontal axis before the vertical shift.",
          "example": "Move the vertex of y = |x| to (3, −2) and double its steepness.",
          "steps": [
            "Use |x − 3| so the inside reaches zero at x = 3.",
            "Multiply by 2 to double each vertical distance from the vertex.",
            "Subtract 2 to get y = 2|x − 3| − 2."
          ],
          "activity": {
            "kind": "lab",
            "lab": "algebra2"
          },
          "questions": [
            {
              "type": "choice",
              "prompt": "Where is the vertex of y = −3(x + 4)² + 1?",
              "options": [
                "(4, 1)",
                "(−4, 1)",
                "(−4, −1)",
                "(3, 1)"
              ],
              "answer": "(−4, 1)",
              "hint": "In y = a f(x − h) + k, the graph moves h units horizontally and k units vertically.",
              "steps": [
                "In y = a f(x − h) + k, the graph moves h units horizontally and k units vertically.",
                "The squared term vanishes at x = −4, leaving y = 1."
              ],
              "id": "algebra2.1.2q0",
              "topic": [
                0,
                1
              ]
            },
            {
              "type": "order",
              "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Move the vertex of y = |x| to (3, −2) and double its steepness.",
              "options": [
                "Use |x − 3| so the inside reaches zero at x = 3.",
                "Multiply by 2 to double each vertical distance from the vertex.",
                "Subtract 2 to get y = 2|x − 3| − 2."
              ],
              "answer": [
                "Use |x − 3| so the inside reaches zero at x = 3.",
                "Multiply by 2 to double each vertical distance from the vertex.",
                "Subtract 2 to get y = 2|x − 3| − 2."
              ],
              "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
              "steps": [
                "Use |x − 3| so the inside reaches zero at x = 3.",
                "Multiply by 2 to double each vertical distance from the vertex.",
                "Subtract 2 to get y = 2|x − 3| − 2."
              ],
              "id": "algebra2.1.2q1",
              "topic": [
                0,
                1
              ]
            },
            {
              "type": "choice",
              "prompt": "What is the range of y = (x − 7)² − 3 for all real x?",
              "options": [
                "y ≥ −3",
                "y ≥ 7",
                "y ≤ −3",
                "All real y"
              ],
              "answer": "y ≥ −3",
              "hint": "In y = a f(x − h) + k, the graph moves h units horizontally and k units vertically.",
              "steps": [
                "In y = a f(x − h) + k, the graph moves h units horizontally and k units vertically.",
                "The squared term has minimum zero, attained at x = 7."
              ],
              "id": "algebra2.1.2q2",
              "topic": [
                0,
                1
              ]
            },
            {
              "type": "choice",
              "prompt": "A population grows from 220 to 280 in 4 years. What is its average change per year?",
              "options": [
                "12",
                "60",
                "125",
                "15"
              ],
              "answer": "15",
              "hint": "In y = a f(x − h) + k, the graph moves h units horizontally and k units vertically.",
              "steps": [
                "In y = a f(x − h) + k, the graph moves h units horizontally and k units vertically.",
                "Divide the change of 60 by the elapsed 4 years."
              ],
              "id": "algebra2.1.2q3",
              "topic": [
                0,
                1
              ]
            },
            {
              "type": "choice",
              "prompt": "Which rule inverts f(x) = 4x + 7?",
              "options": [
                "4x − 7",
                "(x + 7)/4",
                "(x − 7)/4",
                "x/4 + 7"
              ],
              "answer": "(x − 7)/4",
              "hint": "In y = a f(x − h) + k, the graph moves h units horizontally and k units vertically.",
              "steps": [
                "In y = a f(x − h) + k, the graph moves h units horizontally and k units vertically.",
                "Subtract 7 from the output and divide by 4."
              ],
              "id": "algebra2.1.2q4",
              "topic": [
                0,
                1
              ]
            }
          ],
          "mathWise": {
            "id": "MDav5OMpCto",
            "title": "Translations, reflections and scaling"
          }
        },
        {
          "title": "Piecewise and absolute value models",
          "body": "A piecewise function uses different rules on different parts of its domain. The interval tells you which rule to evaluate. On a graph, a filled endpoint includes its x-value and an open endpoint excludes it.",
          "example": "A ride costs $4 for up to 2 miles, then $1.50 per additional mile. Find the cost for 5 miles.",
          "steps": [
            "Since 5 > 2, choose the rule 4 + 1.50(d − 2).",
            "Only 5 − 2 = 3 miles cost extra.",
            "The total is 4 + 1.50(3) = 8.50 dollars."
          ],
          "activity": {
            "kind": "match",
            "title": "Match the results",
            "prompt": "Match each prompt with its correct result.",
            "pairs": [
              {
                "label": "f(x) is 2x + 1 for x < 3 and x² for x ≥ 3. What is f(3)?",
                "answer": "9"
              },
              {
                "label": "What is the real domain of f(x) = √(x − 6)?",
                "answer": "x ≥ 6"
              },
              {
                "label": "What is the range of y = (x − 7)² − 3 for all real x?",
                "answer": "y ≥ −3"
              }
            ],
            "hint": "A piecewise function uses different rules on different parts of its domain.",
            "solution": "Read the worked example again to check the method."
          },
          "questions": [
            {
              "type": "choice",
              "prompt": "f(x) is 2x + 1 for x < 3 and x² for x ≥ 3. What is f(3)?",
              "options": [
                "6",
                "7",
                "8",
                "9"
              ],
              "answer": "9",
              "hint": "A piecewise function uses different rules on different parts of its domain.",
              "steps": [
                "A piecewise function uses different rules on different parts of its domain.",
                "The second interval includes 3, so f(3) = 3² = 9."
              ],
              "id": "algebra2.1.3q0",
              "topic": [
                0,
                2
              ]
            },
            {
              "type": "order",
              "prompt": "Rebuild the worked solution in the sequence shown in your lesson. A ride costs $4 for up to 2 miles, then $1.50 per additional mile. Find the cost for 5 miles.",
              "options": [
                "Since 5 > 2, choose the rule 4 + 1.50(d − 2).",
                "Only 5 − 2 = 3 miles cost extra.",
                "The total is 4 + 1.50(3) = 8.50 dollars."
              ],
              "answer": [
                "Since 5 > 2, choose the rule 4 + 1.50(d − 2).",
                "Only 5 − 2 = 3 miles cost extra.",
                "The total is 4 + 1.50(3) = 8.50 dollars."
              ],
              "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
              "steps": [
                "Since 5 > 2, choose the rule 4 + 1.50(d − 2).",
                "Only 5 − 2 = 3 miles cost extra.",
                "The total is 4 + 1.50(3) = 8.50 dollars."
              ],
              "id": "algebra2.1.3q1",
              "topic": [
                0,
                2
              ]
            },
            {
              "type": "choice",
              "prompt": "A population grows from 220 to 280 in 4 years. What is its average change per year?",
              "options": [
                "12",
                "60",
                "125",
                "15"
              ],
              "answer": "15",
              "hint": "A piecewise function uses different rules on different parts of its domain.",
              "steps": [
                "A piecewise function uses different rules on different parts of its domain.",
                "Divide the change of 60 by the elapsed 4 years."
              ],
              "id": "algebra2.1.3q2",
              "topic": [
                0,
                2
              ]
            },
            {
              "type": "choice",
              "prompt": "Which rule inverts f(x) = 4x + 7?",
              "options": [
                "4x − 7",
                "(x + 7)/4",
                "(x − 7)/4",
                "x/4 + 7"
              ],
              "answer": "(x − 7)/4",
              "hint": "A piecewise function uses different rules on different parts of its domain.",
              "steps": [
                "A piecewise function uses different rules on different parts of its domain.",
                "Subtract 7 from the output and divide by 4."
              ],
              "id": "algebra2.1.3q3",
              "topic": [
                0,
                2
              ]
            },
            {
              "type": "choice",
              "prompt": "How does g(x) = f(x + 5) compare with f?",
              "options": [
                "5 units right",
                "5 units left",
                "5 units down",
                "5 units up"
              ],
              "answer": "5 units left",
              "hint": "A piecewise function uses different rules on different parts of its domain.",
              "steps": [
                "A piecewise function uses different rules on different parts of its domain.",
                "To reach the old input a, the new input must equal a − 5."
              ],
              "id": "algebra2.1.3q4",
              "topic": [
                0,
                2
              ]
            }
          ],
          "mathWise": {
            "id": "_cHbhzQVd7Y",
            "title": "Absolute value and piecewise functions"
          }
        },
        {
          "title": "Composition and inverse functions",
          "body": "A composition feeds one function’s output into another. Its inputs must work at both stages. An inverse undoes a function; a one-to-one function has an inverse on its range. A restricted domain can make a function one-to-one.",
          "example": "Find the inverse of f(x) = 3x − 5 and verify it.",
          "steps": [
            "Write y = 3x − 5 and solve for the original input: x = (y + 5)/3.",
            "The inverse rule is f⁻¹(x) = (x + 5)/3.",
            "Composing gives 3((x + 5)/3) − 5 = x."
          ],
          "activity": {
            "kind": "match",
            "title": "Match the results",
            "prompt": "Match each prompt with its correct result.",
            "pairs": [
              {
                "label": "If f(x) = 2x − 1 and g(x) = x², what is g(f(3))?",
                "answer": "25"
              },
              {
                "label": "What is the real domain of f(x) = √(x − 6)?",
                "answer": "x ≥ 6"
              },
              {
                "label": "What is the range of y = (x − 7)² − 3 for all real x?",
                "answer": "y ≥ −3"
              }
            ],
            "hint": "A composition feeds one function’s output into another.",
            "solution": "Read the worked example again to check the method."
          },
          "questions": [
            {
              "type": "choice",
              "prompt": "If f(x) = 2x − 1 and g(x) = x², what is g(f(3))?",
              "options": [
                "11",
                "17",
                "25",
                "36"
              ],
              "answer": "25",
              "hint": "A composition feeds one function’s output into another.",
              "steps": [
                "A composition feeds one function’s output into another.",
                "First f(3) = 5, then g(5) = 25."
              ],
              "id": "algebra2.1.4q0",
              "topic": [
                0,
                3
              ]
            },
            {
              "type": "order",
              "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Find the inverse of f(x) = 3x − 5 and verify it.",
              "options": [
                "Write y = 3x − 5 and solve for the original input: x = (y + 5)/3.",
                "The inverse rule is f⁻¹(x) = (x + 5)/3.",
                "Composing gives 3((x + 5)/3) − 5 = x."
              ],
              "answer": [
                "Write y = 3x − 5 and solve for the original input: x = (y + 5)/3.",
                "The inverse rule is f⁻¹(x) = (x + 5)/3.",
                "Composing gives 3((x + 5)/3) − 5 = x."
              ],
              "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
              "steps": [
                "Write y = 3x − 5 and solve for the original input: x = (y + 5)/3.",
                "The inverse rule is f⁻¹(x) = (x + 5)/3.",
                "Composing gives 3((x + 5)/3) − 5 = x."
              ],
              "id": "algebra2.1.4q1",
              "topic": [
                0,
                3
              ]
            },
            {
              "type": "choice",
              "prompt": "Which rule inverts f(x) = 4x + 7?",
              "options": [
                "4x − 7",
                "(x + 7)/4",
                "(x − 7)/4",
                "x/4 + 7"
              ],
              "answer": "(x − 7)/4",
              "hint": "A composition feeds one function’s output into another.",
              "steps": [
                "A composition feeds one function’s output into another.",
                "Subtract 7 from the output and divide by 4."
              ],
              "id": "algebra2.1.4q2",
              "topic": [
                0,
                3
              ]
            },
            {
              "type": "choice",
              "prompt": "How does g(x) = f(x + 5) compare with f?",
              "options": [
                "5 units right",
                "5 units left",
                "5 units down",
                "5 units up"
              ],
              "answer": "5 units left",
              "hint": "A composition feeds one function’s output into another.",
              "steps": [
                "A composition feeds one function’s output into another.",
                "To reach the old input a, the new input must equal a − 5."
              ],
              "id": "algebra2.1.4q3",
              "topic": [
                0,
                3
              ]
            },
            {
              "type": "choice",
              "prompt": "What is the real domain of f(x) = √(x − 6)?",
              "options": [
                "x > 6",
                "x ≥ 6",
                "x ≤ 6",
                "All real x"
              ],
              "answer": "x ≥ 6",
              "hint": "A composition feeds one function’s output into another.",
              "steps": [
                "A composition feeds one function’s output into another.",
                "The radicand must be at least zero."
              ],
              "id": "algebra2.1.4q4",
              "topic": [
                0,
                3
              ]
            }
          ],
          "mathWise": {
            "id": "tZRfNSZ1Gww",
            "title": "Composition and inverse functions"
          }
        }
      ],
      "practiceTest": {
        "count": 12,
        "questions": [
          {
            "type": "choice",
            "prompt": "For f(x) = x², what is the average rate of change from x = 1 to x = 4?",
            "options": [
              "3",
              "4",
              "5",
              "15"
            ],
            "answer": "5",
            "hint": "A function assigns exactly one output to each input in its domain.",
            "steps": [
              "A function assigns exactly one output to each input in its domain.",
              "(16 − 1)/(4 − 1) = 5."
            ],
            "id": "algebra2.1.1p0",
            "topic": [
              0,
              0
            ]
          },
          {
            "type": "order",
            "prompt": "Rebuild the worked solution in the sequence shown in your lesson. A tank holds 150 liters at minute 2 and 102 liters at minute 8. Find the average rate.",
            "options": [
              "The volume changes by 102 − 150 = −48 liters.",
              "The time changes by 8 − 2 = 6 minutes.",
              "Divide to get −8 liters per minute. This describes the interval as a whole."
            ],
            "answer": [
              "The volume changes by 102 − 150 = −48 liters.",
              "The time changes by 8 − 2 = 6 minutes.",
              "Divide to get −8 liters per minute. This describes the interval as a whole."
            ],
            "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
            "steps": [
              "The volume changes by 102 − 150 = −48 liters.",
              "The time changes by 8 − 2 = 6 minutes.",
              "Divide to get −8 liters per minute. This describes the interval as a whole."
            ],
            "id": "algebra2.1.1p1",
            "topic": [
              0,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "What is the real domain of f(x) = √(x − 6)?",
            "options": [
              "x > 6",
              "x ≥ 6",
              "x ≤ 6",
              "All real x"
            ],
            "answer": "x ≥ 6",
            "hint": "A function assigns exactly one output to each input in its domain.",
            "steps": [
              "A function assigns exactly one output to each input in its domain.",
              "The radicand must be at least zero."
            ],
            "id": "algebra2.1.1p2",
            "topic": [
              0,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "What is the range of y = (x − 7)² − 3 for all real x?",
            "options": [
              "y ≥ −3",
              "y ≥ 7",
              "y ≤ −3",
              "All real y"
            ],
            "answer": "y ≥ −3",
            "hint": "A function assigns exactly one output to each input in its domain.",
            "steps": [
              "A function assigns exactly one output to each input in its domain.",
              "The squared term has minimum zero, attained at x = 7."
            ],
            "id": "algebra2.1.1p3",
            "topic": [
              0,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "A population grows from 220 to 280 in 4 years. What is its average change per year?",
            "options": [
              "12",
              "60",
              "125",
              "15"
            ],
            "answer": "15",
            "hint": "A function assigns exactly one output to each input in its domain.",
            "steps": [
              "A function assigns exactly one output to each input in its domain.",
              "Divide the change of 60 by the elapsed 4 years."
            ],
            "id": "algebra2.1.1p4",
            "topic": [
              0,
              0
            ]
          },
          {
            "type": "multi",
            "prompt": "Select the inputs in the real domain of f(x) = √(x − 3).",
            "options": [
              "3",
              "7",
              "0",
              "−4"
            ],
            "answer": [
              "3",
              "7"
            ],
            "hint": "An even root requires a nonnegative radicand.",
            "steps": [
              "An even root requires a nonnegative radicand.",
              "Solve x − 3 ≥ 0. Both 3 and 7 satisfy x ≥ 3."
            ],
            "id": "algebra2.1.1pco2",
            "topic": [
              0,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "Where is the vertex of y = −3(x + 4)² + 1?",
            "options": [
              "(4, 1)",
              "(−4, 1)",
              "(−4, −1)",
              "(3, 1)"
            ],
            "answer": "(−4, 1)",
            "hint": "In y = a f(x − h) + k, the graph moves h units horizontally and k units vertically.",
            "steps": [
              "In y = a f(x − h) + k, the graph moves h units horizontally and k units vertically.",
              "The squared term vanishes at x = −4, leaving y = 1."
            ],
            "id": "algebra2.1.2p0",
            "topic": [
              0,
              1
            ]
          },
          {
            "type": "order",
            "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Move the vertex of y = |x| to (3, −2) and double its steepness.",
            "options": [
              "Use |x − 3| so the inside reaches zero at x = 3.",
              "Multiply by 2 to double each vertical distance from the vertex.",
              "Subtract 2 to get y = 2|x − 3| − 2."
            ],
            "answer": [
              "Use |x − 3| so the inside reaches zero at x = 3.",
              "Multiply by 2 to double each vertical distance from the vertex.",
              "Subtract 2 to get y = 2|x − 3| − 2."
            ],
            "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
            "steps": [
              "Use |x − 3| so the inside reaches zero at x = 3.",
              "Multiply by 2 to double each vertical distance from the vertex.",
              "Subtract 2 to get y = 2|x − 3| − 2."
            ],
            "id": "algebra2.1.2p1",
            "topic": [
              0,
              1
            ]
          },
          {
            "type": "choice",
            "prompt": "Which rule inverts f(x) = 4x + 7?",
            "options": [
              "4x − 7",
              "(x + 7)/4",
              "(x − 7)/4",
              "x/4 + 7"
            ],
            "answer": "(x − 7)/4",
            "hint": "In y = a f(x − h) + k, the graph moves h units horizontally and k units vertically.",
            "steps": [
              "In y = a f(x − h) + k, the graph moves h units horizontally and k units vertically.",
              "Subtract 7 from the output and divide by 4."
            ],
            "id": "algebra2.1.2p4",
            "topic": [
              0,
              1
            ]
          },
          {
            "type": "choice",
            "prompt": "f(x) is 2x + 1 for x < 3 and x² for x ≥ 3. What is f(3)?",
            "options": [
              "6",
              "7",
              "8",
              "9"
            ],
            "answer": "9",
            "hint": "A piecewise function uses different rules on different parts of its domain.",
            "steps": [
              "A piecewise function uses different rules on different parts of its domain.",
              "The second interval includes 3, so f(3) = 3² = 9."
            ],
            "id": "algebra2.1.3p0",
            "topic": [
              0,
              2
            ]
          },
          {
            "type": "order",
            "prompt": "Rebuild the worked solution in the sequence shown in your lesson. A ride costs $4 for up to 2 miles, then $1.50 per additional mile. Find the cost for 5 miles.",
            "options": [
              "Since 5 > 2, choose the rule 4 + 1.50(d − 2).",
              "Only 5 − 2 = 3 miles cost extra.",
              "The total is 4 + 1.50(3) = 8.50 dollars."
            ],
            "answer": [
              "Since 5 > 2, choose the rule 4 + 1.50(d − 2).",
              "Only 5 − 2 = 3 miles cost extra.",
              "The total is 4 + 1.50(3) = 8.50 dollars."
            ],
            "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
            "steps": [
              "Since 5 > 2, choose the rule 4 + 1.50(d − 2).",
              "Only 5 − 2 = 3 miles cost extra.",
              "The total is 4 + 1.50(3) = 8.50 dollars."
            ],
            "id": "algebra2.1.3p1",
            "topic": [
              0,
              2
            ]
          },
          {
            "type": "choice",
            "prompt": "How does g(x) = f(x + 5) compare with f?",
            "options": [
              "5 units right",
              "5 units left",
              "5 units down",
              "5 units up"
            ],
            "answer": "5 units left",
            "hint": "A piecewise function uses different rules on different parts of its domain.",
            "steps": [
              "A piecewise function uses different rules on different parts of its domain.",
              "To reach the old input a, the new input must equal a − 5."
            ],
            "id": "algebra2.1.3p4",
            "topic": [
              0,
              2
            ]
          },
          {
            "type": "choice",
            "prompt": "If f(x) = 2x − 1 and g(x) = x², what is g(f(3))?",
            "options": [
              "11",
              "17",
              "25",
              "36"
            ],
            "answer": "25",
            "hint": "A composition feeds one function’s output into another.",
            "steps": [
              "A composition feeds one function’s output into another.",
              "First f(3) = 5, then g(5) = 25."
            ],
            "id": "algebra2.1.4p0",
            "topic": [
              0,
              3
            ]
          },
          {
            "type": "order",
            "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Find the inverse of f(x) = 3x − 5 and verify it.",
            "options": [
              "Write y = 3x − 5 and solve for the original input: x = (y + 5)/3.",
              "The inverse rule is f⁻¹(x) = (x + 5)/3.",
              "Composing gives 3((x + 5)/3) − 5 = x."
            ],
            "answer": [
              "Write y = 3x − 5 and solve for the original input: x = (y + 5)/3.",
              "The inverse rule is f⁻¹(x) = (x + 5)/3.",
              "Composing gives 3((x + 5)/3) − 5 = x."
            ],
            "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
            "steps": [
              "Write y = 3x − 5 and solve for the original input: x = (y + 5)/3.",
              "The inverse rule is f⁻¹(x) = (x + 5)/3.",
              "Composing gives 3((x + 5)/3) − 5 = x."
            ],
            "id": "algebra2.1.4p1",
            "topic": [
              0,
              3
            ]
          },
          {
            "type": "numeric",
            "prompt": "Let g(x) = 2(x − 3)² + 5. Give the x-coordinate of the vertex.",
            "answer": 3,
            "hint": "Read the translations from the squared input and outside constant. Compare outputs at equal distances from the vertex.",
            "steps": [
              "Read the translations from the squared input and outside constant. Compare outputs at equal distances from the vertex.",
              "The squared term vanishes at x = 3."
            ],
            "id": "algebra2.0.pextra0.0.0",
            "topic": [
              0,
              1
            ]
          },
          {
            "type": "numeric",
            "prompt": "Let g(x) = 2(x − 3)² + 5. What is the minimum output?",
            "answer": 5,
            "hint": "Read the translations from the squared input and outside constant. Compare outputs at equal distances from the vertex.",
            "steps": [
              "Read the translations from the squared input and outside constant. Compare outputs at equal distances from the vertex.",
              "The squared term is nonnegative, so the least output is 5."
            ],
            "id": "algebra2.0.pextra0.0.1",
            "topic": [
              0,
              1
            ]
          },
          {
            "type": "numeric",
            "prompt": "Let g(x) = 2(x − 3)² + 5. Find g(5).",
            "answer": 13,
            "hint": "Read the translations from the squared input and outside constant. Compare outputs at equal distances from the vertex.",
            "steps": [
              "Read the translations from the squared input and outside constant. Compare outputs at equal distances from the vertex.",
              "Moving two units right adds 2 × 2² to the minimum."
            ],
            "id": "algebra2.0.pextra0.0.2",
            "topic": [
              0,
              1
            ]
          },
          {
            "type": "numeric",
            "prompt": "Let g(x) = 2(x − 5)² + 7. Give the x-coordinate of the vertex.",
            "answer": 5,
            "hint": "Read the translations from the squared input and outside constant. Compare outputs at equal distances from the vertex.",
            "steps": [
              "Read the translations from the squared input and outside constant. Compare outputs at equal distances from the vertex.",
              "The squared term vanishes at x = 5."
            ],
            "id": "algebra2.0.pextra0.1.0",
            "topic": [
              0,
              1
            ]
          },
          {
            "type": "numeric",
            "prompt": "Let g(x) = 2(x − 5)² + 7. What is the minimum output?",
            "answer": 7,
            "hint": "Read the translations from the squared input and outside constant. Compare outputs at equal distances from the vertex.",
            "steps": [
              "Read the translations from the squared input and outside constant. Compare outputs at equal distances from the vertex.",
              "The squared term is nonnegative, so the least output is 7."
            ],
            "id": "algebra2.0.pextra0.1.1",
            "topic": [
              0,
              1
            ]
          },
          {
            "type": "numeric",
            "prompt": "Let g(x) = 2(x − 5)² + 7. Find g(7).",
            "answer": 15,
            "hint": "Read the translations from the squared input and outside constant. Compare outputs at equal distances from the vertex.",
            "steps": [
              "Read the translations from the squared input and outside constant. Compare outputs at equal distances from the vertex.",
              "Moving two units right adds 2 × 2² to the minimum."
            ],
            "id": "algebra2.0.pextra0.1.2",
            "topic": [
              0,
              1
            ]
          }
        ]
      },
      "unitExam": {
        "count": 16,
        "questions": [
          {
            "type": "choice",
            "prompt": "For f(x) = x², what is the average rate of change from x = 1 to x = 4?",
            "options": [
              "3",
              "4",
              "5",
              "15"
            ],
            "answer": "5",
            "hint": "A function assigns exactly one output to each input in its domain.",
            "steps": [
              "A function assigns exactly one output to each input in its domain.",
              "(16 − 1)/(4 − 1) = 5."
            ],
            "id": "algebra2.1.1e0",
            "topic": [
              0,
              0
            ]
          },
          {
            "type": "order",
            "prompt": "Rebuild the worked solution in the sequence shown in your lesson. A tank holds 150 liters at minute 2 and 102 liters at minute 8. Find the average rate.",
            "options": [
              "The volume changes by 102 − 150 = −48 liters.",
              "The time changes by 8 − 2 = 6 minutes.",
              "Divide to get −8 liters per minute. This describes the interval as a whole."
            ],
            "answer": [
              "The volume changes by 102 − 150 = −48 liters.",
              "The time changes by 8 − 2 = 6 minutes.",
              "Divide to get −8 liters per minute. This describes the interval as a whole."
            ],
            "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
            "steps": [
              "The volume changes by 102 − 150 = −48 liters.",
              "The time changes by 8 − 2 = 6 minutes.",
              "Divide to get −8 liters per minute. This describes the interval as a whole."
            ],
            "id": "algebra2.1.1e1",
            "topic": [
              0,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "What is the real domain of f(x) = √(x − 6)?",
            "options": [
              "x > 6",
              "x ≥ 6",
              "x ≤ 6",
              "All real x"
            ],
            "answer": "x ≥ 6",
            "hint": "A function assigns exactly one output to each input in its domain.",
            "steps": [
              "A function assigns exactly one output to each input in its domain.",
              "The radicand must be at least zero."
            ],
            "id": "algebra2.1.1e2",
            "topic": [
              0,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "What is the range of y = (x − 7)² − 3 for all real x?",
            "options": [
              "y ≥ −3",
              "y ≥ 7",
              "y ≤ −3",
              "All real y"
            ],
            "answer": "y ≥ −3",
            "hint": "A function assigns exactly one output to each input in its domain.",
            "steps": [
              "A function assigns exactly one output to each input in its domain.",
              "The squared term has minimum zero, attained at x = 7."
            ],
            "id": "algebra2.1.1e3",
            "topic": [
              0,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "A population grows from 220 to 280 in 4 years. What is its average change per year?",
            "options": [
              "12",
              "60",
              "125",
              "15"
            ],
            "answer": "15",
            "hint": "A function assigns exactly one output to each input in its domain.",
            "steps": [
              "A function assigns exactly one output to each input in its domain.",
              "Divide the change of 60 by the elapsed 4 years."
            ],
            "id": "algebra2.1.1e4",
            "topic": [
              0,
              0
            ]
          },
          {
            "type": "multi",
            "prompt": "Select the inputs in the real domain of f(x) = √(x − 3).",
            "options": [
              "3",
              "7",
              "0",
              "−4"
            ],
            "answer": [
              "3",
              "7"
            ],
            "hint": "An even root requires a nonnegative radicand.",
            "steps": [
              "An even root requires a nonnegative radicand.",
              "Solve x − 3 ≥ 0. Both 3 and 7 satisfy x ≥ 3."
            ],
            "id": "algebra2.1.1eco2",
            "topic": [
              0,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "Where is the vertex of y = −3(x + 4)² + 1?",
            "options": [
              "(4, 1)",
              "(−4, 1)",
              "(−4, −1)",
              "(3, 1)"
            ],
            "answer": "(−4, 1)",
            "hint": "In y = a f(x − h) + k, the graph moves h units horizontally and k units vertically.",
            "steps": [
              "In y = a f(x − h) + k, the graph moves h units horizontally and k units vertically.",
              "The squared term vanishes at x = −4, leaving y = 1."
            ],
            "id": "algebra2.1.2e0",
            "topic": [
              0,
              1
            ]
          },
          {
            "type": "order",
            "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Move the vertex of y = |x| to (3, −2) and double its steepness.",
            "options": [
              "Use |x − 3| so the inside reaches zero at x = 3.",
              "Multiply by 2 to double each vertical distance from the vertex.",
              "Subtract 2 to get y = 2|x − 3| − 2."
            ],
            "answer": [
              "Use |x − 3| so the inside reaches zero at x = 3.",
              "Multiply by 2 to double each vertical distance from the vertex.",
              "Subtract 2 to get y = 2|x − 3| − 2."
            ],
            "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
            "steps": [
              "Use |x − 3| so the inside reaches zero at x = 3.",
              "Multiply by 2 to double each vertical distance from the vertex.",
              "Subtract 2 to get y = 2|x − 3| − 2."
            ],
            "id": "algebra2.1.2e1",
            "topic": [
              0,
              1
            ]
          },
          {
            "type": "choice",
            "prompt": "Which rule inverts f(x) = 4x + 7?",
            "options": [
              "4x − 7",
              "(x + 7)/4",
              "(x − 7)/4",
              "x/4 + 7"
            ],
            "answer": "(x − 7)/4",
            "hint": "In y = a f(x − h) + k, the graph moves h units horizontally and k units vertically.",
            "steps": [
              "In y = a f(x − h) + k, the graph moves h units horizontally and k units vertically.",
              "Subtract 7 from the output and divide by 4."
            ],
            "id": "algebra2.1.2e4",
            "topic": [
              0,
              1
            ]
          },
          {
            "type": "choice",
            "prompt": "f(x) is 2x + 1 for x < 3 and x² for x ≥ 3. What is f(3)?",
            "options": [
              "6",
              "7",
              "8",
              "9"
            ],
            "answer": "9",
            "hint": "A piecewise function uses different rules on different parts of its domain.",
            "steps": [
              "A piecewise function uses different rules on different parts of its domain.",
              "The second interval includes 3, so f(3) = 3² = 9."
            ],
            "id": "algebra2.1.3e0",
            "topic": [
              0,
              2
            ]
          },
          {
            "type": "order",
            "prompt": "Rebuild the worked solution in the sequence shown in your lesson. A ride costs $4 for up to 2 miles, then $1.50 per additional mile. Find the cost for 5 miles.",
            "options": [
              "Since 5 > 2, choose the rule 4 + 1.50(d − 2).",
              "Only 5 − 2 = 3 miles cost extra.",
              "The total is 4 + 1.50(3) = 8.50 dollars."
            ],
            "answer": [
              "Since 5 > 2, choose the rule 4 + 1.50(d − 2).",
              "Only 5 − 2 = 3 miles cost extra.",
              "The total is 4 + 1.50(3) = 8.50 dollars."
            ],
            "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
            "steps": [
              "Since 5 > 2, choose the rule 4 + 1.50(d − 2).",
              "Only 5 − 2 = 3 miles cost extra.",
              "The total is 4 + 1.50(3) = 8.50 dollars."
            ],
            "id": "algebra2.1.3e1",
            "topic": [
              0,
              2
            ]
          },
          {
            "type": "choice",
            "prompt": "How does g(x) = f(x + 5) compare with f?",
            "options": [
              "5 units right",
              "5 units left",
              "5 units down",
              "5 units up"
            ],
            "answer": "5 units left",
            "hint": "A piecewise function uses different rules on different parts of its domain.",
            "steps": [
              "A piecewise function uses different rules on different parts of its domain.",
              "To reach the old input a, the new input must equal a − 5."
            ],
            "id": "algebra2.1.3e4",
            "topic": [
              0,
              2
            ]
          },
          {
            "type": "choice",
            "prompt": "If f(x) = 2x − 1 and g(x) = x², what is g(f(3))?",
            "options": [
              "11",
              "17",
              "25",
              "36"
            ],
            "answer": "25",
            "hint": "A composition feeds one function’s output into another.",
            "steps": [
              "A composition feeds one function’s output into another.",
              "First f(3) = 5, then g(5) = 25."
            ],
            "id": "algebra2.1.4e0",
            "topic": [
              0,
              3
            ]
          },
          {
            "type": "order",
            "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Find the inverse of f(x) = 3x − 5 and verify it.",
            "options": [
              "Write y = 3x − 5 and solve for the original input: x = (y + 5)/3.",
              "The inverse rule is f⁻¹(x) = (x + 5)/3.",
              "Composing gives 3((x + 5)/3) − 5 = x."
            ],
            "answer": [
              "Write y = 3x − 5 and solve for the original input: x = (y + 5)/3.",
              "The inverse rule is f⁻¹(x) = (x + 5)/3.",
              "Composing gives 3((x + 5)/3) − 5 = x."
            ],
            "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
            "steps": [
              "Write y = 3x − 5 and solve for the original input: x = (y + 5)/3.",
              "The inverse rule is f⁻¹(x) = (x + 5)/3.",
              "Composing gives 3((x + 5)/3) − 5 = x."
            ],
            "id": "algebra2.1.4e1",
            "topic": [
              0,
              3
            ]
          },
          {
            "type": "choice",
            "prompt": "For f(x) = x², what is the average rate of change from x = 1 to x = 4?",
            "options": [
              "3",
              "4",
              "5",
              "15"
            ],
            "answer": "5",
            "hint": "A function assigns exactly one output to each input in its domain.",
            "steps": [
              "A function assigns exactly one output to each input in its domain.",
              "(16 − 1)/(4 − 1) = 5."
            ],
            "id": "algebra2.0.er0.0",
            "topic": [
              0,
              0
            ]
          },
          {
            "type": "order",
            "prompt": "Rebuild the worked solution in the sequence shown in your lesson. A tank holds 150 liters at minute 2 and 102 liters at minute 8. Find the average rate.",
            "options": [
              "The volume changes by 102 − 150 = −48 liters.",
              "The time changes by 8 − 2 = 6 minutes.",
              "Divide to get −8 liters per minute. This describes the interval as a whole."
            ],
            "answer": [
              "The volume changes by 102 − 150 = −48 liters.",
              "The time changes by 8 − 2 = 6 minutes.",
              "Divide to get −8 liters per minute. This describes the interval as a whole."
            ],
            "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
            "steps": [
              "The volume changes by 102 − 150 = −48 liters.",
              "The time changes by 8 − 2 = 6 minutes.",
              "Divide to get −8 liters per minute. This describes the interval as a whole."
            ],
            "id": "algebra2.0.er0.1",
            "topic": [
              0,
              0
            ]
          },
          {
            "type": "numeric",
            "prompt": "Let g(x) = 2(x − 7)² + 9. Give the x-coordinate of the vertex.",
            "answer": 7,
            "hint": "Read the translations from the squared input and outside constant. Compare outputs at equal distances from the vertex.",
            "steps": [
              "Read the translations from the squared input and outside constant. Compare outputs at equal distances from the vertex.",
              "The squared term vanishes at x = 7."
            ],
            "id": "algebra2.0.eextra0.0.0",
            "topic": [
              0,
              1
            ]
          },
          {
            "type": "numeric",
            "prompt": "Let g(x) = 2(x − 7)² + 9. What is the minimum output?",
            "answer": 9,
            "hint": "Read the translations from the squared input and outside constant. Compare outputs at equal distances from the vertex.",
            "steps": [
              "Read the translations from the squared input and outside constant. Compare outputs at equal distances from the vertex.",
              "The squared term is nonnegative, so the least output is 9."
            ],
            "id": "algebra2.0.eextra0.0.1",
            "topic": [
              0,
              1
            ]
          },
          {
            "type": "numeric",
            "prompt": "Let g(x) = 2(x − 7)² + 9. Find g(9).",
            "answer": 17,
            "hint": "Read the translations from the squared input and outside constant. Compare outputs at equal distances from the vertex.",
            "steps": [
              "Read the translations from the squared input and outside constant. Compare outputs at equal distances from the vertex.",
              "Moving two units right adds 2 × 2² to the minimum."
            ],
            "id": "algebra2.0.eextra0.0.2",
            "topic": [
              0,
              1
            ]
          },
          {
            "type": "numeric",
            "prompt": "Let g(x) = 2(x − 9)² + 11. Give the x-coordinate of the vertex.",
            "answer": 9,
            "hint": "Read the translations from the squared input and outside constant. Compare outputs at equal distances from the vertex.",
            "steps": [
              "Read the translations from the squared input and outside constant. Compare outputs at equal distances from the vertex.",
              "The squared term vanishes at x = 9."
            ],
            "id": "algebra2.0.eextra0.1.0",
            "topic": [
              0,
              1
            ]
          },
          {
            "type": "numeric",
            "prompt": "Let g(x) = 2(x − 9)² + 11. What is the minimum output?",
            "answer": 11,
            "hint": "Read the translations from the squared input and outside constant. Compare outputs at equal distances from the vertex.",
            "steps": [
              "Read the translations from the squared input and outside constant. Compare outputs at equal distances from the vertex.",
              "The squared term is nonnegative, so the least output is 11."
            ],
            "id": "algebra2.0.eextra0.1.1",
            "topic": [
              0,
              1
            ]
          },
          {
            "type": "numeric",
            "prompt": "Let g(x) = 2(x − 9)² + 11. Find g(11).",
            "answer": 19,
            "hint": "Read the translations from the squared input and outside constant. Compare outputs at equal distances from the vertex.",
            "steps": [
              "Read the translations from the squared input and outside constant. Compare outputs at equal distances from the vertex.",
              "Moving two units right adds 2 × 2² to the minimum."
            ],
            "id": "algebra2.0.eextra0.1.2",
            "topic": [
              0,
              1
            ]
          }
        ]
      }
    },
    {
      "title": "Systems, inequalities, and matrices",
      "summary": "Find shared solutions, interpret feasible regions, and use row operations to organize larger systems.",
      "lessons": [
        {
          "title": "Solving systems by elimination",
          "body": "A solution to a linear system lies on every line in the system. Adding a multiple of one equation to another preserves the shared solutions. A contradiction signals no solutions; an identity may reveal a redundant equation.",
          "example": "Solve 2x + y = 11 and x − y = 1.",
          "steps": [
            "Add the equations to eliminate y and obtain 3x = 12.",
            "Substitute x = 4 into x − y = 1 to get y = 3.",
            "Check 2(4) + 3 = 11 and 4 − 3 = 1."
          ],
          "activity": {
            "kind": "match",
            "title": "Match the results",
            "prompt": "Match each prompt with its correct result.",
            "pairs": [
              {
                "label": "Solve x + y = 8 and x − y = 2.",
                "answer": "(5, 3)"
              },
              {
                "label": "Parallel lines with different y-intercepts have how many shared points?",
                "answer": "Zero"
              },
              {
                "label": "Solve 3x + y = 10 and x + y = 6.",
                "answer": "(2, 4)"
              }
            ],
            "hint": "A solution to a linear system lies on every line in the system.",
            "solution": "Read the worked example again to check the method."
          },
          "questions": [
            {
              "type": "choice",
              "prompt": "Solve x + y = 8 and x − y = 2.",
              "options": [
                "(3, 5)",
                "(5, 3)",
                "(6, 2)",
                "(4, 4)"
              ],
              "answer": "(5, 3)",
              "hint": "A solution to a linear system lies on every line in the system.",
              "steps": [
                "A solution to a linear system lies on every line in the system.",
                "Adding yields 2x = 10, then y = 3."
              ],
              "id": "algebra2.2.1q0",
              "topic": [
                1,
                0
              ]
            },
            {
              "type": "order",
              "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Solve 2x + y = 11 and x − y = 1.",
              "options": [
                "Add the equations to eliminate y and obtain 3x = 12.",
                "Substitute x = 4 into x − y = 1 to get y = 3.",
                "Check 2(4) + 3 = 11 and 4 − 3 = 1."
              ],
              "answer": [
                "Add the equations to eliminate y and obtain 3x = 12.",
                "Substitute x = 4 into x − y = 1 to get y = 3.",
                "Check 2(4) + 3 = 11 and 4 − 3 = 1."
              ],
              "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
              "steps": [
                "Add the equations to eliminate y and obtain 3x = 12.",
                "Substitute x = 4 into x − y = 1 to get y = 3.",
                "Check 2(4) + 3 = 11 and 4 − 3 = 1."
              ],
              "id": "algebra2.2.1q1",
              "topic": [
                1,
                0
              ]
            },
            {
              "type": "choice",
              "prompt": "Parallel lines with different y-intercepts have how many shared points?",
              "options": [
                "Zero",
                "One",
                "Two",
                "Infinitely many"
              ],
              "answer": "Zero",
              "hint": "A solution to a linear system lies on every line in the system.",
              "steps": [
                "A solution to a linear system lies on every line in the system.",
                "Parallel distinct lines never meet."
              ],
              "id": "algebra2.2.1q2",
              "topic": [
                1,
                0
              ]
            },
            {
              "type": "choice",
              "prompt": "Solve 3x + y = 10 and x + y = 6.",
              "options": [
                "(4, 2)",
                "(2, 4)",
                "(3, 1)",
                "(1, 5)"
              ],
              "answer": "(2, 4)",
              "hint": "A solution to a linear system lies on every line in the system.",
              "steps": [
                "A solution to a linear system lies on every line in the system.",
                "Subtracting gives 2x = 4, then y = 4."
              ],
              "id": "algebra2.2.1q3",
              "topic": [
                1,
                0
              ]
            },
            {
              "type": "choice",
              "prompt": "For x ≥ 0, y ≥ 0, x + y ≤ 5, what is the maximum of x + 4y?",
              "options": [
                "5",
                "10",
                "16",
                "20"
              ],
              "answer": "20",
              "hint": "A solution to a linear system lies on every line in the system.",
              "steps": [
                "A solution to a linear system lies on every line in the system.",
                "The vertex (0, 5) gives 20, exceeding the other vertex values 0 and 5."
              ],
              "id": "algebra2.2.1q4",
              "topic": [
                1,
                0
              ]
            }
          ],
          "mathWise": {
            "id": "XOJgzW4P7T8",
            "title": "Elimination"
          }
        },
        {
          "title": "Feasible regions and optimization",
          "body": "Each linear inequality describes a half-plane. The feasible region is the overlap of all constraints. To optimize a linear objective over a bounded polygon, evaluate the objective at its vertices.",
          "example": "Maximize P = 3x + 2y when x ≥ 0, y ≥ 0, x + y ≤ 4.",
          "steps": [
            "The constraints enclose a triangle with vertices (0, 0), (4, 0), and (0, 4).",
            "Evaluate P to get 0, 12, and 8 respectively.",
            "The maximum is 12 at (4, 0)."
          ],
          "activity": {
            "kind": "match",
            "title": "Match the results",
            "prompt": "Match each prompt with its correct result.",
            "pairs": [
              {
                "label": "Which point satisfies x ≥ 1, y ≥ 0, and 2x + y ≤ 6?",
                "answer": "(2, 2)"
              },
              {
                "label": "Parallel lines with different y-intercepts have how many shared points?",
                "answer": "Zero"
              },
              {
                "label": "Solve 3x + y = 10 and x + y = 6.",
                "answer": "(2, 4)"
              }
            ],
            "hint": "Each linear inequality describes a half-plane.",
            "solution": "Read the worked example again to check the method."
          },
          "questions": [
            {
              "type": "choice",
              "prompt": "Which point satisfies x ≥ 1, y ≥ 0, and 2x + y ≤ 6?",
              "options": [
                "(0, 1)",
                "(4, 0)",
                "(2, 2)",
                "(1, −1)"
              ],
              "answer": "(2, 2)",
              "hint": "Each linear inequality describes a half-plane.",
              "steps": [
                "Each linear inequality describes a half-plane.",
                "At (2, 2), both lower bounds hold and 2(2) + 2 = 6."
              ],
              "id": "algebra2.2.2q0",
              "topic": [
                1,
                1
              ]
            },
            {
              "type": "order",
              "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Maximize P = 3x + 2y when x ≥ 0, y ≥ 0, x + y ≤ 4.",
              "options": [
                "The constraints enclose a triangle with vertices (0, 0), (4, 0), and (0, 4).",
                "Evaluate P to get 0, 12, and 8 respectively.",
                "The maximum is 12 at (4, 0)."
              ],
              "answer": [
                "The constraints enclose a triangle with vertices (0, 0), (4, 0), and (0, 4).",
                "Evaluate P to get 0, 12, and 8 respectively.",
                "The maximum is 12 at (4, 0)."
              ],
              "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
              "steps": [
                "The constraints enclose a triangle with vertices (0, 0), (4, 0), and (0, 4).",
                "Evaluate P to get 0, 12, and 8 respectively.",
                "The maximum is 12 at (4, 0)."
              ],
              "id": "algebra2.2.2q1",
              "topic": [
                1,
                1
              ]
            },
            {
              "type": "choice",
              "prompt": "Solve 3x + y = 10 and x + y = 6.",
              "options": [
                "(4, 2)",
                "(2, 4)",
                "(3, 1)",
                "(1, 5)"
              ],
              "answer": "(2, 4)",
              "hint": "Each linear inequality describes a half-plane.",
              "steps": [
                "Each linear inequality describes a half-plane.",
                "Subtracting gives 2x = 4, then y = 4."
              ],
              "id": "algebra2.2.2q2",
              "topic": [
                1,
                1
              ]
            },
            {
              "type": "choice",
              "prompt": "For x ≥ 0, y ≥ 0, x + y ≤ 5, what is the maximum of x + 4y?",
              "options": [
                "5",
                "10",
                "16",
                "20"
              ],
              "answer": "20",
              "hint": "Each linear inequality describes a half-plane.",
              "steps": [
                "Each linear inequality describes a half-plane.",
                "The vertex (0, 5) gives 20, exceeding the other vertex values 0 and 5."
              ],
              "id": "algebra2.2.2q3",
              "topic": [
                1,
                1
              ]
            },
            {
              "type": "choice",
              "prompt": "Which equation corresponds to the row [2, 0, −3 | 8] in x, y, z order?",
              "options": [
                "2x − 3y = 8",
                "2z − 3x = 8",
                "2x − 3z = 8",
                "2x + 3z = 8"
              ],
              "answer": "2x − 3z = 8",
              "hint": "Each linear inequality describes a half-plane.",
              "steps": [
                "Each linear inequality describes a half-plane.",
                "The middle coefficient is zero and the last variable has coefficient −3."
              ],
              "id": "algebra2.2.2q4",
              "topic": [
                1,
                1
              ]
            }
          ],
          "mathWise": {
            "id": "XOSnax9mYyw",
            "title": "Systems of inequalities"
          }
        },
        {
          "title": "Matrices and three-variable systems",
          "body": "An augmented matrix lists each equation’s coefficients and constant in the same variable order. Swap rows, multiply a row by a nonzero number, or add a multiple of a row to another to build a simpler equivalent system.",
          "example": "Solve x + y + z = 6, y + z = 4, and z = 1.",
          "steps": [
            "The coefficient rows are already in staircase form, so start with the last row.",
            "Substitute z = 1 into y + z = 4 to get y = 3.",
            "Use x + 3 + 1 = 6 to get x = 2."
          ],
          "activity": {
            "kind": "match",
            "title": "Match the results",
            "prompt": "Match each prompt with its correct result.",
            "pairs": [
              {
                "label": "In rows [1, 2 | 5] and [3, 7 | 18], what does row 2 minus 3 times row 1 become?",
                "answer": "[0, 1 | 3]"
              },
              {
                "label": "Parallel lines with different y-intercepts have how many shared points?",
                "answer": "Zero"
              },
              {
                "label": "Solve 3x + y = 10 and x + y = 6.",
                "answer": "(2, 4)"
              }
            ],
            "hint": "An augmented matrix lists each equation’s coefficients and constant in the same variable order.",
            "solution": "Read the worked example again to check the method."
          },
          "questions": [
            {
              "type": "choice",
              "prompt": "In rows [1, 2 | 5] and [3, 7 | 18], what does row 2 minus 3 times row 1 become?",
              "options": [
                "[0, 1 | 3]",
                "[2, 5 | 13]",
                "[0, 1 | 13]",
                "[3, 1 | 3]"
              ],
              "answer": "[0, 1 | 3]",
              "hint": "An augmented matrix lists each equation’s coefficients and constant in the same variable order.",
              "steps": [
                "An augmented matrix lists each equation’s coefficients and constant in the same variable order.",
                "Subtract entries: 3 − 3, 7 − 6, and 18 − 15."
              ],
              "id": "algebra2.2.3q0",
              "topic": [
                1,
                2
              ]
            },
            {
              "type": "order",
              "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Solve x + y + z = 6, y + z = 4, and z = 1.",
              "options": [
                "The coefficient rows are already in staircase form, so start with the last row.",
                "Substitute z = 1 into y + z = 4 to get y = 3.",
                "Use x + 3 + 1 = 6 to get x = 2."
              ],
              "answer": [
                "The coefficient rows are already in staircase form, so start with the last row.",
                "Substitute z = 1 into y + z = 4 to get y = 3.",
                "Use x + 3 + 1 = 6 to get x = 2."
              ],
              "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
              "steps": [
                "The coefficient rows are already in staircase form, so start with the last row.",
                "Substitute z = 1 into y + z = 4 to get y = 3.",
                "Use x + 3 + 1 = 6 to get x = 2."
              ],
              "id": "algebra2.2.3q1",
              "topic": [
                1,
                2
              ]
            },
            {
              "type": "choice",
              "prompt": "For x ≥ 0, y ≥ 0, x + y ≤ 5, what is the maximum of x + 4y?",
              "options": [
                "5",
                "10",
                "16",
                "20"
              ],
              "answer": "20",
              "hint": "An augmented matrix lists each equation’s coefficients and constant in the same variable order.",
              "steps": [
                "An augmented matrix lists each equation’s coefficients and constant in the same variable order.",
                "The vertex (0, 5) gives 20, exceeding the other vertex values 0 and 5."
              ],
              "id": "algebra2.2.3q2",
              "topic": [
                1,
                2
              ]
            },
            {
              "type": "choice",
              "prompt": "Which equation corresponds to the row [2, 0, −3 | 8] in x, y, z order?",
              "options": [
                "2x − 3y = 8",
                "2z − 3x = 8",
                "2x − 3z = 8",
                "2x + 3z = 8"
              ],
              "answer": "2x − 3z = 8",
              "hint": "An augmented matrix lists each equation’s coefficients and constant in the same variable order.",
              "steps": [
                "An augmented matrix lists each equation’s coefficients and constant in the same variable order.",
                "The middle coefficient is zero and the last variable has coefficient −3."
              ],
              "id": "algebra2.2.3q3",
              "topic": [
                1,
                2
              ]
            },
            {
              "type": "choice",
              "prompt": "Where does y = x² intersect y = 9?",
              "options": [
                "(9, 3) only",
                "(−3, 9) and (3, 9)",
                "(0, 9) only",
                "(−9, 3) and (9, 3)"
              ],
              "answer": "(−3, 9) and (3, 9)",
              "hint": "An augmented matrix lists each equation’s coefficients and constant in the same variable order.",
              "steps": [
                "An augmented matrix lists each equation’s coefficients and constant in the same variable order.",
                "x² = 9 gives x = ±3; both outputs equal 9."
              ],
              "id": "algebra2.2.3q4",
              "topic": [
                1,
                2
              ]
            }
          ]
        },
        {
          "title": "Linear and nonlinear intersections",
          "body": "A nonlinear system can have several isolated real solutions. Substitute one rule into the other, solve for one coordinate, and use the original equations to find and verify its partner.",
          "example": "Find the intersections of y = x² and y = x + 2.",
          "steps": [
            "Set the two outputs equal to obtain x² − x − 2 = 0.",
            "Factor as (x − 2)(x + 1) = 0, giving x = 2 or −1.",
            "The shared points are (2, 4) and (−1, 1)."
          ],
          "activity": {
            "kind": "match",
            "title": "Match the results",
            "prompt": "Match each prompt with its correct result.",
            "pairs": [
              {
                "label": "How many real intersections do y = x² + 1 and y = 0 have?",
                "answer": "Zero"
              },
              {
                "label": "Parallel lines with different y-intercepts have how many shared points?",
                "answer": "Zero"
              },
              {
                "label": "Solve 3x + y = 10 and x + y = 6.",
                "answer": "(2, 4)"
              }
            ],
            "hint": "A nonlinear system can have several isolated real solutions.",
            "solution": "Read the worked example again to check the method."
          },
          "questions": [
            {
              "type": "choice",
              "prompt": "How many real intersections do y = x² + 1 and y = 0 have?",
              "options": [
                "Two",
                "One",
                "Infinitely many",
                "Zero"
              ],
              "answer": "Zero",
              "hint": "A nonlinear system can have several isolated real solutions.",
              "steps": [
                "A nonlinear system can have several isolated real solutions.",
                "For real x, x² + 1 is always positive."
              ],
              "id": "algebra2.2.4q0",
              "topic": [
                1,
                3
              ]
            },
            {
              "type": "order",
              "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Find the intersections of y = x² and y = x + 2.",
              "options": [
                "Set the two outputs equal to obtain x² − x − 2 = 0.",
                "Factor as (x − 2)(x + 1) = 0, giving x = 2 or −1.",
                "The shared points are (2, 4) and (−1, 1)."
              ],
              "answer": [
                "Set the two outputs equal to obtain x² − x − 2 = 0.",
                "Factor as (x − 2)(x + 1) = 0, giving x = 2 or −1.",
                "The shared points are (2, 4) and (−1, 1)."
              ],
              "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
              "steps": [
                "Set the two outputs equal to obtain x² − x − 2 = 0.",
                "Factor as (x − 2)(x + 1) = 0, giving x = 2 or −1.",
                "The shared points are (2, 4) and (−1, 1)."
              ],
              "id": "algebra2.2.4q1",
              "topic": [
                1,
                3
              ]
            },
            {
              "type": "choice",
              "prompt": "Which equation corresponds to the row [2, 0, −3 | 8] in x, y, z order?",
              "options": [
                "2x − 3y = 8",
                "2z − 3x = 8",
                "2x − 3z = 8",
                "2x + 3z = 8"
              ],
              "answer": "2x − 3z = 8",
              "hint": "A nonlinear system can have several isolated real solutions.",
              "steps": [
                "A nonlinear system can have several isolated real solutions.",
                "The middle coefficient is zero and the last variable has coefficient −3."
              ],
              "id": "algebra2.2.4q2",
              "topic": [
                1,
                3
              ]
            },
            {
              "type": "choice",
              "prompt": "Where does y = x² intersect y = 9?",
              "options": [
                "(9, 3) only",
                "(−3, 9) and (3, 9)",
                "(0, 9) only",
                "(−9, 3) and (9, 3)"
              ],
              "answer": "(−3, 9) and (3, 9)",
              "hint": "A nonlinear system can have several isolated real solutions.",
              "steps": [
                "A nonlinear system can have several isolated real solutions.",
                "x² = 9 gives x = ±3; both outputs equal 9."
              ],
              "id": "algebra2.2.4q3",
              "topic": [
                1,
                3
              ]
            },
            {
              "type": "choice",
              "prompt": "Parallel lines with different y-intercepts have how many shared points?",
              "options": [
                "Zero",
                "One",
                "Two",
                "Infinitely many"
              ],
              "answer": "Zero",
              "hint": "A nonlinear system can have several isolated real solutions.",
              "steps": [
                "A nonlinear system can have several isolated real solutions.",
                "Parallel distinct lines never meet."
              ],
              "id": "algebra2.2.4q4",
              "topic": [
                1,
                3
              ]
            }
          ]
        }
      ],
      "practiceTest": {
        "count": 12,
        "questions": [
          {
            "type": "choice",
            "prompt": "Solve x + y = 8 and x − y = 2.",
            "options": [
              "(3, 5)",
              "(5, 3)",
              "(6, 2)",
              "(4, 4)"
            ],
            "answer": "(5, 3)",
            "hint": "A solution to a linear system lies on every line in the system.",
            "steps": [
              "A solution to a linear system lies on every line in the system.",
              "Adding yields 2x = 10, then y = 3."
            ],
            "id": "algebra2.2.1p0",
            "topic": [
              1,
              0
            ]
          },
          {
            "type": "order",
            "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Solve 2x + y = 11 and x − y = 1.",
            "options": [
              "Add the equations to eliminate y and obtain 3x = 12.",
              "Substitute x = 4 into x − y = 1 to get y = 3.",
              "Check 2(4) + 3 = 11 and 4 − 3 = 1."
            ],
            "answer": [
              "Add the equations to eliminate y and obtain 3x = 12.",
              "Substitute x = 4 into x − y = 1 to get y = 3.",
              "Check 2(4) + 3 = 11 and 4 − 3 = 1."
            ],
            "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
            "steps": [
              "Add the equations to eliminate y and obtain 3x = 12.",
              "Substitute x = 4 into x − y = 1 to get y = 3.",
              "Check 2(4) + 3 = 11 and 4 − 3 = 1."
            ],
            "id": "algebra2.2.1p1",
            "topic": [
              1,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "Parallel lines with different y-intercepts have how many shared points?",
            "options": [
              "Zero",
              "One",
              "Two",
              "Infinitely many"
            ],
            "answer": "Zero",
            "hint": "A solution to a linear system lies on every line in the system.",
            "steps": [
              "A solution to a linear system lies on every line in the system.",
              "Parallel distinct lines never meet."
            ],
            "id": "algebra2.2.1p2",
            "topic": [
              1,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "Solve 3x + y = 10 and x + y = 6.",
            "options": [
              "(4, 2)",
              "(2, 4)",
              "(3, 1)",
              "(1, 5)"
            ],
            "answer": "(2, 4)",
            "hint": "A solution to a linear system lies on every line in the system.",
            "steps": [
              "A solution to a linear system lies on every line in the system.",
              "Subtracting gives 2x = 4, then y = 4."
            ],
            "id": "algebra2.2.1p3",
            "topic": [
              1,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "For x ≥ 0, y ≥ 0, x + y ≤ 5, what is the maximum of x + 4y?",
            "options": [
              "5",
              "10",
              "16",
              "20"
            ],
            "answer": "20",
            "hint": "A solution to a linear system lies on every line in the system.",
            "steps": [
              "A solution to a linear system lies on every line in the system.",
              "The vertex (0, 5) gives 20, exceeding the other vertex values 0 and 5."
            ],
            "id": "algebra2.2.1p4",
            "topic": [
              1,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "Which point satisfies x ≥ 1, y ≥ 0, and 2x + y ≤ 6?",
            "options": [
              "(0, 1)",
              "(4, 0)",
              "(2, 2)",
              "(1, −1)"
            ],
            "answer": "(2, 2)",
            "hint": "Each linear inequality describes a half-plane.",
            "steps": [
              "Each linear inequality describes a half-plane.",
              "At (2, 2), both lower bounds hold and 2(2) + 2 = 6."
            ],
            "id": "algebra2.2.2p0",
            "topic": [
              1,
              1
            ]
          },
          {
            "type": "order",
            "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Maximize P = 3x + 2y when x ≥ 0, y ≥ 0, x + y ≤ 4.",
            "options": [
              "The constraints enclose a triangle with vertices (0, 0), (4, 0), and (0, 4).",
              "Evaluate P to get 0, 12, and 8 respectively.",
              "The maximum is 12 at (4, 0)."
            ],
            "answer": [
              "The constraints enclose a triangle with vertices (0, 0), (4, 0), and (0, 4).",
              "Evaluate P to get 0, 12, and 8 respectively.",
              "The maximum is 12 at (4, 0)."
            ],
            "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
            "steps": [
              "The constraints enclose a triangle with vertices (0, 0), (4, 0), and (0, 4).",
              "Evaluate P to get 0, 12, and 8 respectively.",
              "The maximum is 12 at (4, 0)."
            ],
            "id": "algebra2.2.2p1",
            "topic": [
              1,
              1
            ]
          },
          {
            "type": "choice",
            "prompt": "Which equation corresponds to the row [2, 0, −3 | 8] in x, y, z order?",
            "options": [
              "2x − 3y = 8",
              "2z − 3x = 8",
              "2x − 3z = 8",
              "2x + 3z = 8"
            ],
            "answer": "2x − 3z = 8",
            "hint": "Each linear inequality describes a half-plane.",
            "steps": [
              "Each linear inequality describes a half-plane.",
              "The middle coefficient is zero and the last variable has coefficient −3."
            ],
            "id": "algebra2.2.2p4",
            "topic": [
              1,
              1
            ]
          },
          {
            "type": "choice",
            "prompt": "In rows [1, 2 | 5] and [3, 7 | 18], what does row 2 minus 3 times row 1 become?",
            "options": [
              "[0, 1 | 3]",
              "[2, 5 | 13]",
              "[0, 1 | 13]",
              "[3, 1 | 3]"
            ],
            "answer": "[0, 1 | 3]",
            "hint": "An augmented matrix lists each equation’s coefficients and constant in the same variable order.",
            "steps": [
              "An augmented matrix lists each equation’s coefficients and constant in the same variable order.",
              "Subtract entries: 3 − 3, 7 − 6, and 18 − 15."
            ],
            "id": "algebra2.2.3p0",
            "topic": [
              1,
              2
            ]
          },
          {
            "type": "order",
            "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Solve x + y + z = 6, y + z = 4, and z = 1.",
            "options": [
              "The coefficient rows are already in staircase form, so start with the last row.",
              "Substitute z = 1 into y + z = 4 to get y = 3.",
              "Use x + 3 + 1 = 6 to get x = 2."
            ],
            "answer": [
              "The coefficient rows are already in staircase form, so start with the last row.",
              "Substitute z = 1 into y + z = 4 to get y = 3.",
              "Use x + 3 + 1 = 6 to get x = 2."
            ],
            "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
            "steps": [
              "The coefficient rows are already in staircase form, so start with the last row.",
              "Substitute z = 1 into y + z = 4 to get y = 3.",
              "Use x + 3 + 1 = 6 to get x = 2."
            ],
            "id": "algebra2.2.3p1",
            "topic": [
              1,
              2
            ]
          },
          {
            "type": "choice",
            "prompt": "Where does y = x² intersect y = 9?",
            "options": [
              "(9, 3) only",
              "(−3, 9) and (3, 9)",
              "(0, 9) only",
              "(−9, 3) and (9, 3)"
            ],
            "answer": "(−3, 9) and (3, 9)",
            "hint": "An augmented matrix lists each equation’s coefficients and constant in the same variable order.",
            "steps": [
              "An augmented matrix lists each equation’s coefficients and constant in the same variable order.",
              "x² = 9 gives x = ±3; both outputs equal 9."
            ],
            "id": "algebra2.2.3p4",
            "topic": [
              1,
              2
            ]
          },
          {
            "type": "choice",
            "prompt": "How many real intersections do y = x² + 1 and y = 0 have?",
            "options": [
              "Two",
              "One",
              "Infinitely many",
              "Zero"
            ],
            "answer": "Zero",
            "hint": "A nonlinear system can have several isolated real solutions.",
            "steps": [
              "A nonlinear system can have several isolated real solutions.",
              "For real x, x² + 1 is always positive."
            ],
            "id": "algebra2.2.4p0",
            "topic": [
              1,
              3
            ]
          },
          {
            "type": "order",
            "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Find the intersections of y = x² and y = x + 2.",
            "options": [
              "Set the two outputs equal to obtain x² − x − 2 = 0.",
              "Factor as (x − 2)(x + 1) = 0, giving x = 2 or −1.",
              "The shared points are (2, 4) and (−1, 1)."
            ],
            "answer": [
              "Set the two outputs equal to obtain x² − x − 2 = 0.",
              "Factor as (x − 2)(x + 1) = 0, giving x = 2 or −1.",
              "The shared points are (2, 4) and (−1, 1)."
            ],
            "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
            "steps": [
              "Set the two outputs equal to obtain x² − x − 2 = 0.",
              "Factor as (x − 2)(x + 1) = 0, giving x = 2 or −1.",
              "The shared points are (2, 4) and (−1, 1)."
            ],
            "id": "algebra2.2.4p1",
            "topic": [
              1,
              3
            ]
          },
          {
            "type": "numeric",
            "prompt": "The rows of a two-equation augmented matrix are [1, 1 ‖ 8] and [2, 3 ‖ 21]. What is the new coefficient of the second variable in row 2?",
            "answer": 1,
            "hint": "Replace the second row by itself minus twice the first row. Then solve by back substitution.",
            "steps": [
              "Replace the second row by itself minus twice the first row. Then solve by back substitution.",
              "Calculate 3 − 2 × 1."
            ],
            "id": "algebra2.1.pextra0.0.0",
            "topic": [
              1,
              2
            ]
          },
          {
            "type": "numeric",
            "prompt": "The rows of a two-equation augmented matrix are [1, 1 ‖ 8] and [2, 3 ‖ 21]. What is the value of the second variable?",
            "answer": 5,
            "hint": "Replace the second row by itself minus twice the first row. Then solve by back substitution.",
            "steps": [
              "Replace the second row by itself minus twice the first row. Then solve by back substitution.",
              "Subtract 2(8) from 21."
            ],
            "id": "algebra2.1.pextra0.0.1",
            "topic": [
              1,
              2
            ]
          },
          {
            "type": "numeric",
            "prompt": "The rows of a two-equation augmented matrix are [1, 1 ‖ 8] and [2, 3 ‖ 21]. What is the value of the first variable?",
            "answer": 3,
            "hint": "Replace the second row by itself minus twice the first row. Then solve by back substitution.",
            "steps": [
              "Replace the second row by itself minus twice the first row. Then solve by back substitution.",
              "Subtract 5 from the right side of the first row."
            ],
            "id": "algebra2.1.pextra0.0.2",
            "topic": [
              1,
              2
            ]
          },
          {
            "type": "numeric",
            "prompt": "The rows of a two-equation augmented matrix are [1, 1 ‖ 12] and [2, 3 ‖ 31]. What is the new coefficient of the second variable in row 2?",
            "answer": 1,
            "hint": "Replace the second row by itself minus twice the first row. Then solve by back substitution.",
            "steps": [
              "Replace the second row by itself minus twice the first row. Then solve by back substitution.",
              "Calculate 3 − 2 × 1."
            ],
            "id": "algebra2.1.pextra0.1.0",
            "topic": [
              1,
              2
            ]
          },
          {
            "type": "numeric",
            "prompt": "The rows of a two-equation augmented matrix are [1, 1 ‖ 12] and [2, 3 ‖ 31]. What is the value of the second variable?",
            "answer": 7,
            "hint": "Replace the second row by itself minus twice the first row. Then solve by back substitution.",
            "steps": [
              "Replace the second row by itself minus twice the first row. Then solve by back substitution.",
              "Subtract 2(12) from 31."
            ],
            "id": "algebra2.1.pextra0.1.1",
            "topic": [
              1,
              2
            ]
          },
          {
            "type": "numeric",
            "prompt": "The rows of a two-equation augmented matrix are [1, 1 ‖ 12] and [2, 3 ‖ 31]. What is the value of the first variable?",
            "answer": 5,
            "hint": "Replace the second row by itself minus twice the first row. Then solve by back substitution.",
            "steps": [
              "Replace the second row by itself minus twice the first row. Then solve by back substitution.",
              "Subtract 7 from the right side of the first row."
            ],
            "id": "algebra2.1.pextra0.1.2",
            "topic": [
              1,
              2
            ]
          }
        ]
      },
      "unitExam": {
        "count": 16,
        "questions": [
          {
            "type": "choice",
            "prompt": "Solve x + y = 8 and x − y = 2.",
            "options": [
              "(3, 5)",
              "(5, 3)",
              "(6, 2)",
              "(4, 4)"
            ],
            "answer": "(5, 3)",
            "hint": "A solution to a linear system lies on every line in the system.",
            "steps": [
              "A solution to a linear system lies on every line in the system.",
              "Adding yields 2x = 10, then y = 3."
            ],
            "id": "algebra2.2.1e0",
            "topic": [
              1,
              0
            ]
          },
          {
            "type": "order",
            "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Solve 2x + y = 11 and x − y = 1.",
            "options": [
              "Add the equations to eliminate y and obtain 3x = 12.",
              "Substitute x = 4 into x − y = 1 to get y = 3.",
              "Check 2(4) + 3 = 11 and 4 − 3 = 1."
            ],
            "answer": [
              "Add the equations to eliminate y and obtain 3x = 12.",
              "Substitute x = 4 into x − y = 1 to get y = 3.",
              "Check 2(4) + 3 = 11 and 4 − 3 = 1."
            ],
            "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
            "steps": [
              "Add the equations to eliminate y and obtain 3x = 12.",
              "Substitute x = 4 into x − y = 1 to get y = 3.",
              "Check 2(4) + 3 = 11 and 4 − 3 = 1."
            ],
            "id": "algebra2.2.1e1",
            "topic": [
              1,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "Parallel lines with different y-intercepts have how many shared points?",
            "options": [
              "Zero",
              "One",
              "Two",
              "Infinitely many"
            ],
            "answer": "Zero",
            "hint": "A solution to a linear system lies on every line in the system.",
            "steps": [
              "A solution to a linear system lies on every line in the system.",
              "Parallel distinct lines never meet."
            ],
            "id": "algebra2.2.1e2",
            "topic": [
              1,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "Solve 3x + y = 10 and x + y = 6.",
            "options": [
              "(4, 2)",
              "(2, 4)",
              "(3, 1)",
              "(1, 5)"
            ],
            "answer": "(2, 4)",
            "hint": "A solution to a linear system lies on every line in the system.",
            "steps": [
              "A solution to a linear system lies on every line in the system.",
              "Subtracting gives 2x = 4, then y = 4."
            ],
            "id": "algebra2.2.1e3",
            "topic": [
              1,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "For x ≥ 0, y ≥ 0, x + y ≤ 5, what is the maximum of x + 4y?",
            "options": [
              "5",
              "10",
              "16",
              "20"
            ],
            "answer": "20",
            "hint": "A solution to a linear system lies on every line in the system.",
            "steps": [
              "A solution to a linear system lies on every line in the system.",
              "The vertex (0, 5) gives 20, exceeding the other vertex values 0 and 5."
            ],
            "id": "algebra2.2.1e4",
            "topic": [
              1,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "Which point satisfies x ≥ 1, y ≥ 0, and 2x + y ≤ 6?",
            "options": [
              "(0, 1)",
              "(4, 0)",
              "(2, 2)",
              "(1, −1)"
            ],
            "answer": "(2, 2)",
            "hint": "Each linear inequality describes a half-plane.",
            "steps": [
              "Each linear inequality describes a half-plane.",
              "At (2, 2), both lower bounds hold and 2(2) + 2 = 6."
            ],
            "id": "algebra2.2.2e0",
            "topic": [
              1,
              1
            ]
          },
          {
            "type": "order",
            "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Maximize P = 3x + 2y when x ≥ 0, y ≥ 0, x + y ≤ 4.",
            "options": [
              "The constraints enclose a triangle with vertices (0, 0), (4, 0), and (0, 4).",
              "Evaluate P to get 0, 12, and 8 respectively.",
              "The maximum is 12 at (4, 0)."
            ],
            "answer": [
              "The constraints enclose a triangle with vertices (0, 0), (4, 0), and (0, 4).",
              "Evaluate P to get 0, 12, and 8 respectively.",
              "The maximum is 12 at (4, 0)."
            ],
            "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
            "steps": [
              "The constraints enclose a triangle with vertices (0, 0), (4, 0), and (0, 4).",
              "Evaluate P to get 0, 12, and 8 respectively.",
              "The maximum is 12 at (4, 0)."
            ],
            "id": "algebra2.2.2e1",
            "topic": [
              1,
              1
            ]
          },
          {
            "type": "choice",
            "prompt": "Which equation corresponds to the row [2, 0, −3 | 8] in x, y, z order?",
            "options": [
              "2x − 3y = 8",
              "2z − 3x = 8",
              "2x − 3z = 8",
              "2x + 3z = 8"
            ],
            "answer": "2x − 3z = 8",
            "hint": "Each linear inequality describes a half-plane.",
            "steps": [
              "Each linear inequality describes a half-plane.",
              "The middle coefficient is zero and the last variable has coefficient −3."
            ],
            "id": "algebra2.2.2e4",
            "topic": [
              1,
              1
            ]
          },
          {
            "type": "choice",
            "prompt": "In rows [1, 2 | 5] and [3, 7 | 18], what does row 2 minus 3 times row 1 become?",
            "options": [
              "[0, 1 | 3]",
              "[2, 5 | 13]",
              "[0, 1 | 13]",
              "[3, 1 | 3]"
            ],
            "answer": "[0, 1 | 3]",
            "hint": "An augmented matrix lists each equation’s coefficients and constant in the same variable order.",
            "steps": [
              "An augmented matrix lists each equation’s coefficients and constant in the same variable order.",
              "Subtract entries: 3 − 3, 7 − 6, and 18 − 15."
            ],
            "id": "algebra2.2.3e0",
            "topic": [
              1,
              2
            ]
          },
          {
            "type": "order",
            "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Solve x + y + z = 6, y + z = 4, and z = 1.",
            "options": [
              "The coefficient rows are already in staircase form, so start with the last row.",
              "Substitute z = 1 into y + z = 4 to get y = 3.",
              "Use x + 3 + 1 = 6 to get x = 2."
            ],
            "answer": [
              "The coefficient rows are already in staircase form, so start with the last row.",
              "Substitute z = 1 into y + z = 4 to get y = 3.",
              "Use x + 3 + 1 = 6 to get x = 2."
            ],
            "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
            "steps": [
              "The coefficient rows are already in staircase form, so start with the last row.",
              "Substitute z = 1 into y + z = 4 to get y = 3.",
              "Use x + 3 + 1 = 6 to get x = 2."
            ],
            "id": "algebra2.2.3e1",
            "topic": [
              1,
              2
            ]
          },
          {
            "type": "choice",
            "prompt": "Where does y = x² intersect y = 9?",
            "options": [
              "(9, 3) only",
              "(−3, 9) and (3, 9)",
              "(0, 9) only",
              "(−9, 3) and (9, 3)"
            ],
            "answer": "(−3, 9) and (3, 9)",
            "hint": "An augmented matrix lists each equation’s coefficients and constant in the same variable order.",
            "steps": [
              "An augmented matrix lists each equation’s coefficients and constant in the same variable order.",
              "x² = 9 gives x = ±3; both outputs equal 9."
            ],
            "id": "algebra2.2.3e4",
            "topic": [
              1,
              2
            ]
          },
          {
            "type": "choice",
            "prompt": "How many real intersections do y = x² + 1 and y = 0 have?",
            "options": [
              "Two",
              "One",
              "Infinitely many",
              "Zero"
            ],
            "answer": "Zero",
            "hint": "A nonlinear system can have several isolated real solutions.",
            "steps": [
              "A nonlinear system can have several isolated real solutions.",
              "For real x, x² + 1 is always positive."
            ],
            "id": "algebra2.2.4e0",
            "topic": [
              1,
              3
            ]
          },
          {
            "type": "order",
            "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Find the intersections of y = x² and y = x + 2.",
            "options": [
              "Set the two outputs equal to obtain x² − x − 2 = 0.",
              "Factor as (x − 2)(x + 1) = 0, giving x = 2 or −1.",
              "The shared points are (2, 4) and (−1, 1)."
            ],
            "answer": [
              "Set the two outputs equal to obtain x² − x − 2 = 0.",
              "Factor as (x − 2)(x + 1) = 0, giving x = 2 or −1.",
              "The shared points are (2, 4) and (−1, 1)."
            ],
            "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
            "steps": [
              "Set the two outputs equal to obtain x² − x − 2 = 0.",
              "Factor as (x − 2)(x + 1) = 0, giving x = 2 or −1.",
              "The shared points are (2, 4) and (−1, 1)."
            ],
            "id": "algebra2.2.4e1",
            "topic": [
              1,
              3
            ]
          },
          {
            "type": "choice",
            "prompt": "Solve x + y = 8 and x − y = 2.",
            "options": [
              "(3, 5)",
              "(5, 3)",
              "(6, 2)",
              "(4, 4)"
            ],
            "answer": "(5, 3)",
            "hint": "A solution to a linear system lies on every line in the system.",
            "steps": [
              "A solution to a linear system lies on every line in the system.",
              "Adding yields 2x = 10, then y = 3."
            ],
            "id": "algebra2.1.er0.0",
            "topic": [
              1,
              0
            ]
          },
          {
            "type": "order",
            "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Solve 2x + y = 11 and x − y = 1.",
            "options": [
              "Add the equations to eliminate y and obtain 3x = 12.",
              "Substitute x = 4 into x − y = 1 to get y = 3.",
              "Check 2(4) + 3 = 11 and 4 − 3 = 1."
            ],
            "answer": [
              "Add the equations to eliminate y and obtain 3x = 12.",
              "Substitute x = 4 into x − y = 1 to get y = 3.",
              "Check 2(4) + 3 = 11 and 4 − 3 = 1."
            ],
            "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
            "steps": [
              "Add the equations to eliminate y and obtain 3x = 12.",
              "Substitute x = 4 into x − y = 1 to get y = 3.",
              "Check 2(4) + 3 = 11 and 4 − 3 = 1."
            ],
            "id": "algebra2.1.er0.1",
            "topic": [
              1,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "Parallel lines with different y-intercepts have how many shared points?",
            "options": [
              "Zero",
              "One",
              "Two",
              "Infinitely many"
            ],
            "answer": "Zero",
            "hint": "A solution to a linear system lies on every line in the system.",
            "steps": [
              "A solution to a linear system lies on every line in the system.",
              "Parallel distinct lines never meet."
            ],
            "id": "algebra2.1.er0.2",
            "topic": [
              1,
              0
            ]
          },
          {
            "type": "numeric",
            "prompt": "The rows of a two-equation augmented matrix are [1, 1 ‖ 16] and [2, 3 ‖ 41]. What is the new coefficient of the second variable in row 2?",
            "answer": 1,
            "hint": "Replace the second row by itself minus twice the first row. Then solve by back substitution.",
            "steps": [
              "Replace the second row by itself minus twice the first row. Then solve by back substitution.",
              "Calculate 3 − 2 × 1."
            ],
            "id": "algebra2.1.eextra0.0.0",
            "topic": [
              1,
              2
            ]
          },
          {
            "type": "numeric",
            "prompt": "The rows of a two-equation augmented matrix are [1, 1 ‖ 16] and [2, 3 ‖ 41]. What is the value of the second variable?",
            "answer": 9,
            "hint": "Replace the second row by itself minus twice the first row. Then solve by back substitution.",
            "steps": [
              "Replace the second row by itself minus twice the first row. Then solve by back substitution.",
              "Subtract 2(16) from 41."
            ],
            "id": "algebra2.1.eextra0.0.1",
            "topic": [
              1,
              2
            ]
          },
          {
            "type": "numeric",
            "prompt": "The rows of a two-equation augmented matrix are [1, 1 ‖ 16] and [2, 3 ‖ 41]. What is the value of the first variable?",
            "answer": 7,
            "hint": "Replace the second row by itself minus twice the first row. Then solve by back substitution.",
            "steps": [
              "Replace the second row by itself minus twice the first row. Then solve by back substitution.",
              "Subtract 9 from the right side of the first row."
            ],
            "id": "algebra2.1.eextra0.0.2",
            "topic": [
              1,
              2
            ]
          },
          {
            "type": "numeric",
            "prompt": "The rows of a two-equation augmented matrix are [1, 1 ‖ 20] and [2, 3 ‖ 51]. What is the new coefficient of the second variable in row 2?",
            "answer": 1,
            "hint": "Replace the second row by itself minus twice the first row. Then solve by back substitution.",
            "steps": [
              "Replace the second row by itself minus twice the first row. Then solve by back substitution.",
              "Calculate 3 − 2 × 1."
            ],
            "id": "algebra2.1.eextra0.1.0",
            "topic": [
              1,
              2
            ]
          },
          {
            "type": "numeric",
            "prompt": "The rows of a two-equation augmented matrix are [1, 1 ‖ 20] and [2, 3 ‖ 51]. What is the value of the second variable?",
            "answer": 11,
            "hint": "Replace the second row by itself minus twice the first row. Then solve by back substitution.",
            "steps": [
              "Replace the second row by itself minus twice the first row. Then solve by back substitution.",
              "Subtract 2(20) from 51."
            ],
            "id": "algebra2.1.eextra0.1.1",
            "topic": [
              1,
              2
            ]
          },
          {
            "type": "numeric",
            "prompt": "The rows of a two-equation augmented matrix are [1, 1 ‖ 20] and [2, 3 ‖ 51]. What is the value of the first variable?",
            "answer": 9,
            "hint": "Replace the second row by itself minus twice the first row. Then solve by back substitution.",
            "steps": [
              "Replace the second row by itself minus twice the first row. Then solve by back substitution.",
              "Subtract 11 from the right side of the first row."
            ],
            "id": "algebra2.1.eextra0.1.2",
            "topic": [
              1,
              2
            ]
          }
        ]
      }
    },
    {
      "title": "Quadratics and complex numbers",
      "summary": "Connect quadratic forms to graphs and solve equations throughout the complex number system.",
      "lessons": [
        {
          "title": "Factoring and quadratic structure",
          "body": "Factored form shows the zeros of a quadratic. The zero-product property lets you set each factor equal to zero once the product itself equals zero. The axis of symmetry lies halfway between the real roots.",
          "example": "Find the zeros and axis of y = 2x² − 8x − 10.",
          "steps": [
            "Factor out 2 and find a factor pair for −5 that sums to −4.",
            "Write y = 2(x − 5)(x + 1). The zeros are 5 and −1.",
            "Their midpoint gives the axis x = 2."
          ],
          "activity": {
            "kind": "match",
            "title": "Match the results",
            "prompt": "Match each prompt with its correct result.",
            "pairs": [
              {
                "label": "What are the zeros of x² + x − 12?",
                "answer": "−4 and 3"
              },
              {
                "label": "What is the vertex of y = −2(x − 5)² + 8?",
                "answer": "(5, 8)"
              },
              {
                "label": "Which factorization equals 3x² − 12?",
                "answer": "3(x − 2)(x + 2)"
              }
            ],
            "hint": "Factored form shows the zeros of a quadratic.",
            "solution": "Read the worked example again to check the method."
          },
          "questions": [
            {
              "type": "choice",
              "prompt": "What are the zeros of x² + x − 12?",
              "options": [
                "−4 and 3",
                "4 and −3",
                "−6 and 2",
                "−4 and −3"
              ],
              "answer": "−4 and 3",
              "hint": "Factored form shows the zeros of a quadratic.",
              "steps": [
                "Factored form shows the zeros of a quadratic.",
                "(x + 4)(x − 3) vanishes at −4 and 3."
              ],
              "id": "algebra2.3.1q0",
              "topic": [
                2,
                0
              ]
            },
            {
              "type": "order",
              "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Find the zeros and axis of y = 2x² − 8x − 10.",
              "options": [
                "Factor out 2 and find a factor pair for −5 that sums to −4.",
                "Write y = 2(x − 5)(x + 1). The zeros are 5 and −1.",
                "Their midpoint gives the axis x = 2."
              ],
              "answer": [
                "Factor out 2 and find a factor pair for −5 that sums to −4.",
                "Write y = 2(x − 5)(x + 1). The zeros are 5 and −1.",
                "Their midpoint gives the axis x = 2."
              ],
              "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
              "steps": [
                "Factor out 2 and find a factor pair for −5 that sums to −4.",
                "Write y = 2(x − 5)(x + 1). The zeros are 5 and −1.",
                "Their midpoint gives the axis x = 2."
              ],
              "id": "algebra2.3.1q1",
              "topic": [
                2,
                0
              ]
            },
            {
              "type": "choice",
              "prompt": "What is the vertex of y = −2(x − 5)² + 8?",
              "options": [
                "(−5, 8)",
                "(5, 8)",
                "(5, −8)",
                "(−2, 5)"
              ],
              "answer": "(5, 8)",
              "hint": "Factored form shows the zeros of a quadratic.",
              "steps": [
                "Factored form shows the zeros of a quadratic.",
                "At x = 5, the squared distance is zero and y reaches 8."
              ],
              "id": "algebra2.3.1q2",
              "topic": [
                2,
                0
              ]
            },
            {
              "type": "choice",
              "prompt": "Which factorization equals 3x² − 12?",
              "options": [
                "3(x − 2)²",
                "(3x − 2)(x + 2)",
                "3(x − 2)(x + 2)",
                "3(x − 4)(x + 4)"
              ],
              "answer": "3(x − 2)(x + 2)",
              "hint": "Factored form shows the zeros of a quadratic.",
              "steps": [
                "Factored form shows the zeros of a quadratic.",
                "Factor out 3, then apply the difference of squares."
              ],
              "id": "algebra2.3.1q3",
              "topic": [
                2,
                0
              ]
            },
            {
              "type": "choice",
              "prompt": "What is the discriminant of x² + 6x + 13 = 0?",
              "options": [
                "−16",
                "16",
                "−4",
                "88"
              ],
              "answer": "−16",
              "hint": "Factored form shows the zeros of a quadratic.",
              "steps": [
                "Factored form shows the zeros of a quadratic.",
                "6² − 4(1)(13) = −16."
              ],
              "id": "algebra2.3.1q4",
              "topic": [
                2,
                0
              ]
            }
          ],
          "mathWise": {
            "id": "4TliApuTWfQ",
            "title": "Solving by factoring"
          }
        },
        {
          "title": "Completing the square",
          "body": "To build a perfect square from x² + bx, add (b/2)². In an expression, subtract the same amount to preserve its value. Vertex form reveals an extremum and the axis of symmetry.",
          "example": "Rewrite y = 2x² + 12x + 11 in vertex form.",
          "steps": [
            "Factor 2 from the first two terms to get 2(x² + 6x) + 11.",
            "Use x² + 6x = (x + 3)² − 9.",
            "Simplify to y = 2(x + 3)² − 7, with vertex (−3, −7)."
          ],
          "activity": {
            "kind": "match",
            "title": "Match the results",
            "prompt": "Match each prompt with its correct result.",
            "pairs": [
              {
                "label": "What is the minimum value of x² − 8x + 11?",
                "answer": "−5"
              },
              {
                "label": "What is the vertex of y = −2(x − 5)² + 8?",
                "answer": "(5, 8)"
              },
              {
                "label": "Which factorization equals 3x² − 12?",
                "answer": "3(x − 2)(x + 2)"
              }
            ],
            "hint": "To build a perfect square from x² + bx, add (b/2)².",
            "solution": "Read the worked example again to check the method."
          },
          "questions": [
            {
              "type": "choice",
              "prompt": "What is the minimum value of x² − 8x + 11?",
              "options": [
                "−4",
                "−5",
                "4",
                "11"
              ],
              "answer": "−5",
              "hint": "To build a perfect square from x² + bx, add (b/2)².",
              "steps": [
                "To build a perfect square from x² + bx, add (b/2)².",
                "Completing the square yields (x − 4)² − 5."
              ],
              "id": "algebra2.3.2q0",
              "topic": [
                2,
                1
              ]
            },
            {
              "type": "order",
              "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Rewrite y = 2x² + 12x + 11 in vertex form.",
              "options": [
                "Factor 2 from the first two terms to get 2(x² + 6x) + 11.",
                "Use x² + 6x = (x + 3)² − 9.",
                "Simplify to y = 2(x + 3)² − 7, with vertex (−3, −7)."
              ],
              "answer": [
                "Factor 2 from the first two terms to get 2(x² + 6x) + 11.",
                "Use x² + 6x = (x + 3)² − 9.",
                "Simplify to y = 2(x + 3)² − 7, with vertex (−3, −7)."
              ],
              "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
              "steps": [
                "Factor 2 from the first two terms to get 2(x² + 6x) + 11.",
                "Use x² + 6x = (x + 3)² − 9.",
                "Simplify to y = 2(x + 3)² − 7, with vertex (−3, −7)."
              ],
              "id": "algebra2.3.2q1",
              "topic": [
                2,
                1
              ]
            },
            {
              "type": "choice",
              "prompt": "Which factorization equals 3x² − 12?",
              "options": [
                "3(x − 2)²",
                "(3x − 2)(x + 2)",
                "3(x − 2)(x + 2)",
                "3(x − 4)(x + 4)"
              ],
              "answer": "3(x − 2)(x + 2)",
              "hint": "To build a perfect square from x² + bx, add (b/2)².",
              "steps": [
                "To build a perfect square from x² + bx, add (b/2)².",
                "Factor out 3, then apply the difference of squares."
              ],
              "id": "algebra2.3.2q2",
              "topic": [
                2,
                1
              ]
            },
            {
              "type": "choice",
              "prompt": "What is the discriminant of x² + 6x + 13 = 0?",
              "options": [
                "−16",
                "16",
                "−4",
                "88"
              ],
              "answer": "−16",
              "hint": "To build a perfect square from x² + bx, add (b/2)².",
              "steps": [
                "To build a perfect square from x² + bx, add (b/2)².",
                "6² − 4(1)(13) = −16."
              ],
              "id": "algebra2.3.2q3",
              "topic": [
                2,
                1
              ]
            },
            {
              "type": "choice",
              "prompt": "Solve x² + 4 = 0 over the complex numbers.",
              "options": [
                "±4i",
                "±2",
                "±4",
                "±2i"
              ],
              "answer": "±2i",
              "hint": "To build a perfect square from x² + bx, add (b/2)².",
              "steps": [
                "To build a perfect square from x² + bx, add (b/2)².",
                "Both 2i and −2i square to −4."
              ],
              "id": "algebra2.3.2q4",
              "topic": [
                2,
                1
              ]
            }
          ],
          "mathWise": {
            "id": "bNQY0z76M5A",
            "title": "Completing the square"
          }
        },
        {
          "title": "The quadratic formula and discriminant",
          "body": "For ax² + bx + c = 0 with a nonzero, the solutions are (−b ± √(b² − 4ac))/(2a). The discriminant separates two distinct real roots, one repeated real root, and two nonreal conjugate roots.",
          "example": "Solve 2x² + 3x − 1 = 0 exactly.",
          "steps": [
            "Use a = 2, b = 3, c = −1, including the sign of c.",
            "The discriminant is 9 − 4(2)(−1) = 17.",
            "The two solutions are (−3 + √17)/4 and (−3 − √17)/4."
          ],
          "activity": {
            "kind": "match",
            "title": "Match the results",
            "prompt": "Match each prompt with its correct result.",
            "pairs": [
              {
                "label": "How many real solutions does 4x² − 4x + 1 = 0 have?",
                "answer": "One repeated"
              },
              {
                "label": "What is the vertex of y = −2(x − 5)² + 8?",
                "answer": "(5, 8)"
              },
              {
                "label": "Which factorization equals 3x² − 12?",
                "answer": "3(x − 2)(x + 2)"
              }
            ],
            "hint": "For ax² + bx + c = 0 with a nonzero, the solutions are (−b ± √(b² − 4ac))/(2a).",
            "solution": "Read the worked example again to check the method."
          },
          "questions": [
            {
              "type": "choice",
              "prompt": "How many real solutions does 4x² − 4x + 1 = 0 have?",
              "options": [
                "Zero",
                "Two distinct",
                "One repeated",
                "Infinitely many"
              ],
              "answer": "One repeated",
              "hint": "For ax² + bx + c = 0 with a nonzero, the solutions are (−b ± √(b² − 4ac))/(2a).",
              "steps": [
                "For ax² + bx + c = 0 with a nonzero, the solutions are (−b ± √(b² − 4ac))/(2a).",
                "The discriminant is 16 − 16 = 0."
              ],
              "id": "algebra2.3.3q0",
              "topic": [
                2,
                2
              ]
            },
            {
              "type": "order",
              "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Solve 2x² + 3x − 1 = 0 exactly.",
              "options": [
                "Use a = 2, b = 3, c = −1, including the sign of c.",
                "The discriminant is 9 − 4(2)(−1) = 17.",
                "The two solutions are (−3 + √17)/4 and (−3 − √17)/4."
              ],
              "answer": [
                "Use a = 2, b = 3, c = −1, including the sign of c.",
                "The discriminant is 9 − 4(2)(−1) = 17.",
                "The two solutions are (−3 + √17)/4 and (−3 − √17)/4."
              ],
              "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
              "steps": [
                "Use a = 2, b = 3, c = −1, including the sign of c.",
                "The discriminant is 9 − 4(2)(−1) = 17.",
                "The two solutions are (−3 + √17)/4 and (−3 − √17)/4."
              ],
              "id": "algebra2.3.3q1",
              "topic": [
                2,
                2
              ]
            },
            {
              "type": "choice",
              "prompt": "What is the discriminant of x² + 6x + 13 = 0?",
              "options": [
                "−16",
                "16",
                "−4",
                "88"
              ],
              "answer": "−16",
              "hint": "For ax² + bx + c = 0 with a nonzero, the solutions are (−b ± √(b² − 4ac))/(2a).",
              "steps": [
                "For ax² + bx + c = 0 with a nonzero, the solutions are (−b ± √(b² − 4ac))/(2a).",
                "6² − 4(1)(13) = −16."
              ],
              "id": "algebra2.3.3q2",
              "topic": [
                2,
                2
              ]
            },
            {
              "type": "choice",
              "prompt": "Solve x² + 4 = 0 over the complex numbers.",
              "options": [
                "±4i",
                "±2",
                "±4",
                "±2i"
              ],
              "answer": "±2i",
              "hint": "For ax² + bx + c = 0 with a nonzero, the solutions are (−b ± √(b² − 4ac))/(2a).",
              "steps": [
                "For ax² + bx + c = 0 with a nonzero, the solutions are (−b ± √(b² − 4ac))/(2a).",
                "Both 2i and −2i square to −4."
              ],
              "id": "algebra2.3.3q3",
              "topic": [
                2,
                2
              ]
            },
            {
              "type": "choice",
              "prompt": "A ball's height is h(t) = −5(t − 3)² + 46 meters. When does it reach maximum height?",
              "options": [
                "5 seconds",
                "3 seconds",
                "46 seconds",
                "0 seconds"
              ],
              "answer": "3 seconds",
              "hint": "For ax² + bx + c = 0 with a nonzero, the solutions are (−b ± √(b² − 4ac))/(2a).",
              "steps": [
                "For ax² + bx + c = 0 with a nonzero, the solutions are (−b ± √(b² − 4ac))/(2a).",
                "The negative leading coefficient makes the vertex at t = 3 a maximum."
              ],
              "id": "algebra2.3.3q4",
              "topic": [
                2,
                2
              ]
            }
          ],
          "mathWise": {
            "id": "i7idZfS8t8w",
            "title": "Quadratic formula and discriminant"
          }
        },
        {
          "title": "Arithmetic with complex numbers",
          "body": "Write a complex number as a + bi, with i² = −1. Combine like real and imaginary terms for addition. For products use distribution and replace i² with −1. A real-coefficient polynomial’s nonreal roots occur in conjugate pairs.",
          "example": "Solve x² − 4x + 13 = 0.",
          "steps": [
            "Complete the square to get (x − 2)² = −9.",
            "A square root of −9 is 3i, so x − 2 = ±3i.",
            "The solutions are 2 + 3i and 2 − 3i."
          ],
          "activity": {
            "kind": "match",
            "title": "Match the results",
            "prompt": "Match each prompt with its correct result.",
            "pairs": [
              {
                "label": "What is (2 + i)(3 − i)?",
                "answer": "7 + i"
              },
              {
                "label": "What is the vertex of y = −2(x − 5)² + 8?",
                "answer": "(5, 8)"
              },
              {
                "label": "Which factorization equals 3x² − 12?",
                "answer": "3(x − 2)(x + 2)"
              }
            ],
            "hint": "Write a complex number as a + bi, with i² = −1.",
            "solution": "Read the worked example again to check the method."
          },
          "questions": [
            {
              "type": "choice",
              "prompt": "What is (2 + i)(3 − i)?",
              "options": [
                "5 + i",
                "7 − i",
                "6 + i",
                "7 + i"
              ],
              "answer": "7 + i",
              "hint": "Write a complex number as a + bi, with i² = −1.",
              "steps": [
                "Write a complex number as a + bi, with i² = −1.",
                "Distribute to get 6 − 2i + 3i − i² = 7 + i."
              ],
              "id": "algebra2.3.4q0",
              "topic": [
                2,
                3
              ]
            },
            {
              "type": "order",
              "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Solve x² − 4x + 13 = 0.",
              "options": [
                "Complete the square to get (x − 2)² = −9.",
                "A square root of −9 is 3i, so x − 2 = ±3i.",
                "The solutions are 2 + 3i and 2 − 3i."
              ],
              "answer": [
                "Complete the square to get (x − 2)² = −9.",
                "A square root of −9 is 3i, so x − 2 = ±3i.",
                "The solutions are 2 + 3i and 2 − 3i."
              ],
              "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
              "steps": [
                "Complete the square to get (x − 2)² = −9.",
                "A square root of −9 is 3i, so x − 2 = ±3i.",
                "The solutions are 2 + 3i and 2 − 3i."
              ],
              "id": "algebra2.3.4q1",
              "topic": [
                2,
                3
              ]
            },
            {
              "type": "choice",
              "prompt": "Solve x² + 4 = 0 over the complex numbers.",
              "options": [
                "±4i",
                "±2",
                "±4",
                "±2i"
              ],
              "answer": "±2i",
              "hint": "Write a complex number as a + bi, with i² = −1.",
              "steps": [
                "Write a complex number as a + bi, with i² = −1.",
                "Both 2i and −2i square to −4."
              ],
              "id": "algebra2.3.4q2",
              "topic": [
                2,
                3
              ]
            },
            {
              "type": "choice",
              "prompt": "A ball's height is h(t) = −5(t − 3)² + 46 meters. When does it reach maximum height?",
              "options": [
                "5 seconds",
                "3 seconds",
                "46 seconds",
                "0 seconds"
              ],
              "answer": "3 seconds",
              "hint": "Write a complex number as a + bi, with i² = −1.",
              "steps": [
                "Write a complex number as a + bi, with i² = −1.",
                "The negative leading coefficient makes the vertex at t = 3 a maximum."
              ],
              "id": "algebra2.3.4q3",
              "topic": [
                2,
                3
              ]
            },
            {
              "type": "choice",
              "prompt": "What is the vertex of y = −2(x − 5)² + 8?",
              "options": [
                "(−5, 8)",
                "(5, 8)",
                "(5, −8)",
                "(−2, 5)"
              ],
              "answer": "(5, 8)",
              "hint": "Write a complex number as a + bi, with i² = −1.",
              "steps": [
                "Write a complex number as a + bi, with i² = −1.",
                "At x = 5, the squared distance is zero and y reaches 8."
              ],
              "id": "algebra2.3.4q4",
              "topic": [
                2,
                3
              ]
            }
          ],
          "mathWise": {
            "id": "cWn6g8Qqvs4",
            "title": "Complex arithmetic and conjugates"
          }
        }
      ],
      "practiceTest": {
        "count": 12,
        "questions": [
          {
            "type": "choice",
            "prompt": "What are the zeros of x² + x − 12?",
            "options": [
              "−4 and 3",
              "4 and −3",
              "−6 and 2",
              "−4 and −3"
            ],
            "answer": "−4 and 3",
            "hint": "Factored form shows the zeros of a quadratic.",
            "steps": [
              "Factored form shows the zeros of a quadratic.",
              "(x + 4)(x − 3) vanishes at −4 and 3."
            ],
            "id": "algebra2.3.1p0",
            "topic": [
              2,
              0
            ]
          },
          {
            "type": "order",
            "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Find the zeros and axis of y = 2x² − 8x − 10.",
            "options": [
              "Factor out 2 and find a factor pair for −5 that sums to −4.",
              "Write y = 2(x − 5)(x + 1). The zeros are 5 and −1.",
              "Their midpoint gives the axis x = 2."
            ],
            "answer": [
              "Factor out 2 and find a factor pair for −5 that sums to −4.",
              "Write y = 2(x − 5)(x + 1). The zeros are 5 and −1.",
              "Their midpoint gives the axis x = 2."
            ],
            "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
            "steps": [
              "Factor out 2 and find a factor pair for −5 that sums to −4.",
              "Write y = 2(x − 5)(x + 1). The zeros are 5 and −1.",
              "Their midpoint gives the axis x = 2."
            ],
            "id": "algebra2.3.1p1",
            "topic": [
              2,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "What is the vertex of y = −2(x − 5)² + 8?",
            "options": [
              "(−5, 8)",
              "(5, 8)",
              "(5, −8)",
              "(−2, 5)"
            ],
            "answer": "(5, 8)",
            "hint": "Factored form shows the zeros of a quadratic.",
            "steps": [
              "Factored form shows the zeros of a quadratic.",
              "At x = 5, the squared distance is zero and y reaches 8."
            ],
            "id": "algebra2.3.1p2",
            "topic": [
              2,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "Which factorization equals 3x² − 12?",
            "options": [
              "3(x − 2)²",
              "(3x − 2)(x + 2)",
              "3(x − 2)(x + 2)",
              "3(x − 4)(x + 4)"
            ],
            "answer": "3(x − 2)(x + 2)",
            "hint": "Factored form shows the zeros of a quadratic.",
            "steps": [
              "Factored form shows the zeros of a quadratic.",
              "Factor out 3, then apply the difference of squares."
            ],
            "id": "algebra2.3.1p3",
            "topic": [
              2,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "What is the discriminant of x² + 6x + 13 = 0?",
            "options": [
              "−16",
              "16",
              "−4",
              "88"
            ],
            "answer": "−16",
            "hint": "Factored form shows the zeros of a quadratic.",
            "steps": [
              "Factored form shows the zeros of a quadratic.",
              "6² − 4(1)(13) = −16."
            ],
            "id": "algebra2.3.1p4",
            "topic": [
              2,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "What is the minimum value of x² − 8x + 11?",
            "options": [
              "−4",
              "−5",
              "4",
              "11"
            ],
            "answer": "−5",
            "hint": "To build a perfect square from x² + bx, add (b/2)².",
            "steps": [
              "To build a perfect square from x² + bx, add (b/2)².",
              "Completing the square yields (x − 4)² − 5."
            ],
            "id": "algebra2.3.2p0",
            "topic": [
              2,
              1
            ]
          },
          {
            "type": "order",
            "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Rewrite y = 2x² + 12x + 11 in vertex form.",
            "options": [
              "Factor 2 from the first two terms to get 2(x² + 6x) + 11.",
              "Use x² + 6x = (x + 3)² − 9.",
              "Simplify to y = 2(x + 3)² − 7, with vertex (−3, −7)."
            ],
            "answer": [
              "Factor 2 from the first two terms to get 2(x² + 6x) + 11.",
              "Use x² + 6x = (x + 3)² − 9.",
              "Simplify to y = 2(x + 3)² − 7, with vertex (−3, −7)."
            ],
            "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
            "steps": [
              "Factor 2 from the first two terms to get 2(x² + 6x) + 11.",
              "Use x² + 6x = (x + 3)² − 9.",
              "Simplify to y = 2(x + 3)² − 7, with vertex (−3, −7)."
            ],
            "id": "algebra2.3.2p1",
            "topic": [
              2,
              1
            ]
          },
          {
            "type": "choice",
            "prompt": "Solve x² + 4 = 0 over the complex numbers.",
            "options": [
              "±4i",
              "±2",
              "±4",
              "±2i"
            ],
            "answer": "±2i",
            "hint": "To build a perfect square from x² + bx, add (b/2)².",
            "steps": [
              "To build a perfect square from x² + bx, add (b/2)².",
              "Both 2i and −2i square to −4."
            ],
            "id": "algebra2.3.2p4",
            "topic": [
              2,
              1
            ]
          },
          {
            "type": "choice",
            "prompt": "How many real solutions does 4x² − 4x + 1 = 0 have?",
            "options": [
              "Zero",
              "Two distinct",
              "One repeated",
              "Infinitely many"
            ],
            "answer": "One repeated",
            "hint": "For ax² + bx + c = 0 with a nonzero, the solutions are (−b ± √(b² − 4ac))/(2a).",
            "steps": [
              "For ax² + bx + c = 0 with a nonzero, the solutions are (−b ± √(b² − 4ac))/(2a).",
              "The discriminant is 16 − 16 = 0."
            ],
            "id": "algebra2.3.3p0",
            "topic": [
              2,
              2
            ]
          },
          {
            "type": "order",
            "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Solve 2x² + 3x − 1 = 0 exactly.",
            "options": [
              "Use a = 2, b = 3, c = −1, including the sign of c.",
              "The discriminant is 9 − 4(2)(−1) = 17.",
              "The two solutions are (−3 + √17)/4 and (−3 − √17)/4."
            ],
            "answer": [
              "Use a = 2, b = 3, c = −1, including the sign of c.",
              "The discriminant is 9 − 4(2)(−1) = 17.",
              "The two solutions are (−3 + √17)/4 and (−3 − √17)/4."
            ],
            "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
            "steps": [
              "Use a = 2, b = 3, c = −1, including the sign of c.",
              "The discriminant is 9 − 4(2)(−1) = 17.",
              "The two solutions are (−3 + √17)/4 and (−3 − √17)/4."
            ],
            "id": "algebra2.3.3p1",
            "topic": [
              2,
              2
            ]
          },
          {
            "type": "choice",
            "prompt": "A ball's height is h(t) = −5(t − 3)² + 46 meters. When does it reach maximum height?",
            "options": [
              "5 seconds",
              "3 seconds",
              "46 seconds",
              "0 seconds"
            ],
            "answer": "3 seconds",
            "hint": "For ax² + bx + c = 0 with a nonzero, the solutions are (−b ± √(b² − 4ac))/(2a).",
            "steps": [
              "For ax² + bx + c = 0 with a nonzero, the solutions are (−b ± √(b² − 4ac))/(2a).",
              "The negative leading coefficient makes the vertex at t = 3 a maximum."
            ],
            "id": "algebra2.3.3p4",
            "topic": [
              2,
              2
            ]
          },
          {
            "type": "choice",
            "prompt": "What is (2 + i)(3 − i)?",
            "options": [
              "5 + i",
              "7 − i",
              "6 + i",
              "7 + i"
            ],
            "answer": "7 + i",
            "hint": "Write a complex number as a + bi, with i² = −1.",
            "steps": [
              "Write a complex number as a + bi, with i² = −1.",
              "Distribute to get 6 − 2i + 3i − i² = 7 + i."
            ],
            "id": "algebra2.3.4p0",
            "topic": [
              2,
              3
            ]
          },
          {
            "type": "order",
            "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Solve x² − 4x + 13 = 0.",
            "options": [
              "Complete the square to get (x − 2)² = −9.",
              "A square root of −9 is 3i, so x − 2 = ±3i.",
              "The solutions are 2 + 3i and 2 − 3i."
            ],
            "answer": [
              "Complete the square to get (x − 2)² = −9.",
              "A square root of −9 is 3i, so x − 2 = ±3i.",
              "The solutions are 2 + 3i and 2 − 3i."
            ],
            "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
            "steps": [
              "Complete the square to get (x − 2)² = −9.",
              "A square root of −9 is 3i, so x − 2 = ±3i.",
              "The solutions are 2 + 3i and 2 − 3i."
            ],
            "id": "algebra2.3.4p1",
            "topic": [
              2,
              3
            ]
          },
          {
            "type": "numeric",
            "prompt": "Multiply (3 + 2i)(5 − i), using i² = −1. What is the real part?",
            "answer": 17,
            "hint": "Expand all four products and replace i² with −1 before collecting real and imaginary terms.",
            "steps": [
              "Expand all four products and replace i² with −1 before collecting real and imaginary terms.",
              "The real products are 3 × 5 and −2i² = 2."
            ],
            "id": "algebra2.2.pextra0.0.0",
            "topic": [
              2,
              3
            ]
          },
          {
            "type": "numeric",
            "prompt": "Multiply (3 + 2i)(5 − i), using i² = −1. What is the coefficient of i?",
            "answer": 7,
            "hint": "Expand all four products and replace i² with −1 before collecting real and imaginary terms.",
            "steps": [
              "Expand all four products and replace i² with −1 before collecting real and imaginary terms.",
              "The cross terms give −3i + 10i."
            ],
            "id": "algebra2.2.pextra0.0.1",
            "topic": [
              2,
              3
            ]
          },
          {
            "type": "numeric",
            "prompt": "Multiply (3 + 2i)(5 − i), using i² = −1. What is the real part of the complex conjugate of the product?",
            "answer": 17,
            "hint": "Expand all four products and replace i² with −1 before collecting real and imaginary terms.",
            "steps": [
              "Expand all four products and replace i² with −1 before collecting real and imaginary terms.",
              "Conjugation changes the sign of the imaginary part only."
            ],
            "id": "algebra2.2.pextra0.0.2",
            "topic": [
              2,
              3
            ]
          },
          {
            "type": "numeric",
            "prompt": "Multiply (5 + 2i)(7 − i), using i² = −1. What is the real part?",
            "answer": 37,
            "hint": "Expand all four products and replace i² with −1 before collecting real and imaginary terms.",
            "steps": [
              "Expand all four products and replace i² with −1 before collecting real and imaginary terms.",
              "The real products are 5 × 7 and −2i² = 2."
            ],
            "id": "algebra2.2.pextra0.1.0",
            "topic": [
              2,
              3
            ]
          },
          {
            "type": "numeric",
            "prompt": "Multiply (5 + 2i)(7 − i), using i² = −1. What is the coefficient of i?",
            "answer": 9,
            "hint": "Expand all four products and replace i² with −1 before collecting real and imaginary terms.",
            "steps": [
              "Expand all four products and replace i² with −1 before collecting real and imaginary terms.",
              "The cross terms give −5i + 14i."
            ],
            "id": "algebra2.2.pextra0.1.1",
            "topic": [
              2,
              3
            ]
          },
          {
            "type": "numeric",
            "prompt": "Multiply (5 + 2i)(7 − i), using i² = −1. What is the real part of the complex conjugate of the product?",
            "answer": 37,
            "hint": "Expand all four products and replace i² with −1 before collecting real and imaginary terms.",
            "steps": [
              "Expand all four products and replace i² with −1 before collecting real and imaginary terms.",
              "Conjugation changes the sign of the imaginary part only."
            ],
            "id": "algebra2.2.pextra0.1.2",
            "topic": [
              2,
              3
            ]
          }
        ]
      },
      "unitExam": {
        "count": 16,
        "questions": [
          {
            "type": "choice",
            "prompt": "What are the zeros of x² + x − 12?",
            "options": [
              "−4 and 3",
              "4 and −3",
              "−6 and 2",
              "−4 and −3"
            ],
            "answer": "−4 and 3",
            "hint": "Factored form shows the zeros of a quadratic.",
            "steps": [
              "Factored form shows the zeros of a quadratic.",
              "(x + 4)(x − 3) vanishes at −4 and 3."
            ],
            "id": "algebra2.3.1e0",
            "topic": [
              2,
              0
            ]
          },
          {
            "type": "order",
            "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Find the zeros and axis of y = 2x² − 8x − 10.",
            "options": [
              "Factor out 2 and find a factor pair for −5 that sums to −4.",
              "Write y = 2(x − 5)(x + 1). The zeros are 5 and −1.",
              "Their midpoint gives the axis x = 2."
            ],
            "answer": [
              "Factor out 2 and find a factor pair for −5 that sums to −4.",
              "Write y = 2(x − 5)(x + 1). The zeros are 5 and −1.",
              "Their midpoint gives the axis x = 2."
            ],
            "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
            "steps": [
              "Factor out 2 and find a factor pair for −5 that sums to −4.",
              "Write y = 2(x − 5)(x + 1). The zeros are 5 and −1.",
              "Their midpoint gives the axis x = 2."
            ],
            "id": "algebra2.3.1e1",
            "topic": [
              2,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "What is the vertex of y = −2(x − 5)² + 8?",
            "options": [
              "(−5, 8)",
              "(5, 8)",
              "(5, −8)",
              "(−2, 5)"
            ],
            "answer": "(5, 8)",
            "hint": "Factored form shows the zeros of a quadratic.",
            "steps": [
              "Factored form shows the zeros of a quadratic.",
              "At x = 5, the squared distance is zero and y reaches 8."
            ],
            "id": "algebra2.3.1e2",
            "topic": [
              2,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "Which factorization equals 3x² − 12?",
            "options": [
              "3(x − 2)²",
              "(3x − 2)(x + 2)",
              "3(x − 2)(x + 2)",
              "3(x − 4)(x + 4)"
            ],
            "answer": "3(x − 2)(x + 2)",
            "hint": "Factored form shows the zeros of a quadratic.",
            "steps": [
              "Factored form shows the zeros of a quadratic.",
              "Factor out 3, then apply the difference of squares."
            ],
            "id": "algebra2.3.1e3",
            "topic": [
              2,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "What is the discriminant of x² + 6x + 13 = 0?",
            "options": [
              "−16",
              "16",
              "−4",
              "88"
            ],
            "answer": "−16",
            "hint": "Factored form shows the zeros of a quadratic.",
            "steps": [
              "Factored form shows the zeros of a quadratic.",
              "6² − 4(1)(13) = −16."
            ],
            "id": "algebra2.3.1e4",
            "topic": [
              2,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "What is the minimum value of x² − 8x + 11?",
            "options": [
              "−4",
              "−5",
              "4",
              "11"
            ],
            "answer": "−5",
            "hint": "To build a perfect square from x² + bx, add (b/2)².",
            "steps": [
              "To build a perfect square from x² + bx, add (b/2)².",
              "Completing the square yields (x − 4)² − 5."
            ],
            "id": "algebra2.3.2e0",
            "topic": [
              2,
              1
            ]
          },
          {
            "type": "order",
            "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Rewrite y = 2x² + 12x + 11 in vertex form.",
            "options": [
              "Factor 2 from the first two terms to get 2(x² + 6x) + 11.",
              "Use x² + 6x = (x + 3)² − 9.",
              "Simplify to y = 2(x + 3)² − 7, with vertex (−3, −7)."
            ],
            "answer": [
              "Factor 2 from the first two terms to get 2(x² + 6x) + 11.",
              "Use x² + 6x = (x + 3)² − 9.",
              "Simplify to y = 2(x + 3)² − 7, with vertex (−3, −7)."
            ],
            "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
            "steps": [
              "Factor 2 from the first two terms to get 2(x² + 6x) + 11.",
              "Use x² + 6x = (x + 3)² − 9.",
              "Simplify to y = 2(x + 3)² − 7, with vertex (−3, −7)."
            ],
            "id": "algebra2.3.2e1",
            "topic": [
              2,
              1
            ]
          },
          {
            "type": "choice",
            "prompt": "Solve x² + 4 = 0 over the complex numbers.",
            "options": [
              "±4i",
              "±2",
              "±4",
              "±2i"
            ],
            "answer": "±2i",
            "hint": "To build a perfect square from x² + bx, add (b/2)².",
            "steps": [
              "To build a perfect square from x² + bx, add (b/2)².",
              "Both 2i and −2i square to −4."
            ],
            "id": "algebra2.3.2e4",
            "topic": [
              2,
              1
            ]
          },
          {
            "type": "choice",
            "prompt": "How many real solutions does 4x² − 4x + 1 = 0 have?",
            "options": [
              "Zero",
              "Two distinct",
              "One repeated",
              "Infinitely many"
            ],
            "answer": "One repeated",
            "hint": "For ax² + bx + c = 0 with a nonzero, the solutions are (−b ± √(b² − 4ac))/(2a).",
            "steps": [
              "For ax² + bx + c = 0 with a nonzero, the solutions are (−b ± √(b² − 4ac))/(2a).",
              "The discriminant is 16 − 16 = 0."
            ],
            "id": "algebra2.3.3e0",
            "topic": [
              2,
              2
            ]
          },
          {
            "type": "order",
            "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Solve 2x² + 3x − 1 = 0 exactly.",
            "options": [
              "Use a = 2, b = 3, c = −1, including the sign of c.",
              "The discriminant is 9 − 4(2)(−1) = 17.",
              "The two solutions are (−3 + √17)/4 and (−3 − √17)/4."
            ],
            "answer": [
              "Use a = 2, b = 3, c = −1, including the sign of c.",
              "The discriminant is 9 − 4(2)(−1) = 17.",
              "The two solutions are (−3 + √17)/4 and (−3 − √17)/4."
            ],
            "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
            "steps": [
              "Use a = 2, b = 3, c = −1, including the sign of c.",
              "The discriminant is 9 − 4(2)(−1) = 17.",
              "The two solutions are (−3 + √17)/4 and (−3 − √17)/4."
            ],
            "id": "algebra2.3.3e1",
            "topic": [
              2,
              2
            ]
          },
          {
            "type": "choice",
            "prompt": "A ball's height is h(t) = −5(t − 3)² + 46 meters. When does it reach maximum height?",
            "options": [
              "5 seconds",
              "3 seconds",
              "46 seconds",
              "0 seconds"
            ],
            "answer": "3 seconds",
            "hint": "For ax² + bx + c = 0 with a nonzero, the solutions are (−b ± √(b² − 4ac))/(2a).",
            "steps": [
              "For ax² + bx + c = 0 with a nonzero, the solutions are (−b ± √(b² − 4ac))/(2a).",
              "The negative leading coefficient makes the vertex at t = 3 a maximum."
            ],
            "id": "algebra2.3.3e4",
            "topic": [
              2,
              2
            ]
          },
          {
            "type": "choice",
            "prompt": "What is (2 + i)(3 − i)?",
            "options": [
              "5 + i",
              "7 − i",
              "6 + i",
              "7 + i"
            ],
            "answer": "7 + i",
            "hint": "Write a complex number as a + bi, with i² = −1.",
            "steps": [
              "Write a complex number as a + bi, with i² = −1.",
              "Distribute to get 6 − 2i + 3i − i² = 7 + i."
            ],
            "id": "algebra2.3.4e0",
            "topic": [
              2,
              3
            ]
          },
          {
            "type": "order",
            "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Solve x² − 4x + 13 = 0.",
            "options": [
              "Complete the square to get (x − 2)² = −9.",
              "A square root of −9 is 3i, so x − 2 = ±3i.",
              "The solutions are 2 + 3i and 2 − 3i."
            ],
            "answer": [
              "Complete the square to get (x − 2)² = −9.",
              "A square root of −9 is 3i, so x − 2 = ±3i.",
              "The solutions are 2 + 3i and 2 − 3i."
            ],
            "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
            "steps": [
              "Complete the square to get (x − 2)² = −9.",
              "A square root of −9 is 3i, so x − 2 = ±3i.",
              "The solutions are 2 + 3i and 2 − 3i."
            ],
            "id": "algebra2.3.4e1",
            "topic": [
              2,
              3
            ]
          },
          {
            "type": "choice",
            "prompt": "What are the zeros of x² + x − 12?",
            "options": [
              "−4 and 3",
              "4 and −3",
              "−6 and 2",
              "−4 and −3"
            ],
            "answer": "−4 and 3",
            "hint": "Factored form shows the zeros of a quadratic.",
            "steps": [
              "Factored form shows the zeros of a quadratic.",
              "(x + 4)(x − 3) vanishes at −4 and 3."
            ],
            "id": "algebra2.2.er0.0",
            "topic": [
              2,
              0
            ]
          },
          {
            "type": "order",
            "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Find the zeros and axis of y = 2x² − 8x − 10.",
            "options": [
              "Factor out 2 and find a factor pair for −5 that sums to −4.",
              "Write y = 2(x − 5)(x + 1). The zeros are 5 and −1.",
              "Their midpoint gives the axis x = 2."
            ],
            "answer": [
              "Factor out 2 and find a factor pair for −5 that sums to −4.",
              "Write y = 2(x − 5)(x + 1). The zeros are 5 and −1.",
              "Their midpoint gives the axis x = 2."
            ],
            "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
            "steps": [
              "Factor out 2 and find a factor pair for −5 that sums to −4.",
              "Write y = 2(x − 5)(x + 1). The zeros are 5 and −1.",
              "Their midpoint gives the axis x = 2."
            ],
            "id": "algebra2.2.er0.1",
            "topic": [
              2,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "What is the vertex of y = −2(x − 5)² + 8?",
            "options": [
              "(−5, 8)",
              "(5, 8)",
              "(5, −8)",
              "(−2, 5)"
            ],
            "answer": "(5, 8)",
            "hint": "Factored form shows the zeros of a quadratic.",
            "steps": [
              "Factored form shows the zeros of a quadratic.",
              "At x = 5, the squared distance is zero and y reaches 8."
            ],
            "id": "algebra2.2.er0.2",
            "topic": [
              2,
              0
            ]
          },
          {
            "type": "numeric",
            "prompt": "Multiply (7 + 2i)(9 − i), using i² = −1. What is the real part?",
            "answer": 65,
            "hint": "Expand all four products and replace i² with −1 before collecting real and imaginary terms.",
            "steps": [
              "Expand all four products and replace i² with −1 before collecting real and imaginary terms.",
              "The real products are 7 × 9 and −2i² = 2."
            ],
            "id": "algebra2.2.eextra0.0.0",
            "topic": [
              2,
              3
            ]
          },
          {
            "type": "numeric",
            "prompt": "Multiply (7 + 2i)(9 − i), using i² = −1. What is the coefficient of i?",
            "answer": 11,
            "hint": "Expand all four products and replace i² with −1 before collecting real and imaginary terms.",
            "steps": [
              "Expand all four products and replace i² with −1 before collecting real and imaginary terms.",
              "The cross terms give −7i + 18i."
            ],
            "id": "algebra2.2.eextra0.0.1",
            "topic": [
              2,
              3
            ]
          },
          {
            "type": "numeric",
            "prompt": "Multiply (7 + 2i)(9 − i), using i² = −1. What is the real part of the complex conjugate of the product?",
            "answer": 65,
            "hint": "Expand all four products and replace i² with −1 before collecting real and imaginary terms.",
            "steps": [
              "Expand all four products and replace i² with −1 before collecting real and imaginary terms.",
              "Conjugation changes the sign of the imaginary part only."
            ],
            "id": "algebra2.2.eextra0.0.2",
            "topic": [
              2,
              3
            ]
          },
          {
            "type": "numeric",
            "prompt": "Multiply (9 + 2i)(11 − i), using i² = −1. What is the real part?",
            "answer": 101,
            "hint": "Expand all four products and replace i² with −1 before collecting real and imaginary terms.",
            "steps": [
              "Expand all four products and replace i² with −1 before collecting real and imaginary terms.",
              "The real products are 9 × 11 and −2i² = 2."
            ],
            "id": "algebra2.2.eextra0.1.0",
            "topic": [
              2,
              3
            ]
          },
          {
            "type": "numeric",
            "prompt": "Multiply (9 + 2i)(11 − i), using i² = −1. What is the coefficient of i?",
            "answer": 13,
            "hint": "Expand all four products and replace i² with −1 before collecting real and imaginary terms.",
            "steps": [
              "Expand all four products and replace i² with −1 before collecting real and imaginary terms.",
              "The cross terms give −9i + 22i."
            ],
            "id": "algebra2.2.eextra0.1.1",
            "topic": [
              2,
              3
            ]
          },
          {
            "type": "numeric",
            "prompt": "Multiply (9 + 2i)(11 − i), using i² = −1. What is the real part of the complex conjugate of the product?",
            "answer": 101,
            "hint": "Expand all four products and replace i² with −1 before collecting real and imaginary terms.",
            "steps": [
              "Expand all four products and replace i² with −1 before collecting real and imaginary terms.",
              "Conjugation changes the sign of the imaginary part only."
            ],
            "id": "algebra2.2.eextra0.1.2",
            "topic": [
              2,
              3
            ]
          }
        ]
      }
    },
    {
      "title": "Polynomial functions",
      "summary": "Use degree, factors, division, and multiplicity to connect polynomial rules with their graphs.",
      "lessons": [
        {
          "title": "Degree and end behavior",
          "body": "In a polynomial, the highest nonzero power determines degree. Its term dominates far from the origin. Even-degree graphs point the same way at both ends, while odd-degree graphs point in opposite directions.",
          "example": "Describe the ends of p(x) = −2x⁵ + 7x² − 1.",
          "steps": [
            "The leading term is −2x⁵.",
            "As x becomes large and positive, this term becomes very negative.",
            "As x becomes large and negative, the leading term becomes very positive. The left end rises and the right falls."
          ],
          "activity": {
            "kind": "match",
            "title": "Match the results",
            "prompt": "Match each prompt with its correct result.",
            "pairs": [
              {
                "label": "Which polynomial has both ends falling?",
                "answer": "−3x⁴ + x"
              },
              {
                "label": "What is the leading coefficient of (2x − 1)(3x² + x − 4)?",
                "answer": "6"
              },
              {
                "label": "Which value is a zero of x³ − 4x² + x + 6?",
                "answer": "2"
              }
            ],
            "hint": "In a polynomial, the highest nonzero power determines degree.",
            "solution": "Read the worked example again to check the method."
          },
          "questions": [
            {
              "type": "choice",
              "prompt": "Which polynomial has both ends falling?",
              "options": [
                "x³ − 4",
                "−x³ + 2",
                "−3x⁴ + x",
                "3x⁴ − x"
              ],
              "answer": "−3x⁴ + x",
              "hint": "In a polynomial, the highest nonzero power determines degree.",
              "steps": [
                "In a polynomial, the highest nonzero power determines degree.",
                "An even degree and negative leading coefficient put both ends downward."
              ],
              "id": "algebra2.4.1q0",
              "topic": [
                3,
                0
              ]
            },
            {
              "type": "order",
              "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Describe the ends of p(x) = −2x⁵ + 7x² − 1.",
              "options": [
                "The leading term is −2x⁵.",
                "As x becomes large and positive, this term becomes very negative.",
                "As x becomes large and negative, the leading term becomes very positive. The left end rises and the right falls."
              ],
              "answer": [
                "The leading term is −2x⁵.",
                "As x becomes large and positive, this term becomes very negative.",
                "As x becomes large and negative, the leading term becomes very positive. The left end rises and the right falls."
              ],
              "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
              "steps": [
                "The leading term is −2x⁵.",
                "As x becomes large and positive, this term becomes very negative.",
                "As x becomes large and negative, the leading term becomes very positive. The left end rises and the right falls."
              ],
              "id": "algebra2.4.1q1",
              "topic": [
                3,
                0
              ]
            },
            {
              "type": "choice",
              "prompt": "What is the leading coefficient of (2x − 1)(3x² + x − 4)?",
              "options": [
                "5",
                "2",
                "6",
                "3"
              ],
              "answer": "6",
              "hint": "In a polynomial, the highest nonzero power determines degree.",
              "steps": [
                "In a polynomial, the highest nonzero power determines degree.",
                "The leading terms multiply to 6x³."
              ],
              "id": "algebra2.4.1q2",
              "topic": [
                3,
                0
              ]
            },
            {
              "type": "choice",
              "prompt": "Which value is a zero of x³ − 4x² + x + 6?",
              "options": [
                "2",
                "0",
                "1",
                "4"
              ],
              "answer": "2",
              "hint": "In a polynomial, the highest nonzero power determines degree.",
              "steps": [
                "In a polynomial, the highest nonzero power determines degree.",
                "At x = 2 the terms sum to 8 − 16 + 2 + 6 = 0."
              ],
              "id": "algebra2.4.1q3",
              "topic": [
                3,
                0
              ]
            },
            {
              "type": "choice",
              "prompt": "What is the quotient of (x² − 9) divided by x + 3?",
              "options": [
                "x + 3",
                "x − 9",
                "x² − 3",
                "x − 3"
              ],
              "answer": "x − 3",
              "hint": "In a polynomial, the highest nonzero power determines degree.",
              "steps": [
                "In a polynomial, the highest nonzero power determines degree.",
                "x² − 9 equals (x + 3)(x − 3)."
              ],
              "id": "algebra2.4.1q4",
              "topic": [
                3,
                0
              ]
            }
          ],
          "mathWise": {
            "id": "tZKzaF28sOk",
            "title": "Polynomial degree and end behavior"
          }
        },
        {
          "title": "Factoring higher-degree expressions",
          "body": "Start by removing a common factor. Grouping can reveal a shared binomial. Useful patterns include a³ − b³ = (a − b)(a² + ab + b²) and the corresponding sum with signs reversed inside the quadratic.",
          "example": "Factor x³ + 2x² − 9x − 18 fully.",
          "steps": [
            "Group the first and last pairs as x²(x + 2) − 9(x + 2).",
            "Factor the shared binomial to get (x + 2)(x² − 9).",
            "Use difference of squares to obtain (x + 2)(x − 3)(x + 3)."
          ],
          "activity": {
            "kind": "match",
            "title": "Match the results",
            "prompt": "Match each prompt with its correct result.",
            "pairs": [
              {
                "label": "Which expression factors x³ − 8?",
                "answer": "(x − 2)(x² + 2x + 4)"
              },
              {
                "label": "What is the leading coefficient of (2x − 1)(3x² + x − 4)?",
                "answer": "6"
              },
              {
                "label": "Which value is a zero of x³ − 4x² + x + 6?",
                "answer": "2"
              }
            ],
            "hint": "Start by removing a common factor.",
            "solution": "Read the worked example again to check the method."
          },
          "questions": [
            {
              "type": "choice",
              "prompt": "Which expression factors x³ − 8?",
              "options": [
                "(x − 2)(x² + 2x + 4)",
                "(x − 2)³",
                "(x + 2)(x² − 4)",
                "(x − 2)(x² − 2x + 4)"
              ],
              "answer": "(x − 2)(x² + 2x + 4)",
              "hint": "Start by removing a common factor.",
              "steps": [
                "Start by removing a common factor.",
                "Use the difference of cubes with a = x and b = 2."
              ],
              "id": "algebra2.4.2q0",
              "topic": [
                3,
                1
              ]
            },
            {
              "type": "order",
              "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Factor x³ + 2x² − 9x − 18 fully.",
              "options": [
                "Group the first and last pairs as x²(x + 2) − 9(x + 2).",
                "Factor the shared binomial to get (x + 2)(x² − 9).",
                "Use difference of squares to obtain (x + 2)(x − 3)(x + 3)."
              ],
              "answer": [
                "Group the first and last pairs as x²(x + 2) − 9(x + 2).",
                "Factor the shared binomial to get (x + 2)(x² − 9).",
                "Use difference of squares to obtain (x + 2)(x − 3)(x + 3)."
              ],
              "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
              "steps": [
                "Group the first and last pairs as x²(x + 2) − 9(x + 2).",
                "Factor the shared binomial to get (x + 2)(x² − 9).",
                "Use difference of squares to obtain (x + 2)(x − 3)(x + 3)."
              ],
              "id": "algebra2.4.2q1",
              "topic": [
                3,
                1
              ]
            },
            {
              "type": "choice",
              "prompt": "Which value is a zero of x³ − 4x² + x + 6?",
              "options": [
                "2",
                "0",
                "1",
                "4"
              ],
              "answer": "2",
              "hint": "Start by removing a common factor.",
              "steps": [
                "Start by removing a common factor.",
                "At x = 2 the terms sum to 8 − 16 + 2 + 6 = 0."
              ],
              "id": "algebra2.4.2q2",
              "topic": [
                3,
                1
              ]
            },
            {
              "type": "choice",
              "prompt": "What is the quotient of (x² − 9) divided by x + 3?",
              "options": [
                "x + 3",
                "x − 9",
                "x² − 3",
                "x − 3"
              ],
              "answer": "x − 3",
              "hint": "Start by removing a common factor.",
              "steps": [
                "Start by removing a common factor.",
                "x² − 9 equals (x + 3)(x − 3)."
              ],
              "id": "algebra2.4.2q3",
              "topic": [
                3,
                1
              ]
            },
            {
              "type": "choice",
              "prompt": "How does the graph of (x − 2)⁴(x + 1) behave at x = 2?",
              "options": [
                "Crosses downward",
                "Touches without crossing",
                "Has a vertical asymptote",
                "Has a hole"
              ],
              "answer": "Touches without crossing",
              "hint": "Start by removing a common factor.",
              "steps": [
                "Start by removing a common factor.",
                "The zero has even multiplicity."
              ],
              "id": "algebra2.4.2q4",
              "topic": [
                3,
                1
              ]
            }
          ],
          "mathWise": {
            "id": "j24flxR7F3k",
            "title": "Factoring and polynomial zeros"
          }
        },
        {
          "title": "Division and the factor theorem",
          "body": "Dividing p(x) by x − r gives a constant remainder equal to p(r). A zero remainder makes x − r a factor. For integer coefficients, rational-root candidates are factors of the constant divided by factors of the leading coefficient.",
          "example": "Divide x³ − 3x + 2 by x − 1.",
          "steps": [
            "List all coefficients, including the missing x² term: 1, 0, −3, 2.",
            "Bring down 1. Multiply by 1 and add repeatedly to get 1, 1, −2, 0.",
            "The quotient is x² + x − 2 and remainder zero."
          ],
          "activity": {
            "kind": "match",
            "title": "Match the results",
            "prompt": "Match each prompt with its correct result.",
            "pairs": [
              {
                "label": "What is the remainder when x³ + x − 1 is divided by x − 2?",
                "answer": "9"
              },
              {
                "label": "What is the leading coefficient of (2x − 1)(3x² + x − 4)?",
                "answer": "6"
              },
              {
                "label": "Which value is a zero of x³ − 4x² + x + 6?",
                "answer": "2"
              }
            ],
            "hint": "Dividing p(x) by x − r gives a constant remainder equal to p(r).",
            "solution": "Read the worked example again to check the method."
          },
          "questions": [
            {
              "type": "choice",
              "prompt": "What is the remainder when x³ + x − 1 is divided by x − 2?",
              "options": [
                "3",
                "5",
                "7",
                "9"
              ],
              "answer": "9",
              "hint": "Dividing p(x) by x − r gives a constant remainder equal to p(r).",
              "steps": [
                "Dividing p(x) by x − r gives a constant remainder equal to p(r).",
                "Evaluate p(2) = 8 + 2 − 1 = 9."
              ],
              "id": "algebra2.4.3q0",
              "topic": [
                3,
                2
              ]
            },
            {
              "type": "order",
              "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Divide x³ − 3x + 2 by x − 1.",
              "options": [
                "List all coefficients, including the missing x² term: 1, 0, −3, 2.",
                "Bring down 1. Multiply by 1 and add repeatedly to get 1, 1, −2, 0.",
                "The quotient is x² + x − 2 and remainder zero."
              ],
              "answer": [
                "List all coefficients, including the missing x² term: 1, 0, −3, 2.",
                "Bring down 1. Multiply by 1 and add repeatedly to get 1, 1, −2, 0.",
                "The quotient is x² + x − 2 and remainder zero."
              ],
              "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
              "steps": [
                "List all coefficients, including the missing x² term: 1, 0, −3, 2.",
                "Bring down 1. Multiply by 1 and add repeatedly to get 1, 1, −2, 0.",
                "The quotient is x² + x − 2 and remainder zero."
              ],
              "id": "algebra2.4.3q1",
              "topic": [
                3,
                2
              ]
            },
            {
              "type": "choice",
              "prompt": "What is the quotient of (x² − 9) divided by x + 3?",
              "options": [
                "x + 3",
                "x − 9",
                "x² − 3",
                "x − 3"
              ],
              "answer": "x − 3",
              "hint": "Dividing p(x) by x − r gives a constant remainder equal to p(r).",
              "steps": [
                "Dividing p(x) by x − r gives a constant remainder equal to p(r).",
                "x² − 9 equals (x + 3)(x − 3)."
              ],
              "id": "algebra2.4.3q2",
              "topic": [
                3,
                2
              ]
            },
            {
              "type": "choice",
              "prompt": "How does the graph of (x − 2)⁴(x + 1) behave at x = 2?",
              "options": [
                "Crosses downward",
                "Touches without crossing",
                "Has a vertical asymptote",
                "Has a hole"
              ],
              "answer": "Touches without crossing",
              "hint": "Dividing p(x) by x − r gives a constant remainder equal to p(r).",
              "steps": [
                "Dividing p(x) by x − r gives a constant remainder equal to p(r).",
                "The zero has even multiplicity."
              ],
              "id": "algebra2.4.3q3",
              "topic": [
                3,
                2
              ]
            },
            {
              "type": "choice",
              "prompt": "Which number can the rational-root theorem rule out for 2x³ + x − 5?",
              "options": [
                "−5",
                "1/2",
                "1/3",
                "5/2"
              ],
              "answer": "1/3",
              "hint": "Dividing p(x) by x − r gives a constant remainder equal to p(r).",
              "steps": [
                "Dividing p(x) by x − r gives a constant remainder equal to p(r).",
                "A reduced denominator must divide 2. Three does not divide 2."
              ],
              "id": "algebra2.4.3q4",
              "topic": [
                3,
                2
              ]
            }
          ],
          "mathWise": {
            "id": "AWCQBLthbNI",
            "title": "Polynomial division and remainder theorem"
          }
        },
        {
          "title": "Zeros and multiplicity",
          "body": "A factor (x − r)ᵐ contributes a root r of multiplicity m. With even multiplicity the sign stays the same across the root; with odd multiplicity it changes. A degree-n polynomial has n complex roots counted with multiplicity.",
          "example": "Describe the real zeros of f(x) = (x + 2)²(x − 1)³.",
          "steps": [
            "The factor (x + 2)² gives x = −2 with multiplicity 2. The graph touches the axis there.",
            "The factor (x − 1)³ gives x = 1 with multiplicity 3. The graph crosses there.",
            "The multiplicities add to 5, the degree of f."
          ],
          "activity": {
            "kind": "match",
            "title": "Match the results",
            "prompt": "Match each prompt with its correct result.",
            "pairs": [
              {
                "label": "What is the least degree of a polynomial with a double root at 0 and a triple root at 4?",
                "answer": "5"
              },
              {
                "label": "What is the leading coefficient of (2x − 1)(3x² + x − 4)?",
                "answer": "6"
              },
              {
                "label": "Which value is a zero of x³ − 4x² + x + 6?",
                "answer": "2"
              }
            ],
            "hint": "A factor (x − r)ᵐ contributes a root r of multiplicity m.",
            "solution": "Read the worked example again to check the method."
          },
          "questions": [
            {
              "type": "choice",
              "prompt": "What is the least degree of a polynomial with a double root at 0 and a triple root at 4?",
              "options": [
                "2",
                "5",
                "6",
                "12"
              ],
              "answer": "5",
              "hint": "A factor (x − r)ᵐ contributes a root r of multiplicity m.",
              "steps": [
                "A factor (x − r)ᵐ contributes a root r of multiplicity m.",
                "Count the required factors: 2 + 3 = 5."
              ],
              "id": "algebra2.4.4q0",
              "topic": [
                3,
                3
              ]
            },
            {
              "type": "order",
              "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Describe the real zeros of f(x) = (x + 2)²(x − 1)³.",
              "options": [
                "The factor (x + 2)² gives x = −2 with multiplicity 2. The graph touches the axis there.",
                "The factor (x − 1)³ gives x = 1 with multiplicity 3. The graph crosses there.",
                "The multiplicities add to 5, the degree of f."
              ],
              "answer": [
                "The factor (x + 2)² gives x = −2 with multiplicity 2. The graph touches the axis there.",
                "The factor (x − 1)³ gives x = 1 with multiplicity 3. The graph crosses there.",
                "The multiplicities add to 5, the degree of f."
              ],
              "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
              "steps": [
                "The factor (x + 2)² gives x = −2 with multiplicity 2. The graph touches the axis there.",
                "The factor (x − 1)³ gives x = 1 with multiplicity 3. The graph crosses there.",
                "The multiplicities add to 5, the degree of f."
              ],
              "id": "algebra2.4.4q1",
              "topic": [
                3,
                3
              ]
            },
            {
              "type": "choice",
              "prompt": "How does the graph of (x − 2)⁴(x + 1) behave at x = 2?",
              "options": [
                "Crosses downward",
                "Touches without crossing",
                "Has a vertical asymptote",
                "Has a hole"
              ],
              "answer": "Touches without crossing",
              "hint": "A factor (x − r)ᵐ contributes a root r of multiplicity m.",
              "steps": [
                "A factor (x − r)ᵐ contributes a root r of multiplicity m.",
                "The zero has even multiplicity."
              ],
              "id": "algebra2.4.4q2",
              "topic": [
                3,
                3
              ]
            },
            {
              "type": "choice",
              "prompt": "Which number can the rational-root theorem rule out for 2x³ + x − 5?",
              "options": [
                "−5",
                "1/2",
                "1/3",
                "5/2"
              ],
              "answer": "1/3",
              "hint": "A factor (x − r)ᵐ contributes a root r of multiplicity m.",
              "steps": [
                "A factor (x − r)ᵐ contributes a root r of multiplicity m.",
                "A reduced denominator must divide 2. Three does not divide 2."
              ],
              "id": "algebra2.4.4q3",
              "topic": [
                3,
                3
              ]
            },
            {
              "type": "choice",
              "prompt": "What is the leading coefficient of (2x − 1)(3x² + x − 4)?",
              "options": [
                "5",
                "2",
                "6",
                "3"
              ],
              "answer": "6",
              "hint": "A factor (x − r)ᵐ contributes a root r of multiplicity m.",
              "steps": [
                "A factor (x − r)ᵐ contributes a root r of multiplicity m.",
                "The leading terms multiply to 6x³."
              ],
              "id": "algebra2.4.4q4",
              "topic": [
                3,
                3
              ]
            }
          ],
          "mathWise": {
            "id": "RJc73pCo_X4",
            "title": "Polynomial zeros and multiplicity"
          }
        }
      ],
      "practiceTest": {
        "count": 12,
        "questions": [
          {
            "type": "choice",
            "prompt": "Which polynomial has both ends falling?",
            "options": [
              "x³ − 4",
              "−x³ + 2",
              "−3x⁴ + x",
              "3x⁴ − x"
            ],
            "answer": "−3x⁴ + x",
            "hint": "In a polynomial, the highest nonzero power determines degree.",
            "steps": [
              "In a polynomial, the highest nonzero power determines degree.",
              "An even degree and negative leading coefficient put both ends downward."
            ],
            "id": "algebra2.4.1p0",
            "topic": [
              3,
              0
            ]
          },
          {
            "type": "order",
            "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Describe the ends of p(x) = −2x⁵ + 7x² − 1.",
            "options": [
              "The leading term is −2x⁵.",
              "As x becomes large and positive, this term becomes very negative.",
              "As x becomes large and negative, the leading term becomes very positive. The left end rises and the right falls."
            ],
            "answer": [
              "The leading term is −2x⁵.",
              "As x becomes large and positive, this term becomes very negative.",
              "As x becomes large and negative, the leading term becomes very positive. The left end rises and the right falls."
            ],
            "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
            "steps": [
              "The leading term is −2x⁵.",
              "As x becomes large and positive, this term becomes very negative.",
              "As x becomes large and negative, the leading term becomes very positive. The left end rises and the right falls."
            ],
            "id": "algebra2.4.1p1",
            "topic": [
              3,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "What is the leading coefficient of (2x − 1)(3x² + x − 4)?",
            "options": [
              "5",
              "2",
              "6",
              "3"
            ],
            "answer": "6",
            "hint": "In a polynomial, the highest nonzero power determines degree.",
            "steps": [
              "In a polynomial, the highest nonzero power determines degree.",
              "The leading terms multiply to 6x³."
            ],
            "id": "algebra2.4.1p2",
            "topic": [
              3,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "Which value is a zero of x³ − 4x² + x + 6?",
            "options": [
              "2",
              "0",
              "1",
              "4"
            ],
            "answer": "2",
            "hint": "In a polynomial, the highest nonzero power determines degree.",
            "steps": [
              "In a polynomial, the highest nonzero power determines degree.",
              "At x = 2 the terms sum to 8 − 16 + 2 + 6 = 0."
            ],
            "id": "algebra2.4.1p3",
            "topic": [
              3,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "What is the quotient of (x² − 9) divided by x + 3?",
            "options": [
              "x + 3",
              "x − 9",
              "x² − 3",
              "x − 3"
            ],
            "answer": "x − 3",
            "hint": "In a polynomial, the highest nonzero power determines degree.",
            "steps": [
              "In a polynomial, the highest nonzero power determines degree.",
              "x² − 9 equals (x + 3)(x − 3)."
            ],
            "id": "algebra2.4.1p4",
            "topic": [
              3,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "Which expression factors x³ − 8?",
            "options": [
              "(x − 2)(x² + 2x + 4)",
              "(x − 2)³",
              "(x + 2)(x² − 4)",
              "(x − 2)(x² − 2x + 4)"
            ],
            "answer": "(x − 2)(x² + 2x + 4)",
            "hint": "Start by removing a common factor.",
            "steps": [
              "Start by removing a common factor.",
              "Use the difference of cubes with a = x and b = 2."
            ],
            "id": "algebra2.4.2p0",
            "topic": [
              3,
              1
            ]
          },
          {
            "type": "order",
            "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Factor x³ + 2x² − 9x − 18 fully.",
            "options": [
              "Group the first and last pairs as x²(x + 2) − 9(x + 2).",
              "Factor the shared binomial to get (x + 2)(x² − 9).",
              "Use difference of squares to obtain (x + 2)(x − 3)(x + 3)."
            ],
            "answer": [
              "Group the first and last pairs as x²(x + 2) − 9(x + 2).",
              "Factor the shared binomial to get (x + 2)(x² − 9).",
              "Use difference of squares to obtain (x + 2)(x − 3)(x + 3)."
            ],
            "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
            "steps": [
              "Group the first and last pairs as x²(x + 2) − 9(x + 2).",
              "Factor the shared binomial to get (x + 2)(x² − 9).",
              "Use difference of squares to obtain (x + 2)(x − 3)(x + 3)."
            ],
            "id": "algebra2.4.2p1",
            "topic": [
              3,
              1
            ]
          },
          {
            "type": "choice",
            "prompt": "How does the graph of (x − 2)⁴(x + 1) behave at x = 2?",
            "options": [
              "Crosses downward",
              "Touches without crossing",
              "Has a vertical asymptote",
              "Has a hole"
            ],
            "answer": "Touches without crossing",
            "hint": "Start by removing a common factor.",
            "steps": [
              "Start by removing a common factor.",
              "The zero has even multiplicity."
            ],
            "id": "algebra2.4.2p4",
            "topic": [
              3,
              1
            ]
          },
          {
            "type": "choice",
            "prompt": "What is the remainder when x³ + x − 1 is divided by x − 2?",
            "options": [
              "3",
              "5",
              "7",
              "9"
            ],
            "answer": "9",
            "hint": "Dividing p(x) by x − r gives a constant remainder equal to p(r).",
            "steps": [
              "Dividing p(x) by x − r gives a constant remainder equal to p(r).",
              "Evaluate p(2) = 8 + 2 − 1 = 9."
            ],
            "id": "algebra2.4.3p0",
            "topic": [
              3,
              2
            ]
          },
          {
            "type": "order",
            "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Divide x³ − 3x + 2 by x − 1.",
            "options": [
              "List all coefficients, including the missing x² term: 1, 0, −3, 2.",
              "Bring down 1. Multiply by 1 and add repeatedly to get 1, 1, −2, 0.",
              "The quotient is x² + x − 2 and remainder zero."
            ],
            "answer": [
              "List all coefficients, including the missing x² term: 1, 0, −3, 2.",
              "Bring down 1. Multiply by 1 and add repeatedly to get 1, 1, −2, 0.",
              "The quotient is x² + x − 2 and remainder zero."
            ],
            "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
            "steps": [
              "List all coefficients, including the missing x² term: 1, 0, −3, 2.",
              "Bring down 1. Multiply by 1 and add repeatedly to get 1, 1, −2, 0.",
              "The quotient is x² + x − 2 and remainder zero."
            ],
            "id": "algebra2.4.3p1",
            "topic": [
              3,
              2
            ]
          },
          {
            "type": "choice",
            "prompt": "Which number can the rational-root theorem rule out for 2x³ + x − 5?",
            "options": [
              "−5",
              "1/2",
              "1/3",
              "5/2"
            ],
            "answer": "1/3",
            "hint": "Dividing p(x) by x − r gives a constant remainder equal to p(r).",
            "steps": [
              "Dividing p(x) by x − r gives a constant remainder equal to p(r).",
              "A reduced denominator must divide 2. Three does not divide 2."
            ],
            "id": "algebra2.4.3p4",
            "topic": [
              3,
              2
            ]
          },
          {
            "type": "choice",
            "prompt": "What is the least degree of a polynomial with a double root at 0 and a triple root at 4?",
            "options": [
              "2",
              "5",
              "6",
              "12"
            ],
            "answer": "5",
            "hint": "A factor (x − r)ᵐ contributes a root r of multiplicity m.",
            "steps": [
              "A factor (x − r)ᵐ contributes a root r of multiplicity m.",
              "Count the required factors: 2 + 3 = 5."
            ],
            "id": "algebra2.4.4p0",
            "topic": [
              3,
              3
            ]
          },
          {
            "type": "order",
            "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Describe the real zeros of f(x) = (x + 2)²(x − 1)³.",
            "options": [
              "The factor (x + 2)² gives x = −2 with multiplicity 2. The graph touches the axis there.",
              "The factor (x − 1)³ gives x = 1 with multiplicity 3. The graph crosses there.",
              "The multiplicities add to 5, the degree of f."
            ],
            "answer": [
              "The factor (x + 2)² gives x = −2 with multiplicity 2. The graph touches the axis there.",
              "The factor (x − 1)³ gives x = 1 with multiplicity 3. The graph crosses there.",
              "The multiplicities add to 5, the degree of f."
            ],
            "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
            "steps": [
              "The factor (x + 2)² gives x = −2 with multiplicity 2. The graph touches the axis there.",
              "The factor (x − 1)³ gives x = 1 with multiplicity 3. The graph crosses there.",
              "The multiplicities add to 5, the degree of f."
            ],
            "id": "algebra2.4.4p1",
            "topic": [
              3,
              3
            ]
          },
          {
            "type": "numeric",
            "prompt": "Let P(x) = x³ − 3x + 5. Use the remainder theorem. What is the remainder on division by x?",
            "answer": 5,
            "hint": "Dividing P(x) by x − c leaves remainder P(c).",
            "steps": [
              "Dividing P(x) by x − c leaves remainder P(c).",
              "Set c = 0, leaving the constant term 5."
            ],
            "id": "algebra2.3.pextra0.0.0",
            "topic": [
              3,
              2
            ]
          },
          {
            "type": "numeric",
            "prompt": "Let P(x) = x³ − 3x + 5. Use the remainder theorem. What is the remainder on division by x − 1?",
            "answer": 3,
            "hint": "Dividing P(x) by x − c leaves remainder P(c).",
            "steps": [
              "Dividing P(x) by x − c leaves remainder P(c).",
              "The value is 1 − 3 + 5 = 3."
            ],
            "id": "algebra2.3.pextra0.0.1",
            "topic": [
              3,
              2
            ]
          },
          {
            "type": "numeric",
            "prompt": "Let P(x) = x³ − 3x + 5. Use the remainder theorem. What is the remainder on division by x + 1?",
            "answer": 7,
            "hint": "Dividing P(x) by x − c leaves remainder P(c).",
            "steps": [
              "Dividing P(x) by x − c leaves remainder P(c).",
              "Use c = −1 to get −1 + 3 + 5."
            ],
            "id": "algebra2.3.pextra0.0.2",
            "topic": [
              3,
              2
            ]
          },
          {
            "type": "numeric",
            "prompt": "Let P(x) = x³ − 5x + 7. Use the remainder theorem. What is the remainder on division by x?",
            "answer": 7,
            "hint": "Dividing P(x) by x − c leaves remainder P(c).",
            "steps": [
              "Dividing P(x) by x − c leaves remainder P(c).",
              "Set c = 0, leaving the constant term 7."
            ],
            "id": "algebra2.3.pextra0.1.0",
            "topic": [
              3,
              2
            ]
          },
          {
            "type": "numeric",
            "prompt": "Let P(x) = x³ − 5x + 7. Use the remainder theorem. What is the remainder on division by x − 1?",
            "answer": 3,
            "hint": "Dividing P(x) by x − c leaves remainder P(c).",
            "steps": [
              "Dividing P(x) by x − c leaves remainder P(c).",
              "The value is 1 − 5 + 7 = 3."
            ],
            "id": "algebra2.3.pextra0.1.1",
            "topic": [
              3,
              2
            ]
          },
          {
            "type": "numeric",
            "prompt": "Let P(x) = x³ − 5x + 7. Use the remainder theorem. What is the remainder on division by x + 1?",
            "answer": 11,
            "hint": "Dividing P(x) by x − c leaves remainder P(c).",
            "steps": [
              "Dividing P(x) by x − c leaves remainder P(c).",
              "Use c = −1 to get −1 + 5 + 7."
            ],
            "id": "algebra2.3.pextra0.1.2",
            "topic": [
              3,
              2
            ]
          }
        ]
      },
      "unitExam": {
        "count": 16,
        "questions": [
          {
            "type": "choice",
            "prompt": "Which polynomial has both ends falling?",
            "options": [
              "x³ − 4",
              "−x³ + 2",
              "−3x⁴ + x",
              "3x⁴ − x"
            ],
            "answer": "−3x⁴ + x",
            "hint": "In a polynomial, the highest nonzero power determines degree.",
            "steps": [
              "In a polynomial, the highest nonzero power determines degree.",
              "An even degree and negative leading coefficient put both ends downward."
            ],
            "id": "algebra2.4.1e0",
            "topic": [
              3,
              0
            ]
          },
          {
            "type": "order",
            "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Describe the ends of p(x) = −2x⁵ + 7x² − 1.",
            "options": [
              "The leading term is −2x⁵.",
              "As x becomes large and positive, this term becomes very negative.",
              "As x becomes large and negative, the leading term becomes very positive. The left end rises and the right falls."
            ],
            "answer": [
              "The leading term is −2x⁵.",
              "As x becomes large and positive, this term becomes very negative.",
              "As x becomes large and negative, the leading term becomes very positive. The left end rises and the right falls."
            ],
            "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
            "steps": [
              "The leading term is −2x⁵.",
              "As x becomes large and positive, this term becomes very negative.",
              "As x becomes large and negative, the leading term becomes very positive. The left end rises and the right falls."
            ],
            "id": "algebra2.4.1e1",
            "topic": [
              3,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "What is the leading coefficient of (2x − 1)(3x² + x − 4)?",
            "options": [
              "5",
              "2",
              "6",
              "3"
            ],
            "answer": "6",
            "hint": "In a polynomial, the highest nonzero power determines degree.",
            "steps": [
              "In a polynomial, the highest nonzero power determines degree.",
              "The leading terms multiply to 6x³."
            ],
            "id": "algebra2.4.1e2",
            "topic": [
              3,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "Which value is a zero of x³ − 4x² + x + 6?",
            "options": [
              "2",
              "0",
              "1",
              "4"
            ],
            "answer": "2",
            "hint": "In a polynomial, the highest nonzero power determines degree.",
            "steps": [
              "In a polynomial, the highest nonzero power determines degree.",
              "At x = 2 the terms sum to 8 − 16 + 2 + 6 = 0."
            ],
            "id": "algebra2.4.1e3",
            "topic": [
              3,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "What is the quotient of (x² − 9) divided by x + 3?",
            "options": [
              "x + 3",
              "x − 9",
              "x² − 3",
              "x − 3"
            ],
            "answer": "x − 3",
            "hint": "In a polynomial, the highest nonzero power determines degree.",
            "steps": [
              "In a polynomial, the highest nonzero power determines degree.",
              "x² − 9 equals (x + 3)(x − 3)."
            ],
            "id": "algebra2.4.1e4",
            "topic": [
              3,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "Which expression factors x³ − 8?",
            "options": [
              "(x − 2)(x² + 2x + 4)",
              "(x − 2)³",
              "(x + 2)(x² − 4)",
              "(x − 2)(x² − 2x + 4)"
            ],
            "answer": "(x − 2)(x² + 2x + 4)",
            "hint": "Start by removing a common factor.",
            "steps": [
              "Start by removing a common factor.",
              "Use the difference of cubes with a = x and b = 2."
            ],
            "id": "algebra2.4.2e0",
            "topic": [
              3,
              1
            ]
          },
          {
            "type": "order",
            "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Factor x³ + 2x² − 9x − 18 fully.",
            "options": [
              "Group the first and last pairs as x²(x + 2) − 9(x + 2).",
              "Factor the shared binomial to get (x + 2)(x² − 9).",
              "Use difference of squares to obtain (x + 2)(x − 3)(x + 3)."
            ],
            "answer": [
              "Group the first and last pairs as x²(x + 2) − 9(x + 2).",
              "Factor the shared binomial to get (x + 2)(x² − 9).",
              "Use difference of squares to obtain (x + 2)(x − 3)(x + 3)."
            ],
            "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
            "steps": [
              "Group the first and last pairs as x²(x + 2) − 9(x + 2).",
              "Factor the shared binomial to get (x + 2)(x² − 9).",
              "Use difference of squares to obtain (x + 2)(x − 3)(x + 3)."
            ],
            "id": "algebra2.4.2e1",
            "topic": [
              3,
              1
            ]
          },
          {
            "type": "choice",
            "prompt": "How does the graph of (x − 2)⁴(x + 1) behave at x = 2?",
            "options": [
              "Crosses downward",
              "Touches without crossing",
              "Has a vertical asymptote",
              "Has a hole"
            ],
            "answer": "Touches without crossing",
            "hint": "Start by removing a common factor.",
            "steps": [
              "Start by removing a common factor.",
              "The zero has even multiplicity."
            ],
            "id": "algebra2.4.2e4",
            "topic": [
              3,
              1
            ]
          },
          {
            "type": "choice",
            "prompt": "What is the remainder when x³ + x − 1 is divided by x − 2?",
            "options": [
              "3",
              "5",
              "7",
              "9"
            ],
            "answer": "9",
            "hint": "Dividing p(x) by x − r gives a constant remainder equal to p(r).",
            "steps": [
              "Dividing p(x) by x − r gives a constant remainder equal to p(r).",
              "Evaluate p(2) = 8 + 2 − 1 = 9."
            ],
            "id": "algebra2.4.3e0",
            "topic": [
              3,
              2
            ]
          },
          {
            "type": "order",
            "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Divide x³ − 3x + 2 by x − 1.",
            "options": [
              "List all coefficients, including the missing x² term: 1, 0, −3, 2.",
              "Bring down 1. Multiply by 1 and add repeatedly to get 1, 1, −2, 0.",
              "The quotient is x² + x − 2 and remainder zero."
            ],
            "answer": [
              "List all coefficients, including the missing x² term: 1, 0, −3, 2.",
              "Bring down 1. Multiply by 1 and add repeatedly to get 1, 1, −2, 0.",
              "The quotient is x² + x − 2 and remainder zero."
            ],
            "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
            "steps": [
              "List all coefficients, including the missing x² term: 1, 0, −3, 2.",
              "Bring down 1. Multiply by 1 and add repeatedly to get 1, 1, −2, 0.",
              "The quotient is x² + x − 2 and remainder zero."
            ],
            "id": "algebra2.4.3e1",
            "topic": [
              3,
              2
            ]
          },
          {
            "type": "choice",
            "prompt": "Which number can the rational-root theorem rule out for 2x³ + x − 5?",
            "options": [
              "−5",
              "1/2",
              "1/3",
              "5/2"
            ],
            "answer": "1/3",
            "hint": "Dividing p(x) by x − r gives a constant remainder equal to p(r).",
            "steps": [
              "Dividing p(x) by x − r gives a constant remainder equal to p(r).",
              "A reduced denominator must divide 2. Three does not divide 2."
            ],
            "id": "algebra2.4.3e4",
            "topic": [
              3,
              2
            ]
          },
          {
            "type": "choice",
            "prompt": "What is the least degree of a polynomial with a double root at 0 and a triple root at 4?",
            "options": [
              "2",
              "5",
              "6",
              "12"
            ],
            "answer": "5",
            "hint": "A factor (x − r)ᵐ contributes a root r of multiplicity m.",
            "steps": [
              "A factor (x − r)ᵐ contributes a root r of multiplicity m.",
              "Count the required factors: 2 + 3 = 5."
            ],
            "id": "algebra2.4.4e0",
            "topic": [
              3,
              3
            ]
          },
          {
            "type": "order",
            "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Describe the real zeros of f(x) = (x + 2)²(x − 1)³.",
            "options": [
              "The factor (x + 2)² gives x = −2 with multiplicity 2. The graph touches the axis there.",
              "The factor (x − 1)³ gives x = 1 with multiplicity 3. The graph crosses there.",
              "The multiplicities add to 5, the degree of f."
            ],
            "answer": [
              "The factor (x + 2)² gives x = −2 with multiplicity 2. The graph touches the axis there.",
              "The factor (x − 1)³ gives x = 1 with multiplicity 3. The graph crosses there.",
              "The multiplicities add to 5, the degree of f."
            ],
            "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
            "steps": [
              "The factor (x + 2)² gives x = −2 with multiplicity 2. The graph touches the axis there.",
              "The factor (x − 1)³ gives x = 1 with multiplicity 3. The graph crosses there.",
              "The multiplicities add to 5, the degree of f."
            ],
            "id": "algebra2.4.4e1",
            "topic": [
              3,
              3
            ]
          },
          {
            "type": "choice",
            "prompt": "Which polynomial has both ends falling?",
            "options": [
              "x³ − 4",
              "−x³ + 2",
              "−3x⁴ + x",
              "3x⁴ − x"
            ],
            "answer": "−3x⁴ + x",
            "hint": "In a polynomial, the highest nonzero power determines degree.",
            "steps": [
              "In a polynomial, the highest nonzero power determines degree.",
              "An even degree and negative leading coefficient put both ends downward."
            ],
            "id": "algebra2.3.er0.0",
            "topic": [
              3,
              0
            ]
          },
          {
            "type": "order",
            "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Describe the ends of p(x) = −2x⁵ + 7x² − 1.",
            "options": [
              "The leading term is −2x⁵.",
              "As x becomes large and positive, this term becomes very negative.",
              "As x becomes large and negative, the leading term becomes very positive. The left end rises and the right falls."
            ],
            "answer": [
              "The leading term is −2x⁵.",
              "As x becomes large and positive, this term becomes very negative.",
              "As x becomes large and negative, the leading term becomes very positive. The left end rises and the right falls."
            ],
            "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
            "steps": [
              "The leading term is −2x⁵.",
              "As x becomes large and positive, this term becomes very negative.",
              "As x becomes large and negative, the leading term becomes very positive. The left end rises and the right falls."
            ],
            "id": "algebra2.3.er0.1",
            "topic": [
              3,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "What is the leading coefficient of (2x − 1)(3x² + x − 4)?",
            "options": [
              "5",
              "2",
              "6",
              "3"
            ],
            "answer": "6",
            "hint": "In a polynomial, the highest nonzero power determines degree.",
            "steps": [
              "In a polynomial, the highest nonzero power determines degree.",
              "The leading terms multiply to 6x³."
            ],
            "id": "algebra2.3.er0.2",
            "topic": [
              3,
              0
            ]
          },
          {
            "type": "numeric",
            "prompt": "Let P(x) = x³ − 7x + 9. Use the remainder theorem. What is the remainder on division by x?",
            "answer": 9,
            "hint": "Dividing P(x) by x − c leaves remainder P(c).",
            "steps": [
              "Dividing P(x) by x − c leaves remainder P(c).",
              "Set c = 0, leaving the constant term 9."
            ],
            "id": "algebra2.3.eextra0.0.0",
            "topic": [
              3,
              2
            ]
          },
          {
            "type": "numeric",
            "prompt": "Let P(x) = x³ − 7x + 9. Use the remainder theorem. What is the remainder on division by x − 1?",
            "answer": 3,
            "hint": "Dividing P(x) by x − c leaves remainder P(c).",
            "steps": [
              "Dividing P(x) by x − c leaves remainder P(c).",
              "The value is 1 − 7 + 9 = 3."
            ],
            "id": "algebra2.3.eextra0.0.1",
            "topic": [
              3,
              2
            ]
          },
          {
            "type": "numeric",
            "prompt": "Let P(x) = x³ − 7x + 9. Use the remainder theorem. What is the remainder on division by x + 1?",
            "answer": 15,
            "hint": "Dividing P(x) by x − c leaves remainder P(c).",
            "steps": [
              "Dividing P(x) by x − c leaves remainder P(c).",
              "Use c = −1 to get −1 + 7 + 9."
            ],
            "id": "algebra2.3.eextra0.0.2",
            "topic": [
              3,
              2
            ]
          },
          {
            "type": "numeric",
            "prompt": "Let P(x) = x³ − 9x + 11. Use the remainder theorem. What is the remainder on division by x?",
            "answer": 11,
            "hint": "Dividing P(x) by x − c leaves remainder P(c).",
            "steps": [
              "Dividing P(x) by x − c leaves remainder P(c).",
              "Set c = 0, leaving the constant term 11."
            ],
            "id": "algebra2.3.eextra0.1.0",
            "topic": [
              3,
              2
            ]
          },
          {
            "type": "numeric",
            "prompt": "Let P(x) = x³ − 9x + 11. Use the remainder theorem. What is the remainder on division by x − 1?",
            "answer": 3,
            "hint": "Dividing P(x) by x − c leaves remainder P(c).",
            "steps": [
              "Dividing P(x) by x − c leaves remainder P(c).",
              "The value is 1 − 9 + 11 = 3."
            ],
            "id": "algebra2.3.eextra0.1.1",
            "topic": [
              3,
              2
            ]
          },
          {
            "type": "numeric",
            "prompt": "Let P(x) = x³ − 9x + 11. Use the remainder theorem. What is the remainder on division by x + 1?",
            "answer": 19,
            "hint": "Dividing P(x) by x − c leaves remainder P(c).",
            "steps": [
              "Dividing P(x) by x − c leaves remainder P(c).",
              "Use c = −1 to get −1 + 9 + 11."
            ],
            "id": "algebra2.3.eextra0.1.2",
            "topic": [
              3,
              2
            ]
          }
        ]
      }
    },
    {
      "title": "Rational expressions and functions",
      "summary": "Track excluded inputs, analyze asymptotes, and solve equations involving rates and variation.",
      "lessons": [
        {
          "title": "Simplifying and multiplying rational expressions",
          "body": "A rational expression is a quotient of polynomials. Record restrictions from every original denominator, then factor and cancel shared factors. The simplified rule agrees with the original only on that original domain.",
          "example": "Simplify (x² − 4)/(x² + x − 6).",
          "steps": [
            "Factor to get (x − 2)(x + 2) divided by (x − 2)(x + 3).",
            "The original expression excludes x = 2 and x = −3.",
            "Cancel x − 2 to get (x + 2)/(x + 3), retaining both exclusions."
          ],
          "activity": {
            "kind": "match",
            "title": "Match the results",
            "prompt": "Match each prompt with its correct result.",
            "pairs": [
              {
                "label": "Which input must be excluded from (x² − 16)/(x − 4)?",
                "answer": "4"
              },
              {
                "label": "Which two values are excluded from 5/(x² − 25)?",
                "answer": "−5 and 5"
              },
              {
                "label": "Solve 8/(x − 1) = 2.",
                "answer": "5"
              }
            ],
            "hint": "A rational expression is a quotient of polynomials.",
            "solution": "Read the worked example again to check the method."
          },
          "questions": [
            {
              "type": "choice",
              "prompt": "Which input must be excluded from (x² − 16)/(x − 4)?",
              "options": [
                "−4",
                "0",
                "4",
                "16"
              ],
              "answer": "4",
              "hint": "A rational expression is a quotient of polynomials.",
              "steps": [
                "A rational expression is a quotient of polynomials.",
                "At x = 4 the original denominator vanishes."
              ],
              "id": "algebra2.5.1q0",
              "topic": [
                4,
                0
              ]
            },
            {
              "type": "order",
              "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Simplify (x² − 4)/(x² + x − 6).",
              "options": [
                "Factor to get (x − 2)(x + 2) divided by (x − 2)(x + 3).",
                "The original expression excludes x = 2 and x = −3.",
                "Cancel x − 2 to get (x + 2)/(x + 3), retaining both exclusions."
              ],
              "answer": [
                "Factor to get (x − 2)(x + 2) divided by (x − 2)(x + 3).",
                "The original expression excludes x = 2 and x = −3.",
                "Cancel x − 2 to get (x + 2)/(x + 3), retaining both exclusions."
              ],
              "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
              "steps": [
                "Factor to get (x − 2)(x + 2) divided by (x − 2)(x + 3).",
                "The original expression excludes x = 2 and x = −3.",
                "Cancel x − 2 to get (x + 2)/(x + 3), retaining both exclusions."
              ],
              "id": "algebra2.5.1q1",
              "topic": [
                4,
                0
              ]
            },
            {
              "type": "choice",
              "prompt": "Which two values are excluded from 5/(x² − 25)?",
              "options": [
                "0 and 5",
                "−5 and 5",
                "−25 and 25",
                "0 and 25"
              ],
              "answer": "−5 and 5",
              "hint": "A rational expression is a quotient of polynomials.",
              "steps": [
                "A rational expression is a quotient of polynomials.",
                "The denominator factors as (x − 5)(x + 5)."
              ],
              "id": "algebra2.5.1q2",
              "topic": [
                4,
                0
              ]
            },
            {
              "type": "choice",
              "prompt": "Solve 8/(x − 1) = 2.",
              "options": [
                "3",
                "4",
                "5",
                "6"
              ],
              "answer": "5",
              "hint": "A rational expression is a quotient of polynomials.",
              "steps": [
                "A rational expression is a quotient of polynomials.",
                "8 = 2(x − 1) gives x − 1 = 4."
              ],
              "id": "algebra2.5.1q3",
              "topic": [
                4,
                0
              ]
            },
            {
              "type": "choice",
              "prompt": "What is the horizontal asymptote of (3x + 4)/(2x − 1)?",
              "options": [
                "y = 0",
                "y = 2/3",
                "y = −4",
                "y = 3/2"
              ],
              "answer": "y = 3/2",
              "hint": "A rational expression is a quotient of polynomials.",
              "steps": [
                "A rational expression is a quotient of polynomials.",
                "The leading-term ratio is 3x/(2x) = 3/2."
              ],
              "id": "algebra2.5.1q4",
              "topic": [
                4,
                0
              ]
            }
          ],
          "mathWise": {
            "id": "i7w_aRlVagU",
            "title": "Simplifying rational expressions"
          }
        },
        {
          "title": "Adding and solving rational equations",
          "body": "To add fractions, rewrite them with a common denominator. To solve a rational equation, list excluded inputs and multiply every term by a common denominator. Check candidates against the original restrictions.",
          "example": "Solve 2/x + 1/3 = 1, with x nonzero.",
          "steps": [
            "The common denominator is 3x.",
            "Multiply every term by 3x to obtain 6 + x = 3x.",
            "Solve x = 3 and check 2/3 + 1/3 = 1."
          ],
          "activity": {
            "kind": "match",
            "title": "Match the results",
            "prompt": "Match each prompt with its correct result.",
            "pairs": [
              {
                "label": "What is 1/x + 1/(2x) for x ≠ 0?",
                "answer": "3/(2x)"
              },
              {
                "label": "Which two values are excluded from 5/(x² − 25)?",
                "answer": "−5 and 5"
              },
              {
                "label": "Solve 8/(x − 1) = 2.",
                "answer": "5"
              }
            ],
            "hint": "To add fractions, rewrite them with a common denominator.",
            "solution": "Read the worked example again to check the method."
          },
          "questions": [
            {
              "type": "choice",
              "prompt": "What is 1/x + 1/(2x) for x ≠ 0?",
              "options": [
                "1/(3x)",
                "3/(2x)",
                "2/(3x)",
                "2/x"
              ],
              "answer": "3/(2x)",
              "hint": "To add fractions, rewrite them with a common denominator.",
              "steps": [
                "To add fractions, rewrite them with a common denominator.",
                "Use 2/(2x) + 1/(2x) = 3/(2x)."
              ],
              "id": "algebra2.5.2q0",
              "topic": [
                4,
                1
              ]
            },
            {
              "type": "order",
              "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Solve 2/x + 1/3 = 1, with x nonzero.",
              "options": [
                "The common denominator is 3x.",
                "Multiply every term by 3x to obtain 6 + x = 3x.",
                "Solve x = 3 and check 2/3 + 1/3 = 1."
              ],
              "answer": [
                "The common denominator is 3x.",
                "Multiply every term by 3x to obtain 6 + x = 3x.",
                "Solve x = 3 and check 2/3 + 1/3 = 1."
              ],
              "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
              "steps": [
                "The common denominator is 3x.",
                "Multiply every term by 3x to obtain 6 + x = 3x.",
                "Solve x = 3 and check 2/3 + 1/3 = 1."
              ],
              "id": "algebra2.5.2q1",
              "topic": [
                4,
                1
              ]
            },
            {
              "type": "choice",
              "prompt": "Solve 8/(x − 1) = 2.",
              "options": [
                "3",
                "4",
                "5",
                "6"
              ],
              "answer": "5",
              "hint": "To add fractions, rewrite them with a common denominator.",
              "steps": [
                "To add fractions, rewrite them with a common denominator.",
                "8 = 2(x − 1) gives x − 1 = 4."
              ],
              "id": "algebra2.5.2q2",
              "topic": [
                4,
                1
              ]
            },
            {
              "type": "choice",
              "prompt": "What is the horizontal asymptote of (3x + 4)/(2x − 1)?",
              "options": [
                "y = 0",
                "y = 2/3",
                "y = −4",
                "y = 3/2"
              ],
              "answer": "y = 3/2",
              "hint": "To add fractions, rewrite them with a common denominator.",
              "steps": [
                "To add fractions, rewrite them with a common denominator.",
                "The leading-term ratio is 3x/(2x) = 3/2."
              ],
              "id": "algebra2.5.2q3",
              "topic": [
                4,
                1
              ]
            },
            {
              "type": "choice",
              "prompt": "Where is the hole in y = (x² − 1)/(x − 1)?",
              "options": [
                "(1, 2)",
                "(1, 0)",
                "(−1, 2)",
                "(0, 1)"
              ],
              "answer": "(1, 2)",
              "hint": "To add fractions, rewrite them with a common denominator.",
              "steps": [
                "To add fractions, rewrite them with a common denominator.",
                "The reduced rule x + 1 would output 2 at the excluded input 1."
              ],
              "id": "algebra2.5.2q4",
              "topic": [
                4,
                1
              ]
            }
          ],
          "mathWise": {
            "id": "6eqgIZyXgK8",
            "title": "Solving rational equations"
          }
        },
        {
          "title": "Holes and asymptotes",
          "body": "An input canceled out completely from the denominator usually leaves a hole in the graph. A remaining denominator zero gives a vertical asymptote when the reduced numerator is nonzero there. Leading terms reveal the horizontal long-run behavior.",
          "example": "Analyze f(x) = (2x² − 2x)/(x² − 1).",
          "steps": [
            "Reduce to 2x/(x + 1) after canceling x − 1, while excluding ±1.",
            "The hole is at (1, 1) and the vertical asymptote is x = −1.",
            "The numerator and denominator have equal degree, giving horizontal asymptote y = 2."
          ],
          "activity": {
            "kind": "match",
            "title": "Match the results",
            "prompt": "Match each prompt with its correct result.",
            "pairs": [
              {
                "label": "For f(x) = 4/(x − 3) + 2, what are the asymptotes?",
                "answer": "x = 3, y = 2"
              },
              {
                "label": "Which two values are excluded from 5/(x² − 25)?",
                "answer": "−5 and 5"
              },
              {
                "label": "Solve 8/(x − 1) = 2.",
                "answer": "5"
              }
            ],
            "hint": "An input canceled out completely from the denominator usually leaves a hole in the graph.",
            "solution": "Read the worked example again to check the method."
          },
          "questions": [
            {
              "type": "choice",
              "prompt": "For f(x) = 4/(x − 3) + 2, what are the asymptotes?",
              "options": [
                "x = −3, y = 2",
                "x = 3, y = −2",
                "x = 2, y = 3",
                "x = 3, y = 2"
              ],
              "answer": "x = 3, y = 2",
              "hint": "An input canceled out completely from the denominator usually leaves a hole in the graph.",
              "steps": [
                "An input canceled out completely from the denominator usually leaves a hole in the graph.",
                "The denominator vanishes at 3 and the fraction tends to zero for large |x|."
              ],
              "id": "algebra2.5.3q0",
              "topic": [
                4,
                2
              ]
            },
            {
              "type": "order",
              "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Analyze f(x) = (2x² − 2x)/(x² − 1).",
              "options": [
                "Reduce to 2x/(x + 1) after canceling x − 1, while excluding ±1.",
                "The hole is at (1, 1) and the vertical asymptote is x = −1.",
                "The numerator and denominator have equal degree, giving horizontal asymptote y = 2."
              ],
              "answer": [
                "Reduce to 2x/(x + 1) after canceling x − 1, while excluding ±1.",
                "The hole is at (1, 1) and the vertical asymptote is x = −1.",
                "The numerator and denominator have equal degree, giving horizontal asymptote y = 2."
              ],
              "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
              "steps": [
                "Reduce to 2x/(x + 1) after canceling x − 1, while excluding ±1.",
                "The hole is at (1, 1) and the vertical asymptote is x = −1.",
                "The numerator and denominator have equal degree, giving horizontal asymptote y = 2."
              ],
              "id": "algebra2.5.3q1",
              "topic": [
                4,
                2
              ]
            },
            {
              "type": "choice",
              "prompt": "What is the horizontal asymptote of (3x + 4)/(2x − 1)?",
              "options": [
                "y = 0",
                "y = 2/3",
                "y = −4",
                "y = 3/2"
              ],
              "answer": "y = 3/2",
              "hint": "An input canceled out completely from the denominator usually leaves a hole in the graph.",
              "steps": [
                "An input canceled out completely from the denominator usually leaves a hole in the graph.",
                "The leading-term ratio is 3x/(2x) = 3/2."
              ],
              "id": "algebra2.5.3q2",
              "topic": [
                4,
                2
              ]
            },
            {
              "type": "choice",
              "prompt": "Where is the hole in y = (x² − 1)/(x − 1)?",
              "options": [
                "(1, 2)",
                "(1, 0)",
                "(−1, 2)",
                "(0, 1)"
              ],
              "answer": "(1, 2)",
              "hint": "An input canceled out completely from the denominator usually leaves a hole in the graph.",
              "steps": [
                "An input canceled out completely from the denominator usually leaves a hole in the graph.",
                "The reduced rule x + 1 would output 2 at the excluded input 1."
              ],
              "id": "algebra2.5.3q3",
              "topic": [
                4,
                2
              ]
            },
            {
              "type": "choice",
              "prompt": "For a fixed 240-mile trip, what is the time if speed increases from 40 to 60 mph?",
              "options": [
                "6 hours",
                "4 hours",
                "8 hours",
                "3 hours"
              ],
              "answer": "4 hours",
              "hint": "An input canceled out completely from the denominator usually leaves a hole in the graph.",
              "steps": [
                "An input canceled out completely from the denominator usually leaves a hole in the graph.",
                "Time equals distance divided by speed, so 240/60 = 4 hours."
              ],
              "id": "algebra2.5.3q4",
              "topic": [
                4,
                2
              ]
            }
          ],
          "mathWise": {
            "id": "cjXseEPP9vc",
            "title": "Asymptotes and removable holes"
          }
        },
        {
          "title": "Rates and inverse variation",
          "body": "When a product stays constant, one variable varies inversely with the other: y = k/x. In shared-work problems, first express each worker’s rate in jobs per unit time. Independent rates add when both work simultaneously.",
          "example": "Two printers finish a batch alone in 6 and 3 minutes. How long together at constant rates?",
          "steps": [
            "Their rates are 1/6 and 1/3 batch per minute.",
            "Together they print 1/2 batch per minute.",
            "One batch takes 1 ÷ (1/2) = 2 minutes."
          ],
          "activity": {
            "kind": "match",
            "title": "Match the results",
            "prompt": "Match each prompt with its correct result.",
            "pairs": [
              {
                "label": "y varies inversely with x and y = 8 when x = 3. Find y when x = 12.",
                "answer": "2"
              },
              {
                "label": "Which two values are excluded from 5/(x² − 25)?",
                "answer": "−5 and 5"
              },
              {
                "label": "Solve 8/(x − 1) = 2.",
                "answer": "5"
              }
            ],
            "hint": "When a product stays constant, one variable varies inversely with the other: y = k/x.",
            "solution": "Read the worked example again to check the method."
          },
          "questions": [
            {
              "type": "choice",
              "prompt": "y varies inversely with x and y = 8 when x = 3. Find y when x = 12.",
              "options": [
                "2",
                "4",
                "24",
                "32"
              ],
              "answer": "2",
              "hint": "When a product stays constant, one variable varies inversely with the other: y = k/x.",
              "steps": [
                "When a product stays constant, one variable varies inversely with the other: y = k/x.",
                "The product xy stays 24, so y = 24/12 = 2."
              ],
              "id": "algebra2.5.4q0",
              "topic": [
                4,
                3
              ]
            },
            {
              "type": "order",
              "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Two printers finish a batch alone in 6 and 3 minutes. How long together at constant rates?",
              "options": [
                "Their rates are 1/6 and 1/3 batch per minute.",
                "Together they print 1/2 batch per minute.",
                "One batch takes 1 ÷ (1/2) = 2 minutes."
              ],
              "answer": [
                "Their rates are 1/6 and 1/3 batch per minute.",
                "Together they print 1/2 batch per minute.",
                "One batch takes 1 ÷ (1/2) = 2 minutes."
              ],
              "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
              "steps": [
                "Their rates are 1/6 and 1/3 batch per minute.",
                "Together they print 1/2 batch per minute.",
                "One batch takes 1 ÷ (1/2) = 2 minutes."
              ],
              "id": "algebra2.5.4q1",
              "topic": [
                4,
                3
              ]
            },
            {
              "type": "choice",
              "prompt": "Where is the hole in y = (x² − 1)/(x − 1)?",
              "options": [
                "(1, 2)",
                "(1, 0)",
                "(−1, 2)",
                "(0, 1)"
              ],
              "answer": "(1, 2)",
              "hint": "When a product stays constant, one variable varies inversely with the other: y = k/x.",
              "steps": [
                "When a product stays constant, one variable varies inversely with the other: y = k/x.",
                "The reduced rule x + 1 would output 2 at the excluded input 1."
              ],
              "id": "algebra2.5.4q2",
              "topic": [
                4,
                3
              ]
            },
            {
              "type": "choice",
              "prompt": "For a fixed 240-mile trip, what is the time if speed increases from 40 to 60 mph?",
              "options": [
                "6 hours",
                "4 hours",
                "8 hours",
                "3 hours"
              ],
              "answer": "4 hours",
              "hint": "When a product stays constant, one variable varies inversely with the other: y = k/x.",
              "steps": [
                "When a product stays constant, one variable varies inversely with the other: y = k/x.",
                "Time equals distance divided by speed, so 240/60 = 4 hours."
              ],
              "id": "algebra2.5.4q3",
              "topic": [
                4,
                3
              ]
            },
            {
              "type": "choice",
              "prompt": "Which two values are excluded from 5/(x² − 25)?",
              "options": [
                "0 and 5",
                "−5 and 5",
                "−25 and 25",
                "0 and 25"
              ],
              "answer": "−5 and 5",
              "hint": "When a product stays constant, one variable varies inversely with the other: y = k/x.",
              "steps": [
                "When a product stays constant, one variable varies inversely with the other: y = k/x.",
                "The denominator factors as (x − 5)(x + 5)."
              ],
              "id": "algebra2.5.4q4",
              "topic": [
                4,
                3
              ]
            }
          ]
        }
      ],
      "practiceTest": {
        "count": 12,
        "questions": [
          {
            "type": "choice",
            "prompt": "Which input must be excluded from (x² − 16)/(x − 4)?",
            "options": [
              "−4",
              "0",
              "4",
              "16"
            ],
            "answer": "4",
            "hint": "A rational expression is a quotient of polynomials.",
            "steps": [
              "A rational expression is a quotient of polynomials.",
              "At x = 4 the original denominator vanishes."
            ],
            "id": "algebra2.5.1p0",
            "topic": [
              4,
              0
            ]
          },
          {
            "type": "order",
            "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Simplify (x² − 4)/(x² + x − 6).",
            "options": [
              "Factor to get (x − 2)(x + 2) divided by (x − 2)(x + 3).",
              "The original expression excludes x = 2 and x = −3.",
              "Cancel x − 2 to get (x + 2)/(x + 3), retaining both exclusions."
            ],
            "answer": [
              "Factor to get (x − 2)(x + 2) divided by (x − 2)(x + 3).",
              "The original expression excludes x = 2 and x = −3.",
              "Cancel x − 2 to get (x + 2)/(x + 3), retaining both exclusions."
            ],
            "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
            "steps": [
              "Factor to get (x − 2)(x + 2) divided by (x − 2)(x + 3).",
              "The original expression excludes x = 2 and x = −3.",
              "Cancel x − 2 to get (x + 2)/(x + 3), retaining both exclusions."
            ],
            "id": "algebra2.5.1p1",
            "topic": [
              4,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "Which two values are excluded from 5/(x² − 25)?",
            "options": [
              "0 and 5",
              "−5 and 5",
              "−25 and 25",
              "0 and 25"
            ],
            "answer": "−5 and 5",
            "hint": "A rational expression is a quotient of polynomials.",
            "steps": [
              "A rational expression is a quotient of polynomials.",
              "The denominator factors as (x − 5)(x + 5)."
            ],
            "id": "algebra2.5.1p2",
            "topic": [
              4,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "Solve 8/(x − 1) = 2.",
            "options": [
              "3",
              "4",
              "5",
              "6"
            ],
            "answer": "5",
            "hint": "A rational expression is a quotient of polynomials.",
            "steps": [
              "A rational expression is a quotient of polynomials.",
              "8 = 2(x − 1) gives x − 1 = 4."
            ],
            "id": "algebra2.5.1p3",
            "topic": [
              4,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "What is the horizontal asymptote of (3x + 4)/(2x − 1)?",
            "options": [
              "y = 0",
              "y = 2/3",
              "y = −4",
              "y = 3/2"
            ],
            "answer": "y = 3/2",
            "hint": "A rational expression is a quotient of polynomials.",
            "steps": [
              "A rational expression is a quotient of polynomials.",
              "The leading-term ratio is 3x/(2x) = 3/2."
            ],
            "id": "algebra2.5.1p4",
            "topic": [
              4,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "What is 1/x + 1/(2x) for x ≠ 0?",
            "options": [
              "1/(3x)",
              "3/(2x)",
              "2/(3x)",
              "2/x"
            ],
            "answer": "3/(2x)",
            "hint": "To add fractions, rewrite them with a common denominator.",
            "steps": [
              "To add fractions, rewrite them with a common denominator.",
              "Use 2/(2x) + 1/(2x) = 3/(2x)."
            ],
            "id": "algebra2.5.2p0",
            "topic": [
              4,
              1
            ]
          },
          {
            "type": "order",
            "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Solve 2/x + 1/3 = 1, with x nonzero.",
            "options": [
              "The common denominator is 3x.",
              "Multiply every term by 3x to obtain 6 + x = 3x.",
              "Solve x = 3 and check 2/3 + 1/3 = 1."
            ],
            "answer": [
              "The common denominator is 3x.",
              "Multiply every term by 3x to obtain 6 + x = 3x.",
              "Solve x = 3 and check 2/3 + 1/3 = 1."
            ],
            "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
            "steps": [
              "The common denominator is 3x.",
              "Multiply every term by 3x to obtain 6 + x = 3x.",
              "Solve x = 3 and check 2/3 + 1/3 = 1."
            ],
            "id": "algebra2.5.2p1",
            "topic": [
              4,
              1
            ]
          },
          {
            "type": "choice",
            "prompt": "Where is the hole in y = (x² − 1)/(x − 1)?",
            "options": [
              "(1, 2)",
              "(1, 0)",
              "(−1, 2)",
              "(0, 1)"
            ],
            "answer": "(1, 2)",
            "hint": "To add fractions, rewrite them with a common denominator.",
            "steps": [
              "To add fractions, rewrite them with a common denominator.",
              "The reduced rule x + 1 would output 2 at the excluded input 1."
            ],
            "id": "algebra2.5.2p4",
            "topic": [
              4,
              1
            ]
          },
          {
            "type": "choice",
            "prompt": "For f(x) = 4/(x − 3) + 2, what are the asymptotes?",
            "options": [
              "x = −3, y = 2",
              "x = 3, y = −2",
              "x = 2, y = 3",
              "x = 3, y = 2"
            ],
            "answer": "x = 3, y = 2",
            "hint": "An input canceled out completely from the denominator usually leaves a hole in the graph.",
            "steps": [
              "An input canceled out completely from the denominator usually leaves a hole in the graph.",
              "The denominator vanishes at 3 and the fraction tends to zero for large |x|."
            ],
            "id": "algebra2.5.3p0",
            "topic": [
              4,
              2
            ]
          },
          {
            "type": "order",
            "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Analyze f(x) = (2x² − 2x)/(x² − 1).",
            "options": [
              "Reduce to 2x/(x + 1) after canceling x − 1, while excluding ±1.",
              "The hole is at (1, 1) and the vertical asymptote is x = −1.",
              "The numerator and denominator have equal degree, giving horizontal asymptote y = 2."
            ],
            "answer": [
              "Reduce to 2x/(x + 1) after canceling x − 1, while excluding ±1.",
              "The hole is at (1, 1) and the vertical asymptote is x = −1.",
              "The numerator and denominator have equal degree, giving horizontal asymptote y = 2."
            ],
            "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
            "steps": [
              "Reduce to 2x/(x + 1) after canceling x − 1, while excluding ±1.",
              "The hole is at (1, 1) and the vertical asymptote is x = −1.",
              "The numerator and denominator have equal degree, giving horizontal asymptote y = 2."
            ],
            "id": "algebra2.5.3p1",
            "topic": [
              4,
              2
            ]
          },
          {
            "type": "choice",
            "prompt": "For a fixed 240-mile trip, what is the time if speed increases from 40 to 60 mph?",
            "options": [
              "6 hours",
              "4 hours",
              "8 hours",
              "3 hours"
            ],
            "answer": "4 hours",
            "hint": "An input canceled out completely from the denominator usually leaves a hole in the graph.",
            "steps": [
              "An input canceled out completely from the denominator usually leaves a hole in the graph.",
              "Time equals distance divided by speed, so 240/60 = 4 hours."
            ],
            "id": "algebra2.5.3p4",
            "topic": [
              4,
              2
            ]
          },
          {
            "type": "choice",
            "prompt": "y varies inversely with x and y = 8 when x = 3. Find y when x = 12.",
            "options": [
              "2",
              "4",
              "24",
              "32"
            ],
            "answer": "2",
            "hint": "When a product stays constant, one variable varies inversely with the other: y = k/x.",
            "steps": [
              "When a product stays constant, one variable varies inversely with the other: y = k/x.",
              "The product xy stays 24, so y = 24/12 = 2."
            ],
            "id": "algebra2.5.4p0",
            "topic": [
              4,
              3
            ]
          },
          {
            "type": "order",
            "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Two printers finish a batch alone in 6 and 3 minutes. How long together at constant rates?",
            "options": [
              "Their rates are 1/6 and 1/3 batch per minute.",
              "Together they print 1/2 batch per minute.",
              "One batch takes 1 ÷ (1/2) = 2 minutes."
            ],
            "answer": [
              "Their rates are 1/6 and 1/3 batch per minute.",
              "Together they print 1/2 batch per minute.",
              "One batch takes 1 ÷ (1/2) = 2 minutes."
            ],
            "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
            "steps": [
              "Their rates are 1/6 and 1/3 batch per minute.",
              "Together they print 1/2 batch per minute.",
              "One batch takes 1 ÷ (1/2) = 2 minutes."
            ],
            "id": "algebra2.5.4p1",
            "topic": [
              4,
              3
            ]
          },
          {
            "type": "numeric",
            "prompt": "Let f(x) = 6/(x − 3) + 5. What is the vertical asymptote’s x-coordinate?",
            "answer": 3,
            "hint": "The denominator shows where the function is undefined. Its fractional part approaches zero far from that input.",
            "steps": [
              "The denominator shows where the function is undefined. Its fractional part approaches zero far from that input.",
              "The denominator vanishes at 3 while its numerator is 6."
            ],
            "id": "algebra2.4.pextra0.0.0",
            "topic": [
              4,
              2
            ]
          },
          {
            "type": "numeric",
            "prompt": "Let f(x) = 6/(x − 3) + 5. What is the horizontal asymptote’s y-coordinate?",
            "answer": 5,
            "hint": "The denominator shows where the function is undefined. Its fractional part approaches zero far from that input.",
            "steps": [
              "The denominator shows where the function is undefined. Its fractional part approaches zero far from that input.",
              "The fraction approaches zero as the magnitude of x grows, leaving 5."
            ],
            "id": "algebra2.4.pextra0.0.1",
            "topic": [
              4,
              2
            ]
          },
          {
            "type": "numeric",
            "prompt": "Let f(x) = 6/(x − 3) + 5. What is f(5)?",
            "answer": 8,
            "hint": "The denominator shows where the function is undefined. Its fractional part approaches zero far from that input.",
            "steps": [
              "The denominator shows where the function is undefined. Its fractional part approaches zero far from that input.",
              "The denominator is 2, so add 3 to 5."
            ],
            "id": "algebra2.4.pextra0.0.2",
            "topic": [
              4,
              2
            ]
          },
          {
            "type": "numeric",
            "prompt": "Let f(x) = 6/(x − 5) + 7. What is the vertical asymptote’s x-coordinate?",
            "answer": 5,
            "hint": "The denominator shows where the function is undefined. Its fractional part approaches zero far from that input.",
            "steps": [
              "The denominator shows where the function is undefined. Its fractional part approaches zero far from that input.",
              "The denominator vanishes at 5 while its numerator is 6."
            ],
            "id": "algebra2.4.pextra0.1.0",
            "topic": [
              4,
              2
            ]
          },
          {
            "type": "numeric",
            "prompt": "Let f(x) = 6/(x − 5) + 7. What is the horizontal asymptote’s y-coordinate?",
            "answer": 7,
            "hint": "The denominator shows where the function is undefined. Its fractional part approaches zero far from that input.",
            "steps": [
              "The denominator shows where the function is undefined. Its fractional part approaches zero far from that input.",
              "The fraction approaches zero as the magnitude of x grows, leaving 7."
            ],
            "id": "algebra2.4.pextra0.1.1",
            "topic": [
              4,
              2
            ]
          },
          {
            "type": "numeric",
            "prompt": "Let f(x) = 6/(x − 5) + 7. What is f(7)?",
            "answer": 10,
            "hint": "The denominator shows where the function is undefined. Its fractional part approaches zero far from that input.",
            "steps": [
              "The denominator shows where the function is undefined. Its fractional part approaches zero far from that input.",
              "The denominator is 2, so add 3 to 7."
            ],
            "id": "algebra2.4.pextra0.1.2",
            "topic": [
              4,
              2
            ]
          }
        ]
      },
      "unitExam": {
        "count": 16,
        "questions": [
          {
            "type": "choice",
            "prompt": "Which input must be excluded from (x² − 16)/(x − 4)?",
            "options": [
              "−4",
              "0",
              "4",
              "16"
            ],
            "answer": "4",
            "hint": "A rational expression is a quotient of polynomials.",
            "steps": [
              "A rational expression is a quotient of polynomials.",
              "At x = 4 the original denominator vanishes."
            ],
            "id": "algebra2.5.1e0",
            "topic": [
              4,
              0
            ]
          },
          {
            "type": "order",
            "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Simplify (x² − 4)/(x² + x − 6).",
            "options": [
              "Factor to get (x − 2)(x + 2) divided by (x − 2)(x + 3).",
              "The original expression excludes x = 2 and x = −3.",
              "Cancel x − 2 to get (x + 2)/(x + 3), retaining both exclusions."
            ],
            "answer": [
              "Factor to get (x − 2)(x + 2) divided by (x − 2)(x + 3).",
              "The original expression excludes x = 2 and x = −3.",
              "Cancel x − 2 to get (x + 2)/(x + 3), retaining both exclusions."
            ],
            "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
            "steps": [
              "Factor to get (x − 2)(x + 2) divided by (x − 2)(x + 3).",
              "The original expression excludes x = 2 and x = −3.",
              "Cancel x − 2 to get (x + 2)/(x + 3), retaining both exclusions."
            ],
            "id": "algebra2.5.1e1",
            "topic": [
              4,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "Which two values are excluded from 5/(x² − 25)?",
            "options": [
              "0 and 5",
              "−5 and 5",
              "−25 and 25",
              "0 and 25"
            ],
            "answer": "−5 and 5",
            "hint": "A rational expression is a quotient of polynomials.",
            "steps": [
              "A rational expression is a quotient of polynomials.",
              "The denominator factors as (x − 5)(x + 5)."
            ],
            "id": "algebra2.5.1e2",
            "topic": [
              4,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "Solve 8/(x − 1) = 2.",
            "options": [
              "3",
              "4",
              "5",
              "6"
            ],
            "answer": "5",
            "hint": "A rational expression is a quotient of polynomials.",
            "steps": [
              "A rational expression is a quotient of polynomials.",
              "8 = 2(x − 1) gives x − 1 = 4."
            ],
            "id": "algebra2.5.1e3",
            "topic": [
              4,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "What is the horizontal asymptote of (3x + 4)/(2x − 1)?",
            "options": [
              "y = 0",
              "y = 2/3",
              "y = −4",
              "y = 3/2"
            ],
            "answer": "y = 3/2",
            "hint": "A rational expression is a quotient of polynomials.",
            "steps": [
              "A rational expression is a quotient of polynomials.",
              "The leading-term ratio is 3x/(2x) = 3/2."
            ],
            "id": "algebra2.5.1e4",
            "topic": [
              4,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "What is 1/x + 1/(2x) for x ≠ 0?",
            "options": [
              "1/(3x)",
              "3/(2x)",
              "2/(3x)",
              "2/x"
            ],
            "answer": "3/(2x)",
            "hint": "To add fractions, rewrite them with a common denominator.",
            "steps": [
              "To add fractions, rewrite them with a common denominator.",
              "Use 2/(2x) + 1/(2x) = 3/(2x)."
            ],
            "id": "algebra2.5.2e0",
            "topic": [
              4,
              1
            ]
          },
          {
            "type": "order",
            "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Solve 2/x + 1/3 = 1, with x nonzero.",
            "options": [
              "The common denominator is 3x.",
              "Multiply every term by 3x to obtain 6 + x = 3x.",
              "Solve x = 3 and check 2/3 + 1/3 = 1."
            ],
            "answer": [
              "The common denominator is 3x.",
              "Multiply every term by 3x to obtain 6 + x = 3x.",
              "Solve x = 3 and check 2/3 + 1/3 = 1."
            ],
            "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
            "steps": [
              "The common denominator is 3x.",
              "Multiply every term by 3x to obtain 6 + x = 3x.",
              "Solve x = 3 and check 2/3 + 1/3 = 1."
            ],
            "id": "algebra2.5.2e1",
            "topic": [
              4,
              1
            ]
          },
          {
            "type": "choice",
            "prompt": "Where is the hole in y = (x² − 1)/(x − 1)?",
            "options": [
              "(1, 2)",
              "(1, 0)",
              "(−1, 2)",
              "(0, 1)"
            ],
            "answer": "(1, 2)",
            "hint": "To add fractions, rewrite them with a common denominator.",
            "steps": [
              "To add fractions, rewrite them with a common denominator.",
              "The reduced rule x + 1 would output 2 at the excluded input 1."
            ],
            "id": "algebra2.5.2e4",
            "topic": [
              4,
              1
            ]
          },
          {
            "type": "choice",
            "prompt": "For f(x) = 4/(x − 3) + 2, what are the asymptotes?",
            "options": [
              "x = −3, y = 2",
              "x = 3, y = −2",
              "x = 2, y = 3",
              "x = 3, y = 2"
            ],
            "answer": "x = 3, y = 2",
            "hint": "An input canceled out completely from the denominator usually leaves a hole in the graph.",
            "steps": [
              "An input canceled out completely from the denominator usually leaves a hole in the graph.",
              "The denominator vanishes at 3 and the fraction tends to zero for large |x|."
            ],
            "id": "algebra2.5.3e0",
            "topic": [
              4,
              2
            ]
          },
          {
            "type": "order",
            "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Analyze f(x) = (2x² − 2x)/(x² − 1).",
            "options": [
              "Reduce to 2x/(x + 1) after canceling x − 1, while excluding ±1.",
              "The hole is at (1, 1) and the vertical asymptote is x = −1.",
              "The numerator and denominator have equal degree, giving horizontal asymptote y = 2."
            ],
            "answer": [
              "Reduce to 2x/(x + 1) after canceling x − 1, while excluding ±1.",
              "The hole is at (1, 1) and the vertical asymptote is x = −1.",
              "The numerator and denominator have equal degree, giving horizontal asymptote y = 2."
            ],
            "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
            "steps": [
              "Reduce to 2x/(x + 1) after canceling x − 1, while excluding ±1.",
              "The hole is at (1, 1) and the vertical asymptote is x = −1.",
              "The numerator and denominator have equal degree, giving horizontal asymptote y = 2."
            ],
            "id": "algebra2.5.3e1",
            "topic": [
              4,
              2
            ]
          },
          {
            "type": "choice",
            "prompt": "For a fixed 240-mile trip, what is the time if speed increases from 40 to 60 mph?",
            "options": [
              "6 hours",
              "4 hours",
              "8 hours",
              "3 hours"
            ],
            "answer": "4 hours",
            "hint": "An input canceled out completely from the denominator usually leaves a hole in the graph.",
            "steps": [
              "An input canceled out completely from the denominator usually leaves a hole in the graph.",
              "Time equals distance divided by speed, so 240/60 = 4 hours."
            ],
            "id": "algebra2.5.3e4",
            "topic": [
              4,
              2
            ]
          },
          {
            "type": "choice",
            "prompt": "y varies inversely with x and y = 8 when x = 3. Find y when x = 12.",
            "options": [
              "2",
              "4",
              "24",
              "32"
            ],
            "answer": "2",
            "hint": "When a product stays constant, one variable varies inversely with the other: y = k/x.",
            "steps": [
              "When a product stays constant, one variable varies inversely with the other: y = k/x.",
              "The product xy stays 24, so y = 24/12 = 2."
            ],
            "id": "algebra2.5.4e0",
            "topic": [
              4,
              3
            ]
          },
          {
            "type": "order",
            "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Two printers finish a batch alone in 6 and 3 minutes. How long together at constant rates?",
            "options": [
              "Their rates are 1/6 and 1/3 batch per minute.",
              "Together they print 1/2 batch per minute.",
              "One batch takes 1 ÷ (1/2) = 2 minutes."
            ],
            "answer": [
              "Their rates are 1/6 and 1/3 batch per minute.",
              "Together they print 1/2 batch per minute.",
              "One batch takes 1 ÷ (1/2) = 2 minutes."
            ],
            "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
            "steps": [
              "Their rates are 1/6 and 1/3 batch per minute.",
              "Together they print 1/2 batch per minute.",
              "One batch takes 1 ÷ (1/2) = 2 minutes."
            ],
            "id": "algebra2.5.4e1",
            "topic": [
              4,
              3
            ]
          },
          {
            "type": "choice",
            "prompt": "Which input must be excluded from (x² − 16)/(x − 4)?",
            "options": [
              "−4",
              "0",
              "4",
              "16"
            ],
            "answer": "4",
            "hint": "A rational expression is a quotient of polynomials.",
            "steps": [
              "A rational expression is a quotient of polynomials.",
              "At x = 4 the original denominator vanishes."
            ],
            "id": "algebra2.4.er0.0",
            "topic": [
              4,
              0
            ]
          },
          {
            "type": "order",
            "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Simplify (x² − 4)/(x² + x − 6).",
            "options": [
              "Factor to get (x − 2)(x + 2) divided by (x − 2)(x + 3).",
              "The original expression excludes x = 2 and x = −3.",
              "Cancel x − 2 to get (x + 2)/(x + 3), retaining both exclusions."
            ],
            "answer": [
              "Factor to get (x − 2)(x + 2) divided by (x − 2)(x + 3).",
              "The original expression excludes x = 2 and x = −3.",
              "Cancel x − 2 to get (x + 2)/(x + 3), retaining both exclusions."
            ],
            "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
            "steps": [
              "Factor to get (x − 2)(x + 2) divided by (x − 2)(x + 3).",
              "The original expression excludes x = 2 and x = −3.",
              "Cancel x − 2 to get (x + 2)/(x + 3), retaining both exclusions."
            ],
            "id": "algebra2.4.er0.1",
            "topic": [
              4,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "Which two values are excluded from 5/(x² − 25)?",
            "options": [
              "0 and 5",
              "−5 and 5",
              "−25 and 25",
              "0 and 25"
            ],
            "answer": "−5 and 5",
            "hint": "A rational expression is a quotient of polynomials.",
            "steps": [
              "A rational expression is a quotient of polynomials.",
              "The denominator factors as (x − 5)(x + 5)."
            ],
            "id": "algebra2.4.er0.2",
            "topic": [
              4,
              0
            ]
          },
          {
            "type": "numeric",
            "prompt": "Let f(x) = 6/(x − 7) + 9. What is the vertical asymptote’s x-coordinate?",
            "answer": 7,
            "hint": "The denominator shows where the function is undefined. Its fractional part approaches zero far from that input.",
            "steps": [
              "The denominator shows where the function is undefined. Its fractional part approaches zero far from that input.",
              "The denominator vanishes at 7 while its numerator is 6."
            ],
            "id": "algebra2.4.eextra0.0.0",
            "topic": [
              4,
              2
            ]
          },
          {
            "type": "numeric",
            "prompt": "Let f(x) = 6/(x − 7) + 9. What is the horizontal asymptote’s y-coordinate?",
            "answer": 9,
            "hint": "The denominator shows where the function is undefined. Its fractional part approaches zero far from that input.",
            "steps": [
              "The denominator shows where the function is undefined. Its fractional part approaches zero far from that input.",
              "The fraction approaches zero as the magnitude of x grows, leaving 9."
            ],
            "id": "algebra2.4.eextra0.0.1",
            "topic": [
              4,
              2
            ]
          },
          {
            "type": "numeric",
            "prompt": "Let f(x) = 6/(x − 7) + 9. What is f(9)?",
            "answer": 12,
            "hint": "The denominator shows where the function is undefined. Its fractional part approaches zero far from that input.",
            "steps": [
              "The denominator shows where the function is undefined. Its fractional part approaches zero far from that input.",
              "The denominator is 2, so add 3 to 9."
            ],
            "id": "algebra2.4.eextra0.0.2",
            "topic": [
              4,
              2
            ]
          },
          {
            "type": "numeric",
            "prompt": "Let f(x) = 6/(x − 9) + 11. What is the vertical asymptote’s x-coordinate?",
            "answer": 9,
            "hint": "The denominator shows where the function is undefined. Its fractional part approaches zero far from that input.",
            "steps": [
              "The denominator shows where the function is undefined. Its fractional part approaches zero far from that input.",
              "The denominator vanishes at 9 while its numerator is 6."
            ],
            "id": "algebra2.4.eextra0.1.0",
            "topic": [
              4,
              2
            ]
          },
          {
            "type": "numeric",
            "prompt": "Let f(x) = 6/(x − 9) + 11. What is the horizontal asymptote’s y-coordinate?",
            "answer": 11,
            "hint": "The denominator shows where the function is undefined. Its fractional part approaches zero far from that input.",
            "steps": [
              "The denominator shows where the function is undefined. Its fractional part approaches zero far from that input.",
              "The fraction approaches zero as the magnitude of x grows, leaving 11."
            ],
            "id": "algebra2.4.eextra0.1.1",
            "topic": [
              4,
              2
            ]
          },
          {
            "type": "numeric",
            "prompt": "Let f(x) = 6/(x − 9) + 11. What is f(11)?",
            "answer": 14,
            "hint": "The denominator shows where the function is undefined. Its fractional part approaches zero far from that input.",
            "steps": [
              "The denominator shows where the function is undefined. Its fractional part approaches zero far from that input.",
              "The denominator is 2, so add 3 to 11."
            ],
            "id": "algebra2.4.eextra0.1.2",
            "topic": [
              4,
              2
            ]
          }
        ]
      }
    },
    {
      "title": "Radicals and rational exponents",
      "summary": "Move between roots and powers, solve radical equations, and use inverse relationships with restricted domains.",
      "lessons": [
        {
          "title": "Rational exponents",
          "body": "For a positive base, a power aᵐ⁄ⁿ means take the nth root and raise it to power m. A negative exponent takes the reciprocal. With real numbers, even roots require a nonnegative radicand; odd roots also allow negative radicands.",
          "example": "Evaluate 27 raised to the power −2/3.",
          "steps": [
            "Take the cube root of 27 to get 3.",
            "Square to get 9.",
            "The negative exponent takes the reciprocal, giving 1/9."
          ],
          "activity": {
            "kind": "match",
            "title": "Match the results",
            "prompt": "Match each prompt with its correct result.",
            "pairs": [
              {
                "label": "What is 16 raised to the power 3/4?",
                "answer": "8"
              },
              {
                "label": "What is the real cube root of −125?",
                "answer": "−5"
              },
              {
                "label": "Simplify 3√12 + √27.",
                "answer": "9√3"
              }
            ],
            "hint": "For a positive base, a power aᵐ⁄ⁿ means take the nth root and raise it to power m.",
            "solution": "Read the worked example again to check the method."
          },
          "questions": [
            {
              "type": "choice",
              "prompt": "What is 16 raised to the power 3/4?",
              "options": [
                "4",
                "8",
                "12",
                "64"
              ],
              "answer": "8",
              "hint": "For a positive base, a power aᵐ⁄ⁿ means take the nth root and raise it to power m.",
              "steps": [
                "For a positive base, a power aᵐ⁄ⁿ means take the nth root and raise it to power m.",
                "The fourth root of 16 is 2 and 2³ = 8."
              ],
              "id": "algebra2.6.1q0",
              "topic": [
                5,
                0
              ]
            },
            {
              "type": "order",
              "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Evaluate 27 raised to the power −2/3.",
              "options": [
                "Take the cube root of 27 to get 3.",
                "Square to get 9.",
                "The negative exponent takes the reciprocal, giving 1/9."
              ],
              "answer": [
                "Take the cube root of 27 to get 3.",
                "Square to get 9.",
                "The negative exponent takes the reciprocal, giving 1/9."
              ],
              "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
              "steps": [
                "Take the cube root of 27 to get 3.",
                "Square to get 9.",
                "The negative exponent takes the reciprocal, giving 1/9."
              ],
              "id": "algebra2.6.1q1",
              "topic": [
                5,
                0
              ]
            },
            {
              "type": "choice",
              "prompt": "What is the real cube root of −125?",
              "options": [
                "5",
                "−5",
                "−25",
                "No real value"
              ],
              "answer": "−5",
              "hint": "For a positive base, a power aᵐ⁄ⁿ means take the nth root and raise it to power m.",
              "steps": [
                "For a positive base, a power aᵐ⁄ⁿ means take the nth root and raise it to power m.",
                "(−5)³ = −125."
              ],
              "id": "algebra2.6.1q2",
              "topic": [
                5,
                0
              ]
            },
            {
              "type": "choice",
              "prompt": "Simplify 3√12 + √27.",
              "options": [
                "6√3",
                "4√39",
                "9√3",
                "15√3"
              ],
              "answer": "9√3",
              "hint": "For a positive base, a power aᵐ⁄ⁿ means take the nth root and raise it to power m.",
              "steps": [
                "For a positive base, a power aᵐ⁄ⁿ means take the nth root and raise it to power m.",
                "3√12 = 6√3 and √27 = 3√3."
              ],
              "id": "algebra2.6.1q3",
              "topic": [
                5,
                0
              ]
            },
            {
              "type": "choice",
              "prompt": "What is the domain of √(4 − x)?",
              "options": [
                "x ≤ 4",
                "x ≥ 4",
                "x < 0",
                "All real x"
              ],
              "answer": "x ≤ 4",
              "hint": "For a positive base, a power aᵐ⁄ⁿ means take the nth root and raise it to power m.",
              "steps": [
                "For a positive base, a power aᵐ⁄ⁿ means take the nth root and raise it to power m.",
                "The condition 4 − x ≥ 0 is equivalent to x ≤ 4."
              ],
              "id": "algebra2.6.1q4",
              "topic": [
                5,
                0
              ]
            }
          ],
          "mathWise": {
            "id": "z3_CCC-x_QA",
            "title": "Rational exponents"
          }
        },
        {
          "title": "Simplifying and combining radicals",
          "body": "Extract perfect-power factors from a radical. After simplification you can add like radicals by adding their coefficients. For any real x, √(x²) = |x| because the principal square root is nonnegative.",
          "example": "Simplify √72 − √8.",
          "steps": [
            "Write 72 = 36 × 2 and 8 = 4 × 2.",
            "Take the square roots of the perfect squares to get 6√2 − 2√2.",
            "Combine the coefficients to obtain 4√2."
          ],
          "activity": {
            "kind": "match",
            "title": "Match the results",
            "prompt": "Match each prompt with its correct result.",
            "pairs": [
              {
                "label": "What is √(49x²) for all real x?",
                "answer": "7|x|"
              },
              {
                "label": "What is the real cube root of −125?",
                "answer": "−5"
              },
              {
                "label": "Simplify 3√12 + √27.",
                "answer": "9√3"
              }
            ],
            "hint": "Extract perfect-power factors from a radical.",
            "solution": "Read the worked example again to check the method."
          },
          "questions": [
            {
              "type": "choice",
              "prompt": "What is √(49x²) for all real x?",
              "options": [
                "49x",
                "7x",
                "7|x|",
                "49|x|"
              ],
              "answer": "7|x|",
              "hint": "Extract perfect-power factors from a radical.",
              "steps": [
                "Extract perfect-power factors from a radical.",
                "The principal square root equals 7 times the nonnegative magnitude of x."
              ],
              "id": "algebra2.6.2q0",
              "topic": [
                5,
                1
              ]
            },
            {
              "type": "order",
              "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Simplify √72 − √8.",
              "options": [
                "Write 72 = 36 × 2 and 8 = 4 × 2.",
                "Take the square roots of the perfect squares to get 6√2 − 2√2.",
                "Combine the coefficients to obtain 4√2."
              ],
              "answer": [
                "Write 72 = 36 × 2 and 8 = 4 × 2.",
                "Take the square roots of the perfect squares to get 6√2 − 2√2.",
                "Combine the coefficients to obtain 4√2."
              ],
              "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
              "steps": [
                "Write 72 = 36 × 2 and 8 = 4 × 2.",
                "Take the square roots of the perfect squares to get 6√2 − 2√2.",
                "Combine the coefficients to obtain 4√2."
              ],
              "id": "algebra2.6.2q1",
              "topic": [
                5,
                1
              ]
            },
            {
              "type": "choice",
              "prompt": "Simplify 3√12 + √27.",
              "options": [
                "6√3",
                "4√39",
                "9√3",
                "15√3"
              ],
              "answer": "9√3",
              "hint": "Extract perfect-power factors from a radical.",
              "steps": [
                "Extract perfect-power factors from a radical.",
                "3√12 = 6√3 and √27 = 3√3."
              ],
              "id": "algebra2.6.2q2",
              "topic": [
                5,
                1
              ]
            },
            {
              "type": "choice",
              "prompt": "What is the domain of √(4 − x)?",
              "options": [
                "x ≤ 4",
                "x ≥ 4",
                "x < 0",
                "All real x"
              ],
              "answer": "x ≤ 4",
              "hint": "Extract perfect-power factors from a radical.",
              "steps": [
                "Extract perfect-power factors from a radical.",
                "The condition 4 − x ≥ 0 is equivalent to x ≤ 4."
              ],
              "id": "algebra2.6.2q3",
              "topic": [
                5,
                1
              ]
            },
            {
              "type": "choice",
              "prompt": "Solve √(2x + 1) = 5.",
              "options": [
                "13",
                "10",
                "24",
                "12"
              ],
              "answer": "12",
              "hint": "Extract perfect-power factors from a radical.",
              "steps": [
                "Extract perfect-power factors from a radical.",
                "2x + 1 = 25 gives x = 12, which checks."
              ],
              "id": "algebra2.6.2q4",
              "topic": [
                5,
                1
              ]
            }
          ],
          "mathWise": {
            "id": "CRl1vbsEzfE",
            "title": "Radical expressions and simplification"
          }
        },
        {
          "title": "Solving radical equations",
          "body": "Isolate an even root before raising both sides to an even power. Squaring loses sign information, so candidates must satisfy the original equation. Testing the sign of the other side can expose an extraneous candidate early.",
          "example": "Solve √(x + 6) = x.",
          "steps": [
            "The right side must be nonnegative. Squaring gives x + 6 = x².",
            "Factor x² − x − 6 as (x − 3)(x + 2), giving 3 and −2.",
            "Only 3 satisfies the original equation, since √9 = 3."
          ],
          "activity": {
            "kind": "match",
            "title": "Match the results",
            "prompt": "Match each prompt with its correct result.",
            "pairs": [
              {
                "label": "Which value satisfies √(x + 2) = x?",
                "answer": "2"
              },
              {
                "label": "What is the real cube root of −125?",
                "answer": "−5"
              },
              {
                "label": "Simplify 3√12 + √27.",
                "answer": "9√3"
              }
            ],
            "hint": "Isolate an even root before raising both sides to an even power.",
            "solution": "Read the worked example again to check the method."
          },
          "questions": [
            {
              "type": "choice",
              "prompt": "Which value satisfies √(x + 2) = x?",
              "options": [
                "−2",
                "−1",
                "1",
                "2"
              ],
              "answer": "2",
              "hint": "Isolate an even root before raising both sides to an even power.",
              "steps": [
                "Isolate an even root before raising both sides to an even power.",
                "√4 = 2. The other squared-equation candidate, −1, fails the sign check."
              ],
              "id": "algebra2.6.3q0",
              "topic": [
                5,
                2
              ]
            },
            {
              "type": "order",
              "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Solve √(x + 6) = x.",
              "options": [
                "The right side must be nonnegative. Squaring gives x + 6 = x².",
                "Factor x² − x − 6 as (x − 3)(x + 2), giving 3 and −2.",
                "Only 3 satisfies the original equation, since √9 = 3."
              ],
              "answer": [
                "The right side must be nonnegative. Squaring gives x + 6 = x².",
                "Factor x² − x − 6 as (x − 3)(x + 2), giving 3 and −2.",
                "Only 3 satisfies the original equation, since √9 = 3."
              ],
              "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
              "steps": [
                "The right side must be nonnegative. Squaring gives x + 6 = x².",
                "Factor x² − x − 6 as (x − 3)(x + 2), giving 3 and −2.",
                "Only 3 satisfies the original equation, since √9 = 3."
              ],
              "id": "algebra2.6.3q1",
              "topic": [
                5,
                2
              ]
            },
            {
              "type": "choice",
              "prompt": "What is the domain of √(4 − x)?",
              "options": [
                "x ≤ 4",
                "x ≥ 4",
                "x < 0",
                "All real x"
              ],
              "answer": "x ≤ 4",
              "hint": "Isolate an even root before raising both sides to an even power.",
              "steps": [
                "Isolate an even root before raising both sides to an even power.",
                "The condition 4 − x ≥ 0 is equivalent to x ≤ 4."
              ],
              "id": "algebra2.6.3q2",
              "topic": [
                5,
                2
              ]
            },
            {
              "type": "choice",
              "prompt": "Solve √(2x + 1) = 5.",
              "options": [
                "13",
                "10",
                "24",
                "12"
              ],
              "answer": "12",
              "hint": "Isolate an even root before raising both sides to an even power.",
              "steps": [
                "Isolate an even root before raising both sides to an even power.",
                "2x + 1 = 25 gives x = 12, which checks."
              ],
              "id": "algebra2.6.3q3",
              "topic": [
                5,
                2
              ]
            },
            {
              "type": "choice",
              "prompt": "For positive x, simplify x raised to 1/2 times x raised to 1/3.",
              "options": [
                "x raised to 1/6",
                "x raised to 5/6",
                "x raised to 2/5",
                "x raised to 3/2"
              ],
              "answer": "x raised to 5/6",
              "hint": "Isolate an even root before raising both sides to an even power.",
              "steps": [
                "Isolate an even root before raising both sides to an even power.",
                "Add exponents of the common base: 1/2 + 1/3 = 5/6."
              ],
              "id": "algebra2.6.3q4",
              "topic": [
                5,
                2
              ]
            }
          ],
          "mathWise": {
            "id": "pFFoAGIEyJc",
            "title": "Radical equations and extraneous solutions"
          }
        },
        {
          "title": "Inverse power and root functions",
          "body": "A square function must have a restricted domain to have an inverse function. Restricting to inputs at or above the vertex selects the right-hand branch. The original range becomes the inverse domain.",
          "example": "Find the inverse of f(x) = (x − 2)² + 3 on x ≥ 2.",
          "steps": [
            "Set y − 3 = (x − 2)².",
            "Because x − 2 ≥ 0, take the principal root: x − 2 = √(y − 3).",
            "The inverse is f⁻¹(x) = 2 + √(x − 3), defined for x ≥ 3."
          ],
          "activity": {
            "kind": "match",
            "title": "Match the results",
            "prompt": "Match each prompt with its correct result.",
            "pairs": [
              {
                "label": "What is the inverse of f(x) = x³ + 5 on all real numbers?",
                "answer": "∛(x − 5)"
              },
              {
                "label": "What is the real cube root of −125?",
                "answer": "−5"
              },
              {
                "label": "Simplify 3√12 + √27.",
                "answer": "9√3"
              }
            ],
            "hint": "A square function must have a restricted domain to have an inverse function.",
            "solution": "Read the worked example again to check the method."
          },
          "questions": [
            {
              "type": "choice",
              "prompt": "What is the inverse of f(x) = x³ + 5 on all real numbers?",
              "options": [
                "∛(x − 5)",
                "∛x + 5",
                "(x − 5)³",
                "∛(x + 5)"
              ],
              "answer": "∛(x − 5)",
              "hint": "A square function must have a restricted domain to have an inverse function.",
              "steps": [
                "A square function must have a restricted domain to have an inverse function.",
                "Undo addition by subtracting 5, then undo the cube by taking a cube root."
              ],
              "id": "algebra2.6.4q0",
              "topic": [
                5,
                3
              ]
            },
            {
              "type": "order",
              "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Find the inverse of f(x) = (x − 2)² + 3 on x ≥ 2.",
              "options": [
                "Set y − 3 = (x − 2)².",
                "Because x − 2 ≥ 0, take the principal root: x − 2 = √(y − 3).",
                "The inverse is f⁻¹(x) = 2 + √(x − 3), defined for x ≥ 3."
              ],
              "answer": [
                "Set y − 3 = (x − 2)².",
                "Because x − 2 ≥ 0, take the principal root: x − 2 = √(y − 3).",
                "The inverse is f⁻¹(x) = 2 + √(x − 3), defined for x ≥ 3."
              ],
              "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
              "steps": [
                "Set y − 3 = (x − 2)².",
                "Because x − 2 ≥ 0, take the principal root: x − 2 = √(y − 3).",
                "The inverse is f⁻¹(x) = 2 + √(x − 3), defined for x ≥ 3."
              ],
              "id": "algebra2.6.4q1",
              "topic": [
                5,
                3
              ]
            },
            {
              "type": "choice",
              "prompt": "Solve √(2x + 1) = 5.",
              "options": [
                "13",
                "10",
                "24",
                "12"
              ],
              "answer": "12",
              "hint": "A square function must have a restricted domain to have an inverse function.",
              "steps": [
                "A square function must have a restricted domain to have an inverse function.",
                "2x + 1 = 25 gives x = 12, which checks."
              ],
              "id": "algebra2.6.4q2",
              "topic": [
                5,
                3
              ]
            },
            {
              "type": "choice",
              "prompt": "For positive x, simplify x raised to 1/2 times x raised to 1/3.",
              "options": [
                "x raised to 1/6",
                "x raised to 5/6",
                "x raised to 2/5",
                "x raised to 3/2"
              ],
              "answer": "x raised to 5/6",
              "hint": "A square function must have a restricted domain to have an inverse function.",
              "steps": [
                "A square function must have a restricted domain to have an inverse function.",
                "Add exponents of the common base: 1/2 + 1/3 = 5/6."
              ],
              "id": "algebra2.6.4q3",
              "topic": [
                5,
                3
              ]
            },
            {
              "type": "choice",
              "prompt": "What is the real cube root of −125?",
              "options": [
                "5",
                "−5",
                "−25",
                "No real value"
              ],
              "answer": "−5",
              "hint": "A square function must have a restricted domain to have an inverse function.",
              "steps": [
                "A square function must have a restricted domain to have an inverse function.",
                "(−5)³ = −125."
              ],
              "id": "algebra2.6.4q4",
              "topic": [
                5,
                3
              ]
            }
          ]
        }
      ],
      "practiceTest": {
        "count": 12,
        "questions": [
          {
            "type": "choice",
            "prompt": "What is 16 raised to the power 3/4?",
            "options": [
              "4",
              "8",
              "12",
              "64"
            ],
            "answer": "8",
            "hint": "For a positive base, a power aᵐ⁄ⁿ means take the nth root and raise it to power m.",
            "steps": [
              "For a positive base, a power aᵐ⁄ⁿ means take the nth root and raise it to power m.",
              "The fourth root of 16 is 2 and 2³ = 8."
            ],
            "id": "algebra2.6.1p0",
            "topic": [
              5,
              0
            ]
          },
          {
            "type": "order",
            "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Evaluate 27 raised to the power −2/3.",
            "options": [
              "Take the cube root of 27 to get 3.",
              "Square to get 9.",
              "The negative exponent takes the reciprocal, giving 1/9."
            ],
            "answer": [
              "Take the cube root of 27 to get 3.",
              "Square to get 9.",
              "The negative exponent takes the reciprocal, giving 1/9."
            ],
            "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
            "steps": [
              "Take the cube root of 27 to get 3.",
              "Square to get 9.",
              "The negative exponent takes the reciprocal, giving 1/9."
            ],
            "id": "algebra2.6.1p1",
            "topic": [
              5,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "What is the real cube root of −125?",
            "options": [
              "5",
              "−5",
              "−25",
              "No real value"
            ],
            "answer": "−5",
            "hint": "For a positive base, a power aᵐ⁄ⁿ means take the nth root and raise it to power m.",
            "steps": [
              "For a positive base, a power aᵐ⁄ⁿ means take the nth root and raise it to power m.",
              "(−5)³ = −125."
            ],
            "id": "algebra2.6.1p2",
            "topic": [
              5,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "Simplify 3√12 + √27.",
            "options": [
              "6√3",
              "4√39",
              "9√3",
              "15√3"
            ],
            "answer": "9√3",
            "hint": "For a positive base, a power aᵐ⁄ⁿ means take the nth root and raise it to power m.",
            "steps": [
              "For a positive base, a power aᵐ⁄ⁿ means take the nth root and raise it to power m.",
              "3√12 = 6√3 and √27 = 3√3."
            ],
            "id": "algebra2.6.1p3",
            "topic": [
              5,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "What is the domain of √(4 − x)?",
            "options": [
              "x ≤ 4",
              "x ≥ 4",
              "x < 0",
              "All real x"
            ],
            "answer": "x ≤ 4",
            "hint": "For a positive base, a power aᵐ⁄ⁿ means take the nth root and raise it to power m.",
            "steps": [
              "For a positive base, a power aᵐ⁄ⁿ means take the nth root and raise it to power m.",
              "The condition 4 − x ≥ 0 is equivalent to x ≤ 4."
            ],
            "id": "algebra2.6.1p4",
            "topic": [
              5,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "What is √(49x²) for all real x?",
            "options": [
              "49x",
              "7x",
              "7|x|",
              "49|x|"
            ],
            "answer": "7|x|",
            "hint": "Extract perfect-power factors from a radical.",
            "steps": [
              "Extract perfect-power factors from a radical.",
              "The principal square root equals 7 times the nonnegative magnitude of x."
            ],
            "id": "algebra2.6.2p0",
            "topic": [
              5,
              1
            ]
          },
          {
            "type": "order",
            "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Simplify √72 − √8.",
            "options": [
              "Write 72 = 36 × 2 and 8 = 4 × 2.",
              "Take the square roots of the perfect squares to get 6√2 − 2√2.",
              "Combine the coefficients to obtain 4√2."
            ],
            "answer": [
              "Write 72 = 36 × 2 and 8 = 4 × 2.",
              "Take the square roots of the perfect squares to get 6√2 − 2√2.",
              "Combine the coefficients to obtain 4√2."
            ],
            "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
            "steps": [
              "Write 72 = 36 × 2 and 8 = 4 × 2.",
              "Take the square roots of the perfect squares to get 6√2 − 2√2.",
              "Combine the coefficients to obtain 4√2."
            ],
            "id": "algebra2.6.2p1",
            "topic": [
              5,
              1
            ]
          },
          {
            "type": "choice",
            "prompt": "Solve √(2x + 1) = 5.",
            "options": [
              "13",
              "10",
              "24",
              "12"
            ],
            "answer": "12",
            "hint": "Extract perfect-power factors from a radical.",
            "steps": [
              "Extract perfect-power factors from a radical.",
              "2x + 1 = 25 gives x = 12, which checks."
            ],
            "id": "algebra2.6.2p4",
            "topic": [
              5,
              1
            ]
          },
          {
            "type": "choice",
            "prompt": "Which value satisfies √(x + 2) = x?",
            "options": [
              "−2",
              "−1",
              "1",
              "2"
            ],
            "answer": "2",
            "hint": "Isolate an even root before raising both sides to an even power.",
            "steps": [
              "Isolate an even root before raising both sides to an even power.",
              "√4 = 2. The other squared-equation candidate, −1, fails the sign check."
            ],
            "id": "algebra2.6.3p0",
            "topic": [
              5,
              2
            ]
          },
          {
            "type": "order",
            "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Solve √(x + 6) = x.",
            "options": [
              "The right side must be nonnegative. Squaring gives x + 6 = x².",
              "Factor x² − x − 6 as (x − 3)(x + 2), giving 3 and −2.",
              "Only 3 satisfies the original equation, since √9 = 3."
            ],
            "answer": [
              "The right side must be nonnegative. Squaring gives x + 6 = x².",
              "Factor x² − x − 6 as (x − 3)(x + 2), giving 3 and −2.",
              "Only 3 satisfies the original equation, since √9 = 3."
            ],
            "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
            "steps": [
              "The right side must be nonnegative. Squaring gives x + 6 = x².",
              "Factor x² − x − 6 as (x − 3)(x + 2), giving 3 and −2.",
              "Only 3 satisfies the original equation, since √9 = 3."
            ],
            "id": "algebra2.6.3p1",
            "topic": [
              5,
              2
            ]
          },
          {
            "type": "choice",
            "prompt": "For positive x, simplify x raised to 1/2 times x raised to 1/3.",
            "options": [
              "x raised to 1/6",
              "x raised to 5/6",
              "x raised to 2/5",
              "x raised to 3/2"
            ],
            "answer": "x raised to 5/6",
            "hint": "Isolate an even root before raising both sides to an even power.",
            "steps": [
              "Isolate an even root before raising both sides to an even power.",
              "Add exponents of the common base: 1/2 + 1/3 = 5/6."
            ],
            "id": "algebra2.6.3p4",
            "topic": [
              5,
              2
            ]
          },
          {
            "type": "choice",
            "prompt": "What is the inverse of f(x) = x³ + 5 on all real numbers?",
            "options": [
              "∛(x − 5)",
              "∛x + 5",
              "(x − 5)³",
              "∛(x + 5)"
            ],
            "answer": "∛(x − 5)",
            "hint": "A square function must have a restricted domain to have an inverse function.",
            "steps": [
              "A square function must have a restricted domain to have an inverse function.",
              "Undo addition by subtracting 5, then undo the cube by taking a cube root."
            ],
            "id": "algebra2.6.4p0",
            "topic": [
              5,
              3
            ]
          },
          {
            "type": "order",
            "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Find the inverse of f(x) = (x − 2)² + 3 on x ≥ 2.",
            "options": [
              "Set y − 3 = (x − 2)².",
              "Because x − 2 ≥ 0, take the principal root: x − 2 = √(y − 3).",
              "The inverse is f⁻¹(x) = 2 + √(x − 3), defined for x ≥ 3."
            ],
            "answer": [
              "Set y − 3 = (x − 2)².",
              "Because x − 2 ≥ 0, take the principal root: x − 2 = √(y − 3).",
              "The inverse is f⁻¹(x) = 2 + √(x − 3), defined for x ≥ 3."
            ],
            "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
            "steps": [
              "Set y − 3 = (x − 2)².",
              "Because x − 2 ≥ 0, take the principal root: x − 2 = √(y − 3).",
              "The inverse is f⁻¹(x) = 2 + √(x − 3), defined for x ≥ 3."
            ],
            "id": "algebra2.6.4p1",
            "topic": [
              5,
              3
            ]
          },
          {
            "type": "choice",
            "prompt": "Solve √(x + 6) = x over the real numbers. Does a negative value of x satisfy the original equation?",
            "answer": "No",
            "hint": "The square root on the left is nonnegative, so any solution must have x ≥ 0. Check candidates after squaring.",
            "steps": [
              "The square root on the left is nonnegative, so any solution must have x ≥ 0. Check candidates after squaring.",
              "The right side would be negative, while the square root cannot be negative."
            ],
            "options": [
              "No",
              "Yes"
            ],
            "id": "algebra2.5.pextra0.0.0",
            "topic": [
              5,
              2
            ]
          },
          {
            "type": "numeric",
            "prompt": "Solve √(x + 6) = x over the real numbers. What is the positive solution?",
            "answer": 3,
            "hint": "The square root on the left is nonnegative, so any solution must have x ≥ 0. Check candidates after squaring.",
            "steps": [
              "The square root on the left is nonnegative, so any solution must have x ≥ 0. Check candidates after squaring.",
              "Squaring gives x² − x − 6 = (x − 3)(x + 2). The nonnegative root checks."
            ],
            "id": "algebra2.5.pextra0.0.1",
            "topic": [
              5,
              2
            ]
          },
          {
            "type": "numeric",
            "prompt": "Solve √(x + 6) = x over the real numbers. What candidate from the squared equation must be rejected?",
            "answer": -2,
            "hint": "The square root on the left is nonnegative, so any solution must have x ≥ 0. Check candidates after squaring.",
            "steps": [
              "The square root on the left is nonnegative, so any solution must have x ≥ 0. Check candidates after squaring.",
              "The second factor gives a negative root, which fails the original equation."
            ],
            "id": "algebra2.5.pextra0.0.2",
            "topic": [
              5,
              2
            ]
          },
          {
            "type": "choice",
            "prompt": "Solve √(x + 20) = x over the real numbers. Does a negative value of x satisfy the original equation?",
            "answer": "No",
            "hint": "The square root on the left is nonnegative, so any solution must have x ≥ 0. Check candidates after squaring.",
            "steps": [
              "The square root on the left is nonnegative, so any solution must have x ≥ 0. Check candidates after squaring.",
              "The right side would be negative, while the square root cannot be negative."
            ],
            "options": [
              "No",
              "Yes"
            ],
            "id": "algebra2.5.pextra0.1.0",
            "topic": [
              5,
              2
            ]
          },
          {
            "type": "numeric",
            "prompt": "Solve √(x + 20) = x over the real numbers. What is the positive solution?",
            "answer": 5,
            "hint": "The square root on the left is nonnegative, so any solution must have x ≥ 0. Check candidates after squaring.",
            "steps": [
              "The square root on the left is nonnegative, so any solution must have x ≥ 0. Check candidates after squaring.",
              "Squaring gives x² − x − 20 = (x − 5)(x + 4). The nonnegative root checks."
            ],
            "id": "algebra2.5.pextra0.1.1",
            "topic": [
              5,
              2
            ]
          },
          {
            "type": "numeric",
            "prompt": "Solve √(x + 20) = x over the real numbers. What candidate from the squared equation must be rejected?",
            "answer": -4,
            "hint": "The square root on the left is nonnegative, so any solution must have x ≥ 0. Check candidates after squaring.",
            "steps": [
              "The square root on the left is nonnegative, so any solution must have x ≥ 0. Check candidates after squaring.",
              "The second factor gives a negative root, which fails the original equation."
            ],
            "id": "algebra2.5.pextra0.1.2",
            "topic": [
              5,
              2
            ]
          }
        ]
      },
      "unitExam": {
        "count": 16,
        "questions": [
          {
            "type": "choice",
            "prompt": "What is 16 raised to the power 3/4?",
            "options": [
              "4",
              "8",
              "12",
              "64"
            ],
            "answer": "8",
            "hint": "For a positive base, a power aᵐ⁄ⁿ means take the nth root and raise it to power m.",
            "steps": [
              "For a positive base, a power aᵐ⁄ⁿ means take the nth root and raise it to power m.",
              "The fourth root of 16 is 2 and 2³ = 8."
            ],
            "id": "algebra2.6.1e0",
            "topic": [
              5,
              0
            ]
          },
          {
            "type": "order",
            "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Evaluate 27 raised to the power −2/3.",
            "options": [
              "Take the cube root of 27 to get 3.",
              "Square to get 9.",
              "The negative exponent takes the reciprocal, giving 1/9."
            ],
            "answer": [
              "Take the cube root of 27 to get 3.",
              "Square to get 9.",
              "The negative exponent takes the reciprocal, giving 1/9."
            ],
            "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
            "steps": [
              "Take the cube root of 27 to get 3.",
              "Square to get 9.",
              "The negative exponent takes the reciprocal, giving 1/9."
            ],
            "id": "algebra2.6.1e1",
            "topic": [
              5,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "What is the real cube root of −125?",
            "options": [
              "5",
              "−5",
              "−25",
              "No real value"
            ],
            "answer": "−5",
            "hint": "For a positive base, a power aᵐ⁄ⁿ means take the nth root and raise it to power m.",
            "steps": [
              "For a positive base, a power aᵐ⁄ⁿ means take the nth root and raise it to power m.",
              "(−5)³ = −125."
            ],
            "id": "algebra2.6.1e2",
            "topic": [
              5,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "Simplify 3√12 + √27.",
            "options": [
              "6√3",
              "4√39",
              "9√3",
              "15√3"
            ],
            "answer": "9√3",
            "hint": "For a positive base, a power aᵐ⁄ⁿ means take the nth root and raise it to power m.",
            "steps": [
              "For a positive base, a power aᵐ⁄ⁿ means take the nth root and raise it to power m.",
              "3√12 = 6√3 and √27 = 3√3."
            ],
            "id": "algebra2.6.1e3",
            "topic": [
              5,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "What is the domain of √(4 − x)?",
            "options": [
              "x ≤ 4",
              "x ≥ 4",
              "x < 0",
              "All real x"
            ],
            "answer": "x ≤ 4",
            "hint": "For a positive base, a power aᵐ⁄ⁿ means take the nth root and raise it to power m.",
            "steps": [
              "For a positive base, a power aᵐ⁄ⁿ means take the nth root and raise it to power m.",
              "The condition 4 − x ≥ 0 is equivalent to x ≤ 4."
            ],
            "id": "algebra2.6.1e4",
            "topic": [
              5,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "What is √(49x²) for all real x?",
            "options": [
              "49x",
              "7x",
              "7|x|",
              "49|x|"
            ],
            "answer": "7|x|",
            "hint": "Extract perfect-power factors from a radical.",
            "steps": [
              "Extract perfect-power factors from a radical.",
              "The principal square root equals 7 times the nonnegative magnitude of x."
            ],
            "id": "algebra2.6.2e0",
            "topic": [
              5,
              1
            ]
          },
          {
            "type": "order",
            "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Simplify √72 − √8.",
            "options": [
              "Write 72 = 36 × 2 and 8 = 4 × 2.",
              "Take the square roots of the perfect squares to get 6√2 − 2√2.",
              "Combine the coefficients to obtain 4√2."
            ],
            "answer": [
              "Write 72 = 36 × 2 and 8 = 4 × 2.",
              "Take the square roots of the perfect squares to get 6√2 − 2√2.",
              "Combine the coefficients to obtain 4√2."
            ],
            "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
            "steps": [
              "Write 72 = 36 × 2 and 8 = 4 × 2.",
              "Take the square roots of the perfect squares to get 6√2 − 2√2.",
              "Combine the coefficients to obtain 4√2."
            ],
            "id": "algebra2.6.2e1",
            "topic": [
              5,
              1
            ]
          },
          {
            "type": "choice",
            "prompt": "Solve √(2x + 1) = 5.",
            "options": [
              "13",
              "10",
              "24",
              "12"
            ],
            "answer": "12",
            "hint": "Extract perfect-power factors from a radical.",
            "steps": [
              "Extract perfect-power factors from a radical.",
              "2x + 1 = 25 gives x = 12, which checks."
            ],
            "id": "algebra2.6.2e4",
            "topic": [
              5,
              1
            ]
          },
          {
            "type": "choice",
            "prompt": "Which value satisfies √(x + 2) = x?",
            "options": [
              "−2",
              "−1",
              "1",
              "2"
            ],
            "answer": "2",
            "hint": "Isolate an even root before raising both sides to an even power.",
            "steps": [
              "Isolate an even root before raising both sides to an even power.",
              "√4 = 2. The other squared-equation candidate, −1, fails the sign check."
            ],
            "id": "algebra2.6.3e0",
            "topic": [
              5,
              2
            ]
          },
          {
            "type": "order",
            "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Solve √(x + 6) = x.",
            "options": [
              "The right side must be nonnegative. Squaring gives x + 6 = x².",
              "Factor x² − x − 6 as (x − 3)(x + 2), giving 3 and −2.",
              "Only 3 satisfies the original equation, since √9 = 3."
            ],
            "answer": [
              "The right side must be nonnegative. Squaring gives x + 6 = x².",
              "Factor x² − x − 6 as (x − 3)(x + 2), giving 3 and −2.",
              "Only 3 satisfies the original equation, since √9 = 3."
            ],
            "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
            "steps": [
              "The right side must be nonnegative. Squaring gives x + 6 = x².",
              "Factor x² − x − 6 as (x − 3)(x + 2), giving 3 and −2.",
              "Only 3 satisfies the original equation, since √9 = 3."
            ],
            "id": "algebra2.6.3e1",
            "topic": [
              5,
              2
            ]
          },
          {
            "type": "choice",
            "prompt": "For positive x, simplify x raised to 1/2 times x raised to 1/3.",
            "options": [
              "x raised to 1/6",
              "x raised to 5/6",
              "x raised to 2/5",
              "x raised to 3/2"
            ],
            "answer": "x raised to 5/6",
            "hint": "Isolate an even root before raising both sides to an even power.",
            "steps": [
              "Isolate an even root before raising both sides to an even power.",
              "Add exponents of the common base: 1/2 + 1/3 = 5/6."
            ],
            "id": "algebra2.6.3e4",
            "topic": [
              5,
              2
            ]
          },
          {
            "type": "choice",
            "prompt": "What is the inverse of f(x) = x³ + 5 on all real numbers?",
            "options": [
              "∛(x − 5)",
              "∛x + 5",
              "(x − 5)³",
              "∛(x + 5)"
            ],
            "answer": "∛(x − 5)",
            "hint": "A square function must have a restricted domain to have an inverse function.",
            "steps": [
              "A square function must have a restricted domain to have an inverse function.",
              "Undo addition by subtracting 5, then undo the cube by taking a cube root."
            ],
            "id": "algebra2.6.4e0",
            "topic": [
              5,
              3
            ]
          },
          {
            "type": "order",
            "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Find the inverse of f(x) = (x − 2)² + 3 on x ≥ 2.",
            "options": [
              "Set y − 3 = (x − 2)².",
              "Because x − 2 ≥ 0, take the principal root: x − 2 = √(y − 3).",
              "The inverse is f⁻¹(x) = 2 + √(x − 3), defined for x ≥ 3."
            ],
            "answer": [
              "Set y − 3 = (x − 2)².",
              "Because x − 2 ≥ 0, take the principal root: x − 2 = √(y − 3).",
              "The inverse is f⁻¹(x) = 2 + √(x − 3), defined for x ≥ 3."
            ],
            "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
            "steps": [
              "Set y − 3 = (x − 2)².",
              "Because x − 2 ≥ 0, take the principal root: x − 2 = √(y − 3).",
              "The inverse is f⁻¹(x) = 2 + √(x − 3), defined for x ≥ 3."
            ],
            "id": "algebra2.6.4e1",
            "topic": [
              5,
              3
            ]
          },
          {
            "type": "choice",
            "prompt": "What is 16 raised to the power 3/4?",
            "options": [
              "4",
              "8",
              "12",
              "64"
            ],
            "answer": "8",
            "hint": "For a positive base, a power aᵐ⁄ⁿ means take the nth root and raise it to power m.",
            "steps": [
              "For a positive base, a power aᵐ⁄ⁿ means take the nth root and raise it to power m.",
              "The fourth root of 16 is 2 and 2³ = 8."
            ],
            "id": "algebra2.5.er0.0",
            "topic": [
              5,
              0
            ]
          },
          {
            "type": "order",
            "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Evaluate 27 raised to the power −2/3.",
            "options": [
              "Take the cube root of 27 to get 3.",
              "Square to get 9.",
              "The negative exponent takes the reciprocal, giving 1/9."
            ],
            "answer": [
              "Take the cube root of 27 to get 3.",
              "Square to get 9.",
              "The negative exponent takes the reciprocal, giving 1/9."
            ],
            "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
            "steps": [
              "Take the cube root of 27 to get 3.",
              "Square to get 9.",
              "The negative exponent takes the reciprocal, giving 1/9."
            ],
            "id": "algebra2.5.er0.1",
            "topic": [
              5,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "What is the real cube root of −125?",
            "options": [
              "5",
              "−5",
              "−25",
              "No real value"
            ],
            "answer": "−5",
            "hint": "For a positive base, a power aᵐ⁄ⁿ means take the nth root and raise it to power m.",
            "steps": [
              "For a positive base, a power aᵐ⁄ⁿ means take the nth root and raise it to power m.",
              "(−5)³ = −125."
            ],
            "id": "algebra2.5.er0.2",
            "topic": [
              5,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "Solve √(x + 42) = x over the real numbers. Does a negative value of x satisfy the original equation?",
            "answer": "No",
            "hint": "The square root on the left is nonnegative, so any solution must have x ≥ 0. Check candidates after squaring.",
            "steps": [
              "The square root on the left is nonnegative, so any solution must have x ≥ 0. Check candidates after squaring.",
              "The right side would be negative, while the square root cannot be negative."
            ],
            "options": [
              "No",
              "Yes"
            ],
            "id": "algebra2.5.eextra0.0.0",
            "topic": [
              5,
              2
            ]
          },
          {
            "type": "numeric",
            "prompt": "Solve √(x + 42) = x over the real numbers. What is the positive solution?",
            "answer": 7,
            "hint": "The square root on the left is nonnegative, so any solution must have x ≥ 0. Check candidates after squaring.",
            "steps": [
              "The square root on the left is nonnegative, so any solution must have x ≥ 0. Check candidates after squaring.",
              "Squaring gives x² − x − 42 = (x − 7)(x + 6). The nonnegative root checks."
            ],
            "id": "algebra2.5.eextra0.0.1",
            "topic": [
              5,
              2
            ]
          },
          {
            "type": "numeric",
            "prompt": "Solve √(x + 42) = x over the real numbers. What candidate from the squared equation must be rejected?",
            "answer": -6,
            "hint": "The square root on the left is nonnegative, so any solution must have x ≥ 0. Check candidates after squaring.",
            "steps": [
              "The square root on the left is nonnegative, so any solution must have x ≥ 0. Check candidates after squaring.",
              "The second factor gives a negative root, which fails the original equation."
            ],
            "id": "algebra2.5.eextra0.0.2",
            "topic": [
              5,
              2
            ]
          },
          {
            "type": "choice",
            "prompt": "Solve √(x + 72) = x over the real numbers. Does a negative value of x satisfy the original equation?",
            "answer": "No",
            "hint": "The square root on the left is nonnegative, so any solution must have x ≥ 0. Check candidates after squaring.",
            "steps": [
              "The square root on the left is nonnegative, so any solution must have x ≥ 0. Check candidates after squaring.",
              "The right side would be negative, while the square root cannot be negative."
            ],
            "options": [
              "No",
              "Yes"
            ],
            "id": "algebra2.5.eextra0.1.0",
            "topic": [
              5,
              2
            ]
          },
          {
            "type": "numeric",
            "prompt": "Solve √(x + 72) = x over the real numbers. What is the positive solution?",
            "answer": 9,
            "hint": "The square root on the left is nonnegative, so any solution must have x ≥ 0. Check candidates after squaring.",
            "steps": [
              "The square root on the left is nonnegative, so any solution must have x ≥ 0. Check candidates after squaring.",
              "Squaring gives x² − x − 72 = (x − 9)(x + 8). The nonnegative root checks."
            ],
            "id": "algebra2.5.eextra0.1.1",
            "topic": [
              5,
              2
            ]
          },
          {
            "type": "numeric",
            "prompt": "Solve √(x + 72) = x over the real numbers. What candidate from the squared equation must be rejected?",
            "answer": -8,
            "hint": "The square root on the left is nonnegative, so any solution must have x ≥ 0. Check candidates after squaring.",
            "steps": [
              "The square root on the left is nonnegative, so any solution must have x ≥ 0. Check candidates after squaring.",
              "The second factor gives a negative root, which fails the original equation."
            ],
            "id": "algebra2.5.eextra0.1.2",
            "topic": [
              5,
              2
            ]
          }
        ]
      }
    },
    {
      "title": "Exponential and logarithmic models",
      "summary": "Model repeated percentage change, use logarithms as inverses, and solve for unknown time.",
      "lessons": [
        {
          "title": "Growth factors and decay factors",
          "body": "An exponential model y = a·bˣ repeats a constant factor b over each unit interval. For a percentage rate r expressed as a decimal, growth uses b = 1 + r and decay uses b = 1 − r. The parameter a is the initial amount.",
          "example": "A $1,200 device loses 15% of its value each year. Model its value after two years.",
          "steps": [
            "The yearly retention factor is 1 − 0.15 = 0.85.",
            "The model is V(t) = 1200(0.85)ᵗ.",
            "At t = 2, V = 1200(0.7225) = 867 dollars."
          ],
          "activity": {
            "kind": "match",
            "title": "Match the results",
            "prompt": "Match each prompt with its correct result.",
            "pairs": [
              {
                "label": "Which factor represents a 7% increase per period?",
                "answer": "1.07"
              },
              {
                "label": "A quantity halves every 3 hours. What fraction remains after 9 hours?",
                "answer": "1/8"
              },
              {
                "label": "What is log₁₀(1000)?",
                "answer": "3"
              }
            ],
            "hint": "An exponential model y = a·bˣ repeats a constant factor b over each unit interval.",
            "solution": "Read the worked example again to check the method."
          },
          "questions": [
            {
              "type": "choice",
              "prompt": "Which factor represents a 7% increase per period?",
              "options": [
                "0.07",
                "0.93",
                "1.07",
                "7"
              ],
              "answer": "1.07",
              "hint": "An exponential model y = a·bˣ repeats a constant factor b over each unit interval.",
              "steps": [
                "An exponential model y = a·bˣ repeats a constant factor b over each unit interval.",
                "The new amount is 100% + 7% = 107% of the old one."
              ],
              "id": "algebra2.7.1q0",
              "topic": [
                6,
                0
              ]
            },
            {
              "type": "order",
              "prompt": "Rebuild the worked solution in the sequence shown in your lesson. A $1,200 device loses 15% of its value each year. Model its value after two years.",
              "options": [
                "The yearly retention factor is 1 − 0.15 = 0.85.",
                "The model is V(t) = 1200(0.85)ᵗ.",
                "At t = 2, V = 1200(0.7225) = 867 dollars."
              ],
              "answer": [
                "The yearly retention factor is 1 − 0.15 = 0.85.",
                "The model is V(t) = 1200(0.85)ᵗ.",
                "At t = 2, V = 1200(0.7225) = 867 dollars."
              ],
              "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
              "steps": [
                "The yearly retention factor is 1 − 0.15 = 0.85.",
                "The model is V(t) = 1200(0.85)ᵗ.",
                "At t = 2, V = 1200(0.7225) = 867 dollars."
              ],
              "id": "algebra2.7.1q1",
              "topic": [
                6,
                0
              ]
            },
            {
              "type": "choice",
              "prompt": "A quantity halves every 3 hours. What fraction remains after 9 hours?",
              "options": [
                "1/3",
                "1/6",
                "1/8",
                "1/9"
              ],
              "answer": "1/8",
              "hint": "An exponential model y = a·bˣ repeats a constant factor b over each unit interval.",
              "steps": [
                "An exponential model y = a·bˣ repeats a constant factor b over each unit interval.",
                "Three half-lives give (1/2)³ = 1/8."
              ],
              "id": "algebra2.7.1q2",
              "topic": [
                6,
                0
              ]
            },
            {
              "type": "choice",
              "prompt": "What is log₁₀(1000)?",
              "options": [
                "3",
                "10",
                "100",
                "1/3"
              ],
              "answer": "3",
              "hint": "An exponential model y = a·bˣ repeats a constant factor b over each unit interval.",
              "steps": [
                "An exponential model y = a·bˣ repeats a constant factor b over each unit interval.",
                "10³ = 1000."
              ],
              "id": "algebra2.7.1q3",
              "topic": [
                6,
                0
              ]
            },
            {
              "type": "choice",
              "prompt": "Which equals ln(a/b) for positive a and b?",
              "options": [
                "ln(a)/ln(b)",
                "ln(a) + ln(b)",
                "ln(b) − ln(a)",
                "ln(a) − ln(b)"
              ],
              "answer": "ln(a) − ln(b)",
              "hint": "An exponential model y = a·bˣ repeats a constant factor b over each unit interval.",
              "steps": [
                "An exponential model y = a·bˣ repeats a constant factor b over each unit interval.",
                "The quotient rule subtracts the logarithm of the denominator."
              ],
              "id": "algebra2.7.1q4",
              "topic": [
                6,
                0
              ]
            }
          ],
          "mathWise": {
            "id": "C5jnasB2x5Y",
            "title": "Exponential models and compound growth"
          }
        },
        {
          "title": "Compound interest and the number e",
          "body": "For an annual nominal rate r compounded n times per year, each period multiplies the balance by 1 + r/n. After t years there are nt periods. In the continuous-compounding limit the model becomes A = Peʳᵗ.",
          "example": "Invest $1,000 at 8% nominal interest compounded quarterly for one year.",
          "steps": [
            "Each quarter earns 0.08/4 = 0.02 of the current balance.",
            "Four periods give A = 1000(1.02)⁴.",
            "Round the final amount to $1,082.43."
          ],
          "activity": {
            "kind": "match",
            "title": "Match the results",
            "prompt": "Match each prompt with its correct result.",
            "pairs": [
              {
                "label": "In five years of monthly compounding, how many periods occur?",
                "answer": "60"
              },
              {
                "label": "A quantity halves every 3 hours. What fraction remains after 9 hours?",
                "answer": "1/8"
              },
              {
                "label": "What is log₁₀(1000)?",
                "answer": "3"
              }
            ],
            "hint": "For an annual nominal rate r compounded n times per year, each period multiplies the balance by 1 + r/n.",
            "solution": "Read the worked example again to check the method."
          },
          "questions": [
            {
              "type": "choice",
              "prompt": "In five years of monthly compounding, how many periods occur?",
              "options": [
                "12",
                "17",
                "50",
                "60"
              ],
              "answer": "60",
              "hint": "For an annual nominal rate r compounded n times per year, each period multiplies the balance by 1 + r/n.",
              "steps": [
                "For an annual nominal rate r compounded n times per year, each period multiplies the balance by 1 + r/n.",
                "There are 12 × 5 = 60 months."
              ],
              "id": "algebra2.7.2q0",
              "topic": [
                6,
                1
              ]
            },
            {
              "type": "order",
              "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Invest $1,000 at 8% nominal interest compounded quarterly for one year.",
              "options": [
                "Each quarter earns 0.08/4 = 0.02 of the current balance.",
                "Four periods give A = 1000(1.02)⁴.",
                "Round the final amount to $1,082.43."
              ],
              "answer": [
                "Each quarter earns 0.08/4 = 0.02 of the current balance.",
                "Four periods give A = 1000(1.02)⁴.",
                "Round the final amount to $1,082.43."
              ],
              "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
              "steps": [
                "Each quarter earns 0.08/4 = 0.02 of the current balance.",
                "Four periods give A = 1000(1.02)⁴.",
                "Round the final amount to $1,082.43."
              ],
              "id": "algebra2.7.2q1",
              "topic": [
                6,
                1
              ]
            },
            {
              "type": "choice",
              "prompt": "What is log₁₀(1000)?",
              "options": [
                "3",
                "10",
                "100",
                "1/3"
              ],
              "answer": "3",
              "hint": "For an annual nominal rate r compounded n times per year, each period multiplies the balance by 1 + r/n.",
              "steps": [
                "For an annual nominal rate r compounded n times per year, each period multiplies the balance by 1 + r/n.",
                "10³ = 1000."
              ],
              "id": "algebra2.7.2q2",
              "topic": [
                6,
                1
              ]
            },
            {
              "type": "choice",
              "prompt": "Which equals ln(a/b) for positive a and b?",
              "options": [
                "ln(a)/ln(b)",
                "ln(a) + ln(b)",
                "ln(b) − ln(a)",
                "ln(a) − ln(b)"
              ],
              "answer": "ln(a) − ln(b)",
              "hint": "For an annual nominal rate r compounded n times per year, each period multiplies the balance by 1 + r/n.",
              "steps": [
                "For an annual nominal rate r compounded n times per year, each period multiplies the balance by 1 + r/n.",
                "The quotient rule subtracts the logarithm of the denominator."
              ],
              "id": "algebra2.7.2q3",
              "topic": [
                6,
                1
              ]
            },
            {
              "type": "choice",
              "prompt": "A quantity increases from 80 to 92 in one period. What is its growth factor?",
              "options": [
                "0.15",
                "1.15",
                "1.12",
                "12"
              ],
              "answer": "1.15",
              "hint": "For an annual nominal rate r compounded n times per year, each period multiplies the balance by 1 + r/n.",
              "steps": [
                "For an annual nominal rate r compounded n times per year, each period multiplies the balance by 1 + r/n.",
                "Divide the new value by the old: 92/80 = 1.15."
              ],
              "id": "algebra2.7.2q4",
              "topic": [
                6,
                1
              ]
            }
          ],
          "mathWise": {
            "id": "C5jnasB2x5Y",
            "title": "Exponential models and compound growth"
          }
        },
        {
          "title": "Logarithms and their laws",
          "body": "The statement log base b of x equals y means bʸ = x, where b > 0, b ≠ 1, and x > 0. Multiplication inside a log becomes addition of logs; division becomes subtraction; an exponent on a positive argument becomes a multiplier.",
          "example": "Solve log₂(x) + log₂(x − 2) = 3.",
          "steps": [
            "Both arguments must be positive, so x > 2.",
            "Combine to get log₂(x(x − 2)) = 3, hence x(x − 2) = 8.",
            "Factor (x − 4)(x + 2) = 0 and retain x = 4."
          ],
          "activity": {
            "kind": "match",
            "title": "Match the results",
            "prompt": "Match each prompt with its correct result.",
            "pairs": [
              {
                "label": "What is log₃(1/9)?",
                "answer": "−2"
              },
              {
                "label": "A quantity halves every 3 hours. What fraction remains after 9 hours?",
                "answer": "1/8"
              },
              {
                "label": "What is log₁₀(1000)?",
                "answer": "3"
              }
            ],
            "hint": "The statement log base b of x equals y means bʸ = x, where b > 0, b ≠ 1, and x > 0.",
            "solution": "Read the worked example again to check the method."
          },
          "questions": [
            {
              "type": "choice",
              "prompt": "What is log₃(1/9)?",
              "options": [
                "−2",
                "−3",
                "2",
                "1/3"
              ],
              "answer": "−2",
              "hint": "The statement log base b of x equals y means bʸ = x, where b > 0, b ≠ 1, and x > 0.",
              "steps": [
                "The statement log base b of x equals y means bʸ = x, where b > 0, b ≠ 1, and x > 0.",
                "3⁻² = 1/9."
              ],
              "id": "algebra2.7.3q0",
              "topic": [
                6,
                2
              ]
            },
            {
              "type": "order",
              "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Solve log₂(x) + log₂(x − 2) = 3.",
              "options": [
                "Both arguments must be positive, so x > 2.",
                "Combine to get log₂(x(x − 2)) = 3, hence x(x − 2) = 8.",
                "Factor (x − 4)(x + 2) = 0 and retain x = 4."
              ],
              "answer": [
                "Both arguments must be positive, so x > 2.",
                "Combine to get log₂(x(x − 2)) = 3, hence x(x − 2) = 8.",
                "Factor (x − 4)(x + 2) = 0 and retain x = 4."
              ],
              "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
              "steps": [
                "Both arguments must be positive, so x > 2.",
                "Combine to get log₂(x(x − 2)) = 3, hence x(x − 2) = 8.",
                "Factor (x − 4)(x + 2) = 0 and retain x = 4."
              ],
              "id": "algebra2.7.3q1",
              "topic": [
                6,
                2
              ]
            },
            {
              "type": "choice",
              "prompt": "Which equals ln(a/b) for positive a and b?",
              "options": [
                "ln(a)/ln(b)",
                "ln(a) + ln(b)",
                "ln(b) − ln(a)",
                "ln(a) − ln(b)"
              ],
              "answer": "ln(a) − ln(b)",
              "hint": "The statement log base b of x equals y means bʸ = x, where b > 0, b ≠ 1, and x > 0.",
              "steps": [
                "The statement log base b of x equals y means bʸ = x, where b > 0, b ≠ 1, and x > 0.",
                "The quotient rule subtracts the logarithm of the denominator."
              ],
              "id": "algebra2.7.3q2",
              "topic": [
                6,
                2
              ]
            },
            {
              "type": "choice",
              "prompt": "A quantity increases from 80 to 92 in one period. What is its growth factor?",
              "options": [
                "0.15",
                "1.15",
                "1.12",
                "12"
              ],
              "answer": "1.15",
              "hint": "The statement log base b of x equals y means bʸ = x, where b > 0, b ≠ 1, and x > 0.",
              "steps": [
                "The statement log base b of x equals y means bʸ = x, where b > 0, b ≠ 1, and x > 0.",
                "Divide the new value by the old: 92/80 = 1.15."
              ],
              "id": "algebra2.7.3q3",
              "topic": [
                6,
                2
              ]
            },
            {
              "type": "choice",
              "prompt": "Which expression solves 3ᵗ = 20?",
              "options": [
                "ln(3)/ln(20)",
                "ln(60)",
                "ln(20)/ln(3)",
                "20/3"
              ],
              "answer": "ln(20)/ln(3)",
              "hint": "The statement log base b of x equals y means bʸ = x, where b > 0, b ≠ 1, and x > 0.",
              "steps": [
                "The statement log base b of x equals y means bʸ = x, where b > 0, b ≠ 1, and x > 0.",
                "Taking logs gives t ln(3) = ln(20)."
              ],
              "id": "algebra2.7.3q4",
              "topic": [
                6,
                2
              ]
            }
          ],
          "mathWise": {
            "id": "aaSAqGxViNc",
            "title": "Logarithm rules and change of base"
          }
        },
        {
          "title": "Solving exponential equations",
          "body": "Use a common base when possible. Otherwise take logarithms of both sides and bring the unknown exponent down using the power rule. Any log base gives the same time when used consistently.",
          "example": "How long does 500(1.04)ᵗ take to reach 800?",
          "steps": [
            "Divide by 500 to get 1.04ᵗ = 1.6.",
            "Take natural logs: t ln(1.04) = ln(1.6).",
            "Divide to get t ≈ 11.98 time units, about 12."
          ],
          "activity": {
            "kind": "match",
            "title": "Match the results",
            "prompt": "Match each prompt with its correct result.",
            "pairs": [
              {
                "label": "Solve 5·2ˣ = 80.",
                "answer": "4"
              },
              {
                "label": "A quantity halves every 3 hours. What fraction remains after 9 hours?",
                "answer": "1/8"
              },
              {
                "label": "What is log₁₀(1000)?",
                "answer": "3"
              }
            ],
            "hint": "Use a common base when possible.",
            "solution": "Read the worked example again to check the method."
          },
          "questions": [
            {
              "type": "choice",
              "prompt": "Solve 5·2ˣ = 80.",
              "options": [
                "3",
                "4",
                "5",
                "16"
              ],
              "answer": "4",
              "hint": "Use a common base when possible.",
              "steps": [
                "Use a common base when possible.",
                "Divide by 5 to get 2ˣ = 16 = 2⁴."
              ],
              "id": "algebra2.7.4q0",
              "topic": [
                6,
                3
              ]
            },
            {
              "type": "order",
              "prompt": "Rebuild the worked solution in the sequence shown in your lesson. How long does 500(1.04)ᵗ take to reach 800?",
              "options": [
                "Divide by 500 to get 1.04ᵗ = 1.6.",
                "Take natural logs: t ln(1.04) = ln(1.6).",
                "Divide to get t ≈ 11.98 time units, about 12."
              ],
              "answer": [
                "Divide by 500 to get 1.04ᵗ = 1.6.",
                "Take natural logs: t ln(1.04) = ln(1.6).",
                "Divide to get t ≈ 11.98 time units, about 12."
              ],
              "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
              "steps": [
                "Divide by 500 to get 1.04ᵗ = 1.6.",
                "Take natural logs: t ln(1.04) = ln(1.6).",
                "Divide to get t ≈ 11.98 time units, about 12."
              ],
              "id": "algebra2.7.4q1",
              "topic": [
                6,
                3
              ]
            },
            {
              "type": "choice",
              "prompt": "A quantity increases from 80 to 92 in one period. What is its growth factor?",
              "options": [
                "0.15",
                "1.15",
                "1.12",
                "12"
              ],
              "answer": "1.15",
              "hint": "Use a common base when possible.",
              "steps": [
                "Use a common base when possible.",
                "Divide the new value by the old: 92/80 = 1.15."
              ],
              "id": "algebra2.7.4q2",
              "topic": [
                6,
                3
              ]
            },
            {
              "type": "choice",
              "prompt": "Which expression solves 3ᵗ = 20?",
              "options": [
                "ln(3)/ln(20)",
                "ln(60)",
                "ln(20)/ln(3)",
                "20/3"
              ],
              "answer": "ln(20)/ln(3)",
              "hint": "Use a common base when possible.",
              "steps": [
                "Use a common base when possible.",
                "Taking logs gives t ln(3) = ln(20)."
              ],
              "id": "algebra2.7.4q3",
              "topic": [
                6,
                3
              ]
            },
            {
              "type": "choice",
              "prompt": "A quantity halves every 3 hours. What fraction remains after 9 hours?",
              "options": [
                "1/3",
                "1/6",
                "1/8",
                "1/9"
              ],
              "answer": "1/8",
              "hint": "Use a common base when possible.",
              "steps": [
                "Use a common base when possible.",
                "Three half-lives give (1/2)³ = 1/8."
              ],
              "id": "algebra2.7.4q4",
              "topic": [
                6,
                3
              ]
            }
          ],
          "mathWise": {
            "id": "rBnQiLa2TYo",
            "title": "Solving exponential and logarithmic equations"
          }
        }
      ],
      "practiceTest": {
        "count": 12,
        "questions": [
          {
            "type": "choice",
            "prompt": "Which factor represents a 7% increase per period?",
            "options": [
              "0.07",
              "0.93",
              "1.07",
              "7"
            ],
            "answer": "1.07",
            "hint": "An exponential model y = a·bˣ repeats a constant factor b over each unit interval.",
            "steps": [
              "An exponential model y = a·bˣ repeats a constant factor b over each unit interval.",
              "The new amount is 100% + 7% = 107% of the old one."
            ],
            "id": "algebra2.7.1p0",
            "topic": [
              6,
              0
            ]
          },
          {
            "type": "order",
            "prompt": "Rebuild the worked solution in the sequence shown in your lesson. A $1,200 device loses 15% of its value each year. Model its value after two years.",
            "options": [
              "The yearly retention factor is 1 − 0.15 = 0.85.",
              "The model is V(t) = 1200(0.85)ᵗ.",
              "At t = 2, V = 1200(0.7225) = 867 dollars."
            ],
            "answer": [
              "The yearly retention factor is 1 − 0.15 = 0.85.",
              "The model is V(t) = 1200(0.85)ᵗ.",
              "At t = 2, V = 1200(0.7225) = 867 dollars."
            ],
            "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
            "steps": [
              "The yearly retention factor is 1 − 0.15 = 0.85.",
              "The model is V(t) = 1200(0.85)ᵗ.",
              "At t = 2, V = 1200(0.7225) = 867 dollars."
            ],
            "id": "algebra2.7.1p1",
            "topic": [
              6,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "A quantity halves every 3 hours. What fraction remains after 9 hours?",
            "options": [
              "1/3",
              "1/6",
              "1/8",
              "1/9"
            ],
            "answer": "1/8",
            "hint": "An exponential model y = a·bˣ repeats a constant factor b over each unit interval.",
            "steps": [
              "An exponential model y = a·bˣ repeats a constant factor b over each unit interval.",
              "Three half-lives give (1/2)³ = 1/8."
            ],
            "id": "algebra2.7.1p2",
            "topic": [
              6,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "What is log₁₀(1000)?",
            "options": [
              "3",
              "10",
              "100",
              "1/3"
            ],
            "answer": "3",
            "hint": "An exponential model y = a·bˣ repeats a constant factor b over each unit interval.",
            "steps": [
              "An exponential model y = a·bˣ repeats a constant factor b over each unit interval.",
              "10³ = 1000."
            ],
            "id": "algebra2.7.1p3",
            "topic": [
              6,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "Which equals ln(a/b) for positive a and b?",
            "options": [
              "ln(a)/ln(b)",
              "ln(a) + ln(b)",
              "ln(b) − ln(a)",
              "ln(a) − ln(b)"
            ],
            "answer": "ln(a) − ln(b)",
            "hint": "An exponential model y = a·bˣ repeats a constant factor b over each unit interval.",
            "steps": [
              "An exponential model y = a·bˣ repeats a constant factor b over each unit interval.",
              "The quotient rule subtracts the logarithm of the denominator."
            ],
            "id": "algebra2.7.1p4",
            "topic": [
              6,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "In five years of monthly compounding, how many periods occur?",
            "options": [
              "12",
              "17",
              "50",
              "60"
            ],
            "answer": "60",
            "hint": "For an annual nominal rate r compounded n times per year, each period multiplies the balance by 1 + r/n.",
            "steps": [
              "For an annual nominal rate r compounded n times per year, each period multiplies the balance by 1 + r/n.",
              "There are 12 × 5 = 60 months."
            ],
            "id": "algebra2.7.2p0",
            "topic": [
              6,
              1
            ]
          },
          {
            "type": "order",
            "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Invest $1,000 at 8% nominal interest compounded quarterly for one year.",
            "options": [
              "Each quarter earns 0.08/4 = 0.02 of the current balance.",
              "Four periods give A = 1000(1.02)⁴.",
              "Round the final amount to $1,082.43."
            ],
            "answer": [
              "Each quarter earns 0.08/4 = 0.02 of the current balance.",
              "Four periods give A = 1000(1.02)⁴.",
              "Round the final amount to $1,082.43."
            ],
            "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
            "steps": [
              "Each quarter earns 0.08/4 = 0.02 of the current balance.",
              "Four periods give A = 1000(1.02)⁴.",
              "Round the final amount to $1,082.43."
            ],
            "id": "algebra2.7.2p1",
            "topic": [
              6,
              1
            ]
          },
          {
            "type": "choice",
            "prompt": "A quantity increases from 80 to 92 in one period. What is its growth factor?",
            "options": [
              "0.15",
              "1.15",
              "1.12",
              "12"
            ],
            "answer": "1.15",
            "hint": "For an annual nominal rate r compounded n times per year, each period multiplies the balance by 1 + r/n.",
            "steps": [
              "For an annual nominal rate r compounded n times per year, each period multiplies the balance by 1 + r/n.",
              "Divide the new value by the old: 92/80 = 1.15."
            ],
            "id": "algebra2.7.2p4",
            "topic": [
              6,
              1
            ]
          },
          {
            "type": "choice",
            "prompt": "What is log₃(1/9)?",
            "options": [
              "−2",
              "−3",
              "2",
              "1/3"
            ],
            "answer": "−2",
            "hint": "The statement log base b of x equals y means bʸ = x, where b > 0, b ≠ 1, and x > 0.",
            "steps": [
              "The statement log base b of x equals y means bʸ = x, where b > 0, b ≠ 1, and x > 0.",
              "3⁻² = 1/9."
            ],
            "id": "algebra2.7.3p0",
            "topic": [
              6,
              2
            ]
          },
          {
            "type": "order",
            "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Solve log₂(x) + log₂(x − 2) = 3.",
            "options": [
              "Both arguments must be positive, so x > 2.",
              "Combine to get log₂(x(x − 2)) = 3, hence x(x − 2) = 8.",
              "Factor (x − 4)(x + 2) = 0 and retain x = 4."
            ],
            "answer": [
              "Both arguments must be positive, so x > 2.",
              "Combine to get log₂(x(x − 2)) = 3, hence x(x − 2) = 8.",
              "Factor (x − 4)(x + 2) = 0 and retain x = 4."
            ],
            "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
            "steps": [
              "Both arguments must be positive, so x > 2.",
              "Combine to get log₂(x(x − 2)) = 3, hence x(x − 2) = 8.",
              "Factor (x − 4)(x + 2) = 0 and retain x = 4."
            ],
            "id": "algebra2.7.3p1",
            "topic": [
              6,
              2
            ]
          },
          {
            "type": "choice",
            "prompt": "Which expression solves 3ᵗ = 20?",
            "options": [
              "ln(3)/ln(20)",
              "ln(60)",
              "ln(20)/ln(3)",
              "20/3"
            ],
            "answer": "ln(20)/ln(3)",
            "hint": "The statement log base b of x equals y means bʸ = x, where b > 0, b ≠ 1, and x > 0.",
            "steps": [
              "The statement log base b of x equals y means bʸ = x, where b > 0, b ≠ 1, and x > 0.",
              "Taking logs gives t ln(3) = ln(20)."
            ],
            "id": "algebra2.7.3p4",
            "topic": [
              6,
              2
            ]
          },
          {
            "type": "choice",
            "prompt": "Solve 5·2ˣ = 80.",
            "options": [
              "3",
              "4",
              "5",
              "16"
            ],
            "answer": "4",
            "hint": "Use a common base when possible.",
            "steps": [
              "Use a common base when possible.",
              "Divide by 5 to get 2ˣ = 16 = 2⁴."
            ],
            "id": "algebra2.7.4p0",
            "topic": [
              6,
              3
            ]
          },
          {
            "type": "order",
            "prompt": "Rebuild the worked solution in the sequence shown in your lesson. How long does 500(1.04)ᵗ take to reach 800?",
            "options": [
              "Divide by 500 to get 1.04ᵗ = 1.6.",
              "Take natural logs: t ln(1.04) = ln(1.6).",
              "Divide to get t ≈ 11.98 time units, about 12."
            ],
            "answer": [
              "Divide by 500 to get 1.04ᵗ = 1.6.",
              "Take natural logs: t ln(1.04) = ln(1.6).",
              "Divide to get t ≈ 11.98 time units, about 12."
            ],
            "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
            "steps": [
              "Divide by 500 to get 1.04ᵗ = 1.6.",
              "Take natural logs: t ln(1.04) = ln(1.6).",
              "Divide to get t ≈ 11.98 time units, about 12."
            ],
            "id": "algebra2.7.4p1",
            "topic": [
              6,
              3
            ]
          },
          {
            "type": "numeric",
            "prompt": "A counter starts at 3 and doubles each round. Model the count by C(t) = 3 · 2ᵗ. What is C(3)?",
            "answer": 24,
            "hint": "Divide by the starting count to isolate the power, then match the resulting number to a power of two.",
            "steps": [
              "Divide by the starting count to isolate the power, then match the resulting number to a power of two.",
              "Three doublings multiply the starting value by 8."
            ],
            "id": "algebra2.6.pextra0.0.0",
            "topic": [
              6,
              3
            ]
          },
          {
            "type": "numeric",
            "prompt": "A counter starts at 3 and doubles each round. Model the count by C(t) = 3 · 2ᵗ. What t gives C(t) = 48?",
            "answer": 4,
            "hint": "Divide by the starting count to isolate the power, then match the resulting number to a power of two.",
            "steps": [
              "Divide by the starting count to isolate the power, then match the resulting number to a power of two.",
              "Divide by 3. The remaining factor is 16 = 2⁴."
            ],
            "id": "algebra2.6.pextra0.0.1",
            "topic": [
              6,
              3
            ]
          },
          {
            "type": "numeric",
            "prompt": "A counter starts at 3 and doubles each round. Model the count by C(t) = 3 · 2ᵗ. What t gives C(t) = 96?",
            "answer": 5,
            "hint": "Divide by the starting count to isolate the power, then match the resulting number to a power of two.",
            "steps": [
              "Divide by the starting count to isolate the power, then match the resulting number to a power of two.",
              "The count has grown by a factor of 32 = 2⁵."
            ],
            "id": "algebra2.6.pextra0.0.2",
            "topic": [
              6,
              3
            ]
          },
          {
            "type": "numeric",
            "prompt": "A counter starts at 5 and doubles each round. Model the count by C(t) = 5 · 2ᵗ. What is C(3)?",
            "answer": 40,
            "hint": "Divide by the starting count to isolate the power, then match the resulting number to a power of two.",
            "steps": [
              "Divide by the starting count to isolate the power, then match the resulting number to a power of two.",
              "Three doublings multiply the starting value by 8."
            ],
            "id": "algebra2.6.pextra0.1.0",
            "topic": [
              6,
              3
            ]
          },
          {
            "type": "numeric",
            "prompt": "A counter starts at 5 and doubles each round. Model the count by C(t) = 5 · 2ᵗ. What t gives C(t) = 80?",
            "answer": 4,
            "hint": "Divide by the starting count to isolate the power, then match the resulting number to a power of two.",
            "steps": [
              "Divide by the starting count to isolate the power, then match the resulting number to a power of two.",
              "Divide by 5. The remaining factor is 16 = 2⁴."
            ],
            "id": "algebra2.6.pextra0.1.1",
            "topic": [
              6,
              3
            ]
          },
          {
            "type": "numeric",
            "prompt": "A counter starts at 5 and doubles each round. Model the count by C(t) = 5 · 2ᵗ. What t gives C(t) = 160?",
            "answer": 5,
            "hint": "Divide by the starting count to isolate the power, then match the resulting number to a power of two.",
            "steps": [
              "Divide by the starting count to isolate the power, then match the resulting number to a power of two.",
              "The count has grown by a factor of 32 = 2⁵."
            ],
            "id": "algebra2.6.pextra0.1.2",
            "topic": [
              6,
              3
            ]
          }
        ]
      },
      "unitExam": {
        "count": 16,
        "questions": [
          {
            "type": "choice",
            "prompt": "Which factor represents a 7% increase per period?",
            "options": [
              "0.07",
              "0.93",
              "1.07",
              "7"
            ],
            "answer": "1.07",
            "hint": "An exponential model y = a·bˣ repeats a constant factor b over each unit interval.",
            "steps": [
              "An exponential model y = a·bˣ repeats a constant factor b over each unit interval.",
              "The new amount is 100% + 7% = 107% of the old one."
            ],
            "id": "algebra2.7.1e0",
            "topic": [
              6,
              0
            ]
          },
          {
            "type": "order",
            "prompt": "Rebuild the worked solution in the sequence shown in your lesson. A $1,200 device loses 15% of its value each year. Model its value after two years.",
            "options": [
              "The yearly retention factor is 1 − 0.15 = 0.85.",
              "The model is V(t) = 1200(0.85)ᵗ.",
              "At t = 2, V = 1200(0.7225) = 867 dollars."
            ],
            "answer": [
              "The yearly retention factor is 1 − 0.15 = 0.85.",
              "The model is V(t) = 1200(0.85)ᵗ.",
              "At t = 2, V = 1200(0.7225) = 867 dollars."
            ],
            "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
            "steps": [
              "The yearly retention factor is 1 − 0.15 = 0.85.",
              "The model is V(t) = 1200(0.85)ᵗ.",
              "At t = 2, V = 1200(0.7225) = 867 dollars."
            ],
            "id": "algebra2.7.1e1",
            "topic": [
              6,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "A quantity halves every 3 hours. What fraction remains after 9 hours?",
            "options": [
              "1/3",
              "1/6",
              "1/8",
              "1/9"
            ],
            "answer": "1/8",
            "hint": "An exponential model y = a·bˣ repeats a constant factor b over each unit interval.",
            "steps": [
              "An exponential model y = a·bˣ repeats a constant factor b over each unit interval.",
              "Three half-lives give (1/2)³ = 1/8."
            ],
            "id": "algebra2.7.1e2",
            "topic": [
              6,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "What is log₁₀(1000)?",
            "options": [
              "3",
              "10",
              "100",
              "1/3"
            ],
            "answer": "3",
            "hint": "An exponential model y = a·bˣ repeats a constant factor b over each unit interval.",
            "steps": [
              "An exponential model y = a·bˣ repeats a constant factor b over each unit interval.",
              "10³ = 1000."
            ],
            "id": "algebra2.7.1e3",
            "topic": [
              6,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "Which equals ln(a/b) for positive a and b?",
            "options": [
              "ln(a)/ln(b)",
              "ln(a) + ln(b)",
              "ln(b) − ln(a)",
              "ln(a) − ln(b)"
            ],
            "answer": "ln(a) − ln(b)",
            "hint": "An exponential model y = a·bˣ repeats a constant factor b over each unit interval.",
            "steps": [
              "An exponential model y = a·bˣ repeats a constant factor b over each unit interval.",
              "The quotient rule subtracts the logarithm of the denominator."
            ],
            "id": "algebra2.7.1e4",
            "topic": [
              6,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "In five years of monthly compounding, how many periods occur?",
            "options": [
              "12",
              "17",
              "50",
              "60"
            ],
            "answer": "60",
            "hint": "For an annual nominal rate r compounded n times per year, each period multiplies the balance by 1 + r/n.",
            "steps": [
              "For an annual nominal rate r compounded n times per year, each period multiplies the balance by 1 + r/n.",
              "There are 12 × 5 = 60 months."
            ],
            "id": "algebra2.7.2e0",
            "topic": [
              6,
              1
            ]
          },
          {
            "type": "order",
            "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Invest $1,000 at 8% nominal interest compounded quarterly for one year.",
            "options": [
              "Each quarter earns 0.08/4 = 0.02 of the current balance.",
              "Four periods give A = 1000(1.02)⁴.",
              "Round the final amount to $1,082.43."
            ],
            "answer": [
              "Each quarter earns 0.08/4 = 0.02 of the current balance.",
              "Four periods give A = 1000(1.02)⁴.",
              "Round the final amount to $1,082.43."
            ],
            "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
            "steps": [
              "Each quarter earns 0.08/4 = 0.02 of the current balance.",
              "Four periods give A = 1000(1.02)⁴.",
              "Round the final amount to $1,082.43."
            ],
            "id": "algebra2.7.2e1",
            "topic": [
              6,
              1
            ]
          },
          {
            "type": "choice",
            "prompt": "A quantity increases from 80 to 92 in one period. What is its growth factor?",
            "options": [
              "0.15",
              "1.15",
              "1.12",
              "12"
            ],
            "answer": "1.15",
            "hint": "For an annual nominal rate r compounded n times per year, each period multiplies the balance by 1 + r/n.",
            "steps": [
              "For an annual nominal rate r compounded n times per year, each period multiplies the balance by 1 + r/n.",
              "Divide the new value by the old: 92/80 = 1.15."
            ],
            "id": "algebra2.7.2e4",
            "topic": [
              6,
              1
            ]
          },
          {
            "type": "choice",
            "prompt": "What is log₃(1/9)?",
            "options": [
              "−2",
              "−3",
              "2",
              "1/3"
            ],
            "answer": "−2",
            "hint": "The statement log base b of x equals y means bʸ = x, where b > 0, b ≠ 1, and x > 0.",
            "steps": [
              "The statement log base b of x equals y means bʸ = x, where b > 0, b ≠ 1, and x > 0.",
              "3⁻² = 1/9."
            ],
            "id": "algebra2.7.3e0",
            "topic": [
              6,
              2
            ]
          },
          {
            "type": "order",
            "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Solve log₂(x) + log₂(x − 2) = 3.",
            "options": [
              "Both arguments must be positive, so x > 2.",
              "Combine to get log₂(x(x − 2)) = 3, hence x(x − 2) = 8.",
              "Factor (x − 4)(x + 2) = 0 and retain x = 4."
            ],
            "answer": [
              "Both arguments must be positive, so x > 2.",
              "Combine to get log₂(x(x − 2)) = 3, hence x(x − 2) = 8.",
              "Factor (x − 4)(x + 2) = 0 and retain x = 4."
            ],
            "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
            "steps": [
              "Both arguments must be positive, so x > 2.",
              "Combine to get log₂(x(x − 2)) = 3, hence x(x − 2) = 8.",
              "Factor (x − 4)(x + 2) = 0 and retain x = 4."
            ],
            "id": "algebra2.7.3e1",
            "topic": [
              6,
              2
            ]
          },
          {
            "type": "choice",
            "prompt": "Which expression solves 3ᵗ = 20?",
            "options": [
              "ln(3)/ln(20)",
              "ln(60)",
              "ln(20)/ln(3)",
              "20/3"
            ],
            "answer": "ln(20)/ln(3)",
            "hint": "The statement log base b of x equals y means bʸ = x, where b > 0, b ≠ 1, and x > 0.",
            "steps": [
              "The statement log base b of x equals y means bʸ = x, where b > 0, b ≠ 1, and x > 0.",
              "Taking logs gives t ln(3) = ln(20)."
            ],
            "id": "algebra2.7.3e4",
            "topic": [
              6,
              2
            ]
          },
          {
            "type": "choice",
            "prompt": "Solve 5·2ˣ = 80.",
            "options": [
              "3",
              "4",
              "5",
              "16"
            ],
            "answer": "4",
            "hint": "Use a common base when possible.",
            "steps": [
              "Use a common base when possible.",
              "Divide by 5 to get 2ˣ = 16 = 2⁴."
            ],
            "id": "algebra2.7.4e0",
            "topic": [
              6,
              3
            ]
          },
          {
            "type": "order",
            "prompt": "Rebuild the worked solution in the sequence shown in your lesson. How long does 500(1.04)ᵗ take to reach 800?",
            "options": [
              "Divide by 500 to get 1.04ᵗ = 1.6.",
              "Take natural logs: t ln(1.04) = ln(1.6).",
              "Divide to get t ≈ 11.98 time units, about 12."
            ],
            "answer": [
              "Divide by 500 to get 1.04ᵗ = 1.6.",
              "Take natural logs: t ln(1.04) = ln(1.6).",
              "Divide to get t ≈ 11.98 time units, about 12."
            ],
            "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
            "steps": [
              "Divide by 500 to get 1.04ᵗ = 1.6.",
              "Take natural logs: t ln(1.04) = ln(1.6).",
              "Divide to get t ≈ 11.98 time units, about 12."
            ],
            "id": "algebra2.7.4e1",
            "topic": [
              6,
              3
            ]
          },
          {
            "type": "choice",
            "prompt": "Which factor represents a 7% increase per period?",
            "options": [
              "0.07",
              "0.93",
              "1.07",
              "7"
            ],
            "answer": "1.07",
            "hint": "An exponential model y = a·bˣ repeats a constant factor b over each unit interval.",
            "steps": [
              "An exponential model y = a·bˣ repeats a constant factor b over each unit interval.",
              "The new amount is 100% + 7% = 107% of the old one."
            ],
            "id": "algebra2.6.er0.0",
            "topic": [
              6,
              0
            ]
          },
          {
            "type": "order",
            "prompt": "Rebuild the worked solution in the sequence shown in your lesson. A $1,200 device loses 15% of its value each year. Model its value after two years.",
            "options": [
              "The yearly retention factor is 1 − 0.15 = 0.85.",
              "The model is V(t) = 1200(0.85)ᵗ.",
              "At t = 2, V = 1200(0.7225) = 867 dollars."
            ],
            "answer": [
              "The yearly retention factor is 1 − 0.15 = 0.85.",
              "The model is V(t) = 1200(0.85)ᵗ.",
              "At t = 2, V = 1200(0.7225) = 867 dollars."
            ],
            "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
            "steps": [
              "The yearly retention factor is 1 − 0.15 = 0.85.",
              "The model is V(t) = 1200(0.85)ᵗ.",
              "At t = 2, V = 1200(0.7225) = 867 dollars."
            ],
            "id": "algebra2.6.er0.1",
            "topic": [
              6,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "A quantity halves every 3 hours. What fraction remains after 9 hours?",
            "options": [
              "1/3",
              "1/6",
              "1/8",
              "1/9"
            ],
            "answer": "1/8",
            "hint": "An exponential model y = a·bˣ repeats a constant factor b over each unit interval.",
            "steps": [
              "An exponential model y = a·bˣ repeats a constant factor b over each unit interval.",
              "Three half-lives give (1/2)³ = 1/8."
            ],
            "id": "algebra2.6.er0.2",
            "topic": [
              6,
              0
            ]
          },
          {
            "type": "numeric",
            "prompt": "A counter starts at 7 and doubles each round. Model the count by C(t) = 7 · 2ᵗ. What is C(3)?",
            "answer": 56,
            "hint": "Divide by the starting count to isolate the power, then match the resulting number to a power of two.",
            "steps": [
              "Divide by the starting count to isolate the power, then match the resulting number to a power of two.",
              "Three doublings multiply the starting value by 8."
            ],
            "id": "algebra2.6.eextra0.0.0",
            "topic": [
              6,
              3
            ]
          },
          {
            "type": "numeric",
            "prompt": "A counter starts at 7 and doubles each round. Model the count by C(t) = 7 · 2ᵗ. What t gives C(t) = 112?",
            "answer": 4,
            "hint": "Divide by the starting count to isolate the power, then match the resulting number to a power of two.",
            "steps": [
              "Divide by the starting count to isolate the power, then match the resulting number to a power of two.",
              "Divide by 7. The remaining factor is 16 = 2⁴."
            ],
            "id": "algebra2.6.eextra0.0.1",
            "topic": [
              6,
              3
            ]
          },
          {
            "type": "numeric",
            "prompt": "A counter starts at 7 and doubles each round. Model the count by C(t) = 7 · 2ᵗ. What t gives C(t) = 224?",
            "answer": 5,
            "hint": "Divide by the starting count to isolate the power, then match the resulting number to a power of two.",
            "steps": [
              "Divide by the starting count to isolate the power, then match the resulting number to a power of two.",
              "The count has grown by a factor of 32 = 2⁵."
            ],
            "id": "algebra2.6.eextra0.0.2",
            "topic": [
              6,
              3
            ]
          },
          {
            "type": "numeric",
            "prompt": "A counter starts at 9 and doubles each round. Model the count by C(t) = 9 · 2ᵗ. What is C(3)?",
            "answer": 72,
            "hint": "Divide by the starting count to isolate the power, then match the resulting number to a power of two.",
            "steps": [
              "Divide by the starting count to isolate the power, then match the resulting number to a power of two.",
              "Three doublings multiply the starting value by 8."
            ],
            "id": "algebra2.6.eextra0.1.0",
            "topic": [
              6,
              3
            ]
          },
          {
            "type": "numeric",
            "prompt": "A counter starts at 9 and doubles each round. Model the count by C(t) = 9 · 2ᵗ. What t gives C(t) = 144?",
            "answer": 4,
            "hint": "Divide by the starting count to isolate the power, then match the resulting number to a power of two.",
            "steps": [
              "Divide by the starting count to isolate the power, then match the resulting number to a power of two.",
              "Divide by 9. The remaining factor is 16 = 2⁴."
            ],
            "id": "algebra2.6.eextra0.1.1",
            "topic": [
              6,
              3
            ]
          },
          {
            "type": "numeric",
            "prompt": "A counter starts at 9 and doubles each round. Model the count by C(t) = 9 · 2ᵗ. What t gives C(t) = 288?",
            "answer": 5,
            "hint": "Divide by the starting count to isolate the power, then match the resulting number to a power of two.",
            "steps": [
              "Divide by the starting count to isolate the power, then match the resulting number to a power of two.",
              "The count has grown by a factor of 32 = 2⁵."
            ],
            "id": "algebra2.6.eextra0.1.2",
            "topic": [
              6,
              3
            ]
          }
        ]
      }
    },
    {
      "title": "Sequences, series, and patterns",
      "summary": "Use explicit and recursive rules to predict terms and find finite and infinite sums.",
      "lessons": [
        {
          "title": "Arithmetic sequences",
          "body": "An arithmetic sequence adds the same difference d at each step. With a first term indexed at 1, reaching the nth term takes n − 1 steps. Its explicit rule is aₙ = a₁ + (n − 1)d.",
          "example": "A theater has 14 seats in row 1 and 3 more seats in each successive row. Find row 12.",
          "steps": [
            "The first term is 14 and the common difference is 3.",
            "There are 11 increases before row 12.",
            "Row 12 has 14 + 11(3) = 47 seats."
          ],
          "activity": {
            "kind": "match",
            "title": "Match the results",
            "prompt": "Match each prompt with its correct result.",
            "pairs": [
              {
                "label": "Find term 8 of 21, 17, 13, …",
                "answer": "−7"
              },
              {
                "label": "What is the common difference of −8, −3, 2, 7, …?",
                "answer": "5"
              },
              {
                "label": "A geometric sequence has first term 4 and ratio −2. Find term 5.",
                "answer": "64"
              }
            ],
            "hint": "An arithmetic sequence adds the same difference d at each step.",
            "solution": "Read the worked example again to check the method."
          },
          "questions": [
            {
              "type": "choice",
              "prompt": "Find term 8 of 21, 17, 13, …",
              "options": [
                "−11",
                "−7",
                "−3",
                "7"
              ],
              "answer": "−7",
              "hint": "An arithmetic sequence adds the same difference d at each step.",
              "steps": [
                "An arithmetic sequence adds the same difference d at each step.",
                "The difference is −4, so a₈ = 21 + 7(−4) = −7."
              ],
              "id": "algebra2.8.1q0",
              "topic": [
                7,
                0
              ]
            },
            {
              "type": "order",
              "prompt": "Rebuild the worked solution in the sequence shown in your lesson. A theater has 14 seats in row 1 and 3 more seats in each successive row. Find row 12.",
              "options": [
                "The first term is 14 and the common difference is 3.",
                "There are 11 increases before row 12.",
                "Row 12 has 14 + 11(3) = 47 seats."
              ],
              "answer": [
                "The first term is 14 and the common difference is 3.",
                "There are 11 increases before row 12.",
                "Row 12 has 14 + 11(3) = 47 seats."
              ],
              "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
              "steps": [
                "The first term is 14 and the common difference is 3.",
                "There are 11 increases before row 12.",
                "Row 12 has 14 + 11(3) = 47 seats."
              ],
              "id": "algebra2.8.1q1",
              "topic": [
                7,
                0
              ]
            },
            {
              "type": "choice",
              "prompt": "What is the common difference of −8, −3, 2, 7, …?",
              "options": [
                "−5",
                "5",
                "3",
                "2"
              ],
              "answer": "5",
              "hint": "An arithmetic sequence adds the same difference d at each step.",
              "steps": [
                "An arithmetic sequence adds the same difference d at each step.",
                "Each new term is 5 greater than its predecessor."
              ],
              "id": "algebra2.8.1q2",
              "topic": [
                7,
                0
              ]
            },
            {
              "type": "choice",
              "prompt": "A geometric sequence has first term 4 and ratio −2. Find term 5.",
              "options": [
                "−64",
                "−32",
                "32",
                "64"
              ],
              "answer": "64",
              "hint": "An arithmetic sequence adds the same difference d at each step.",
              "steps": [
                "An arithmetic sequence adds the same difference d at each step.",
                "4(−2)⁴ = 64."
              ],
              "id": "algebra2.8.1q3",
              "topic": [
                7,
                0
              ]
            },
            {
              "type": "choice",
              "prompt": "Find the sum of the integers 1 through 20.",
              "options": [
                "210",
                "200",
                "190",
                "220"
              ],
              "answer": "210",
              "hint": "An arithmetic sequence adds the same difference d at each step.",
              "steps": [
                "An arithmetic sequence adds the same difference d at each step.",
                "20(1 + 20)/2 = 210."
              ],
              "id": "algebra2.8.1q4",
              "topic": [
                7,
                0
              ]
            }
          ],
          "mathWise": {
            "id": "ViLt2WI0XSg",
            "title": "Arithmetic sequences and sums"
          }
        },
        {
          "title": "Geometric and recursive rules",
          "body": "A geometric sequence multiplies by a constant ratio r. Its explicit rule is aₙ = a₁rⁿ⁻¹. A recursive rule describes how to get the next term from an earlier one and must also supply a starting value.",
          "example": "Write both rules for 5, 15, 45, …",
          "steps": [
            "Divide adjacent terms to find r = 3.",
            "The explicit rule is aₙ = 5·3ⁿ⁻¹ for n ≥ 1.",
            "The recursive rule is a₁ = 5, aₙ = 3aₙ₋₁ for n ≥ 2."
          ],
          "activity": {
            "kind": "match",
            "title": "Match the results",
            "prompt": "Match each prompt with its correct result.",
            "pairs": [
              {
                "label": "For a₁ = 40 and aₙ = 0.5aₙ₋₁, what is a₄?",
                "answer": "5"
              },
              {
                "label": "What is the common difference of −8, −3, 2, 7, …?",
                "answer": "5"
              },
              {
                "label": "A geometric sequence has first term 4 and ratio −2. Find term 5.",
                "answer": "64"
              }
            ],
            "hint": "A geometric sequence multiplies by a constant ratio r.",
            "solution": "Read the worked example again to check the method."
          },
          "questions": [
            {
              "type": "choice",
              "prompt": "For a₁ = 40 and aₙ = 0.5aₙ₋₁, what is a₄?",
              "options": [
                "20",
                "10",
                "2.5",
                "5"
              ],
              "answer": "5",
              "hint": "A geometric sequence multiplies by a constant ratio r.",
              "steps": [
                "A geometric sequence multiplies by a constant ratio r.",
                "Halve three times: 40, 20, 10, 5."
              ],
              "id": "algebra2.8.2q0",
              "topic": [
                7,
                1
              ]
            },
            {
              "type": "order",
              "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Write both rules for 5, 15, 45, …",
              "options": [
                "Divide adjacent terms to find r = 3.",
                "The explicit rule is aₙ = 5·3ⁿ⁻¹ for n ≥ 1.",
                "The recursive rule is a₁ = 5, aₙ = 3aₙ₋₁ for n ≥ 2."
              ],
              "answer": [
                "Divide adjacent terms to find r = 3.",
                "The explicit rule is aₙ = 5·3ⁿ⁻¹ for n ≥ 1.",
                "The recursive rule is a₁ = 5, aₙ = 3aₙ₋₁ for n ≥ 2."
              ],
              "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
              "steps": [
                "Divide adjacent terms to find r = 3.",
                "The explicit rule is aₙ = 5·3ⁿ⁻¹ for n ≥ 1.",
                "The recursive rule is a₁ = 5, aₙ = 3aₙ₋₁ for n ≥ 2."
              ],
              "id": "algebra2.8.2q1",
              "topic": [
                7,
                1
              ]
            },
            {
              "type": "choice",
              "prompt": "A geometric sequence has first term 4 and ratio −2. Find term 5.",
              "options": [
                "−64",
                "−32",
                "32",
                "64"
              ],
              "answer": "64",
              "hint": "A geometric sequence multiplies by a constant ratio r.",
              "steps": [
                "A geometric sequence multiplies by a constant ratio r.",
                "4(−2)⁴ = 64."
              ],
              "id": "algebra2.8.2q2",
              "topic": [
                7,
                1
              ]
            },
            {
              "type": "choice",
              "prompt": "Find the sum of the integers 1 through 20.",
              "options": [
                "210",
                "200",
                "190",
                "220"
              ],
              "answer": "210",
              "hint": "A geometric sequence multiplies by a constant ratio r.",
              "steps": [
                "A geometric sequence multiplies by a constant ratio r.",
                "20(1 + 20)/2 = 210."
              ],
              "id": "algebra2.8.2q3",
              "topic": [
                7,
                1
              ]
            },
            {
              "type": "choice",
              "prompt": "Which ratio yields a convergent infinite geometric series with nonzero first term?",
              "options": [
                "−2",
                "1",
                "−0.6",
                "1.5"
              ],
              "answer": "−0.6",
              "hint": "A geometric sequence multiplies by a constant ratio r.",
              "steps": [
                "A geometric sequence multiplies by a constant ratio r.",
                "Convergence requires |r| < 1."
              ],
              "id": "algebra2.8.2q4",
              "topic": [
                7,
                1
              ]
            }
          ],
          "mathWise": {
            "id": "pXo0bG4iAyg",
            "title": "Geometric sequences"
          }
        },
        {
          "title": "Finite sums and sigma notation",
          "body": "A series adds terms of a sequence. Sigma notation identifies a starting index, an ending index, and the expression to add. An arithmetic series has sum n(a₁ + aₙ)/2 because the average of the first and last terms equals the mean of all its terms.",
          "example": "Find the sum of the first 10 positive multiples of 4.",
          "steps": [
            "The arithmetic sequence begins at 4 and ends at 40.",
            "The average of the endpoints is (4 + 40)/2 = 22.",
            "Multiply by 10 terms to get 220."
          ],
          "activity": {
            "kind": "match",
            "title": "Match the results",
            "prompt": "Match each prompt with its correct result.",
            "pairs": [
              {
                "label": "Find the sum of 3k for integer k from 1 through 4.",
                "answer": "30"
              },
              {
                "label": "What is the common difference of −8, −3, 2, 7, …?",
                "answer": "5"
              },
              {
                "label": "A geometric sequence has first term 4 and ratio −2. Find term 5.",
                "answer": "64"
              }
            ],
            "hint": "A series adds terms of a sequence.",
            "solution": "Read the worked example again to check the method."
          },
          "questions": [
            {
              "type": "choice",
              "prompt": "Find the sum of 3k for integer k from 1 through 4.",
              "options": [
                "12",
                "18",
                "30",
                "36"
              ],
              "answer": "30",
              "hint": "A series adds terms of a sequence.",
              "steps": [
                "A series adds terms of a sequence.",
                "3 + 6 + 9 + 12 = 30."
              ],
              "id": "algebra2.8.3q0",
              "topic": [
                7,
                2
              ]
            },
            {
              "type": "order",
              "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Find the sum of the first 10 positive multiples of 4.",
              "options": [
                "The arithmetic sequence begins at 4 and ends at 40.",
                "The average of the endpoints is (4 + 40)/2 = 22.",
                "Multiply by 10 terms to get 220."
              ],
              "answer": [
                "The arithmetic sequence begins at 4 and ends at 40.",
                "The average of the endpoints is (4 + 40)/2 = 22.",
                "Multiply by 10 terms to get 220."
              ],
              "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
              "steps": [
                "The arithmetic sequence begins at 4 and ends at 40.",
                "The average of the endpoints is (4 + 40)/2 = 22.",
                "Multiply by 10 terms to get 220."
              ],
              "id": "algebra2.8.3q1",
              "topic": [
                7,
                2
              ]
            },
            {
              "type": "choice",
              "prompt": "Find the sum of the integers 1 through 20.",
              "options": [
                "210",
                "200",
                "190",
                "220"
              ],
              "answer": "210",
              "hint": "A series adds terms of a sequence.",
              "steps": [
                "A series adds terms of a sequence.",
                "20(1 + 20)/2 = 210."
              ],
              "id": "algebra2.8.3q2",
              "topic": [
                7,
                2
              ]
            },
            {
              "type": "choice",
              "prompt": "Which ratio yields a convergent infinite geometric series with nonzero first term?",
              "options": [
                "−2",
                "1",
                "−0.6",
                "1.5"
              ],
              "answer": "−0.6",
              "hint": "A series adds terms of a sequence.",
              "steps": [
                "A series adds terms of a sequence.",
                "Convergence requires |r| < 1."
              ],
              "id": "algebra2.8.3q3",
              "topic": [
                7,
                2
              ]
            },
            {
              "type": "choice",
              "prompt": "The first term is 6 and each term adds its predecessor to 4. What is term 4?",
              "options": [
                "14",
                "18",
                "20",
                "24"
              ],
              "answer": "18",
              "hint": "A series adds terms of a sequence.",
              "steps": [
                "A series adds terms of a sequence.",
                "The successive terms are 6, 10, 14, 18."
              ],
              "id": "algebra2.8.3q4",
              "topic": [
                7,
                2
              ]
            }
          ],
          "mathWise": {
            "id": "VC69e19hmeY",
            "title": "Arithmetic series and sigma notation"
          }
        },
        {
          "title": "Geometric series and convergence",
          "body": "For r ≠ 1 the sum of n geometric terms is a₁(1 − rⁿ)/(1 − r). Multiplying the sum by r and subtracting cancels all its middle terms. When |r| < 1, rⁿ approaches zero and the infinite total is a₁/(1 − r).",
          "example": "Find the infinite sum 12 + 3 + 0.75 + …",
          "steps": [
            "The ratio is 3/12 = 1/4, whose magnitude is less than 1.",
            "Use S = 12/(1 − 1/4).",
            "Divide by 3/4 to obtain a total of 16."
          ],
          "activity": {
            "kind": "match",
            "title": "Match the results",
            "prompt": "Match each prompt with its correct result.",
            "pairs": [
              {
                "label": "Find the sum 2 + 6 + 18 + 54.",
                "answer": "80"
              },
              {
                "label": "What is the common difference of −8, −3, 2, 7, …?",
                "answer": "5"
              },
              {
                "label": "A geometric sequence has first term 4 and ratio −2. Find term 5.",
                "answer": "64"
              }
            ],
            "hint": "For r ≠ 1 the sum of n geometric terms is a₁(1 − rⁿ)/(1 − r).",
            "solution": "Read the worked example again to check the method."
          },
          "questions": [
            {
              "type": "choice",
              "prompt": "Find the sum 2 + 6 + 18 + 54.",
              "options": [
                "80",
                "54",
                "81",
                "108"
              ],
              "answer": "80",
              "hint": "For r ≠ 1 the sum of n geometric terms is a₁(1 − rⁿ)/(1 − r).",
              "steps": [
                "For r ≠ 1 the sum of n geometric terms is a₁(1 − rⁿ)/(1 − r).",
                "Four geometric terms sum to 2(1 − 3⁴)/(1 − 3) = 80."
              ],
              "id": "algebra2.8.4q0",
              "topic": [
                7,
                3
              ]
            },
            {
              "type": "order",
              "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Find the infinite sum 12 + 3 + 0.75 + …",
              "options": [
                "The ratio is 3/12 = 1/4, whose magnitude is less than 1.",
                "Use S = 12/(1 − 1/4).",
                "Divide by 3/4 to obtain a total of 16."
              ],
              "answer": [
                "The ratio is 3/12 = 1/4, whose magnitude is less than 1.",
                "Use S = 12/(1 − 1/4).",
                "Divide by 3/4 to obtain a total of 16."
              ],
              "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
              "steps": [
                "The ratio is 3/12 = 1/4, whose magnitude is less than 1.",
                "Use S = 12/(1 − 1/4).",
                "Divide by 3/4 to obtain a total of 16."
              ],
              "id": "algebra2.8.4q1",
              "topic": [
                7,
                3
              ]
            },
            {
              "type": "choice",
              "prompt": "Which ratio yields a convergent infinite geometric series with nonzero first term?",
              "options": [
                "−2",
                "1",
                "−0.6",
                "1.5"
              ],
              "answer": "−0.6",
              "hint": "For r ≠ 1 the sum of n geometric terms is a₁(1 − rⁿ)/(1 − r).",
              "steps": [
                "For r ≠ 1 the sum of n geometric terms is a₁(1 − rⁿ)/(1 − r).",
                "Convergence requires |r| < 1."
              ],
              "id": "algebra2.8.4q2",
              "topic": [
                7,
                3
              ]
            },
            {
              "type": "choice",
              "prompt": "The first term is 6 and each term adds its predecessor to 4. What is term 4?",
              "options": [
                "14",
                "18",
                "20",
                "24"
              ],
              "answer": "18",
              "hint": "For r ≠ 1 the sum of n geometric terms is a₁(1 − rⁿ)/(1 − r).",
              "steps": [
                "For r ≠ 1 the sum of n geometric terms is a₁(1 − rⁿ)/(1 − r).",
                "The successive terms are 6, 10, 14, 18."
              ],
              "id": "algebra2.8.4q3",
              "topic": [
                7,
                3
              ]
            },
            {
              "type": "choice",
              "prompt": "What is the common difference of −8, −3, 2, 7, …?",
              "options": [
                "−5",
                "5",
                "3",
                "2"
              ],
              "answer": "5",
              "hint": "For r ≠ 1 the sum of n geometric terms is a₁(1 − rⁿ)/(1 − r).",
              "steps": [
                "For r ≠ 1 the sum of n geometric terms is a₁(1 − rⁿ)/(1 − r).",
                "Each new term is 5 greater than its predecessor."
              ],
              "id": "algebra2.8.4q4",
              "topic": [
                7,
                3
              ]
            }
          ],
          "mathWise": {
            "id": "CecgFWTg9pQ",
            "title": "Finite and infinite geometric series"
          }
        }
      ],
      "practiceTest": {
        "count": 12,
        "questions": [
          {
            "type": "choice",
            "prompt": "Find term 8 of 21, 17, 13, …",
            "options": [
              "−11",
              "−7",
              "−3",
              "7"
            ],
            "answer": "−7",
            "hint": "An arithmetic sequence adds the same difference d at each step.",
            "steps": [
              "An arithmetic sequence adds the same difference d at each step.",
              "The difference is −4, so a₈ = 21 + 7(−4) = −7."
            ],
            "id": "algebra2.8.1p0",
            "topic": [
              7,
              0
            ]
          },
          {
            "type": "order",
            "prompt": "Rebuild the worked solution in the sequence shown in your lesson. A theater has 14 seats in row 1 and 3 more seats in each successive row. Find row 12.",
            "options": [
              "The first term is 14 and the common difference is 3.",
              "There are 11 increases before row 12.",
              "Row 12 has 14 + 11(3) = 47 seats."
            ],
            "answer": [
              "The first term is 14 and the common difference is 3.",
              "There are 11 increases before row 12.",
              "Row 12 has 14 + 11(3) = 47 seats."
            ],
            "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
            "steps": [
              "The first term is 14 and the common difference is 3.",
              "There are 11 increases before row 12.",
              "Row 12 has 14 + 11(3) = 47 seats."
            ],
            "id": "algebra2.8.1p1",
            "topic": [
              7,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "What is the common difference of −8, −3, 2, 7, …?",
            "options": [
              "−5",
              "5",
              "3",
              "2"
            ],
            "answer": "5",
            "hint": "An arithmetic sequence adds the same difference d at each step.",
            "steps": [
              "An arithmetic sequence adds the same difference d at each step.",
              "Each new term is 5 greater than its predecessor."
            ],
            "id": "algebra2.8.1p2",
            "topic": [
              7,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "A geometric sequence has first term 4 and ratio −2. Find term 5.",
            "options": [
              "−64",
              "−32",
              "32",
              "64"
            ],
            "answer": "64",
            "hint": "An arithmetic sequence adds the same difference d at each step.",
            "steps": [
              "An arithmetic sequence adds the same difference d at each step.",
              "4(−2)⁴ = 64."
            ],
            "id": "algebra2.8.1p3",
            "topic": [
              7,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "Find the sum of the integers 1 through 20.",
            "options": [
              "210",
              "200",
              "190",
              "220"
            ],
            "answer": "210",
            "hint": "An arithmetic sequence adds the same difference d at each step.",
            "steps": [
              "An arithmetic sequence adds the same difference d at each step.",
              "20(1 + 20)/2 = 210."
            ],
            "id": "algebra2.8.1p4",
            "topic": [
              7,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "For a₁ = 40 and aₙ = 0.5aₙ₋₁, what is a₄?",
            "options": [
              "20",
              "10",
              "2.5",
              "5"
            ],
            "answer": "5",
            "hint": "A geometric sequence multiplies by a constant ratio r.",
            "steps": [
              "A geometric sequence multiplies by a constant ratio r.",
              "Halve three times: 40, 20, 10, 5."
            ],
            "id": "algebra2.8.2p0",
            "topic": [
              7,
              1
            ]
          },
          {
            "type": "order",
            "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Write both rules for 5, 15, 45, …",
            "options": [
              "Divide adjacent terms to find r = 3.",
              "The explicit rule is aₙ = 5·3ⁿ⁻¹ for n ≥ 1.",
              "The recursive rule is a₁ = 5, aₙ = 3aₙ₋₁ for n ≥ 2."
            ],
            "answer": [
              "Divide adjacent terms to find r = 3.",
              "The explicit rule is aₙ = 5·3ⁿ⁻¹ for n ≥ 1.",
              "The recursive rule is a₁ = 5, aₙ = 3aₙ₋₁ for n ≥ 2."
            ],
            "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
            "steps": [
              "Divide adjacent terms to find r = 3.",
              "The explicit rule is aₙ = 5·3ⁿ⁻¹ for n ≥ 1.",
              "The recursive rule is a₁ = 5, aₙ = 3aₙ₋₁ for n ≥ 2."
            ],
            "id": "algebra2.8.2p1",
            "topic": [
              7,
              1
            ]
          },
          {
            "type": "choice",
            "prompt": "Which ratio yields a convergent infinite geometric series with nonzero first term?",
            "options": [
              "−2",
              "1",
              "−0.6",
              "1.5"
            ],
            "answer": "−0.6",
            "hint": "A geometric sequence multiplies by a constant ratio r.",
            "steps": [
              "A geometric sequence multiplies by a constant ratio r.",
              "Convergence requires |r| < 1."
            ],
            "id": "algebra2.8.2p4",
            "topic": [
              7,
              1
            ]
          },
          {
            "type": "choice",
            "prompt": "Find the sum of 3k for integer k from 1 through 4.",
            "options": [
              "12",
              "18",
              "30",
              "36"
            ],
            "answer": "30",
            "hint": "A series adds terms of a sequence.",
            "steps": [
              "A series adds terms of a sequence.",
              "3 + 6 + 9 + 12 = 30."
            ],
            "id": "algebra2.8.3p0",
            "topic": [
              7,
              2
            ]
          },
          {
            "type": "order",
            "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Find the sum of the first 10 positive multiples of 4.",
            "options": [
              "The arithmetic sequence begins at 4 and ends at 40.",
              "The average of the endpoints is (4 + 40)/2 = 22.",
              "Multiply by 10 terms to get 220."
            ],
            "answer": [
              "The arithmetic sequence begins at 4 and ends at 40.",
              "The average of the endpoints is (4 + 40)/2 = 22.",
              "Multiply by 10 terms to get 220."
            ],
            "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
            "steps": [
              "The arithmetic sequence begins at 4 and ends at 40.",
              "The average of the endpoints is (4 + 40)/2 = 22.",
              "Multiply by 10 terms to get 220."
            ],
            "id": "algebra2.8.3p1",
            "topic": [
              7,
              2
            ]
          },
          {
            "type": "choice",
            "prompt": "The first term is 6 and each term adds its predecessor to 4. What is term 4?",
            "options": [
              "14",
              "18",
              "20",
              "24"
            ],
            "answer": "18",
            "hint": "A series adds terms of a sequence.",
            "steps": [
              "A series adds terms of a sequence.",
              "The successive terms are 6, 10, 14, 18."
            ],
            "id": "algebra2.8.3p4",
            "topic": [
              7,
              2
            ]
          },
          {
            "type": "choice",
            "prompt": "Find the sum 2 + 6 + 18 + 54.",
            "options": [
              "80",
              "54",
              "81",
              "108"
            ],
            "answer": "80",
            "hint": "For r ≠ 1 the sum of n geometric terms is a₁(1 − rⁿ)/(1 − r).",
            "steps": [
              "For r ≠ 1 the sum of n geometric terms is a₁(1 − rⁿ)/(1 − r).",
              "Four geometric terms sum to 2(1 − 3⁴)/(1 − 3) = 80."
            ],
            "id": "algebra2.8.4p0",
            "topic": [
              7,
              3
            ]
          },
          {
            "type": "order",
            "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Find the infinite sum 12 + 3 + 0.75 + …",
            "options": [
              "The ratio is 3/12 = 1/4, whose magnitude is less than 1.",
              "Use S = 12/(1 − 1/4).",
              "Divide by 3/4 to obtain a total of 16."
            ],
            "answer": [
              "The ratio is 3/12 = 1/4, whose magnitude is less than 1.",
              "Use S = 12/(1 − 1/4).",
              "Divide by 3/4 to obtain a total of 16."
            ],
            "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
            "steps": [
              "The ratio is 3/12 = 1/4, whose magnitude is less than 1.",
              "Use S = 12/(1 − 1/4).",
              "Divide by 3/4 to obtain a total of 16."
            ],
            "id": "algebra2.8.4p1",
            "topic": [
              7,
              3
            ]
          },
          {
            "type": "numeric",
            "prompt": "An infinite geometric series begins 12, 6, 3, …. Find the common ratio.",
            "answer": 0.5,
            "hint": "The ratio is the next term divided by the previous term. For absolute ratio below 1, the infinite sum is first term divided by 1 minus the ratio.",
            "steps": [
              "The ratio is the next term divided by the previous term. For absolute ratio below 1, the infinite sum is first term divided by 1 minus the ratio.",
              "Divide 6 by 12."
            ],
            "id": "algebra2.7.pextra0.0.0",
            "topic": [
              7,
              3
            ]
          },
          {
            "type": "numeric",
            "prompt": "An infinite geometric series begins 12, 6, 3, …. Find the sum of all terms.",
            "answer": 24,
            "hint": "The ratio is the next term divided by the previous term. For absolute ratio below 1, the infinite sum is first term divided by 1 minus the ratio.",
            "steps": [
              "The ratio is the next term divided by the previous term. For absolute ratio below 1, the infinite sum is first term divided by 1 minus the ratio.",
              "Divide the starting term 12 by 1 − 0.5."
            ],
            "id": "algebra2.7.pextra0.0.1",
            "topic": [
              7,
              3
            ]
          },
          {
            "type": "numeric",
            "prompt": "An infinite geometric series begins 12, 6, 3, …. Find the sum of the tail after removing the first term.",
            "answer": 12,
            "hint": "The ratio is the next term divided by the previous term. For absolute ratio below 1, the infinite sum is first term divided by 1 minus the ratio.",
            "steps": [
              "The ratio is the next term divided by the previous term. For absolute ratio below 1, the infinite sum is first term divided by 1 minus the ratio.",
              "The tail has first term 6 and the same ratio, so its sum is 12."
            ],
            "id": "algebra2.7.pextra0.0.2",
            "topic": [
              7,
              3
            ]
          },
          {
            "type": "numeric",
            "prompt": "An infinite geometric series begins 20, 10, 5, …. Find the common ratio.",
            "answer": 0.5,
            "hint": "The ratio is the next term divided by the previous term. For absolute ratio below 1, the infinite sum is first term divided by 1 minus the ratio.",
            "steps": [
              "The ratio is the next term divided by the previous term. For absolute ratio below 1, the infinite sum is first term divided by 1 minus the ratio.",
              "Divide 10 by 20."
            ],
            "id": "algebra2.7.pextra0.1.0",
            "topic": [
              7,
              3
            ]
          },
          {
            "type": "numeric",
            "prompt": "An infinite geometric series begins 20, 10, 5, …. Find the sum of all terms.",
            "answer": 40,
            "hint": "The ratio is the next term divided by the previous term. For absolute ratio below 1, the infinite sum is first term divided by 1 minus the ratio.",
            "steps": [
              "The ratio is the next term divided by the previous term. For absolute ratio below 1, the infinite sum is first term divided by 1 minus the ratio.",
              "Divide the starting term 20 by 1 − 0.5."
            ],
            "id": "algebra2.7.pextra0.1.1",
            "topic": [
              7,
              3
            ]
          },
          {
            "type": "numeric",
            "prompt": "An infinite geometric series begins 20, 10, 5, …. Find the sum of the tail after removing the first term.",
            "answer": 20,
            "hint": "The ratio is the next term divided by the previous term. For absolute ratio below 1, the infinite sum is first term divided by 1 minus the ratio.",
            "steps": [
              "The ratio is the next term divided by the previous term. For absolute ratio below 1, the infinite sum is first term divided by 1 minus the ratio.",
              "The tail has first term 10 and the same ratio, so its sum is 20."
            ],
            "id": "algebra2.7.pextra0.1.2",
            "topic": [
              7,
              3
            ]
          }
        ]
      },
      "unitExam": {
        "count": 16,
        "questions": [
          {
            "type": "choice",
            "prompt": "Find term 8 of 21, 17, 13, …",
            "options": [
              "−11",
              "−7",
              "−3",
              "7"
            ],
            "answer": "−7",
            "hint": "An arithmetic sequence adds the same difference d at each step.",
            "steps": [
              "An arithmetic sequence adds the same difference d at each step.",
              "The difference is −4, so a₈ = 21 + 7(−4) = −7."
            ],
            "id": "algebra2.8.1e0",
            "topic": [
              7,
              0
            ]
          },
          {
            "type": "order",
            "prompt": "Rebuild the worked solution in the sequence shown in your lesson. A theater has 14 seats in row 1 and 3 more seats in each successive row. Find row 12.",
            "options": [
              "The first term is 14 and the common difference is 3.",
              "There are 11 increases before row 12.",
              "Row 12 has 14 + 11(3) = 47 seats."
            ],
            "answer": [
              "The first term is 14 and the common difference is 3.",
              "There are 11 increases before row 12.",
              "Row 12 has 14 + 11(3) = 47 seats."
            ],
            "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
            "steps": [
              "The first term is 14 and the common difference is 3.",
              "There are 11 increases before row 12.",
              "Row 12 has 14 + 11(3) = 47 seats."
            ],
            "id": "algebra2.8.1e1",
            "topic": [
              7,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "What is the common difference of −8, −3, 2, 7, …?",
            "options": [
              "−5",
              "5",
              "3",
              "2"
            ],
            "answer": "5",
            "hint": "An arithmetic sequence adds the same difference d at each step.",
            "steps": [
              "An arithmetic sequence adds the same difference d at each step.",
              "Each new term is 5 greater than its predecessor."
            ],
            "id": "algebra2.8.1e2",
            "topic": [
              7,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "A geometric sequence has first term 4 and ratio −2. Find term 5.",
            "options": [
              "−64",
              "−32",
              "32",
              "64"
            ],
            "answer": "64",
            "hint": "An arithmetic sequence adds the same difference d at each step.",
            "steps": [
              "An arithmetic sequence adds the same difference d at each step.",
              "4(−2)⁴ = 64."
            ],
            "id": "algebra2.8.1e3",
            "topic": [
              7,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "Find the sum of the integers 1 through 20.",
            "options": [
              "210",
              "200",
              "190",
              "220"
            ],
            "answer": "210",
            "hint": "An arithmetic sequence adds the same difference d at each step.",
            "steps": [
              "An arithmetic sequence adds the same difference d at each step.",
              "20(1 + 20)/2 = 210."
            ],
            "id": "algebra2.8.1e4",
            "topic": [
              7,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "For a₁ = 40 and aₙ = 0.5aₙ₋₁, what is a₄?",
            "options": [
              "20",
              "10",
              "2.5",
              "5"
            ],
            "answer": "5",
            "hint": "A geometric sequence multiplies by a constant ratio r.",
            "steps": [
              "A geometric sequence multiplies by a constant ratio r.",
              "Halve three times: 40, 20, 10, 5."
            ],
            "id": "algebra2.8.2e0",
            "topic": [
              7,
              1
            ]
          },
          {
            "type": "order",
            "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Write both rules for 5, 15, 45, …",
            "options": [
              "Divide adjacent terms to find r = 3.",
              "The explicit rule is aₙ = 5·3ⁿ⁻¹ for n ≥ 1.",
              "The recursive rule is a₁ = 5, aₙ = 3aₙ₋₁ for n ≥ 2."
            ],
            "answer": [
              "Divide adjacent terms to find r = 3.",
              "The explicit rule is aₙ = 5·3ⁿ⁻¹ for n ≥ 1.",
              "The recursive rule is a₁ = 5, aₙ = 3aₙ₋₁ for n ≥ 2."
            ],
            "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
            "steps": [
              "Divide adjacent terms to find r = 3.",
              "The explicit rule is aₙ = 5·3ⁿ⁻¹ for n ≥ 1.",
              "The recursive rule is a₁ = 5, aₙ = 3aₙ₋₁ for n ≥ 2."
            ],
            "id": "algebra2.8.2e1",
            "topic": [
              7,
              1
            ]
          },
          {
            "type": "choice",
            "prompt": "Which ratio yields a convergent infinite geometric series with nonzero first term?",
            "options": [
              "−2",
              "1",
              "−0.6",
              "1.5"
            ],
            "answer": "−0.6",
            "hint": "A geometric sequence multiplies by a constant ratio r.",
            "steps": [
              "A geometric sequence multiplies by a constant ratio r.",
              "Convergence requires |r| < 1."
            ],
            "id": "algebra2.8.2e4",
            "topic": [
              7,
              1
            ]
          },
          {
            "type": "choice",
            "prompt": "Find the sum of 3k for integer k from 1 through 4.",
            "options": [
              "12",
              "18",
              "30",
              "36"
            ],
            "answer": "30",
            "hint": "A series adds terms of a sequence.",
            "steps": [
              "A series adds terms of a sequence.",
              "3 + 6 + 9 + 12 = 30."
            ],
            "id": "algebra2.8.3e0",
            "topic": [
              7,
              2
            ]
          },
          {
            "type": "order",
            "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Find the sum of the first 10 positive multiples of 4.",
            "options": [
              "The arithmetic sequence begins at 4 and ends at 40.",
              "The average of the endpoints is (4 + 40)/2 = 22.",
              "Multiply by 10 terms to get 220."
            ],
            "answer": [
              "The arithmetic sequence begins at 4 and ends at 40.",
              "The average of the endpoints is (4 + 40)/2 = 22.",
              "Multiply by 10 terms to get 220."
            ],
            "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
            "steps": [
              "The arithmetic sequence begins at 4 and ends at 40.",
              "The average of the endpoints is (4 + 40)/2 = 22.",
              "Multiply by 10 terms to get 220."
            ],
            "id": "algebra2.8.3e1",
            "topic": [
              7,
              2
            ]
          },
          {
            "type": "choice",
            "prompt": "The first term is 6 and each term adds its predecessor to 4. What is term 4?",
            "options": [
              "14",
              "18",
              "20",
              "24"
            ],
            "answer": "18",
            "hint": "A series adds terms of a sequence.",
            "steps": [
              "A series adds terms of a sequence.",
              "The successive terms are 6, 10, 14, 18."
            ],
            "id": "algebra2.8.3e4",
            "topic": [
              7,
              2
            ]
          },
          {
            "type": "choice",
            "prompt": "Find the sum 2 + 6 + 18 + 54.",
            "options": [
              "80",
              "54",
              "81",
              "108"
            ],
            "answer": "80",
            "hint": "For r ≠ 1 the sum of n geometric terms is a₁(1 − rⁿ)/(1 − r).",
            "steps": [
              "For r ≠ 1 the sum of n geometric terms is a₁(1 − rⁿ)/(1 − r).",
              "Four geometric terms sum to 2(1 − 3⁴)/(1 − 3) = 80."
            ],
            "id": "algebra2.8.4e0",
            "topic": [
              7,
              3
            ]
          },
          {
            "type": "order",
            "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Find the infinite sum 12 + 3 + 0.75 + …",
            "options": [
              "The ratio is 3/12 = 1/4, whose magnitude is less than 1.",
              "Use S = 12/(1 − 1/4).",
              "Divide by 3/4 to obtain a total of 16."
            ],
            "answer": [
              "The ratio is 3/12 = 1/4, whose magnitude is less than 1.",
              "Use S = 12/(1 − 1/4).",
              "Divide by 3/4 to obtain a total of 16."
            ],
            "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
            "steps": [
              "The ratio is 3/12 = 1/4, whose magnitude is less than 1.",
              "Use S = 12/(1 − 1/4).",
              "Divide by 3/4 to obtain a total of 16."
            ],
            "id": "algebra2.8.4e1",
            "topic": [
              7,
              3
            ]
          },
          {
            "type": "choice",
            "prompt": "Find term 8 of 21, 17, 13, …",
            "options": [
              "−11",
              "−7",
              "−3",
              "7"
            ],
            "answer": "−7",
            "hint": "An arithmetic sequence adds the same difference d at each step.",
            "steps": [
              "An arithmetic sequence adds the same difference d at each step.",
              "The difference is −4, so a₈ = 21 + 7(−4) = −7."
            ],
            "id": "algebra2.7.er0.0",
            "topic": [
              7,
              0
            ]
          },
          {
            "type": "order",
            "prompt": "Rebuild the worked solution in the sequence shown in your lesson. A theater has 14 seats in row 1 and 3 more seats in each successive row. Find row 12.",
            "options": [
              "The first term is 14 and the common difference is 3.",
              "There are 11 increases before row 12.",
              "Row 12 has 14 + 11(3) = 47 seats."
            ],
            "answer": [
              "The first term is 14 and the common difference is 3.",
              "There are 11 increases before row 12.",
              "Row 12 has 14 + 11(3) = 47 seats."
            ],
            "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
            "steps": [
              "The first term is 14 and the common difference is 3.",
              "There are 11 increases before row 12.",
              "Row 12 has 14 + 11(3) = 47 seats."
            ],
            "id": "algebra2.7.er0.1",
            "topic": [
              7,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "What is the common difference of −8, −3, 2, 7, …?",
            "options": [
              "−5",
              "5",
              "3",
              "2"
            ],
            "answer": "5",
            "hint": "An arithmetic sequence adds the same difference d at each step.",
            "steps": [
              "An arithmetic sequence adds the same difference d at each step.",
              "Each new term is 5 greater than its predecessor."
            ],
            "id": "algebra2.7.er0.2",
            "topic": [
              7,
              0
            ]
          },
          {
            "type": "numeric",
            "prompt": "An infinite geometric series begins 28, 14, 7, …. Find the common ratio.",
            "answer": 0.5,
            "hint": "The ratio is the next term divided by the previous term. For absolute ratio below 1, the infinite sum is first term divided by 1 minus the ratio.",
            "steps": [
              "The ratio is the next term divided by the previous term. For absolute ratio below 1, the infinite sum is first term divided by 1 minus the ratio.",
              "Divide 14 by 28."
            ],
            "id": "algebra2.7.eextra0.0.0",
            "topic": [
              7,
              3
            ]
          },
          {
            "type": "numeric",
            "prompt": "An infinite geometric series begins 28, 14, 7, …. Find the sum of all terms.",
            "answer": 56,
            "hint": "The ratio is the next term divided by the previous term. For absolute ratio below 1, the infinite sum is first term divided by 1 minus the ratio.",
            "steps": [
              "The ratio is the next term divided by the previous term. For absolute ratio below 1, the infinite sum is first term divided by 1 minus the ratio.",
              "Divide the starting term 28 by 1 − 0.5."
            ],
            "id": "algebra2.7.eextra0.0.1",
            "topic": [
              7,
              3
            ]
          },
          {
            "type": "numeric",
            "prompt": "An infinite geometric series begins 28, 14, 7, …. Find the sum of the tail after removing the first term.",
            "answer": 28,
            "hint": "The ratio is the next term divided by the previous term. For absolute ratio below 1, the infinite sum is first term divided by 1 minus the ratio.",
            "steps": [
              "The ratio is the next term divided by the previous term. For absolute ratio below 1, the infinite sum is first term divided by 1 minus the ratio.",
              "The tail has first term 14 and the same ratio, so its sum is 28."
            ],
            "id": "algebra2.7.eextra0.0.2",
            "topic": [
              7,
              3
            ]
          },
          {
            "type": "numeric",
            "prompt": "An infinite geometric series begins 36, 18, 9, …. Find the common ratio.",
            "answer": 0.5,
            "hint": "The ratio is the next term divided by the previous term. For absolute ratio below 1, the infinite sum is first term divided by 1 minus the ratio.",
            "steps": [
              "The ratio is the next term divided by the previous term. For absolute ratio below 1, the infinite sum is first term divided by 1 minus the ratio.",
              "Divide 18 by 36."
            ],
            "id": "algebra2.7.eextra0.1.0",
            "topic": [
              7,
              3
            ]
          },
          {
            "type": "numeric",
            "prompt": "An infinite geometric series begins 36, 18, 9, …. Find the sum of all terms.",
            "answer": 72,
            "hint": "The ratio is the next term divided by the previous term. For absolute ratio below 1, the infinite sum is first term divided by 1 minus the ratio.",
            "steps": [
              "The ratio is the next term divided by the previous term. For absolute ratio below 1, the infinite sum is first term divided by 1 minus the ratio.",
              "Divide the starting term 36 by 1 − 0.5."
            ],
            "id": "algebra2.7.eextra0.1.1",
            "topic": [
              7,
              3
            ]
          },
          {
            "type": "numeric",
            "prompt": "An infinite geometric series begins 36, 18, 9, …. Find the sum of the tail after removing the first term.",
            "answer": 36,
            "hint": "The ratio is the next term divided by the previous term. For absolute ratio below 1, the infinite sum is first term divided by 1 minus the ratio.",
            "steps": [
              "The ratio is the next term divided by the previous term. For absolute ratio below 1, the infinite sum is first term divided by 1 minus the ratio.",
              "The tail has first term 18 and the same ratio, so its sum is 36."
            ],
            "id": "algebra2.7.eextra0.1.2",
            "topic": [
              7,
              3
            ]
          }
        ]
      }
    },
    {
      "title": "Trigonometric functions",
      "summary": "Extend triangle ratios to the unit circle, graph periodic functions, and model repeating motion.",
      "lessons": [
        {
          "title": "Radians and the unit circle",
          "body": "One radian subtends an arc whose length equals its circle’s radius. A full turn measures 2π radians or 360 degrees. On a circle of radius r, arc length is rθ when θ is measured in radians.",
          "example": "Convert 150° to radians and find the corresponding arc length on a radius-6 circle.",
          "steps": [
            "Use π radians per 180°: 150π/180 = 5π/6.",
            "Use arc length s = rθ.",
            "The length is 6(5π/6) = 5π units."
          ],
          "activity": {
            "kind": "match",
            "title": "Match the results",
            "prompt": "Match each prompt with its correct result.",
            "pairs": [
              {
                "label": "What is 270° in radians?",
                "answer": "3π/2"
              },
              {
                "label": "What is cos(π)?",
                "answer": "−1"
              },
              {
                "label": "What is the amplitude of y = −5 cos x + 2?",
                "answer": "5"
              }
            ],
            "hint": "One radian subtends an arc whose length equals its circle’s radius.",
            "solution": "Read the worked example again to check the method."
          },
          "questions": [
            {
              "type": "choice",
              "prompt": "What is 270° in radians?",
              "options": [
                "π/2",
                "3π/2",
                "2π/3",
                "3π"
              ],
              "answer": "3π/2",
              "hint": "One radian subtends an arc whose length equals its circle’s radius.",
              "steps": [
                "One radian subtends an arc whose length equals its circle’s radius.",
                "270π/180 simplifies to 3π/2."
              ],
              "id": "algebra2.9.1q0",
              "topic": [
                8,
                0
              ]
            },
            {
              "type": "order",
              "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Convert 150° to radians and find the corresponding arc length on a radius-6 circle.",
              "options": [
                "Use π radians per 180°: 150π/180 = 5π/6.",
                "Use arc length s = rθ.",
                "The length is 6(5π/6) = 5π units."
              ],
              "answer": [
                "Use π radians per 180°: 150π/180 = 5π/6.",
                "Use arc length s = rθ.",
                "The length is 6(5π/6) = 5π units."
              ],
              "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
              "steps": [
                "Use π radians per 180°: 150π/180 = 5π/6.",
                "Use arc length s = rθ.",
                "The length is 6(5π/6) = 5π units."
              ],
              "id": "algebra2.9.1q1",
              "topic": [
                8,
                0
              ]
            },
            {
              "type": "choice",
              "prompt": "What is cos(π)?",
              "options": [
                "1",
                "0",
                "−1",
                "Undefined"
              ],
              "answer": "−1",
              "hint": "One radian subtends an arc whose length equals its circle’s radius.",
              "steps": [
                "One radian subtends an arc whose length equals its circle’s radius.",
                "The unit-circle point is (−1, 0)."
              ],
              "id": "algebra2.9.1q2",
              "topic": [
                8,
                0
              ]
            },
            {
              "type": "choice",
              "prompt": "What is the amplitude of y = −5 cos x + 2?",
              "options": [
                "5",
                "−5",
                "2",
                "7"
              ],
              "answer": "5",
              "hint": "One radian subtends an arc whose length equals its circle’s radius.",
              "steps": [
                "One radian subtends an arc whose length equals its circle’s radius.",
                "Amplitude is the magnitude of the multiplier."
              ],
              "id": "algebra2.9.1q3",
              "topic": [
                8,
                0
              ]
            },
            {
              "type": "choice",
              "prompt": "For radius 4 and central angle 3 radians, what is the arc length?",
              "options": [
                "7",
                "3/4",
                "4/3",
                "12"
              ],
              "answer": "12",
              "hint": "One radian subtends an arc whose length equals its circle’s radius.",
              "steps": [
                "One radian subtends an arc whose length equals its circle’s radius.",
                "s = rθ = 4 × 3 = 12."
              ],
              "id": "algebra2.9.1q4",
              "topic": [
                8,
                0
              ]
            }
          ],
          "mathWise": {
            "id": "l6hSY2Pcch0",
            "title": "Degrees and radians"
          }
        },
        {
          "title": "Exact trigonometric values",
          "body": "On the unit circle, the point at angle θ is (cos θ, sin θ). Tangent is sin θ divided by cos θ where the denominator is nonzero. A reference angle identifies magnitudes; the quadrant supplies the signs.",
          "example": "Find sin(5π/6) and cos(5π/6).",
          "steps": [
            "The angle is in quadrant II and has reference angle π/6.",
            "At π/6, cosine is √3/2 and sine is 1/2.",
            "The x-coordinate is negative in quadrant II, so sin(5π/6) = 1/2 and cos(5π/6) = −√3/2."
          ],
          "activity": {
            "kind": "match",
            "title": "Match the results",
            "prompt": "Match each prompt with its correct result.",
            "pairs": [
              {
                "label": "What is sin(3π/2)?",
                "answer": "−1"
              },
              {
                "label": "What is cos(π)?",
                "answer": "−1"
              },
              {
                "label": "What is the amplitude of y = −5 cos x + 2?",
                "answer": "5"
              }
            ],
            "hint": "On the unit circle, the point at angle θ is (cos θ, sin θ).",
            "solution": "Read the worked example again to check the method."
          },
          "questions": [
            {
              "type": "choice",
              "prompt": "What is sin(3π/2)?",
              "options": [
                "0",
                "1",
                "Undefined",
                "−1"
              ],
              "answer": "−1",
              "hint": "On the unit circle, the point at angle θ is (cos θ, sin θ).",
              "steps": [
                "On the unit circle, the point at angle θ is (cos θ, sin θ).",
                "At three quarters of a turn the unit-circle point is (0, −1)."
              ],
              "id": "algebra2.9.2q0",
              "topic": [
                8,
                1
              ]
            },
            {
              "type": "order",
              "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Find sin(5π/6) and cos(5π/6).",
              "options": [
                "The angle is in quadrant II and has reference angle π/6.",
                "At π/6, cosine is √3/2 and sine is 1/2.",
                "The x-coordinate is negative in quadrant II, so sin(5π/6) = 1/2 and cos(5π/6) = −√3/2."
              ],
              "answer": [
                "The angle is in quadrant II and has reference angle π/6.",
                "At π/6, cosine is √3/2 and sine is 1/2.",
                "The x-coordinate is negative in quadrant II, so sin(5π/6) = 1/2 and cos(5π/6) = −√3/2."
              ],
              "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
              "steps": [
                "The angle is in quadrant II and has reference angle π/6.",
                "At π/6, cosine is √3/2 and sine is 1/2.",
                "The x-coordinate is negative in quadrant II, so sin(5π/6) = 1/2 and cos(5π/6) = −√3/2."
              ],
              "id": "algebra2.9.2q1",
              "topic": [
                8,
                1
              ]
            },
            {
              "type": "choice",
              "prompt": "What is the amplitude of y = −5 cos x + 2?",
              "options": [
                "5",
                "−5",
                "2",
                "7"
              ],
              "answer": "5",
              "hint": "On the unit circle, the point at angle θ is (cos θ, sin θ).",
              "steps": [
                "On the unit circle, the point at angle θ is (cos θ, sin θ).",
                "Amplitude is the magnitude of the multiplier."
              ],
              "id": "algebra2.9.2q2",
              "topic": [
                8,
                1
              ]
            },
            {
              "type": "choice",
              "prompt": "For radius 4 and central angle 3 radians, what is the arc length?",
              "options": [
                "7",
                "3/4",
                "4/3",
                "12"
              ],
              "answer": "12",
              "hint": "On the unit circle, the point at angle θ is (cos θ, sin θ).",
              "steps": [
                "On the unit circle, the point at angle θ is (cos θ, sin θ).",
                "s = rθ = 4 × 3 = 12."
              ],
              "id": "algebra2.9.2q3",
              "topic": [
                8,
                1
              ]
            },
            {
              "type": "choice",
              "prompt": "Which expression equals 1 − sin²θ?",
              "options": [
                "tan²θ",
                "cos²θ",
                "sin θ",
                "1 + cos²θ"
              ],
              "answer": "cos²θ",
              "hint": "On the unit circle, the point at angle θ is (cos θ, sin θ).",
              "steps": [
                "On the unit circle, the point at angle θ is (cos θ, sin θ).",
                "Rearrange sin²θ + cos²θ = 1."
              ],
              "id": "algebra2.9.2q4",
              "topic": [
                8,
                1
              ]
            }
          ],
          "mathWise": {
            "id": "V8LEHEzdU2U",
            "title": "Unit circle and reference angles"
          }
        },
        {
          "title": "Sinusoidal graphs and models",
          "body": "For y = A sin(Bx) + D with nonzero A and B, the amplitude is |A|, the midline is y = D, and the period is 2π/|B| in radians. The maximum and minimum are D + |A| and D − |A|.",
          "example": "A wheel seat ranges from 2 to 18 meters and repeats every 20 seconds. Model its height if it starts at the highest point.",
          "steps": [
            "The midline is (18 + 2)/2 = 10 and the amplitude is 8.",
            "One revolution every 20 seconds gives B = 2π/20 = π/10.",
            "Cosine starts at 1, giving h(t) = 10 + 8 cos(πt/10)."
          ],
          "activity": {
            "kind": "match",
            "title": "Match the results",
            "prompt": "Match each prompt with its correct result.",
            "pairs": [
              {
                "label": "What is the period of y = 3 sin(4x) in radians?",
                "answer": "π/2"
              },
              {
                "label": "What is cos(π)?",
                "answer": "−1"
              },
              {
                "label": "What is the amplitude of y = −5 cos x + 2?",
                "answer": "5"
              }
            ],
            "hint": "For y = A sin(Bx) + D with nonzero A and B, the amplitude is |A|, the midline is y = D, and the period is 2π/|B| in radians.",
            "solution": "Read the worked example again to check the method."
          },
          "questions": [
            {
              "type": "choice",
              "prompt": "What is the period of y = 3 sin(4x) in radians?",
              "options": [
                "π/2",
                "4π",
                "2π",
                "3"
              ],
              "answer": "π/2",
              "hint": "For y = A sin(Bx) + D with nonzero A and B, the amplitude is |A|, the midline is y = D, and the period is 2π/|B| in radians.",
              "steps": [
                "For y = A sin(Bx) + D with nonzero A and B, the amplitude is |A|, the midline is y = D, and the period is 2π/|B| in radians.",
                "The period is 2π/4 = π/2."
              ],
              "id": "algebra2.9.3q0",
              "topic": [
                8,
                2
              ]
            },
            {
              "type": "order",
              "prompt": "Rebuild the worked solution in the sequence shown in your lesson. A wheel seat ranges from 2 to 18 meters and repeats every 20 seconds. Model its height if it starts at the highest point.",
              "options": [
                "The midline is (18 + 2)/2 = 10 and the amplitude is 8.",
                "One revolution every 20 seconds gives B = 2π/20 = π/10.",
                "Cosine starts at 1, giving h(t) = 10 + 8 cos(πt/10)."
              ],
              "answer": [
                "The midline is (18 + 2)/2 = 10 and the amplitude is 8.",
                "One revolution every 20 seconds gives B = 2π/20 = π/10.",
                "Cosine starts at 1, giving h(t) = 10 + 8 cos(πt/10)."
              ],
              "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
              "steps": [
                "The midline is (18 + 2)/2 = 10 and the amplitude is 8.",
                "One revolution every 20 seconds gives B = 2π/20 = π/10.",
                "Cosine starts at 1, giving h(t) = 10 + 8 cos(πt/10)."
              ],
              "id": "algebra2.9.3q1",
              "topic": [
                8,
                2
              ]
            },
            {
              "type": "choice",
              "prompt": "For radius 4 and central angle 3 radians, what is the arc length?",
              "options": [
                "7",
                "3/4",
                "4/3",
                "12"
              ],
              "answer": "12",
              "hint": "For y = A sin(Bx) + D with nonzero A and B, the amplitude is |A|, the midline is y = D, and the period is 2π/|B| in radians.",
              "steps": [
                "For y = A sin(Bx) + D with nonzero A and B, the amplitude is |A|, the midline is y = D, and the period is 2π/|B| in radians.",
                "s = rθ = 4 × 3 = 12."
              ],
              "id": "algebra2.9.3q2",
              "topic": [
                8,
                2
              ]
            },
            {
              "type": "choice",
              "prompt": "Which expression equals 1 − sin²θ?",
              "options": [
                "tan²θ",
                "cos²θ",
                "sin θ",
                "1 + cos²θ"
              ],
              "answer": "cos²θ",
              "hint": "For y = A sin(Bx) + D with nonzero A and B, the amplitude is |A|, the midline is y = D, and the period is 2π/|B| in radians.",
              "steps": [
                "For y = A sin(Bx) + D with nonzero A and B, the amplitude is |A|, the midline is y = D, and the period is 2π/|B| in radians.",
                "Rearrange sin²θ + cos²θ = 1."
              ],
              "id": "algebra2.9.3q3",
              "topic": [
                8,
                2
              ]
            },
            {
              "type": "choice",
              "prompt": "Between 0 inclusive and 2π exclusive, where is sin θ = 1?",
              "options": [
                "0 and π",
                "3π/2",
                "π/2",
                "π"
              ],
              "answer": "π/2",
              "hint": "For y = A sin(Bx) + D with nonzero A and B, the amplitude is |A|, the midline is y = D, and the period is 2π/|B| in radians.",
              "steps": [
                "For y = A sin(Bx) + D with nonzero A and B, the amplitude is |A|, the midline is y = D, and the period is 2π/|B| in radians.",
                "Only the top of the unit circle has y-coordinate 1."
              ],
              "id": "algebra2.9.3q4",
              "topic": [
                8,
                2
              ]
            }
          ],
          "mathWise": {
            "id": "B-zQ6EySUUc",
            "title": "Sinusoidal graphs and transformations"
          }
        },
        {
          "title": "Identities and trigonometric equations",
          "body": "The unit circle’s equation gives cos²θ + sin²θ = 1. When solving trigonometric equations, isolate the ratio, find reference angles, and list every solution in the specified interval. Periodicity can produce infinitely many solutions on an unrestricted domain.",
          "example": "Solve 2 cos θ − 1 = 0 for 0 ≤ θ < 2π.",
          "steps": [
            "Isolate cos θ = 1/2.",
            "The reference angle is π/3. Cosine is positive in quadrants I and IV.",
            "The solutions are θ = π/3 and θ = 5π/3."
          ],
          "activity": {
            "kind": "match",
            "title": "Match the results",
            "prompt": "Match each prompt with its correct result.",
            "pairs": [
              {
                "label": "If cos θ = 3/5 and θ is in quadrant I, what is sin θ?",
                "answer": "4/5"
              },
              {
                "label": "What is cos(π)?",
                "answer": "−1"
              },
              {
                "label": "What is the amplitude of y = −5 cos x + 2?",
                "answer": "5"
              }
            ],
            "hint": "The unit circle’s equation gives cos²θ + sin²θ = 1.",
            "solution": "Read the worked example again to check the method."
          },
          "questions": [
            {
              "type": "choice",
              "prompt": "If cos θ = 3/5 and θ is in quadrant I, what is sin θ?",
              "options": [
                "3/4",
                "2/5",
                "4/5",
                "−4/5"
              ],
              "answer": "4/5",
              "hint": "The unit circle’s equation gives cos²θ + sin²θ = 1.",
              "steps": [
                "The unit circle’s equation gives cos²θ + sin²θ = 1.",
                "sin²θ = 1 − 9/25 = 16/25. Sine is positive in quadrant I."
              ],
              "id": "algebra2.9.4q0",
              "topic": [
                8,
                3
              ]
            },
            {
              "type": "order",
              "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Solve 2 cos θ − 1 = 0 for 0 ≤ θ < 2π.",
              "options": [
                "Isolate cos θ = 1/2.",
                "The reference angle is π/3. Cosine is positive in quadrants I and IV.",
                "The solutions are θ = π/3 and θ = 5π/3."
              ],
              "answer": [
                "Isolate cos θ = 1/2.",
                "The reference angle is π/3. Cosine is positive in quadrants I and IV.",
                "The solutions are θ = π/3 and θ = 5π/3."
              ],
              "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
              "steps": [
                "Isolate cos θ = 1/2.",
                "The reference angle is π/3. Cosine is positive in quadrants I and IV.",
                "The solutions are θ = π/3 and θ = 5π/3."
              ],
              "id": "algebra2.9.4q1",
              "topic": [
                8,
                3
              ]
            },
            {
              "type": "choice",
              "prompt": "Which expression equals 1 − sin²θ?",
              "options": [
                "tan²θ",
                "cos²θ",
                "sin θ",
                "1 + cos²θ"
              ],
              "answer": "cos²θ",
              "hint": "The unit circle’s equation gives cos²θ + sin²θ = 1.",
              "steps": [
                "The unit circle’s equation gives cos²θ + sin²θ = 1.",
                "Rearrange sin²θ + cos²θ = 1."
              ],
              "id": "algebra2.9.4q2",
              "topic": [
                8,
                3
              ]
            },
            {
              "type": "choice",
              "prompt": "Between 0 inclusive and 2π exclusive, where is sin θ = 1?",
              "options": [
                "0 and π",
                "3π/2",
                "π/2",
                "π"
              ],
              "answer": "π/2",
              "hint": "The unit circle’s equation gives cos²θ + sin²θ = 1.",
              "steps": [
                "The unit circle’s equation gives cos²θ + sin²θ = 1.",
                "Only the top of the unit circle has y-coordinate 1."
              ],
              "id": "algebra2.9.4q3",
              "topic": [
                8,
                3
              ]
            },
            {
              "type": "choice",
              "prompt": "What is cos(π)?",
              "options": [
                "1",
                "0",
                "−1",
                "Undefined"
              ],
              "answer": "−1",
              "hint": "The unit circle’s equation gives cos²θ + sin²θ = 1.",
              "steps": [
                "The unit circle’s equation gives cos²θ + sin²θ = 1.",
                "The unit-circle point is (−1, 0)."
              ],
              "id": "algebra2.9.4q4",
              "topic": [
                8,
                3
              ]
            }
          ],
          "mathWise": {
            "id": "kEcbxiLeGTc",
            "title": "Basic trigonometric equations"
          }
        }
      ],
      "practiceTest": {
        "count": 12,
        "questions": [
          {
            "type": "choice",
            "prompt": "What is 270° in radians?",
            "options": [
              "π/2",
              "3π/2",
              "2π/3",
              "3π"
            ],
            "answer": "3π/2",
            "hint": "One radian subtends an arc whose length equals its circle’s radius.",
            "steps": [
              "One radian subtends an arc whose length equals its circle’s radius.",
              "270π/180 simplifies to 3π/2."
            ],
            "id": "algebra2.9.1p0",
            "topic": [
              8,
              0
            ]
          },
          {
            "type": "order",
            "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Convert 150° to radians and find the corresponding arc length on a radius-6 circle.",
            "options": [
              "Use π radians per 180°: 150π/180 = 5π/6.",
              "Use arc length s = rθ.",
              "The length is 6(5π/6) = 5π units."
            ],
            "answer": [
              "Use π radians per 180°: 150π/180 = 5π/6.",
              "Use arc length s = rθ.",
              "The length is 6(5π/6) = 5π units."
            ],
            "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
            "steps": [
              "Use π radians per 180°: 150π/180 = 5π/6.",
              "Use arc length s = rθ.",
              "The length is 6(5π/6) = 5π units."
            ],
            "id": "algebra2.9.1p1",
            "topic": [
              8,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "What is cos(π)?",
            "options": [
              "1",
              "0",
              "−1",
              "Undefined"
            ],
            "answer": "−1",
            "hint": "One radian subtends an arc whose length equals its circle’s radius.",
            "steps": [
              "One radian subtends an arc whose length equals its circle’s radius.",
              "The unit-circle point is (−1, 0)."
            ],
            "id": "algebra2.9.1p2",
            "topic": [
              8,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "What is the amplitude of y = −5 cos x + 2?",
            "options": [
              "5",
              "−5",
              "2",
              "7"
            ],
            "answer": "5",
            "hint": "One radian subtends an arc whose length equals its circle’s radius.",
            "steps": [
              "One radian subtends an arc whose length equals its circle’s radius.",
              "Amplitude is the magnitude of the multiplier."
            ],
            "id": "algebra2.9.1p3",
            "topic": [
              8,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "For radius 4 and central angle 3 radians, what is the arc length?",
            "options": [
              "7",
              "3/4",
              "4/3",
              "12"
            ],
            "answer": "12",
            "hint": "One radian subtends an arc whose length equals its circle’s radius.",
            "steps": [
              "One radian subtends an arc whose length equals its circle’s radius.",
              "s = rθ = 4 × 3 = 12."
            ],
            "id": "algebra2.9.1p4",
            "topic": [
              8,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "What is sin(3π/2)?",
            "options": [
              "0",
              "1",
              "Undefined",
              "−1"
            ],
            "answer": "−1",
            "hint": "On the unit circle, the point at angle θ is (cos θ, sin θ).",
            "steps": [
              "On the unit circle, the point at angle θ is (cos θ, sin θ).",
              "At three quarters of a turn the unit-circle point is (0, −1)."
            ],
            "id": "algebra2.9.2p0",
            "topic": [
              8,
              1
            ]
          },
          {
            "type": "order",
            "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Find sin(5π/6) and cos(5π/6).",
            "options": [
              "The angle is in quadrant II and has reference angle π/6.",
              "At π/6, cosine is √3/2 and sine is 1/2.",
              "The x-coordinate is negative in quadrant II, so sin(5π/6) = 1/2 and cos(5π/6) = −√3/2."
            ],
            "answer": [
              "The angle is in quadrant II and has reference angle π/6.",
              "At π/6, cosine is √3/2 and sine is 1/2.",
              "The x-coordinate is negative in quadrant II, so sin(5π/6) = 1/2 and cos(5π/6) = −√3/2."
            ],
            "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
            "steps": [
              "The angle is in quadrant II and has reference angle π/6.",
              "At π/6, cosine is √3/2 and sine is 1/2.",
              "The x-coordinate is negative in quadrant II, so sin(5π/6) = 1/2 and cos(5π/6) = −√3/2."
            ],
            "id": "algebra2.9.2p1",
            "topic": [
              8,
              1
            ]
          },
          {
            "type": "choice",
            "prompt": "Which expression equals 1 − sin²θ?",
            "options": [
              "tan²θ",
              "cos²θ",
              "sin θ",
              "1 + cos²θ"
            ],
            "answer": "cos²θ",
            "hint": "On the unit circle, the point at angle θ is (cos θ, sin θ).",
            "steps": [
              "On the unit circle, the point at angle θ is (cos θ, sin θ).",
              "Rearrange sin²θ + cos²θ = 1."
            ],
            "id": "algebra2.9.2p4",
            "topic": [
              8,
              1
            ]
          },
          {
            "type": "choice",
            "prompt": "What is the period of y = 3 sin(4x) in radians?",
            "options": [
              "π/2",
              "4π",
              "2π",
              "3"
            ],
            "answer": "π/2",
            "hint": "For y = A sin(Bx) + D with nonzero A and B, the amplitude is |A|, the midline is y = D, and the period is 2π/|B| in radians.",
            "steps": [
              "For y = A sin(Bx) + D with nonzero A and B, the amplitude is |A|, the midline is y = D, and the period is 2π/|B| in radians.",
              "The period is 2π/4 = π/2."
            ],
            "id": "algebra2.9.3p0",
            "topic": [
              8,
              2
            ]
          },
          {
            "type": "order",
            "prompt": "Rebuild the worked solution in the sequence shown in your lesson. A wheel seat ranges from 2 to 18 meters and repeats every 20 seconds. Model its height if it starts at the highest point.",
            "options": [
              "The midline is (18 + 2)/2 = 10 and the amplitude is 8.",
              "One revolution every 20 seconds gives B = 2π/20 = π/10.",
              "Cosine starts at 1, giving h(t) = 10 + 8 cos(πt/10)."
            ],
            "answer": [
              "The midline is (18 + 2)/2 = 10 and the amplitude is 8.",
              "One revolution every 20 seconds gives B = 2π/20 = π/10.",
              "Cosine starts at 1, giving h(t) = 10 + 8 cos(πt/10)."
            ],
            "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
            "steps": [
              "The midline is (18 + 2)/2 = 10 and the amplitude is 8.",
              "One revolution every 20 seconds gives B = 2π/20 = π/10.",
              "Cosine starts at 1, giving h(t) = 10 + 8 cos(πt/10)."
            ],
            "id": "algebra2.9.3p1",
            "topic": [
              8,
              2
            ]
          },
          {
            "type": "choice",
            "prompt": "Between 0 inclusive and 2π exclusive, where is sin θ = 1?",
            "options": [
              "0 and π",
              "3π/2",
              "π/2",
              "π"
            ],
            "answer": "π/2",
            "hint": "For y = A sin(Bx) + D with nonzero A and B, the amplitude is |A|, the midline is y = D, and the period is 2π/|B| in radians.",
            "steps": [
              "For y = A sin(Bx) + D with nonzero A and B, the amplitude is |A|, the midline is y = D, and the period is 2π/|B| in radians.",
              "Only the top of the unit circle has y-coordinate 1."
            ],
            "id": "algebra2.9.3p4",
            "topic": [
              8,
              2
            ]
          },
          {
            "type": "choice",
            "prompt": "If cos θ = 3/5 and θ is in quadrant I, what is sin θ?",
            "options": [
              "3/4",
              "2/5",
              "4/5",
              "−4/5"
            ],
            "answer": "4/5",
            "hint": "The unit circle’s equation gives cos²θ + sin²θ = 1.",
            "steps": [
              "The unit circle’s equation gives cos²θ + sin²θ = 1.",
              "sin²θ = 1 − 9/25 = 16/25. Sine is positive in quadrant I."
            ],
            "id": "algebra2.9.4p0",
            "topic": [
              8,
              3
            ]
          },
          {
            "type": "order",
            "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Solve 2 cos θ − 1 = 0 for 0 ≤ θ < 2π.",
            "options": [
              "Isolate cos θ = 1/2.",
              "The reference angle is π/3. Cosine is positive in quadrants I and IV.",
              "The solutions are θ = π/3 and θ = 5π/3."
            ],
            "answer": [
              "Isolate cos θ = 1/2.",
              "The reference angle is π/3. Cosine is positive in quadrants I and IV.",
              "The solutions are θ = π/3 and θ = 5π/3."
            ],
            "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
            "steps": [
              "Isolate cos θ = 1/2.",
              "The reference angle is π/3. Cosine is positive in quadrants I and IV.",
              "The solutions are θ = π/3 and θ = 5π/3."
            ],
            "id": "algebra2.9.4p1",
            "topic": [
              8,
              3
            ]
          },
          {
            "type": "numeric",
            "prompt": "Consider y = 3 sin(2x) + 5, with x in radians. Find the amplitude.",
            "answer": 3,
            "hint": "The coefficient outside sine is the amplitude. The additive constant places the midline. The period in radians is 2π divided by the coefficient of x.",
            "steps": [
              "The coefficient outside sine is the amplitude. The additive constant places the midline. The period in radians is 2π divided by the coefficient of x.",
              "The maximum distance from the midline is the coefficient 3."
            ],
            "id": "algebra2.8.pextra0.0.0",
            "topic": [
              8,
              2
            ]
          },
          {
            "type": "numeric",
            "prompt": "Consider y = 3 sin(2x) + 5, with x in radians. Find the midline’s y-coordinate.",
            "answer": 5,
            "hint": "The coefficient outside sine is the amplitude. The additive constant places the midline. The period in radians is 2π divided by the coefficient of x.",
            "steps": [
              "The coefficient outside sine is the amplitude. The additive constant places the midline. The period in radians is 2π divided by the coefficient of x.",
              "The sine term averages zero over a full cycle, leaving 5."
            ],
            "id": "algebra2.8.pextra0.0.1",
            "topic": [
              8,
              2
            ]
          },
          {
            "type": "numeric",
            "prompt": "Consider y = 3 sin(2x) + 5, with x in radians. What coefficient of π gives the period?",
            "answer": 1,
            "hint": "The coefficient outside sine is the amplitude. The additive constant places the midline. The period in radians is 2π divided by the coefficient of x.",
            "steps": [
              "The coefficient outside sine is the amplitude. The additive constant places the midline. The period in radians is 2π divided by the coefficient of x.",
              "The period is 2π/2 = π."
            ],
            "id": "algebra2.8.pextra0.0.2",
            "topic": [
              8,
              2
            ]
          },
          {
            "type": "numeric",
            "prompt": "Consider y = 5 sin(2x) + 7, with x in radians. Find the amplitude.",
            "answer": 5,
            "hint": "The coefficient outside sine is the amplitude. The additive constant places the midline. The period in radians is 2π divided by the coefficient of x.",
            "steps": [
              "The coefficient outside sine is the amplitude. The additive constant places the midline. The period in radians is 2π divided by the coefficient of x.",
              "The maximum distance from the midline is the coefficient 5."
            ],
            "id": "algebra2.8.pextra0.1.0",
            "topic": [
              8,
              2
            ]
          },
          {
            "type": "numeric",
            "prompt": "Consider y = 5 sin(2x) + 7, with x in radians. Find the midline’s y-coordinate.",
            "answer": 7,
            "hint": "The coefficient outside sine is the amplitude. The additive constant places the midline. The period in radians is 2π divided by the coefficient of x.",
            "steps": [
              "The coefficient outside sine is the amplitude. The additive constant places the midline. The period in radians is 2π divided by the coefficient of x.",
              "The sine term averages zero over a full cycle, leaving 7."
            ],
            "id": "algebra2.8.pextra0.1.1",
            "topic": [
              8,
              2
            ]
          },
          {
            "type": "numeric",
            "prompt": "Consider y = 5 sin(2x) + 7, with x in radians. What coefficient of π gives the period?",
            "answer": 1,
            "hint": "The coefficient outside sine is the amplitude. The additive constant places the midline. The period in radians is 2π divided by the coefficient of x.",
            "steps": [
              "The coefficient outside sine is the amplitude. The additive constant places the midline. The period in radians is 2π divided by the coefficient of x.",
              "The period is 2π/2 = π."
            ],
            "id": "algebra2.8.pextra0.1.2",
            "topic": [
              8,
              2
            ]
          }
        ]
      },
      "unitExam": {
        "count": 16,
        "questions": [
          {
            "type": "choice",
            "prompt": "What is 270° in radians?",
            "options": [
              "π/2",
              "3π/2",
              "2π/3",
              "3π"
            ],
            "answer": "3π/2",
            "hint": "One radian subtends an arc whose length equals its circle’s radius.",
            "steps": [
              "One radian subtends an arc whose length equals its circle’s radius.",
              "270π/180 simplifies to 3π/2."
            ],
            "id": "algebra2.9.1e0",
            "topic": [
              8,
              0
            ]
          },
          {
            "type": "order",
            "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Convert 150° to radians and find the corresponding arc length on a radius-6 circle.",
            "options": [
              "Use π radians per 180°: 150π/180 = 5π/6.",
              "Use arc length s = rθ.",
              "The length is 6(5π/6) = 5π units."
            ],
            "answer": [
              "Use π radians per 180°: 150π/180 = 5π/6.",
              "Use arc length s = rθ.",
              "The length is 6(5π/6) = 5π units."
            ],
            "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
            "steps": [
              "Use π radians per 180°: 150π/180 = 5π/6.",
              "Use arc length s = rθ.",
              "The length is 6(5π/6) = 5π units."
            ],
            "id": "algebra2.9.1e1",
            "topic": [
              8,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "What is cos(π)?",
            "options": [
              "1",
              "0",
              "−1",
              "Undefined"
            ],
            "answer": "−1",
            "hint": "One radian subtends an arc whose length equals its circle’s radius.",
            "steps": [
              "One radian subtends an arc whose length equals its circle’s radius.",
              "The unit-circle point is (−1, 0)."
            ],
            "id": "algebra2.9.1e2",
            "topic": [
              8,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "What is the amplitude of y = −5 cos x + 2?",
            "options": [
              "5",
              "−5",
              "2",
              "7"
            ],
            "answer": "5",
            "hint": "One radian subtends an arc whose length equals its circle’s radius.",
            "steps": [
              "One radian subtends an arc whose length equals its circle’s radius.",
              "Amplitude is the magnitude of the multiplier."
            ],
            "id": "algebra2.9.1e3",
            "topic": [
              8,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "For radius 4 and central angle 3 radians, what is the arc length?",
            "options": [
              "7",
              "3/4",
              "4/3",
              "12"
            ],
            "answer": "12",
            "hint": "One radian subtends an arc whose length equals its circle’s radius.",
            "steps": [
              "One radian subtends an arc whose length equals its circle’s radius.",
              "s = rθ = 4 × 3 = 12."
            ],
            "id": "algebra2.9.1e4",
            "topic": [
              8,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "What is sin(3π/2)?",
            "options": [
              "0",
              "1",
              "Undefined",
              "−1"
            ],
            "answer": "−1",
            "hint": "On the unit circle, the point at angle θ is (cos θ, sin θ).",
            "steps": [
              "On the unit circle, the point at angle θ is (cos θ, sin θ).",
              "At three quarters of a turn the unit-circle point is (0, −1)."
            ],
            "id": "algebra2.9.2e0",
            "topic": [
              8,
              1
            ]
          },
          {
            "type": "order",
            "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Find sin(5π/6) and cos(5π/6).",
            "options": [
              "The angle is in quadrant II and has reference angle π/6.",
              "At π/6, cosine is √3/2 and sine is 1/2.",
              "The x-coordinate is negative in quadrant II, so sin(5π/6) = 1/2 and cos(5π/6) = −√3/2."
            ],
            "answer": [
              "The angle is in quadrant II and has reference angle π/6.",
              "At π/6, cosine is √3/2 and sine is 1/2.",
              "The x-coordinate is negative in quadrant II, so sin(5π/6) = 1/2 and cos(5π/6) = −√3/2."
            ],
            "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
            "steps": [
              "The angle is in quadrant II and has reference angle π/6.",
              "At π/6, cosine is √3/2 and sine is 1/2.",
              "The x-coordinate is negative in quadrant II, so sin(5π/6) = 1/2 and cos(5π/6) = −√3/2."
            ],
            "id": "algebra2.9.2e1",
            "topic": [
              8,
              1
            ]
          },
          {
            "type": "choice",
            "prompt": "Which expression equals 1 − sin²θ?",
            "options": [
              "tan²θ",
              "cos²θ",
              "sin θ",
              "1 + cos²θ"
            ],
            "answer": "cos²θ",
            "hint": "On the unit circle, the point at angle θ is (cos θ, sin θ).",
            "steps": [
              "On the unit circle, the point at angle θ is (cos θ, sin θ).",
              "Rearrange sin²θ + cos²θ = 1."
            ],
            "id": "algebra2.9.2e4",
            "topic": [
              8,
              1
            ]
          },
          {
            "type": "choice",
            "prompt": "What is the period of y = 3 sin(4x) in radians?",
            "options": [
              "π/2",
              "4π",
              "2π",
              "3"
            ],
            "answer": "π/2",
            "hint": "For y = A sin(Bx) + D with nonzero A and B, the amplitude is |A|, the midline is y = D, and the period is 2π/|B| in radians.",
            "steps": [
              "For y = A sin(Bx) + D with nonzero A and B, the amplitude is |A|, the midline is y = D, and the period is 2π/|B| in radians.",
              "The period is 2π/4 = π/2."
            ],
            "id": "algebra2.9.3e0",
            "topic": [
              8,
              2
            ]
          },
          {
            "type": "order",
            "prompt": "Rebuild the worked solution in the sequence shown in your lesson. A wheel seat ranges from 2 to 18 meters and repeats every 20 seconds. Model its height if it starts at the highest point.",
            "options": [
              "The midline is (18 + 2)/2 = 10 and the amplitude is 8.",
              "One revolution every 20 seconds gives B = 2π/20 = π/10.",
              "Cosine starts at 1, giving h(t) = 10 + 8 cos(πt/10)."
            ],
            "answer": [
              "The midline is (18 + 2)/2 = 10 and the amplitude is 8.",
              "One revolution every 20 seconds gives B = 2π/20 = π/10.",
              "Cosine starts at 1, giving h(t) = 10 + 8 cos(πt/10)."
            ],
            "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
            "steps": [
              "The midline is (18 + 2)/2 = 10 and the amplitude is 8.",
              "One revolution every 20 seconds gives B = 2π/20 = π/10.",
              "Cosine starts at 1, giving h(t) = 10 + 8 cos(πt/10)."
            ],
            "id": "algebra2.9.3e1",
            "topic": [
              8,
              2
            ]
          },
          {
            "type": "choice",
            "prompt": "Between 0 inclusive and 2π exclusive, where is sin θ = 1?",
            "options": [
              "0 and π",
              "3π/2",
              "π/2",
              "π"
            ],
            "answer": "π/2",
            "hint": "For y = A sin(Bx) + D with nonzero A and B, the amplitude is |A|, the midline is y = D, and the period is 2π/|B| in radians.",
            "steps": [
              "For y = A sin(Bx) + D with nonzero A and B, the amplitude is |A|, the midline is y = D, and the period is 2π/|B| in radians.",
              "Only the top of the unit circle has y-coordinate 1."
            ],
            "id": "algebra2.9.3e4",
            "topic": [
              8,
              2
            ]
          },
          {
            "type": "choice",
            "prompt": "If cos θ = 3/5 and θ is in quadrant I, what is sin θ?",
            "options": [
              "3/4",
              "2/5",
              "4/5",
              "−4/5"
            ],
            "answer": "4/5",
            "hint": "The unit circle’s equation gives cos²θ + sin²θ = 1.",
            "steps": [
              "The unit circle’s equation gives cos²θ + sin²θ = 1.",
              "sin²θ = 1 − 9/25 = 16/25. Sine is positive in quadrant I."
            ],
            "id": "algebra2.9.4e0",
            "topic": [
              8,
              3
            ]
          },
          {
            "type": "order",
            "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Solve 2 cos θ − 1 = 0 for 0 ≤ θ < 2π.",
            "options": [
              "Isolate cos θ = 1/2.",
              "The reference angle is π/3. Cosine is positive in quadrants I and IV.",
              "The solutions are θ = π/3 and θ = 5π/3."
            ],
            "answer": [
              "Isolate cos θ = 1/2.",
              "The reference angle is π/3. Cosine is positive in quadrants I and IV.",
              "The solutions are θ = π/3 and θ = 5π/3."
            ],
            "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
            "steps": [
              "Isolate cos θ = 1/2.",
              "The reference angle is π/3. Cosine is positive in quadrants I and IV.",
              "The solutions are θ = π/3 and θ = 5π/3."
            ],
            "id": "algebra2.9.4e1",
            "topic": [
              8,
              3
            ]
          },
          {
            "type": "choice",
            "prompt": "What is 270° in radians?",
            "options": [
              "π/2",
              "3π/2",
              "2π/3",
              "3π"
            ],
            "answer": "3π/2",
            "hint": "One radian subtends an arc whose length equals its circle’s radius.",
            "steps": [
              "One radian subtends an arc whose length equals its circle’s radius.",
              "270π/180 simplifies to 3π/2."
            ],
            "id": "algebra2.8.er0.0",
            "topic": [
              8,
              0
            ]
          },
          {
            "type": "order",
            "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Convert 150° to radians and find the corresponding arc length on a radius-6 circle.",
            "options": [
              "Use π radians per 180°: 150π/180 = 5π/6.",
              "Use arc length s = rθ.",
              "The length is 6(5π/6) = 5π units."
            ],
            "answer": [
              "Use π radians per 180°: 150π/180 = 5π/6.",
              "Use arc length s = rθ.",
              "The length is 6(5π/6) = 5π units."
            ],
            "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
            "steps": [
              "Use π radians per 180°: 150π/180 = 5π/6.",
              "Use arc length s = rθ.",
              "The length is 6(5π/6) = 5π units."
            ],
            "id": "algebra2.8.er0.1",
            "topic": [
              8,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "What is cos(π)?",
            "options": [
              "1",
              "0",
              "−1",
              "Undefined"
            ],
            "answer": "−1",
            "hint": "One radian subtends an arc whose length equals its circle’s radius.",
            "steps": [
              "One radian subtends an arc whose length equals its circle’s radius.",
              "The unit-circle point is (−1, 0)."
            ],
            "id": "algebra2.8.er0.2",
            "topic": [
              8,
              0
            ]
          },
          {
            "type": "numeric",
            "prompt": "Consider y = 7 sin(2x) + 9, with x in radians. Find the amplitude.",
            "answer": 7,
            "hint": "The coefficient outside sine is the amplitude. The additive constant places the midline. The period in radians is 2π divided by the coefficient of x.",
            "steps": [
              "The coefficient outside sine is the amplitude. The additive constant places the midline. The period in radians is 2π divided by the coefficient of x.",
              "The maximum distance from the midline is the coefficient 7."
            ],
            "id": "algebra2.8.eextra0.0.0",
            "topic": [
              8,
              2
            ]
          },
          {
            "type": "numeric",
            "prompt": "Consider y = 7 sin(2x) + 9, with x in radians. Find the midline’s y-coordinate.",
            "answer": 9,
            "hint": "The coefficient outside sine is the amplitude. The additive constant places the midline. The period in radians is 2π divided by the coefficient of x.",
            "steps": [
              "The coefficient outside sine is the amplitude. The additive constant places the midline. The period in radians is 2π divided by the coefficient of x.",
              "The sine term averages zero over a full cycle, leaving 9."
            ],
            "id": "algebra2.8.eextra0.0.1",
            "topic": [
              8,
              2
            ]
          },
          {
            "type": "numeric",
            "prompt": "Consider y = 7 sin(2x) + 9, with x in radians. What coefficient of π gives the period?",
            "answer": 1,
            "hint": "The coefficient outside sine is the amplitude. The additive constant places the midline. The period in radians is 2π divided by the coefficient of x.",
            "steps": [
              "The coefficient outside sine is the amplitude. The additive constant places the midline. The period in radians is 2π divided by the coefficient of x.",
              "The period is 2π/2 = π."
            ],
            "id": "algebra2.8.eextra0.0.2",
            "topic": [
              8,
              2
            ]
          },
          {
            "type": "numeric",
            "prompt": "Consider y = 9 sin(2x) + 11, with x in radians. Find the amplitude.",
            "answer": 9,
            "hint": "The coefficient outside sine is the amplitude. The additive constant places the midline. The period in radians is 2π divided by the coefficient of x.",
            "steps": [
              "The coefficient outside sine is the amplitude. The additive constant places the midline. The period in radians is 2π divided by the coefficient of x.",
              "The maximum distance from the midline is the coefficient 9."
            ],
            "id": "algebra2.8.eextra0.1.0",
            "topic": [
              8,
              2
            ]
          },
          {
            "type": "numeric",
            "prompt": "Consider y = 9 sin(2x) + 11, with x in radians. Find the midline’s y-coordinate.",
            "answer": 11,
            "hint": "The coefficient outside sine is the amplitude. The additive constant places the midline. The period in radians is 2π divided by the coefficient of x.",
            "steps": [
              "The coefficient outside sine is the amplitude. The additive constant places the midline. The period in radians is 2π divided by the coefficient of x.",
              "The sine term averages zero over a full cycle, leaving 11."
            ],
            "id": "algebra2.8.eextra0.1.1",
            "topic": [
              8,
              2
            ]
          },
          {
            "type": "numeric",
            "prompt": "Consider y = 9 sin(2x) + 11, with x in radians. What coefficient of π gives the period?",
            "answer": 1,
            "hint": "The coefficient outside sine is the amplitude. The additive constant places the midline. The period in radians is 2π divided by the coefficient of x.",
            "steps": [
              "The coefficient outside sine is the amplitude. The additive constant places the midline. The period in radians is 2π divided by the coefficient of x.",
              "The period is 2π/2 = π."
            ],
            "id": "algebra2.8.eextra0.1.2",
            "topic": [
              8,
              2
            ]
          }
        ]
      }
    },
    {
      "title": "Probability and statistical inference",
      "summary": "Use counts and conditional probabilities, study distributions, and judge what conclusions samples and experiments support.",
      "lessons": [
        {
          "title": "Counting and compound probability",
          "body": "The multiplication principle counts outcomes in successive choices. With distinct objects and no repetition, permutations count ordered selections, while combinations ignore order. For equally likely outcomes, probability equals favorable outcomes divided by total outcomes.",
          "example": "How many two-person teams can be chosen from 6 students?",
          "steps": [
            "Selecting two in order gives 6 × 5 = 30 arrangements.",
            "Each team appears twice because its two names can be reversed.",
            "Divide by 2 to get 15 teams."
          ],
          "activity": {
            "kind": "match",
            "title": "Match the results",
            "prompt": "Match each prompt with its correct result.",
            "pairs": [
              {
                "label": "How many different pairs can be formed from 5 distinct people?",
                "answer": "10"
              },
              {
                "label": "How many ordered arrangements of 3 distinct books are possible?",
                "answer": "6"
              },
              {
                "label": "A bag has 3 blue and 2 red counters. Draw two without replacement. What is P(both red)?",
                "answer": "1/10"
              }
            ],
            "hint": "The multiplication principle counts outcomes in successive choices.",
            "solution": "Read the worked example again to check the method."
          },
          "questions": [
            {
              "type": "choice",
              "prompt": "How many different pairs can be formed from 5 distinct people?",
              "options": [
                "20",
                "10",
                "25",
                "5"
              ],
              "answer": "10",
              "hint": "The multiplication principle counts outcomes in successive choices.",
              "steps": [
                "The multiplication principle counts outcomes in successive choices.",
                "5 × 4 / 2 = 10 unordered pairs."
              ],
              "id": "algebra2.10.1q0",
              "topic": [
                9,
                0
              ]
            },
            {
              "type": "order",
              "prompt": "Rebuild the worked solution in the sequence shown in your lesson. How many two-person teams can be chosen from 6 students?",
              "options": [
                "Selecting two in order gives 6 × 5 = 30 arrangements.",
                "Each team appears twice because its two names can be reversed.",
                "Divide by 2 to get 15 teams."
              ],
              "answer": [
                "Selecting two in order gives 6 × 5 = 30 arrangements.",
                "Each team appears twice because its two names can be reversed.",
                "Divide by 2 to get 15 teams."
              ],
              "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
              "steps": [
                "Selecting two in order gives 6 × 5 = 30 arrangements.",
                "Each team appears twice because its two names can be reversed.",
                "Divide by 2 to get 15 teams."
              ],
              "id": "algebra2.10.1q1",
              "topic": [
                9,
                0
              ]
            },
            {
              "type": "choice",
              "prompt": "How many ordered arrangements of 3 distinct books are possible?",
              "options": [
                "3",
                "6",
                "9",
                "27"
              ],
              "answer": "6",
              "hint": "The multiplication principle counts outcomes in successive choices.",
              "steps": [
                "The multiplication principle counts outcomes in successive choices.",
                "There are 3 × 2 × 1 = 6 orders."
              ],
              "id": "algebra2.10.1q2",
              "topic": [
                9,
                0
              ]
            },
            {
              "type": "choice",
              "prompt": "A bag has 3 blue and 2 red counters. Draw two without replacement. What is P(both red)?",
              "options": [
                "4/25",
                "1/5",
                "1/10",
                "2/3"
              ],
              "answer": "1/10",
              "hint": "The multiplication principle counts outcomes in successive choices.",
              "steps": [
                "The multiplication principle counts outcomes in successive choices.",
                "Multiply (2/5)(1/4) = 1/10."
              ],
              "id": "algebra2.10.1q3",
              "topic": [
                9,
                0
              ]
            },
            {
              "type": "choice",
              "prompt": "A score has z = −1.5. What does that mean?",
              "options": [
                "1.5 standard deviations below the mean",
                "1.5 units above the mean",
                "15% of the mean",
                "The score is negative"
              ],
              "answer": "1.5 standard deviations below the mean",
              "hint": "The multiplication principle counts outcomes in successive choices.",
              "steps": [
                "The multiplication principle counts outcomes in successive choices.",
                "The sign gives direction and the magnitude gives distance in standard deviations."
              ],
              "id": "algebra2.10.1q4",
              "topic": [
                9,
                0
              ]
            }
          ]
        },
        {
          "title": "Conditional probability and independence",
          "body": "P(A given B) uses only outcomes in B as its new sample space. Divide P(A and B) by P(B), assuming P(B) > 0. If knowing B leaves the probability of A unchanged, the events are independent.",
          "example": "In a club, 12 students bike to school and 5 of those also play soccer. Given a student bikes, find the chance they play soccer.",
          "steps": [
            "Restrict the sample space to the 12 students who bike.",
            "Of those 12, five play soccer.",
            "The conditional probability is 5/12."
          ],
          "activity": {
            "kind": "match",
            "title": "Match the results",
            "prompt": "Match each prompt with its correct result.",
            "pairs": [
              {
                "label": "If P(A) = 0.4 and P(B) = 0.5 for independent events, find P(A and B).",
                "answer": "0.2"
              },
              {
                "label": "How many ordered arrangements of 3 distinct books are possible?",
                "answer": "6"
              },
              {
                "label": "A bag has 3 blue and 2 red counters. Draw two without replacement. What is P(both red)?",
                "answer": "1/10"
              }
            ],
            "hint": "P(A given B) uses only outcomes in B as its new sample space.",
            "solution": "Read the worked example again to check the method."
          },
          "questions": [
            {
              "type": "choice",
              "prompt": "If P(A) = 0.4 and P(B) = 0.5 for independent events, find P(A and B).",
              "options": [
                "0.9",
                "0.1",
                "0.45",
                "0.2"
              ],
              "answer": "0.2",
              "hint": "P(A given B) uses only outcomes in B as its new sample space.",
              "steps": [
                "P(A given B) uses only outcomes in B as its new sample space.",
                "Independence allows multiplication: 0.4 × 0.5 = 0.2."
              ],
              "id": "algebra2.10.2q0",
              "topic": [
                9,
                1
              ]
            },
            {
              "type": "order",
              "prompt": "Rebuild the worked solution in the sequence shown in your lesson. In a club, 12 students bike to school and 5 of those also play soccer. Given a student bikes, find the chance they play soccer.",
              "options": [
                "Restrict the sample space to the 12 students who bike.",
                "Of those 12, five play soccer.",
                "The conditional probability is 5/12."
              ],
              "answer": [
                "Restrict the sample space to the 12 students who bike.",
                "Of those 12, five play soccer.",
                "The conditional probability is 5/12."
              ],
              "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
              "steps": [
                "Restrict the sample space to the 12 students who bike.",
                "Of those 12, five play soccer.",
                "The conditional probability is 5/12."
              ],
              "id": "algebra2.10.2q1",
              "topic": [
                9,
                1
              ]
            },
            {
              "type": "choice",
              "prompt": "A bag has 3 blue and 2 red counters. Draw two without replacement. What is P(both red)?",
              "options": [
                "4/25",
                "1/5",
                "1/10",
                "2/3"
              ],
              "answer": "1/10",
              "hint": "P(A given B) uses only outcomes in B as its new sample space.",
              "steps": [
                "P(A given B) uses only outcomes in B as its new sample space.",
                "Multiply (2/5)(1/4) = 1/10."
              ],
              "id": "algebra2.10.2q2",
              "topic": [
                9,
                1
              ]
            },
            {
              "type": "choice",
              "prompt": "A score has z = −1.5. What does that mean?",
              "options": [
                "1.5 standard deviations below the mean",
                "1.5 units above the mean",
                "15% of the mean",
                "The score is negative"
              ],
              "answer": "1.5 standard deviations below the mean",
              "hint": "P(A given B) uses only outcomes in B as its new sample space.",
              "steps": [
                "P(A given B) uses only outcomes in B as its new sample space.",
                "The sign gives direction and the magnitude gives distance in standard deviations."
              ],
              "id": "algebra2.10.2q3",
              "topic": [
                9,
                1
              ]
            },
            {
              "type": "choice",
              "prompt": "Which sample best estimates opinions of all students at a school?",
              "options": [
                "First ten students in the library",
                "Members of one club",
                "Those who volunteer online",
                "A random sample from the full student roster"
              ],
              "answer": "A random sample from the full student roster",
              "hint": "P(A given B) uses only outcomes in B as its new sample space.",
              "steps": [
                "P(A given B) uses only outcomes in B as its new sample space.",
                "Randomly selecting from the whole target population reduces selection bias."
              ],
              "id": "algebra2.10.2q4",
              "topic": [
                9,
                1
              ]
            }
          ],
          "mathWise": {
            "id": "ETgYbFmV0Ws",
            "title": "Conditional probability and two-way tables"
          }
        },
        {
          "title": "Distributions and standard scores",
          "body": "A distribution describes how data values are spread. Standard deviation measures spread about the mean in the original units. A z-score counts standard deviations from the mean. In an approximately normal distribution, roughly 68%, 95%, and 99.7% of observations lie within one, two, and three standard deviations.",
          "example": "A score is 78 in a distribution with mean 70 and standard deviation 4. Find its z-score.",
          "steps": [
            "Find the signed distance from the mean: 78 − 70 = 8.",
            "Divide by the standard deviation: 8/4 = 2.",
            "The score lies two standard deviations above the mean."
          ],
          "activity": {
            "kind": "match",
            "title": "Match the results",
            "prompt": "Match each prompt with its correct result.",
            "pairs": [
              {
                "label": "A normal distribution has mean 50 and standard deviation 3. About 95% of values lie in which interval?",
                "answer": "44 to 56"
              },
              {
                "label": "How many ordered arrangements of 3 distinct books are possible?",
                "answer": "6"
              },
              {
                "label": "A bag has 3 blue and 2 red counters. Draw two without replacement. What is P(both red)?",
                "answer": "1/10"
              }
            ],
            "hint": "A distribution describes how data values are spread.",
            "solution": "Read the worked example again to check the method."
          },
          "questions": [
            {
              "type": "choice",
              "prompt": "A normal distribution has mean 50 and standard deviation 3. About 95% of values lie in which interval?",
              "options": [
                "44 to 56",
                "47 to 53",
                "41 to 59",
                "48 to 52"
              ],
              "answer": "44 to 56",
              "hint": "A distribution describes how data values are spread.",
              "steps": [
                "A distribution describes how data values are spread.",
                "Use mean ± two standard deviations, or 50 ± 6."
              ],
              "id": "algebra2.10.3q0",
              "topic": [
                9,
                2
              ]
            },
            {
              "type": "order",
              "prompt": "Rebuild the worked solution in the sequence shown in your lesson. A score is 78 in a distribution with mean 70 and standard deviation 4. Find its z-score.",
              "options": [
                "Find the signed distance from the mean: 78 − 70 = 8.",
                "Divide by the standard deviation: 8/4 = 2.",
                "The score lies two standard deviations above the mean."
              ],
              "answer": [
                "Find the signed distance from the mean: 78 − 70 = 8.",
                "Divide by the standard deviation: 8/4 = 2.",
                "The score lies two standard deviations above the mean."
              ],
              "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
              "steps": [
                "Find the signed distance from the mean: 78 − 70 = 8.",
                "Divide by the standard deviation: 8/4 = 2.",
                "The score lies two standard deviations above the mean."
              ],
              "id": "algebra2.10.3q1",
              "topic": [
                9,
                2
              ]
            },
            {
              "type": "choice",
              "prompt": "A score has z = −1.5. What does that mean?",
              "options": [
                "1.5 standard deviations below the mean",
                "1.5 units above the mean",
                "15% of the mean",
                "The score is negative"
              ],
              "answer": "1.5 standard deviations below the mean",
              "hint": "A distribution describes how data values are spread.",
              "steps": [
                "A distribution describes how data values are spread.",
                "The sign gives direction and the magnitude gives distance in standard deviations."
              ],
              "id": "algebra2.10.3q2",
              "topic": [
                9,
                2
              ]
            },
            {
              "type": "choice",
              "prompt": "Which sample best estimates opinions of all students at a school?",
              "options": [
                "First ten students in the library",
                "Members of one club",
                "Those who volunteer online",
                "A random sample from the full student roster"
              ],
              "answer": "A random sample from the full student roster",
              "hint": "A distribution describes how data values are spread.",
              "steps": [
                "A distribution describes how data values are spread.",
                "Randomly selecting from the whole target population reduces selection bias."
              ],
              "id": "algebra2.10.3q3",
              "topic": [
                9,
                2
              ]
            },
            {
              "type": "choice",
              "prompt": "If P(A) = 0.5, P(B) = 0.4, and P(A and B) = 0.1, what is P(A or B)?",
              "options": [
                "0.9",
                "0.8",
                "1.0",
                "0.2"
              ],
              "answer": "0.8",
              "hint": "A distribution describes how data values are spread.",
              "steps": [
                "A distribution describes how data values are spread.",
                "Add individual probabilities and subtract the overlap: 0.5 + 0.4 − 0.1 = 0.8."
              ],
              "id": "algebra2.10.3q4",
              "topic": [
                9,
                2
              ]
            }
          ],
          "mathWise": {
            "id": "qqOyy_NjflU",
            "title": "Standard deviation and z-scores"
          }
        },
        {
          "title": "Sampling, experiments, and variability",
          "body": "A random sample supports generalization to the population it represents. Random assignment in an experiment helps isolate a treatment’s effect. Sampling distributions show how estimates vary even without bias; larger random samples tend to reduce that variation.",
          "example": "A school randomly selects 150 students to estimate average nightly sleep. Can it conclude that more sleep raises grades?",
          "steps": [
            "Random selection can support an estimate of average sleep for the school.",
            "Students were observed rather than randomly assigned sleep schedules.",
            "An association with grades could have other causes, so this survey alone cannot establish causation."
          ],
          "activity": {
            "kind": "match",
            "title": "Match the results",
            "prompt": "Match each prompt with its correct result.",
            "pairs": [
              {
                "label": "Which design gives the strongest evidence that a new tutoring program causes improvement?",
                "answer": "Randomly assign students to tutoring or a comparison group"
              },
              {
                "label": "How many ordered arrangements of 3 distinct books are possible?",
                "answer": "6"
              },
              {
                "label": "A bag has 3 blue and 2 red counters. Draw two without replacement. What is P(both red)?",
                "answer": "1/10"
              }
            ],
            "hint": "A random sample supports generalization to the population it represents.",
            "solution": "Read the worked example again to check the method."
          },
          "questions": [
            {
              "type": "choice",
              "prompt": "Which design gives the strongest evidence that a new tutoring program causes improvement?",
              "options": [
                "Survey volunteers afterward",
                "Compare different schools",
                "Randomly assign students to tutoring or a comparison group",
                "Only interview high scorers"
              ],
              "answer": "Randomly assign students to tutoring or a comparison group",
              "hint": "A random sample supports generalization to the population it represents.",
              "steps": [
                "A random sample supports generalization to the population it represents.",
                "Random assignment helps balance other influences between groups."
              ],
              "id": "algebra2.10.4q0",
              "topic": [
                9,
                3
              ]
            },
            {
              "type": "order",
              "prompt": "Rebuild the worked solution in the sequence shown in your lesson. A school randomly selects 150 students to estimate average nightly sleep. Can it conclude that more sleep raises grades?",
              "options": [
                "Random selection can support an estimate of average sleep for the school.",
                "Students were observed rather than randomly assigned sleep schedules.",
                "An association with grades could have other causes, so this survey alone cannot establish causation."
              ],
              "answer": [
                "Random selection can support an estimate of average sleep for the school.",
                "Students were observed rather than randomly assigned sleep schedules.",
                "An association with grades could have other causes, so this survey alone cannot establish causation."
              ],
              "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
              "steps": [
                "Random selection can support an estimate of average sleep for the school.",
                "Students were observed rather than randomly assigned sleep schedules.",
                "An association with grades could have other causes, so this survey alone cannot establish causation."
              ],
              "id": "algebra2.10.4q1",
              "topic": [
                9,
                3
              ]
            },
            {
              "type": "choice",
              "prompt": "Which sample best estimates opinions of all students at a school?",
              "options": [
                "First ten students in the library",
                "Members of one club",
                "Those who volunteer online",
                "A random sample from the full student roster"
              ],
              "answer": "A random sample from the full student roster",
              "hint": "A random sample supports generalization to the population it represents.",
              "steps": [
                "A random sample supports generalization to the population it represents.",
                "Randomly selecting from the whole target population reduces selection bias."
              ],
              "id": "algebra2.10.4q2",
              "topic": [
                9,
                3
              ]
            },
            {
              "type": "choice",
              "prompt": "If P(A) = 0.5, P(B) = 0.4, and P(A and B) = 0.1, what is P(A or B)?",
              "options": [
                "0.9",
                "0.8",
                "1.0",
                "0.2"
              ],
              "answer": "0.8",
              "hint": "A random sample supports generalization to the population it represents.",
              "steps": [
                "A random sample supports generalization to the population it represents.",
                "Add individual probabilities and subtract the overlap: 0.5 + 0.4 − 0.1 = 0.8."
              ],
              "id": "algebra2.10.4q3",
              "topic": [
                9,
                3
              ]
            },
            {
              "type": "choice",
              "prompt": "How many ordered arrangements of 3 distinct books are possible?",
              "options": [
                "3",
                "6",
                "9",
                "27"
              ],
              "answer": "6",
              "hint": "A random sample supports generalization to the population it represents.",
              "steps": [
                "A random sample supports generalization to the population it represents.",
                "There are 3 × 2 × 1 = 6 orders."
              ],
              "id": "algebra2.10.4q4",
              "topic": [
                9,
                3
              ]
            }
          ]
        }
      ],
      "practiceTest": {
        "count": 12,
        "questions": [
          {
            "type": "choice",
            "prompt": "How many different pairs can be formed from 5 distinct people?",
            "options": [
              "20",
              "10",
              "25",
              "5"
            ],
            "answer": "10",
            "hint": "The multiplication principle counts outcomes in successive choices.",
            "steps": [
              "The multiplication principle counts outcomes in successive choices.",
              "5 × 4 / 2 = 10 unordered pairs."
            ],
            "id": "algebra2.10.1p0",
            "topic": [
              9,
              0
            ]
          },
          {
            "type": "order",
            "prompt": "Rebuild the worked solution in the sequence shown in your lesson. How many two-person teams can be chosen from 6 students?",
            "options": [
              "Selecting two in order gives 6 × 5 = 30 arrangements.",
              "Each team appears twice because its two names can be reversed.",
              "Divide by 2 to get 15 teams."
            ],
            "answer": [
              "Selecting two in order gives 6 × 5 = 30 arrangements.",
              "Each team appears twice because its two names can be reversed.",
              "Divide by 2 to get 15 teams."
            ],
            "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
            "steps": [
              "Selecting two in order gives 6 × 5 = 30 arrangements.",
              "Each team appears twice because its two names can be reversed.",
              "Divide by 2 to get 15 teams."
            ],
            "id": "algebra2.10.1p1",
            "topic": [
              9,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "How many ordered arrangements of 3 distinct books are possible?",
            "options": [
              "3",
              "6",
              "9",
              "27"
            ],
            "answer": "6",
            "hint": "The multiplication principle counts outcomes in successive choices.",
            "steps": [
              "The multiplication principle counts outcomes in successive choices.",
              "There are 3 × 2 × 1 = 6 orders."
            ],
            "id": "algebra2.10.1p2",
            "topic": [
              9,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "A bag has 3 blue and 2 red counters. Draw two without replacement. What is P(both red)?",
            "options": [
              "4/25",
              "1/5",
              "1/10",
              "2/3"
            ],
            "answer": "1/10",
            "hint": "The multiplication principle counts outcomes in successive choices.",
            "steps": [
              "The multiplication principle counts outcomes in successive choices.",
              "Multiply (2/5)(1/4) = 1/10."
            ],
            "id": "algebra2.10.1p3",
            "topic": [
              9,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "A score has z = −1.5. What does that mean?",
            "options": [
              "1.5 standard deviations below the mean",
              "1.5 units above the mean",
              "15% of the mean",
              "The score is negative"
            ],
            "answer": "1.5 standard deviations below the mean",
            "hint": "The multiplication principle counts outcomes in successive choices.",
            "steps": [
              "The multiplication principle counts outcomes in successive choices.",
              "The sign gives direction and the magnitude gives distance in standard deviations."
            ],
            "id": "algebra2.10.1p4",
            "topic": [
              9,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "If P(A) = 0.4 and P(B) = 0.5 for independent events, find P(A and B).",
            "options": [
              "0.9",
              "0.1",
              "0.45",
              "0.2"
            ],
            "answer": "0.2",
            "hint": "P(A given B) uses only outcomes in B as its new sample space.",
            "steps": [
              "P(A given B) uses only outcomes in B as its new sample space.",
              "Independence allows multiplication: 0.4 × 0.5 = 0.2."
            ],
            "id": "algebra2.10.2p0",
            "topic": [
              9,
              1
            ]
          },
          {
            "type": "order",
            "prompt": "Rebuild the worked solution in the sequence shown in your lesson. In a club, 12 students bike to school and 5 of those also play soccer. Given a student bikes, find the chance they play soccer.",
            "options": [
              "Restrict the sample space to the 12 students who bike.",
              "Of those 12, five play soccer.",
              "The conditional probability is 5/12."
            ],
            "answer": [
              "Restrict the sample space to the 12 students who bike.",
              "Of those 12, five play soccer.",
              "The conditional probability is 5/12."
            ],
            "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
            "steps": [
              "Restrict the sample space to the 12 students who bike.",
              "Of those 12, five play soccer.",
              "The conditional probability is 5/12."
            ],
            "id": "algebra2.10.2p1",
            "topic": [
              9,
              1
            ]
          },
          {
            "type": "choice",
            "prompt": "Which sample best estimates opinions of all students at a school?",
            "options": [
              "First ten students in the library",
              "Members of one club",
              "Those who volunteer online",
              "A random sample from the full student roster"
            ],
            "answer": "A random sample from the full student roster",
            "hint": "P(A given B) uses only outcomes in B as its new sample space.",
            "steps": [
              "P(A given B) uses only outcomes in B as its new sample space.",
              "Randomly selecting from the whole target population reduces selection bias."
            ],
            "id": "algebra2.10.2p4",
            "topic": [
              9,
              1
            ]
          },
          {
            "type": "choice",
            "prompt": "A normal distribution has mean 50 and standard deviation 3. About 95% of values lie in which interval?",
            "options": [
              "44 to 56",
              "47 to 53",
              "41 to 59",
              "48 to 52"
            ],
            "answer": "44 to 56",
            "hint": "A distribution describes how data values are spread.",
            "steps": [
              "A distribution describes how data values are spread.",
              "Use mean ± two standard deviations, or 50 ± 6."
            ],
            "id": "algebra2.10.3p0",
            "topic": [
              9,
              2
            ]
          },
          {
            "type": "order",
            "prompt": "Rebuild the worked solution in the sequence shown in your lesson. A score is 78 in a distribution with mean 70 and standard deviation 4. Find its z-score.",
            "options": [
              "Find the signed distance from the mean: 78 − 70 = 8.",
              "Divide by the standard deviation: 8/4 = 2.",
              "The score lies two standard deviations above the mean."
            ],
            "answer": [
              "Find the signed distance from the mean: 78 − 70 = 8.",
              "Divide by the standard deviation: 8/4 = 2.",
              "The score lies two standard deviations above the mean."
            ],
            "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
            "steps": [
              "Find the signed distance from the mean: 78 − 70 = 8.",
              "Divide by the standard deviation: 8/4 = 2.",
              "The score lies two standard deviations above the mean."
            ],
            "id": "algebra2.10.3p1",
            "topic": [
              9,
              2
            ]
          },
          {
            "type": "choice",
            "prompt": "If P(A) = 0.5, P(B) = 0.4, and P(A and B) = 0.1, what is P(A or B)?",
            "options": [
              "0.9",
              "0.8",
              "1.0",
              "0.2"
            ],
            "answer": "0.8",
            "hint": "A distribution describes how data values are spread.",
            "steps": [
              "A distribution describes how data values are spread.",
              "Add individual probabilities and subtract the overlap: 0.5 + 0.4 − 0.1 = 0.8."
            ],
            "id": "algebra2.10.3p4",
            "topic": [
              9,
              2
            ]
          },
          {
            "type": "choice",
            "prompt": "Which design gives the strongest evidence that a new tutoring program causes improvement?",
            "options": [
              "Survey volunteers afterward",
              "Compare different schools",
              "Randomly assign students to tutoring or a comparison group",
              "Only interview high scorers"
            ],
            "answer": "Randomly assign students to tutoring or a comparison group",
            "hint": "A random sample supports generalization to the population it represents.",
            "steps": [
              "A random sample supports generalization to the population it represents.",
              "Random assignment helps balance other influences between groups."
            ],
            "id": "algebra2.10.4p0",
            "topic": [
              9,
              3
            ]
          },
          {
            "type": "order",
            "prompt": "Rebuild the worked solution in the sequence shown in your lesson. A school randomly selects 150 students to estimate average nightly sleep. Can it conclude that more sleep raises grades?",
            "options": [
              "Random selection can support an estimate of average sleep for the school.",
              "Students were observed rather than randomly assigned sleep schedules.",
              "An association with grades could have other causes, so this survey alone cannot establish causation."
            ],
            "answer": [
              "Random selection can support an estimate of average sleep for the school.",
              "Students were observed rather than randomly assigned sleep schedules.",
              "An association with grades could have other causes, so this survey alone cannot establish causation."
            ],
            "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
            "steps": [
              "Random selection can support an estimate of average sleep for the school.",
              "Students were observed rather than randomly assigned sleep schedules.",
              "An association with grades could have other causes, so this survey alone cannot establish causation."
            ],
            "id": "algebra2.10.4p1",
            "topic": [
              9,
              3
            ]
          },
          {
            "type": "numeric",
            "prompt": "A data model is normal with mean 50 and standard deviation 3. Find the z-score of 53.",
            "answer": 1,
            "hint": "Standardize by subtracting the mean, then dividing by the standard deviation. The empirical rule describes the central interval within two standard deviations.",
            "steps": [
              "Standardize by subtracting the mean, then dividing by the standard deviation. The empirical rule describes the central interval within two standard deviations.",
              "The value is one standard deviation above the mean."
            ],
            "id": "algebra2.9.pextra0.0.0",
            "topic": [
              9,
              2
            ]
          },
          {
            "type": "numeric",
            "prompt": "A data model is normal with mean 50 and standard deviation 3. Find the z-score of 44.",
            "answer": -2,
            "hint": "Standardize by subtracting the mean, then dividing by the standard deviation. The empirical rule describes the central interval within two standard deviations.",
            "steps": [
              "Standardize by subtracting the mean, then dividing by the standard deviation. The empirical rule describes the central interval within two standard deviations.",
              "The value is two standard deviations below the mean."
            ],
            "id": "algebra2.9.pextra0.0.1",
            "topic": [
              9,
              2
            ]
          },
          {
            "type": "numeric",
            "prompt": "A data model is normal with mean 50 and standard deviation 3. What is the upper endpoint of the central approximate 95% interval?",
            "answer": 56,
            "hint": "Standardize by subtracting the mean, then dividing by the standard deviation. The empirical rule describes the central interval within two standard deviations.",
            "steps": [
              "Standardize by subtracting the mean, then dividing by the standard deviation. The empirical rule describes the central interval within two standard deviations.",
              "Add two standard deviations to the mean."
            ],
            "id": "algebra2.9.pextra0.0.2",
            "topic": [
              9,
              2
            ]
          },
          {
            "type": "numeric",
            "prompt": "A data model is normal with mean 70 and standard deviation 5. Find the z-score of 75.",
            "answer": 1,
            "hint": "Standardize by subtracting the mean, then dividing by the standard deviation. The empirical rule describes the central interval within two standard deviations.",
            "steps": [
              "Standardize by subtracting the mean, then dividing by the standard deviation. The empirical rule describes the central interval within two standard deviations.",
              "The value is one standard deviation above the mean."
            ],
            "id": "algebra2.9.pextra0.1.0",
            "topic": [
              9,
              2
            ]
          },
          {
            "type": "numeric",
            "prompt": "A data model is normal with mean 70 and standard deviation 5. Find the z-score of 60.",
            "answer": -2,
            "hint": "Standardize by subtracting the mean, then dividing by the standard deviation. The empirical rule describes the central interval within two standard deviations.",
            "steps": [
              "Standardize by subtracting the mean, then dividing by the standard deviation. The empirical rule describes the central interval within two standard deviations.",
              "The value is two standard deviations below the mean."
            ],
            "id": "algebra2.9.pextra0.1.1",
            "topic": [
              9,
              2
            ]
          },
          {
            "type": "numeric",
            "prompt": "A data model is normal with mean 70 and standard deviation 5. What is the upper endpoint of the central approximate 95% interval?",
            "answer": 80,
            "hint": "Standardize by subtracting the mean, then dividing by the standard deviation. The empirical rule describes the central interval within two standard deviations.",
            "steps": [
              "Standardize by subtracting the mean, then dividing by the standard deviation. The empirical rule describes the central interval within two standard deviations.",
              "Add two standard deviations to the mean."
            ],
            "id": "algebra2.9.pextra0.1.2",
            "topic": [
              9,
              2
            ]
          }
        ]
      },
      "unitExam": {
        "count": 16,
        "questions": [
          {
            "type": "choice",
            "prompt": "How many different pairs can be formed from 5 distinct people?",
            "options": [
              "20",
              "10",
              "25",
              "5"
            ],
            "answer": "10",
            "hint": "The multiplication principle counts outcomes in successive choices.",
            "steps": [
              "The multiplication principle counts outcomes in successive choices.",
              "5 × 4 / 2 = 10 unordered pairs."
            ],
            "id": "algebra2.10.1e0",
            "topic": [
              9,
              0
            ]
          },
          {
            "type": "order",
            "prompt": "Rebuild the worked solution in the sequence shown in your lesson. How many two-person teams can be chosen from 6 students?",
            "options": [
              "Selecting two in order gives 6 × 5 = 30 arrangements.",
              "Each team appears twice because its two names can be reversed.",
              "Divide by 2 to get 15 teams."
            ],
            "answer": [
              "Selecting two in order gives 6 × 5 = 30 arrangements.",
              "Each team appears twice because its two names can be reversed.",
              "Divide by 2 to get 15 teams."
            ],
            "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
            "steps": [
              "Selecting two in order gives 6 × 5 = 30 arrangements.",
              "Each team appears twice because its two names can be reversed.",
              "Divide by 2 to get 15 teams."
            ],
            "id": "algebra2.10.1e1",
            "topic": [
              9,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "How many ordered arrangements of 3 distinct books are possible?",
            "options": [
              "3",
              "6",
              "9",
              "27"
            ],
            "answer": "6",
            "hint": "The multiplication principle counts outcomes in successive choices.",
            "steps": [
              "The multiplication principle counts outcomes in successive choices.",
              "There are 3 × 2 × 1 = 6 orders."
            ],
            "id": "algebra2.10.1e2",
            "topic": [
              9,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "A bag has 3 blue and 2 red counters. Draw two without replacement. What is P(both red)?",
            "options": [
              "4/25",
              "1/5",
              "1/10",
              "2/3"
            ],
            "answer": "1/10",
            "hint": "The multiplication principle counts outcomes in successive choices.",
            "steps": [
              "The multiplication principle counts outcomes in successive choices.",
              "Multiply (2/5)(1/4) = 1/10."
            ],
            "id": "algebra2.10.1e3",
            "topic": [
              9,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "A score has z = −1.5. What does that mean?",
            "options": [
              "1.5 standard deviations below the mean",
              "1.5 units above the mean",
              "15% of the mean",
              "The score is negative"
            ],
            "answer": "1.5 standard deviations below the mean",
            "hint": "The multiplication principle counts outcomes in successive choices.",
            "steps": [
              "The multiplication principle counts outcomes in successive choices.",
              "The sign gives direction and the magnitude gives distance in standard deviations."
            ],
            "id": "algebra2.10.1e4",
            "topic": [
              9,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "If P(A) = 0.4 and P(B) = 0.5 for independent events, find P(A and B).",
            "options": [
              "0.9",
              "0.1",
              "0.45",
              "0.2"
            ],
            "answer": "0.2",
            "hint": "P(A given B) uses only outcomes in B as its new sample space.",
            "steps": [
              "P(A given B) uses only outcomes in B as its new sample space.",
              "Independence allows multiplication: 0.4 × 0.5 = 0.2."
            ],
            "id": "algebra2.10.2e0",
            "topic": [
              9,
              1
            ]
          },
          {
            "type": "order",
            "prompt": "Rebuild the worked solution in the sequence shown in your lesson. In a club, 12 students bike to school and 5 of those also play soccer. Given a student bikes, find the chance they play soccer.",
            "options": [
              "Restrict the sample space to the 12 students who bike.",
              "Of those 12, five play soccer.",
              "The conditional probability is 5/12."
            ],
            "answer": [
              "Restrict the sample space to the 12 students who bike.",
              "Of those 12, five play soccer.",
              "The conditional probability is 5/12."
            ],
            "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
            "steps": [
              "Restrict the sample space to the 12 students who bike.",
              "Of those 12, five play soccer.",
              "The conditional probability is 5/12."
            ],
            "id": "algebra2.10.2e1",
            "topic": [
              9,
              1
            ]
          },
          {
            "type": "choice",
            "prompt": "Which sample best estimates opinions of all students at a school?",
            "options": [
              "First ten students in the library",
              "Members of one club",
              "Those who volunteer online",
              "A random sample from the full student roster"
            ],
            "answer": "A random sample from the full student roster",
            "hint": "P(A given B) uses only outcomes in B as its new sample space.",
            "steps": [
              "P(A given B) uses only outcomes in B as its new sample space.",
              "Randomly selecting from the whole target population reduces selection bias."
            ],
            "id": "algebra2.10.2e4",
            "topic": [
              9,
              1
            ]
          },
          {
            "type": "choice",
            "prompt": "A normal distribution has mean 50 and standard deviation 3. About 95% of values lie in which interval?",
            "options": [
              "44 to 56",
              "47 to 53",
              "41 to 59",
              "48 to 52"
            ],
            "answer": "44 to 56",
            "hint": "A distribution describes how data values are spread.",
            "steps": [
              "A distribution describes how data values are spread.",
              "Use mean ± two standard deviations, or 50 ± 6."
            ],
            "id": "algebra2.10.3e0",
            "topic": [
              9,
              2
            ]
          },
          {
            "type": "order",
            "prompt": "Rebuild the worked solution in the sequence shown in your lesson. A score is 78 in a distribution with mean 70 and standard deviation 4. Find its z-score.",
            "options": [
              "Find the signed distance from the mean: 78 − 70 = 8.",
              "Divide by the standard deviation: 8/4 = 2.",
              "The score lies two standard deviations above the mean."
            ],
            "answer": [
              "Find the signed distance from the mean: 78 − 70 = 8.",
              "Divide by the standard deviation: 8/4 = 2.",
              "The score lies two standard deviations above the mean."
            ],
            "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
            "steps": [
              "Find the signed distance from the mean: 78 − 70 = 8.",
              "Divide by the standard deviation: 8/4 = 2.",
              "The score lies two standard deviations above the mean."
            ],
            "id": "algebra2.10.3e1",
            "topic": [
              9,
              2
            ]
          },
          {
            "type": "choice",
            "prompt": "If P(A) = 0.5, P(B) = 0.4, and P(A and B) = 0.1, what is P(A or B)?",
            "options": [
              "0.9",
              "0.8",
              "1.0",
              "0.2"
            ],
            "answer": "0.8",
            "hint": "A distribution describes how data values are spread.",
            "steps": [
              "A distribution describes how data values are spread.",
              "Add individual probabilities and subtract the overlap: 0.5 + 0.4 − 0.1 = 0.8."
            ],
            "id": "algebra2.10.3e4",
            "topic": [
              9,
              2
            ]
          },
          {
            "type": "choice",
            "prompt": "Which design gives the strongest evidence that a new tutoring program causes improvement?",
            "options": [
              "Survey volunteers afterward",
              "Compare different schools",
              "Randomly assign students to tutoring or a comparison group",
              "Only interview high scorers"
            ],
            "answer": "Randomly assign students to tutoring or a comparison group",
            "hint": "A random sample supports generalization to the population it represents.",
            "steps": [
              "A random sample supports generalization to the population it represents.",
              "Random assignment helps balance other influences between groups."
            ],
            "id": "algebra2.10.4e0",
            "topic": [
              9,
              3
            ]
          },
          {
            "type": "order",
            "prompt": "Rebuild the worked solution in the sequence shown in your lesson. A school randomly selects 150 students to estimate average nightly sleep. Can it conclude that more sleep raises grades?",
            "options": [
              "Random selection can support an estimate of average sleep for the school.",
              "Students were observed rather than randomly assigned sleep schedules.",
              "An association with grades could have other causes, so this survey alone cannot establish causation."
            ],
            "answer": [
              "Random selection can support an estimate of average sleep for the school.",
              "Students were observed rather than randomly assigned sleep schedules.",
              "An association with grades could have other causes, so this survey alone cannot establish causation."
            ],
            "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
            "steps": [
              "Random selection can support an estimate of average sleep for the school.",
              "Students were observed rather than randomly assigned sleep schedules.",
              "An association with grades could have other causes, so this survey alone cannot establish causation."
            ],
            "id": "algebra2.10.4e1",
            "topic": [
              9,
              3
            ]
          },
          {
            "type": "choice",
            "prompt": "How many different pairs can be formed from 5 distinct people?",
            "options": [
              "20",
              "10",
              "25",
              "5"
            ],
            "answer": "10",
            "hint": "The multiplication principle counts outcomes in successive choices.",
            "steps": [
              "The multiplication principle counts outcomes in successive choices.",
              "5 × 4 / 2 = 10 unordered pairs."
            ],
            "id": "algebra2.9.er0.0",
            "topic": [
              9,
              0
            ]
          },
          {
            "type": "order",
            "prompt": "Rebuild the worked solution in the sequence shown in your lesson. How many two-person teams can be chosen from 6 students?",
            "options": [
              "Selecting two in order gives 6 × 5 = 30 arrangements.",
              "Each team appears twice because its two names can be reversed.",
              "Divide by 2 to get 15 teams."
            ],
            "answer": [
              "Selecting two in order gives 6 × 5 = 30 arrangements.",
              "Each team appears twice because its two names can be reversed.",
              "Divide by 2 to get 15 teams."
            ],
            "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
            "steps": [
              "Selecting two in order gives 6 × 5 = 30 arrangements.",
              "Each team appears twice because its two names can be reversed.",
              "Divide by 2 to get 15 teams."
            ],
            "id": "algebra2.9.er0.1",
            "topic": [
              9,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "How many ordered arrangements of 3 distinct books are possible?",
            "options": [
              "3",
              "6",
              "9",
              "27"
            ],
            "answer": "6",
            "hint": "The multiplication principle counts outcomes in successive choices.",
            "steps": [
              "The multiplication principle counts outcomes in successive choices.",
              "There are 3 × 2 × 1 = 6 orders."
            ],
            "id": "algebra2.9.er0.2",
            "topic": [
              9,
              0
            ]
          },
          {
            "type": "numeric",
            "prompt": "A data model is normal with mean 90 and standard deviation 7. Find the z-score of 97.",
            "answer": 1,
            "hint": "Standardize by subtracting the mean, then dividing by the standard deviation. The empirical rule describes the central interval within two standard deviations.",
            "steps": [
              "Standardize by subtracting the mean, then dividing by the standard deviation. The empirical rule describes the central interval within two standard deviations.",
              "The value is one standard deviation above the mean."
            ],
            "id": "algebra2.9.eextra0.0.0",
            "topic": [
              9,
              2
            ]
          },
          {
            "type": "numeric",
            "prompt": "A data model is normal with mean 90 and standard deviation 7. Find the z-score of 76.",
            "answer": -2,
            "hint": "Standardize by subtracting the mean, then dividing by the standard deviation. The empirical rule describes the central interval within two standard deviations.",
            "steps": [
              "Standardize by subtracting the mean, then dividing by the standard deviation. The empirical rule describes the central interval within two standard deviations.",
              "The value is two standard deviations below the mean."
            ],
            "id": "algebra2.9.eextra0.0.1",
            "topic": [
              9,
              2
            ]
          },
          {
            "type": "numeric",
            "prompt": "A data model is normal with mean 90 and standard deviation 7. What is the upper endpoint of the central approximate 95% interval?",
            "answer": 104,
            "hint": "Standardize by subtracting the mean, then dividing by the standard deviation. The empirical rule describes the central interval within two standard deviations.",
            "steps": [
              "Standardize by subtracting the mean, then dividing by the standard deviation. The empirical rule describes the central interval within two standard deviations.",
              "Add two standard deviations to the mean."
            ],
            "id": "algebra2.9.eextra0.0.2",
            "topic": [
              9,
              2
            ]
          },
          {
            "type": "numeric",
            "prompt": "A data model is normal with mean 110 and standard deviation 9. Find the z-score of 119.",
            "answer": 1,
            "hint": "Standardize by subtracting the mean, then dividing by the standard deviation. The empirical rule describes the central interval within two standard deviations.",
            "steps": [
              "Standardize by subtracting the mean, then dividing by the standard deviation. The empirical rule describes the central interval within two standard deviations.",
              "The value is one standard deviation above the mean."
            ],
            "id": "algebra2.9.eextra0.1.0",
            "topic": [
              9,
              2
            ]
          },
          {
            "type": "numeric",
            "prompt": "A data model is normal with mean 110 and standard deviation 9. Find the z-score of 92.",
            "answer": -2,
            "hint": "Standardize by subtracting the mean, then dividing by the standard deviation. The empirical rule describes the central interval within two standard deviations.",
            "steps": [
              "Standardize by subtracting the mean, then dividing by the standard deviation. The empirical rule describes the central interval within two standard deviations.",
              "The value is two standard deviations below the mean."
            ],
            "id": "algebra2.9.eextra0.1.1",
            "topic": [
              9,
              2
            ]
          },
          {
            "type": "numeric",
            "prompt": "A data model is normal with mean 110 and standard deviation 9. What is the upper endpoint of the central approximate 95% interval?",
            "answer": 128,
            "hint": "Standardize by subtracting the mean, then dividing by the standard deviation. The empirical rule describes the central interval within two standard deviations.",
            "steps": [
              "Standardize by subtracting the mean, then dividing by the standard deviation. The empirical rule describes the central interval within two standard deviations.",
              "Add two standard deviations to the mean."
            ],
            "id": "algebra2.9.eextra0.1.2",
            "topic": [
              9,
              2
            ]
          }
        ]
      }
    },
    {
      "title": "Conic sections and mathematical modeling",
      "summary": "Read conic equations, choose models from data, and evaluate predictions in their real-world domain.",
      "lessons": [
        {
          "title": "Circles and distance",
          "body": "A circle contains the points at a fixed distance r from a center (h, k). Squaring the distance formula gives (x − h)² + (y − k)² = r². A general quadratic equation can often be rewritten in this form by completing two squares.",
          "example": "Find the center and radius of x² + y² − 6x + 4y − 12 = 0.",
          "steps": [
            "Group terms to get (x² − 6x) + (y² + 4y) = 12.",
            "Add 9 and 4 on both sides: (x − 3)² + (y + 2)² = 25.",
            "The center is (3, −2) and the radius is 5."
          ],
          "activity": {
            "kind": "match",
            "title": "Match the results",
            "prompt": "Match each prompt with its correct result.",
            "pairs": [
              {
                "label": "What is the radius of (x + 4)² + (y − 1)² = 49?",
                "answer": "7"
              },
              {
                "label": "What is the center of (x − 6)² + (y + 3)² = 16?",
                "answer": "(6, −3)"
              },
              {
                "label": "For x² = 12y, where is the focus?",
                "answer": "(0, 3)"
              }
            ],
            "hint": "A circle contains the points at a fixed distance r from a center (h, k).",
            "solution": "Read the worked example again to check the method."
          },
          "questions": [
            {
              "type": "choice",
              "prompt": "What is the radius of (x + 4)² + (y − 1)² = 49?",
              "options": [
                "49",
                "4",
                "7",
                "1"
              ],
              "answer": "7",
              "hint": "A circle contains the points at a fixed distance r from a center (h, k).",
              "steps": [
                "A circle contains the points at a fixed distance r from a center (h, k).",
                "The right side is r², so r = 7."
              ],
              "id": "algebra2.11.1q0",
              "topic": [
                10,
                0
              ]
            },
            {
              "type": "order",
              "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Find the center and radius of x² + y² − 6x + 4y − 12 = 0.",
              "options": [
                "Group terms to get (x² − 6x) + (y² + 4y) = 12.",
                "Add 9 and 4 on both sides: (x − 3)² + (y + 2)² = 25.",
                "The center is (3, −2) and the radius is 5."
              ],
              "answer": [
                "Group terms to get (x² − 6x) + (y² + 4y) = 12.",
                "Add 9 and 4 on both sides: (x − 3)² + (y + 2)² = 25.",
                "The center is (3, −2) and the radius is 5."
              ],
              "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
              "steps": [
                "Group terms to get (x² − 6x) + (y² + 4y) = 12.",
                "Add 9 and 4 on both sides: (x − 3)² + (y + 2)² = 25.",
                "The center is (3, −2) and the radius is 5."
              ],
              "id": "algebra2.11.1q1",
              "topic": [
                10,
                0
              ]
            },
            {
              "type": "choice",
              "prompt": "What is the center of (x − 6)² + (y + 3)² = 16?",
              "options": [
                "(−6, 3)",
                "(6, −3)",
                "(6, 3)",
                "(−3, 6)"
              ],
              "answer": "(6, −3)",
              "hint": "A circle contains the points at a fixed distance r from a center (h, k).",
              "steps": [
                "A circle contains the points at a fixed distance r from a center (h, k).",
                "The squared distances vanish at x = 6 and y = −3."
              ],
              "id": "algebra2.11.1q2",
              "topic": [
                10,
                0
              ]
            },
            {
              "type": "choice",
              "prompt": "For x² = 12y, where is the focus?",
              "options": [
                "(3, 0)",
                "(0, 12)",
                "(0, 3)",
                "(0, −3)"
              ],
              "answer": "(0, 3)",
              "hint": "A circle contains the points at a fixed distance r from a center (h, k).",
              "steps": [
                "A circle contains the points at a fixed distance r from a center (h, k).",
                "Compare x² = 4py to get p = 3."
              ],
              "id": "algebra2.11.1q3",
              "topic": [
                10,
                0
              ]
            },
            {
              "type": "choice",
              "prompt": "Outputs for consecutive inputs are 7, 14, 28, 56. Which model is suggested?",
              "options": [
                "Exponential",
                "Linear",
                "Constant",
                "Quadratic"
              ],
              "answer": "Exponential",
              "hint": "A circle contains the points at a fixed distance r from a center (h, k).",
              "steps": [
                "A circle contains the points at a fixed distance r from a center (h, k).",
                "The ratio of consecutive outputs is 2."
              ],
              "id": "algebra2.11.1q4",
              "topic": [
                10,
                0
              ]
            }
          ],
          "mathWise": {
            "id": "golqytjtN-c",
            "title": "Tangents and circle equations"
          }
        },
        {
          "title": "Parabolas, ellipses, and hyperbolas",
          "body": "A parabola is equidistant from a focus and a directrix. For a vertical parabola, (x − h)² = 4p(y − k) places the focus p units above the vertex when p > 0. An ellipse has a constant sum of distances to two foci; a hyperbola has a constant absolute difference.",
          "example": "Identify x²/25 + y²/9 = 1 and find its axis intercepts.",
          "steps": [
            "The two squared terms have positive signs and unequal denominators, giving an ellipse.",
            "At y = 0, x² = 25, so the x-intercepts are ±5.",
            "At x = 0, y² = 9, so the y-intercepts are ±3."
          ],
          "activity": {
            "kind": "match",
            "title": "Match the results",
            "prompt": "Match each prompt with its correct result.",
            "pairs": [
              {
                "label": "Which equation represents a hyperbola?",
                "answer": "x²/16 − y²/9 = 1"
              },
              {
                "label": "What is the center of (x − 6)² + (y + 3)² = 16?",
                "answer": "(6, −3)"
              },
              {
                "label": "For x² = 12y, where is the focus?",
                "answer": "(0, 3)"
              }
            ],
            "hint": "A parabola is equidistant from a focus and a directrix.",
            "solution": "Read the worked example again to check the method."
          },
          "questions": [
            {
              "type": "choice",
              "prompt": "Which equation represents a hyperbola?",
              "options": [
                "x² + y² = 9",
                "x²/16 − y²/9 = 1",
                "y = x²",
                "x²/16 + y²/9 = 1"
              ],
              "answer": "x²/16 − y²/9 = 1",
              "hint": "A parabola is equidistant from a focus and a directrix.",
              "steps": [
                "A parabola is equidistant from a focus and a directrix.",
                "A difference of two squared terms equal to 1 has two hyperbola branches."
              ],
              "id": "algebra2.11.2q0",
              "topic": [
                10,
                1
              ]
            },
            {
              "type": "order",
              "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Identify x²/25 + y²/9 = 1 and find its axis intercepts.",
              "options": [
                "The two squared terms have positive signs and unequal denominators, giving an ellipse.",
                "At y = 0, x² = 25, so the x-intercepts are ±5.",
                "At x = 0, y² = 9, so the y-intercepts are ±3."
              ],
              "answer": [
                "The two squared terms have positive signs and unequal denominators, giving an ellipse.",
                "At y = 0, x² = 25, so the x-intercepts are ±5.",
                "At x = 0, y² = 9, so the y-intercepts are ±3."
              ],
              "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
              "steps": [
                "The two squared terms have positive signs and unequal denominators, giving an ellipse.",
                "At y = 0, x² = 25, so the x-intercepts are ±5.",
                "At x = 0, y² = 9, so the y-intercepts are ±3."
              ],
              "id": "algebra2.11.2q1",
              "topic": [
                10,
                1
              ]
            },
            {
              "type": "choice",
              "prompt": "For x² = 12y, where is the focus?",
              "options": [
                "(3, 0)",
                "(0, 12)",
                "(0, 3)",
                "(0, −3)"
              ],
              "answer": "(0, 3)",
              "hint": "A parabola is equidistant from a focus and a directrix.",
              "steps": [
                "A parabola is equidistant from a focus and a directrix.",
                "Compare x² = 4py to get p = 3."
              ],
              "id": "algebra2.11.2q2",
              "topic": [
                10,
                1
              ]
            },
            {
              "type": "choice",
              "prompt": "Outputs for consecutive inputs are 7, 14, 28, 56. Which model is suggested?",
              "options": [
                "Exponential",
                "Linear",
                "Constant",
                "Quadratic"
              ],
              "answer": "Exponential",
              "hint": "A parabola is equidistant from a focus and a directrix.",
              "steps": [
                "A parabola is equidistant from a focus and a directrix.",
                "The ratio of consecutive outputs is 2."
              ],
              "id": "algebra2.11.2q3",
              "topic": [
                10,
                1
              ]
            },
            {
              "type": "choice",
              "prompt": "For y = 2x + 5, what is the residual of the point (3, 14)?",
              "options": [
                "11",
                "−3",
                "14",
                "3"
              ],
              "answer": "3",
              "hint": "A parabola is equidistant from a focus and a directrix.",
              "steps": [
                "A parabola is equidistant from a focus and a directrix.",
                "The prediction is 11, so the residual is 14 − 11 = 3."
              ],
              "id": "algebra2.11.2q4",
              "topic": [
                10,
                1
              ]
            }
          ]
        },
        {
          "title": "Choosing a model from data",
          "body": "For equally spaced inputs, constant first differences suggest a linear model, constant nonzero second differences a quadratic model, and a constant nonunit ratio an exponential model. A residual is the observed output minus the predicted output. A systematic residual pattern can reveal a poor model choice.",
          "example": "For inputs 0, 1, 2, 3 the outputs are 4, 7, 12, 19. Which simple model fits?",
          "steps": [
            "The first differences are 3, 5, 7 and the second differences are both 2.",
            "Try y = x² + bx + 4. At x = 1, 7 = 1 + b + 4 gives b = 2.",
            "Check x = 3: 9 + 6 + 4 = 19, matching the table."
          ],
          "activity": {
            "kind": "match",
            "title": "Match the results",
            "prompt": "Match each prompt with its correct result.",
            "pairs": [
              {
                "label": "A model predicts 72 and the observed value is 68. What is its residual?",
                "answer": "−4"
              },
              {
                "label": "What is the center of (x − 6)² + (y + 3)² = 16?",
                "answer": "(6, −3)"
              },
              {
                "label": "For x² = 12y, where is the focus?",
                "answer": "(0, 3)"
              }
            ],
            "hint": "For equally spaced inputs, constant first differences suggest a linear model, constant nonzero second differences a quadratic model, and a constant nonunit ratio an exponential model.",
            "solution": "Read the worked example again to check the method."
          },
          "questions": [
            {
              "type": "choice",
              "prompt": "A model predicts 72 and the observed value is 68. What is its residual?",
              "options": [
                "4",
                "140",
                "−140",
                "−4"
              ],
              "answer": "−4",
              "hint": "For equally spaced inputs, constant first differences suggest a linear model, constant nonzero second differences a quadratic model, and a constant nonunit ratio an exponential model.",
              "steps": [
                "For equally spaced inputs, constant first differences suggest a linear model, constant nonzero second differences a quadratic model, and a constant nonunit ratio an exponential model.",
                "Residual equals observed minus predicted: 68 − 72 = −4."
              ],
              "id": "algebra2.11.3q0",
              "topic": [
                10,
                2
              ]
            },
            {
              "type": "order",
              "prompt": "Rebuild the worked solution in the sequence shown in your lesson. For inputs 0, 1, 2, 3 the outputs are 4, 7, 12, 19. Which simple model fits?",
              "options": [
                "The first differences are 3, 5, 7 and the second differences are both 2.",
                "Try y = x² + bx + 4. At x = 1, 7 = 1 + b + 4 gives b = 2.",
                "Check x = 3: 9 + 6 + 4 = 19, matching the table."
              ],
              "answer": [
                "The first differences are 3, 5, 7 and the second differences are both 2.",
                "Try y = x² + bx + 4. At x = 1, 7 = 1 + b + 4 gives b = 2.",
                "Check x = 3: 9 + 6 + 4 = 19, matching the table."
              ],
              "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
              "steps": [
                "The first differences are 3, 5, 7 and the second differences are both 2.",
                "Try y = x² + bx + 4. At x = 1, 7 = 1 + b + 4 gives b = 2.",
                "Check x = 3: 9 + 6 + 4 = 19, matching the table."
              ],
              "id": "algebra2.11.3q1",
              "topic": [
                10,
                2
              ]
            },
            {
              "type": "choice",
              "prompt": "Outputs for consecutive inputs are 7, 14, 28, 56. Which model is suggested?",
              "options": [
                "Exponential",
                "Linear",
                "Constant",
                "Quadratic"
              ],
              "answer": "Exponential",
              "hint": "For equally spaced inputs, constant first differences suggest a linear model, constant nonzero second differences a quadratic model, and a constant nonunit ratio an exponential model.",
              "steps": [
                "For equally spaced inputs, constant first differences suggest a linear model, constant nonzero second differences a quadratic model, and a constant nonunit ratio an exponential model.",
                "The ratio of consecutive outputs is 2."
              ],
              "id": "algebra2.11.3q2",
              "topic": [
                10,
                2
              ]
            },
            {
              "type": "choice",
              "prompt": "For y = 2x + 5, what is the residual of the point (3, 14)?",
              "options": [
                "11",
                "−3",
                "14",
                "3"
              ],
              "answer": "3",
              "hint": "For equally spaced inputs, constant first differences suggest a linear model, constant nonzero second differences a quadratic model, and a constant nonunit ratio an exponential model.",
              "steps": [
                "For equally spaced inputs, constant first differences suggest a linear model, constant nonzero second differences a quadratic model, and a constant nonunit ratio an exponential model.",
                "The prediction is 11, so the residual is 14 − 11 = 3."
              ],
              "id": "algebra2.11.3q3",
              "topic": [
                10,
                2
              ]
            },
            {
              "type": "choice",
              "prompt": "For x²/36 + y²/4 = 1, what is the total length of the major axis?",
              "options": [
                "6",
                "12",
                "36",
                "4"
              ],
              "answer": "12",
              "hint": "For equally spaced inputs, constant first differences suggest a linear model, constant nonzero second differences a quadratic model, and a constant nonunit ratio an exponential model.",
              "steps": [
                "For equally spaced inputs, constant first differences suggest a linear model, constant nonzero second differences a quadratic model, and a constant nonunit ratio an exponential model.",
                "The horizontal vertices are at −6 and 6, a distance of 12 apart."
              ],
              "id": "algebra2.11.3q4",
              "topic": [
                10,
                2
              ]
            }
          ]
        },
        {
          "title": "Interpreting and checking a prediction",
          "body": "A model includes assumptions as well as an equation. Its mathematical domain may extend past the situation it describes. Check signs, units, and relevant endpoints, and distinguish predictions within the data range from extrapolations beyond it.",
          "example": "A stage prop’s height in meters is h(t) = −t² + 4t + 5 until it touches the floor. Find the physically meaningful time interval starting at launch.",
          "steps": [
            "Set h(t) = 0 to locate the end of the motion.",
            "Factor −(t − 5)(t + 1) = 0, giving 5 and −1.",
            "Only 5 occurs after launch, so model the flight for 0 ≤ t ≤ 5 seconds."
          ],
          "activity": {
            "kind": "match",
            "title": "Match the results",
            "prompt": "Match each prompt with its correct result.",
            "pairs": [
              {
                "label": "A line fitted to prices from 2018–2024 predicts a price for 2030. What is this called?",
                "answer": "Extrapolation"
              },
              {
                "label": "What is the center of (x − 6)² + (y + 3)² = 16?",
                "answer": "(6, −3)"
              },
              {
                "label": "For x² = 12y, where is the focus?",
                "answer": "(0, 3)"
              }
            ],
            "hint": "A model includes assumptions as well as an equation.",
            "solution": "Read the worked example again to check the method."
          },
          "questions": [
            {
              "type": "choice",
              "prompt": "A line fitted to prices from 2018–2024 predicts a price for 2030. What is this called?",
              "options": [
                "Extrapolation",
                "Interpolation",
                "A residual",
                "A sample mean"
              ],
              "answer": "Extrapolation",
              "hint": "A model includes assumptions as well as an equation.",
              "steps": [
                "A model includes assumptions as well as an equation.",
                "2030 lies outside the observed time range."
              ],
              "id": "algebra2.11.4q0",
              "topic": [
                10,
                3
              ]
            },
            {
              "type": "order",
              "prompt": "Rebuild the worked solution in the sequence shown in your lesson. A stage prop’s height in meters is h(t) = −t² + 4t + 5 until it touches the floor. Find the physically meaningful time interval starting at launch.",
              "options": [
                "Set h(t) = 0 to locate the end of the motion.",
                "Factor −(t − 5)(t + 1) = 0, giving 5 and −1.",
                "Only 5 occurs after launch, so model the flight for 0 ≤ t ≤ 5 seconds."
              ],
              "answer": [
                "Set h(t) = 0 to locate the end of the motion.",
                "Factor −(t − 5)(t + 1) = 0, giving 5 and −1.",
                "Only 5 occurs after launch, so model the flight for 0 ≤ t ≤ 5 seconds."
              ],
              "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
              "steps": [
                "Set h(t) = 0 to locate the end of the motion.",
                "Factor −(t − 5)(t + 1) = 0, giving 5 and −1.",
                "Only 5 occurs after launch, so model the flight for 0 ≤ t ≤ 5 seconds."
              ],
              "id": "algebra2.11.4q1",
              "topic": [
                10,
                3
              ]
            },
            {
              "type": "choice",
              "prompt": "For y = 2x + 5, what is the residual of the point (3, 14)?",
              "options": [
                "11",
                "−3",
                "14",
                "3"
              ],
              "answer": "3",
              "hint": "A model includes assumptions as well as an equation.",
              "steps": [
                "A model includes assumptions as well as an equation.",
                "The prediction is 11, so the residual is 14 − 11 = 3."
              ],
              "id": "algebra2.11.4q2",
              "topic": [
                10,
                3
              ]
            },
            {
              "type": "choice",
              "prompt": "For x²/36 + y²/4 = 1, what is the total length of the major axis?",
              "options": [
                "6",
                "12",
                "36",
                "4"
              ],
              "answer": "12",
              "hint": "A model includes assumptions as well as an equation.",
              "steps": [
                "A model includes assumptions as well as an equation.",
                "The horizontal vertices are at −6 and 6, a distance of 12 apart."
              ],
              "id": "algebra2.11.4q3",
              "topic": [
                10,
                3
              ]
            },
            {
              "type": "choice",
              "prompt": "What is the center of (x − 6)² + (y + 3)² = 16?",
              "options": [
                "(−6, 3)",
                "(6, −3)",
                "(6, 3)",
                "(−3, 6)"
              ],
              "answer": "(6, −3)",
              "hint": "A model includes assumptions as well as an equation.",
              "steps": [
                "A model includes assumptions as well as an equation.",
                "The squared distances vanish at x = 6 and y = −3."
              ],
              "id": "algebra2.11.4q4",
              "topic": [
                10,
                3
              ]
            }
          ]
        }
      ],
      "practiceTest": {
        "count": 12,
        "questions": [
          {
            "type": "choice",
            "prompt": "What is the radius of (x + 4)² + (y − 1)² = 49?",
            "options": [
              "49",
              "4",
              "7",
              "1"
            ],
            "answer": "7",
            "hint": "A circle contains the points at a fixed distance r from a center (h, k).",
            "steps": [
              "A circle contains the points at a fixed distance r from a center (h, k).",
              "The right side is r², so r = 7."
            ],
            "id": "algebra2.11.1p0",
            "topic": [
              10,
              0
            ]
          },
          {
            "type": "order",
            "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Find the center and radius of x² + y² − 6x + 4y − 12 = 0.",
            "options": [
              "Group terms to get (x² − 6x) + (y² + 4y) = 12.",
              "Add 9 and 4 on both sides: (x − 3)² + (y + 2)² = 25.",
              "The center is (3, −2) and the radius is 5."
            ],
            "answer": [
              "Group terms to get (x² − 6x) + (y² + 4y) = 12.",
              "Add 9 and 4 on both sides: (x − 3)² + (y + 2)² = 25.",
              "The center is (3, −2) and the radius is 5."
            ],
            "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
            "steps": [
              "Group terms to get (x² − 6x) + (y² + 4y) = 12.",
              "Add 9 and 4 on both sides: (x − 3)² + (y + 2)² = 25.",
              "The center is (3, −2) and the radius is 5."
            ],
            "id": "algebra2.11.1p1",
            "topic": [
              10,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "What is the center of (x − 6)² + (y + 3)² = 16?",
            "options": [
              "(−6, 3)",
              "(6, −3)",
              "(6, 3)",
              "(−3, 6)"
            ],
            "answer": "(6, −3)",
            "hint": "A circle contains the points at a fixed distance r from a center (h, k).",
            "steps": [
              "A circle contains the points at a fixed distance r from a center (h, k).",
              "The squared distances vanish at x = 6 and y = −3."
            ],
            "id": "algebra2.11.1p2",
            "topic": [
              10,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "For x² = 12y, where is the focus?",
            "options": [
              "(3, 0)",
              "(0, 12)",
              "(0, 3)",
              "(0, −3)"
            ],
            "answer": "(0, 3)",
            "hint": "A circle contains the points at a fixed distance r from a center (h, k).",
            "steps": [
              "A circle contains the points at a fixed distance r from a center (h, k).",
              "Compare x² = 4py to get p = 3."
            ],
            "id": "algebra2.11.1p3",
            "topic": [
              10,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "Outputs for consecutive inputs are 7, 14, 28, 56. Which model is suggested?",
            "options": [
              "Exponential",
              "Linear",
              "Constant",
              "Quadratic"
            ],
            "answer": "Exponential",
            "hint": "A circle contains the points at a fixed distance r from a center (h, k).",
            "steps": [
              "A circle contains the points at a fixed distance r from a center (h, k).",
              "The ratio of consecutive outputs is 2."
            ],
            "id": "algebra2.11.1p4",
            "topic": [
              10,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "Which equation represents a hyperbola?",
            "options": [
              "x² + y² = 9",
              "x²/16 − y²/9 = 1",
              "y = x²",
              "x²/16 + y²/9 = 1"
            ],
            "answer": "x²/16 − y²/9 = 1",
            "hint": "A parabola is equidistant from a focus and a directrix.",
            "steps": [
              "A parabola is equidistant from a focus and a directrix.",
              "A difference of two squared terms equal to 1 has two hyperbola branches."
            ],
            "id": "algebra2.11.2p0",
            "topic": [
              10,
              1
            ]
          },
          {
            "type": "order",
            "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Identify x²/25 + y²/9 = 1 and find its axis intercepts.",
            "options": [
              "The two squared terms have positive signs and unequal denominators, giving an ellipse.",
              "At y = 0, x² = 25, so the x-intercepts are ±5.",
              "At x = 0, y² = 9, so the y-intercepts are ±3."
            ],
            "answer": [
              "The two squared terms have positive signs and unequal denominators, giving an ellipse.",
              "At y = 0, x² = 25, so the x-intercepts are ±5.",
              "At x = 0, y² = 9, so the y-intercepts are ±3."
            ],
            "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
            "steps": [
              "The two squared terms have positive signs and unequal denominators, giving an ellipse.",
              "At y = 0, x² = 25, so the x-intercepts are ±5.",
              "At x = 0, y² = 9, so the y-intercepts are ±3."
            ],
            "id": "algebra2.11.2p1",
            "topic": [
              10,
              1
            ]
          },
          {
            "type": "choice",
            "prompt": "For y = 2x + 5, what is the residual of the point (3, 14)?",
            "options": [
              "11",
              "−3",
              "14",
              "3"
            ],
            "answer": "3",
            "hint": "A parabola is equidistant from a focus and a directrix.",
            "steps": [
              "A parabola is equidistant from a focus and a directrix.",
              "The prediction is 11, so the residual is 14 − 11 = 3."
            ],
            "id": "algebra2.11.2p4",
            "topic": [
              10,
              1
            ]
          },
          {
            "type": "choice",
            "prompt": "A model predicts 72 and the observed value is 68. What is its residual?",
            "options": [
              "4",
              "140",
              "−140",
              "−4"
            ],
            "answer": "−4",
            "hint": "For equally spaced inputs, constant first differences suggest a linear model, constant nonzero second differences a quadratic model, and a constant nonunit ratio an exponential model.",
            "steps": [
              "For equally spaced inputs, constant first differences suggest a linear model, constant nonzero second differences a quadratic model, and a constant nonunit ratio an exponential model.",
              "Residual equals observed minus predicted: 68 − 72 = −4."
            ],
            "id": "algebra2.11.3p0",
            "topic": [
              10,
              2
            ]
          },
          {
            "type": "order",
            "prompt": "Rebuild the worked solution in the sequence shown in your lesson. For inputs 0, 1, 2, 3 the outputs are 4, 7, 12, 19. Which simple model fits?",
            "options": [
              "The first differences are 3, 5, 7 and the second differences are both 2.",
              "Try y = x² + bx + 4. At x = 1, 7 = 1 + b + 4 gives b = 2.",
              "Check x = 3: 9 + 6 + 4 = 19, matching the table."
            ],
            "answer": [
              "The first differences are 3, 5, 7 and the second differences are both 2.",
              "Try y = x² + bx + 4. At x = 1, 7 = 1 + b + 4 gives b = 2.",
              "Check x = 3: 9 + 6 + 4 = 19, matching the table."
            ],
            "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
            "steps": [
              "The first differences are 3, 5, 7 and the second differences are both 2.",
              "Try y = x² + bx + 4. At x = 1, 7 = 1 + b + 4 gives b = 2.",
              "Check x = 3: 9 + 6 + 4 = 19, matching the table."
            ],
            "id": "algebra2.11.3p1",
            "topic": [
              10,
              2
            ]
          },
          {
            "type": "choice",
            "prompt": "For x²/36 + y²/4 = 1, what is the total length of the major axis?",
            "options": [
              "6",
              "12",
              "36",
              "4"
            ],
            "answer": "12",
            "hint": "For equally spaced inputs, constant first differences suggest a linear model, constant nonzero second differences a quadratic model, and a constant nonunit ratio an exponential model.",
            "steps": [
              "For equally spaced inputs, constant first differences suggest a linear model, constant nonzero second differences a quadratic model, and a constant nonunit ratio an exponential model.",
              "The horizontal vertices are at −6 and 6, a distance of 12 apart."
            ],
            "id": "algebra2.11.3p4",
            "topic": [
              10,
              2
            ]
          },
          {
            "type": "choice",
            "prompt": "A line fitted to prices from 2018–2024 predicts a price for 2030. What is this called?",
            "options": [
              "Extrapolation",
              "Interpolation",
              "A residual",
              "A sample mean"
            ],
            "answer": "Extrapolation",
            "hint": "A model includes assumptions as well as an equation.",
            "steps": [
              "A model includes assumptions as well as an equation.",
              "2030 lies outside the observed time range."
            ],
            "id": "algebra2.11.4p0",
            "topic": [
              10,
              3
            ]
          },
          {
            "type": "order",
            "prompt": "Rebuild the worked solution in the sequence shown in your lesson. A stage prop’s height in meters is h(t) = −t² + 4t + 5 until it touches the floor. Find the physically meaningful time interval starting at launch.",
            "options": [
              "Set h(t) = 0 to locate the end of the motion.",
              "Factor −(t − 5)(t + 1) = 0, giving 5 and −1.",
              "Only 5 occurs after launch, so model the flight for 0 ≤ t ≤ 5 seconds."
            ],
            "answer": [
              "Set h(t) = 0 to locate the end of the motion.",
              "Factor −(t − 5)(t + 1) = 0, giving 5 and −1.",
              "Only 5 occurs after launch, so model the flight for 0 ≤ t ≤ 5 seconds."
            ],
            "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
            "steps": [
              "Set h(t) = 0 to locate the end of the motion.",
              "Factor −(t − 5)(t + 1) = 0, giving 5 and −1.",
              "Only 5 occurs after launch, so model the flight for 0 ≤ t ≤ 5 seconds."
            ],
            "id": "algebra2.11.4p1",
            "topic": [
              10,
              3
            ]
          },
          {
            "type": "numeric",
            "prompt": "A circle has equation (x − 3)² + (y + 5)² = 25. Find the center’s y-coordinate.",
            "answer": -5,
            "hint": "Compare with (x − h)² + (y − k)² = r². Its center is (h, k).",
            "steps": [
              "Compare with (x − h)² + (y − k)² = r². Its center is (h, k).",
              "Writing y + 5 as y − (−5) shows k = −5."
            ],
            "id": "algebra2.10.pextra0.0.0",
            "topic": [
              10,
              0
            ]
          },
          {
            "type": "numeric",
            "prompt": "A circle has equation (x − 3)² + (y + 5)² = 25. What is the largest x-coordinate on the circle?",
            "answer": 8,
            "hint": "Compare with (x − h)² + (y − k)² = r². Its center is (h, k).",
            "steps": [
              "Compare with (x − h)² + (y − k)² = r². Its center is (h, k).",
              "The radius is 5, so add 5 to the center’s x-coordinate."
            ],
            "id": "algebra2.10.pextra0.0.1",
            "topic": [
              10,
              0
            ]
          },
          {
            "type": "numeric",
            "prompt": "A circle has equation (x − 3)² + (y + 5)² = 25. What is the smallest y-coordinate on the circle?",
            "answer": -10,
            "hint": "Compare with (x − h)² + (y − k)² = r². Its center is (h, k).",
            "steps": [
              "Compare with (x − h)² + (y − k)² = r². Its center is (h, k).",
              "Subtract 5 from the center’s y-coordinate −5."
            ],
            "id": "algebra2.10.pextra0.0.2",
            "topic": [
              10,
              0
            ]
          },
          {
            "type": "numeric",
            "prompt": "A circle has equation (x − 5)² + (y + 7)² = 25. Find the center’s y-coordinate.",
            "answer": -7,
            "hint": "Compare with (x − h)² + (y − k)² = r². Its center is (h, k).",
            "steps": [
              "Compare with (x − h)² + (y − k)² = r². Its center is (h, k).",
              "Writing y + 7 as y − (−7) shows k = −7."
            ],
            "id": "algebra2.10.pextra0.1.0",
            "topic": [
              10,
              0
            ]
          },
          {
            "type": "numeric",
            "prompt": "A circle has equation (x − 5)² + (y + 7)² = 25. What is the largest x-coordinate on the circle?",
            "answer": 10,
            "hint": "Compare with (x − h)² + (y − k)² = r². Its center is (h, k).",
            "steps": [
              "Compare with (x − h)² + (y − k)² = r². Its center is (h, k).",
              "The radius is 5, so add 5 to the center’s x-coordinate."
            ],
            "id": "algebra2.10.pextra0.1.1",
            "topic": [
              10,
              0
            ]
          },
          {
            "type": "numeric",
            "prompt": "A circle has equation (x − 5)² + (y + 7)² = 25. What is the smallest y-coordinate on the circle?",
            "answer": -12,
            "hint": "Compare with (x − h)² + (y − k)² = r². Its center is (h, k).",
            "steps": [
              "Compare with (x − h)² + (y − k)² = r². Its center is (h, k).",
              "Subtract 5 from the center’s y-coordinate −7."
            ],
            "id": "algebra2.10.pextra0.1.2",
            "topic": [
              10,
              0
            ]
          }
        ]
      },
      "unitExam": {
        "count": 16,
        "questions": [
          {
            "type": "choice",
            "prompt": "What is the radius of (x + 4)² + (y − 1)² = 49?",
            "options": [
              "49",
              "4",
              "7",
              "1"
            ],
            "answer": "7",
            "hint": "A circle contains the points at a fixed distance r from a center (h, k).",
            "steps": [
              "A circle contains the points at a fixed distance r from a center (h, k).",
              "The right side is r², so r = 7."
            ],
            "id": "algebra2.11.1e0",
            "topic": [
              10,
              0
            ]
          },
          {
            "type": "order",
            "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Find the center and radius of x² + y² − 6x + 4y − 12 = 0.",
            "options": [
              "Group terms to get (x² − 6x) + (y² + 4y) = 12.",
              "Add 9 and 4 on both sides: (x − 3)² + (y + 2)² = 25.",
              "The center is (3, −2) and the radius is 5."
            ],
            "answer": [
              "Group terms to get (x² − 6x) + (y² + 4y) = 12.",
              "Add 9 and 4 on both sides: (x − 3)² + (y + 2)² = 25.",
              "The center is (3, −2) and the radius is 5."
            ],
            "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
            "steps": [
              "Group terms to get (x² − 6x) + (y² + 4y) = 12.",
              "Add 9 and 4 on both sides: (x − 3)² + (y + 2)² = 25.",
              "The center is (3, −2) and the radius is 5."
            ],
            "id": "algebra2.11.1e1",
            "topic": [
              10,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "What is the center of (x − 6)² + (y + 3)² = 16?",
            "options": [
              "(−6, 3)",
              "(6, −3)",
              "(6, 3)",
              "(−3, 6)"
            ],
            "answer": "(6, −3)",
            "hint": "A circle contains the points at a fixed distance r from a center (h, k).",
            "steps": [
              "A circle contains the points at a fixed distance r from a center (h, k).",
              "The squared distances vanish at x = 6 and y = −3."
            ],
            "id": "algebra2.11.1e2",
            "topic": [
              10,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "For x² = 12y, where is the focus?",
            "options": [
              "(3, 0)",
              "(0, 12)",
              "(0, 3)",
              "(0, −3)"
            ],
            "answer": "(0, 3)",
            "hint": "A circle contains the points at a fixed distance r from a center (h, k).",
            "steps": [
              "A circle contains the points at a fixed distance r from a center (h, k).",
              "Compare x² = 4py to get p = 3."
            ],
            "id": "algebra2.11.1e3",
            "topic": [
              10,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "Outputs for consecutive inputs are 7, 14, 28, 56. Which model is suggested?",
            "options": [
              "Exponential",
              "Linear",
              "Constant",
              "Quadratic"
            ],
            "answer": "Exponential",
            "hint": "A circle contains the points at a fixed distance r from a center (h, k).",
            "steps": [
              "A circle contains the points at a fixed distance r from a center (h, k).",
              "The ratio of consecutive outputs is 2."
            ],
            "id": "algebra2.11.1e4",
            "topic": [
              10,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "Which equation represents a hyperbola?",
            "options": [
              "x² + y² = 9",
              "x²/16 − y²/9 = 1",
              "y = x²",
              "x²/16 + y²/9 = 1"
            ],
            "answer": "x²/16 − y²/9 = 1",
            "hint": "A parabola is equidistant from a focus and a directrix.",
            "steps": [
              "A parabola is equidistant from a focus and a directrix.",
              "A difference of two squared terms equal to 1 has two hyperbola branches."
            ],
            "id": "algebra2.11.2e0",
            "topic": [
              10,
              1
            ]
          },
          {
            "type": "order",
            "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Identify x²/25 + y²/9 = 1 and find its axis intercepts.",
            "options": [
              "The two squared terms have positive signs and unequal denominators, giving an ellipse.",
              "At y = 0, x² = 25, so the x-intercepts are ±5.",
              "At x = 0, y² = 9, so the y-intercepts are ±3."
            ],
            "answer": [
              "The two squared terms have positive signs and unequal denominators, giving an ellipse.",
              "At y = 0, x² = 25, so the x-intercepts are ±5.",
              "At x = 0, y² = 9, so the y-intercepts are ±3."
            ],
            "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
            "steps": [
              "The two squared terms have positive signs and unequal denominators, giving an ellipse.",
              "At y = 0, x² = 25, so the x-intercepts are ±5.",
              "At x = 0, y² = 9, so the y-intercepts are ±3."
            ],
            "id": "algebra2.11.2e1",
            "topic": [
              10,
              1
            ]
          },
          {
            "type": "choice",
            "prompt": "For y = 2x + 5, what is the residual of the point (3, 14)?",
            "options": [
              "11",
              "−3",
              "14",
              "3"
            ],
            "answer": "3",
            "hint": "A parabola is equidistant from a focus and a directrix.",
            "steps": [
              "A parabola is equidistant from a focus and a directrix.",
              "The prediction is 11, so the residual is 14 − 11 = 3."
            ],
            "id": "algebra2.11.2e4",
            "topic": [
              10,
              1
            ]
          },
          {
            "type": "choice",
            "prompt": "A model predicts 72 and the observed value is 68. What is its residual?",
            "options": [
              "4",
              "140",
              "−140",
              "−4"
            ],
            "answer": "−4",
            "hint": "For equally spaced inputs, constant first differences suggest a linear model, constant nonzero second differences a quadratic model, and a constant nonunit ratio an exponential model.",
            "steps": [
              "For equally spaced inputs, constant first differences suggest a linear model, constant nonzero second differences a quadratic model, and a constant nonunit ratio an exponential model.",
              "Residual equals observed minus predicted: 68 − 72 = −4."
            ],
            "id": "algebra2.11.3e0",
            "topic": [
              10,
              2
            ]
          },
          {
            "type": "order",
            "prompt": "Rebuild the worked solution in the sequence shown in your lesson. For inputs 0, 1, 2, 3 the outputs are 4, 7, 12, 19. Which simple model fits?",
            "options": [
              "The first differences are 3, 5, 7 and the second differences are both 2.",
              "Try y = x² + bx + 4. At x = 1, 7 = 1 + b + 4 gives b = 2.",
              "Check x = 3: 9 + 6 + 4 = 19, matching the table."
            ],
            "answer": [
              "The first differences are 3, 5, 7 and the second differences are both 2.",
              "Try y = x² + bx + 4. At x = 1, 7 = 1 + b + 4 gives b = 2.",
              "Check x = 3: 9 + 6 + 4 = 19, matching the table."
            ],
            "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
            "steps": [
              "The first differences are 3, 5, 7 and the second differences are both 2.",
              "Try y = x² + bx + 4. At x = 1, 7 = 1 + b + 4 gives b = 2.",
              "Check x = 3: 9 + 6 + 4 = 19, matching the table."
            ],
            "id": "algebra2.11.3e1",
            "topic": [
              10,
              2
            ]
          },
          {
            "type": "choice",
            "prompt": "For x²/36 + y²/4 = 1, what is the total length of the major axis?",
            "options": [
              "6",
              "12",
              "36",
              "4"
            ],
            "answer": "12",
            "hint": "For equally spaced inputs, constant first differences suggest a linear model, constant nonzero second differences a quadratic model, and a constant nonunit ratio an exponential model.",
            "steps": [
              "For equally spaced inputs, constant first differences suggest a linear model, constant nonzero second differences a quadratic model, and a constant nonunit ratio an exponential model.",
              "The horizontal vertices are at −6 and 6, a distance of 12 apart."
            ],
            "id": "algebra2.11.3e4",
            "topic": [
              10,
              2
            ]
          },
          {
            "type": "choice",
            "prompt": "A line fitted to prices from 2018–2024 predicts a price for 2030. What is this called?",
            "options": [
              "Extrapolation",
              "Interpolation",
              "A residual",
              "A sample mean"
            ],
            "answer": "Extrapolation",
            "hint": "A model includes assumptions as well as an equation.",
            "steps": [
              "A model includes assumptions as well as an equation.",
              "2030 lies outside the observed time range."
            ],
            "id": "algebra2.11.4e0",
            "topic": [
              10,
              3
            ]
          },
          {
            "type": "order",
            "prompt": "Rebuild the worked solution in the sequence shown in your lesson. A stage prop’s height in meters is h(t) = −t² + 4t + 5 until it touches the floor. Find the physically meaningful time interval starting at launch.",
            "options": [
              "Set h(t) = 0 to locate the end of the motion.",
              "Factor −(t − 5)(t + 1) = 0, giving 5 and −1.",
              "Only 5 occurs after launch, so model the flight for 0 ≤ t ≤ 5 seconds."
            ],
            "answer": [
              "Set h(t) = 0 to locate the end of the motion.",
              "Factor −(t − 5)(t + 1) = 0, giving 5 and −1.",
              "Only 5 occurs after launch, so model the flight for 0 ≤ t ≤ 5 seconds."
            ],
            "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
            "steps": [
              "Set h(t) = 0 to locate the end of the motion.",
              "Factor −(t − 5)(t + 1) = 0, giving 5 and −1.",
              "Only 5 occurs after launch, so model the flight for 0 ≤ t ≤ 5 seconds."
            ],
            "id": "algebra2.11.4e1",
            "topic": [
              10,
              3
            ]
          },
          {
            "type": "choice",
            "prompt": "What is the radius of (x + 4)² + (y − 1)² = 49?",
            "options": [
              "49",
              "4",
              "7",
              "1"
            ],
            "answer": "7",
            "hint": "A circle contains the points at a fixed distance r from a center (h, k).",
            "steps": [
              "A circle contains the points at a fixed distance r from a center (h, k).",
              "The right side is r², so r = 7."
            ],
            "id": "algebra2.10.er0.0",
            "topic": [
              10,
              0
            ]
          },
          {
            "type": "order",
            "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Find the center and radius of x² + y² − 6x + 4y − 12 = 0.",
            "options": [
              "Group terms to get (x² − 6x) + (y² + 4y) = 12.",
              "Add 9 and 4 on both sides: (x − 3)² + (y + 2)² = 25.",
              "The center is (3, −2) and the radius is 5."
            ],
            "answer": [
              "Group terms to get (x² − 6x) + (y² + 4y) = 12.",
              "Add 9 and 4 on both sides: (x − 3)² + (y + 2)² = 25.",
              "The center is (3, −2) and the radius is 5."
            ],
            "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
            "steps": [
              "Group terms to get (x² − 6x) + (y² + 4y) = 12.",
              "Add 9 and 4 on both sides: (x − 3)² + (y + 2)² = 25.",
              "The center is (3, −2) and the radius is 5."
            ],
            "id": "algebra2.10.er0.1",
            "topic": [
              10,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "What is the center of (x − 6)² + (y + 3)² = 16?",
            "options": [
              "(−6, 3)",
              "(6, −3)",
              "(6, 3)",
              "(−3, 6)"
            ],
            "answer": "(6, −3)",
            "hint": "A circle contains the points at a fixed distance r from a center (h, k).",
            "steps": [
              "A circle contains the points at a fixed distance r from a center (h, k).",
              "The squared distances vanish at x = 6 and y = −3."
            ],
            "id": "algebra2.10.er0.2",
            "topic": [
              10,
              0
            ]
          },
          {
            "type": "numeric",
            "prompt": "A circle has equation (x − 7)² + (y + 9)² = 25. Find the center’s y-coordinate.",
            "answer": -9,
            "hint": "Compare with (x − h)² + (y − k)² = r². Its center is (h, k).",
            "steps": [
              "Compare with (x − h)² + (y − k)² = r². Its center is (h, k).",
              "Writing y + 9 as y − (−9) shows k = −9."
            ],
            "id": "algebra2.10.eextra0.0.0",
            "topic": [
              10,
              0
            ]
          },
          {
            "type": "numeric",
            "prompt": "A circle has equation (x − 7)² + (y + 9)² = 25. What is the largest x-coordinate on the circle?",
            "answer": 12,
            "hint": "Compare with (x − h)² + (y − k)² = r². Its center is (h, k).",
            "steps": [
              "Compare with (x − h)² + (y − k)² = r². Its center is (h, k).",
              "The radius is 5, so add 5 to the center’s x-coordinate."
            ],
            "id": "algebra2.10.eextra0.0.1",
            "topic": [
              10,
              0
            ]
          },
          {
            "type": "numeric",
            "prompt": "A circle has equation (x − 7)² + (y + 9)² = 25. What is the smallest y-coordinate on the circle?",
            "answer": -14,
            "hint": "Compare with (x − h)² + (y − k)² = r². Its center is (h, k).",
            "steps": [
              "Compare with (x − h)² + (y − k)² = r². Its center is (h, k).",
              "Subtract 5 from the center’s y-coordinate −9."
            ],
            "id": "algebra2.10.eextra0.0.2",
            "topic": [
              10,
              0
            ]
          },
          {
            "type": "numeric",
            "prompt": "A circle has equation (x − 9)² + (y + 11)² = 25. Find the center’s y-coordinate.",
            "answer": -11,
            "hint": "Compare with (x − h)² + (y − k)² = r². Its center is (h, k).",
            "steps": [
              "Compare with (x − h)² + (y − k)² = r². Its center is (h, k).",
              "Writing y + 11 as y − (−11) shows k = −11."
            ],
            "id": "algebra2.10.eextra0.1.0",
            "topic": [
              10,
              0
            ]
          },
          {
            "type": "numeric",
            "prompt": "A circle has equation (x − 9)² + (y + 11)² = 25. What is the largest x-coordinate on the circle?",
            "answer": 14,
            "hint": "Compare with (x − h)² + (y − k)² = r². Its center is (h, k).",
            "steps": [
              "Compare with (x − h)² + (y − k)² = r². Its center is (h, k).",
              "The radius is 5, so add 5 to the center’s x-coordinate."
            ],
            "id": "algebra2.10.eextra0.1.1",
            "topic": [
              10,
              0
            ]
          },
          {
            "type": "numeric",
            "prompt": "A circle has equation (x − 9)² + (y + 11)² = 25. What is the smallest y-coordinate on the circle?",
            "answer": -16,
            "hint": "Compare with (x − h)² + (y − k)² = r². Its center is (h, k).",
            "steps": [
              "Compare with (x − h)² + (y − k)² = r². Its center is (h, k).",
              "Subtract 5 from the center’s y-coordinate −11."
            ],
            "id": "algebra2.10.eextra0.1.2",
            "topic": [
              10,
              0
            ]
          }
        ]
      }
    }
  ],
  "finalExam": {
    "count": 40,
    "questions": [
      {
        "type": "choice",
        "prompt": "For f(x) = x², what is the average rate of change from x = 1 to x = 4?",
        "options": [
          "3",
          "4",
          "5",
          "15"
        ],
        "answer": "5",
        "hint": "A function assigns exactly one output to each input in its domain.",
        "steps": [
          "A function assigns exactly one output to each input in its domain.",
          "(16 − 1)/(4 − 1) = 5."
        ],
        "id": "algebra2.1.1f0",
        "topic": [
          0,
          0
        ]
      },
      {
        "type": "order",
        "prompt": "Rebuild the worked solution in the sequence shown in your lesson. A tank holds 150 liters at minute 2 and 102 liters at minute 8. Find the average rate.",
        "options": [
          "The volume changes by 102 − 150 = −48 liters.",
          "The time changes by 8 − 2 = 6 minutes.",
          "Divide to get −8 liters per minute. This describes the interval as a whole."
        ],
        "answer": [
          "The volume changes by 102 − 150 = −48 liters.",
          "The time changes by 8 − 2 = 6 minutes.",
          "Divide to get −8 liters per minute. This describes the interval as a whole."
        ],
        "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
        "steps": [
          "The volume changes by 102 − 150 = −48 liters.",
          "The time changes by 8 − 2 = 6 minutes.",
          "Divide to get −8 liters per minute. This describes the interval as a whole."
        ],
        "id": "algebra2.1.1f1",
        "topic": [
          0,
          0
        ]
      },
      {
        "type": "choice",
        "prompt": "What is the real domain of f(x) = √(x − 6)?",
        "options": [
          "x > 6",
          "x ≥ 6",
          "x ≤ 6",
          "All real x"
        ],
        "answer": "x ≥ 6",
        "hint": "A function assigns exactly one output to each input in its domain.",
        "steps": [
          "A function assigns exactly one output to each input in its domain.",
          "The radicand must be at least zero."
        ],
        "id": "algebra2.1.1f2",
        "topic": [
          0,
          0
        ]
      },
      {
        "type": "choice",
        "prompt": "What is the range of y = (x − 7)² − 3 for all real x?",
        "options": [
          "y ≥ −3",
          "y ≥ 7",
          "y ≤ −3",
          "All real y"
        ],
        "answer": "y ≥ −3",
        "hint": "A function assigns exactly one output to each input in its domain.",
        "steps": [
          "A function assigns exactly one output to each input in its domain.",
          "The squared term has minimum zero, attained at x = 7."
        ],
        "id": "algebra2.1.1f3",
        "topic": [
          0,
          0
        ]
      },
      {
        "type": "choice",
        "prompt": "A population grows from 220 to 280 in 4 years. What is its average change per year?",
        "options": [
          "12",
          "60",
          "125",
          "15"
        ],
        "answer": "15",
        "hint": "A function assigns exactly one output to each input in its domain.",
        "steps": [
          "A function assigns exactly one output to each input in its domain.",
          "Divide the change of 60 by the elapsed 4 years."
        ],
        "id": "algebra2.1.1f4",
        "topic": [
          0,
          0
        ]
      },
      {
        "type": "multi",
        "prompt": "Select the inputs in the real domain of f(x) = √(x − 3).",
        "options": [
          "3",
          "7",
          "0",
          "−4"
        ],
        "answer": [
          "3",
          "7"
        ],
        "hint": "An even root requires a nonnegative radicand.",
        "steps": [
          "An even root requires a nonnegative radicand.",
          "Solve x − 3 ≥ 0. Both 3 and 7 satisfy x ≥ 3."
        ],
        "id": "algebra2.1.1fco2",
        "topic": [
          0,
          0
        ]
      },
      {
        "type": "choice",
        "prompt": "Where is the vertex of y = −3(x + 4)² + 1?",
        "options": [
          "(4, 1)",
          "(−4, 1)",
          "(−4, −1)",
          "(3, 1)"
        ],
        "answer": "(−4, 1)",
        "hint": "In y = a f(x − h) + k, the graph moves h units horizontally and k units vertically.",
        "steps": [
          "In y = a f(x − h) + k, the graph moves h units horizontally and k units vertically.",
          "The squared term vanishes at x = −4, leaving y = 1."
        ],
        "id": "algebra2.1.2f0",
        "topic": [
          0,
          1
        ]
      },
      {
        "type": "order",
        "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Move the vertex of y = |x| to (3, −2) and double its steepness.",
        "options": [
          "Use |x − 3| so the inside reaches zero at x = 3.",
          "Multiply by 2 to double each vertical distance from the vertex.",
          "Subtract 2 to get y = 2|x − 3| − 2."
        ],
        "answer": [
          "Use |x − 3| so the inside reaches zero at x = 3.",
          "Multiply by 2 to double each vertical distance from the vertex.",
          "Subtract 2 to get y = 2|x − 3| − 2."
        ],
        "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
        "steps": [
          "Use |x − 3| so the inside reaches zero at x = 3.",
          "Multiply by 2 to double each vertical distance from the vertex.",
          "Subtract 2 to get y = 2|x − 3| − 2."
        ],
        "id": "algebra2.1.2f1",
        "topic": [
          0,
          1
        ]
      },
      {
        "type": "choice",
        "prompt": "Which rule inverts f(x) = 4x + 7?",
        "options": [
          "4x − 7",
          "(x + 7)/4",
          "(x − 7)/4",
          "x/4 + 7"
        ],
        "answer": "(x − 7)/4",
        "hint": "In y = a f(x − h) + k, the graph moves h units horizontally and k units vertically.",
        "steps": [
          "In y = a f(x − h) + k, the graph moves h units horizontally and k units vertically.",
          "Subtract 7 from the output and divide by 4."
        ],
        "id": "algebra2.1.2f4",
        "topic": [
          0,
          1
        ]
      },
      {
        "type": "choice",
        "prompt": "f(x) is 2x + 1 for x < 3 and x² for x ≥ 3. What is f(3)?",
        "options": [
          "6",
          "7",
          "8",
          "9"
        ],
        "answer": "9",
        "hint": "A piecewise function uses different rules on different parts of its domain.",
        "steps": [
          "A piecewise function uses different rules on different parts of its domain.",
          "The second interval includes 3, so f(3) = 3² = 9."
        ],
        "id": "algebra2.1.3f0",
        "topic": [
          0,
          2
        ]
      },
      {
        "type": "order",
        "prompt": "Rebuild the worked solution in the sequence shown in your lesson. A ride costs $4 for up to 2 miles, then $1.50 per additional mile. Find the cost for 5 miles.",
        "options": [
          "Since 5 > 2, choose the rule 4 + 1.50(d − 2).",
          "Only 5 − 2 = 3 miles cost extra.",
          "The total is 4 + 1.50(3) = 8.50 dollars."
        ],
        "answer": [
          "Since 5 > 2, choose the rule 4 + 1.50(d − 2).",
          "Only 5 − 2 = 3 miles cost extra.",
          "The total is 4 + 1.50(3) = 8.50 dollars."
        ],
        "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
        "steps": [
          "Since 5 > 2, choose the rule 4 + 1.50(d − 2).",
          "Only 5 − 2 = 3 miles cost extra.",
          "The total is 4 + 1.50(3) = 8.50 dollars."
        ],
        "id": "algebra2.1.3f1",
        "topic": [
          0,
          2
        ]
      },
      {
        "type": "choice",
        "prompt": "How does g(x) = f(x + 5) compare with f?",
        "options": [
          "5 units right",
          "5 units left",
          "5 units down",
          "5 units up"
        ],
        "answer": "5 units left",
        "hint": "A piecewise function uses different rules on different parts of its domain.",
        "steps": [
          "A piecewise function uses different rules on different parts of its domain.",
          "To reach the old input a, the new input must equal a − 5."
        ],
        "id": "algebra2.1.3f4",
        "topic": [
          0,
          2
        ]
      },
      {
        "type": "choice",
        "prompt": "If f(x) = 2x − 1 and g(x) = x², what is g(f(3))?",
        "options": [
          "11",
          "17",
          "25",
          "36"
        ],
        "answer": "25",
        "hint": "A composition feeds one function’s output into another.",
        "steps": [
          "A composition feeds one function’s output into another.",
          "First f(3) = 5, then g(5) = 25."
        ],
        "id": "algebra2.1.4f0",
        "topic": [
          0,
          3
        ]
      },
      {
        "type": "order",
        "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Find the inverse of f(x) = 3x − 5 and verify it.",
        "options": [
          "Write y = 3x − 5 and solve for the original input: x = (y + 5)/3.",
          "The inverse rule is f⁻¹(x) = (x + 5)/3.",
          "Composing gives 3((x + 5)/3) − 5 = x."
        ],
        "answer": [
          "Write y = 3x − 5 and solve for the original input: x = (y + 5)/3.",
          "The inverse rule is f⁻¹(x) = (x + 5)/3.",
          "Composing gives 3((x + 5)/3) − 5 = x."
        ],
        "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
        "steps": [
          "Write y = 3x − 5 and solve for the original input: x = (y + 5)/3.",
          "The inverse rule is f⁻¹(x) = (x + 5)/3.",
          "Composing gives 3((x + 5)/3) − 5 = x."
        ],
        "id": "algebra2.1.4f1",
        "topic": [
          0,
          3
        ]
      },
      {
        "type": "numeric",
        "prompt": "Let g(x) = 2(x − 4)² + 6. Give the x-coordinate of the vertex.",
        "answer": 4,
        "hint": "Read the translations from the squared input and outside constant. Compare outputs at equal distances from the vertex.",
        "steps": [
          "Read the translations from the squared input and outside constant. Compare outputs at equal distances from the vertex.",
          "The squared term vanishes at x = 4."
        ],
        "id": "algebra2.0.fextra0.0.0",
        "topic": [
          0,
          1
        ]
      },
      {
        "type": "numeric",
        "prompt": "Let g(x) = 2(x − 4)² + 6. What is the minimum output?",
        "answer": 6,
        "hint": "Read the translations from the squared input and outside constant. Compare outputs at equal distances from the vertex.",
        "steps": [
          "Read the translations from the squared input and outside constant. Compare outputs at equal distances from the vertex.",
          "The squared term is nonnegative, so the least output is 6."
        ],
        "id": "algebra2.0.fextra0.0.1",
        "topic": [
          0,
          1
        ]
      },
      {
        "type": "numeric",
        "prompt": "Let g(x) = 2(x − 4)² + 6. Find g(6).",
        "answer": 14,
        "hint": "Read the translations from the squared input and outside constant. Compare outputs at equal distances from the vertex.",
        "steps": [
          "Read the translations from the squared input and outside constant. Compare outputs at equal distances from the vertex.",
          "Moving two units right adds 2 × 2² to the minimum."
        ],
        "id": "algebra2.0.fextra0.0.2",
        "topic": [
          0,
          1
        ]
      },
      {
        "type": "numeric",
        "prompt": "Let g(x) = 2(x − 6)² + 8. Give the x-coordinate of the vertex.",
        "answer": 6,
        "hint": "Read the translations from the squared input and outside constant. Compare outputs at equal distances from the vertex.",
        "steps": [
          "Read the translations from the squared input and outside constant. Compare outputs at equal distances from the vertex.",
          "The squared term vanishes at x = 6."
        ],
        "id": "algebra2.0.fextra0.1.0",
        "topic": [
          0,
          1
        ]
      },
      {
        "type": "numeric",
        "prompt": "Let g(x) = 2(x − 6)² + 8. What is the minimum output?",
        "answer": 8,
        "hint": "Read the translations from the squared input and outside constant. Compare outputs at equal distances from the vertex.",
        "steps": [
          "Read the translations from the squared input and outside constant. Compare outputs at equal distances from the vertex.",
          "The squared term is nonnegative, so the least output is 8."
        ],
        "id": "algebra2.0.fextra0.1.1",
        "topic": [
          0,
          1
        ]
      },
      {
        "type": "numeric",
        "prompt": "Let g(x) = 2(x − 6)² + 8. Find g(8).",
        "answer": 16,
        "hint": "Read the translations from the squared input and outside constant. Compare outputs at equal distances from the vertex.",
        "steps": [
          "Read the translations from the squared input and outside constant. Compare outputs at equal distances from the vertex.",
          "Moving two units right adds 2 × 2² to the minimum."
        ],
        "id": "algebra2.0.fextra0.1.2",
        "topic": [
          0,
          1
        ]
      },
      {
        "type": "choice",
        "prompt": "Solve x + y = 8 and x − y = 2.",
        "options": [
          "(3, 5)",
          "(5, 3)",
          "(6, 2)",
          "(4, 4)"
        ],
        "answer": "(5, 3)",
        "hint": "A solution to a linear system lies on every line in the system.",
        "steps": [
          "A solution to a linear system lies on every line in the system.",
          "Adding yields 2x = 10, then y = 3."
        ],
        "id": "algebra2.2.1f0",
        "topic": [
          1,
          0
        ]
      },
      {
        "type": "order",
        "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Solve 2x + y = 11 and x − y = 1.",
        "options": [
          "Add the equations to eliminate y and obtain 3x = 12.",
          "Substitute x = 4 into x − y = 1 to get y = 3.",
          "Check 2(4) + 3 = 11 and 4 − 3 = 1."
        ],
        "answer": [
          "Add the equations to eliminate y and obtain 3x = 12.",
          "Substitute x = 4 into x − y = 1 to get y = 3.",
          "Check 2(4) + 3 = 11 and 4 − 3 = 1."
        ],
        "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
        "steps": [
          "Add the equations to eliminate y and obtain 3x = 12.",
          "Substitute x = 4 into x − y = 1 to get y = 3.",
          "Check 2(4) + 3 = 11 and 4 − 3 = 1."
        ],
        "id": "algebra2.2.1f1",
        "topic": [
          1,
          0
        ]
      },
      {
        "type": "choice",
        "prompt": "Parallel lines with different y-intercepts have how many shared points?",
        "options": [
          "Zero",
          "One",
          "Two",
          "Infinitely many"
        ],
        "answer": "Zero",
        "hint": "A solution to a linear system lies on every line in the system.",
        "steps": [
          "A solution to a linear system lies on every line in the system.",
          "Parallel distinct lines never meet."
        ],
        "id": "algebra2.2.1f2",
        "topic": [
          1,
          0
        ]
      },
      {
        "type": "choice",
        "prompt": "Solve 3x + y = 10 and x + y = 6.",
        "options": [
          "(4, 2)",
          "(2, 4)",
          "(3, 1)",
          "(1, 5)"
        ],
        "answer": "(2, 4)",
        "hint": "A solution to a linear system lies on every line in the system.",
        "steps": [
          "A solution to a linear system lies on every line in the system.",
          "Subtracting gives 2x = 4, then y = 4."
        ],
        "id": "algebra2.2.1f3",
        "topic": [
          1,
          0
        ]
      },
      {
        "type": "choice",
        "prompt": "For x ≥ 0, y ≥ 0, x + y ≤ 5, what is the maximum of x + 4y?",
        "options": [
          "5",
          "10",
          "16",
          "20"
        ],
        "answer": "20",
        "hint": "A solution to a linear system lies on every line in the system.",
        "steps": [
          "A solution to a linear system lies on every line in the system.",
          "The vertex (0, 5) gives 20, exceeding the other vertex values 0 and 5."
        ],
        "id": "algebra2.2.1f4",
        "topic": [
          1,
          0
        ]
      },
      {
        "type": "choice",
        "prompt": "Which point satisfies x ≥ 1, y ≥ 0, and 2x + y ≤ 6?",
        "options": [
          "(0, 1)",
          "(4, 0)",
          "(2, 2)",
          "(1, −1)"
        ],
        "answer": "(2, 2)",
        "hint": "Each linear inequality describes a half-plane.",
        "steps": [
          "Each linear inequality describes a half-plane.",
          "At (2, 2), both lower bounds hold and 2(2) + 2 = 6."
        ],
        "id": "algebra2.2.2f0",
        "topic": [
          1,
          1
        ]
      },
      {
        "type": "order",
        "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Maximize P = 3x + 2y when x ≥ 0, y ≥ 0, x + y ≤ 4.",
        "options": [
          "The constraints enclose a triangle with vertices (0, 0), (4, 0), and (0, 4).",
          "Evaluate P to get 0, 12, and 8 respectively.",
          "The maximum is 12 at (4, 0)."
        ],
        "answer": [
          "The constraints enclose a triangle with vertices (0, 0), (4, 0), and (0, 4).",
          "Evaluate P to get 0, 12, and 8 respectively.",
          "The maximum is 12 at (4, 0)."
        ],
        "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
        "steps": [
          "The constraints enclose a triangle with vertices (0, 0), (4, 0), and (0, 4).",
          "Evaluate P to get 0, 12, and 8 respectively.",
          "The maximum is 12 at (4, 0)."
        ],
        "id": "algebra2.2.2f1",
        "topic": [
          1,
          1
        ]
      },
      {
        "type": "choice",
        "prompt": "Which equation corresponds to the row [2, 0, −3 | 8] in x, y, z order?",
        "options": [
          "2x − 3y = 8",
          "2z − 3x = 8",
          "2x − 3z = 8",
          "2x + 3z = 8"
        ],
        "answer": "2x − 3z = 8",
        "hint": "Each linear inequality describes a half-plane.",
        "steps": [
          "Each linear inequality describes a half-plane.",
          "The middle coefficient is zero and the last variable has coefficient −3."
        ],
        "id": "algebra2.2.2f4",
        "topic": [
          1,
          1
        ]
      },
      {
        "type": "choice",
        "prompt": "In rows [1, 2 | 5] and [3, 7 | 18], what does row 2 minus 3 times row 1 become?",
        "options": [
          "[0, 1 | 3]",
          "[2, 5 | 13]",
          "[0, 1 | 13]",
          "[3, 1 | 3]"
        ],
        "answer": "[0, 1 | 3]",
        "hint": "An augmented matrix lists each equation’s coefficients and constant in the same variable order.",
        "steps": [
          "An augmented matrix lists each equation’s coefficients and constant in the same variable order.",
          "Subtract entries: 3 − 3, 7 − 6, and 18 − 15."
        ],
        "id": "algebra2.2.3f0",
        "topic": [
          1,
          2
        ]
      },
      {
        "type": "order",
        "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Solve x + y + z = 6, y + z = 4, and z = 1.",
        "options": [
          "The coefficient rows are already in staircase form, so start with the last row.",
          "Substitute z = 1 into y + z = 4 to get y = 3.",
          "Use x + 3 + 1 = 6 to get x = 2."
        ],
        "answer": [
          "The coefficient rows are already in staircase form, so start with the last row.",
          "Substitute z = 1 into y + z = 4 to get y = 3.",
          "Use x + 3 + 1 = 6 to get x = 2."
        ],
        "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
        "steps": [
          "The coefficient rows are already in staircase form, so start with the last row.",
          "Substitute z = 1 into y + z = 4 to get y = 3.",
          "Use x + 3 + 1 = 6 to get x = 2."
        ],
        "id": "algebra2.2.3f1",
        "topic": [
          1,
          2
        ]
      },
      {
        "type": "choice",
        "prompt": "Where does y = x² intersect y = 9?",
        "options": [
          "(9, 3) only",
          "(−3, 9) and (3, 9)",
          "(0, 9) only",
          "(−9, 3) and (9, 3)"
        ],
        "answer": "(−3, 9) and (3, 9)",
        "hint": "An augmented matrix lists each equation’s coefficients and constant in the same variable order.",
        "steps": [
          "An augmented matrix lists each equation’s coefficients and constant in the same variable order.",
          "x² = 9 gives x = ±3; both outputs equal 9."
        ],
        "id": "algebra2.2.3f4",
        "topic": [
          1,
          2
        ]
      },
      {
        "type": "choice",
        "prompt": "How many real intersections do y = x² + 1 and y = 0 have?",
        "options": [
          "Two",
          "One",
          "Infinitely many",
          "Zero"
        ],
        "answer": "Zero",
        "hint": "A nonlinear system can have several isolated real solutions.",
        "steps": [
          "A nonlinear system can have several isolated real solutions.",
          "For real x, x² + 1 is always positive."
        ],
        "id": "algebra2.2.4f0",
        "topic": [
          1,
          3
        ]
      },
      {
        "type": "order",
        "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Find the intersections of y = x² and y = x + 2.",
        "options": [
          "Set the two outputs equal to obtain x² − x − 2 = 0.",
          "Factor as (x − 2)(x + 1) = 0, giving x = 2 or −1.",
          "The shared points are (2, 4) and (−1, 1)."
        ],
        "answer": [
          "Set the two outputs equal to obtain x² − x − 2 = 0.",
          "Factor as (x − 2)(x + 1) = 0, giving x = 2 or −1.",
          "The shared points are (2, 4) and (−1, 1)."
        ],
        "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
        "steps": [
          "Set the two outputs equal to obtain x² − x − 2 = 0.",
          "Factor as (x − 2)(x + 1) = 0, giving x = 2 or −1.",
          "The shared points are (2, 4) and (−1, 1)."
        ],
        "id": "algebra2.2.4f1",
        "topic": [
          1,
          3
        ]
      },
      {
        "type": "numeric",
        "prompt": "The rows of a two-equation augmented matrix are [1, 1 ‖ 10] and [2, 3 ‖ 26]. What is the new coefficient of the second variable in row 2?",
        "answer": 1,
        "hint": "Replace the second row by itself minus twice the first row. Then solve by back substitution.",
        "steps": [
          "Replace the second row by itself minus twice the first row. Then solve by back substitution.",
          "Calculate 3 − 2 × 1."
        ],
        "id": "algebra2.1.fextra0.0.0",
        "topic": [
          1,
          2
        ]
      },
      {
        "type": "numeric",
        "prompt": "The rows of a two-equation augmented matrix are [1, 1 ‖ 10] and [2, 3 ‖ 26]. What is the value of the second variable?",
        "answer": 6,
        "hint": "Replace the second row by itself minus twice the first row. Then solve by back substitution.",
        "steps": [
          "Replace the second row by itself minus twice the first row. Then solve by back substitution.",
          "Subtract 2(10) from 26."
        ],
        "id": "algebra2.1.fextra0.0.1",
        "topic": [
          1,
          2
        ]
      },
      {
        "type": "numeric",
        "prompt": "The rows of a two-equation augmented matrix are [1, 1 ‖ 10] and [2, 3 ‖ 26]. What is the value of the first variable?",
        "answer": 4,
        "hint": "Replace the second row by itself minus twice the first row. Then solve by back substitution.",
        "steps": [
          "Replace the second row by itself minus twice the first row. Then solve by back substitution.",
          "Subtract 6 from the right side of the first row."
        ],
        "id": "algebra2.1.fextra0.0.2",
        "topic": [
          1,
          2
        ]
      },
      {
        "type": "numeric",
        "prompt": "The rows of a two-equation augmented matrix are [1, 1 ‖ 14] and [2, 3 ‖ 36]. What is the new coefficient of the second variable in row 2?",
        "answer": 1,
        "hint": "Replace the second row by itself minus twice the first row. Then solve by back substitution.",
        "steps": [
          "Replace the second row by itself minus twice the first row. Then solve by back substitution.",
          "Calculate 3 − 2 × 1."
        ],
        "id": "algebra2.1.fextra0.1.0",
        "topic": [
          1,
          2
        ]
      },
      {
        "type": "numeric",
        "prompt": "The rows of a two-equation augmented matrix are [1, 1 ‖ 14] and [2, 3 ‖ 36]. What is the value of the second variable?",
        "answer": 8,
        "hint": "Replace the second row by itself minus twice the first row. Then solve by back substitution.",
        "steps": [
          "Replace the second row by itself minus twice the first row. Then solve by back substitution.",
          "Subtract 2(14) from 36."
        ],
        "id": "algebra2.1.fextra0.1.1",
        "topic": [
          1,
          2
        ]
      },
      {
        "type": "numeric",
        "prompt": "The rows of a two-equation augmented matrix are [1, 1 ‖ 14] and [2, 3 ‖ 36]. What is the value of the first variable?",
        "answer": 6,
        "hint": "Replace the second row by itself minus twice the first row. Then solve by back substitution.",
        "steps": [
          "Replace the second row by itself minus twice the first row. Then solve by back substitution.",
          "Subtract 8 from the right side of the first row."
        ],
        "id": "algebra2.1.fextra0.1.2",
        "topic": [
          1,
          2
        ]
      },
      {
        "type": "choice",
        "prompt": "What are the zeros of x² + x − 12?",
        "options": [
          "−4 and 3",
          "4 and −3",
          "−6 and 2",
          "−4 and −3"
        ],
        "answer": "−4 and 3",
        "hint": "Factored form shows the zeros of a quadratic.",
        "steps": [
          "Factored form shows the zeros of a quadratic.",
          "(x + 4)(x − 3) vanishes at −4 and 3."
        ],
        "id": "algebra2.3.1f0",
        "topic": [
          2,
          0
        ]
      },
      {
        "type": "order",
        "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Find the zeros and axis of y = 2x² − 8x − 10.",
        "options": [
          "Factor out 2 and find a factor pair for −5 that sums to −4.",
          "Write y = 2(x − 5)(x + 1). The zeros are 5 and −1.",
          "Their midpoint gives the axis x = 2."
        ],
        "answer": [
          "Factor out 2 and find a factor pair for −5 that sums to −4.",
          "Write y = 2(x − 5)(x + 1). The zeros are 5 and −1.",
          "Their midpoint gives the axis x = 2."
        ],
        "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
        "steps": [
          "Factor out 2 and find a factor pair for −5 that sums to −4.",
          "Write y = 2(x − 5)(x + 1). The zeros are 5 and −1.",
          "Their midpoint gives the axis x = 2."
        ],
        "id": "algebra2.3.1f1",
        "topic": [
          2,
          0
        ]
      },
      {
        "type": "choice",
        "prompt": "What is the vertex of y = −2(x − 5)² + 8?",
        "options": [
          "(−5, 8)",
          "(5, 8)",
          "(5, −8)",
          "(−2, 5)"
        ],
        "answer": "(5, 8)",
        "hint": "Factored form shows the zeros of a quadratic.",
        "steps": [
          "Factored form shows the zeros of a quadratic.",
          "At x = 5, the squared distance is zero and y reaches 8."
        ],
        "id": "algebra2.3.1f2",
        "topic": [
          2,
          0
        ]
      },
      {
        "type": "choice",
        "prompt": "Which factorization equals 3x² − 12?",
        "options": [
          "3(x − 2)²",
          "(3x − 2)(x + 2)",
          "3(x − 2)(x + 2)",
          "3(x − 4)(x + 4)"
        ],
        "answer": "3(x − 2)(x + 2)",
        "hint": "Factored form shows the zeros of a quadratic.",
        "steps": [
          "Factored form shows the zeros of a quadratic.",
          "Factor out 3, then apply the difference of squares."
        ],
        "id": "algebra2.3.1f3",
        "topic": [
          2,
          0
        ]
      },
      {
        "type": "choice",
        "prompt": "What is the discriminant of x² + 6x + 13 = 0?",
        "options": [
          "−16",
          "16",
          "−4",
          "88"
        ],
        "answer": "−16",
        "hint": "Factored form shows the zeros of a quadratic.",
        "steps": [
          "Factored form shows the zeros of a quadratic.",
          "6² − 4(1)(13) = −16."
        ],
        "id": "algebra2.3.1f4",
        "topic": [
          2,
          0
        ]
      },
      {
        "type": "choice",
        "prompt": "What is the minimum value of x² − 8x + 11?",
        "options": [
          "−4",
          "−5",
          "4",
          "11"
        ],
        "answer": "−5",
        "hint": "To build a perfect square from x² + bx, add (b/2)².",
        "steps": [
          "To build a perfect square from x² + bx, add (b/2)².",
          "Completing the square yields (x − 4)² − 5."
        ],
        "id": "algebra2.3.2f0",
        "topic": [
          2,
          1
        ]
      },
      {
        "type": "order",
        "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Rewrite y = 2x² + 12x + 11 in vertex form.",
        "options": [
          "Factor 2 from the first two terms to get 2(x² + 6x) + 11.",
          "Use x² + 6x = (x + 3)² − 9.",
          "Simplify to y = 2(x + 3)² − 7, with vertex (−3, −7)."
        ],
        "answer": [
          "Factor 2 from the first two terms to get 2(x² + 6x) + 11.",
          "Use x² + 6x = (x + 3)² − 9.",
          "Simplify to y = 2(x + 3)² − 7, with vertex (−3, −7)."
        ],
        "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
        "steps": [
          "Factor 2 from the first two terms to get 2(x² + 6x) + 11.",
          "Use x² + 6x = (x + 3)² − 9.",
          "Simplify to y = 2(x + 3)² − 7, with vertex (−3, −7)."
        ],
        "id": "algebra2.3.2f1",
        "topic": [
          2,
          1
        ]
      },
      {
        "type": "choice",
        "prompt": "Solve x² + 4 = 0 over the complex numbers.",
        "options": [
          "±4i",
          "±2",
          "±4",
          "±2i"
        ],
        "answer": "±2i",
        "hint": "To build a perfect square from x² + bx, add (b/2)².",
        "steps": [
          "To build a perfect square from x² + bx, add (b/2)².",
          "Both 2i and −2i square to −4."
        ],
        "id": "algebra2.3.2f4",
        "topic": [
          2,
          1
        ]
      },
      {
        "type": "choice",
        "prompt": "How many real solutions does 4x² − 4x + 1 = 0 have?",
        "options": [
          "Zero",
          "Two distinct",
          "One repeated",
          "Infinitely many"
        ],
        "answer": "One repeated",
        "hint": "For ax² + bx + c = 0 with a nonzero, the solutions are (−b ± √(b² − 4ac))/(2a).",
        "steps": [
          "For ax² + bx + c = 0 with a nonzero, the solutions are (−b ± √(b² − 4ac))/(2a).",
          "The discriminant is 16 − 16 = 0."
        ],
        "id": "algebra2.3.3f0",
        "topic": [
          2,
          2
        ]
      },
      {
        "type": "order",
        "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Solve 2x² + 3x − 1 = 0 exactly.",
        "options": [
          "Use a = 2, b = 3, c = −1, including the sign of c.",
          "The discriminant is 9 − 4(2)(−1) = 17.",
          "The two solutions are (−3 + √17)/4 and (−3 − √17)/4."
        ],
        "answer": [
          "Use a = 2, b = 3, c = −1, including the sign of c.",
          "The discriminant is 9 − 4(2)(−1) = 17.",
          "The two solutions are (−3 + √17)/4 and (−3 − √17)/4."
        ],
        "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
        "steps": [
          "Use a = 2, b = 3, c = −1, including the sign of c.",
          "The discriminant is 9 − 4(2)(−1) = 17.",
          "The two solutions are (−3 + √17)/4 and (−3 − √17)/4."
        ],
        "id": "algebra2.3.3f1",
        "topic": [
          2,
          2
        ]
      },
      {
        "type": "choice",
        "prompt": "A ball's height is h(t) = −5(t − 3)² + 46 meters. When does it reach maximum height?",
        "options": [
          "5 seconds",
          "3 seconds",
          "46 seconds",
          "0 seconds"
        ],
        "answer": "3 seconds",
        "hint": "For ax² + bx + c = 0 with a nonzero, the solutions are (−b ± √(b² − 4ac))/(2a).",
        "steps": [
          "For ax² + bx + c = 0 with a nonzero, the solutions are (−b ± √(b² − 4ac))/(2a).",
          "The negative leading coefficient makes the vertex at t = 3 a maximum."
        ],
        "id": "algebra2.3.3f4",
        "topic": [
          2,
          2
        ]
      },
      {
        "type": "choice",
        "prompt": "What is (2 + i)(3 − i)?",
        "options": [
          "5 + i",
          "7 − i",
          "6 + i",
          "7 + i"
        ],
        "answer": "7 + i",
        "hint": "Write a complex number as a + bi, with i² = −1.",
        "steps": [
          "Write a complex number as a + bi, with i² = −1.",
          "Distribute to get 6 − 2i + 3i − i² = 7 + i."
        ],
        "id": "algebra2.3.4f0",
        "topic": [
          2,
          3
        ]
      },
      {
        "type": "order",
        "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Solve x² − 4x + 13 = 0.",
        "options": [
          "Complete the square to get (x − 2)² = −9.",
          "A square root of −9 is 3i, so x − 2 = ±3i.",
          "The solutions are 2 + 3i and 2 − 3i."
        ],
        "answer": [
          "Complete the square to get (x − 2)² = −9.",
          "A square root of −9 is 3i, so x − 2 = ±3i.",
          "The solutions are 2 + 3i and 2 − 3i."
        ],
        "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
        "steps": [
          "Complete the square to get (x − 2)² = −9.",
          "A square root of −9 is 3i, so x − 2 = ±3i.",
          "The solutions are 2 + 3i and 2 − 3i."
        ],
        "id": "algebra2.3.4f1",
        "topic": [
          2,
          3
        ]
      },
      {
        "type": "numeric",
        "prompt": "Multiply (4 + 2i)(6 − i), using i² = −1. What is the real part?",
        "answer": 26,
        "hint": "Expand all four products and replace i² with −1 before collecting real and imaginary terms.",
        "steps": [
          "Expand all four products and replace i² with −1 before collecting real and imaginary terms.",
          "The real products are 4 × 6 and −2i² = 2."
        ],
        "id": "algebra2.2.fextra0.0.0",
        "topic": [
          2,
          3
        ]
      },
      {
        "type": "numeric",
        "prompt": "Multiply (4 + 2i)(6 − i), using i² = −1. What is the coefficient of i?",
        "answer": 8,
        "hint": "Expand all four products and replace i² with −1 before collecting real and imaginary terms.",
        "steps": [
          "Expand all four products and replace i² with −1 before collecting real and imaginary terms.",
          "The cross terms give −4i + 12i."
        ],
        "id": "algebra2.2.fextra0.0.1",
        "topic": [
          2,
          3
        ]
      },
      {
        "type": "numeric",
        "prompt": "Multiply (4 + 2i)(6 − i), using i² = −1. What is the real part of the complex conjugate of the product?",
        "answer": 26,
        "hint": "Expand all four products and replace i² with −1 before collecting real and imaginary terms.",
        "steps": [
          "Expand all four products and replace i² with −1 before collecting real and imaginary terms.",
          "Conjugation changes the sign of the imaginary part only."
        ],
        "id": "algebra2.2.fextra0.0.2",
        "topic": [
          2,
          3
        ]
      },
      {
        "type": "numeric",
        "prompt": "Multiply (6 + 2i)(8 − i), using i² = −1. What is the real part?",
        "answer": 50,
        "hint": "Expand all four products and replace i² with −1 before collecting real and imaginary terms.",
        "steps": [
          "Expand all four products and replace i² with −1 before collecting real and imaginary terms.",
          "The real products are 6 × 8 and −2i² = 2."
        ],
        "id": "algebra2.2.fextra0.1.0",
        "topic": [
          2,
          3
        ]
      },
      {
        "type": "numeric",
        "prompt": "Multiply (6 + 2i)(8 − i), using i² = −1. What is the coefficient of i?",
        "answer": 10,
        "hint": "Expand all four products and replace i² with −1 before collecting real and imaginary terms.",
        "steps": [
          "Expand all four products and replace i² with −1 before collecting real and imaginary terms.",
          "The cross terms give −6i + 16i."
        ],
        "id": "algebra2.2.fextra0.1.1",
        "topic": [
          2,
          3
        ]
      },
      {
        "type": "numeric",
        "prompt": "Multiply (6 + 2i)(8 − i), using i² = −1. What is the real part of the complex conjugate of the product?",
        "answer": 50,
        "hint": "Expand all four products and replace i² with −1 before collecting real and imaginary terms.",
        "steps": [
          "Expand all four products and replace i² with −1 before collecting real and imaginary terms.",
          "Conjugation changes the sign of the imaginary part only."
        ],
        "id": "algebra2.2.fextra0.1.2",
        "topic": [
          2,
          3
        ]
      },
      {
        "type": "choice",
        "prompt": "Which polynomial has both ends falling?",
        "options": [
          "x³ − 4",
          "−x³ + 2",
          "−3x⁴ + x",
          "3x⁴ − x"
        ],
        "answer": "−3x⁴ + x",
        "hint": "In a polynomial, the highest nonzero power determines degree.",
        "steps": [
          "In a polynomial, the highest nonzero power determines degree.",
          "An even degree and negative leading coefficient put both ends downward."
        ],
        "id": "algebra2.4.1f0",
        "topic": [
          3,
          0
        ]
      },
      {
        "type": "order",
        "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Describe the ends of p(x) = −2x⁵ + 7x² − 1.",
        "options": [
          "The leading term is −2x⁵.",
          "As x becomes large and positive, this term becomes very negative.",
          "As x becomes large and negative, the leading term becomes very positive. The left end rises and the right falls."
        ],
        "answer": [
          "The leading term is −2x⁵.",
          "As x becomes large and positive, this term becomes very negative.",
          "As x becomes large and negative, the leading term becomes very positive. The left end rises and the right falls."
        ],
        "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
        "steps": [
          "The leading term is −2x⁵.",
          "As x becomes large and positive, this term becomes very negative.",
          "As x becomes large and negative, the leading term becomes very positive. The left end rises and the right falls."
        ],
        "id": "algebra2.4.1f1",
        "topic": [
          3,
          0
        ]
      },
      {
        "type": "choice",
        "prompt": "What is the leading coefficient of (2x − 1)(3x² + x − 4)?",
        "options": [
          "5",
          "2",
          "6",
          "3"
        ],
        "answer": "6",
        "hint": "In a polynomial, the highest nonzero power determines degree.",
        "steps": [
          "In a polynomial, the highest nonzero power determines degree.",
          "The leading terms multiply to 6x³."
        ],
        "id": "algebra2.4.1f2",
        "topic": [
          3,
          0
        ]
      },
      {
        "type": "choice",
        "prompt": "Which value is a zero of x³ − 4x² + x + 6?",
        "options": [
          "2",
          "0",
          "1",
          "4"
        ],
        "answer": "2",
        "hint": "In a polynomial, the highest nonzero power determines degree.",
        "steps": [
          "In a polynomial, the highest nonzero power determines degree.",
          "At x = 2 the terms sum to 8 − 16 + 2 + 6 = 0."
        ],
        "id": "algebra2.4.1f3",
        "topic": [
          3,
          0
        ]
      },
      {
        "type": "choice",
        "prompt": "What is the quotient of (x² − 9) divided by x + 3?",
        "options": [
          "x + 3",
          "x − 9",
          "x² − 3",
          "x − 3"
        ],
        "answer": "x − 3",
        "hint": "In a polynomial, the highest nonzero power determines degree.",
        "steps": [
          "In a polynomial, the highest nonzero power determines degree.",
          "x² − 9 equals (x + 3)(x − 3)."
        ],
        "id": "algebra2.4.1f4",
        "topic": [
          3,
          0
        ]
      },
      {
        "type": "choice",
        "prompt": "Which expression factors x³ − 8?",
        "options": [
          "(x − 2)(x² + 2x + 4)",
          "(x − 2)³",
          "(x + 2)(x² − 4)",
          "(x − 2)(x² − 2x + 4)"
        ],
        "answer": "(x − 2)(x² + 2x + 4)",
        "hint": "Start by removing a common factor.",
        "steps": [
          "Start by removing a common factor.",
          "Use the difference of cubes with a = x and b = 2."
        ],
        "id": "algebra2.4.2f0",
        "topic": [
          3,
          1
        ]
      },
      {
        "type": "order",
        "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Factor x³ + 2x² − 9x − 18 fully.",
        "options": [
          "Group the first and last pairs as x²(x + 2) − 9(x + 2).",
          "Factor the shared binomial to get (x + 2)(x² − 9).",
          "Use difference of squares to obtain (x + 2)(x − 3)(x + 3)."
        ],
        "answer": [
          "Group the first and last pairs as x²(x + 2) − 9(x + 2).",
          "Factor the shared binomial to get (x + 2)(x² − 9).",
          "Use difference of squares to obtain (x + 2)(x − 3)(x + 3)."
        ],
        "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
        "steps": [
          "Group the first and last pairs as x²(x + 2) − 9(x + 2).",
          "Factor the shared binomial to get (x + 2)(x² − 9).",
          "Use difference of squares to obtain (x + 2)(x − 3)(x + 3)."
        ],
        "id": "algebra2.4.2f1",
        "topic": [
          3,
          1
        ]
      },
      {
        "type": "choice",
        "prompt": "How does the graph of (x − 2)⁴(x + 1) behave at x = 2?",
        "options": [
          "Crosses downward",
          "Touches without crossing",
          "Has a vertical asymptote",
          "Has a hole"
        ],
        "answer": "Touches without crossing",
        "hint": "Start by removing a common factor.",
        "steps": [
          "Start by removing a common factor.",
          "The zero has even multiplicity."
        ],
        "id": "algebra2.4.2f4",
        "topic": [
          3,
          1
        ]
      },
      {
        "type": "choice",
        "prompt": "What is the remainder when x³ + x − 1 is divided by x − 2?",
        "options": [
          "3",
          "5",
          "7",
          "9"
        ],
        "answer": "9",
        "hint": "Dividing p(x) by x − r gives a constant remainder equal to p(r).",
        "steps": [
          "Dividing p(x) by x − r gives a constant remainder equal to p(r).",
          "Evaluate p(2) = 8 + 2 − 1 = 9."
        ],
        "id": "algebra2.4.3f0",
        "topic": [
          3,
          2
        ]
      },
      {
        "type": "order",
        "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Divide x³ − 3x + 2 by x − 1.",
        "options": [
          "List all coefficients, including the missing x² term: 1, 0, −3, 2.",
          "Bring down 1. Multiply by 1 and add repeatedly to get 1, 1, −2, 0.",
          "The quotient is x² + x − 2 and remainder zero."
        ],
        "answer": [
          "List all coefficients, including the missing x² term: 1, 0, −3, 2.",
          "Bring down 1. Multiply by 1 and add repeatedly to get 1, 1, −2, 0.",
          "The quotient is x² + x − 2 and remainder zero."
        ],
        "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
        "steps": [
          "List all coefficients, including the missing x² term: 1, 0, −3, 2.",
          "Bring down 1. Multiply by 1 and add repeatedly to get 1, 1, −2, 0.",
          "The quotient is x² + x − 2 and remainder zero."
        ],
        "id": "algebra2.4.3f1",
        "topic": [
          3,
          2
        ]
      },
      {
        "type": "choice",
        "prompt": "Which number can the rational-root theorem rule out for 2x³ + x − 5?",
        "options": [
          "−5",
          "1/2",
          "1/3",
          "5/2"
        ],
        "answer": "1/3",
        "hint": "Dividing p(x) by x − r gives a constant remainder equal to p(r).",
        "steps": [
          "Dividing p(x) by x − r gives a constant remainder equal to p(r).",
          "A reduced denominator must divide 2. Three does not divide 2."
        ],
        "id": "algebra2.4.3f4",
        "topic": [
          3,
          2
        ]
      },
      {
        "type": "choice",
        "prompt": "What is the least degree of a polynomial with a double root at 0 and a triple root at 4?",
        "options": [
          "2",
          "5",
          "6",
          "12"
        ],
        "answer": "5",
        "hint": "A factor (x − r)ᵐ contributes a root r of multiplicity m.",
        "steps": [
          "A factor (x − r)ᵐ contributes a root r of multiplicity m.",
          "Count the required factors: 2 + 3 = 5."
        ],
        "id": "algebra2.4.4f0",
        "topic": [
          3,
          3
        ]
      },
      {
        "type": "order",
        "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Describe the real zeros of f(x) = (x + 2)²(x − 1)³.",
        "options": [
          "The factor (x + 2)² gives x = −2 with multiplicity 2. The graph touches the axis there.",
          "The factor (x − 1)³ gives x = 1 with multiplicity 3. The graph crosses there.",
          "The multiplicities add to 5, the degree of f."
        ],
        "answer": [
          "The factor (x + 2)² gives x = −2 with multiplicity 2. The graph touches the axis there.",
          "The factor (x − 1)³ gives x = 1 with multiplicity 3. The graph crosses there.",
          "The multiplicities add to 5, the degree of f."
        ],
        "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
        "steps": [
          "The factor (x + 2)² gives x = −2 with multiplicity 2. The graph touches the axis there.",
          "The factor (x − 1)³ gives x = 1 with multiplicity 3. The graph crosses there.",
          "The multiplicities add to 5, the degree of f."
        ],
        "id": "algebra2.4.4f1",
        "topic": [
          3,
          3
        ]
      },
      {
        "type": "numeric",
        "prompt": "Let P(x) = x³ − 4x + 6. Use the remainder theorem. What is the remainder on division by x?",
        "answer": 6,
        "hint": "Dividing P(x) by x − c leaves remainder P(c).",
        "steps": [
          "Dividing P(x) by x − c leaves remainder P(c).",
          "Set c = 0, leaving the constant term 6."
        ],
        "id": "algebra2.3.fextra0.0.0",
        "topic": [
          3,
          2
        ]
      },
      {
        "type": "numeric",
        "prompt": "Let P(x) = x³ − 4x + 6. Use the remainder theorem. What is the remainder on division by x − 1?",
        "answer": 3,
        "hint": "Dividing P(x) by x − c leaves remainder P(c).",
        "steps": [
          "Dividing P(x) by x − c leaves remainder P(c).",
          "The value is 1 − 4 + 6 = 3."
        ],
        "id": "algebra2.3.fextra0.0.1",
        "topic": [
          3,
          2
        ]
      },
      {
        "type": "numeric",
        "prompt": "Let P(x) = x³ − 4x + 6. Use the remainder theorem. What is the remainder on division by x + 1?",
        "answer": 9,
        "hint": "Dividing P(x) by x − c leaves remainder P(c).",
        "steps": [
          "Dividing P(x) by x − c leaves remainder P(c).",
          "Use c = −1 to get −1 + 4 + 6."
        ],
        "id": "algebra2.3.fextra0.0.2",
        "topic": [
          3,
          2
        ]
      },
      {
        "type": "numeric",
        "prompt": "Let P(x) = x³ − 6x + 8. Use the remainder theorem. What is the remainder on division by x?",
        "answer": 8,
        "hint": "Dividing P(x) by x − c leaves remainder P(c).",
        "steps": [
          "Dividing P(x) by x − c leaves remainder P(c).",
          "Set c = 0, leaving the constant term 8."
        ],
        "id": "algebra2.3.fextra0.1.0",
        "topic": [
          3,
          2
        ]
      },
      {
        "type": "numeric",
        "prompt": "Let P(x) = x³ − 6x + 8. Use the remainder theorem. What is the remainder on division by x − 1?",
        "answer": 3,
        "hint": "Dividing P(x) by x − c leaves remainder P(c).",
        "steps": [
          "Dividing P(x) by x − c leaves remainder P(c).",
          "The value is 1 − 6 + 8 = 3."
        ],
        "id": "algebra2.3.fextra0.1.1",
        "topic": [
          3,
          2
        ]
      },
      {
        "type": "numeric",
        "prompt": "Let P(x) = x³ − 6x + 8. Use the remainder theorem. What is the remainder on division by x + 1?",
        "answer": 13,
        "hint": "Dividing P(x) by x − c leaves remainder P(c).",
        "steps": [
          "Dividing P(x) by x − c leaves remainder P(c).",
          "Use c = −1 to get −1 + 6 + 8."
        ],
        "id": "algebra2.3.fextra0.1.2",
        "topic": [
          3,
          2
        ]
      },
      {
        "type": "choice",
        "prompt": "Which input must be excluded from (x² − 16)/(x − 4)?",
        "options": [
          "−4",
          "0",
          "4",
          "16"
        ],
        "answer": "4",
        "hint": "A rational expression is a quotient of polynomials.",
        "steps": [
          "A rational expression is a quotient of polynomials.",
          "At x = 4 the original denominator vanishes."
        ],
        "id": "algebra2.5.1f0",
        "topic": [
          4,
          0
        ]
      },
      {
        "type": "order",
        "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Simplify (x² − 4)/(x² + x − 6).",
        "options": [
          "Factor to get (x − 2)(x + 2) divided by (x − 2)(x + 3).",
          "The original expression excludes x = 2 and x = −3.",
          "Cancel x − 2 to get (x + 2)/(x + 3), retaining both exclusions."
        ],
        "answer": [
          "Factor to get (x − 2)(x + 2) divided by (x − 2)(x + 3).",
          "The original expression excludes x = 2 and x = −3.",
          "Cancel x − 2 to get (x + 2)/(x + 3), retaining both exclusions."
        ],
        "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
        "steps": [
          "Factor to get (x − 2)(x + 2) divided by (x − 2)(x + 3).",
          "The original expression excludes x = 2 and x = −3.",
          "Cancel x − 2 to get (x + 2)/(x + 3), retaining both exclusions."
        ],
        "id": "algebra2.5.1f1",
        "topic": [
          4,
          0
        ]
      },
      {
        "type": "choice",
        "prompt": "Which two values are excluded from 5/(x² − 25)?",
        "options": [
          "0 and 5",
          "−5 and 5",
          "−25 and 25",
          "0 and 25"
        ],
        "answer": "−5 and 5",
        "hint": "A rational expression is a quotient of polynomials.",
        "steps": [
          "A rational expression is a quotient of polynomials.",
          "The denominator factors as (x − 5)(x + 5)."
        ],
        "id": "algebra2.5.1f2",
        "topic": [
          4,
          0
        ]
      },
      {
        "type": "choice",
        "prompt": "Solve 8/(x − 1) = 2.",
        "options": [
          "3",
          "4",
          "5",
          "6"
        ],
        "answer": "5",
        "hint": "A rational expression is a quotient of polynomials.",
        "steps": [
          "A rational expression is a quotient of polynomials.",
          "8 = 2(x − 1) gives x − 1 = 4."
        ],
        "id": "algebra2.5.1f3",
        "topic": [
          4,
          0
        ]
      },
      {
        "type": "choice",
        "prompt": "What is the horizontal asymptote of (3x + 4)/(2x − 1)?",
        "options": [
          "y = 0",
          "y = 2/3",
          "y = −4",
          "y = 3/2"
        ],
        "answer": "y = 3/2",
        "hint": "A rational expression is a quotient of polynomials.",
        "steps": [
          "A rational expression is a quotient of polynomials.",
          "The leading-term ratio is 3x/(2x) = 3/2."
        ],
        "id": "algebra2.5.1f4",
        "topic": [
          4,
          0
        ]
      },
      {
        "type": "choice",
        "prompt": "What is 1/x + 1/(2x) for x ≠ 0?",
        "options": [
          "1/(3x)",
          "3/(2x)",
          "2/(3x)",
          "2/x"
        ],
        "answer": "3/(2x)",
        "hint": "To add fractions, rewrite them with a common denominator.",
        "steps": [
          "To add fractions, rewrite them with a common denominator.",
          "Use 2/(2x) + 1/(2x) = 3/(2x)."
        ],
        "id": "algebra2.5.2f0",
        "topic": [
          4,
          1
        ]
      },
      {
        "type": "order",
        "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Solve 2/x + 1/3 = 1, with x nonzero.",
        "options": [
          "The common denominator is 3x.",
          "Multiply every term by 3x to obtain 6 + x = 3x.",
          "Solve x = 3 and check 2/3 + 1/3 = 1."
        ],
        "answer": [
          "The common denominator is 3x.",
          "Multiply every term by 3x to obtain 6 + x = 3x.",
          "Solve x = 3 and check 2/3 + 1/3 = 1."
        ],
        "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
        "steps": [
          "The common denominator is 3x.",
          "Multiply every term by 3x to obtain 6 + x = 3x.",
          "Solve x = 3 and check 2/3 + 1/3 = 1."
        ],
        "id": "algebra2.5.2f1",
        "topic": [
          4,
          1
        ]
      },
      {
        "type": "choice",
        "prompt": "Where is the hole in y = (x² − 1)/(x − 1)?",
        "options": [
          "(1, 2)",
          "(1, 0)",
          "(−1, 2)",
          "(0, 1)"
        ],
        "answer": "(1, 2)",
        "hint": "To add fractions, rewrite them with a common denominator.",
        "steps": [
          "To add fractions, rewrite them with a common denominator.",
          "The reduced rule x + 1 would output 2 at the excluded input 1."
        ],
        "id": "algebra2.5.2f4",
        "topic": [
          4,
          1
        ]
      },
      {
        "type": "choice",
        "prompt": "For f(x) = 4/(x − 3) + 2, what are the asymptotes?",
        "options": [
          "x = −3, y = 2",
          "x = 3, y = −2",
          "x = 2, y = 3",
          "x = 3, y = 2"
        ],
        "answer": "x = 3, y = 2",
        "hint": "An input canceled out completely from the denominator usually leaves a hole in the graph.",
        "steps": [
          "An input canceled out completely from the denominator usually leaves a hole in the graph.",
          "The denominator vanishes at 3 and the fraction tends to zero for large |x|."
        ],
        "id": "algebra2.5.3f0",
        "topic": [
          4,
          2
        ]
      },
      {
        "type": "order",
        "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Analyze f(x) = (2x² − 2x)/(x² − 1).",
        "options": [
          "Reduce to 2x/(x + 1) after canceling x − 1, while excluding ±1.",
          "The hole is at (1, 1) and the vertical asymptote is x = −1.",
          "The numerator and denominator have equal degree, giving horizontal asymptote y = 2."
        ],
        "answer": [
          "Reduce to 2x/(x + 1) after canceling x − 1, while excluding ±1.",
          "The hole is at (1, 1) and the vertical asymptote is x = −1.",
          "The numerator and denominator have equal degree, giving horizontal asymptote y = 2."
        ],
        "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
        "steps": [
          "Reduce to 2x/(x + 1) after canceling x − 1, while excluding ±1.",
          "The hole is at (1, 1) and the vertical asymptote is x = −1.",
          "The numerator and denominator have equal degree, giving horizontal asymptote y = 2."
        ],
        "id": "algebra2.5.3f1",
        "topic": [
          4,
          2
        ]
      },
      {
        "type": "choice",
        "prompt": "For a fixed 240-mile trip, what is the time if speed increases from 40 to 60 mph?",
        "options": [
          "6 hours",
          "4 hours",
          "8 hours",
          "3 hours"
        ],
        "answer": "4 hours",
        "hint": "An input canceled out completely from the denominator usually leaves a hole in the graph.",
        "steps": [
          "An input canceled out completely from the denominator usually leaves a hole in the graph.",
          "Time equals distance divided by speed, so 240/60 = 4 hours."
        ],
        "id": "algebra2.5.3f4",
        "topic": [
          4,
          2
        ]
      },
      {
        "type": "choice",
        "prompt": "y varies inversely with x and y = 8 when x = 3. Find y when x = 12.",
        "options": [
          "2",
          "4",
          "24",
          "32"
        ],
        "answer": "2",
        "hint": "When a product stays constant, one variable varies inversely with the other: y = k/x.",
        "steps": [
          "When a product stays constant, one variable varies inversely with the other: y = k/x.",
          "The product xy stays 24, so y = 24/12 = 2."
        ],
        "id": "algebra2.5.4f0",
        "topic": [
          4,
          3
        ]
      },
      {
        "type": "order",
        "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Two printers finish a batch alone in 6 and 3 minutes. How long together at constant rates?",
        "options": [
          "Their rates are 1/6 and 1/3 batch per minute.",
          "Together they print 1/2 batch per minute.",
          "One batch takes 1 ÷ (1/2) = 2 minutes."
        ],
        "answer": [
          "Their rates are 1/6 and 1/3 batch per minute.",
          "Together they print 1/2 batch per minute.",
          "One batch takes 1 ÷ (1/2) = 2 minutes."
        ],
        "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
        "steps": [
          "Their rates are 1/6 and 1/3 batch per minute.",
          "Together they print 1/2 batch per minute.",
          "One batch takes 1 ÷ (1/2) = 2 minutes."
        ],
        "id": "algebra2.5.4f1",
        "topic": [
          4,
          3
        ]
      },
      {
        "type": "numeric",
        "prompt": "Let f(x) = 6/(x − 4) + 6. What is the vertical asymptote’s x-coordinate?",
        "answer": 4,
        "hint": "The denominator shows where the function is undefined. Its fractional part approaches zero far from that input.",
        "steps": [
          "The denominator shows where the function is undefined. Its fractional part approaches zero far from that input.",
          "The denominator vanishes at 4 while its numerator is 6."
        ],
        "id": "algebra2.4.fextra0.0.0",
        "topic": [
          4,
          2
        ]
      },
      {
        "type": "numeric",
        "prompt": "Let f(x) = 6/(x − 4) + 6. What is the horizontal asymptote’s y-coordinate?",
        "answer": 6,
        "hint": "The denominator shows where the function is undefined. Its fractional part approaches zero far from that input.",
        "steps": [
          "The denominator shows where the function is undefined. Its fractional part approaches zero far from that input.",
          "The fraction approaches zero as the magnitude of x grows, leaving 6."
        ],
        "id": "algebra2.4.fextra0.0.1",
        "topic": [
          4,
          2
        ]
      },
      {
        "type": "numeric",
        "prompt": "Let f(x) = 6/(x − 4) + 6. What is f(6)?",
        "answer": 9,
        "hint": "The denominator shows where the function is undefined. Its fractional part approaches zero far from that input.",
        "steps": [
          "The denominator shows where the function is undefined. Its fractional part approaches zero far from that input.",
          "The denominator is 2, so add 3 to 6."
        ],
        "id": "algebra2.4.fextra0.0.2",
        "topic": [
          4,
          2
        ]
      },
      {
        "type": "numeric",
        "prompt": "Let f(x) = 6/(x − 6) + 8. What is the vertical asymptote’s x-coordinate?",
        "answer": 6,
        "hint": "The denominator shows where the function is undefined. Its fractional part approaches zero far from that input.",
        "steps": [
          "The denominator shows where the function is undefined. Its fractional part approaches zero far from that input.",
          "The denominator vanishes at 6 while its numerator is 6."
        ],
        "id": "algebra2.4.fextra0.1.0",
        "topic": [
          4,
          2
        ]
      },
      {
        "type": "numeric",
        "prompt": "Let f(x) = 6/(x − 6) + 8. What is the horizontal asymptote’s y-coordinate?",
        "answer": 8,
        "hint": "The denominator shows where the function is undefined. Its fractional part approaches zero far from that input.",
        "steps": [
          "The denominator shows where the function is undefined. Its fractional part approaches zero far from that input.",
          "The fraction approaches zero as the magnitude of x grows, leaving 8."
        ],
        "id": "algebra2.4.fextra0.1.1",
        "topic": [
          4,
          2
        ]
      },
      {
        "type": "numeric",
        "prompt": "Let f(x) = 6/(x − 6) + 8. What is f(8)?",
        "answer": 11,
        "hint": "The denominator shows where the function is undefined. Its fractional part approaches zero far from that input.",
        "steps": [
          "The denominator shows where the function is undefined. Its fractional part approaches zero far from that input.",
          "The denominator is 2, so add 3 to 8."
        ],
        "id": "algebra2.4.fextra0.1.2",
        "topic": [
          4,
          2
        ]
      },
      {
        "type": "choice",
        "prompt": "What is 16 raised to the power 3/4?",
        "options": [
          "4",
          "8",
          "12",
          "64"
        ],
        "answer": "8",
        "hint": "For a positive base, a power aᵐ⁄ⁿ means take the nth root and raise it to power m.",
        "steps": [
          "For a positive base, a power aᵐ⁄ⁿ means take the nth root and raise it to power m.",
          "The fourth root of 16 is 2 and 2³ = 8."
        ],
        "id": "algebra2.6.1f0",
        "topic": [
          5,
          0
        ]
      },
      {
        "type": "order",
        "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Evaluate 27 raised to the power −2/3.",
        "options": [
          "Take the cube root of 27 to get 3.",
          "Square to get 9.",
          "The negative exponent takes the reciprocal, giving 1/9."
        ],
        "answer": [
          "Take the cube root of 27 to get 3.",
          "Square to get 9.",
          "The negative exponent takes the reciprocal, giving 1/9."
        ],
        "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
        "steps": [
          "Take the cube root of 27 to get 3.",
          "Square to get 9.",
          "The negative exponent takes the reciprocal, giving 1/9."
        ],
        "id": "algebra2.6.1f1",
        "topic": [
          5,
          0
        ]
      },
      {
        "type": "choice",
        "prompt": "What is the real cube root of −125?",
        "options": [
          "5",
          "−5",
          "−25",
          "No real value"
        ],
        "answer": "−5",
        "hint": "For a positive base, a power aᵐ⁄ⁿ means take the nth root and raise it to power m.",
        "steps": [
          "For a positive base, a power aᵐ⁄ⁿ means take the nth root and raise it to power m.",
          "(−5)³ = −125."
        ],
        "id": "algebra2.6.1f2",
        "topic": [
          5,
          0
        ]
      },
      {
        "type": "choice",
        "prompt": "Simplify 3√12 + √27.",
        "options": [
          "6√3",
          "4√39",
          "9√3",
          "15√3"
        ],
        "answer": "9√3",
        "hint": "For a positive base, a power aᵐ⁄ⁿ means take the nth root and raise it to power m.",
        "steps": [
          "For a positive base, a power aᵐ⁄ⁿ means take the nth root and raise it to power m.",
          "3√12 = 6√3 and √27 = 3√3."
        ],
        "id": "algebra2.6.1f3",
        "topic": [
          5,
          0
        ]
      },
      {
        "type": "choice",
        "prompt": "What is the domain of √(4 − x)?",
        "options": [
          "x ≤ 4",
          "x ≥ 4",
          "x < 0",
          "All real x"
        ],
        "answer": "x ≤ 4",
        "hint": "For a positive base, a power aᵐ⁄ⁿ means take the nth root and raise it to power m.",
        "steps": [
          "For a positive base, a power aᵐ⁄ⁿ means take the nth root and raise it to power m.",
          "The condition 4 − x ≥ 0 is equivalent to x ≤ 4."
        ],
        "id": "algebra2.6.1f4",
        "topic": [
          5,
          0
        ]
      },
      {
        "type": "choice",
        "prompt": "What is √(49x²) for all real x?",
        "options": [
          "49x",
          "7x",
          "7|x|",
          "49|x|"
        ],
        "answer": "7|x|",
        "hint": "Extract perfect-power factors from a radical.",
        "steps": [
          "Extract perfect-power factors from a radical.",
          "The principal square root equals 7 times the nonnegative magnitude of x."
        ],
        "id": "algebra2.6.2f0",
        "topic": [
          5,
          1
        ]
      },
      {
        "type": "order",
        "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Simplify √72 − √8.",
        "options": [
          "Write 72 = 36 × 2 and 8 = 4 × 2.",
          "Take the square roots of the perfect squares to get 6√2 − 2√2.",
          "Combine the coefficients to obtain 4√2."
        ],
        "answer": [
          "Write 72 = 36 × 2 and 8 = 4 × 2.",
          "Take the square roots of the perfect squares to get 6√2 − 2√2.",
          "Combine the coefficients to obtain 4√2."
        ],
        "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
        "steps": [
          "Write 72 = 36 × 2 and 8 = 4 × 2.",
          "Take the square roots of the perfect squares to get 6√2 − 2√2.",
          "Combine the coefficients to obtain 4√2."
        ],
        "id": "algebra2.6.2f1",
        "topic": [
          5,
          1
        ]
      },
      {
        "type": "choice",
        "prompt": "Solve √(2x + 1) = 5.",
        "options": [
          "13",
          "10",
          "24",
          "12"
        ],
        "answer": "12",
        "hint": "Extract perfect-power factors from a radical.",
        "steps": [
          "Extract perfect-power factors from a radical.",
          "2x + 1 = 25 gives x = 12, which checks."
        ],
        "id": "algebra2.6.2f4",
        "topic": [
          5,
          1
        ]
      },
      {
        "type": "choice",
        "prompt": "Which value satisfies √(x + 2) = x?",
        "options": [
          "−2",
          "−1",
          "1",
          "2"
        ],
        "answer": "2",
        "hint": "Isolate an even root before raising both sides to an even power.",
        "steps": [
          "Isolate an even root before raising both sides to an even power.",
          "√4 = 2. The other squared-equation candidate, −1, fails the sign check."
        ],
        "id": "algebra2.6.3f0",
        "topic": [
          5,
          2
        ]
      },
      {
        "type": "order",
        "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Solve √(x + 6) = x.",
        "options": [
          "The right side must be nonnegative. Squaring gives x + 6 = x².",
          "Factor x² − x − 6 as (x − 3)(x + 2), giving 3 and −2.",
          "Only 3 satisfies the original equation, since √9 = 3."
        ],
        "answer": [
          "The right side must be nonnegative. Squaring gives x + 6 = x².",
          "Factor x² − x − 6 as (x − 3)(x + 2), giving 3 and −2.",
          "Only 3 satisfies the original equation, since √9 = 3."
        ],
        "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
        "steps": [
          "The right side must be nonnegative. Squaring gives x + 6 = x².",
          "Factor x² − x − 6 as (x − 3)(x + 2), giving 3 and −2.",
          "Only 3 satisfies the original equation, since √9 = 3."
        ],
        "id": "algebra2.6.3f1",
        "topic": [
          5,
          2
        ]
      },
      {
        "type": "choice",
        "prompt": "For positive x, simplify x raised to 1/2 times x raised to 1/3.",
        "options": [
          "x raised to 1/6",
          "x raised to 5/6",
          "x raised to 2/5",
          "x raised to 3/2"
        ],
        "answer": "x raised to 5/6",
        "hint": "Isolate an even root before raising both sides to an even power.",
        "steps": [
          "Isolate an even root before raising both sides to an even power.",
          "Add exponents of the common base: 1/2 + 1/3 = 5/6."
        ],
        "id": "algebra2.6.3f4",
        "topic": [
          5,
          2
        ]
      },
      {
        "type": "choice",
        "prompt": "What is the inverse of f(x) = x³ + 5 on all real numbers?",
        "options": [
          "∛(x − 5)",
          "∛x + 5",
          "(x − 5)³",
          "∛(x + 5)"
        ],
        "answer": "∛(x − 5)",
        "hint": "A square function must have a restricted domain to have an inverse function.",
        "steps": [
          "A square function must have a restricted domain to have an inverse function.",
          "Undo addition by subtracting 5, then undo the cube by taking a cube root."
        ],
        "id": "algebra2.6.4f0",
        "topic": [
          5,
          3
        ]
      },
      {
        "type": "order",
        "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Find the inverse of f(x) = (x − 2)² + 3 on x ≥ 2.",
        "options": [
          "Set y − 3 = (x − 2)².",
          "Because x − 2 ≥ 0, take the principal root: x − 2 = √(y − 3).",
          "The inverse is f⁻¹(x) = 2 + √(x − 3), defined for x ≥ 3."
        ],
        "answer": [
          "Set y − 3 = (x − 2)².",
          "Because x − 2 ≥ 0, take the principal root: x − 2 = √(y − 3).",
          "The inverse is f⁻¹(x) = 2 + √(x − 3), defined for x ≥ 3."
        ],
        "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
        "steps": [
          "Set y − 3 = (x − 2)².",
          "Because x − 2 ≥ 0, take the principal root: x − 2 = √(y − 3).",
          "The inverse is f⁻¹(x) = 2 + √(x − 3), defined for x ≥ 3."
        ],
        "id": "algebra2.6.4f1",
        "topic": [
          5,
          3
        ]
      },
      {
        "type": "choice",
        "prompt": "Solve √(x + 12) = x over the real numbers. Does a negative value of x satisfy the original equation?",
        "answer": "No",
        "hint": "The square root on the left is nonnegative, so any solution must have x ≥ 0. Check candidates after squaring.",
        "steps": [
          "The square root on the left is nonnegative, so any solution must have x ≥ 0. Check candidates after squaring.",
          "The right side would be negative, while the square root cannot be negative."
        ],
        "options": [
          "No",
          "Yes"
        ],
        "id": "algebra2.5.fextra0.0.0",
        "topic": [
          5,
          2
        ]
      },
      {
        "type": "numeric",
        "prompt": "Solve √(x + 12) = x over the real numbers. What is the positive solution?",
        "answer": 4,
        "hint": "The square root on the left is nonnegative, so any solution must have x ≥ 0. Check candidates after squaring.",
        "steps": [
          "The square root on the left is nonnegative, so any solution must have x ≥ 0. Check candidates after squaring.",
          "Squaring gives x² − x − 12 = (x − 4)(x + 3). The nonnegative root checks."
        ],
        "id": "algebra2.5.fextra0.0.1",
        "topic": [
          5,
          2
        ]
      },
      {
        "type": "numeric",
        "prompt": "Solve √(x + 12) = x over the real numbers. What candidate from the squared equation must be rejected?",
        "answer": -3,
        "hint": "The square root on the left is nonnegative, so any solution must have x ≥ 0. Check candidates after squaring.",
        "steps": [
          "The square root on the left is nonnegative, so any solution must have x ≥ 0. Check candidates after squaring.",
          "The second factor gives a negative root, which fails the original equation."
        ],
        "id": "algebra2.5.fextra0.0.2",
        "topic": [
          5,
          2
        ]
      },
      {
        "type": "choice",
        "prompt": "Solve √(x + 30) = x over the real numbers. Does a negative value of x satisfy the original equation?",
        "answer": "No",
        "hint": "The square root on the left is nonnegative, so any solution must have x ≥ 0. Check candidates after squaring.",
        "steps": [
          "The square root on the left is nonnegative, so any solution must have x ≥ 0. Check candidates after squaring.",
          "The right side would be negative, while the square root cannot be negative."
        ],
        "options": [
          "No",
          "Yes"
        ],
        "id": "algebra2.5.fextra0.1.0",
        "topic": [
          5,
          2
        ]
      },
      {
        "type": "numeric",
        "prompt": "Solve √(x + 30) = x over the real numbers. What is the positive solution?",
        "answer": 6,
        "hint": "The square root on the left is nonnegative, so any solution must have x ≥ 0. Check candidates after squaring.",
        "steps": [
          "The square root on the left is nonnegative, so any solution must have x ≥ 0. Check candidates after squaring.",
          "Squaring gives x² − x − 30 = (x − 6)(x + 5). The nonnegative root checks."
        ],
        "id": "algebra2.5.fextra0.1.1",
        "topic": [
          5,
          2
        ]
      },
      {
        "type": "numeric",
        "prompt": "Solve √(x + 30) = x over the real numbers. What candidate from the squared equation must be rejected?",
        "answer": -5,
        "hint": "The square root on the left is nonnegative, so any solution must have x ≥ 0. Check candidates after squaring.",
        "steps": [
          "The square root on the left is nonnegative, so any solution must have x ≥ 0. Check candidates after squaring.",
          "The second factor gives a negative root, which fails the original equation."
        ],
        "id": "algebra2.5.fextra0.1.2",
        "topic": [
          5,
          2
        ]
      },
      {
        "type": "choice",
        "prompt": "Which factor represents a 7% increase per period?",
        "options": [
          "0.07",
          "0.93",
          "1.07",
          "7"
        ],
        "answer": "1.07",
        "hint": "An exponential model y = a·bˣ repeats a constant factor b over each unit interval.",
        "steps": [
          "An exponential model y = a·bˣ repeats a constant factor b over each unit interval.",
          "The new amount is 100% + 7% = 107% of the old one."
        ],
        "id": "algebra2.7.1f0",
        "topic": [
          6,
          0
        ]
      },
      {
        "type": "order",
        "prompt": "Rebuild the worked solution in the sequence shown in your lesson. A $1,200 device loses 15% of its value each year. Model its value after two years.",
        "options": [
          "The yearly retention factor is 1 − 0.15 = 0.85.",
          "The model is V(t) = 1200(0.85)ᵗ.",
          "At t = 2, V = 1200(0.7225) = 867 dollars."
        ],
        "answer": [
          "The yearly retention factor is 1 − 0.15 = 0.85.",
          "The model is V(t) = 1200(0.85)ᵗ.",
          "At t = 2, V = 1200(0.7225) = 867 dollars."
        ],
        "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
        "steps": [
          "The yearly retention factor is 1 − 0.15 = 0.85.",
          "The model is V(t) = 1200(0.85)ᵗ.",
          "At t = 2, V = 1200(0.7225) = 867 dollars."
        ],
        "id": "algebra2.7.1f1",
        "topic": [
          6,
          0
        ]
      },
      {
        "type": "choice",
        "prompt": "A quantity halves every 3 hours. What fraction remains after 9 hours?",
        "options": [
          "1/3",
          "1/6",
          "1/8",
          "1/9"
        ],
        "answer": "1/8",
        "hint": "An exponential model y = a·bˣ repeats a constant factor b over each unit interval.",
        "steps": [
          "An exponential model y = a·bˣ repeats a constant factor b over each unit interval.",
          "Three half-lives give (1/2)³ = 1/8."
        ],
        "id": "algebra2.7.1f2",
        "topic": [
          6,
          0
        ]
      },
      {
        "type": "choice",
        "prompt": "What is log₁₀(1000)?",
        "options": [
          "3",
          "10",
          "100",
          "1/3"
        ],
        "answer": "3",
        "hint": "An exponential model y = a·bˣ repeats a constant factor b over each unit interval.",
        "steps": [
          "An exponential model y = a·bˣ repeats a constant factor b over each unit interval.",
          "10³ = 1000."
        ],
        "id": "algebra2.7.1f3",
        "topic": [
          6,
          0
        ]
      },
      {
        "type": "choice",
        "prompt": "Which equals ln(a/b) for positive a and b?",
        "options": [
          "ln(a)/ln(b)",
          "ln(a) + ln(b)",
          "ln(b) − ln(a)",
          "ln(a) − ln(b)"
        ],
        "answer": "ln(a) − ln(b)",
        "hint": "An exponential model y = a·bˣ repeats a constant factor b over each unit interval.",
        "steps": [
          "An exponential model y = a·bˣ repeats a constant factor b over each unit interval.",
          "The quotient rule subtracts the logarithm of the denominator."
        ],
        "id": "algebra2.7.1f4",
        "topic": [
          6,
          0
        ]
      },
      {
        "type": "choice",
        "prompt": "In five years of monthly compounding, how many periods occur?",
        "options": [
          "12",
          "17",
          "50",
          "60"
        ],
        "answer": "60",
        "hint": "For an annual nominal rate r compounded n times per year, each period multiplies the balance by 1 + r/n.",
        "steps": [
          "For an annual nominal rate r compounded n times per year, each period multiplies the balance by 1 + r/n.",
          "There are 12 × 5 = 60 months."
        ],
        "id": "algebra2.7.2f0",
        "topic": [
          6,
          1
        ]
      },
      {
        "type": "order",
        "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Invest $1,000 at 8% nominal interest compounded quarterly for one year.",
        "options": [
          "Each quarter earns 0.08/4 = 0.02 of the current balance.",
          "Four periods give A = 1000(1.02)⁴.",
          "Round the final amount to $1,082.43."
        ],
        "answer": [
          "Each quarter earns 0.08/4 = 0.02 of the current balance.",
          "Four periods give A = 1000(1.02)⁴.",
          "Round the final amount to $1,082.43."
        ],
        "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
        "steps": [
          "Each quarter earns 0.08/4 = 0.02 of the current balance.",
          "Four periods give A = 1000(1.02)⁴.",
          "Round the final amount to $1,082.43."
        ],
        "id": "algebra2.7.2f1",
        "topic": [
          6,
          1
        ]
      },
      {
        "type": "choice",
        "prompt": "A quantity increases from 80 to 92 in one period. What is its growth factor?",
        "options": [
          "0.15",
          "1.15",
          "1.12",
          "12"
        ],
        "answer": "1.15",
        "hint": "For an annual nominal rate r compounded n times per year, each period multiplies the balance by 1 + r/n.",
        "steps": [
          "For an annual nominal rate r compounded n times per year, each period multiplies the balance by 1 + r/n.",
          "Divide the new value by the old: 92/80 = 1.15."
        ],
        "id": "algebra2.7.2f4",
        "topic": [
          6,
          1
        ]
      },
      {
        "type": "choice",
        "prompt": "What is log₃(1/9)?",
        "options": [
          "−2",
          "−3",
          "2",
          "1/3"
        ],
        "answer": "−2",
        "hint": "The statement log base b of x equals y means bʸ = x, where b > 0, b ≠ 1, and x > 0.",
        "steps": [
          "The statement log base b of x equals y means bʸ = x, where b > 0, b ≠ 1, and x > 0.",
          "3⁻² = 1/9."
        ],
        "id": "algebra2.7.3f0",
        "topic": [
          6,
          2
        ]
      },
      {
        "type": "order",
        "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Solve log₂(x) + log₂(x − 2) = 3.",
        "options": [
          "Both arguments must be positive, so x > 2.",
          "Combine to get log₂(x(x − 2)) = 3, hence x(x − 2) = 8.",
          "Factor (x − 4)(x + 2) = 0 and retain x = 4."
        ],
        "answer": [
          "Both arguments must be positive, so x > 2.",
          "Combine to get log₂(x(x − 2)) = 3, hence x(x − 2) = 8.",
          "Factor (x − 4)(x + 2) = 0 and retain x = 4."
        ],
        "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
        "steps": [
          "Both arguments must be positive, so x > 2.",
          "Combine to get log₂(x(x − 2)) = 3, hence x(x − 2) = 8.",
          "Factor (x − 4)(x + 2) = 0 and retain x = 4."
        ],
        "id": "algebra2.7.3f1",
        "topic": [
          6,
          2
        ]
      },
      {
        "type": "choice",
        "prompt": "Which expression solves 3ᵗ = 20?",
        "options": [
          "ln(3)/ln(20)",
          "ln(60)",
          "ln(20)/ln(3)",
          "20/3"
        ],
        "answer": "ln(20)/ln(3)",
        "hint": "The statement log base b of x equals y means bʸ = x, where b > 0, b ≠ 1, and x > 0.",
        "steps": [
          "The statement log base b of x equals y means bʸ = x, where b > 0, b ≠ 1, and x > 0.",
          "Taking logs gives t ln(3) = ln(20)."
        ],
        "id": "algebra2.7.3f4",
        "topic": [
          6,
          2
        ]
      },
      {
        "type": "choice",
        "prompt": "Solve 5·2ˣ = 80.",
        "options": [
          "3",
          "4",
          "5",
          "16"
        ],
        "answer": "4",
        "hint": "Use a common base when possible.",
        "steps": [
          "Use a common base when possible.",
          "Divide by 5 to get 2ˣ = 16 = 2⁴."
        ],
        "id": "algebra2.7.4f0",
        "topic": [
          6,
          3
        ]
      },
      {
        "type": "order",
        "prompt": "Rebuild the worked solution in the sequence shown in your lesson. How long does 500(1.04)ᵗ take to reach 800?",
        "options": [
          "Divide by 500 to get 1.04ᵗ = 1.6.",
          "Take natural logs: t ln(1.04) = ln(1.6).",
          "Divide to get t ≈ 11.98 time units, about 12."
        ],
        "answer": [
          "Divide by 500 to get 1.04ᵗ = 1.6.",
          "Take natural logs: t ln(1.04) = ln(1.6).",
          "Divide to get t ≈ 11.98 time units, about 12."
        ],
        "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
        "steps": [
          "Divide by 500 to get 1.04ᵗ = 1.6.",
          "Take natural logs: t ln(1.04) = ln(1.6).",
          "Divide to get t ≈ 11.98 time units, about 12."
        ],
        "id": "algebra2.7.4f1",
        "topic": [
          6,
          3
        ]
      },
      {
        "type": "numeric",
        "prompt": "A counter starts at 4 and doubles each round. Model the count by C(t) = 4 · 2ᵗ. What is C(3)?",
        "answer": 32,
        "hint": "Divide by the starting count to isolate the power, then match the resulting number to a power of two.",
        "steps": [
          "Divide by the starting count to isolate the power, then match the resulting number to a power of two.",
          "Three doublings multiply the starting value by 8."
        ],
        "id": "algebra2.6.fextra0.0.0",
        "topic": [
          6,
          3
        ]
      },
      {
        "type": "numeric",
        "prompt": "A counter starts at 4 and doubles each round. Model the count by C(t) = 4 · 2ᵗ. What t gives C(t) = 64?",
        "answer": 4,
        "hint": "Divide by the starting count to isolate the power, then match the resulting number to a power of two.",
        "steps": [
          "Divide by the starting count to isolate the power, then match the resulting number to a power of two.",
          "Divide by 4. The remaining factor is 16 = 2⁴."
        ],
        "id": "algebra2.6.fextra0.0.1",
        "topic": [
          6,
          3
        ]
      },
      {
        "type": "numeric",
        "prompt": "A counter starts at 4 and doubles each round. Model the count by C(t) = 4 · 2ᵗ. What t gives C(t) = 128?",
        "answer": 5,
        "hint": "Divide by the starting count to isolate the power, then match the resulting number to a power of two.",
        "steps": [
          "Divide by the starting count to isolate the power, then match the resulting number to a power of two.",
          "The count has grown by a factor of 32 = 2⁵."
        ],
        "id": "algebra2.6.fextra0.0.2",
        "topic": [
          6,
          3
        ]
      },
      {
        "type": "numeric",
        "prompt": "A counter starts at 6 and doubles each round. Model the count by C(t) = 6 · 2ᵗ. What is C(3)?",
        "answer": 48,
        "hint": "Divide by the starting count to isolate the power, then match the resulting number to a power of two.",
        "steps": [
          "Divide by the starting count to isolate the power, then match the resulting number to a power of two.",
          "Three doublings multiply the starting value by 8."
        ],
        "id": "algebra2.6.fextra0.1.0",
        "topic": [
          6,
          3
        ]
      },
      {
        "type": "numeric",
        "prompt": "A counter starts at 6 and doubles each round. Model the count by C(t) = 6 · 2ᵗ. What t gives C(t) = 96?",
        "answer": 4,
        "hint": "Divide by the starting count to isolate the power, then match the resulting number to a power of two.",
        "steps": [
          "Divide by the starting count to isolate the power, then match the resulting number to a power of two.",
          "Divide by 6. The remaining factor is 16 = 2⁴."
        ],
        "id": "algebra2.6.fextra0.1.1",
        "topic": [
          6,
          3
        ]
      },
      {
        "type": "numeric",
        "prompt": "A counter starts at 6 and doubles each round. Model the count by C(t) = 6 · 2ᵗ. What t gives C(t) = 192?",
        "answer": 5,
        "hint": "Divide by the starting count to isolate the power, then match the resulting number to a power of two.",
        "steps": [
          "Divide by the starting count to isolate the power, then match the resulting number to a power of two.",
          "The count has grown by a factor of 32 = 2⁵."
        ],
        "id": "algebra2.6.fextra0.1.2",
        "topic": [
          6,
          3
        ]
      },
      {
        "type": "choice",
        "prompt": "Find term 8 of 21, 17, 13, …",
        "options": [
          "−11",
          "−7",
          "−3",
          "7"
        ],
        "answer": "−7",
        "hint": "An arithmetic sequence adds the same difference d at each step.",
        "steps": [
          "An arithmetic sequence adds the same difference d at each step.",
          "The difference is −4, so a₈ = 21 + 7(−4) = −7."
        ],
        "id": "algebra2.8.1f0",
        "topic": [
          7,
          0
        ]
      },
      {
        "type": "order",
        "prompt": "Rebuild the worked solution in the sequence shown in your lesson. A theater has 14 seats in row 1 and 3 more seats in each successive row. Find row 12.",
        "options": [
          "The first term is 14 and the common difference is 3.",
          "There are 11 increases before row 12.",
          "Row 12 has 14 + 11(3) = 47 seats."
        ],
        "answer": [
          "The first term is 14 and the common difference is 3.",
          "There are 11 increases before row 12.",
          "Row 12 has 14 + 11(3) = 47 seats."
        ],
        "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
        "steps": [
          "The first term is 14 and the common difference is 3.",
          "There are 11 increases before row 12.",
          "Row 12 has 14 + 11(3) = 47 seats."
        ],
        "id": "algebra2.8.1f1",
        "topic": [
          7,
          0
        ]
      },
      {
        "type": "choice",
        "prompt": "What is the common difference of −8, −3, 2, 7, …?",
        "options": [
          "−5",
          "5",
          "3",
          "2"
        ],
        "answer": "5",
        "hint": "An arithmetic sequence adds the same difference d at each step.",
        "steps": [
          "An arithmetic sequence adds the same difference d at each step.",
          "Each new term is 5 greater than its predecessor."
        ],
        "id": "algebra2.8.1f2",
        "topic": [
          7,
          0
        ]
      },
      {
        "type": "choice",
        "prompt": "A geometric sequence has first term 4 and ratio −2. Find term 5.",
        "options": [
          "−64",
          "−32",
          "32",
          "64"
        ],
        "answer": "64",
        "hint": "An arithmetic sequence adds the same difference d at each step.",
        "steps": [
          "An arithmetic sequence adds the same difference d at each step.",
          "4(−2)⁴ = 64."
        ],
        "id": "algebra2.8.1f3",
        "topic": [
          7,
          0
        ]
      },
      {
        "type": "choice",
        "prompt": "Find the sum of the integers 1 through 20.",
        "options": [
          "210",
          "200",
          "190",
          "220"
        ],
        "answer": "210",
        "hint": "An arithmetic sequence adds the same difference d at each step.",
        "steps": [
          "An arithmetic sequence adds the same difference d at each step.",
          "20(1 + 20)/2 = 210."
        ],
        "id": "algebra2.8.1f4",
        "topic": [
          7,
          0
        ]
      },
      {
        "type": "choice",
        "prompt": "For a₁ = 40 and aₙ = 0.5aₙ₋₁, what is a₄?",
        "options": [
          "20",
          "10",
          "2.5",
          "5"
        ],
        "answer": "5",
        "hint": "A geometric sequence multiplies by a constant ratio r.",
        "steps": [
          "A geometric sequence multiplies by a constant ratio r.",
          "Halve three times: 40, 20, 10, 5."
        ],
        "id": "algebra2.8.2f0",
        "topic": [
          7,
          1
        ]
      },
      {
        "type": "order",
        "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Write both rules for 5, 15, 45, …",
        "options": [
          "Divide adjacent terms to find r = 3.",
          "The explicit rule is aₙ = 5·3ⁿ⁻¹ for n ≥ 1.",
          "The recursive rule is a₁ = 5, aₙ = 3aₙ₋₁ for n ≥ 2."
        ],
        "answer": [
          "Divide adjacent terms to find r = 3.",
          "The explicit rule is aₙ = 5·3ⁿ⁻¹ for n ≥ 1.",
          "The recursive rule is a₁ = 5, aₙ = 3aₙ₋₁ for n ≥ 2."
        ],
        "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
        "steps": [
          "Divide adjacent terms to find r = 3.",
          "The explicit rule is aₙ = 5·3ⁿ⁻¹ for n ≥ 1.",
          "The recursive rule is a₁ = 5, aₙ = 3aₙ₋₁ for n ≥ 2."
        ],
        "id": "algebra2.8.2f1",
        "topic": [
          7,
          1
        ]
      },
      {
        "type": "choice",
        "prompt": "Which ratio yields a convergent infinite geometric series with nonzero first term?",
        "options": [
          "−2",
          "1",
          "−0.6",
          "1.5"
        ],
        "answer": "−0.6",
        "hint": "A geometric sequence multiplies by a constant ratio r.",
        "steps": [
          "A geometric sequence multiplies by a constant ratio r.",
          "Convergence requires |r| < 1."
        ],
        "id": "algebra2.8.2f4",
        "topic": [
          7,
          1
        ]
      },
      {
        "type": "choice",
        "prompt": "Find the sum of 3k for integer k from 1 through 4.",
        "options": [
          "12",
          "18",
          "30",
          "36"
        ],
        "answer": "30",
        "hint": "A series adds terms of a sequence.",
        "steps": [
          "A series adds terms of a sequence.",
          "3 + 6 + 9 + 12 = 30."
        ],
        "id": "algebra2.8.3f0",
        "topic": [
          7,
          2
        ]
      },
      {
        "type": "order",
        "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Find the sum of the first 10 positive multiples of 4.",
        "options": [
          "The arithmetic sequence begins at 4 and ends at 40.",
          "The average of the endpoints is (4 + 40)/2 = 22.",
          "Multiply by 10 terms to get 220."
        ],
        "answer": [
          "The arithmetic sequence begins at 4 and ends at 40.",
          "The average of the endpoints is (4 + 40)/2 = 22.",
          "Multiply by 10 terms to get 220."
        ],
        "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
        "steps": [
          "The arithmetic sequence begins at 4 and ends at 40.",
          "The average of the endpoints is (4 + 40)/2 = 22.",
          "Multiply by 10 terms to get 220."
        ],
        "id": "algebra2.8.3f1",
        "topic": [
          7,
          2
        ]
      },
      {
        "type": "choice",
        "prompt": "The first term is 6 and each term adds its predecessor to 4. What is term 4?",
        "options": [
          "14",
          "18",
          "20",
          "24"
        ],
        "answer": "18",
        "hint": "A series adds terms of a sequence.",
        "steps": [
          "A series adds terms of a sequence.",
          "The successive terms are 6, 10, 14, 18."
        ],
        "id": "algebra2.8.3f4",
        "topic": [
          7,
          2
        ]
      },
      {
        "type": "choice",
        "prompt": "Find the sum 2 + 6 + 18 + 54.",
        "options": [
          "80",
          "54",
          "81",
          "108"
        ],
        "answer": "80",
        "hint": "For r ≠ 1 the sum of n geometric terms is a₁(1 − rⁿ)/(1 − r).",
        "steps": [
          "For r ≠ 1 the sum of n geometric terms is a₁(1 − rⁿ)/(1 − r).",
          "Four geometric terms sum to 2(1 − 3⁴)/(1 − 3) = 80."
        ],
        "id": "algebra2.8.4f0",
        "topic": [
          7,
          3
        ]
      },
      {
        "type": "order",
        "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Find the infinite sum 12 + 3 + 0.75 + …",
        "options": [
          "The ratio is 3/12 = 1/4, whose magnitude is less than 1.",
          "Use S = 12/(1 − 1/4).",
          "Divide by 3/4 to obtain a total of 16."
        ],
        "answer": [
          "The ratio is 3/12 = 1/4, whose magnitude is less than 1.",
          "Use S = 12/(1 − 1/4).",
          "Divide by 3/4 to obtain a total of 16."
        ],
        "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
        "steps": [
          "The ratio is 3/12 = 1/4, whose magnitude is less than 1.",
          "Use S = 12/(1 − 1/4).",
          "Divide by 3/4 to obtain a total of 16."
        ],
        "id": "algebra2.8.4f1",
        "topic": [
          7,
          3
        ]
      },
      {
        "type": "numeric",
        "prompt": "An infinite geometric series begins 16, 8, 4, …. Find the common ratio.",
        "answer": 0.5,
        "hint": "The ratio is the next term divided by the previous term. For absolute ratio below 1, the infinite sum is first term divided by 1 minus the ratio.",
        "steps": [
          "The ratio is the next term divided by the previous term. For absolute ratio below 1, the infinite sum is first term divided by 1 minus the ratio.",
          "Divide 8 by 16."
        ],
        "id": "algebra2.7.fextra0.0.0",
        "topic": [
          7,
          3
        ]
      },
      {
        "type": "numeric",
        "prompt": "An infinite geometric series begins 16, 8, 4, …. Find the sum of all terms.",
        "answer": 32,
        "hint": "The ratio is the next term divided by the previous term. For absolute ratio below 1, the infinite sum is first term divided by 1 minus the ratio.",
        "steps": [
          "The ratio is the next term divided by the previous term. For absolute ratio below 1, the infinite sum is first term divided by 1 minus the ratio.",
          "Divide the starting term 16 by 1 − 0.5."
        ],
        "id": "algebra2.7.fextra0.0.1",
        "topic": [
          7,
          3
        ]
      },
      {
        "type": "numeric",
        "prompt": "An infinite geometric series begins 16, 8, 4, …. Find the sum of the tail after removing the first term.",
        "answer": 16,
        "hint": "The ratio is the next term divided by the previous term. For absolute ratio below 1, the infinite sum is first term divided by 1 minus the ratio.",
        "steps": [
          "The ratio is the next term divided by the previous term. For absolute ratio below 1, the infinite sum is first term divided by 1 minus the ratio.",
          "The tail has first term 8 and the same ratio, so its sum is 16."
        ],
        "id": "algebra2.7.fextra0.0.2",
        "topic": [
          7,
          3
        ]
      },
      {
        "type": "numeric",
        "prompt": "An infinite geometric series begins 24, 12, 6, …. Find the common ratio.",
        "answer": 0.5,
        "hint": "The ratio is the next term divided by the previous term. For absolute ratio below 1, the infinite sum is first term divided by 1 minus the ratio.",
        "steps": [
          "The ratio is the next term divided by the previous term. For absolute ratio below 1, the infinite sum is first term divided by 1 minus the ratio.",
          "Divide 12 by 24."
        ],
        "id": "algebra2.7.fextra0.1.0",
        "topic": [
          7,
          3
        ]
      },
      {
        "type": "numeric",
        "prompt": "An infinite geometric series begins 24, 12, 6, …. Find the sum of all terms.",
        "answer": 48,
        "hint": "The ratio is the next term divided by the previous term. For absolute ratio below 1, the infinite sum is first term divided by 1 minus the ratio.",
        "steps": [
          "The ratio is the next term divided by the previous term. For absolute ratio below 1, the infinite sum is first term divided by 1 minus the ratio.",
          "Divide the starting term 24 by 1 − 0.5."
        ],
        "id": "algebra2.7.fextra0.1.1",
        "topic": [
          7,
          3
        ]
      },
      {
        "type": "numeric",
        "prompt": "An infinite geometric series begins 24, 12, 6, …. Find the sum of the tail after removing the first term.",
        "answer": 24,
        "hint": "The ratio is the next term divided by the previous term. For absolute ratio below 1, the infinite sum is first term divided by 1 minus the ratio.",
        "steps": [
          "The ratio is the next term divided by the previous term. For absolute ratio below 1, the infinite sum is first term divided by 1 minus the ratio.",
          "The tail has first term 12 and the same ratio, so its sum is 24."
        ],
        "id": "algebra2.7.fextra0.1.2",
        "topic": [
          7,
          3
        ]
      },
      {
        "type": "choice",
        "prompt": "What is 270° in radians?",
        "options": [
          "π/2",
          "3π/2",
          "2π/3",
          "3π"
        ],
        "answer": "3π/2",
        "hint": "One radian subtends an arc whose length equals its circle’s radius.",
        "steps": [
          "One radian subtends an arc whose length equals its circle’s radius.",
          "270π/180 simplifies to 3π/2."
        ],
        "id": "algebra2.9.1f0",
        "topic": [
          8,
          0
        ]
      },
      {
        "type": "order",
        "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Convert 150° to radians and find the corresponding arc length on a radius-6 circle.",
        "options": [
          "Use π radians per 180°: 150π/180 = 5π/6.",
          "Use arc length s = rθ.",
          "The length is 6(5π/6) = 5π units."
        ],
        "answer": [
          "Use π radians per 180°: 150π/180 = 5π/6.",
          "Use arc length s = rθ.",
          "The length is 6(5π/6) = 5π units."
        ],
        "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
        "steps": [
          "Use π radians per 180°: 150π/180 = 5π/6.",
          "Use arc length s = rθ.",
          "The length is 6(5π/6) = 5π units."
        ],
        "id": "algebra2.9.1f1",
        "topic": [
          8,
          0
        ]
      },
      {
        "type": "choice",
        "prompt": "What is cos(π)?",
        "options": [
          "1",
          "0",
          "−1",
          "Undefined"
        ],
        "answer": "−1",
        "hint": "One radian subtends an arc whose length equals its circle’s radius.",
        "steps": [
          "One radian subtends an arc whose length equals its circle’s radius.",
          "The unit-circle point is (−1, 0)."
        ],
        "id": "algebra2.9.1f2",
        "topic": [
          8,
          0
        ]
      },
      {
        "type": "choice",
        "prompt": "What is the amplitude of y = −5 cos x + 2?",
        "options": [
          "5",
          "−5",
          "2",
          "7"
        ],
        "answer": "5",
        "hint": "One radian subtends an arc whose length equals its circle’s radius.",
        "steps": [
          "One radian subtends an arc whose length equals its circle’s radius.",
          "Amplitude is the magnitude of the multiplier."
        ],
        "id": "algebra2.9.1f3",
        "topic": [
          8,
          0
        ]
      },
      {
        "type": "choice",
        "prompt": "For radius 4 and central angle 3 radians, what is the arc length?",
        "options": [
          "7",
          "3/4",
          "4/3",
          "12"
        ],
        "answer": "12",
        "hint": "One radian subtends an arc whose length equals its circle’s radius.",
        "steps": [
          "One radian subtends an arc whose length equals its circle’s radius.",
          "s = rθ = 4 × 3 = 12."
        ],
        "id": "algebra2.9.1f4",
        "topic": [
          8,
          0
        ]
      },
      {
        "type": "choice",
        "prompt": "What is sin(3π/2)?",
        "options": [
          "0",
          "1",
          "Undefined",
          "−1"
        ],
        "answer": "−1",
        "hint": "On the unit circle, the point at angle θ is (cos θ, sin θ).",
        "steps": [
          "On the unit circle, the point at angle θ is (cos θ, sin θ).",
          "At three quarters of a turn the unit-circle point is (0, −1)."
        ],
        "id": "algebra2.9.2f0",
        "topic": [
          8,
          1
        ]
      },
      {
        "type": "order",
        "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Find sin(5π/6) and cos(5π/6).",
        "options": [
          "The angle is in quadrant II and has reference angle π/6.",
          "At π/6, cosine is √3/2 and sine is 1/2.",
          "The x-coordinate is negative in quadrant II, so sin(5π/6) = 1/2 and cos(5π/6) = −√3/2."
        ],
        "answer": [
          "The angle is in quadrant II and has reference angle π/6.",
          "At π/6, cosine is √3/2 and sine is 1/2.",
          "The x-coordinate is negative in quadrant II, so sin(5π/6) = 1/2 and cos(5π/6) = −√3/2."
        ],
        "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
        "steps": [
          "The angle is in quadrant II and has reference angle π/6.",
          "At π/6, cosine is √3/2 and sine is 1/2.",
          "The x-coordinate is negative in quadrant II, so sin(5π/6) = 1/2 and cos(5π/6) = −√3/2."
        ],
        "id": "algebra2.9.2f1",
        "topic": [
          8,
          1
        ]
      },
      {
        "type": "choice",
        "prompt": "Which expression equals 1 − sin²θ?",
        "options": [
          "tan²θ",
          "cos²θ",
          "sin θ",
          "1 + cos²θ"
        ],
        "answer": "cos²θ",
        "hint": "On the unit circle, the point at angle θ is (cos θ, sin θ).",
        "steps": [
          "On the unit circle, the point at angle θ is (cos θ, sin θ).",
          "Rearrange sin²θ + cos²θ = 1."
        ],
        "id": "algebra2.9.2f4",
        "topic": [
          8,
          1
        ]
      },
      {
        "type": "choice",
        "prompt": "What is the period of y = 3 sin(4x) in radians?",
        "options": [
          "π/2",
          "4π",
          "2π",
          "3"
        ],
        "answer": "π/2",
        "hint": "For y = A sin(Bx) + D with nonzero A and B, the amplitude is |A|, the midline is y = D, and the period is 2π/|B| in radians.",
        "steps": [
          "For y = A sin(Bx) + D with nonzero A and B, the amplitude is |A|, the midline is y = D, and the period is 2π/|B| in radians.",
          "The period is 2π/4 = π/2."
        ],
        "id": "algebra2.9.3f0",
        "topic": [
          8,
          2
        ]
      },
      {
        "type": "order",
        "prompt": "Rebuild the worked solution in the sequence shown in your lesson. A wheel seat ranges from 2 to 18 meters and repeats every 20 seconds. Model its height if it starts at the highest point.",
        "options": [
          "The midline is (18 + 2)/2 = 10 and the amplitude is 8.",
          "One revolution every 20 seconds gives B = 2π/20 = π/10.",
          "Cosine starts at 1, giving h(t) = 10 + 8 cos(πt/10)."
        ],
        "answer": [
          "The midline is (18 + 2)/2 = 10 and the amplitude is 8.",
          "One revolution every 20 seconds gives B = 2π/20 = π/10.",
          "Cosine starts at 1, giving h(t) = 10 + 8 cos(πt/10)."
        ],
        "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
        "steps": [
          "The midline is (18 + 2)/2 = 10 and the amplitude is 8.",
          "One revolution every 20 seconds gives B = 2π/20 = π/10.",
          "Cosine starts at 1, giving h(t) = 10 + 8 cos(πt/10)."
        ],
        "id": "algebra2.9.3f1",
        "topic": [
          8,
          2
        ]
      },
      {
        "type": "choice",
        "prompt": "Between 0 inclusive and 2π exclusive, where is sin θ = 1?",
        "options": [
          "0 and π",
          "3π/2",
          "π/2",
          "π"
        ],
        "answer": "π/2",
        "hint": "For y = A sin(Bx) + D with nonzero A and B, the amplitude is |A|, the midline is y = D, and the period is 2π/|B| in radians.",
        "steps": [
          "For y = A sin(Bx) + D with nonzero A and B, the amplitude is |A|, the midline is y = D, and the period is 2π/|B| in radians.",
          "Only the top of the unit circle has y-coordinate 1."
        ],
        "id": "algebra2.9.3f4",
        "topic": [
          8,
          2
        ]
      },
      {
        "type": "choice",
        "prompt": "If cos θ = 3/5 and θ is in quadrant I, what is sin θ?",
        "options": [
          "3/4",
          "2/5",
          "4/5",
          "−4/5"
        ],
        "answer": "4/5",
        "hint": "The unit circle’s equation gives cos²θ + sin²θ = 1.",
        "steps": [
          "The unit circle’s equation gives cos²θ + sin²θ = 1.",
          "sin²θ = 1 − 9/25 = 16/25. Sine is positive in quadrant I."
        ],
        "id": "algebra2.9.4f0",
        "topic": [
          8,
          3
        ]
      },
      {
        "type": "order",
        "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Solve 2 cos θ − 1 = 0 for 0 ≤ θ < 2π.",
        "options": [
          "Isolate cos θ = 1/2.",
          "The reference angle is π/3. Cosine is positive in quadrants I and IV.",
          "The solutions are θ = π/3 and θ = 5π/3."
        ],
        "answer": [
          "Isolate cos θ = 1/2.",
          "The reference angle is π/3. Cosine is positive in quadrants I and IV.",
          "The solutions are θ = π/3 and θ = 5π/3."
        ],
        "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
        "steps": [
          "Isolate cos θ = 1/2.",
          "The reference angle is π/3. Cosine is positive in quadrants I and IV.",
          "The solutions are θ = π/3 and θ = 5π/3."
        ],
        "id": "algebra2.9.4f1",
        "topic": [
          8,
          3
        ]
      },
      {
        "type": "numeric",
        "prompt": "Consider y = 4 sin(2x) + 6, with x in radians. Find the amplitude.",
        "answer": 4,
        "hint": "The coefficient outside sine is the amplitude. The additive constant places the midline. The period in radians is 2π divided by the coefficient of x.",
        "steps": [
          "The coefficient outside sine is the amplitude. The additive constant places the midline. The period in radians is 2π divided by the coefficient of x.",
          "The maximum distance from the midline is the coefficient 4."
        ],
        "id": "algebra2.8.fextra0.0.0",
        "topic": [
          8,
          2
        ]
      },
      {
        "type": "numeric",
        "prompt": "Consider y = 4 sin(2x) + 6, with x in radians. Find the midline’s y-coordinate.",
        "answer": 6,
        "hint": "The coefficient outside sine is the amplitude. The additive constant places the midline. The period in radians is 2π divided by the coefficient of x.",
        "steps": [
          "The coefficient outside sine is the amplitude. The additive constant places the midline. The period in radians is 2π divided by the coefficient of x.",
          "The sine term averages zero over a full cycle, leaving 6."
        ],
        "id": "algebra2.8.fextra0.0.1",
        "topic": [
          8,
          2
        ]
      },
      {
        "type": "numeric",
        "prompt": "Consider y = 4 sin(2x) + 6, with x in radians. What coefficient of π gives the period?",
        "answer": 1,
        "hint": "The coefficient outside sine is the amplitude. The additive constant places the midline. The period in radians is 2π divided by the coefficient of x.",
        "steps": [
          "The coefficient outside sine is the amplitude. The additive constant places the midline. The period in radians is 2π divided by the coefficient of x.",
          "The period is 2π/2 = π."
        ],
        "id": "algebra2.8.fextra0.0.2",
        "topic": [
          8,
          2
        ]
      },
      {
        "type": "numeric",
        "prompt": "Consider y = 6 sin(2x) + 8, with x in radians. Find the amplitude.",
        "answer": 6,
        "hint": "The coefficient outside sine is the amplitude. The additive constant places the midline. The period in radians is 2π divided by the coefficient of x.",
        "steps": [
          "The coefficient outside sine is the amplitude. The additive constant places the midline. The period in radians is 2π divided by the coefficient of x.",
          "The maximum distance from the midline is the coefficient 6."
        ],
        "id": "algebra2.8.fextra0.1.0",
        "topic": [
          8,
          2
        ]
      },
      {
        "type": "numeric",
        "prompt": "Consider y = 6 sin(2x) + 8, with x in radians. Find the midline’s y-coordinate.",
        "answer": 8,
        "hint": "The coefficient outside sine is the amplitude. The additive constant places the midline. The period in radians is 2π divided by the coefficient of x.",
        "steps": [
          "The coefficient outside sine is the amplitude. The additive constant places the midline. The period in radians is 2π divided by the coefficient of x.",
          "The sine term averages zero over a full cycle, leaving 8."
        ],
        "id": "algebra2.8.fextra0.1.1",
        "topic": [
          8,
          2
        ]
      },
      {
        "type": "numeric",
        "prompt": "Consider y = 6 sin(2x) + 8, with x in radians. What coefficient of π gives the period?",
        "answer": 1,
        "hint": "The coefficient outside sine is the amplitude. The additive constant places the midline. The period in radians is 2π divided by the coefficient of x.",
        "steps": [
          "The coefficient outside sine is the amplitude. The additive constant places the midline. The period in radians is 2π divided by the coefficient of x.",
          "The period is 2π/2 = π."
        ],
        "id": "algebra2.8.fextra0.1.2",
        "topic": [
          8,
          2
        ]
      },
      {
        "type": "choice",
        "prompt": "How many different pairs can be formed from 5 distinct people?",
        "options": [
          "20",
          "10",
          "25",
          "5"
        ],
        "answer": "10",
        "hint": "The multiplication principle counts outcomes in successive choices.",
        "steps": [
          "The multiplication principle counts outcomes in successive choices.",
          "5 × 4 / 2 = 10 unordered pairs."
        ],
        "id": "algebra2.10.1f0",
        "topic": [
          9,
          0
        ]
      },
      {
        "type": "order",
        "prompt": "Rebuild the worked solution in the sequence shown in your lesson. How many two-person teams can be chosen from 6 students?",
        "options": [
          "Selecting two in order gives 6 × 5 = 30 arrangements.",
          "Each team appears twice because its two names can be reversed.",
          "Divide by 2 to get 15 teams."
        ],
        "answer": [
          "Selecting two in order gives 6 × 5 = 30 arrangements.",
          "Each team appears twice because its two names can be reversed.",
          "Divide by 2 to get 15 teams."
        ],
        "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
        "steps": [
          "Selecting two in order gives 6 × 5 = 30 arrangements.",
          "Each team appears twice because its two names can be reversed.",
          "Divide by 2 to get 15 teams."
        ],
        "id": "algebra2.10.1f1",
        "topic": [
          9,
          0
        ]
      },
      {
        "type": "choice",
        "prompt": "How many ordered arrangements of 3 distinct books are possible?",
        "options": [
          "3",
          "6",
          "9",
          "27"
        ],
        "answer": "6",
        "hint": "The multiplication principle counts outcomes in successive choices.",
        "steps": [
          "The multiplication principle counts outcomes in successive choices.",
          "There are 3 × 2 × 1 = 6 orders."
        ],
        "id": "algebra2.10.1f2",
        "topic": [
          9,
          0
        ]
      },
      {
        "type": "choice",
        "prompt": "A bag has 3 blue and 2 red counters. Draw two without replacement. What is P(both red)?",
        "options": [
          "4/25",
          "1/5",
          "1/10",
          "2/3"
        ],
        "answer": "1/10",
        "hint": "The multiplication principle counts outcomes in successive choices.",
        "steps": [
          "The multiplication principle counts outcomes in successive choices.",
          "Multiply (2/5)(1/4) = 1/10."
        ],
        "id": "algebra2.10.1f3",
        "topic": [
          9,
          0
        ]
      },
      {
        "type": "choice",
        "prompt": "A score has z = −1.5. What does that mean?",
        "options": [
          "1.5 standard deviations below the mean",
          "1.5 units above the mean",
          "15% of the mean",
          "The score is negative"
        ],
        "answer": "1.5 standard deviations below the mean",
        "hint": "The multiplication principle counts outcomes in successive choices.",
        "steps": [
          "The multiplication principle counts outcomes in successive choices.",
          "The sign gives direction and the magnitude gives distance in standard deviations."
        ],
        "id": "algebra2.10.1f4",
        "topic": [
          9,
          0
        ]
      },
      {
        "type": "choice",
        "prompt": "If P(A) = 0.4 and P(B) = 0.5 for independent events, find P(A and B).",
        "options": [
          "0.9",
          "0.1",
          "0.45",
          "0.2"
        ],
        "answer": "0.2",
        "hint": "P(A given B) uses only outcomes in B as its new sample space.",
        "steps": [
          "P(A given B) uses only outcomes in B as its new sample space.",
          "Independence allows multiplication: 0.4 × 0.5 = 0.2."
        ],
        "id": "algebra2.10.2f0",
        "topic": [
          9,
          1
        ]
      },
      {
        "type": "order",
        "prompt": "Rebuild the worked solution in the sequence shown in your lesson. In a club, 12 students bike to school and 5 of those also play soccer. Given a student bikes, find the chance they play soccer.",
        "options": [
          "Restrict the sample space to the 12 students who bike.",
          "Of those 12, five play soccer.",
          "The conditional probability is 5/12."
        ],
        "answer": [
          "Restrict the sample space to the 12 students who bike.",
          "Of those 12, five play soccer.",
          "The conditional probability is 5/12."
        ],
        "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
        "steps": [
          "Restrict the sample space to the 12 students who bike.",
          "Of those 12, five play soccer.",
          "The conditional probability is 5/12."
        ],
        "id": "algebra2.10.2f1",
        "topic": [
          9,
          1
        ]
      },
      {
        "type": "choice",
        "prompt": "Which sample best estimates opinions of all students at a school?",
        "options": [
          "First ten students in the library",
          "Members of one club",
          "Those who volunteer online",
          "A random sample from the full student roster"
        ],
        "answer": "A random sample from the full student roster",
        "hint": "P(A given B) uses only outcomes in B as its new sample space.",
        "steps": [
          "P(A given B) uses only outcomes in B as its new sample space.",
          "Randomly selecting from the whole target population reduces selection bias."
        ],
        "id": "algebra2.10.2f4",
        "topic": [
          9,
          1
        ]
      },
      {
        "type": "choice",
        "prompt": "A normal distribution has mean 50 and standard deviation 3. About 95% of values lie in which interval?",
        "options": [
          "44 to 56",
          "47 to 53",
          "41 to 59",
          "48 to 52"
        ],
        "answer": "44 to 56",
        "hint": "A distribution describes how data values are spread.",
        "steps": [
          "A distribution describes how data values are spread.",
          "Use mean ± two standard deviations, or 50 ± 6."
        ],
        "id": "algebra2.10.3f0",
        "topic": [
          9,
          2
        ]
      },
      {
        "type": "order",
        "prompt": "Rebuild the worked solution in the sequence shown in your lesson. A score is 78 in a distribution with mean 70 and standard deviation 4. Find its z-score.",
        "options": [
          "Find the signed distance from the mean: 78 − 70 = 8.",
          "Divide by the standard deviation: 8/4 = 2.",
          "The score lies two standard deviations above the mean."
        ],
        "answer": [
          "Find the signed distance from the mean: 78 − 70 = 8.",
          "Divide by the standard deviation: 8/4 = 2.",
          "The score lies two standard deviations above the mean."
        ],
        "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
        "steps": [
          "Find the signed distance from the mean: 78 − 70 = 8.",
          "Divide by the standard deviation: 8/4 = 2.",
          "The score lies two standard deviations above the mean."
        ],
        "id": "algebra2.10.3f1",
        "topic": [
          9,
          2
        ]
      },
      {
        "type": "choice",
        "prompt": "If P(A) = 0.5, P(B) = 0.4, and P(A and B) = 0.1, what is P(A or B)?",
        "options": [
          "0.9",
          "0.8",
          "1.0",
          "0.2"
        ],
        "answer": "0.8",
        "hint": "A distribution describes how data values are spread.",
        "steps": [
          "A distribution describes how data values are spread.",
          "Add individual probabilities and subtract the overlap: 0.5 + 0.4 − 0.1 = 0.8."
        ],
        "id": "algebra2.10.3f4",
        "topic": [
          9,
          2
        ]
      },
      {
        "type": "choice",
        "prompt": "Which design gives the strongest evidence that a new tutoring program causes improvement?",
        "options": [
          "Survey volunteers afterward",
          "Compare different schools",
          "Randomly assign students to tutoring or a comparison group",
          "Only interview high scorers"
        ],
        "answer": "Randomly assign students to tutoring or a comparison group",
        "hint": "A random sample supports generalization to the population it represents.",
        "steps": [
          "A random sample supports generalization to the population it represents.",
          "Random assignment helps balance other influences between groups."
        ],
        "id": "algebra2.10.4f0",
        "topic": [
          9,
          3
        ]
      },
      {
        "type": "order",
        "prompt": "Rebuild the worked solution in the sequence shown in your lesson. A school randomly selects 150 students to estimate average nightly sleep. Can it conclude that more sleep raises grades?",
        "options": [
          "Random selection can support an estimate of average sleep for the school.",
          "Students were observed rather than randomly assigned sleep schedules.",
          "An association with grades could have other causes, so this survey alone cannot establish causation."
        ],
        "answer": [
          "Random selection can support an estimate of average sleep for the school.",
          "Students were observed rather than randomly assigned sleep schedules.",
          "An association with grades could have other causes, so this survey alone cannot establish causation."
        ],
        "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
        "steps": [
          "Random selection can support an estimate of average sleep for the school.",
          "Students were observed rather than randomly assigned sleep schedules.",
          "An association with grades could have other causes, so this survey alone cannot establish causation."
        ],
        "id": "algebra2.10.4f1",
        "topic": [
          9,
          3
        ]
      },
      {
        "type": "numeric",
        "prompt": "A data model is normal with mean 60 and standard deviation 4. Find the z-score of 64.",
        "answer": 1,
        "hint": "Standardize by subtracting the mean, then dividing by the standard deviation. The empirical rule describes the central interval within two standard deviations.",
        "steps": [
          "Standardize by subtracting the mean, then dividing by the standard deviation. The empirical rule describes the central interval within two standard deviations.",
          "The value is one standard deviation above the mean."
        ],
        "id": "algebra2.9.fextra0.0.0",
        "topic": [
          9,
          2
        ]
      },
      {
        "type": "numeric",
        "prompt": "A data model is normal with mean 60 and standard deviation 4. Find the z-score of 52.",
        "answer": -2,
        "hint": "Standardize by subtracting the mean, then dividing by the standard deviation. The empirical rule describes the central interval within two standard deviations.",
        "steps": [
          "Standardize by subtracting the mean, then dividing by the standard deviation. The empirical rule describes the central interval within two standard deviations.",
          "The value is two standard deviations below the mean."
        ],
        "id": "algebra2.9.fextra0.0.1",
        "topic": [
          9,
          2
        ]
      },
      {
        "type": "numeric",
        "prompt": "A data model is normal with mean 60 and standard deviation 4. What is the upper endpoint of the central approximate 95% interval?",
        "answer": 68,
        "hint": "Standardize by subtracting the mean, then dividing by the standard deviation. The empirical rule describes the central interval within two standard deviations.",
        "steps": [
          "Standardize by subtracting the mean, then dividing by the standard deviation. The empirical rule describes the central interval within two standard deviations.",
          "Add two standard deviations to the mean."
        ],
        "id": "algebra2.9.fextra0.0.2",
        "topic": [
          9,
          2
        ]
      },
      {
        "type": "numeric",
        "prompt": "A data model is normal with mean 80 and standard deviation 6. Find the z-score of 86.",
        "answer": 1,
        "hint": "Standardize by subtracting the mean, then dividing by the standard deviation. The empirical rule describes the central interval within two standard deviations.",
        "steps": [
          "Standardize by subtracting the mean, then dividing by the standard deviation. The empirical rule describes the central interval within two standard deviations.",
          "The value is one standard deviation above the mean."
        ],
        "id": "algebra2.9.fextra0.1.0",
        "topic": [
          9,
          2
        ]
      },
      {
        "type": "numeric",
        "prompt": "A data model is normal with mean 80 and standard deviation 6. Find the z-score of 68.",
        "answer": -2,
        "hint": "Standardize by subtracting the mean, then dividing by the standard deviation. The empirical rule describes the central interval within two standard deviations.",
        "steps": [
          "Standardize by subtracting the mean, then dividing by the standard deviation. The empirical rule describes the central interval within two standard deviations.",
          "The value is two standard deviations below the mean."
        ],
        "id": "algebra2.9.fextra0.1.1",
        "topic": [
          9,
          2
        ]
      },
      {
        "type": "numeric",
        "prompt": "A data model is normal with mean 80 and standard deviation 6. What is the upper endpoint of the central approximate 95% interval?",
        "answer": 92,
        "hint": "Standardize by subtracting the mean, then dividing by the standard deviation. The empirical rule describes the central interval within two standard deviations.",
        "steps": [
          "Standardize by subtracting the mean, then dividing by the standard deviation. The empirical rule describes the central interval within two standard deviations.",
          "Add two standard deviations to the mean."
        ],
        "id": "algebra2.9.fextra0.1.2",
        "topic": [
          9,
          2
        ]
      },
      {
        "type": "choice",
        "prompt": "What is the radius of (x + 4)² + (y − 1)² = 49?",
        "options": [
          "49",
          "4",
          "7",
          "1"
        ],
        "answer": "7",
        "hint": "A circle contains the points at a fixed distance r from a center (h, k).",
        "steps": [
          "A circle contains the points at a fixed distance r from a center (h, k).",
          "The right side is r², so r = 7."
        ],
        "id": "algebra2.11.1f0",
        "topic": [
          10,
          0
        ]
      },
      {
        "type": "order",
        "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Find the center and radius of x² + y² − 6x + 4y − 12 = 0.",
        "options": [
          "Group terms to get (x² − 6x) + (y² + 4y) = 12.",
          "Add 9 and 4 on both sides: (x − 3)² + (y + 2)² = 25.",
          "The center is (3, −2) and the radius is 5."
        ],
        "answer": [
          "Group terms to get (x² − 6x) + (y² + 4y) = 12.",
          "Add 9 and 4 on both sides: (x − 3)² + (y + 2)² = 25.",
          "The center is (3, −2) and the radius is 5."
        ],
        "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
        "steps": [
          "Group terms to get (x² − 6x) + (y² + 4y) = 12.",
          "Add 9 and 4 on both sides: (x − 3)² + (y + 2)² = 25.",
          "The center is (3, −2) and the radius is 5."
        ],
        "id": "algebra2.11.1f1",
        "topic": [
          10,
          0
        ]
      },
      {
        "type": "choice",
        "prompt": "What is the center of (x − 6)² + (y + 3)² = 16?",
        "options": [
          "(−6, 3)",
          "(6, −3)",
          "(6, 3)",
          "(−3, 6)"
        ],
        "answer": "(6, −3)",
        "hint": "A circle contains the points at a fixed distance r from a center (h, k).",
        "steps": [
          "A circle contains the points at a fixed distance r from a center (h, k).",
          "The squared distances vanish at x = 6 and y = −3."
        ],
        "id": "algebra2.11.1f2",
        "topic": [
          10,
          0
        ]
      },
      {
        "type": "choice",
        "prompt": "For x² = 12y, where is the focus?",
        "options": [
          "(3, 0)",
          "(0, 12)",
          "(0, 3)",
          "(0, −3)"
        ],
        "answer": "(0, 3)",
        "hint": "A circle contains the points at a fixed distance r from a center (h, k).",
        "steps": [
          "A circle contains the points at a fixed distance r from a center (h, k).",
          "Compare x² = 4py to get p = 3."
        ],
        "id": "algebra2.11.1f3",
        "topic": [
          10,
          0
        ]
      },
      {
        "type": "choice",
        "prompt": "Outputs for consecutive inputs are 7, 14, 28, 56. Which model is suggested?",
        "options": [
          "Exponential",
          "Linear",
          "Constant",
          "Quadratic"
        ],
        "answer": "Exponential",
        "hint": "A circle contains the points at a fixed distance r from a center (h, k).",
        "steps": [
          "A circle contains the points at a fixed distance r from a center (h, k).",
          "The ratio of consecutive outputs is 2."
        ],
        "id": "algebra2.11.1f4",
        "topic": [
          10,
          0
        ]
      },
      {
        "type": "choice",
        "prompt": "Which equation represents a hyperbola?",
        "options": [
          "x² + y² = 9",
          "x²/16 − y²/9 = 1",
          "y = x²",
          "x²/16 + y²/9 = 1"
        ],
        "answer": "x²/16 − y²/9 = 1",
        "hint": "A parabola is equidistant from a focus and a directrix.",
        "steps": [
          "A parabola is equidistant from a focus and a directrix.",
          "A difference of two squared terms equal to 1 has two hyperbola branches."
        ],
        "id": "algebra2.11.2f0",
        "topic": [
          10,
          1
        ]
      },
      {
        "type": "order",
        "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Identify x²/25 + y²/9 = 1 and find its axis intercepts.",
        "options": [
          "The two squared terms have positive signs and unequal denominators, giving an ellipse.",
          "At y = 0, x² = 25, so the x-intercepts are ±5.",
          "At x = 0, y² = 9, so the y-intercepts are ±3."
        ],
        "answer": [
          "The two squared terms have positive signs and unequal denominators, giving an ellipse.",
          "At y = 0, x² = 25, so the x-intercepts are ±5.",
          "At x = 0, y² = 9, so the y-intercepts are ±3."
        ],
        "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
        "steps": [
          "The two squared terms have positive signs and unequal denominators, giving an ellipse.",
          "At y = 0, x² = 25, so the x-intercepts are ±5.",
          "At x = 0, y² = 9, so the y-intercepts are ±3."
        ],
        "id": "algebra2.11.2f1",
        "topic": [
          10,
          1
        ]
      },
      {
        "type": "choice",
        "prompt": "For y = 2x + 5, what is the residual of the point (3, 14)?",
        "options": [
          "11",
          "−3",
          "14",
          "3"
        ],
        "answer": "3",
        "hint": "A parabola is equidistant from a focus and a directrix.",
        "steps": [
          "A parabola is equidistant from a focus and a directrix.",
          "The prediction is 11, so the residual is 14 − 11 = 3."
        ],
        "id": "algebra2.11.2f4",
        "topic": [
          10,
          1
        ]
      },
      {
        "type": "choice",
        "prompt": "A model predicts 72 and the observed value is 68. What is its residual?",
        "options": [
          "4",
          "140",
          "−140",
          "−4"
        ],
        "answer": "−4",
        "hint": "For equally spaced inputs, constant first differences suggest a linear model, constant nonzero second differences a quadratic model, and a constant nonunit ratio an exponential model.",
        "steps": [
          "For equally spaced inputs, constant first differences suggest a linear model, constant nonzero second differences a quadratic model, and a constant nonunit ratio an exponential model.",
          "Residual equals observed minus predicted: 68 − 72 = −4."
        ],
        "id": "algebra2.11.3f0",
        "topic": [
          10,
          2
        ]
      },
      {
        "type": "order",
        "prompt": "Rebuild the worked solution in the sequence shown in your lesson. For inputs 0, 1, 2, 3 the outputs are 4, 7, 12, 19. Which simple model fits?",
        "options": [
          "The first differences are 3, 5, 7 and the second differences are both 2.",
          "Try y = x² + bx + 4. At x = 1, 7 = 1 + b + 4 gives b = 2.",
          "Check x = 3: 9 + 6 + 4 = 19, matching the table."
        ],
        "answer": [
          "The first differences are 3, 5, 7 and the second differences are both 2.",
          "Try y = x² + bx + 4. At x = 1, 7 = 1 + b + 4 gives b = 2.",
          "Check x = 3: 9 + 6 + 4 = 19, matching the table."
        ],
        "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
        "steps": [
          "The first differences are 3, 5, 7 and the second differences are both 2.",
          "Try y = x² + bx + 4. At x = 1, 7 = 1 + b + 4 gives b = 2.",
          "Check x = 3: 9 + 6 + 4 = 19, matching the table."
        ],
        "id": "algebra2.11.3f1",
        "topic": [
          10,
          2
        ]
      },
      {
        "type": "choice",
        "prompt": "For x²/36 + y²/4 = 1, what is the total length of the major axis?",
        "options": [
          "6",
          "12",
          "36",
          "4"
        ],
        "answer": "12",
        "hint": "For equally spaced inputs, constant first differences suggest a linear model, constant nonzero second differences a quadratic model, and a constant nonunit ratio an exponential model.",
        "steps": [
          "For equally spaced inputs, constant first differences suggest a linear model, constant nonzero second differences a quadratic model, and a constant nonunit ratio an exponential model.",
          "The horizontal vertices are at −6 and 6, a distance of 12 apart."
        ],
        "id": "algebra2.11.3f4",
        "topic": [
          10,
          2
        ]
      },
      {
        "type": "choice",
        "prompt": "A line fitted to prices from 2018–2024 predicts a price for 2030. What is this called?",
        "options": [
          "Extrapolation",
          "Interpolation",
          "A residual",
          "A sample mean"
        ],
        "answer": "Extrapolation",
        "hint": "A model includes assumptions as well as an equation.",
        "steps": [
          "A model includes assumptions as well as an equation.",
          "2030 lies outside the observed time range."
        ],
        "id": "algebra2.11.4f0",
        "topic": [
          10,
          3
        ]
      },
      {
        "type": "order",
        "prompt": "Rebuild the worked solution in the sequence shown in your lesson. A stage prop’s height in meters is h(t) = −t² + 4t + 5 until it touches the floor. Find the physically meaningful time interval starting at launch.",
        "options": [
          "Set h(t) = 0 to locate the end of the motion.",
          "Factor −(t − 5)(t + 1) = 0, giving 5 and −1.",
          "Only 5 occurs after launch, so model the flight for 0 ≤ t ≤ 5 seconds."
        ],
        "answer": [
          "Set h(t) = 0 to locate the end of the motion.",
          "Factor −(t − 5)(t + 1) = 0, giving 5 and −1.",
          "Only 5 occurs after launch, so model the flight for 0 ≤ t ≤ 5 seconds."
        ],
        "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
        "steps": [
          "Set h(t) = 0 to locate the end of the motion.",
          "Factor −(t − 5)(t + 1) = 0, giving 5 and −1.",
          "Only 5 occurs after launch, so model the flight for 0 ≤ t ≤ 5 seconds."
        ],
        "id": "algebra2.11.4f1",
        "topic": [
          10,
          3
        ]
      },
      {
        "type": "numeric",
        "prompt": "A circle has equation (x − 4)² + (y + 6)² = 25. Find the center’s y-coordinate.",
        "answer": -6,
        "hint": "Compare with (x − h)² + (y − k)² = r². Its center is (h, k).",
        "steps": [
          "Compare with (x − h)² + (y − k)² = r². Its center is (h, k).",
          "Writing y + 6 as y − (−6) shows k = −6."
        ],
        "id": "algebra2.10.fextra0.0.0",
        "topic": [
          10,
          0
        ]
      },
      {
        "type": "numeric",
        "prompt": "A circle has equation (x − 4)² + (y + 6)² = 25. What is the largest x-coordinate on the circle?",
        "answer": 9,
        "hint": "Compare with (x − h)² + (y − k)² = r². Its center is (h, k).",
        "steps": [
          "Compare with (x − h)² + (y − k)² = r². Its center is (h, k).",
          "The radius is 5, so add 5 to the center’s x-coordinate."
        ],
        "id": "algebra2.10.fextra0.0.1",
        "topic": [
          10,
          0
        ]
      },
      {
        "type": "numeric",
        "prompt": "A circle has equation (x − 4)² + (y + 6)² = 25. What is the smallest y-coordinate on the circle?",
        "answer": -11,
        "hint": "Compare with (x − h)² + (y − k)² = r². Its center is (h, k).",
        "steps": [
          "Compare with (x − h)² + (y − k)² = r². Its center is (h, k).",
          "Subtract 5 from the center’s y-coordinate −6."
        ],
        "id": "algebra2.10.fextra0.0.2",
        "topic": [
          10,
          0
        ]
      },
      {
        "type": "numeric",
        "prompt": "A circle has equation (x − 6)² + (y + 8)² = 25. Find the center’s y-coordinate.",
        "answer": -8,
        "hint": "Compare with (x − h)² + (y − k)² = r². Its center is (h, k).",
        "steps": [
          "Compare with (x − h)² + (y − k)² = r². Its center is (h, k).",
          "Writing y + 8 as y − (−8) shows k = −8."
        ],
        "id": "algebra2.10.fextra0.1.0",
        "topic": [
          10,
          0
        ]
      },
      {
        "type": "numeric",
        "prompt": "A circle has equation (x − 6)² + (y + 8)² = 25. What is the largest x-coordinate on the circle?",
        "answer": 11,
        "hint": "Compare with (x − h)² + (y − k)² = r². Its center is (h, k).",
        "steps": [
          "Compare with (x − h)² + (y − k)² = r². Its center is (h, k).",
          "The radius is 5, so add 5 to the center’s x-coordinate."
        ],
        "id": "algebra2.10.fextra0.1.1",
        "topic": [
          10,
          0
        ]
      },
      {
        "type": "numeric",
        "prompt": "A circle has equation (x − 6)² + (y + 8)² = 25. What is the smallest y-coordinate on the circle?",
        "answer": -13,
        "hint": "Compare with (x − h)² + (y − k)² = r². Its center is (h, k).",
        "steps": [
          "Compare with (x − h)² + (y − k)² = r². Its center is (h, k).",
          "Subtract 5 from the center’s y-coordinate −8."
        ],
        "id": "algebra2.10.fextra0.1.2",
        "topic": [
          10,
          0
        ]
      }
    ]
  }
};
