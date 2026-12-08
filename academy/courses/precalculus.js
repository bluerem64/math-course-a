window.axisCourses ??= {};
window.axisCourses.precalculus = {
  "title": "Precalculus",
  "level": "Advanced",
  "hours": "80–100",
  "prereq": "Algebra 2",
  "prereqLong": "Algebra 2 and Geometry, including functions, radicals, exponential rules, and triangle ratios.",
  "intro": "Study trigonometry, vectors, and limits for calculus.",
  "accent": "#146c60",
  "soft": "#e3f3ec",
  "artAlt": "A teal sine wave on a coordinate grid marked in radians.",
  "lab": "Unit circle explorer",
  "labDescription": "Rotate a radius to connect an angle with its sine and cosine.",
  "outcomes": [
    "Analyze functions and their inverses, including rational and logarithmic models.",
    "Use identities, vectors, conics, and polar or parametric coordinates.",
    "Study sequences, limits, continuity, and instantaneous rates of change."
  ],
  "id": "precalculus",
  "units": [
    {
      "title": "Functions and their behavior",
      "summary": "Connect domain, transformations, composition, and inverses to the features of a graph.",
      "lessons": [
        {
          "title": "Read a function on its domain",
          "body": "A function assigns one output to each input in its domain. To find a real-valued formula's domain, require every square-root radicand to be nonnegative and every denominator to be nonzero. When both restrictions apply, intersect their solution sets. A graph may also have a smaller domain imposed by the situation it models.",
          "example": "Find the domain of f(x) = √(x − 1)/(x − 4).",
          "steps": [
            "The square root requires x − 1 ≥ 0, so x ≥ 1.",
            "The denominator excludes x = 4.",
            "Combine the conditions to obtain [1, 4) ∪ (4, ∞)."
          ],
          "activity": {
            "kind": "match",
            "title": "Match the results",
            "prompt": "Match each prompt with its correct result.",
            "pairs": [
              {
                "label": "What is the domain of √(7 − x)?",
                "answer": "(−∞, 7]"
              },
              {
                "label": "Which input is excluded from the domain of (x + 2)/(x² − 9)?",
                "answer": "−3"
              },
              {
                "label": "For f(x) = |x|, where is the vertex of y = −f(x + 4) + 2?",
                "answer": "(−4, 2)"
              }
            ],
            "hint": "A function assigns one output to each input in its domain.",
            "solution": "Read the worked example again to check the method."
          },
          "questions": [
            {
              "type": "choice",
              "prompt": "What is the domain of √(7 − x)?",
              "options": [
                "[7, ∞)",
                "(−∞, 7]",
                "(−∞, 7)",
                "All real numbers"
              ],
              "answer": "(−∞, 7]",
              "hint": "A function assigns one output to each input in its domain.",
              "steps": [
                "A function assigns one output to each input in its domain.",
                "A real square root requires 7 − x ≥ 0, or x ≤ 7."
              ],
              "id": "precalculus.1.1q0",
              "topic": [
                0,
                0
              ]
            },
            {
              "type": "order",
              "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Find the domain of f(x) = √(x − 1)/(x − 4).",
              "options": [
                "The square root requires x − 1 ≥ 0, so x ≥ 1.",
                "The denominator excludes x = 4.",
                "Combine the conditions to obtain [1, 4) ∪ (4, ∞)."
              ],
              "answer": [
                "The square root requires x − 1 ≥ 0, so x ≥ 1.",
                "The denominator excludes x = 4.",
                "Combine the conditions to obtain [1, 4) ∪ (4, ∞)."
              ],
              "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
              "steps": [
                "The square root requires x − 1 ≥ 0, so x ≥ 1.",
                "The denominator excludes x = 4.",
                "Combine the conditions to obtain [1, 4) ∪ (4, ∞)."
              ],
              "id": "precalculus.1.1q1",
              "topic": [
                0,
                0
              ]
            },
            {
              "type": "choice",
              "prompt": "Which input is excluded from the domain of (x + 2)/(x² − 9)?",
              "options": [
                "2",
                "0",
                "−3",
                "9"
              ],
              "answer": "−3",
              "hint": "A function assigns one output to each input in its domain.",
              "steps": [
                "A function assigns one output to each input in its domain.",
                "Both 3 and −3 make the denominator zero. Only −3 appears among the choices."
              ],
              "id": "precalculus.1.1q2",
              "topic": [
                0,
                0
              ]
            },
            {
              "type": "choice",
              "prompt": "For f(x) = |x|, where is the vertex of y = −f(x + 4) + 2?",
              "options": [
                "(4, 2)",
                "(−4, 2)",
                "(−4, −2)",
                "(2, −4)"
              ],
              "answer": "(−4, 2)",
              "hint": "A function assigns one output to each input in its domain.",
              "steps": [
                "A function assigns one output to each input in its domain.",
                "The inside absolute value is zero at x = −4. The vertical shift moves the vertex to y = 2."
              ],
              "id": "precalculus.1.1q3",
              "topic": [
                0,
                0
              ]
            },
            {
              "type": "multi",
              "prompt": "Select the inputs in the real domain of f(x) = √(9 − x²).",
              "options": [
                "−3",
                "0",
                "2",
                "4",
                "−5"
              ],
              "answer": [
                "−3",
                "0",
                "2"
              ],
              "hint": "Require 9 − x² ≥ 0 before evaluating the square root.",
              "steps": [
                "Require 9 − x² ≥ 0 before evaluating the square root.",
                "The solution is −3 ≤ x ≤ 3. Both endpoints are permitted."
              ],
              "id": "precalculus.1.1q4",
              "topic": [
                0,
                0
              ]
            }
          ],
          "mathWise": {
            "id": "1c7eILT2ELY",
            "title": "Domain, range and function symmetry"
          }
        },
        {
          "title": "Transform and compare graphs",
          "body": "In y = a f(b(x − h)) + k, a point (u, v) from the original graph moves to (h + u/b, k + av), provided b ≠ 0. Horizontal scaling comes from solving for the new input. A negative a reflects outputs across the horizontal axis before the vertical shift.",
          "example": "The graph of f contains (6, 5). Locate its image on y = −2f(3(x − 1)) + 4.",
          "steps": [
            "Match the inside input to 6 by solving 3(x − 1) = 6.",
            "This gives x = 3. Change the original output to −2(5) + 4 = −6.",
            "The transformed graph contains (3, −6)."
          ],
          "activity": {
            "kind": "match",
            "title": "Match the results",
            "prompt": "Match each prompt with its correct result.",
            "pairs": [
              {
                "label": "If (4, 3) lies on f, which point lies on y = f(x/2) + 1?",
                "answer": "(8, 4)"
              },
              {
                "label": "Which input is excluded from the domain of (x + 2)/(x² − 9)?",
                "answer": "−3"
              },
              {
                "label": "For f(x) = |x|, where is the vertex of y = −f(x + 4) + 2?",
                "answer": "(−4, 2)"
              }
            ],
            "hint": "In y = a f(b(x − h)) + k, a point (u, v) from the original graph moves to (h + u/b, k + av), provided b ≠ 0.",
            "solution": "Read the worked example again to check the method."
          },
          "questions": [
            {
              "type": "choice",
              "prompt": "If (4, 3) lies on f, which point lies on y = f(x/2) + 1?",
              "options": [
                "(2, 4)",
                "(8, 3)",
                "(8, 4)",
                "(2, 3)"
              ],
              "answer": "(8, 4)",
              "hint": "In y = a f(b(x − h)) + k, a point (u, v) from the original graph moves to (h + u/b, k + av), provided b ≠ 0.",
              "steps": [
                "In y = a f(b(x − h)) + k, a point (u, v) from the original graph moves to (h + u/b, k + av), provided b ≠ 0.",
                "Set x/2 = 4 to get x = 8, then add 1 to the original output."
              ],
              "id": "precalculus.1.2q0",
              "topic": [
                0,
                1
              ]
            },
            {
              "type": "order",
              "prompt": "Rebuild the worked solution in the sequence shown in your lesson. The graph of f contains (6, 5). Locate its image on y = −2f(3(x − 1)) + 4.",
              "options": [
                "Match the inside input to 6 by solving 3(x − 1) = 6.",
                "This gives x = 3. Change the original output to −2(5) + 4 = −6.",
                "The transformed graph contains (3, −6)."
              ],
              "answer": [
                "Match the inside input to 6 by solving 3(x − 1) = 6.",
                "This gives x = 3. Change the original output to −2(5) + 4 = −6.",
                "The transformed graph contains (3, −6)."
              ],
              "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
              "steps": [
                "Match the inside input to 6 by solving 3(x − 1) = 6.",
                "This gives x = 3. Change the original output to −2(5) + 4 = −6.",
                "The transformed graph contains (3, −6)."
              ],
              "id": "precalculus.1.2q1",
              "topic": [
                0,
                1
              ]
            },
            {
              "type": "choice",
              "prompt": "For f(x) = |x|, where is the vertex of y = −f(x + 4) + 2?",
              "options": [
                "(4, 2)",
                "(−4, 2)",
                "(−4, −2)",
                "(2, −4)"
              ],
              "answer": "(−4, 2)",
              "hint": "In y = a f(b(x − h)) + k, a point (u, v) from the original graph moves to (h + u/b, k + av), provided b ≠ 0.",
              "steps": [
                "In y = a f(b(x − h)) + k, a point (u, v) from the original graph moves to (h + u/b, k + av), provided b ≠ 0.",
                "The inside absolute value is zero at x = −4. The vertical shift moves the vertex to y = 2."
              ],
              "id": "precalculus.1.2q2",
              "topic": [
                0,
                1
              ]
            },
            {
              "type": "choice",
              "prompt": "If f(x) = 3x − 1 and g(x) = x², what is (g ∘ f)(2)?",
              "options": [
                "11",
                "5",
                "25",
                "35"
              ],
              "answer": "25",
              "hint": "In y = a f(b(x − h)) + k, a point (u, v) from the original graph moves to (h + u/b, k + av), provided b ≠ 0.",
              "steps": [
                "In y = a f(b(x − h)) + k, a point (u, v) from the original graph moves to (h + u/b, k + av), provided b ≠ 0.",
                "f(2) = 5 and g(5) = 25."
              ],
              "id": "precalculus.1.2q3",
              "topic": [
                0,
                1
              ]
            },
            {
              "type": "choice",
              "prompt": "What is the range of y = −(x − 5)² + 8?",
              "options": [
                "[8, ∞)",
                "(−∞, 8]",
                "[5, ∞)",
                "All real numbers"
              ],
              "answer": "(−∞, 8]",
              "hint": "In y = a f(b(x − h)) + k, a point (u, v) from the original graph moves to (h + u/b, k + av), provided b ≠ 0.",
              "steps": [
                "In y = a f(b(x − h)) + k, a point (u, v) from the original graph moves to (h + u/b, k + av), provided b ≠ 0.",
                "A squared quantity is nonnegative. Subtracting it from 8 produces any value at most 8."
              ],
              "id": "precalculus.1.2q4",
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
          "title": "Compose functions and check inputs",
          "body": "The composition (f ∘ g)(x) applies g first, then f. Its domain includes inputs where g is defined and where g(x) lies in the domain of f. Order matters because interchanging the functions changes both the formula and its allowable inputs.",
          "example": "Let f(t) = 1/(t − 3) and g(x) = √x. Find f(g(x)) and its domain.",
          "steps": [
            "Substitute √x for t to obtain 1/(√x − 3).",
            "The inner square root needs x ≥ 0. The outer denominator needs √x ≠ 3.",
            "The domain is [0, 9) ∪ (9, ∞)."
          ],
          "activity": {
            "kind": "match",
            "title": "Match the results",
            "prompt": "Match each prompt with its correct result.",
            "pairs": [
              {
                "label": "For f(x) = x² + 1 and g(x) = 2x, what is g(f(3))?",
                "answer": "20"
              },
              {
                "label": "Which input is excluded from the domain of (x + 2)/(x² − 9)?",
                "answer": "−3"
              },
              {
                "label": "For f(x) = |x|, where is the vertex of y = −f(x + 4) + 2?",
                "answer": "(−4, 2)"
              }
            ],
            "hint": "The composition (f ∘ g)(x) applies g first, then f.",
            "solution": "Read the worked example again to check the method."
          },
          "questions": [
            {
              "type": "choice",
              "prompt": "For f(x) = x² + 1 and g(x) = 2x, what is g(f(3))?",
              "options": [
                "37",
                "19",
                "20",
                "10"
              ],
              "answer": "20",
              "hint": "The composition (f ∘ g)(x) applies g first, then f.",
              "steps": [
                "The composition (f ∘ g)(x) applies g first, then f.",
                "First f(3) = 10. Applying g to that output gives 20."
              ],
              "id": "precalculus.1.3q0",
              "topic": [
                0,
                2
              ]
            },
            {
              "type": "order",
              "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Let f(t) = 1/(t − 3) and g(x) = √x. Find f(g(x)) and its domain.",
              "options": [
                "Substitute √x for t to obtain 1/(√x − 3).",
                "The inner square root needs x ≥ 0. The outer denominator needs √x ≠ 3.",
                "The domain is [0, 9) ∪ (9, ∞)."
              ],
              "answer": [
                "Substitute √x for t to obtain 1/(√x − 3).",
                "The inner square root needs x ≥ 0. The outer denominator needs √x ≠ 3.",
                "The domain is [0, 9) ∪ (9, ∞)."
              ],
              "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
              "steps": [
                "Substitute √x for t to obtain 1/(√x − 3).",
                "The inner square root needs x ≥ 0. The outer denominator needs √x ≠ 3.",
                "The domain is [0, 9) ∪ (9, ∞)."
              ],
              "id": "precalculus.1.3q1",
              "topic": [
                0,
                2
              ]
            },
            {
              "type": "choice",
              "prompt": "If f(x) = 3x − 1 and g(x) = x², what is (g ∘ f)(2)?",
              "options": [
                "11",
                "5",
                "25",
                "35"
              ],
              "answer": "25",
              "hint": "The composition (f ∘ g)(x) applies g first, then f.",
              "steps": [
                "The composition (f ∘ g)(x) applies g first, then f.",
                "f(2) = 5 and g(5) = 25."
              ],
              "id": "precalculus.1.3q2",
              "topic": [
                0,
                2
              ]
            },
            {
              "type": "choice",
              "prompt": "What is the range of y = −(x − 5)² + 8?",
              "options": [
                "[8, ∞)",
                "(−∞, 8]",
                "[5, ∞)",
                "All real numbers"
              ],
              "answer": "(−∞, 8]",
              "hint": "The composition (f ∘ g)(x) applies g first, then f.",
              "steps": [
                "The composition (f ∘ g)(x) applies g first, then f.",
                "A squared quantity is nonnegative. Subtracting it from 8 produces any value at most 8."
              ],
              "id": "precalculus.1.3q3",
              "topic": [
                0,
                2
              ]
            },
            {
              "type": "choice",
              "prompt": "Which restriction makes f(x) = x² one-to-one?",
              "options": [
                "All real x",
                "−2 ≤ x ≤ 2",
                "x ≠ 0",
                "x ≥ 0"
              ],
              "answer": "x ≥ 0",
              "hint": "The composition (f ∘ g)(x) applies g first, then f.",
              "steps": [
                "The composition (f ∘ g)(x) applies g first, then f.",
                "On the nonnegative half-line x² increases, so each output has exactly one preimage."
              ],
              "id": "precalculus.1.3q4",
              "topic": [
                0,
                2
              ]
            }
          ],
          "mathWise": {
            "id": "tZRfNSZ1Gww",
            "title": "Function composition and domain restrictions"
          }
        },
        {
          "title": "Build an inverse",
          "body": "An inverse function undoes a one-to-one function. Swap the input and output and solve for the new output. The inverse's domain is the original range. A quadratic needs a restricted domain to make it one-to-one, which also determines which square-root branch to use.",
          "example": "Invert f(x) = (x − 2)² + 3 on x ≥ 2.",
          "steps": [
            "Write y = (x − 2)² + 3. Since x − 2 ≥ 0, take the positive square root.",
            "Solving gives x = 2 + √(y − 3).",
            "Thus f⁻¹(x) = 2 + √(x − 3), defined for x ≥ 3."
          ],
          "activity": {
            "kind": "match",
            "title": "Match the results",
            "prompt": "Match each prompt with its correct result.",
            "pairs": [
              {
                "label": "What is the inverse of f(x) = (x + 1)³ − 2?",
                "answer": "∛(x + 2) − 1"
              },
              {
                "label": "Which input is excluded from the domain of (x + 2)/(x² − 9)?",
                "answer": "−3"
              },
              {
                "label": "For f(x) = |x|, where is the vertex of y = −f(x + 4) + 2?",
                "answer": "(−4, 2)"
              }
            ],
            "hint": "An inverse function undoes a one-to-one function.",
            "solution": "Read the worked example again to check the method."
          },
          "questions": [
            {
              "type": "choice",
              "prompt": "What is the inverse of f(x) = (x + 1)³ − 2?",
              "options": [
                "∛(x + 2) − 1",
                "∛(x − 2) + 1",
                "(x + 2)³ − 1",
                "∛(x + 1) − 2"
              ],
              "answer": "∛(x + 2) − 1",
              "hint": "An inverse function undoes a one-to-one function.",
              "steps": [
                "An inverse function undoes a one-to-one function.",
                "Undo the subtraction, take the cube root, then undo the addition."
              ],
              "id": "precalculus.1.4q0",
              "topic": [
                0,
                3
              ]
            },
            {
              "type": "order",
              "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Invert f(x) = (x − 2)² + 3 on x ≥ 2.",
              "options": [
                "Write y = (x − 2)² + 3. Since x − 2 ≥ 0, take the positive square root.",
                "Solving gives x = 2 + √(y − 3).",
                "Thus f⁻¹(x) = 2 + √(x − 3), defined for x ≥ 3."
              ],
              "answer": [
                "Write y = (x − 2)² + 3. Since x − 2 ≥ 0, take the positive square root.",
                "Solving gives x = 2 + √(y − 3).",
                "Thus f⁻¹(x) = 2 + √(x − 3), defined for x ≥ 3."
              ],
              "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
              "steps": [
                "Write y = (x − 2)² + 3. Since x − 2 ≥ 0, take the positive square root.",
                "Solving gives x = 2 + √(y − 3).",
                "Thus f⁻¹(x) = 2 + √(x − 3), defined for x ≥ 3."
              ],
              "id": "precalculus.1.4q1",
              "topic": [
                0,
                3
              ]
            },
            {
              "type": "choice",
              "prompt": "What is the range of y = −(x − 5)² + 8?",
              "options": [
                "[8, ∞)",
                "(−∞, 8]",
                "[5, ∞)",
                "All real numbers"
              ],
              "answer": "(−∞, 8]",
              "hint": "An inverse function undoes a one-to-one function.",
              "steps": [
                "An inverse function undoes a one-to-one function.",
                "A squared quantity is nonnegative. Subtracting it from 8 produces any value at most 8."
              ],
              "id": "precalculus.1.4q2",
              "topic": [
                0,
                3
              ]
            },
            {
              "type": "choice",
              "prompt": "Which restriction makes f(x) = x² one-to-one?",
              "options": [
                "All real x",
                "−2 ≤ x ≤ 2",
                "x ≠ 0",
                "x ≥ 0"
              ],
              "answer": "x ≥ 0",
              "hint": "An inverse function undoes a one-to-one function.",
              "steps": [
                "An inverse function undoes a one-to-one function.",
                "On the nonnegative half-line x² increases, so each output has exactly one preimage."
              ],
              "id": "precalculus.1.4q3",
              "topic": [
                0,
                3
              ]
            },
            {
              "type": "choice",
              "prompt": "Which input is excluded from the domain of (x + 2)/(x² − 9)?",
              "options": [
                "2",
                "0",
                "−3",
                "9"
              ],
              "answer": "−3",
              "hint": "An inverse function undoes a one-to-one function.",
              "steps": [
                "An inverse function undoes a one-to-one function.",
                "Both 3 and −3 make the denominator zero. Only −3 appears among the choices."
              ],
              "id": "precalculus.1.4q4",
              "topic": [
                0,
                3
              ]
            }
          ],
          "mathWise": {
            "id": "2zeYEx4eTdc",
            "title": "Inverse functions and one-to-one tests"
          }
        }
      ],
      "practiceTest": {
        "count": 12,
        "questions": [
          {
            "type": "choice",
            "prompt": "What is the domain of √(7 − x)?",
            "options": [
              "[7, ∞)",
              "(−∞, 7]",
              "(−∞, 7)",
              "All real numbers"
            ],
            "answer": "(−∞, 7]",
            "hint": "A function assigns one output to each input in its domain.",
            "steps": [
              "A function assigns one output to each input in its domain.",
              "A real square root requires 7 − x ≥ 0, or x ≤ 7."
            ],
            "id": "precalculus.1.1p0",
            "topic": [
              0,
              0
            ]
          },
          {
            "type": "order",
            "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Find the domain of f(x) = √(x − 1)/(x − 4).",
            "options": [
              "The square root requires x − 1 ≥ 0, so x ≥ 1.",
              "The denominator excludes x = 4.",
              "Combine the conditions to obtain [1, 4) ∪ (4, ∞)."
            ],
            "answer": [
              "The square root requires x − 1 ≥ 0, so x ≥ 1.",
              "The denominator excludes x = 4.",
              "Combine the conditions to obtain [1, 4) ∪ (4, ∞)."
            ],
            "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
            "steps": [
              "The square root requires x − 1 ≥ 0, so x ≥ 1.",
              "The denominator excludes x = 4.",
              "Combine the conditions to obtain [1, 4) ∪ (4, ∞)."
            ],
            "id": "precalculus.1.1p1",
            "topic": [
              0,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "Which input is excluded from the domain of (x + 2)/(x² − 9)?",
            "options": [
              "2",
              "0",
              "−3",
              "9"
            ],
            "answer": "−3",
            "hint": "A function assigns one output to each input in its domain.",
            "steps": [
              "A function assigns one output to each input in its domain.",
              "Both 3 and −3 make the denominator zero. Only −3 appears among the choices."
            ],
            "id": "precalculus.1.1p2",
            "topic": [
              0,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "For f(x) = |x|, where is the vertex of y = −f(x + 4) + 2?",
            "options": [
              "(4, 2)",
              "(−4, 2)",
              "(−4, −2)",
              "(2, −4)"
            ],
            "answer": "(−4, 2)",
            "hint": "A function assigns one output to each input in its domain.",
            "steps": [
              "A function assigns one output to each input in its domain.",
              "The inside absolute value is zero at x = −4. The vertical shift moves the vertex to y = 2."
            ],
            "id": "precalculus.1.1p3",
            "topic": [
              0,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "If f(x) = 3x − 1 and g(x) = x², what is (g ∘ f)(2)?",
            "options": [
              "11",
              "5",
              "25",
              "35"
            ],
            "answer": "25",
            "hint": "A function assigns one output to each input in its domain.",
            "steps": [
              "A function assigns one output to each input in its domain.",
              "f(2) = 5 and g(5) = 25."
            ],
            "id": "precalculus.1.1p4",
            "topic": [
              0,
              0
            ]
          },
          {
            "type": "multi",
            "prompt": "Select the inputs in the real domain of f(x) = √(9 − x²).",
            "options": [
              "−3",
              "0",
              "2",
              "4",
              "−5"
            ],
            "answer": [
              "−3",
              "0",
              "2"
            ],
            "hint": "Require 9 − x² ≥ 0 before evaluating the square root.",
            "steps": [
              "Require 9 − x² ≥ 0 before evaluating the square root.",
              "The solution is −3 ≤ x ≤ 3. Both endpoints are permitted."
            ],
            "id": "precalculus.1.1pco2",
            "topic": [
              0,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "If (4, 3) lies on f, which point lies on y = f(x/2) + 1?",
            "options": [
              "(2, 4)",
              "(8, 3)",
              "(8, 4)",
              "(2, 3)"
            ],
            "answer": "(8, 4)",
            "hint": "In y = a f(b(x − h)) + k, a point (u, v) from the original graph moves to (h + u/b, k + av), provided b ≠ 0.",
            "steps": [
              "In y = a f(b(x − h)) + k, a point (u, v) from the original graph moves to (h + u/b, k + av), provided b ≠ 0.",
              "Set x/2 = 4 to get x = 8, then add 1 to the original output."
            ],
            "id": "precalculus.1.2p0",
            "topic": [
              0,
              1
            ]
          },
          {
            "type": "order",
            "prompt": "Rebuild the worked solution in the sequence shown in your lesson. The graph of f contains (6, 5). Locate its image on y = −2f(3(x − 1)) + 4.",
            "options": [
              "Match the inside input to 6 by solving 3(x − 1) = 6.",
              "This gives x = 3. Change the original output to −2(5) + 4 = −6.",
              "The transformed graph contains (3, −6)."
            ],
            "answer": [
              "Match the inside input to 6 by solving 3(x − 1) = 6.",
              "This gives x = 3. Change the original output to −2(5) + 4 = −6.",
              "The transformed graph contains (3, −6)."
            ],
            "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
            "steps": [
              "Match the inside input to 6 by solving 3(x − 1) = 6.",
              "This gives x = 3. Change the original output to −2(5) + 4 = −6.",
              "The transformed graph contains (3, −6)."
            ],
            "id": "precalculus.1.2p1",
            "topic": [
              0,
              1
            ]
          },
          {
            "type": "choice",
            "prompt": "What is the range of y = −(x − 5)² + 8?",
            "options": [
              "[8, ∞)",
              "(−∞, 8]",
              "[5, ∞)",
              "All real numbers"
            ],
            "answer": "(−∞, 8]",
            "hint": "In y = a f(b(x − h)) + k, a point (u, v) from the original graph moves to (h + u/b, k + av), provided b ≠ 0.",
            "steps": [
              "In y = a f(b(x − h)) + k, a point (u, v) from the original graph moves to (h + u/b, k + av), provided b ≠ 0.",
              "A squared quantity is nonnegative. Subtracting it from 8 produces any value at most 8."
            ],
            "id": "precalculus.1.2p4",
            "topic": [
              0,
              1
            ]
          },
          {
            "type": "choice",
            "prompt": "For f(x) = x² + 1 and g(x) = 2x, what is g(f(3))?",
            "options": [
              "37",
              "19",
              "20",
              "10"
            ],
            "answer": "20",
            "hint": "The composition (f ∘ g)(x) applies g first, then f.",
            "steps": [
              "The composition (f ∘ g)(x) applies g first, then f.",
              "First f(3) = 10. Applying g to that output gives 20."
            ],
            "id": "precalculus.1.3p0",
            "topic": [
              0,
              2
            ]
          },
          {
            "type": "order",
            "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Let f(t) = 1/(t − 3) and g(x) = √x. Find f(g(x)) and its domain.",
            "options": [
              "Substitute √x for t to obtain 1/(√x − 3).",
              "The inner square root needs x ≥ 0. The outer denominator needs √x ≠ 3.",
              "The domain is [0, 9) ∪ (9, ∞)."
            ],
            "answer": [
              "Substitute √x for t to obtain 1/(√x − 3).",
              "The inner square root needs x ≥ 0. The outer denominator needs √x ≠ 3.",
              "The domain is [0, 9) ∪ (9, ∞)."
            ],
            "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
            "steps": [
              "Substitute √x for t to obtain 1/(√x − 3).",
              "The inner square root needs x ≥ 0. The outer denominator needs √x ≠ 3.",
              "The domain is [0, 9) ∪ (9, ∞)."
            ],
            "id": "precalculus.1.3p1",
            "topic": [
              0,
              2
            ]
          },
          {
            "type": "choice",
            "prompt": "Which restriction makes f(x) = x² one-to-one?",
            "options": [
              "All real x",
              "−2 ≤ x ≤ 2",
              "x ≠ 0",
              "x ≥ 0"
            ],
            "answer": "x ≥ 0",
            "hint": "The composition (f ∘ g)(x) applies g first, then f.",
            "steps": [
              "The composition (f ∘ g)(x) applies g first, then f.",
              "On the nonnegative half-line x² increases, so each output has exactly one preimage."
            ],
            "id": "precalculus.1.3p4",
            "topic": [
              0,
              2
            ]
          },
          {
            "type": "choice",
            "prompt": "What is the inverse of f(x) = (x + 1)³ − 2?",
            "options": [
              "∛(x + 2) − 1",
              "∛(x − 2) + 1",
              "(x + 2)³ − 1",
              "∛(x + 1) − 2"
            ],
            "answer": "∛(x + 2) − 1",
            "hint": "An inverse function undoes a one-to-one function.",
            "steps": [
              "An inverse function undoes a one-to-one function.",
              "Undo the subtraction, take the cube root, then undo the addition."
            ],
            "id": "precalculus.1.4p0",
            "topic": [
              0,
              3
            ]
          },
          {
            "type": "order",
            "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Invert f(x) = (x − 2)² + 3 on x ≥ 2.",
            "options": [
              "Write y = (x − 2)² + 3. Since x − 2 ≥ 0, take the positive square root.",
              "Solving gives x = 2 + √(y − 3).",
              "Thus f⁻¹(x) = 2 + √(x − 3), defined for x ≥ 3."
            ],
            "answer": [
              "Write y = (x − 2)² + 3. Since x − 2 ≥ 0, take the positive square root.",
              "Solving gives x = 2 + √(y − 3).",
              "Thus f⁻¹(x) = 2 + √(x − 3), defined for x ≥ 3."
            ],
            "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
            "steps": [
              "Write y = (x − 2)² + 3. Since x − 2 ≥ 0, take the positive square root.",
              "Solving gives x = 2 + √(y − 3).",
              "Thus f⁻¹(x) = 2 + √(x − 3), defined for x ≥ 3."
            ],
            "id": "precalculus.1.4p1",
            "topic": [
              0,
              3
            ]
          },
          {
            "type": "numeric",
            "prompt": "On all real inputs let f(x) = 3x + 5. Find f⁻¹(5).",
            "answer": 0,
            "hint": "A nonzero slope makes this function one-to-one. The inverse undoes the addition before it undoes multiplication.",
            "steps": [
              "A nonzero slope makes this function one-to-one. The inverse undoes the addition before it undoes multiplication.",
              "Zero is the input whose output is 5."
            ],
            "id": "precalculus.0.pextra0.0.0",
            "topic": [
              0,
              3
            ]
          },
          {
            "type": "numeric",
            "prompt": "On all real inputs let f(x) = 3x + 5. Find f⁻¹(11).",
            "answer": 2,
            "hint": "A nonzero slope makes this function one-to-one. The inverse undoes the addition before it undoes multiplication.",
            "steps": [
              "A nonzero slope makes this function one-to-one. The inverse undoes the addition before it undoes multiplication.",
              "Subtract 5 and divide the result 6 by 3."
            ],
            "id": "precalculus.0.pextra0.0.1",
            "topic": [
              0,
              3
            ]
          },
          {
            "type": "numeric",
            "prompt": "On all real inputs let f(x) = 3x + 5. Find the value of f⁻¹(f(4)).",
            "answer": 4,
            "hint": "A nonzero slope makes this function one-to-one. The inverse undoes the addition before it undoes multiplication.",
            "steps": [
              "A nonzero slope makes this function one-to-one. The inverse undoes the addition before it undoes multiplication.",
              "The inverse returns the original input."
            ],
            "id": "precalculus.0.pextra0.0.2",
            "topic": [
              0,
              3
            ]
          },
          {
            "type": "numeric",
            "prompt": "On all real inputs let f(x) = 5x + 7. Find f⁻¹(7).",
            "answer": 0,
            "hint": "A nonzero slope makes this function one-to-one. The inverse undoes the addition before it undoes multiplication.",
            "steps": [
              "A nonzero slope makes this function one-to-one. The inverse undoes the addition before it undoes multiplication.",
              "Zero is the input whose output is 7."
            ],
            "id": "precalculus.0.pextra0.1.0",
            "topic": [
              0,
              3
            ]
          },
          {
            "type": "numeric",
            "prompt": "On all real inputs let f(x) = 5x + 7. Find f⁻¹(17).",
            "answer": 2,
            "hint": "A nonzero slope makes this function one-to-one. The inverse undoes the addition before it undoes multiplication.",
            "steps": [
              "A nonzero slope makes this function one-to-one. The inverse undoes the addition before it undoes multiplication.",
              "Subtract 7 and divide the result 10 by 5."
            ],
            "id": "precalculus.0.pextra0.1.1",
            "topic": [
              0,
              3
            ]
          },
          {
            "type": "numeric",
            "prompt": "On all real inputs let f(x) = 5x + 7. Find the value of f⁻¹(f(6)).",
            "answer": 6,
            "hint": "A nonzero slope makes this function one-to-one. The inverse undoes the addition before it undoes multiplication.",
            "steps": [
              "A nonzero slope makes this function one-to-one. The inverse undoes the addition before it undoes multiplication.",
              "The inverse returns the original input."
            ],
            "id": "precalculus.0.pextra0.1.2",
            "topic": [
              0,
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
            "prompt": "What is the domain of √(7 − x)?",
            "options": [
              "[7, ∞)",
              "(−∞, 7]",
              "(−∞, 7)",
              "All real numbers"
            ],
            "answer": "(−∞, 7]",
            "hint": "A function assigns one output to each input in its domain.",
            "steps": [
              "A function assigns one output to each input in its domain.",
              "A real square root requires 7 − x ≥ 0, or x ≤ 7."
            ],
            "id": "precalculus.1.1e0",
            "topic": [
              0,
              0
            ]
          },
          {
            "type": "order",
            "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Find the domain of f(x) = √(x − 1)/(x − 4).",
            "options": [
              "The square root requires x − 1 ≥ 0, so x ≥ 1.",
              "The denominator excludes x = 4.",
              "Combine the conditions to obtain [1, 4) ∪ (4, ∞)."
            ],
            "answer": [
              "The square root requires x − 1 ≥ 0, so x ≥ 1.",
              "The denominator excludes x = 4.",
              "Combine the conditions to obtain [1, 4) ∪ (4, ∞)."
            ],
            "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
            "steps": [
              "The square root requires x − 1 ≥ 0, so x ≥ 1.",
              "The denominator excludes x = 4.",
              "Combine the conditions to obtain [1, 4) ∪ (4, ∞)."
            ],
            "id": "precalculus.1.1e1",
            "topic": [
              0,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "Which input is excluded from the domain of (x + 2)/(x² − 9)?",
            "options": [
              "2",
              "0",
              "−3",
              "9"
            ],
            "answer": "−3",
            "hint": "A function assigns one output to each input in its domain.",
            "steps": [
              "A function assigns one output to each input in its domain.",
              "Both 3 and −3 make the denominator zero. Only −3 appears among the choices."
            ],
            "id": "precalculus.1.1e2",
            "topic": [
              0,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "For f(x) = |x|, where is the vertex of y = −f(x + 4) + 2?",
            "options": [
              "(4, 2)",
              "(−4, 2)",
              "(−4, −2)",
              "(2, −4)"
            ],
            "answer": "(−4, 2)",
            "hint": "A function assigns one output to each input in its domain.",
            "steps": [
              "A function assigns one output to each input in its domain.",
              "The inside absolute value is zero at x = −4. The vertical shift moves the vertex to y = 2."
            ],
            "id": "precalculus.1.1e3",
            "topic": [
              0,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "If f(x) = 3x − 1 and g(x) = x², what is (g ∘ f)(2)?",
            "options": [
              "11",
              "5",
              "25",
              "35"
            ],
            "answer": "25",
            "hint": "A function assigns one output to each input in its domain.",
            "steps": [
              "A function assigns one output to each input in its domain.",
              "f(2) = 5 and g(5) = 25."
            ],
            "id": "precalculus.1.1e4",
            "topic": [
              0,
              0
            ]
          },
          {
            "type": "multi",
            "prompt": "Select the inputs in the real domain of f(x) = √(9 − x²).",
            "options": [
              "−3",
              "0",
              "2",
              "4",
              "−5"
            ],
            "answer": [
              "−3",
              "0",
              "2"
            ],
            "hint": "Require 9 − x² ≥ 0 before evaluating the square root.",
            "steps": [
              "Require 9 − x² ≥ 0 before evaluating the square root.",
              "The solution is −3 ≤ x ≤ 3. Both endpoints are permitted."
            ],
            "id": "precalculus.1.1eco2",
            "topic": [
              0,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "If (4, 3) lies on f, which point lies on y = f(x/2) + 1?",
            "options": [
              "(2, 4)",
              "(8, 3)",
              "(8, 4)",
              "(2, 3)"
            ],
            "answer": "(8, 4)",
            "hint": "In y = a f(b(x − h)) + k, a point (u, v) from the original graph moves to (h + u/b, k + av), provided b ≠ 0.",
            "steps": [
              "In y = a f(b(x − h)) + k, a point (u, v) from the original graph moves to (h + u/b, k + av), provided b ≠ 0.",
              "Set x/2 = 4 to get x = 8, then add 1 to the original output."
            ],
            "id": "precalculus.1.2e0",
            "topic": [
              0,
              1
            ]
          },
          {
            "type": "order",
            "prompt": "Rebuild the worked solution in the sequence shown in your lesson. The graph of f contains (6, 5). Locate its image on y = −2f(3(x − 1)) + 4.",
            "options": [
              "Match the inside input to 6 by solving 3(x − 1) = 6.",
              "This gives x = 3. Change the original output to −2(5) + 4 = −6.",
              "The transformed graph contains (3, −6)."
            ],
            "answer": [
              "Match the inside input to 6 by solving 3(x − 1) = 6.",
              "This gives x = 3. Change the original output to −2(5) + 4 = −6.",
              "The transformed graph contains (3, −6)."
            ],
            "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
            "steps": [
              "Match the inside input to 6 by solving 3(x − 1) = 6.",
              "This gives x = 3. Change the original output to −2(5) + 4 = −6.",
              "The transformed graph contains (3, −6)."
            ],
            "id": "precalculus.1.2e1",
            "topic": [
              0,
              1
            ]
          },
          {
            "type": "choice",
            "prompt": "What is the range of y = −(x − 5)² + 8?",
            "options": [
              "[8, ∞)",
              "(−∞, 8]",
              "[5, ∞)",
              "All real numbers"
            ],
            "answer": "(−∞, 8]",
            "hint": "In y = a f(b(x − h)) + k, a point (u, v) from the original graph moves to (h + u/b, k + av), provided b ≠ 0.",
            "steps": [
              "In y = a f(b(x − h)) + k, a point (u, v) from the original graph moves to (h + u/b, k + av), provided b ≠ 0.",
              "A squared quantity is nonnegative. Subtracting it from 8 produces any value at most 8."
            ],
            "id": "precalculus.1.2e4",
            "topic": [
              0,
              1
            ]
          },
          {
            "type": "choice",
            "prompt": "For f(x) = x² + 1 and g(x) = 2x, what is g(f(3))?",
            "options": [
              "37",
              "19",
              "20",
              "10"
            ],
            "answer": "20",
            "hint": "The composition (f ∘ g)(x) applies g first, then f.",
            "steps": [
              "The composition (f ∘ g)(x) applies g first, then f.",
              "First f(3) = 10. Applying g to that output gives 20."
            ],
            "id": "precalculus.1.3e0",
            "topic": [
              0,
              2
            ]
          },
          {
            "type": "order",
            "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Let f(t) = 1/(t − 3) and g(x) = √x. Find f(g(x)) and its domain.",
            "options": [
              "Substitute √x for t to obtain 1/(√x − 3).",
              "The inner square root needs x ≥ 0. The outer denominator needs √x ≠ 3.",
              "The domain is [0, 9) ∪ (9, ∞)."
            ],
            "answer": [
              "Substitute √x for t to obtain 1/(√x − 3).",
              "The inner square root needs x ≥ 0. The outer denominator needs √x ≠ 3.",
              "The domain is [0, 9) ∪ (9, ∞)."
            ],
            "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
            "steps": [
              "Substitute √x for t to obtain 1/(√x − 3).",
              "The inner square root needs x ≥ 0. The outer denominator needs √x ≠ 3.",
              "The domain is [0, 9) ∪ (9, ∞)."
            ],
            "id": "precalculus.1.3e1",
            "topic": [
              0,
              2
            ]
          },
          {
            "type": "choice",
            "prompt": "Which restriction makes f(x) = x² one-to-one?",
            "options": [
              "All real x",
              "−2 ≤ x ≤ 2",
              "x ≠ 0",
              "x ≥ 0"
            ],
            "answer": "x ≥ 0",
            "hint": "The composition (f ∘ g)(x) applies g first, then f.",
            "steps": [
              "The composition (f ∘ g)(x) applies g first, then f.",
              "On the nonnegative half-line x² increases, so each output has exactly one preimage."
            ],
            "id": "precalculus.1.3e4",
            "topic": [
              0,
              2
            ]
          },
          {
            "type": "choice",
            "prompt": "What is the inverse of f(x) = (x + 1)³ − 2?",
            "options": [
              "∛(x + 2) − 1",
              "∛(x − 2) + 1",
              "(x + 2)³ − 1",
              "∛(x + 1) − 2"
            ],
            "answer": "∛(x + 2) − 1",
            "hint": "An inverse function undoes a one-to-one function.",
            "steps": [
              "An inverse function undoes a one-to-one function.",
              "Undo the subtraction, take the cube root, then undo the addition."
            ],
            "id": "precalculus.1.4e0",
            "topic": [
              0,
              3
            ]
          },
          {
            "type": "order",
            "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Invert f(x) = (x − 2)² + 3 on x ≥ 2.",
            "options": [
              "Write y = (x − 2)² + 3. Since x − 2 ≥ 0, take the positive square root.",
              "Solving gives x = 2 + √(y − 3).",
              "Thus f⁻¹(x) = 2 + √(x − 3), defined for x ≥ 3."
            ],
            "answer": [
              "Write y = (x − 2)² + 3. Since x − 2 ≥ 0, take the positive square root.",
              "Solving gives x = 2 + √(y − 3).",
              "Thus f⁻¹(x) = 2 + √(x − 3), defined for x ≥ 3."
            ],
            "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
            "steps": [
              "Write y = (x − 2)² + 3. Since x − 2 ≥ 0, take the positive square root.",
              "Solving gives x = 2 + √(y − 3).",
              "Thus f⁻¹(x) = 2 + √(x − 3), defined for x ≥ 3."
            ],
            "id": "precalculus.1.4e1",
            "topic": [
              0,
              3
            ]
          },
          {
            "type": "choice",
            "prompt": "What is the domain of √(7 − x)?",
            "options": [
              "[7, ∞)",
              "(−∞, 7]",
              "(−∞, 7)",
              "All real numbers"
            ],
            "answer": "(−∞, 7]",
            "hint": "A function assigns one output to each input in its domain.",
            "steps": [
              "A function assigns one output to each input in its domain.",
              "A real square root requires 7 − x ≥ 0, or x ≤ 7."
            ],
            "id": "precalculus.0.er0.0",
            "topic": [
              0,
              0
            ]
          },
          {
            "type": "order",
            "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Find the domain of f(x) = √(x − 1)/(x − 4).",
            "options": [
              "The square root requires x − 1 ≥ 0, so x ≥ 1.",
              "The denominator excludes x = 4.",
              "Combine the conditions to obtain [1, 4) ∪ (4, ∞)."
            ],
            "answer": [
              "The square root requires x − 1 ≥ 0, so x ≥ 1.",
              "The denominator excludes x = 4.",
              "Combine the conditions to obtain [1, 4) ∪ (4, ∞)."
            ],
            "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
            "steps": [
              "The square root requires x − 1 ≥ 0, so x ≥ 1.",
              "The denominator excludes x = 4.",
              "Combine the conditions to obtain [1, 4) ∪ (4, ∞)."
            ],
            "id": "precalculus.0.er0.1",
            "topic": [
              0,
              0
            ]
          },
          {
            "type": "numeric",
            "prompt": "On all real inputs let f(x) = 7x + 9. Find f⁻¹(9).",
            "answer": 0,
            "hint": "A nonzero slope makes this function one-to-one. The inverse undoes the addition before it undoes multiplication.",
            "steps": [
              "A nonzero slope makes this function one-to-one. The inverse undoes the addition before it undoes multiplication.",
              "Zero is the input whose output is 9."
            ],
            "id": "precalculus.0.eextra0.0.0",
            "topic": [
              0,
              3
            ]
          },
          {
            "type": "numeric",
            "prompt": "On all real inputs let f(x) = 7x + 9. Find f⁻¹(23).",
            "answer": 2,
            "hint": "A nonzero slope makes this function one-to-one. The inverse undoes the addition before it undoes multiplication.",
            "steps": [
              "A nonzero slope makes this function one-to-one. The inverse undoes the addition before it undoes multiplication.",
              "Subtract 9 and divide the result 14 by 7."
            ],
            "id": "precalculus.0.eextra0.0.1",
            "topic": [
              0,
              3
            ]
          },
          {
            "type": "numeric",
            "prompt": "On all real inputs let f(x) = 7x + 9. Find the value of f⁻¹(f(8)).",
            "answer": 8,
            "hint": "A nonzero slope makes this function one-to-one. The inverse undoes the addition before it undoes multiplication.",
            "steps": [
              "A nonzero slope makes this function one-to-one. The inverse undoes the addition before it undoes multiplication.",
              "The inverse returns the original input."
            ],
            "id": "precalculus.0.eextra0.0.2",
            "topic": [
              0,
              3
            ]
          },
          {
            "type": "numeric",
            "prompt": "On all real inputs let f(x) = 9x + 11. Find f⁻¹(11).",
            "answer": 0,
            "hint": "A nonzero slope makes this function one-to-one. The inverse undoes the addition before it undoes multiplication.",
            "steps": [
              "A nonzero slope makes this function one-to-one. The inverse undoes the addition before it undoes multiplication.",
              "Zero is the input whose output is 11."
            ],
            "id": "precalculus.0.eextra0.1.0",
            "topic": [
              0,
              3
            ]
          },
          {
            "type": "numeric",
            "prompt": "On all real inputs let f(x) = 9x + 11. Find f⁻¹(29).",
            "answer": 2,
            "hint": "A nonzero slope makes this function one-to-one. The inverse undoes the addition before it undoes multiplication.",
            "steps": [
              "A nonzero slope makes this function one-to-one. The inverse undoes the addition before it undoes multiplication.",
              "Subtract 11 and divide the result 18 by 9."
            ],
            "id": "precalculus.0.eextra0.1.1",
            "topic": [
              0,
              3
            ]
          },
          {
            "type": "numeric",
            "prompt": "On all real inputs let f(x) = 9x + 11. Find the value of f⁻¹(f(10)).",
            "answer": 10,
            "hint": "A nonzero slope makes this function one-to-one. The inverse undoes the addition before it undoes multiplication.",
            "steps": [
              "A nonzero slope makes this function one-to-one. The inverse undoes the addition before it undoes multiplication.",
              "The inverse returns the original input."
            ],
            "id": "precalculus.0.eextra0.1.2",
            "topic": [
              0,
              3
            ]
          }
        ]
      }
    },
    {
      "title": "Polynomial and rational functions",
      "summary": "Predict end behavior, locate real and complex zeros, and distinguish holes from asymptotes.",
      "lessons": [
        {
          "title": "Trace zeros and end behavior",
          "body": "For a polynomial, the leading term controls both ends of the graph. A real zero of odd multiplicity changes the sign of the polynomial. A zero of even multiplicity keeps the signs on the two sides the same. These tests let you sketch a graph without sampling many points.",
          "example": "Describe P(x) = −(x + 2)²(x − 1).",
          "steps": [
            "Its leading term is −x³. The left end rises and the right end falls.",
            "At −2 the even multiplicity makes the graph touch the axis and turn back.",
            "At 1 the multiplicity is one, so the graph crosses the axis."
          ],
          "activity": {
            "kind": "match",
            "title": "Match the results",
            "prompt": "Match each prompt with its correct result.",
            "pairs": [
              {
                "label": "For (x − 3)³(x + 1)², where does the graph cross the x-axis?",
                "answer": "3 only"
              },
              {
                "label": "What is the right-end behavior of −3x⁴ + x?",
                "answer": "Falls without bound"
              },
              {
                "label": "If dividing P(x) by x − 5 leaves remainder 7, what is P(5)?",
                "answer": "7"
              }
            ],
            "hint": "For a polynomial, the leading term controls both ends of the graph.",
            "solution": "Read the worked example again to check the method."
          },
          "questions": [
            {
              "type": "choice",
              "prompt": "For (x − 3)³(x + 1)², where does the graph cross the x-axis?",
              "options": [
                "−1 only",
                "3 only",
                "Both −1 and 3",
                "Neither zero"
              ],
              "answer": "3 only",
              "hint": "For a polynomial, the leading term controls both ends of the graph.",
              "steps": [
                "For a polynomial, the leading term controls both ends of the graph.",
                "Only the zero at 3 has odd multiplicity."
              ],
              "id": "precalculus.2.1q0",
              "topic": [
                1,
                0
              ]
            },
            {
              "type": "order",
              "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Describe P(x) = −(x + 2)²(x − 1).",
              "options": [
                "Its leading term is −x³. The left end rises and the right end falls.",
                "At −2 the even multiplicity makes the graph touch the axis and turn back.",
                "At 1 the multiplicity is one, so the graph crosses the axis."
              ],
              "answer": [
                "Its leading term is −x³. The left end rises and the right end falls.",
                "At −2 the even multiplicity makes the graph touch the axis and turn back.",
                "At 1 the multiplicity is one, so the graph crosses the axis."
              ],
              "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
              "steps": [
                "Its leading term is −x³. The left end rises and the right end falls.",
                "At −2 the even multiplicity makes the graph touch the axis and turn back.",
                "At 1 the multiplicity is one, so the graph crosses the axis."
              ],
              "id": "precalculus.2.1q1",
              "topic": [
                1,
                0
              ]
            },
            {
              "type": "choice",
              "prompt": "What is the right-end behavior of −3x⁴ + x?",
              "options": [
                "Rises without bound",
                "Approaches zero",
                "Falls without bound",
                "Approaches −3"
              ],
              "answer": "Falls without bound",
              "hint": "For a polynomial, the leading term controls both ends of the graph.",
              "steps": [
                "For a polynomial, the leading term controls both ends of the graph.",
                "For large positive x the highest-degree term is large and negative."
              ],
              "id": "precalculus.2.1q2",
              "topic": [
                1,
                0
              ]
            },
            {
              "type": "choice",
              "prompt": "If dividing P(x) by x − 5 leaves remainder 7, what is P(5)?",
              "options": [
                "5",
                "7",
                "0",
                "35"
              ],
              "answer": "7",
              "hint": "For a polynomial, the leading term controls both ends of the graph.",
              "steps": [
                "For a polynomial, the leading term controls both ends of the graph.",
                "The remainder theorem gives P(5) = 7."
              ],
              "id": "precalculus.2.1q3",
              "topic": [
                1,
                0
              ]
            },
            {
              "type": "choice",
              "prompt": "Which monic quadratic has zeros 3 ± 2i?",
              "options": [
                "x² − 6x + 13",
                "x² − 6x + 5",
                "x² + 6x + 13",
                "x² − 3x + 4"
              ],
              "answer": "x² − 6x + 13",
              "hint": "For a polynomial, the leading term controls both ends of the graph.",
              "steps": [
                "For a polynomial, the leading term controls both ends of the graph.",
                "The product is (x − 3)² + 4 = x² − 6x + 13."
              ],
              "id": "precalculus.2.1q4",
              "topic": [
                1,
                0
              ]
            }
          ],
          "mathWise": {
            "id": "RJc73pCo_X4",
            "title": "Polynomial zeros and multiplicity"
          }
        },
        {
          "title": "Factor with the remainder theorem",
          "body": "Dividing P(x) by x − r produces a remainder of P(r). If that value is zero, x − r is a factor. For integer coefficients, the rational root theorem lists candidate rational zeros as signed ratios of factors of the constant to factors of the leading coefficient. Use substitution or division to test candidates.",
          "example": "Factor x³ − 4x² + x + 6.",
          "steps": [
            "P(2) = 8 − 16 + 2 + 6 = 0, so x − 2 is a factor.",
            "Dividing by x − 2 gives x² − 2x − 3.",
            "Factor the quotient to obtain (x − 2)(x − 3)(x + 1)."
          ],
          "activity": {
            "kind": "match",
            "title": "Match the results",
            "prompt": "Match each prompt with its correct result.",
            "pairs": [
              {
                "label": "What is the remainder when x³ + 2x − 1 is divided by x + 2?",
                "answer": "−13"
              },
              {
                "label": "What is the right-end behavior of −3x⁴ + x?",
                "answer": "Falls without bound"
              },
              {
                "label": "If dividing P(x) by x − 5 leaves remainder 7, what is P(5)?",
                "answer": "7"
              }
            ],
            "hint": "Dividing P(x) by x − r produces a remainder of P(r).",
            "solution": "Read the worked example again to check the method."
          },
          "questions": [
            {
              "type": "choice",
              "prompt": "What is the remainder when x³ + 2x − 1 is divided by x + 2?",
              "options": [
                "−13",
                "−5",
                "3",
                "11"
              ],
              "answer": "−13",
              "hint": "Dividing P(x) by x − r produces a remainder of P(r).",
              "steps": [
                "Dividing P(x) by x − r produces a remainder of P(r).",
                "Evaluate at −2 to get −8 − 4 − 1 = −13."
              ],
              "id": "precalculus.2.2q0",
              "topic": [
                1,
                1
              ]
            },
            {
              "type": "order",
              "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Factor x³ − 4x² + x + 6.",
              "options": [
                "P(2) = 8 − 16 + 2 + 6 = 0, so x − 2 is a factor.",
                "Dividing by x − 2 gives x² − 2x − 3.",
                "Factor the quotient to obtain (x − 2)(x − 3)(x + 1)."
              ],
              "answer": [
                "P(2) = 8 − 16 + 2 + 6 = 0, so x − 2 is a factor.",
                "Dividing by x − 2 gives x² − 2x − 3.",
                "Factor the quotient to obtain (x − 2)(x − 3)(x + 1)."
              ],
              "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
              "steps": [
                "P(2) = 8 − 16 + 2 + 6 = 0, so x − 2 is a factor.",
                "Dividing by x − 2 gives x² − 2x − 3.",
                "Factor the quotient to obtain (x − 2)(x − 3)(x + 1)."
              ],
              "id": "precalculus.2.2q1",
              "topic": [
                1,
                1
              ]
            },
            {
              "type": "choice",
              "prompt": "If dividing P(x) by x − 5 leaves remainder 7, what is P(5)?",
              "options": [
                "5",
                "7",
                "0",
                "35"
              ],
              "answer": "7",
              "hint": "Dividing P(x) by x − r produces a remainder of P(r).",
              "steps": [
                "Dividing P(x) by x − r produces a remainder of P(r).",
                "The remainder theorem gives P(5) = 7."
              ],
              "id": "precalculus.2.2q2",
              "topic": [
                1,
                1
              ]
            },
            {
              "type": "choice",
              "prompt": "Which monic quadratic has zeros 3 ± 2i?",
              "options": [
                "x² − 6x + 13",
                "x² − 6x + 5",
                "x² + 6x + 13",
                "x² − 3x + 4"
              ],
              "answer": "x² − 6x + 13",
              "hint": "Dividing P(x) by x − r produces a remainder of P(r).",
              "steps": [
                "Dividing P(x) by x − r produces a remainder of P(r).",
                "The product is (x − 3)² + 4 = x² − 6x + 13."
              ],
              "id": "precalculus.2.2q3",
              "topic": [
                1,
                1
              ]
            },
            {
              "type": "choice",
              "prompt": "Where is the hole of (x² − 4)/(x − 2)?",
              "options": [
                "(−2, 0)",
                "(2, 0)",
                "(4, 2)",
                "(2, 4)"
              ],
              "answer": "(2, 4)",
              "hint": "Dividing P(x) by x − r produces a remainder of P(r).",
              "steps": [
                "Dividing P(x) by x − r produces a remainder of P(r).",
                "The simplified function is x + 2, with x = 2 excluded."
              ],
              "id": "precalculus.2.2q4",
              "topic": [
                1,
                1
              ]
            }
          ],
          "mathWise": {
            "id": "AWCQBLthbNI",
            "title": "Polynomial division and factor theorem"
          }
        },
        {
          "title": "Account for complex roots",
          "body": "A degree-n polynomial has n complex zeros counted with multiplicity. For polynomials with real coefficients, nonreal zeros come in conjugate pairs a + bi and a − bi. Multiplying their linear factors produces a real quadratic factor.",
          "example": "Build a monic cubic with zeros −1, 2 + i and 2 − i.",
          "steps": [
            "Multiply the conjugate factors to get (x − 2)² + 1 = x² − 4x + 5.",
            "The zero −1 adds the factor x + 1.",
            "The cubic is (x + 1)(x² − 4x + 5) = x³ − 3x² + x + 5."
          ],
          "activity": {
            "kind": "match",
            "title": "Match the results",
            "prompt": "Match each prompt with its correct result.",
            "pairs": [
              {
                "label": "A real-coefficient quartic has zeros 2, −3, and 1 + 4i. What is the fourth?",
                "answer": "1 − 4i"
              },
              {
                "label": "What is the right-end behavior of −3x⁴ + x?",
                "answer": "Falls without bound"
              },
              {
                "label": "If dividing P(x) by x − 5 leaves remainder 7, what is P(5)?",
                "answer": "7"
              }
            ],
            "hint": "A degree-n polynomial has n complex zeros counted with multiplicity.",
            "solution": "Read the worked example again to check the method."
          },
          "questions": [
            {
              "type": "choice",
              "prompt": "A real-coefficient quartic has zeros 2, −3, and 1 + 4i. What is the fourth?",
              "options": [
                "−1 + 4i",
                "1 − 4i",
                "−1 − 4i",
                "4 + i"
              ],
              "answer": "1 − 4i",
              "hint": "A degree-n polynomial has n complex zeros counted with multiplicity.",
              "steps": [
                "A degree-n polynomial has n complex zeros counted with multiplicity.",
                "The conjugate of 1 + 4i is 1 − 4i."
              ],
              "id": "precalculus.2.3q0",
              "topic": [
                1,
                2
              ]
            },
            {
              "type": "order",
              "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Build a monic cubic with zeros −1, 2 + i and 2 − i.",
              "options": [
                "Multiply the conjugate factors to get (x − 2)² + 1 = x² − 4x + 5.",
                "The zero −1 adds the factor x + 1.",
                "The cubic is (x + 1)(x² − 4x + 5) = x³ − 3x² + x + 5."
              ],
              "answer": [
                "Multiply the conjugate factors to get (x − 2)² + 1 = x² − 4x + 5.",
                "The zero −1 adds the factor x + 1.",
                "The cubic is (x + 1)(x² − 4x + 5) = x³ − 3x² + x + 5."
              ],
              "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
              "steps": [
                "Multiply the conjugate factors to get (x − 2)² + 1 = x² − 4x + 5.",
                "The zero −1 adds the factor x + 1.",
                "The cubic is (x + 1)(x² − 4x + 5) = x³ − 3x² + x + 5."
              ],
              "id": "precalculus.2.3q1",
              "topic": [
                1,
                2
              ]
            },
            {
              "type": "choice",
              "prompt": "Which monic quadratic has zeros 3 ± 2i?",
              "options": [
                "x² − 6x + 13",
                "x² − 6x + 5",
                "x² + 6x + 13",
                "x² − 3x + 4"
              ],
              "answer": "x² − 6x + 13",
              "hint": "A degree-n polynomial has n complex zeros counted with multiplicity.",
              "steps": [
                "A degree-n polynomial has n complex zeros counted with multiplicity.",
                "The product is (x − 3)² + 4 = x² − 6x + 13."
              ],
              "id": "precalculus.2.3q2",
              "topic": [
                1,
                2
              ]
            },
            {
              "type": "choice",
              "prompt": "Where is the hole of (x² − 4)/(x − 2)?",
              "options": [
                "(−2, 0)",
                "(2, 0)",
                "(4, 2)",
                "(2, 4)"
              ],
              "answer": "(2, 4)",
              "hint": "A degree-n polynomial has n complex zeros counted with multiplicity.",
              "steps": [
                "A degree-n polynomial has n complex zeros counted with multiplicity.",
                "The simplified function is x + 2, with x = 2 excluded."
              ],
              "id": "precalculus.2.3q3",
              "topic": [
                1,
                2
              ]
            },
            {
              "type": "choice",
              "prompt": "What is the horizontal asymptote of (6x² + 1)/(2x² − x + 1)?",
              "options": [
                "y = 0",
                "y = 2",
                "y = 3",
                "x = 3"
              ],
              "answer": "y = 3",
              "hint": "A degree-n polynomial has n complex zeros counted with multiplicity.",
              "steps": [
                "A degree-n polynomial has n complex zeros counted with multiplicity.",
                "Equal degrees give the ratio of leading coefficients, 6/2 = 3."
              ],
              "id": "precalculus.2.3q4",
              "topic": [
                1,
                2
              ]
            }
          ]
        },
        {
          "title": "Graph rational functions",
          "body": "Factor the numerator and denominator first. A canceled denominator zero creates a hole if the simplified formula has a finite value there. A surviving denominator zero gives a vertical asymptote. Use degree comparison or polynomial division to find a horizontal or slant asymptote.",
          "example": "Analyze R(x) = (x² − 1)/(x² − 3x + 2).",
          "steps": [
            "Factor to get (x − 1)(x + 1)/[(x − 1)(x − 2)]. Keep x ≠ 1, 2.",
            "The simplified expression at x = 1 equals −2, so the hole is (1, −2). The surviving factor gives x = 2 as a vertical asymptote.",
            "Both degrees are two and the leading coefficients agree, so the horizontal asymptote is y = 1."
          ],
          "activity": {
            "kind": "match",
            "title": "Match the results",
            "prompt": "Match each prompt with its correct result.",
            "pairs": [
              {
                "label": "What is the slant asymptote of (x² + x + 2)/x?",
                "answer": "y = x + 1"
              },
              {
                "label": "What is the right-end behavior of −3x⁴ + x?",
                "answer": "Falls without bound"
              },
              {
                "label": "If dividing P(x) by x − 5 leaves remainder 7, what is P(5)?",
                "answer": "7"
              }
            ],
            "hint": "Factor the numerator and denominator first.",
            "solution": "Read the worked example again to check the method."
          },
          "questions": [
            {
              "type": "choice",
              "prompt": "What is the slant asymptote of (x² + x + 2)/x?",
              "options": [
                "y = x − 1",
                "y = 2x",
                "y = x + 1",
                "y = x + 2"
              ],
              "answer": "y = x + 1",
              "hint": "Factor the numerator and denominator first.",
              "steps": [
                "Factor the numerator and denominator first.",
                "Divide to obtain x + 1 + 2/x. The final term approaches zero at both ends."
              ],
              "id": "precalculus.2.4q0",
              "topic": [
                1,
                3
              ]
            },
            {
              "type": "order",
              "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Analyze R(x) = (x² − 1)/(x² − 3x + 2).",
              "options": [
                "Factor to get (x − 1)(x + 1)/[(x − 1)(x − 2)]. Keep x ≠ 1, 2.",
                "The simplified expression at x = 1 equals −2, so the hole is (1, −2). The surviving factor gives x = 2 as a vertical asymptote.",
                "Both degrees are two and the leading coefficients agree, so the horizontal asymptote is y = 1."
              ],
              "answer": [
                "Factor to get (x − 1)(x + 1)/[(x − 1)(x − 2)]. Keep x ≠ 1, 2.",
                "The simplified expression at x = 1 equals −2, so the hole is (1, −2). The surviving factor gives x = 2 as a vertical asymptote.",
                "Both degrees are two and the leading coefficients agree, so the horizontal asymptote is y = 1."
              ],
              "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
              "steps": [
                "Factor to get (x − 1)(x + 1)/[(x − 1)(x − 2)]. Keep x ≠ 1, 2.",
                "The simplified expression at x = 1 equals −2, so the hole is (1, −2). The surviving factor gives x = 2 as a vertical asymptote.",
                "Both degrees are two and the leading coefficients agree, so the horizontal asymptote is y = 1."
              ],
              "id": "precalculus.2.4q1",
              "topic": [
                1,
                3
              ]
            },
            {
              "type": "choice",
              "prompt": "Where is the hole of (x² − 4)/(x − 2)?",
              "options": [
                "(−2, 0)",
                "(2, 0)",
                "(4, 2)",
                "(2, 4)"
              ],
              "answer": "(2, 4)",
              "hint": "Factor the numerator and denominator first.",
              "steps": [
                "Factor the numerator and denominator first.",
                "The simplified function is x + 2, with x = 2 excluded."
              ],
              "id": "precalculus.2.4q2",
              "topic": [
                1,
                3
              ]
            },
            {
              "type": "choice",
              "prompt": "What is the horizontal asymptote of (6x² + 1)/(2x² − x + 1)?",
              "options": [
                "y = 0",
                "y = 2",
                "y = 3",
                "x = 3"
              ],
              "answer": "y = 3",
              "hint": "Factor the numerator and denominator first.",
              "steps": [
                "Factor the numerator and denominator first.",
                "Equal degrees give the ratio of leading coefficients, 6/2 = 3."
              ],
              "id": "precalculus.2.4q3",
              "topic": [
                1,
                3
              ]
            },
            {
              "type": "choice",
              "prompt": "What is the right-end behavior of −3x⁴ + x?",
              "options": [
                "Rises without bound",
                "Approaches zero",
                "Falls without bound",
                "Approaches −3"
              ],
              "answer": "Falls without bound",
              "hint": "Factor the numerator and denominator first.",
              "steps": [
                "Factor the numerator and denominator first.",
                "For large positive x the highest-degree term is large and negative."
              ],
              "id": "precalculus.2.4q4",
              "topic": [
                1,
                3
              ]
            }
          ],
          "mathWise": {
            "id": "p7o-bmp-Ijc",
            "title": "Rational graphs and asymptotes"
          }
        }
      ],
      "practiceTest": {
        "count": 12,
        "questions": [
          {
            "type": "choice",
            "prompt": "For (x − 3)³(x + 1)², where does the graph cross the x-axis?",
            "options": [
              "−1 only",
              "3 only",
              "Both −1 and 3",
              "Neither zero"
            ],
            "answer": "3 only",
            "hint": "For a polynomial, the leading term controls both ends of the graph.",
            "steps": [
              "For a polynomial, the leading term controls both ends of the graph.",
              "Only the zero at 3 has odd multiplicity."
            ],
            "id": "precalculus.2.1p0",
            "topic": [
              1,
              0
            ]
          },
          {
            "type": "order",
            "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Describe P(x) = −(x + 2)²(x − 1).",
            "options": [
              "Its leading term is −x³. The left end rises and the right end falls.",
              "At −2 the even multiplicity makes the graph touch the axis and turn back.",
              "At 1 the multiplicity is one, so the graph crosses the axis."
            ],
            "answer": [
              "Its leading term is −x³. The left end rises and the right end falls.",
              "At −2 the even multiplicity makes the graph touch the axis and turn back.",
              "At 1 the multiplicity is one, so the graph crosses the axis."
            ],
            "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
            "steps": [
              "Its leading term is −x³. The left end rises and the right end falls.",
              "At −2 the even multiplicity makes the graph touch the axis and turn back.",
              "At 1 the multiplicity is one, so the graph crosses the axis."
            ],
            "id": "precalculus.2.1p1",
            "topic": [
              1,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "What is the right-end behavior of −3x⁴ + x?",
            "options": [
              "Rises without bound",
              "Approaches zero",
              "Falls without bound",
              "Approaches −3"
            ],
            "answer": "Falls without bound",
            "hint": "For a polynomial, the leading term controls both ends of the graph.",
            "steps": [
              "For a polynomial, the leading term controls both ends of the graph.",
              "For large positive x the highest-degree term is large and negative."
            ],
            "id": "precalculus.2.1p2",
            "topic": [
              1,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "If dividing P(x) by x − 5 leaves remainder 7, what is P(5)?",
            "options": [
              "5",
              "7",
              "0",
              "35"
            ],
            "answer": "7",
            "hint": "For a polynomial, the leading term controls both ends of the graph.",
            "steps": [
              "For a polynomial, the leading term controls both ends of the graph.",
              "The remainder theorem gives P(5) = 7."
            ],
            "id": "precalculus.2.1p3",
            "topic": [
              1,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "Which monic quadratic has zeros 3 ± 2i?",
            "options": [
              "x² − 6x + 13",
              "x² − 6x + 5",
              "x² + 6x + 13",
              "x² − 3x + 4"
            ],
            "answer": "x² − 6x + 13",
            "hint": "For a polynomial, the leading term controls both ends of the graph.",
            "steps": [
              "For a polynomial, the leading term controls both ends of the graph.",
              "The product is (x − 3)² + 4 = x² − 6x + 13."
            ],
            "id": "precalculus.2.1p4",
            "topic": [
              1,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "What is the remainder when x³ + 2x − 1 is divided by x + 2?",
            "options": [
              "−13",
              "−5",
              "3",
              "11"
            ],
            "answer": "−13",
            "hint": "Dividing P(x) by x − r produces a remainder of P(r).",
            "steps": [
              "Dividing P(x) by x − r produces a remainder of P(r).",
              "Evaluate at −2 to get −8 − 4 − 1 = −13."
            ],
            "id": "precalculus.2.2p0",
            "topic": [
              1,
              1
            ]
          },
          {
            "type": "order",
            "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Factor x³ − 4x² + x + 6.",
            "options": [
              "P(2) = 8 − 16 + 2 + 6 = 0, so x − 2 is a factor.",
              "Dividing by x − 2 gives x² − 2x − 3.",
              "Factor the quotient to obtain (x − 2)(x − 3)(x + 1)."
            ],
            "answer": [
              "P(2) = 8 − 16 + 2 + 6 = 0, so x − 2 is a factor.",
              "Dividing by x − 2 gives x² − 2x − 3.",
              "Factor the quotient to obtain (x − 2)(x − 3)(x + 1)."
            ],
            "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
            "steps": [
              "P(2) = 8 − 16 + 2 + 6 = 0, so x − 2 is a factor.",
              "Dividing by x − 2 gives x² − 2x − 3.",
              "Factor the quotient to obtain (x − 2)(x − 3)(x + 1)."
            ],
            "id": "precalculus.2.2p1",
            "topic": [
              1,
              1
            ]
          },
          {
            "type": "choice",
            "prompt": "Where is the hole of (x² − 4)/(x − 2)?",
            "options": [
              "(−2, 0)",
              "(2, 0)",
              "(4, 2)",
              "(2, 4)"
            ],
            "answer": "(2, 4)",
            "hint": "Dividing P(x) by x − r produces a remainder of P(r).",
            "steps": [
              "Dividing P(x) by x − r produces a remainder of P(r).",
              "The simplified function is x + 2, with x = 2 excluded."
            ],
            "id": "precalculus.2.2p4",
            "topic": [
              1,
              1
            ]
          },
          {
            "type": "choice",
            "prompt": "A real-coefficient quartic has zeros 2, −3, and 1 + 4i. What is the fourth?",
            "options": [
              "−1 + 4i",
              "1 − 4i",
              "−1 − 4i",
              "4 + i"
            ],
            "answer": "1 − 4i",
            "hint": "A degree-n polynomial has n complex zeros counted with multiplicity.",
            "steps": [
              "A degree-n polynomial has n complex zeros counted with multiplicity.",
              "The conjugate of 1 + 4i is 1 − 4i."
            ],
            "id": "precalculus.2.3p0",
            "topic": [
              1,
              2
            ]
          },
          {
            "type": "order",
            "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Build a monic cubic with zeros −1, 2 + i and 2 − i.",
            "options": [
              "Multiply the conjugate factors to get (x − 2)² + 1 = x² − 4x + 5.",
              "The zero −1 adds the factor x + 1.",
              "The cubic is (x + 1)(x² − 4x + 5) = x³ − 3x² + x + 5."
            ],
            "answer": [
              "Multiply the conjugate factors to get (x − 2)² + 1 = x² − 4x + 5.",
              "The zero −1 adds the factor x + 1.",
              "The cubic is (x + 1)(x² − 4x + 5) = x³ − 3x² + x + 5."
            ],
            "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
            "steps": [
              "Multiply the conjugate factors to get (x − 2)² + 1 = x² − 4x + 5.",
              "The zero −1 adds the factor x + 1.",
              "The cubic is (x + 1)(x² − 4x + 5) = x³ − 3x² + x + 5."
            ],
            "id": "precalculus.2.3p1",
            "topic": [
              1,
              2
            ]
          },
          {
            "type": "choice",
            "prompt": "What is the horizontal asymptote of (6x² + 1)/(2x² − x + 1)?",
            "options": [
              "y = 0",
              "y = 2",
              "y = 3",
              "x = 3"
            ],
            "answer": "y = 3",
            "hint": "A degree-n polynomial has n complex zeros counted with multiplicity.",
            "steps": [
              "A degree-n polynomial has n complex zeros counted with multiplicity.",
              "Equal degrees give the ratio of leading coefficients, 6/2 = 3."
            ],
            "id": "precalculus.2.3p4",
            "topic": [
              1,
              2
            ]
          },
          {
            "type": "choice",
            "prompt": "What is the slant asymptote of (x² + x + 2)/x?",
            "options": [
              "y = x − 1",
              "y = 2x",
              "y = x + 1",
              "y = x + 2"
            ],
            "answer": "y = x + 1",
            "hint": "Factor the numerator and denominator first.",
            "steps": [
              "Factor the numerator and denominator first.",
              "Divide to obtain x + 1 + 2/x. The final term approaches zero at both ends."
            ],
            "id": "precalculus.2.4p0",
            "topic": [
              1,
              3
            ]
          },
          {
            "type": "order",
            "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Analyze R(x) = (x² − 1)/(x² − 3x + 2).",
            "options": [
              "Factor to get (x − 1)(x + 1)/[(x − 1)(x − 2)]. Keep x ≠ 1, 2.",
              "The simplified expression at x = 1 equals −2, so the hole is (1, −2). The surviving factor gives x = 2 as a vertical asymptote.",
              "Both degrees are two and the leading coefficients agree, so the horizontal asymptote is y = 1."
            ],
            "answer": [
              "Factor to get (x − 1)(x + 1)/[(x − 1)(x − 2)]. Keep x ≠ 1, 2.",
              "The simplified expression at x = 1 equals −2, so the hole is (1, −2). The surviving factor gives x = 2 as a vertical asymptote.",
              "Both degrees are two and the leading coefficients agree, so the horizontal asymptote is y = 1."
            ],
            "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
            "steps": [
              "Factor to get (x − 1)(x + 1)/[(x − 1)(x − 2)]. Keep x ≠ 1, 2.",
              "The simplified expression at x = 1 equals −2, so the hole is (1, −2). The surviving factor gives x = 2 as a vertical asymptote.",
              "Both degrees are two and the leading coefficients agree, so the horizontal asymptote is y = 1."
            ],
            "id": "precalculus.2.4p1",
            "topic": [
              1,
              3
            ]
          },
          {
            "type": "numeric",
            "prompt": "Let P(x) = (x − 3)²(x + 5)³. What is the degree?",
            "answer": 5,
            "hint": "An even-multiplicity root touches the axis locally. An odd-multiplicity root crosses it. The degree adds the exponents of the factors.",
            "steps": [
              "An even-multiplicity root touches the axis locally. An odd-multiplicity root crosses it. The degree adds the exponents of the factors.",
              "Add the multiplicities, 2 and 3."
            ],
            "id": "precalculus.1.pextra0.0.0",
            "topic": [
              1,
              0
            ]
          },
          {
            "type": "numeric",
            "prompt": "Let P(x) = (x − 3)²(x + 5)³. At what x-value does the graph cross the axis?",
            "answer": -5,
            "hint": "An even-multiplicity root touches the axis locally. An odd-multiplicity root crosses it. The degree adds the exponents of the factors.",
            "steps": [
              "An even-multiplicity root touches the axis locally. An odd-multiplicity root crosses it. The degree adds the exponents of the factors.",
              "The root −5 has odd multiplicity 3."
            ],
            "id": "precalculus.1.pextra0.0.1",
            "topic": [
              1,
              0
            ]
          },
          {
            "type": "numeric",
            "prompt": "Let P(x) = (x − 3)²(x + 5)³. At what x-value does the graph touch without crossing?",
            "answer": 3,
            "hint": "An even-multiplicity root touches the axis locally. An odd-multiplicity root crosses it. The degree adds the exponents of the factors.",
            "steps": [
              "An even-multiplicity root touches the axis locally. An odd-multiplicity root crosses it. The degree adds the exponents of the factors.",
              "The root 3 has even multiplicity 2."
            ],
            "id": "precalculus.1.pextra0.0.2",
            "topic": [
              1,
              0
            ]
          },
          {
            "type": "numeric",
            "prompt": "Let P(x) = (x − 5)²(x + 7)³. What is the degree?",
            "answer": 5,
            "hint": "An even-multiplicity root touches the axis locally. An odd-multiplicity root crosses it. The degree adds the exponents of the factors.",
            "steps": [
              "An even-multiplicity root touches the axis locally. An odd-multiplicity root crosses it. The degree adds the exponents of the factors.",
              "Add the multiplicities, 2 and 3."
            ],
            "id": "precalculus.1.pextra0.1.0",
            "topic": [
              1,
              0
            ]
          },
          {
            "type": "numeric",
            "prompt": "Let P(x) = (x − 5)²(x + 7)³. At what x-value does the graph cross the axis?",
            "answer": -7,
            "hint": "An even-multiplicity root touches the axis locally. An odd-multiplicity root crosses it. The degree adds the exponents of the factors.",
            "steps": [
              "An even-multiplicity root touches the axis locally. An odd-multiplicity root crosses it. The degree adds the exponents of the factors.",
              "The root −7 has odd multiplicity 3."
            ],
            "id": "precalculus.1.pextra0.1.1",
            "topic": [
              1,
              0
            ]
          },
          {
            "type": "numeric",
            "prompt": "Let P(x) = (x − 5)²(x + 7)³. At what x-value does the graph touch without crossing?",
            "answer": 5,
            "hint": "An even-multiplicity root touches the axis locally. An odd-multiplicity root crosses it. The degree adds the exponents of the factors.",
            "steps": [
              "An even-multiplicity root touches the axis locally. An odd-multiplicity root crosses it. The degree adds the exponents of the factors.",
              "The root 5 has even multiplicity 2."
            ],
            "id": "precalculus.1.pextra0.1.2",
            "topic": [
              1,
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
            "prompt": "For (x − 3)³(x + 1)², where does the graph cross the x-axis?",
            "options": [
              "−1 only",
              "3 only",
              "Both −1 and 3",
              "Neither zero"
            ],
            "answer": "3 only",
            "hint": "For a polynomial, the leading term controls both ends of the graph.",
            "steps": [
              "For a polynomial, the leading term controls both ends of the graph.",
              "Only the zero at 3 has odd multiplicity."
            ],
            "id": "precalculus.2.1e0",
            "topic": [
              1,
              0
            ]
          },
          {
            "type": "order",
            "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Describe P(x) = −(x + 2)²(x − 1).",
            "options": [
              "Its leading term is −x³. The left end rises and the right end falls.",
              "At −2 the even multiplicity makes the graph touch the axis and turn back.",
              "At 1 the multiplicity is one, so the graph crosses the axis."
            ],
            "answer": [
              "Its leading term is −x³. The left end rises and the right end falls.",
              "At −2 the even multiplicity makes the graph touch the axis and turn back.",
              "At 1 the multiplicity is one, so the graph crosses the axis."
            ],
            "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
            "steps": [
              "Its leading term is −x³. The left end rises and the right end falls.",
              "At −2 the even multiplicity makes the graph touch the axis and turn back.",
              "At 1 the multiplicity is one, so the graph crosses the axis."
            ],
            "id": "precalculus.2.1e1",
            "topic": [
              1,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "What is the right-end behavior of −3x⁴ + x?",
            "options": [
              "Rises without bound",
              "Approaches zero",
              "Falls without bound",
              "Approaches −3"
            ],
            "answer": "Falls without bound",
            "hint": "For a polynomial, the leading term controls both ends of the graph.",
            "steps": [
              "For a polynomial, the leading term controls both ends of the graph.",
              "For large positive x the highest-degree term is large and negative."
            ],
            "id": "precalculus.2.1e2",
            "topic": [
              1,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "If dividing P(x) by x − 5 leaves remainder 7, what is P(5)?",
            "options": [
              "5",
              "7",
              "0",
              "35"
            ],
            "answer": "7",
            "hint": "For a polynomial, the leading term controls both ends of the graph.",
            "steps": [
              "For a polynomial, the leading term controls both ends of the graph.",
              "The remainder theorem gives P(5) = 7."
            ],
            "id": "precalculus.2.1e3",
            "topic": [
              1,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "Which monic quadratic has zeros 3 ± 2i?",
            "options": [
              "x² − 6x + 13",
              "x² − 6x + 5",
              "x² + 6x + 13",
              "x² − 3x + 4"
            ],
            "answer": "x² − 6x + 13",
            "hint": "For a polynomial, the leading term controls both ends of the graph.",
            "steps": [
              "For a polynomial, the leading term controls both ends of the graph.",
              "The product is (x − 3)² + 4 = x² − 6x + 13."
            ],
            "id": "precalculus.2.1e4",
            "topic": [
              1,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "What is the remainder when x³ + 2x − 1 is divided by x + 2?",
            "options": [
              "−13",
              "−5",
              "3",
              "11"
            ],
            "answer": "−13",
            "hint": "Dividing P(x) by x − r produces a remainder of P(r).",
            "steps": [
              "Dividing P(x) by x − r produces a remainder of P(r).",
              "Evaluate at −2 to get −8 − 4 − 1 = −13."
            ],
            "id": "precalculus.2.2e0",
            "topic": [
              1,
              1
            ]
          },
          {
            "type": "order",
            "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Factor x³ − 4x² + x + 6.",
            "options": [
              "P(2) = 8 − 16 + 2 + 6 = 0, so x − 2 is a factor.",
              "Dividing by x − 2 gives x² − 2x − 3.",
              "Factor the quotient to obtain (x − 2)(x − 3)(x + 1)."
            ],
            "answer": [
              "P(2) = 8 − 16 + 2 + 6 = 0, so x − 2 is a factor.",
              "Dividing by x − 2 gives x² − 2x − 3.",
              "Factor the quotient to obtain (x − 2)(x − 3)(x + 1)."
            ],
            "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
            "steps": [
              "P(2) = 8 − 16 + 2 + 6 = 0, so x − 2 is a factor.",
              "Dividing by x − 2 gives x² − 2x − 3.",
              "Factor the quotient to obtain (x − 2)(x − 3)(x + 1)."
            ],
            "id": "precalculus.2.2e1",
            "topic": [
              1,
              1
            ]
          },
          {
            "type": "choice",
            "prompt": "Where is the hole of (x² − 4)/(x − 2)?",
            "options": [
              "(−2, 0)",
              "(2, 0)",
              "(4, 2)",
              "(2, 4)"
            ],
            "answer": "(2, 4)",
            "hint": "Dividing P(x) by x − r produces a remainder of P(r).",
            "steps": [
              "Dividing P(x) by x − r produces a remainder of P(r).",
              "The simplified function is x + 2, with x = 2 excluded."
            ],
            "id": "precalculus.2.2e4",
            "topic": [
              1,
              1
            ]
          },
          {
            "type": "choice",
            "prompt": "A real-coefficient quartic has zeros 2, −3, and 1 + 4i. What is the fourth?",
            "options": [
              "−1 + 4i",
              "1 − 4i",
              "−1 − 4i",
              "4 + i"
            ],
            "answer": "1 − 4i",
            "hint": "A degree-n polynomial has n complex zeros counted with multiplicity.",
            "steps": [
              "A degree-n polynomial has n complex zeros counted with multiplicity.",
              "The conjugate of 1 + 4i is 1 − 4i."
            ],
            "id": "precalculus.2.3e0",
            "topic": [
              1,
              2
            ]
          },
          {
            "type": "order",
            "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Build a monic cubic with zeros −1, 2 + i and 2 − i.",
            "options": [
              "Multiply the conjugate factors to get (x − 2)² + 1 = x² − 4x + 5.",
              "The zero −1 adds the factor x + 1.",
              "The cubic is (x + 1)(x² − 4x + 5) = x³ − 3x² + x + 5."
            ],
            "answer": [
              "Multiply the conjugate factors to get (x − 2)² + 1 = x² − 4x + 5.",
              "The zero −1 adds the factor x + 1.",
              "The cubic is (x + 1)(x² − 4x + 5) = x³ − 3x² + x + 5."
            ],
            "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
            "steps": [
              "Multiply the conjugate factors to get (x − 2)² + 1 = x² − 4x + 5.",
              "The zero −1 adds the factor x + 1.",
              "The cubic is (x + 1)(x² − 4x + 5) = x³ − 3x² + x + 5."
            ],
            "id": "precalculus.2.3e1",
            "topic": [
              1,
              2
            ]
          },
          {
            "type": "choice",
            "prompt": "What is the horizontal asymptote of (6x² + 1)/(2x² − x + 1)?",
            "options": [
              "y = 0",
              "y = 2",
              "y = 3",
              "x = 3"
            ],
            "answer": "y = 3",
            "hint": "A degree-n polynomial has n complex zeros counted with multiplicity.",
            "steps": [
              "A degree-n polynomial has n complex zeros counted with multiplicity.",
              "Equal degrees give the ratio of leading coefficients, 6/2 = 3."
            ],
            "id": "precalculus.2.3e4",
            "topic": [
              1,
              2
            ]
          },
          {
            "type": "choice",
            "prompt": "What is the slant asymptote of (x² + x + 2)/x?",
            "options": [
              "y = x − 1",
              "y = 2x",
              "y = x + 1",
              "y = x + 2"
            ],
            "answer": "y = x + 1",
            "hint": "Factor the numerator and denominator first.",
            "steps": [
              "Factor the numerator and denominator first.",
              "Divide to obtain x + 1 + 2/x. The final term approaches zero at both ends."
            ],
            "id": "precalculus.2.4e0",
            "topic": [
              1,
              3
            ]
          },
          {
            "type": "order",
            "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Analyze R(x) = (x² − 1)/(x² − 3x + 2).",
            "options": [
              "Factor to get (x − 1)(x + 1)/[(x − 1)(x − 2)]. Keep x ≠ 1, 2.",
              "The simplified expression at x = 1 equals −2, so the hole is (1, −2). The surviving factor gives x = 2 as a vertical asymptote.",
              "Both degrees are two and the leading coefficients agree, so the horizontal asymptote is y = 1."
            ],
            "answer": [
              "Factor to get (x − 1)(x + 1)/[(x − 1)(x − 2)]. Keep x ≠ 1, 2.",
              "The simplified expression at x = 1 equals −2, so the hole is (1, −2). The surviving factor gives x = 2 as a vertical asymptote.",
              "Both degrees are two and the leading coefficients agree, so the horizontal asymptote is y = 1."
            ],
            "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
            "steps": [
              "Factor to get (x − 1)(x + 1)/[(x − 1)(x − 2)]. Keep x ≠ 1, 2.",
              "The simplified expression at x = 1 equals −2, so the hole is (1, −2). The surviving factor gives x = 2 as a vertical asymptote.",
              "Both degrees are two and the leading coefficients agree, so the horizontal asymptote is y = 1."
            ],
            "id": "precalculus.2.4e1",
            "topic": [
              1,
              3
            ]
          },
          {
            "type": "choice",
            "prompt": "For (x − 3)³(x + 1)², where does the graph cross the x-axis?",
            "options": [
              "−1 only",
              "3 only",
              "Both −1 and 3",
              "Neither zero"
            ],
            "answer": "3 only",
            "hint": "For a polynomial, the leading term controls both ends of the graph.",
            "steps": [
              "For a polynomial, the leading term controls both ends of the graph.",
              "Only the zero at 3 has odd multiplicity."
            ],
            "id": "precalculus.1.er0.0",
            "topic": [
              1,
              0
            ]
          },
          {
            "type": "order",
            "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Describe P(x) = −(x + 2)²(x − 1).",
            "options": [
              "Its leading term is −x³. The left end rises and the right end falls.",
              "At −2 the even multiplicity makes the graph touch the axis and turn back.",
              "At 1 the multiplicity is one, so the graph crosses the axis."
            ],
            "answer": [
              "Its leading term is −x³. The left end rises and the right end falls.",
              "At −2 the even multiplicity makes the graph touch the axis and turn back.",
              "At 1 the multiplicity is one, so the graph crosses the axis."
            ],
            "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
            "steps": [
              "Its leading term is −x³. The left end rises and the right end falls.",
              "At −2 the even multiplicity makes the graph touch the axis and turn back.",
              "At 1 the multiplicity is one, so the graph crosses the axis."
            ],
            "id": "precalculus.1.er0.1",
            "topic": [
              1,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "What is the right-end behavior of −3x⁴ + x?",
            "options": [
              "Rises without bound",
              "Approaches zero",
              "Falls without bound",
              "Approaches −3"
            ],
            "answer": "Falls without bound",
            "hint": "For a polynomial, the leading term controls both ends of the graph.",
            "steps": [
              "For a polynomial, the leading term controls both ends of the graph.",
              "For large positive x the highest-degree term is large and negative."
            ],
            "id": "precalculus.1.er0.2",
            "topic": [
              1,
              0
            ]
          },
          {
            "type": "numeric",
            "prompt": "Let P(x) = (x − 7)²(x + 9)³. What is the degree?",
            "answer": 5,
            "hint": "An even-multiplicity root touches the axis locally. An odd-multiplicity root crosses it. The degree adds the exponents of the factors.",
            "steps": [
              "An even-multiplicity root touches the axis locally. An odd-multiplicity root crosses it. The degree adds the exponents of the factors.",
              "Add the multiplicities, 2 and 3."
            ],
            "id": "precalculus.1.eextra0.0.0",
            "topic": [
              1,
              0
            ]
          },
          {
            "type": "numeric",
            "prompt": "Let P(x) = (x − 7)²(x + 9)³. At what x-value does the graph cross the axis?",
            "answer": -9,
            "hint": "An even-multiplicity root touches the axis locally. An odd-multiplicity root crosses it. The degree adds the exponents of the factors.",
            "steps": [
              "An even-multiplicity root touches the axis locally. An odd-multiplicity root crosses it. The degree adds the exponents of the factors.",
              "The root −9 has odd multiplicity 3."
            ],
            "id": "precalculus.1.eextra0.0.1",
            "topic": [
              1,
              0
            ]
          },
          {
            "type": "numeric",
            "prompt": "Let P(x) = (x − 7)²(x + 9)³. At what x-value does the graph touch without crossing?",
            "answer": 7,
            "hint": "An even-multiplicity root touches the axis locally. An odd-multiplicity root crosses it. The degree adds the exponents of the factors.",
            "steps": [
              "An even-multiplicity root touches the axis locally. An odd-multiplicity root crosses it. The degree adds the exponents of the factors.",
              "The root 7 has even multiplicity 2."
            ],
            "id": "precalculus.1.eextra0.0.2",
            "topic": [
              1,
              0
            ]
          },
          {
            "type": "numeric",
            "prompt": "Let P(x) = (x − 9)²(x + 11)³. What is the degree?",
            "answer": 5,
            "hint": "An even-multiplicity root touches the axis locally. An odd-multiplicity root crosses it. The degree adds the exponents of the factors.",
            "steps": [
              "An even-multiplicity root touches the axis locally. An odd-multiplicity root crosses it. The degree adds the exponents of the factors.",
              "Add the multiplicities, 2 and 3."
            ],
            "id": "precalculus.1.eextra0.1.0",
            "topic": [
              1,
              0
            ]
          },
          {
            "type": "numeric",
            "prompt": "Let P(x) = (x − 9)²(x + 11)³. At what x-value does the graph cross the axis?",
            "answer": -11,
            "hint": "An even-multiplicity root touches the axis locally. An odd-multiplicity root crosses it. The degree adds the exponents of the factors.",
            "steps": [
              "An even-multiplicity root touches the axis locally. An odd-multiplicity root crosses it. The degree adds the exponents of the factors.",
              "The root −11 has odd multiplicity 3."
            ],
            "id": "precalculus.1.eextra0.1.1",
            "topic": [
              1,
              0
            ]
          },
          {
            "type": "numeric",
            "prompt": "Let P(x) = (x − 9)²(x + 11)³. At what x-value does the graph touch without crossing?",
            "answer": 9,
            "hint": "An even-multiplicity root touches the axis locally. An odd-multiplicity root crosses it. The degree adds the exponents of the factors.",
            "steps": [
              "An even-multiplicity root touches the axis locally. An odd-multiplicity root crosses it. The degree adds the exponents of the factors.",
              "The root 9 has even multiplicity 2."
            ],
            "id": "precalculus.1.eextra0.1.2",
            "topic": [
              1,
              0
            ]
          }
        ]
      }
    },
    {
      "title": "Exponential and logarithmic models",
      "summary": "Move between exponential and logarithmic forms to solve equations and model growth or decay.",
      "lessons": [
        {
          "title": "Choose a growth model",
          "body": "In A(t) = A₀bᵗ, b is the factor for one time unit. Equal time intervals produce equal ratios. The continuous form A₀eᵏᵗ describes the same pattern with k = ln b. An exponential model needs a proportional change mechanism or evidence of approximately constant ratios.",
          "example": "A culture grows from 300 to 675 cells in two hours. Find the hourly factor.",
          "steps": [
            "Write 675 = 300b² and divide to obtain b² = 2.25.",
            "Use the positive root b = 1.5. The hourly growth rate is 50%.",
            "At three hours the model predicts 300(1.5)³ = 1012.5, or about 1,013 cells."
          ],
          "activity": {
            "kind": "match",
            "title": "Match the results",
            "prompt": "Match each prompt with its correct result.",
            "pairs": [
              {
                "label": "A quantity drops 12% each day. What is its daily factor?",
                "answer": "0.88"
              },
              {
                "label": "Which data show exact exponential growth over equal time steps?",
                "answer": "4, 6, 9, 13.5"
              },
              {
                "label": "What is log₃(1/27)?",
                "answer": "−3"
              }
            ],
            "hint": "In A(t) = A₀bᵗ, b is the factor for one time unit.",
            "solution": "Read the worked example again to check the method."
          },
          "questions": [
            {
              "type": "choice",
              "prompt": "A quantity drops 12% each day. What is its daily factor?",
              "options": [
                "0.12",
                "1.12",
                "0.88",
                "0.98"
              ],
              "answer": "0.88",
              "hint": "In A(t) = A₀bᵗ, b is the factor for one time unit.",
              "steps": [
                "In A(t) = A₀bᵗ, b is the factor for one time unit.",
                "The remaining fraction is 1 − 0.12 = 0.88."
              ],
              "id": "precalculus.3.1q0",
              "topic": [
                2,
                0
              ]
            },
            {
              "type": "order",
              "prompt": "Rebuild the worked solution in the sequence shown in your lesson. A culture grows from 300 to 675 cells in two hours. Find the hourly factor.",
              "options": [
                "Write 675 = 300b² and divide to obtain b² = 2.25.",
                "Use the positive root b = 1.5. The hourly growth rate is 50%.",
                "At three hours the model predicts 300(1.5)³ = 1012.5, or about 1,013 cells."
              ],
              "answer": [
                "Write 675 = 300b² and divide to obtain b² = 2.25.",
                "Use the positive root b = 1.5. The hourly growth rate is 50%.",
                "At three hours the model predicts 300(1.5)³ = 1012.5, or about 1,013 cells."
              ],
              "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
              "steps": [
                "Write 675 = 300b² and divide to obtain b² = 2.25.",
                "Use the positive root b = 1.5. The hourly growth rate is 50%.",
                "At three hours the model predicts 300(1.5)³ = 1012.5, or about 1,013 cells."
              ],
              "id": "precalculus.3.1q1",
              "topic": [
                2,
                0
              ]
            },
            {
              "type": "choice",
              "prompt": "Which data show exact exponential growth over equal time steps?",
              "options": [
                "3, 6, 9, 12",
                "2, 4, 9, 16",
                "4, 6, 9, 13.5",
                "1, 4, 9, 16"
              ],
              "answer": "4, 6, 9, 13.5",
              "hint": "In A(t) = A₀bᵗ, b is the factor for one time unit.",
              "steps": [
                "In A(t) = A₀bᵗ, b is the factor for one time unit.",
                "The successive ratios are all 1.5."
              ],
              "id": "precalculus.3.1q2",
              "topic": [
                2,
                0
              ]
            },
            {
              "type": "choice",
              "prompt": "What is log₃(1/27)?",
              "options": [
                "−3",
                "−1/3",
                "3",
                "1/3"
              ],
              "answer": "−3",
              "hint": "In A(t) = A₀bᵗ, b is the factor for one time unit.",
              "steps": [
                "In A(t) = A₀bᵗ, b is the factor for one time unit.",
                "A logarithm asks for an exponent. Since 3⁻³ = 1/27, that exponent is −3."
              ],
              "id": "precalculus.3.1q3",
              "topic": [
                2,
                0
              ]
            },
            {
              "type": "choice",
              "prompt": "Solve ln(x + 1) = ln(7 − x).",
              "options": [
                "4",
                "3",
                "6",
                "−3"
              ],
              "answer": "3",
              "hint": "In A(t) = A₀bᵗ, b is the factor for one time unit.",
              "steps": [
                "In A(t) = A₀bᵗ, b is the factor for one time unit.",
                "Set the positive arguments equal. x + 1 = 7 − x gives x = 3, with both arguments equal to 4."
              ],
              "id": "precalculus.3.1q4",
              "topic": [
                2,
                0
              ]
            }
          ],
          "mathWise": {
            "id": "o5QRdHH8aeQ",
            "title": "Exponential functions and continuous models"
          }
        },
        {
          "title": "Use logarithms as inverses",
          "body": "For b > 0 and b ≠ 1, logᵦ(x) is the exponent that makes b raised to that exponent equal x. Real logarithms require positive arguments. Products become sums, quotients become differences, and powers can be brought down as multipliers when the inputs are positive.",
          "example": "Solve log₂(x − 1) + log₂(x − 3) = 3.",
          "steps": [
            "The domain requires x > 3. Combine the logs to get log₂[(x − 1)(x − 3)] = 3.",
            "Convert to (x − 1)(x − 3) = 8, or x² − 4x − 5 = 0.",
            "The candidates are 5 and −1. Only 5 satisfies the domain."
          ],
          "activity": {
            "kind": "match",
            "title": "Match the results",
            "prompt": "Match each prompt with its correct result.",
            "pairs": [
              {
                "label": "For x > 0 and y > 0, which expression equals ln(x³/y)?",
                "answer": "3 ln x − ln y"
              },
              {
                "label": "Which data show exact exponential growth over equal time steps?",
                "answer": "4, 6, 9, 13.5"
              },
              {
                "label": "What is log₃(1/27)?",
                "answer": "−3"
              }
            ],
            "hint": "For b > 0 and b ≠ 1, logᵦ(x) is the exponent that makes b raised to that exponent equal x.",
            "solution": "Read the worked example again to check the method."
          },
          "questions": [
            {
              "type": "choice",
              "prompt": "For x > 0 and y > 0, which expression equals ln(x³/y)?",
              "options": [
                "ln(3x) − ln y",
                "3 ln x − ln y",
                "3 ln x / ln y",
                "ln x − 3 ln y"
              ],
              "answer": "3 ln x − ln y",
              "hint": "For b > 0 and b ≠ 1, logᵦ(x) is the exponent that makes b raised to that exponent equal x.",
              "steps": [
                "For b > 0 and b ≠ 1, logᵦ(x) is the exponent that makes b raised to that exponent equal x.",
                "Apply the quotient rule, then the power rule."
              ],
              "id": "precalculus.3.2q0",
              "topic": [
                2,
                1
              ]
            },
            {
              "type": "order",
              "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Solve log₂(x − 1) + log₂(x − 3) = 3.",
              "options": [
                "The domain requires x > 3. Combine the logs to get log₂[(x − 1)(x − 3)] = 3.",
                "Convert to (x − 1)(x − 3) = 8, or x² − 4x − 5 = 0.",
                "The candidates are 5 and −1. Only 5 satisfies the domain."
              ],
              "answer": [
                "The domain requires x > 3. Combine the logs to get log₂[(x − 1)(x − 3)] = 3.",
                "Convert to (x − 1)(x − 3) = 8, or x² − 4x − 5 = 0.",
                "The candidates are 5 and −1. Only 5 satisfies the domain."
              ],
              "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
              "steps": [
                "The domain requires x > 3. Combine the logs to get log₂[(x − 1)(x − 3)] = 3.",
                "Convert to (x − 1)(x − 3) = 8, or x² − 4x − 5 = 0.",
                "The candidates are 5 and −1. Only 5 satisfies the domain."
              ],
              "id": "precalculus.3.2q1",
              "topic": [
                2,
                1
              ]
            },
            {
              "type": "choice",
              "prompt": "What is log₃(1/27)?",
              "options": [
                "−3",
                "−1/3",
                "3",
                "1/3"
              ],
              "answer": "−3",
              "hint": "For b > 0 and b ≠ 1, logᵦ(x) is the exponent that makes b raised to that exponent equal x.",
              "steps": [
                "For b > 0 and b ≠ 1, logᵦ(x) is the exponent that makes b raised to that exponent equal x.",
                "A logarithm asks for an exponent. Since 3⁻³ = 1/27, that exponent is −3."
              ],
              "id": "precalculus.3.2q2",
              "topic": [
                2,
                1
              ]
            },
            {
              "type": "choice",
              "prompt": "Solve ln(x + 1) = ln(7 − x).",
              "options": [
                "4",
                "3",
                "6",
                "−3"
              ],
              "answer": "3",
              "hint": "For b > 0 and b ≠ 1, logᵦ(x) is the exponent that makes b raised to that exponent equal x.",
              "steps": [
                "For b > 0 and b ≠ 1, logᵦ(x) is the exponent that makes b raised to that exponent equal x.",
                "Set the positive arguments equal. x + 1 = 7 − x gives x = 3, with both arguments equal to 4."
              ],
              "id": "precalculus.3.2q3",
              "topic": [
                2,
                1
              ]
            },
            {
              "type": "choice",
              "prompt": "After three half-lives, what fraction remains?",
              "options": [
                "1/3",
                "3/8",
                "1/6",
                "1/8"
              ],
              "answer": "1/8",
              "hint": "For b > 0 and b ≠ 1, logᵦ(x) is the exponent that makes b raised to that exponent equal x.",
              "steps": [
                "For b > 0 and b ≠ 1, logᵦ(x) is the exponent that makes b raised to that exponent equal x.",
                "Each half-life multiplies by 1/2, giving (1/2)³."
              ],
              "id": "precalculus.3.2q4",
              "topic": [
                2,
                1
              ]
            }
          ],
          "mathWise": {
            "id": "aaSAqGxViNc",
            "title": "Logarithm rules and change of base"
          }
        },
        {
          "title": "Solve doubling and half-life problems",
          "body": "Use a logarithm to isolate an exponent. A half-life H gives A(t) = A₀(1/2)^(t/H), regardless of the starting amount. In the continuous model A₀eᵏᵗ, the doubling time for k > 0 is ln(2)/k. Keep time units consistent with the rate.",
          "example": "A material has a half-life of 8 years. When will 30% remain?",
          "steps": [
            "Write 0.30 = (1/2)^(t/8). The initial amount cancels.",
            "Take logs and solve t = 8 ln(0.30)/ln(0.5).",
            "The result is about 13.9 years, between one and two half-lives."
          ],
          "activity": {
            "kind": "match",
            "title": "Match the results",
            "prompt": "Match each prompt with its correct result.",
            "pairs": [
              {
                "label": "A population follows P(t) = 120e^(0.04t). What is its doubling time?",
                "answer": "ln(2)/0.04"
              },
              {
                "label": "Which data show exact exponential growth over equal time steps?",
                "answer": "4, 6, 9, 13.5"
              },
              {
                "label": "What is log₃(1/27)?",
                "answer": "−3"
              }
            ],
            "hint": "Use a logarithm to isolate an exponent.",
            "solution": "Read the worked example again to check the method."
          },
          "questions": [
            {
              "type": "choice",
              "prompt": "A population follows P(t) = 120e^(0.04t). What is its doubling time?",
              "options": [
                "ln(2)/0.04",
                "0.04/ln(2)",
                "120/0.04",
                "ln(120)/2"
              ],
              "answer": "ln(2)/0.04",
              "hint": "Use a logarithm to isolate an exponent.",
              "steps": [
                "Use a logarithm to isolate an exponent.",
                "Set 2 = e^(0.04t), take natural logs, and divide by 0.04."
              ],
              "id": "precalculus.3.3q0",
              "topic": [
                2,
                2
              ]
            },
            {
              "type": "order",
              "prompt": "Rebuild the worked solution in the sequence shown in your lesson. A material has a half-life of 8 years. When will 30% remain?",
              "options": [
                "Write 0.30 = (1/2)^(t/8). The initial amount cancels.",
                "Take logs and solve t = 8 ln(0.30)/ln(0.5).",
                "The result is about 13.9 years, between one and two half-lives."
              ],
              "answer": [
                "Write 0.30 = (1/2)^(t/8). The initial amount cancels.",
                "Take logs and solve t = 8 ln(0.30)/ln(0.5).",
                "The result is about 13.9 years, between one and two half-lives."
              ],
              "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
              "steps": [
                "Write 0.30 = (1/2)^(t/8). The initial amount cancels.",
                "Take logs and solve t = 8 ln(0.30)/ln(0.5).",
                "The result is about 13.9 years, between one and two half-lives."
              ],
              "id": "precalculus.3.3q1",
              "topic": [
                2,
                2
              ]
            },
            {
              "type": "choice",
              "prompt": "Solve ln(x + 1) = ln(7 − x).",
              "options": [
                "4",
                "3",
                "6",
                "−3"
              ],
              "answer": "3",
              "hint": "Use a logarithm to isolate an exponent.",
              "steps": [
                "Use a logarithm to isolate an exponent.",
                "Set the positive arguments equal. x + 1 = 7 − x gives x = 3, with both arguments equal to 4."
              ],
              "id": "precalculus.3.3q2",
              "topic": [
                2,
                2
              ]
            },
            {
              "type": "choice",
              "prompt": "After three half-lives, what fraction remains?",
              "options": [
                "1/3",
                "3/8",
                "1/6",
                "1/8"
              ],
              "answer": "1/8",
              "hint": "Use a logarithm to isolate an exponent.",
              "steps": [
                "Use a logarithm to isolate an exponent.",
                "Each half-life multiplies by 1/2, giving (1/2)³."
              ],
              "id": "precalculus.3.3q3",
              "topic": [
                2,
                2
              ]
            },
            {
              "type": "choice",
              "prompt": "A balance of $500 earns 4% annually compounded quarterly. Which expression gives the balance after 2 years?",
              "options": [
                "500(1.04)⁸",
                "500(1.01)⁸",
                "500(1.01)²",
                "500(1.16)²"
              ],
              "answer": "500(1.01)⁸",
              "hint": "Use a logarithm to isolate an exponent.",
              "steps": [
                "Use a logarithm to isolate an exponent.",
                "The quarterly rate is 0.04/4 and there are 4 × 2 compounding periods."
              ],
              "id": "precalculus.3.3q4",
              "topic": [
                2,
                2
              ]
            }
          ],
          "mathWise": {
            "id": "rBnQiLa2TYo",
            "title": "Logarithmic identities and equations"
          }
        }
      ],
      "practiceTest": {
        "count": 12,
        "questions": [
          {
            "type": "choice",
            "prompt": "A quantity drops 12% each day. What is its daily factor?",
            "options": [
              "0.12",
              "1.12",
              "0.88",
              "0.98"
            ],
            "answer": "0.88",
            "hint": "In A(t) = A₀bᵗ, b is the factor for one time unit.",
            "steps": [
              "In A(t) = A₀bᵗ, b is the factor for one time unit.",
              "The remaining fraction is 1 − 0.12 = 0.88."
            ],
            "id": "precalculus.3.1p0",
            "topic": [
              2,
              0
            ]
          },
          {
            "type": "order",
            "prompt": "Rebuild the worked solution in the sequence shown in your lesson. A culture grows from 300 to 675 cells in two hours. Find the hourly factor.",
            "options": [
              "Write 675 = 300b² and divide to obtain b² = 2.25.",
              "Use the positive root b = 1.5. The hourly growth rate is 50%.",
              "At three hours the model predicts 300(1.5)³ = 1012.5, or about 1,013 cells."
            ],
            "answer": [
              "Write 675 = 300b² and divide to obtain b² = 2.25.",
              "Use the positive root b = 1.5. The hourly growth rate is 50%.",
              "At three hours the model predicts 300(1.5)³ = 1012.5, or about 1,013 cells."
            ],
            "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
            "steps": [
              "Write 675 = 300b² and divide to obtain b² = 2.25.",
              "Use the positive root b = 1.5. The hourly growth rate is 50%.",
              "At three hours the model predicts 300(1.5)³ = 1012.5, or about 1,013 cells."
            ],
            "id": "precalculus.3.1p1",
            "topic": [
              2,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "Which data show exact exponential growth over equal time steps?",
            "options": [
              "3, 6, 9, 12",
              "2, 4, 9, 16",
              "4, 6, 9, 13.5",
              "1, 4, 9, 16"
            ],
            "answer": "4, 6, 9, 13.5",
            "hint": "In A(t) = A₀bᵗ, b is the factor for one time unit.",
            "steps": [
              "In A(t) = A₀bᵗ, b is the factor for one time unit.",
              "The successive ratios are all 1.5."
            ],
            "id": "precalculus.3.1p2",
            "topic": [
              2,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "What is log₃(1/27)?",
            "options": [
              "−3",
              "−1/3",
              "3",
              "1/3"
            ],
            "answer": "−3",
            "hint": "In A(t) = A₀bᵗ, b is the factor for one time unit.",
            "steps": [
              "In A(t) = A₀bᵗ, b is the factor for one time unit.",
              "A logarithm asks for an exponent. Since 3⁻³ = 1/27, that exponent is −3."
            ],
            "id": "precalculus.3.1p3",
            "topic": [
              2,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "Solve ln(x + 1) = ln(7 − x).",
            "options": [
              "4",
              "3",
              "6",
              "−3"
            ],
            "answer": "3",
            "hint": "In A(t) = A₀bᵗ, b is the factor for one time unit.",
            "steps": [
              "In A(t) = A₀bᵗ, b is the factor for one time unit.",
              "Set the positive arguments equal. x + 1 = 7 − x gives x = 3, with both arguments equal to 4."
            ],
            "id": "precalculus.3.1p4",
            "topic": [
              2,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "For x > 0 and y > 0, which expression equals ln(x³/y)?",
            "options": [
              "ln(3x) − ln y",
              "3 ln x − ln y",
              "3 ln x / ln y",
              "ln x − 3 ln y"
            ],
            "answer": "3 ln x − ln y",
            "hint": "For b > 0 and b ≠ 1, logᵦ(x) is the exponent that makes b raised to that exponent equal x.",
            "steps": [
              "For b > 0 and b ≠ 1, logᵦ(x) is the exponent that makes b raised to that exponent equal x.",
              "Apply the quotient rule, then the power rule."
            ],
            "id": "precalculus.3.2p0",
            "topic": [
              2,
              1
            ]
          },
          {
            "type": "order",
            "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Solve log₂(x − 1) + log₂(x − 3) = 3.",
            "options": [
              "The domain requires x > 3. Combine the logs to get log₂[(x − 1)(x − 3)] = 3.",
              "Convert to (x − 1)(x − 3) = 8, or x² − 4x − 5 = 0.",
              "The candidates are 5 and −1. Only 5 satisfies the domain."
            ],
            "answer": [
              "The domain requires x > 3. Combine the logs to get log₂[(x − 1)(x − 3)] = 3.",
              "Convert to (x − 1)(x − 3) = 8, or x² − 4x − 5 = 0.",
              "The candidates are 5 and −1. Only 5 satisfies the domain."
            ],
            "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
            "steps": [
              "The domain requires x > 3. Combine the logs to get log₂[(x − 1)(x − 3)] = 3.",
              "Convert to (x − 1)(x − 3) = 8, or x² − 4x − 5 = 0.",
              "The candidates are 5 and −1. Only 5 satisfies the domain."
            ],
            "id": "precalculus.3.2p1",
            "topic": [
              2,
              1
            ]
          },
          {
            "type": "choice",
            "prompt": "After three half-lives, what fraction remains?",
            "options": [
              "1/3",
              "3/8",
              "1/6",
              "1/8"
            ],
            "answer": "1/8",
            "hint": "For b > 0 and b ≠ 1, logᵦ(x) is the exponent that makes b raised to that exponent equal x.",
            "steps": [
              "For b > 0 and b ≠ 1, logᵦ(x) is the exponent that makes b raised to that exponent equal x.",
              "Each half-life multiplies by 1/2, giving (1/2)³."
            ],
            "id": "precalculus.3.2p4",
            "topic": [
              2,
              1
            ]
          },
          {
            "type": "choice",
            "prompt": "A population follows P(t) = 120e^(0.04t). What is its doubling time?",
            "options": [
              "ln(2)/0.04",
              "0.04/ln(2)",
              "120/0.04",
              "ln(120)/2"
            ],
            "answer": "ln(2)/0.04",
            "hint": "Use a logarithm to isolate an exponent.",
            "steps": [
              "Use a logarithm to isolate an exponent.",
              "Set 2 = e^(0.04t), take natural logs, and divide by 0.04."
            ],
            "id": "precalculus.3.3p0",
            "topic": [
              2,
              2
            ]
          },
          {
            "type": "order",
            "prompt": "Rebuild the worked solution in the sequence shown in your lesson. A material has a half-life of 8 years. When will 30% remain?",
            "options": [
              "Write 0.30 = (1/2)^(t/8). The initial amount cancels.",
              "Take logs and solve t = 8 ln(0.30)/ln(0.5).",
              "The result is about 13.9 years, between one and two half-lives."
            ],
            "answer": [
              "Write 0.30 = (1/2)^(t/8). The initial amount cancels.",
              "Take logs and solve t = 8 ln(0.30)/ln(0.5).",
              "The result is about 13.9 years, between one and two half-lives."
            ],
            "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
            "steps": [
              "Write 0.30 = (1/2)^(t/8). The initial amount cancels.",
              "Take logs and solve t = 8 ln(0.30)/ln(0.5).",
              "The result is about 13.9 years, between one and two half-lives."
            ],
            "id": "precalculus.3.3p1",
            "topic": [
              2,
              2
            ]
          },
          {
            "type": "choice",
            "prompt": "A balance of $500 earns 4% annually compounded quarterly. Which expression gives the balance after 2 years?",
            "options": [
              "500(1.04)⁸",
              "500(1.01)⁸",
              "500(1.01)²",
              "500(1.16)²"
            ],
            "answer": "500(1.01)⁸",
            "hint": "Use a logarithm to isolate an exponent.",
            "steps": [
              "Use a logarithm to isolate an exponent.",
              "The quarterly rate is 0.04/4 and there are 4 × 2 compounding periods."
            ],
            "id": "precalculus.3.3p4",
            "topic": [
              2,
              2
            ]
          },
          {
            "type": "choice",
            "prompt": "A quantity drops 12% each day. What is its daily factor?",
            "options": [
              "0.12",
              "1.12",
              "0.88",
              "0.98"
            ],
            "answer": "0.88",
            "hint": "In A(t) = A₀bᵗ, b is the factor for one time unit.",
            "steps": [
              "In A(t) = A₀bᵗ, b is the factor for one time unit.",
              "The remaining fraction is 1 − 0.12 = 0.88."
            ],
            "id": "precalculus.2.pr0.0",
            "topic": [
              2,
              0
            ]
          },
          {
            "type": "numeric",
            "prompt": "Suppose log₂ x = 3 and log₂ y = 5, with x,y > 0. Evaluate log₂(xy).",
            "answer": 8,
            "hint": "Products add logarithms, quotients subtract, and exponents multiply the logarithm.",
            "steps": [
              "Products add logarithms, quotients subtract, and exponents multiply the logarithm.",
              "Add the two given logarithms."
            ],
            "id": "precalculus.2.pextra0.0.0",
            "topic": [
              2,
              1
            ]
          },
          {
            "type": "numeric",
            "prompt": "Suppose log₂ x = 3 and log₂ y = 5, with x,y > 0. Evaluate log₂(x/y).",
            "answer": -2,
            "hint": "Products add logarithms, quotients subtract, and exponents multiply the logarithm.",
            "steps": [
              "Products add logarithms, quotients subtract, and exponents multiply the logarithm.",
              "The difference is 3 − 5 = −2."
            ],
            "id": "precalculus.2.pextra0.0.1",
            "topic": [
              2,
              1
            ]
          },
          {
            "type": "numeric",
            "prompt": "Suppose log₂ x = 3 and log₂ y = 5, with x,y > 0. Evaluate log₂(x²y).",
            "answer": 11,
            "hint": "Products add logarithms, quotients subtract, and exponents multiply the logarithm.",
            "steps": [
              "Products add logarithms, quotients subtract, and exponents multiply the logarithm.",
              "Use 2 log₂ x + log₂ y."
            ],
            "id": "precalculus.2.pextra0.0.2",
            "topic": [
              2,
              1
            ]
          },
          {
            "type": "numeric",
            "prompt": "Suppose log₂ x = 5 and log₂ y = 7, with x,y > 0. Evaluate log₂(xy).",
            "answer": 12,
            "hint": "Products add logarithms, quotients subtract, and exponents multiply the logarithm.",
            "steps": [
              "Products add logarithms, quotients subtract, and exponents multiply the logarithm.",
              "Add the two given logarithms."
            ],
            "id": "precalculus.2.pextra0.1.0",
            "topic": [
              2,
              1
            ]
          },
          {
            "type": "numeric",
            "prompt": "Suppose log₂ x = 5 and log₂ y = 7, with x,y > 0. Evaluate log₂(x/y).",
            "answer": -2,
            "hint": "Products add logarithms, quotients subtract, and exponents multiply the logarithm.",
            "steps": [
              "Products add logarithms, quotients subtract, and exponents multiply the logarithm.",
              "The difference is 5 − 7 = −2."
            ],
            "id": "precalculus.2.pextra0.1.1",
            "topic": [
              2,
              1
            ]
          },
          {
            "type": "numeric",
            "prompt": "Suppose log₂ x = 5 and log₂ y = 7, with x,y > 0. Evaluate log₂(x²y).",
            "answer": 17,
            "hint": "Products add logarithms, quotients subtract, and exponents multiply the logarithm.",
            "steps": [
              "Products add logarithms, quotients subtract, and exponents multiply the logarithm.",
              "Use 2 log₂ x + log₂ y."
            ],
            "id": "precalculus.2.pextra0.1.2",
            "topic": [
              2,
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
            "prompt": "A quantity drops 12% each day. What is its daily factor?",
            "options": [
              "0.12",
              "1.12",
              "0.88",
              "0.98"
            ],
            "answer": "0.88",
            "hint": "In A(t) = A₀bᵗ, b is the factor for one time unit.",
            "steps": [
              "In A(t) = A₀bᵗ, b is the factor for one time unit.",
              "The remaining fraction is 1 − 0.12 = 0.88."
            ],
            "id": "precalculus.3.1e0",
            "topic": [
              2,
              0
            ]
          },
          {
            "type": "order",
            "prompt": "Rebuild the worked solution in the sequence shown in your lesson. A culture grows from 300 to 675 cells in two hours. Find the hourly factor.",
            "options": [
              "Write 675 = 300b² and divide to obtain b² = 2.25.",
              "Use the positive root b = 1.5. The hourly growth rate is 50%.",
              "At three hours the model predicts 300(1.5)³ = 1012.5, or about 1,013 cells."
            ],
            "answer": [
              "Write 675 = 300b² and divide to obtain b² = 2.25.",
              "Use the positive root b = 1.5. The hourly growth rate is 50%.",
              "At three hours the model predicts 300(1.5)³ = 1012.5, or about 1,013 cells."
            ],
            "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
            "steps": [
              "Write 675 = 300b² and divide to obtain b² = 2.25.",
              "Use the positive root b = 1.5. The hourly growth rate is 50%.",
              "At three hours the model predicts 300(1.5)³ = 1012.5, or about 1,013 cells."
            ],
            "id": "precalculus.3.1e1",
            "topic": [
              2,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "Which data show exact exponential growth over equal time steps?",
            "options": [
              "3, 6, 9, 12",
              "2, 4, 9, 16",
              "4, 6, 9, 13.5",
              "1, 4, 9, 16"
            ],
            "answer": "4, 6, 9, 13.5",
            "hint": "In A(t) = A₀bᵗ, b is the factor for one time unit.",
            "steps": [
              "In A(t) = A₀bᵗ, b is the factor for one time unit.",
              "The successive ratios are all 1.5."
            ],
            "id": "precalculus.3.1e2",
            "topic": [
              2,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "What is log₃(1/27)?",
            "options": [
              "−3",
              "−1/3",
              "3",
              "1/3"
            ],
            "answer": "−3",
            "hint": "In A(t) = A₀bᵗ, b is the factor for one time unit.",
            "steps": [
              "In A(t) = A₀bᵗ, b is the factor for one time unit.",
              "A logarithm asks for an exponent. Since 3⁻³ = 1/27, that exponent is −3."
            ],
            "id": "precalculus.3.1e3",
            "topic": [
              2,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "Solve ln(x + 1) = ln(7 − x).",
            "options": [
              "4",
              "3",
              "6",
              "−3"
            ],
            "answer": "3",
            "hint": "In A(t) = A₀bᵗ, b is the factor for one time unit.",
            "steps": [
              "In A(t) = A₀bᵗ, b is the factor for one time unit.",
              "Set the positive arguments equal. x + 1 = 7 − x gives x = 3, with both arguments equal to 4."
            ],
            "id": "precalculus.3.1e4",
            "topic": [
              2,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "For x > 0 and y > 0, which expression equals ln(x³/y)?",
            "options": [
              "ln(3x) − ln y",
              "3 ln x − ln y",
              "3 ln x / ln y",
              "ln x − 3 ln y"
            ],
            "answer": "3 ln x − ln y",
            "hint": "For b > 0 and b ≠ 1, logᵦ(x) is the exponent that makes b raised to that exponent equal x.",
            "steps": [
              "For b > 0 and b ≠ 1, logᵦ(x) is the exponent that makes b raised to that exponent equal x.",
              "Apply the quotient rule, then the power rule."
            ],
            "id": "precalculus.3.2e0",
            "topic": [
              2,
              1
            ]
          },
          {
            "type": "order",
            "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Solve log₂(x − 1) + log₂(x − 3) = 3.",
            "options": [
              "The domain requires x > 3. Combine the logs to get log₂[(x − 1)(x − 3)] = 3.",
              "Convert to (x − 1)(x − 3) = 8, or x² − 4x − 5 = 0.",
              "The candidates are 5 and −1. Only 5 satisfies the domain."
            ],
            "answer": [
              "The domain requires x > 3. Combine the logs to get log₂[(x − 1)(x − 3)] = 3.",
              "Convert to (x − 1)(x − 3) = 8, or x² − 4x − 5 = 0.",
              "The candidates are 5 and −1. Only 5 satisfies the domain."
            ],
            "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
            "steps": [
              "The domain requires x > 3. Combine the logs to get log₂[(x − 1)(x − 3)] = 3.",
              "Convert to (x − 1)(x − 3) = 8, or x² − 4x − 5 = 0.",
              "The candidates are 5 and −1. Only 5 satisfies the domain."
            ],
            "id": "precalculus.3.2e1",
            "topic": [
              2,
              1
            ]
          },
          {
            "type": "choice",
            "prompt": "After three half-lives, what fraction remains?",
            "options": [
              "1/3",
              "3/8",
              "1/6",
              "1/8"
            ],
            "answer": "1/8",
            "hint": "For b > 0 and b ≠ 1, logᵦ(x) is the exponent that makes b raised to that exponent equal x.",
            "steps": [
              "For b > 0 and b ≠ 1, logᵦ(x) is the exponent that makes b raised to that exponent equal x.",
              "Each half-life multiplies by 1/2, giving (1/2)³."
            ],
            "id": "precalculus.3.2e4",
            "topic": [
              2,
              1
            ]
          },
          {
            "type": "choice",
            "prompt": "A population follows P(t) = 120e^(0.04t). What is its doubling time?",
            "options": [
              "ln(2)/0.04",
              "0.04/ln(2)",
              "120/0.04",
              "ln(120)/2"
            ],
            "answer": "ln(2)/0.04",
            "hint": "Use a logarithm to isolate an exponent.",
            "steps": [
              "Use a logarithm to isolate an exponent.",
              "Set 2 = e^(0.04t), take natural logs, and divide by 0.04."
            ],
            "id": "precalculus.3.3e0",
            "topic": [
              2,
              2
            ]
          },
          {
            "type": "order",
            "prompt": "Rebuild the worked solution in the sequence shown in your lesson. A material has a half-life of 8 years. When will 30% remain?",
            "options": [
              "Write 0.30 = (1/2)^(t/8). The initial amount cancels.",
              "Take logs and solve t = 8 ln(0.30)/ln(0.5).",
              "The result is about 13.9 years, between one and two half-lives."
            ],
            "answer": [
              "Write 0.30 = (1/2)^(t/8). The initial amount cancels.",
              "Take logs and solve t = 8 ln(0.30)/ln(0.5).",
              "The result is about 13.9 years, between one and two half-lives."
            ],
            "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
            "steps": [
              "Write 0.30 = (1/2)^(t/8). The initial amount cancels.",
              "Take logs and solve t = 8 ln(0.30)/ln(0.5).",
              "The result is about 13.9 years, between one and two half-lives."
            ],
            "id": "precalculus.3.3e1",
            "topic": [
              2,
              2
            ]
          },
          {
            "type": "choice",
            "prompt": "A balance of $500 earns 4% annually compounded quarterly. Which expression gives the balance after 2 years?",
            "options": [
              "500(1.04)⁸",
              "500(1.01)⁸",
              "500(1.01)²",
              "500(1.16)²"
            ],
            "answer": "500(1.01)⁸",
            "hint": "Use a logarithm to isolate an exponent.",
            "steps": [
              "Use a logarithm to isolate an exponent.",
              "The quarterly rate is 0.04/4 and there are 4 × 2 compounding periods."
            ],
            "id": "precalculus.3.3e4",
            "topic": [
              2,
              2
            ]
          },
          {
            "type": "choice",
            "prompt": "A quantity drops 12% each day. What is its daily factor?",
            "options": [
              "0.12",
              "1.12",
              "0.88",
              "0.98"
            ],
            "answer": "0.88",
            "hint": "In A(t) = A₀bᵗ, b is the factor for one time unit.",
            "steps": [
              "In A(t) = A₀bᵗ, b is the factor for one time unit.",
              "The remaining fraction is 1 − 0.12 = 0.88."
            ],
            "id": "precalculus.2.er0.0",
            "topic": [
              2,
              0
            ]
          },
          {
            "type": "order",
            "prompt": "Rebuild the worked solution in the sequence shown in your lesson. A culture grows from 300 to 675 cells in two hours. Find the hourly factor.",
            "options": [
              "Write 675 = 300b² and divide to obtain b² = 2.25.",
              "Use the positive root b = 1.5. The hourly growth rate is 50%.",
              "At three hours the model predicts 300(1.5)³ = 1012.5, or about 1,013 cells."
            ],
            "answer": [
              "Write 675 = 300b² and divide to obtain b² = 2.25.",
              "Use the positive root b = 1.5. The hourly growth rate is 50%.",
              "At three hours the model predicts 300(1.5)³ = 1012.5, or about 1,013 cells."
            ],
            "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
            "steps": [
              "Write 675 = 300b² and divide to obtain b² = 2.25.",
              "Use the positive root b = 1.5. The hourly growth rate is 50%.",
              "At three hours the model predicts 300(1.5)³ = 1012.5, or about 1,013 cells."
            ],
            "id": "precalculus.2.er0.1",
            "topic": [
              2,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "Which data show exact exponential growth over equal time steps?",
            "options": [
              "3, 6, 9, 12",
              "2, 4, 9, 16",
              "4, 6, 9, 13.5",
              "1, 4, 9, 16"
            ],
            "answer": "4, 6, 9, 13.5",
            "hint": "In A(t) = A₀bᵗ, b is the factor for one time unit.",
            "steps": [
              "In A(t) = A₀bᵗ, b is the factor for one time unit.",
              "The successive ratios are all 1.5."
            ],
            "id": "precalculus.2.er0.2",
            "topic": [
              2,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "What is log₃(1/27)?",
            "options": [
              "−3",
              "−1/3",
              "3",
              "1/3"
            ],
            "answer": "−3",
            "hint": "In A(t) = A₀bᵗ, b is the factor for one time unit.",
            "steps": [
              "In A(t) = A₀bᵗ, b is the factor for one time unit.",
              "A logarithm asks for an exponent. Since 3⁻³ = 1/27, that exponent is −3."
            ],
            "id": "precalculus.2.er0.3",
            "topic": [
              2,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "Solve ln(x + 1) = ln(7 − x).",
            "options": [
              "4",
              "3",
              "6",
              "−3"
            ],
            "answer": "3",
            "hint": "In A(t) = A₀bᵗ, b is the factor for one time unit.",
            "steps": [
              "In A(t) = A₀bᵗ, b is the factor for one time unit.",
              "Set the positive arguments equal. x + 1 = 7 − x gives x = 3, with both arguments equal to 4."
            ],
            "id": "precalculus.2.er0.4",
            "topic": [
              2,
              0
            ]
          },
          {
            "type": "numeric",
            "prompt": "Suppose log₂ x = 7 and log₂ y = 9, with x,y > 0. Evaluate log₂(xy).",
            "answer": 16,
            "hint": "Products add logarithms, quotients subtract, and exponents multiply the logarithm.",
            "steps": [
              "Products add logarithms, quotients subtract, and exponents multiply the logarithm.",
              "Add the two given logarithms."
            ],
            "id": "precalculus.2.eextra0.0.0",
            "topic": [
              2,
              1
            ]
          },
          {
            "type": "numeric",
            "prompt": "Suppose log₂ x = 7 and log₂ y = 9, with x,y > 0. Evaluate log₂(x/y).",
            "answer": -2,
            "hint": "Products add logarithms, quotients subtract, and exponents multiply the logarithm.",
            "steps": [
              "Products add logarithms, quotients subtract, and exponents multiply the logarithm.",
              "The difference is 7 − 9 = −2."
            ],
            "id": "precalculus.2.eextra0.0.1",
            "topic": [
              2,
              1
            ]
          },
          {
            "type": "numeric",
            "prompt": "Suppose log₂ x = 7 and log₂ y = 9, with x,y > 0. Evaluate log₂(x²y).",
            "answer": 23,
            "hint": "Products add logarithms, quotients subtract, and exponents multiply the logarithm.",
            "steps": [
              "Products add logarithms, quotients subtract, and exponents multiply the logarithm.",
              "Use 2 log₂ x + log₂ y."
            ],
            "id": "precalculus.2.eextra0.0.2",
            "topic": [
              2,
              1
            ]
          },
          {
            "type": "numeric",
            "prompt": "Suppose log₂ x = 9 and log₂ y = 11, with x,y > 0. Evaluate log₂(xy).",
            "answer": 20,
            "hint": "Products add logarithms, quotients subtract, and exponents multiply the logarithm.",
            "steps": [
              "Products add logarithms, quotients subtract, and exponents multiply the logarithm.",
              "Add the two given logarithms."
            ],
            "id": "precalculus.2.eextra0.1.0",
            "topic": [
              2,
              1
            ]
          },
          {
            "type": "numeric",
            "prompt": "Suppose log₂ x = 9 and log₂ y = 11, with x,y > 0. Evaluate log₂(x/y).",
            "answer": -2,
            "hint": "Products add logarithms, quotients subtract, and exponents multiply the logarithm.",
            "steps": [
              "Products add logarithms, quotients subtract, and exponents multiply the logarithm.",
              "The difference is 9 − 11 = −2."
            ],
            "id": "precalculus.2.eextra0.1.1",
            "topic": [
              2,
              1
            ]
          },
          {
            "type": "numeric",
            "prompt": "Suppose log₂ x = 9 and log₂ y = 11, with x,y > 0. Evaluate log₂(x²y).",
            "answer": 29,
            "hint": "Products add logarithms, quotients subtract, and exponents multiply the logarithm.",
            "steps": [
              "Products add logarithms, quotients subtract, and exponents multiply the logarithm.",
              "Use 2 log₂ x + log₂ y."
            ],
            "id": "precalculus.2.eextra0.1.2",
            "topic": [
              2,
              1
            ]
          }
        ]
      }
    },
    {
      "title": "The unit circle",
      "summary": "Use radian measure, coordinates, and symmetry to evaluate all six trigonometric functions.",
      "lessons": [
        {
          "title": "Measure angles in radians",
          "body": "An angle of one radian cuts off an arc as long as the radius. With θ in radians, arc length is s = rθ and sector area is A = r²θ/2. A full revolution is 2π radians or 360°. Counterclockwise rotations have positive angles in standard position.",
          "example": "A wheel of radius 12 cm turns through 150°. Find the arc length.",
          "steps": [
            "Convert the angle to radians by multiplying 150 by π/180, giving 5π/6.",
            "Use s = rθ to compute 12(5π/6).",
            "The rim travels 10π cm, about 31.4 cm."
          ],
          "activity": {
            "kind": "match",
            "title": "Match the results",
            "prompt": "Match each prompt with its correct result.",
            "pairs": [
              {
                "label": "A sector has radius 6 and central angle π/3. What is its area?",
                "answer": "6π"
              },
              {
                "label": "Convert 225° to radians.",
                "answer": "5π/4"
              },
              {
                "label": "A radius of 4 subtends an arc of length 10. What is the angle in radians?",
                "answer": "2.5"
              }
            ],
            "hint": "An angle of one radian cuts off an arc as long as the radius.",
            "solution": "Read the worked example again to check the method."
          },
          "questions": [
            {
              "type": "choice",
              "prompt": "A sector has radius 6 and central angle π/3. What is its area?",
              "options": [
                "2π",
                "6π",
                "12π",
                "18π"
              ],
              "answer": "6π",
              "hint": "An angle of one radian cuts off an arc as long as the radius.",
              "steps": [
                "An angle of one radian cuts off an arc as long as the radius.",
                "A = (1/2)(6²)(π/3) = 6π."
              ],
              "id": "precalculus.4.1q0",
              "topic": [
                3,
                0
              ]
            },
            {
              "type": "order",
              "prompt": "Rebuild the worked solution in the sequence shown in your lesson. A wheel of radius 12 cm turns through 150°. Find the arc length.",
              "options": [
                "Convert the angle to radians by multiplying 150 by π/180, giving 5π/6.",
                "Use s = rθ to compute 12(5π/6).",
                "The rim travels 10π cm, about 31.4 cm."
              ],
              "answer": [
                "Convert the angle to radians by multiplying 150 by π/180, giving 5π/6.",
                "Use s = rθ to compute 12(5π/6).",
                "The rim travels 10π cm, about 31.4 cm."
              ],
              "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
              "steps": [
                "Convert the angle to radians by multiplying 150 by π/180, giving 5π/6.",
                "Use s = rθ to compute 12(5π/6).",
                "The rim travels 10π cm, about 31.4 cm."
              ],
              "id": "precalculus.4.1q1",
              "topic": [
                3,
                0
              ]
            },
            {
              "type": "choice",
              "prompt": "Convert 225° to radians.",
              "options": [
                "3π/4",
                "5π/4",
                "7π/6",
                "5π/6"
              ],
              "answer": "5π/4",
              "hint": "An angle of one radian cuts off an arc as long as the radius.",
              "steps": [
                "An angle of one radian cuts off an arc as long as the radius.",
                "Multiply 225 by π/180 and reduce."
              ],
              "id": "precalculus.4.1q2",
              "topic": [
                3,
                0
              ]
            },
            {
              "type": "choice",
              "prompt": "A radius of 4 subtends an arc of length 10. What is the angle in radians?",
              "options": [
                "40",
                "0.4",
                "2.5",
                "5"
              ],
              "answer": "2.5",
              "hint": "An angle of one radian cuts off an arc as long as the radius.",
              "steps": [
                "An angle of one radian cuts off an arc as long as the radius.",
                "θ = s/r = 10/4 = 2.5."
              ],
              "id": "precalculus.4.1q3",
              "topic": [
                3,
                0
              ]
            },
            {
              "type": "choice",
              "prompt": "Which point corresponds to θ = 4π/3?",
              "options": [
                "(−1/2, −√3/2)",
                "(−√3/2, −1/2)",
                "(1/2, −√3/2)",
                "(−1/2, √3/2)"
              ],
              "answer": "(−1/2, −√3/2)",
              "hint": "An angle of one radian cuts off an arc as long as the radius.",
              "steps": [
                "An angle of one radian cuts off an arc as long as the radius.",
                "The reference angle is π/3 in quadrant III, where both coordinates are negative."
              ],
              "id": "precalculus.4.1q4",
              "topic": [
                3,
                0
              ]
            }
          ],
          "mathWise": {
            "id": "l6hSY2Pcch0",
            "title": "Radian measure and arc length"
          }
        },
        {
          "title": "Read exact unit-circle values",
          "body": "At an angle θ, the terminal point of the unit circle is (cos θ, sin θ). For a first-quadrant angle, a 30–60–90 or 45–45–90 triangle supplies exact coordinates. In other quadrants, the reference angle supplies the magnitudes while the point's location determines the signs.",
          "example": "Evaluate cos(5π/6) and sin(5π/6).",
          "steps": [
            "The angle lies in quadrant II. Its reference angle is π − 5π/6 = π/6.",
            "For π/6, the magnitudes are √3/2 horizontally and 1/2 vertically.",
            "The x-coordinate is negative and y is positive, so the values are −√3/2 and 1/2."
          ],
          "activity": {
            "kind": "lab",
            "lab": "precalculus"
          },
          "questions": [
            {
              "type": "choice",
              "prompt": "What is sin(7π/4)?",
              "options": [
                "√2/2",
                "−1/2",
                "−√2/2",
                "√3/2"
              ],
              "answer": "−√2/2",
              "hint": "At an angle θ, the terminal point of the unit circle is (cos θ, sin θ).",
              "steps": [
                "At an angle θ, the terminal point of the unit circle is (cos θ, sin θ).",
                "The reference angle is π/4 in quadrant IV, where the y-coordinate is negative."
              ],
              "id": "precalculus.4.2q0",
              "topic": [
                3,
                1
              ]
            },
            {
              "type": "order",
              "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Evaluate cos(5π/6) and sin(5π/6).",
              "options": [
                "The angle lies in quadrant II. Its reference angle is π − 5π/6 = π/6.",
                "For π/6, the magnitudes are √3/2 horizontally and 1/2 vertically.",
                "The x-coordinate is negative and y is positive, so the values are −√3/2 and 1/2."
              ],
              "answer": [
                "The angle lies in quadrant II. Its reference angle is π − 5π/6 = π/6.",
                "For π/6, the magnitudes are √3/2 horizontally and 1/2 vertically.",
                "The x-coordinate is negative and y is positive, so the values are −√3/2 and 1/2."
              ],
              "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
              "steps": [
                "The angle lies in quadrant II. Its reference angle is π − 5π/6 = π/6.",
                "For π/6, the magnitudes are √3/2 horizontally and 1/2 vertically.",
                "The x-coordinate is negative and y is positive, so the values are −√3/2 and 1/2."
              ],
              "id": "precalculus.4.2q1",
              "topic": [
                3,
                1
              ]
            },
            {
              "type": "choice",
              "prompt": "A radius of 4 subtends an arc of length 10. What is the angle in radians?",
              "options": [
                "40",
                "0.4",
                "2.5",
                "5"
              ],
              "answer": "2.5",
              "hint": "At an angle θ, the terminal point of the unit circle is (cos θ, sin θ).",
              "steps": [
                "At an angle θ, the terminal point of the unit circle is (cos θ, sin θ).",
                "θ = s/r = 10/4 = 2.5."
              ],
              "id": "precalculus.4.2q2",
              "topic": [
                3,
                1
              ]
            },
            {
              "type": "choice",
              "prompt": "Which point corresponds to θ = 4π/3?",
              "options": [
                "(−1/2, −√3/2)",
                "(−√3/2, −1/2)",
                "(1/2, −√3/2)",
                "(−1/2, √3/2)"
              ],
              "answer": "(−1/2, −√3/2)",
              "hint": "At an angle θ, the terminal point of the unit circle is (cos θ, sin θ).",
              "steps": [
                "At an angle θ, the terminal point of the unit circle is (cos θ, sin θ).",
                "The reference angle is π/3 in quadrant III, where both coordinates are negative."
              ],
              "id": "precalculus.4.2q3",
              "topic": [
                3,
                1
              ]
            },
            {
              "type": "choice",
              "prompt": "What is csc(π/6)?",
              "options": [
                "1/2",
                "√3",
                "2/√3",
                "2"
              ],
              "answer": "2",
              "hint": "At an angle θ, the terminal point of the unit circle is (cos θ, sin θ).",
              "steps": [
                "At an angle θ, the terminal point of the unit circle is (cos θ, sin θ).",
                "Cosecant is the reciprocal of sine, and sin(π/6) = 1/2."
              ],
              "id": "precalculus.4.2q4",
              "topic": [
                3,
                1
              ]
            }
          ],
          "mathWise": {
            "id": "c819bGfH8FA",
            "title": "Unit circle, signs and reference angles"
          }
        },
        {
          "title": "Build reciprocal and quotient functions",
          "body": "Tangent is sin θ/cos θ, while cotangent is its reciprocal where both exist. Secant and cosecant are the reciprocals of cosine and sine. A zero denominator makes the corresponding ratio undefined. Use sin²θ + cos²θ = 1 to recover an unknown coordinate when its sign is known.",
          "example": "Suppose sin θ = 3/5 and θ is in quadrant II. Find sec θ and tan θ.",
          "steps": [
            "Use cos²θ = 1 − 9/25 = 16/25. The quadrant gives cos θ = −4/5.",
            "Take the reciprocal to get sec θ = −5/4.",
            "Divide to obtain tan θ = (3/5)/(−4/5) = −3/4."
          ],
          "activity": {
            "kind": "match",
            "title": "Match the results",
            "prompt": "Match each prompt with its correct result.",
            "pairs": [
              {
                "label": "At which angle is tan θ undefined?",
                "answer": "3π/2"
              },
              {
                "label": "Convert 225° to radians.",
                "answer": "5π/4"
              },
              {
                "label": "A radius of 4 subtends an arc of length 10. What is the angle in radians?",
                "answer": "2.5"
              }
            ],
            "hint": "Tangent is sin θ/cos θ, while cotangent is its reciprocal where both exist.",
            "solution": "Read the worked example again to check the method."
          },
          "questions": [
            {
              "type": "choice",
              "prompt": "At which angle is tan θ undefined?",
              "options": [
                "π/4",
                "π",
                "3π/2",
                "2π"
              ],
              "answer": "3π/2",
              "hint": "Tangent is sin θ/cos θ, while cotangent is its reciprocal where both exist.",
              "steps": [
                "Tangent is sin θ/cos θ, while cotangent is its reciprocal where both exist.",
                "Cosine equals zero at 3π/2, so sin θ/cos θ is undefined."
              ],
              "id": "precalculus.4.3q0",
              "topic": [
                3,
                2
              ]
            },
            {
              "type": "order",
              "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Suppose sin θ = 3/5 and θ is in quadrant II. Find sec θ and tan θ.",
              "options": [
                "Use cos²θ = 1 − 9/25 = 16/25. The quadrant gives cos θ = −4/5.",
                "Take the reciprocal to get sec θ = −5/4.",
                "Divide to obtain tan θ = (3/5)/(−4/5) = −3/4."
              ],
              "answer": [
                "Use cos²θ = 1 − 9/25 = 16/25. The quadrant gives cos θ = −4/5.",
                "Take the reciprocal to get sec θ = −5/4.",
                "Divide to obtain tan θ = (3/5)/(−4/5) = −3/4."
              ],
              "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
              "steps": [
                "Use cos²θ = 1 − 9/25 = 16/25. The quadrant gives cos θ = −4/5.",
                "Take the reciprocal to get sec θ = −5/4.",
                "Divide to obtain tan θ = (3/5)/(−4/5) = −3/4."
              ],
              "id": "precalculus.4.3q1",
              "topic": [
                3,
                2
              ]
            },
            {
              "type": "choice",
              "prompt": "Which point corresponds to θ = 4π/3?",
              "options": [
                "(−1/2, −√3/2)",
                "(−√3/2, −1/2)",
                "(1/2, −√3/2)",
                "(−1/2, √3/2)"
              ],
              "answer": "(−1/2, −√3/2)",
              "hint": "Tangent is sin θ/cos θ, while cotangent is its reciprocal where both exist.",
              "steps": [
                "Tangent is sin θ/cos θ, while cotangent is its reciprocal where both exist.",
                "The reference angle is π/3 in quadrant III, where both coordinates are negative."
              ],
              "id": "precalculus.4.3q2",
              "topic": [
                3,
                2
              ]
            },
            {
              "type": "choice",
              "prompt": "What is csc(π/6)?",
              "options": [
                "1/2",
                "√3",
                "2/√3",
                "2"
              ],
              "answer": "2",
              "hint": "Tangent is sin θ/cos θ, while cotangent is its reciprocal where both exist.",
              "steps": [
                "Tangent is sin θ/cos θ, while cotangent is its reciprocal where both exist.",
                "Cosecant is the reciprocal of sine, and sin(π/6) = 1/2."
              ],
              "id": "precalculus.4.3q3",
              "topic": [
                3,
                2
              ]
            },
            {
              "type": "choice",
              "prompt": "Which angle is coterminal with −π/3?",
              "options": [
                "π/3",
                "5π/3",
                "2π/3",
                "4π/3"
              ],
              "answer": "5π/3",
              "hint": "Tangent is sin θ/cos θ, while cotangent is its reciprocal where both exist.",
              "steps": [
                "Tangent is sin θ/cos θ, while cotangent is its reciprocal where both exist.",
                "Adding one full turn gives −π/3 + 2π = 5π/3."
              ],
              "id": "precalculus.4.3q4",
              "topic": [
                3,
                2
              ]
            }
          ],
          "mathWise": {
            "id": "dfv7sqrPRx4",
            "title": "Pythagorean and reciprocal identities"
          }
        }
      ],
      "practiceTest": {
        "count": 12,
        "questions": [
          {
            "type": "choice",
            "prompt": "A sector has radius 6 and central angle π/3. What is its area?",
            "options": [
              "2π",
              "6π",
              "12π",
              "18π"
            ],
            "answer": "6π",
            "hint": "An angle of one radian cuts off an arc as long as the radius.",
            "steps": [
              "An angle of one radian cuts off an arc as long as the radius.",
              "A = (1/2)(6²)(π/3) = 6π."
            ],
            "id": "precalculus.4.1p0",
            "topic": [
              3,
              0
            ]
          },
          {
            "type": "order",
            "prompt": "Rebuild the worked solution in the sequence shown in your lesson. A wheel of radius 12 cm turns through 150°. Find the arc length.",
            "options": [
              "Convert the angle to radians by multiplying 150 by π/180, giving 5π/6.",
              "Use s = rθ to compute 12(5π/6).",
              "The rim travels 10π cm, about 31.4 cm."
            ],
            "answer": [
              "Convert the angle to radians by multiplying 150 by π/180, giving 5π/6.",
              "Use s = rθ to compute 12(5π/6).",
              "The rim travels 10π cm, about 31.4 cm."
            ],
            "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
            "steps": [
              "Convert the angle to radians by multiplying 150 by π/180, giving 5π/6.",
              "Use s = rθ to compute 12(5π/6).",
              "The rim travels 10π cm, about 31.4 cm."
            ],
            "id": "precalculus.4.1p1",
            "topic": [
              3,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "Convert 225° to radians.",
            "options": [
              "3π/4",
              "5π/4",
              "7π/6",
              "5π/6"
            ],
            "answer": "5π/4",
            "hint": "An angle of one radian cuts off an arc as long as the radius.",
            "steps": [
              "An angle of one radian cuts off an arc as long as the radius.",
              "Multiply 225 by π/180 and reduce."
            ],
            "id": "precalculus.4.1p2",
            "topic": [
              3,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "A radius of 4 subtends an arc of length 10. What is the angle in radians?",
            "options": [
              "40",
              "0.4",
              "2.5",
              "5"
            ],
            "answer": "2.5",
            "hint": "An angle of one radian cuts off an arc as long as the radius.",
            "steps": [
              "An angle of one radian cuts off an arc as long as the radius.",
              "θ = s/r = 10/4 = 2.5."
            ],
            "id": "precalculus.4.1p3",
            "topic": [
              3,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "Which point corresponds to θ = 4π/3?",
            "options": [
              "(−1/2, −√3/2)",
              "(−√3/2, −1/2)",
              "(1/2, −√3/2)",
              "(−1/2, √3/2)"
            ],
            "answer": "(−1/2, −√3/2)",
            "hint": "An angle of one radian cuts off an arc as long as the radius.",
            "steps": [
              "An angle of one radian cuts off an arc as long as the radius.",
              "The reference angle is π/3 in quadrant III, where both coordinates are negative."
            ],
            "id": "precalculus.4.1p4",
            "topic": [
              3,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "What is sin(7π/4)?",
            "options": [
              "√2/2",
              "−1/2",
              "−√2/2",
              "√3/2"
            ],
            "answer": "−√2/2",
            "hint": "At an angle θ, the terminal point of the unit circle is (cos θ, sin θ).",
            "steps": [
              "At an angle θ, the terminal point of the unit circle is (cos θ, sin θ).",
              "The reference angle is π/4 in quadrant IV, where the y-coordinate is negative."
            ],
            "id": "precalculus.4.2p0",
            "topic": [
              3,
              1
            ]
          },
          {
            "type": "order",
            "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Evaluate cos(5π/6) and sin(5π/6).",
            "options": [
              "The angle lies in quadrant II. Its reference angle is π − 5π/6 = π/6.",
              "For π/6, the magnitudes are √3/2 horizontally and 1/2 vertically.",
              "The x-coordinate is negative and y is positive, so the values are −√3/2 and 1/2."
            ],
            "answer": [
              "The angle lies in quadrant II. Its reference angle is π − 5π/6 = π/6.",
              "For π/6, the magnitudes are √3/2 horizontally and 1/2 vertically.",
              "The x-coordinate is negative and y is positive, so the values are −√3/2 and 1/2."
            ],
            "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
            "steps": [
              "The angle lies in quadrant II. Its reference angle is π − 5π/6 = π/6.",
              "For π/6, the magnitudes are √3/2 horizontally and 1/2 vertically.",
              "The x-coordinate is negative and y is positive, so the values are −√3/2 and 1/2."
            ],
            "id": "precalculus.4.2p1",
            "topic": [
              3,
              1
            ]
          },
          {
            "type": "choice",
            "prompt": "What is csc(π/6)?",
            "options": [
              "1/2",
              "√3",
              "2/√3",
              "2"
            ],
            "answer": "2",
            "hint": "At an angle θ, the terminal point of the unit circle is (cos θ, sin θ).",
            "steps": [
              "At an angle θ, the terminal point of the unit circle is (cos θ, sin θ).",
              "Cosecant is the reciprocal of sine, and sin(π/6) = 1/2."
            ],
            "id": "precalculus.4.2p4",
            "topic": [
              3,
              1
            ]
          },
          {
            "type": "choice",
            "prompt": "At which angle is tan θ undefined?",
            "options": [
              "π/4",
              "π",
              "3π/2",
              "2π"
            ],
            "answer": "3π/2",
            "hint": "Tangent is sin θ/cos θ, while cotangent is its reciprocal where both exist.",
            "steps": [
              "Tangent is sin θ/cos θ, while cotangent is its reciprocal where both exist.",
              "Cosine equals zero at 3π/2, so sin θ/cos θ is undefined."
            ],
            "id": "precalculus.4.3p0",
            "topic": [
              3,
              2
            ]
          },
          {
            "type": "order",
            "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Suppose sin θ = 3/5 and θ is in quadrant II. Find sec θ and tan θ.",
            "options": [
              "Use cos²θ = 1 − 9/25 = 16/25. The quadrant gives cos θ = −4/5.",
              "Take the reciprocal to get sec θ = −5/4.",
              "Divide to obtain tan θ = (3/5)/(−4/5) = −3/4."
            ],
            "answer": [
              "Use cos²θ = 1 − 9/25 = 16/25. The quadrant gives cos θ = −4/5.",
              "Take the reciprocal to get sec θ = −5/4.",
              "Divide to obtain tan θ = (3/5)/(−4/5) = −3/4."
            ],
            "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
            "steps": [
              "Use cos²θ = 1 − 9/25 = 16/25. The quadrant gives cos θ = −4/5.",
              "Take the reciprocal to get sec θ = −5/4.",
              "Divide to obtain tan θ = (3/5)/(−4/5) = −3/4."
            ],
            "id": "precalculus.4.3p1",
            "topic": [
              3,
              2
            ]
          },
          {
            "type": "choice",
            "prompt": "Which angle is coterminal with −π/3?",
            "options": [
              "π/3",
              "5π/3",
              "2π/3",
              "4π/3"
            ],
            "answer": "5π/3",
            "hint": "Tangent is sin θ/cos θ, while cotangent is its reciprocal where both exist.",
            "steps": [
              "Tangent is sin θ/cos θ, while cotangent is its reciprocal where both exist.",
              "Adding one full turn gives −π/3 + 2π = 5π/3."
            ],
            "id": "precalculus.4.3p4",
            "topic": [
              3,
              2
            ]
          },
          {
            "type": "choice",
            "prompt": "A sector has radius 6 and central angle π/3. What is its area?",
            "options": [
              "2π",
              "6π",
              "12π",
              "18π"
            ],
            "answer": "6π",
            "hint": "An angle of one radian cuts off an arc as long as the radius.",
            "steps": [
              "An angle of one radian cuts off an arc as long as the radius.",
              "A = (1/2)(6²)(π/3) = 6π."
            ],
            "id": "precalculus.3.pr0.0",
            "topic": [
              3,
              0
            ]
          },
          {
            "type": "numeric",
            "prompt": "A sector of radius 3 has arc length 6. Find θ in radians.",
            "answer": 2,
            "hint": "Use arc length s = rθ and sector area A = r²θ/2 with θ in radians.",
            "steps": [
              "Use arc length s = rθ and sector area A = r²θ/2 with θ in radians.",
              "Divide arc length by radius."
            ],
            "id": "precalculus.3.pextra0.0.0",
            "topic": [
              3,
              0
            ]
          },
          {
            "type": "numeric",
            "prompt": "A sector of radius 3 has arc length 6. Find the sector area.",
            "answer": 9,
            "hint": "Use arc length s = rθ and sector area A = r²θ/2 with θ in radians.",
            "steps": [
              "Use arc length s = rθ and sector area A = r²θ/2 with θ in radians.",
              "The area is half of 3² times 2."
            ],
            "id": "precalculus.3.pextra0.0.1",
            "topic": [
              3,
              0
            ]
          },
          {
            "type": "numeric",
            "prompt": "A sector of radius 3 has arc length 6. Find the perimeter of the sector, including the two radii.",
            "answer": 12,
            "hint": "Use arc length s = rθ and sector area A = r²θ/2 with θ in radians.",
            "steps": [
              "Use arc length s = rθ and sector area A = r²θ/2 with θ in radians.",
              "Add the arc length 6 to two radii of length 3."
            ],
            "id": "precalculus.3.pextra0.0.2",
            "topic": [
              3,
              0
            ]
          },
          {
            "type": "numeric",
            "prompt": "A sector of radius 5 has arc length 10. Find θ in radians.",
            "answer": 2,
            "hint": "Use arc length s = rθ and sector area A = r²θ/2 with θ in radians.",
            "steps": [
              "Use arc length s = rθ and sector area A = r²θ/2 with θ in radians.",
              "Divide arc length by radius."
            ],
            "id": "precalculus.3.pextra0.1.0",
            "topic": [
              3,
              0
            ]
          },
          {
            "type": "numeric",
            "prompt": "A sector of radius 5 has arc length 10. Find the sector area.",
            "answer": 25,
            "hint": "Use arc length s = rθ and sector area A = r²θ/2 with θ in radians.",
            "steps": [
              "Use arc length s = rθ and sector area A = r²θ/2 with θ in radians.",
              "The area is half of 5² times 2."
            ],
            "id": "precalculus.3.pextra0.1.1",
            "topic": [
              3,
              0
            ]
          },
          {
            "type": "numeric",
            "prompt": "A sector of radius 5 has arc length 10. Find the perimeter of the sector, including the two radii.",
            "answer": 20,
            "hint": "Use arc length s = rθ and sector area A = r²θ/2 with θ in radians.",
            "steps": [
              "Use arc length s = rθ and sector area A = r²θ/2 with θ in radians.",
              "Add the arc length 10 to two radii of length 5."
            ],
            "id": "precalculus.3.pextra0.1.2",
            "topic": [
              3,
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
            "prompt": "A sector has radius 6 and central angle π/3. What is its area?",
            "options": [
              "2π",
              "6π",
              "12π",
              "18π"
            ],
            "answer": "6π",
            "hint": "An angle of one radian cuts off an arc as long as the radius.",
            "steps": [
              "An angle of one radian cuts off an arc as long as the radius.",
              "A = (1/2)(6²)(π/3) = 6π."
            ],
            "id": "precalculus.4.1e0",
            "topic": [
              3,
              0
            ]
          },
          {
            "type": "order",
            "prompt": "Rebuild the worked solution in the sequence shown in your lesson. A wheel of radius 12 cm turns through 150°. Find the arc length.",
            "options": [
              "Convert the angle to radians by multiplying 150 by π/180, giving 5π/6.",
              "Use s = rθ to compute 12(5π/6).",
              "The rim travels 10π cm, about 31.4 cm."
            ],
            "answer": [
              "Convert the angle to radians by multiplying 150 by π/180, giving 5π/6.",
              "Use s = rθ to compute 12(5π/6).",
              "The rim travels 10π cm, about 31.4 cm."
            ],
            "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
            "steps": [
              "Convert the angle to radians by multiplying 150 by π/180, giving 5π/6.",
              "Use s = rθ to compute 12(5π/6).",
              "The rim travels 10π cm, about 31.4 cm."
            ],
            "id": "precalculus.4.1e1",
            "topic": [
              3,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "Convert 225° to radians.",
            "options": [
              "3π/4",
              "5π/4",
              "7π/6",
              "5π/6"
            ],
            "answer": "5π/4",
            "hint": "An angle of one radian cuts off an arc as long as the radius.",
            "steps": [
              "An angle of one radian cuts off an arc as long as the radius.",
              "Multiply 225 by π/180 and reduce."
            ],
            "id": "precalculus.4.1e2",
            "topic": [
              3,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "A radius of 4 subtends an arc of length 10. What is the angle in radians?",
            "options": [
              "40",
              "0.4",
              "2.5",
              "5"
            ],
            "answer": "2.5",
            "hint": "An angle of one radian cuts off an arc as long as the radius.",
            "steps": [
              "An angle of one radian cuts off an arc as long as the radius.",
              "θ = s/r = 10/4 = 2.5."
            ],
            "id": "precalculus.4.1e3",
            "topic": [
              3,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "Which point corresponds to θ = 4π/3?",
            "options": [
              "(−1/2, −√3/2)",
              "(−√3/2, −1/2)",
              "(1/2, −√3/2)",
              "(−1/2, √3/2)"
            ],
            "answer": "(−1/2, −√3/2)",
            "hint": "An angle of one radian cuts off an arc as long as the radius.",
            "steps": [
              "An angle of one radian cuts off an arc as long as the radius.",
              "The reference angle is π/3 in quadrant III, where both coordinates are negative."
            ],
            "id": "precalculus.4.1e4",
            "topic": [
              3,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "What is sin(7π/4)?",
            "options": [
              "√2/2",
              "−1/2",
              "−√2/2",
              "√3/2"
            ],
            "answer": "−√2/2",
            "hint": "At an angle θ, the terminal point of the unit circle is (cos θ, sin θ).",
            "steps": [
              "At an angle θ, the terminal point of the unit circle is (cos θ, sin θ).",
              "The reference angle is π/4 in quadrant IV, where the y-coordinate is negative."
            ],
            "id": "precalculus.4.2e0",
            "topic": [
              3,
              1
            ]
          },
          {
            "type": "order",
            "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Evaluate cos(5π/6) and sin(5π/6).",
            "options": [
              "The angle lies in quadrant II. Its reference angle is π − 5π/6 = π/6.",
              "For π/6, the magnitudes are √3/2 horizontally and 1/2 vertically.",
              "The x-coordinate is negative and y is positive, so the values are −√3/2 and 1/2."
            ],
            "answer": [
              "The angle lies in quadrant II. Its reference angle is π − 5π/6 = π/6.",
              "For π/6, the magnitudes are √3/2 horizontally and 1/2 vertically.",
              "The x-coordinate is negative and y is positive, so the values are −√3/2 and 1/2."
            ],
            "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
            "steps": [
              "The angle lies in quadrant II. Its reference angle is π − 5π/6 = π/6.",
              "For π/6, the magnitudes are √3/2 horizontally and 1/2 vertically.",
              "The x-coordinate is negative and y is positive, so the values are −√3/2 and 1/2."
            ],
            "id": "precalculus.4.2e1",
            "topic": [
              3,
              1
            ]
          },
          {
            "type": "choice",
            "prompt": "What is csc(π/6)?",
            "options": [
              "1/2",
              "√3",
              "2/√3",
              "2"
            ],
            "answer": "2",
            "hint": "At an angle θ, the terminal point of the unit circle is (cos θ, sin θ).",
            "steps": [
              "At an angle θ, the terminal point of the unit circle is (cos θ, sin θ).",
              "Cosecant is the reciprocal of sine, and sin(π/6) = 1/2."
            ],
            "id": "precalculus.4.2e4",
            "topic": [
              3,
              1
            ]
          },
          {
            "type": "choice",
            "prompt": "At which angle is tan θ undefined?",
            "options": [
              "π/4",
              "π",
              "3π/2",
              "2π"
            ],
            "answer": "3π/2",
            "hint": "Tangent is sin θ/cos θ, while cotangent is its reciprocal where both exist.",
            "steps": [
              "Tangent is sin θ/cos θ, while cotangent is its reciprocal where both exist.",
              "Cosine equals zero at 3π/2, so sin θ/cos θ is undefined."
            ],
            "id": "precalculus.4.3e0",
            "topic": [
              3,
              2
            ]
          },
          {
            "type": "order",
            "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Suppose sin θ = 3/5 and θ is in quadrant II. Find sec θ and tan θ.",
            "options": [
              "Use cos²θ = 1 − 9/25 = 16/25. The quadrant gives cos θ = −4/5.",
              "Take the reciprocal to get sec θ = −5/4.",
              "Divide to obtain tan θ = (3/5)/(−4/5) = −3/4."
            ],
            "answer": [
              "Use cos²θ = 1 − 9/25 = 16/25. The quadrant gives cos θ = −4/5.",
              "Take the reciprocal to get sec θ = −5/4.",
              "Divide to obtain tan θ = (3/5)/(−4/5) = −3/4."
            ],
            "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
            "steps": [
              "Use cos²θ = 1 − 9/25 = 16/25. The quadrant gives cos θ = −4/5.",
              "Take the reciprocal to get sec θ = −5/4.",
              "Divide to obtain tan θ = (3/5)/(−4/5) = −3/4."
            ],
            "id": "precalculus.4.3e1",
            "topic": [
              3,
              2
            ]
          },
          {
            "type": "choice",
            "prompt": "Which angle is coterminal with −π/3?",
            "options": [
              "π/3",
              "5π/3",
              "2π/3",
              "4π/3"
            ],
            "answer": "5π/3",
            "hint": "Tangent is sin θ/cos θ, while cotangent is its reciprocal where both exist.",
            "steps": [
              "Tangent is sin θ/cos θ, while cotangent is its reciprocal where both exist.",
              "Adding one full turn gives −π/3 + 2π = 5π/3."
            ],
            "id": "precalculus.4.3e4",
            "topic": [
              3,
              2
            ]
          },
          {
            "type": "choice",
            "prompt": "A sector has radius 6 and central angle π/3. What is its area?",
            "options": [
              "2π",
              "6π",
              "12π",
              "18π"
            ],
            "answer": "6π",
            "hint": "An angle of one radian cuts off an arc as long as the radius.",
            "steps": [
              "An angle of one radian cuts off an arc as long as the radius.",
              "A = (1/2)(6²)(π/3) = 6π."
            ],
            "id": "precalculus.3.er0.0",
            "topic": [
              3,
              0
            ]
          },
          {
            "type": "order",
            "prompt": "Rebuild the worked solution in the sequence shown in your lesson. A wheel of radius 12 cm turns through 150°. Find the arc length.",
            "options": [
              "Convert the angle to radians by multiplying 150 by π/180, giving 5π/6.",
              "Use s = rθ to compute 12(5π/6).",
              "The rim travels 10π cm, about 31.4 cm."
            ],
            "answer": [
              "Convert the angle to radians by multiplying 150 by π/180, giving 5π/6.",
              "Use s = rθ to compute 12(5π/6).",
              "The rim travels 10π cm, about 31.4 cm."
            ],
            "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
            "steps": [
              "Convert the angle to radians by multiplying 150 by π/180, giving 5π/6.",
              "Use s = rθ to compute 12(5π/6).",
              "The rim travels 10π cm, about 31.4 cm."
            ],
            "id": "precalculus.3.er0.1",
            "topic": [
              3,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "Convert 225° to radians.",
            "options": [
              "3π/4",
              "5π/4",
              "7π/6",
              "5π/6"
            ],
            "answer": "5π/4",
            "hint": "An angle of one radian cuts off an arc as long as the radius.",
            "steps": [
              "An angle of one radian cuts off an arc as long as the radius.",
              "Multiply 225 by π/180 and reduce."
            ],
            "id": "precalculus.3.er0.2",
            "topic": [
              3,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "A radius of 4 subtends an arc of length 10. What is the angle in radians?",
            "options": [
              "40",
              "0.4",
              "2.5",
              "5"
            ],
            "answer": "2.5",
            "hint": "An angle of one radian cuts off an arc as long as the radius.",
            "steps": [
              "An angle of one radian cuts off an arc as long as the radius.",
              "θ = s/r = 10/4 = 2.5."
            ],
            "id": "precalculus.3.er0.3",
            "topic": [
              3,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "Which point corresponds to θ = 4π/3?",
            "options": [
              "(−1/2, −√3/2)",
              "(−√3/2, −1/2)",
              "(1/2, −√3/2)",
              "(−1/2, √3/2)"
            ],
            "answer": "(−1/2, −√3/2)",
            "hint": "An angle of one radian cuts off an arc as long as the radius.",
            "steps": [
              "An angle of one radian cuts off an arc as long as the radius.",
              "The reference angle is π/3 in quadrant III, where both coordinates are negative."
            ],
            "id": "precalculus.3.er0.4",
            "topic": [
              3,
              0
            ]
          },
          {
            "type": "numeric",
            "prompt": "A sector of radius 7 has arc length 14. Find θ in radians.",
            "answer": 2,
            "hint": "Use arc length s = rθ and sector area A = r²θ/2 with θ in radians.",
            "steps": [
              "Use arc length s = rθ and sector area A = r²θ/2 with θ in radians.",
              "Divide arc length by radius."
            ],
            "id": "precalculus.3.eextra0.0.0",
            "topic": [
              3,
              0
            ]
          },
          {
            "type": "numeric",
            "prompt": "A sector of radius 7 has arc length 14. Find the sector area.",
            "answer": 49,
            "hint": "Use arc length s = rθ and sector area A = r²θ/2 with θ in radians.",
            "steps": [
              "Use arc length s = rθ and sector area A = r²θ/2 with θ in radians.",
              "The area is half of 7² times 2."
            ],
            "id": "precalculus.3.eextra0.0.1",
            "topic": [
              3,
              0
            ]
          },
          {
            "type": "numeric",
            "prompt": "A sector of radius 7 has arc length 14. Find the perimeter of the sector, including the two radii.",
            "answer": 28,
            "hint": "Use arc length s = rθ and sector area A = r²θ/2 with θ in radians.",
            "steps": [
              "Use arc length s = rθ and sector area A = r²θ/2 with θ in radians.",
              "Add the arc length 14 to two radii of length 7."
            ],
            "id": "precalculus.3.eextra0.0.2",
            "topic": [
              3,
              0
            ]
          },
          {
            "type": "numeric",
            "prompt": "A sector of radius 9 has arc length 18. Find θ in radians.",
            "answer": 2,
            "hint": "Use arc length s = rθ and sector area A = r²θ/2 with θ in radians.",
            "steps": [
              "Use arc length s = rθ and sector area A = r²θ/2 with θ in radians.",
              "Divide arc length by radius."
            ],
            "id": "precalculus.3.eextra0.1.0",
            "topic": [
              3,
              0
            ]
          },
          {
            "type": "numeric",
            "prompt": "A sector of radius 9 has arc length 18. Find the sector area.",
            "answer": 81,
            "hint": "Use arc length s = rθ and sector area A = r²θ/2 with θ in radians.",
            "steps": [
              "Use arc length s = rθ and sector area A = r²θ/2 with θ in radians.",
              "The area is half of 9² times 2."
            ],
            "id": "precalculus.3.eextra0.1.1",
            "topic": [
              3,
              0
            ]
          },
          {
            "type": "numeric",
            "prompt": "A sector of radius 9 has arc length 18. Find the perimeter of the sector, including the two radii.",
            "answer": 36,
            "hint": "Use arc length s = rθ and sector area A = r²θ/2 with θ in radians.",
            "steps": [
              "Use arc length s = rθ and sector area A = r²θ/2 with θ in radians.",
              "Add the arc length 18 to two radii of length 9."
            ],
            "id": "precalculus.3.eextra0.1.2",
            "topic": [
              3,
              0
            ]
          }
        ]
      }
    },
    {
      "title": "Periodic graphs and models",
      "summary": "Identify the features of trigonometric graphs and fit a periodic model to measurements.",
      "lessons": [
        {
          "title": "Track a sinusoid through one cycle",
          "body": "For y = A sin(B(x − C)) + D with B > 0, the midline is y = D, amplitude is |A|, period is 2π/B, and the horizontal shift is C. Starting at x = C, advance in quarter-periods to locate the midline crossings and extremes. Cosine begins at an extreme instead.",
          "example": "Sketch one cycle of y = 3 sin(2(x − π/4)) − 1.",
          "steps": [
            "The midline is −1 and the period is π. The quarter-period is π/4.",
            "Start at (π/4, −1). Add quarter-periods to reach (π/2, 2), (3π/4, −1), and (π, −4).",
            "Return to the midline at (5π/4, −1) and connect the points with a smooth periodic curve."
          ],
          "activity": {
            "kind": "match",
            "title": "Match the results",
            "prompt": "Match each prompt with its correct result.",
            "pairs": [
              {
                "label": "What is the period of y = −4 cos(3x) + 2?",
                "answer": "2π/3"
              },
              {
                "label": "What is the midline of y = −5 sin(4x) + 6?",
                "answer": "y = 6"
              },
              {
                "label": "A sinusoid has period 8. Which positive B belongs in sin(Bx)?",
                "answer": "π/4"
              }
            ],
            "hint": "For y = A sin(B(x − C)) + D with B > 0, the midline is y = D, amplitude is |A|, period is 2π/B, and the horizontal shift is C.",
            "solution": "Read the worked example again to check the method."
          },
          "questions": [
            {
              "type": "choice",
              "prompt": "What is the period of y = −4 cos(3x) + 2?",
              "options": [
                "6π",
                "3π",
                "2π/3",
                "π/3"
              ],
              "answer": "2π/3",
              "hint": "For y = A sin(B(x − C)) + D with B > 0, the midline is y = D, amplitude is |A|, period is 2π/B, and the horizontal shift is C.",
              "steps": [
                "For y = A sin(B(x − C)) + D with B > 0, the midline is y = D, amplitude is |A|, period is 2π/B, and the horizontal shift is C.",
                "The factor 3 inside cosine makes the period 2π/3."
              ],
              "id": "precalculus.5.1q0",
              "topic": [
                4,
                0
              ]
            },
            {
              "type": "order",
              "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Sketch one cycle of y = 3 sin(2(x − π/4)) − 1.",
              "options": [
                "The midline is −1 and the period is π. The quarter-period is π/4.",
                "Start at (π/4, −1). Add quarter-periods to reach (π/2, 2), (3π/4, −1), and (π, −4).",
                "Return to the midline at (5π/4, −1) and connect the points with a smooth periodic curve."
              ],
              "answer": [
                "The midline is −1 and the period is π. The quarter-period is π/4.",
                "Start at (π/4, −1). Add quarter-periods to reach (π/2, 2), (3π/4, −1), and (π, −4).",
                "Return to the midline at (5π/4, −1) and connect the points with a smooth periodic curve."
              ],
              "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
              "steps": [
                "The midline is −1 and the period is π. The quarter-period is π/4.",
                "Start at (π/4, −1). Add quarter-periods to reach (π/2, 2), (3π/4, −1), and (π, −4).",
                "Return to the midline at (5π/4, −1) and connect the points with a smooth periodic curve."
              ],
              "id": "precalculus.5.1q1",
              "topic": [
                4,
                0
              ]
            },
            {
              "type": "choice",
              "prompt": "What is the midline of y = −5 sin(4x) + 6?",
              "options": [
                "y = 4",
                "y = −5",
                "y = 6",
                "y = 1"
              ],
              "answer": "y = 6",
              "hint": "For y = A sin(B(x − C)) + D with B > 0, the midline is y = D, amplitude is |A|, period is 2π/B, and the horizontal shift is C.",
              "steps": [
                "For y = A sin(B(x − C)) + D with B > 0, the midline is y = D, amplitude is |A|, period is 2π/B, and the horizontal shift is C.",
                "The constant outside the sine shifts its center to 6."
              ],
              "id": "precalculus.5.1q2",
              "topic": [
                4,
                0
              ]
            },
            {
              "type": "choice",
              "prompt": "A sinusoid has period 8. Which positive B belongs in sin(Bx)?",
              "options": [
                "π/8",
                "π/4",
                "4π",
                "8π"
              ],
              "answer": "π/4",
              "hint": "For y = A sin(B(x − C)) + D with B > 0, the midline is y = D, amplitude is |A|, period is 2π/B, and the horizontal shift is C.",
              "steps": [
                "For y = A sin(B(x − C)) + D with B > 0, the midline is y = D, amplitude is |A|, period is 2π/B, and the horizontal shift is C.",
                "B = 2π/8 = π/4."
              ],
              "id": "precalculus.5.1q3",
              "topic": [
                4,
                0
              ]
            },
            {
              "type": "choice",
              "prompt": "What is the period of y = tan(x/3)?",
              "options": [
                "π/3",
                "6π",
                "3π",
                "2π/3"
              ],
              "answer": "3π",
              "hint": "For y = A sin(B(x − C)) + D with B > 0, the midline is y = D, amplitude is |A|, period is 2π/B, and the horizontal shift is C.",
              "steps": [
                "For y = A sin(B(x − C)) + D with B > 0, the midline is y = D, amplitude is |A|, period is 2π/B, and the horizontal shift is C.",
                "Tangent's period scales to π/(1/3) = 3π."
              ],
              "id": "precalculus.5.1q4",
              "topic": [
                4,
                0
              ]
            }
          ],
          "mathWise": {
            "id": "B-zQ6EySUUc",
            "title": "Sinusoidal graphs and transformations"
          }
        },
        {
          "title": "Recognize tangent and reciprocal graphs",
          "body": "Tangent has period π and vertical asymptotes where cosine vanishes. The graph of secant consists of the reciprocal of each nonzero cosine value, so it has vertices at cosine's extrema and asymptotes at its zeros. Similar reasoning links cotangent to tangent and cosecant to sine.",
          "example": "Find the two asymptotes around x = 0 for y = tan(2x).",
          "steps": [
            "The cosine denominator vanishes when 2x = π/2 + kπ for an integer k.",
            "Divide by 2 to get x = π/4 + kπ/2.",
            "The nearest such values are x = −π/4 and x = π/4. The center of the branch is (0, 0)."
          ],
          "activity": {
            "kind": "match",
            "title": "Match the results",
            "prompt": "Match each prompt with its correct result.",
            "pairs": [
              {
                "label": "Which values can y = sec x take?",
                "answer": "Values ≤ −1 or ≥ 1"
              },
              {
                "label": "What is the midline of y = −5 sin(4x) + 6?",
                "answer": "y = 6"
              },
              {
                "label": "A sinusoid has period 8. Which positive B belongs in sin(Bx)?",
                "answer": "π/4"
              }
            ],
            "hint": "Tangent has period π and vertical asymptotes where cosine vanishes.",
            "solution": "Read the worked example again to check the method."
          },
          "questions": [
            {
              "type": "choice",
              "prompt": "Which values can y = sec x take?",
              "options": [
                "Only values from −1 to 1",
                "Every real value",
                "Only positive values",
                "Values ≤ −1 or ≥ 1"
              ],
              "answer": "Values ≤ −1 or ≥ 1",
              "hint": "Tangent has period π and vertical asymptotes where cosine vanishes.",
              "steps": [
                "Tangent has period π and vertical asymptotes where cosine vanishes.",
                "Reciprocals of nonzero cosine values have absolute value at least 1."
              ],
              "id": "precalculus.5.2q0",
              "topic": [
                4,
                1
              ]
            },
            {
              "type": "order",
              "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Find the two asymptotes around x = 0 for y = tan(2x).",
              "options": [
                "The cosine denominator vanishes when 2x = π/2 + kπ for an integer k.",
                "Divide by 2 to get x = π/4 + kπ/2.",
                "The nearest such values are x = −π/4 and x = π/4. The center of the branch is (0, 0)."
              ],
              "answer": [
                "The cosine denominator vanishes when 2x = π/2 + kπ for an integer k.",
                "Divide by 2 to get x = π/4 + kπ/2.",
                "The nearest such values are x = −π/4 and x = π/4. The center of the branch is (0, 0)."
              ],
              "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
              "steps": [
                "The cosine denominator vanishes when 2x = π/2 + kπ for an integer k.",
                "Divide by 2 to get x = π/4 + kπ/2.",
                "The nearest such values are x = −π/4 and x = π/4. The center of the branch is (0, 0)."
              ],
              "id": "precalculus.5.2q1",
              "topic": [
                4,
                1
              ]
            },
            {
              "type": "choice",
              "prompt": "A sinusoid has period 8. Which positive B belongs in sin(Bx)?",
              "options": [
                "π/8",
                "π/4",
                "4π",
                "8π"
              ],
              "answer": "π/4",
              "hint": "Tangent has period π and vertical asymptotes where cosine vanishes.",
              "steps": [
                "Tangent has period π and vertical asymptotes where cosine vanishes.",
                "B = 2π/8 = π/4."
              ],
              "id": "precalculus.5.2q2",
              "topic": [
                4,
                1
              ]
            },
            {
              "type": "choice",
              "prompt": "What is the period of y = tan(x/3)?",
              "options": [
                "π/3",
                "6π",
                "3π",
                "2π/3"
              ],
              "answer": "3π",
              "hint": "Tangent has period π and vertical asymptotes where cosine vanishes.",
              "steps": [
                "Tangent has period π and vertical asymptotes where cosine vanishes.",
                "Tangent's period scales to π/(1/3) = 3π."
              ],
              "id": "precalculus.5.2q3",
              "topic": [
                4,
                1
              ]
            },
            {
              "type": "choice",
              "prompt": "A Ferris wheel has a center height of 18 m and a radius of 12 m. What is the lowest seat height?",
              "options": [
                "6 m",
                "12 m",
                "18 m",
                "30 m"
              ],
              "answer": "6 m",
              "hint": "Tangent has period π and vertical asymptotes where cosine vanishes.",
              "steps": [
                "Tangent has period π and vertical asymptotes where cosine vanishes.",
                "At the bottom a seat lies one radius below the center, at 18 − 12 = 6."
              ],
              "id": "precalculus.5.2q4",
              "topic": [
                4,
                1
              ]
            }
          ]
        },
        {
          "title": "Model a repeating event",
          "body": "From the highest and lowest measurements, compute the midline as their mean and the amplitude as half their difference. The time between successive highs gives the period. A cosine curve with positive amplitude reaches its maximum at its phase shift, making it convenient when a peak time is known.",
          "example": "A tide is 5 m at noon and 1 m six hours later. Assume a sinusoid with the next high at midnight. Model height t hours after noon.",
          "steps": [
            "Average the extremes to get midline 3 m and subtract to get amplitude 2 m.",
            "A full cycle lasts 12 hours, so the angular frequency is 2π/12 = π/6.",
            "The initial height is maximal, giving h(t) = 3 + 2 cos(πt/6). It predicts 3 m after three hours."
          ],
          "activity": {
            "kind": "match",
            "title": "Match the results",
            "prompt": "Match each prompt with its correct result.",
            "pairs": [
              {
                "label": "A sinusoid ranges from 7 to 19. What are its amplitude and midline?",
                "answer": "6 and 13"
              },
              {
                "label": "What is the midline of y = −5 sin(4x) + 6?",
                "answer": "y = 6"
              },
              {
                "label": "A sinusoid has period 8. Which positive B belongs in sin(Bx)?",
                "answer": "π/4"
              }
            ],
            "hint": "From the highest and lowest measurements, compute the midline as their mean and the amplitude as half their difference.",
            "solution": "Read the worked example again to check the method."
          },
          "questions": [
            {
              "type": "choice",
              "prompt": "A sinusoid ranges from 7 to 19. What are its amplitude and midline?",
              "options": [
                "12 and 13",
                "6 and 13",
                "6 and 12",
                "13 and 6"
              ],
              "answer": "6 and 13",
              "hint": "From the highest and lowest measurements, compute the midline as their mean and the amplitude as half their difference.",
              "steps": [
                "From the highest and lowest measurements, compute the midline as their mean and the amplitude as half their difference.",
                "Half the range is 6 and the mean of 7 and 19 is 13."
              ],
              "id": "precalculus.5.3q0",
              "topic": [
                4,
                2
              ]
            },
            {
              "type": "order",
              "prompt": "Rebuild the worked solution in the sequence shown in your lesson. A tide is 5 m at noon and 1 m six hours later. Assume a sinusoid with the next high at midnight. Model height t hours after noon.",
              "options": [
                "Average the extremes to get midline 3 m and subtract to get amplitude 2 m.",
                "A full cycle lasts 12 hours, so the angular frequency is 2π/12 = π/6.",
                "The initial height is maximal, giving h(t) = 3 + 2 cos(πt/6). It predicts 3 m after three hours."
              ],
              "answer": [
                "Average the extremes to get midline 3 m and subtract to get amplitude 2 m.",
                "A full cycle lasts 12 hours, so the angular frequency is 2π/12 = π/6.",
                "The initial height is maximal, giving h(t) = 3 + 2 cos(πt/6). It predicts 3 m after three hours."
              ],
              "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
              "steps": [
                "Average the extremes to get midline 3 m and subtract to get amplitude 2 m.",
                "A full cycle lasts 12 hours, so the angular frequency is 2π/12 = π/6.",
                "The initial height is maximal, giving h(t) = 3 + 2 cos(πt/6). It predicts 3 m after three hours."
              ],
              "id": "precalculus.5.3q1",
              "topic": [
                4,
                2
              ]
            },
            {
              "type": "choice",
              "prompt": "What is the period of y = tan(x/3)?",
              "options": [
                "π/3",
                "6π",
                "3π",
                "2π/3"
              ],
              "answer": "3π",
              "hint": "From the highest and lowest measurements, compute the midline as their mean and the amplitude as half their difference.",
              "steps": [
                "From the highest and lowest measurements, compute the midline as their mean and the amplitude as half their difference.",
                "Tangent's period scales to π/(1/3) = 3π."
              ],
              "id": "precalculus.5.3q2",
              "topic": [
                4,
                2
              ]
            },
            {
              "type": "choice",
              "prompt": "A Ferris wheel has a center height of 18 m and a radius of 12 m. What is the lowest seat height?",
              "options": [
                "6 m",
                "12 m",
                "18 m",
                "30 m"
              ],
              "answer": "6 m",
              "hint": "From the highest and lowest measurements, compute the midline as their mean and the amplitude as half their difference.",
              "steps": [
                "From the highest and lowest measurements, compute the midline as their mean and the amplitude as half their difference.",
                "At the bottom a seat lies one radius below the center, at 18 − 12 = 6."
              ],
              "id": "precalculus.5.3q3",
              "topic": [
                4,
                2
              ]
            },
            {
              "type": "choice",
              "prompt": "What is arctan(1)?",
              "options": [
                "5π/4",
                "π",
                "π/2",
                "π/4"
              ],
              "answer": "π/4",
              "hint": "From the highest and lowest measurements, compute the midline as their mean and the amplitude as half their difference.",
              "steps": [
                "From the highest and lowest measurements, compute the midline as their mean and the amplitude as half their difference.",
                "The principal angle with tangent 1 is π/4."
              ],
              "id": "precalculus.5.3q4",
              "topic": [
                4,
                2
              ]
            }
          ]
        },
        {
          "title": "Reverse a trigonometric value",
          "body": "Inverse sine returns an angle in [−π/2, π/2]. Inverse cosine uses [0, π], and inverse tangent uses (−π/2, π/2). These restricted ranges select one representative angle. For an equation on an entire circle, find any additional angles separately.",
          "example": "Evaluate arccos(cos(5π/3)).",
          "steps": [
            "The original angle 5π/3 is outside the output range of arccos.",
            "Its cosine is 1/2. The angle in [0, π] with cosine 1/2 is π/3.",
            "Therefore arccos(cos(5π/3)) = π/3."
          ],
          "activity": {
            "kind": "match",
            "title": "Match the results",
            "prompt": "Match each prompt with its correct result.",
            "pairs": [
              {
                "label": "Evaluate arcsin(−√3/2).",
                "answer": "−π/3"
              },
              {
                "label": "What is the midline of y = −5 sin(4x) + 6?",
                "answer": "y = 6"
              },
              {
                "label": "A sinusoid has period 8. Which positive B belongs in sin(Bx)?",
                "answer": "π/4"
              }
            ],
            "hint": "Inverse sine returns an angle in [−π/2, π/2].",
            "solution": "Read the worked example again to check the method."
          },
          "questions": [
            {
              "type": "choice",
              "prompt": "Evaluate arcsin(−√3/2).",
              "options": [
                "4π/3",
                "−π/3",
                "−2π/3",
                "5π/3"
              ],
              "answer": "−π/3",
              "hint": "Inverse sine returns an angle in [−π/2, π/2].",
              "steps": [
                "Inverse sine returns an angle in [−π/2, π/2].",
                "The angle −π/3 lies in the principal range and has sine −√3/2."
              ],
              "id": "precalculus.5.4q0",
              "topic": [
                4,
                3
              ]
            },
            {
              "type": "order",
              "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Evaluate arccos(cos(5π/3)).",
              "options": [
                "The original angle 5π/3 is outside the output range of arccos.",
                "Its cosine is 1/2. The angle in [0, π] with cosine 1/2 is π/3.",
                "Therefore arccos(cos(5π/3)) = π/3."
              ],
              "answer": [
                "The original angle 5π/3 is outside the output range of arccos.",
                "Its cosine is 1/2. The angle in [0, π] with cosine 1/2 is π/3.",
                "Therefore arccos(cos(5π/3)) = π/3."
              ],
              "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
              "steps": [
                "The original angle 5π/3 is outside the output range of arccos.",
                "Its cosine is 1/2. The angle in [0, π] with cosine 1/2 is π/3.",
                "Therefore arccos(cos(5π/3)) = π/3."
              ],
              "id": "precalculus.5.4q1",
              "topic": [
                4,
                3
              ]
            },
            {
              "type": "choice",
              "prompt": "A Ferris wheel has a center height of 18 m and a radius of 12 m. What is the lowest seat height?",
              "options": [
                "6 m",
                "12 m",
                "18 m",
                "30 m"
              ],
              "answer": "6 m",
              "hint": "Inverse sine returns an angle in [−π/2, π/2].",
              "steps": [
                "Inverse sine returns an angle in [−π/2, π/2].",
                "At the bottom a seat lies one radius below the center, at 18 − 12 = 6."
              ],
              "id": "precalculus.5.4q2",
              "topic": [
                4,
                3
              ]
            },
            {
              "type": "choice",
              "prompt": "What is arctan(1)?",
              "options": [
                "5π/4",
                "π",
                "π/2",
                "π/4"
              ],
              "answer": "π/4",
              "hint": "Inverse sine returns an angle in [−π/2, π/2].",
              "steps": [
                "Inverse sine returns an angle in [−π/2, π/2].",
                "The principal angle with tangent 1 is π/4."
              ],
              "id": "precalculus.5.4q3",
              "topic": [
                4,
                3
              ]
            },
            {
              "type": "choice",
              "prompt": "What is the midline of y = −5 sin(4x) + 6?",
              "options": [
                "y = 4",
                "y = −5",
                "y = 6",
                "y = 1"
              ],
              "answer": "y = 6",
              "hint": "Inverse sine returns an angle in [−π/2, π/2].",
              "steps": [
                "Inverse sine returns an angle in [−π/2, π/2].",
                "The constant outside the sine shifts its center to 6."
              ],
              "id": "precalculus.5.4q4",
              "topic": [
                4,
                3
              ]
            }
          ],
          "mathWise": {
            "id": "K1v9bjEKSwE",
            "title": "Tangent and inverse trigonometric functions"
          }
        }
      ],
      "practiceTest": {
        "count": 12,
        "questions": [
          {
            "type": "choice",
            "prompt": "What is the period of y = −4 cos(3x) + 2?",
            "options": [
              "6π",
              "3π",
              "2π/3",
              "π/3"
            ],
            "answer": "2π/3",
            "hint": "For y = A sin(B(x − C)) + D with B > 0, the midline is y = D, amplitude is |A|, period is 2π/B, and the horizontal shift is C.",
            "steps": [
              "For y = A sin(B(x − C)) + D with B > 0, the midline is y = D, amplitude is |A|, period is 2π/B, and the horizontal shift is C.",
              "The factor 3 inside cosine makes the period 2π/3."
            ],
            "id": "precalculus.5.1p0",
            "topic": [
              4,
              0
            ]
          },
          {
            "type": "order",
            "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Sketch one cycle of y = 3 sin(2(x − π/4)) − 1.",
            "options": [
              "The midline is −1 and the period is π. The quarter-period is π/4.",
              "Start at (π/4, −1). Add quarter-periods to reach (π/2, 2), (3π/4, −1), and (π, −4).",
              "Return to the midline at (5π/4, −1) and connect the points with a smooth periodic curve."
            ],
            "answer": [
              "The midline is −1 and the period is π. The quarter-period is π/4.",
              "Start at (π/4, −1). Add quarter-periods to reach (π/2, 2), (3π/4, −1), and (π, −4).",
              "Return to the midline at (5π/4, −1) and connect the points with a smooth periodic curve."
            ],
            "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
            "steps": [
              "The midline is −1 and the period is π. The quarter-period is π/4.",
              "Start at (π/4, −1). Add quarter-periods to reach (π/2, 2), (3π/4, −1), and (π, −4).",
              "Return to the midline at (5π/4, −1) and connect the points with a smooth periodic curve."
            ],
            "id": "precalculus.5.1p1",
            "topic": [
              4,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "What is the midline of y = −5 sin(4x) + 6?",
            "options": [
              "y = 4",
              "y = −5",
              "y = 6",
              "y = 1"
            ],
            "answer": "y = 6",
            "hint": "For y = A sin(B(x − C)) + D with B > 0, the midline is y = D, amplitude is |A|, period is 2π/B, and the horizontal shift is C.",
            "steps": [
              "For y = A sin(B(x − C)) + D with B > 0, the midline is y = D, amplitude is |A|, period is 2π/B, and the horizontal shift is C.",
              "The constant outside the sine shifts its center to 6."
            ],
            "id": "precalculus.5.1p2",
            "topic": [
              4,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "A sinusoid has period 8. Which positive B belongs in sin(Bx)?",
            "options": [
              "π/8",
              "π/4",
              "4π",
              "8π"
            ],
            "answer": "π/4",
            "hint": "For y = A sin(B(x − C)) + D with B > 0, the midline is y = D, amplitude is |A|, period is 2π/B, and the horizontal shift is C.",
            "steps": [
              "For y = A sin(B(x − C)) + D with B > 0, the midline is y = D, amplitude is |A|, period is 2π/B, and the horizontal shift is C.",
              "B = 2π/8 = π/4."
            ],
            "id": "precalculus.5.1p3",
            "topic": [
              4,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "What is the period of y = tan(x/3)?",
            "options": [
              "π/3",
              "6π",
              "3π",
              "2π/3"
            ],
            "answer": "3π",
            "hint": "For y = A sin(B(x − C)) + D with B > 0, the midline is y = D, amplitude is |A|, period is 2π/B, and the horizontal shift is C.",
            "steps": [
              "For y = A sin(B(x − C)) + D with B > 0, the midline is y = D, amplitude is |A|, period is 2π/B, and the horizontal shift is C.",
              "Tangent's period scales to π/(1/3) = 3π."
            ],
            "id": "precalculus.5.1p4",
            "topic": [
              4,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "Which values can y = sec x take?",
            "options": [
              "Only values from −1 to 1",
              "Every real value",
              "Only positive values",
              "Values ≤ −1 or ≥ 1"
            ],
            "answer": "Values ≤ −1 or ≥ 1",
            "hint": "Tangent has period π and vertical asymptotes where cosine vanishes.",
            "steps": [
              "Tangent has period π and vertical asymptotes where cosine vanishes.",
              "Reciprocals of nonzero cosine values have absolute value at least 1."
            ],
            "id": "precalculus.5.2p0",
            "topic": [
              4,
              1
            ]
          },
          {
            "type": "order",
            "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Find the two asymptotes around x = 0 for y = tan(2x).",
            "options": [
              "The cosine denominator vanishes when 2x = π/2 + kπ for an integer k.",
              "Divide by 2 to get x = π/4 + kπ/2.",
              "The nearest such values are x = −π/4 and x = π/4. The center of the branch is (0, 0)."
            ],
            "answer": [
              "The cosine denominator vanishes when 2x = π/2 + kπ for an integer k.",
              "Divide by 2 to get x = π/4 + kπ/2.",
              "The nearest such values are x = −π/4 and x = π/4. The center of the branch is (0, 0)."
            ],
            "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
            "steps": [
              "The cosine denominator vanishes when 2x = π/2 + kπ for an integer k.",
              "Divide by 2 to get x = π/4 + kπ/2.",
              "The nearest such values are x = −π/4 and x = π/4. The center of the branch is (0, 0)."
            ],
            "id": "precalculus.5.2p1",
            "topic": [
              4,
              1
            ]
          },
          {
            "type": "choice",
            "prompt": "A Ferris wheel has a center height of 18 m and a radius of 12 m. What is the lowest seat height?",
            "options": [
              "6 m",
              "12 m",
              "18 m",
              "30 m"
            ],
            "answer": "6 m",
            "hint": "Tangent has period π and vertical asymptotes where cosine vanishes.",
            "steps": [
              "Tangent has period π and vertical asymptotes where cosine vanishes.",
              "At the bottom a seat lies one radius below the center, at 18 − 12 = 6."
            ],
            "id": "precalculus.5.2p4",
            "topic": [
              4,
              1
            ]
          },
          {
            "type": "choice",
            "prompt": "A sinusoid ranges from 7 to 19. What are its amplitude and midline?",
            "options": [
              "12 and 13",
              "6 and 13",
              "6 and 12",
              "13 and 6"
            ],
            "answer": "6 and 13",
            "hint": "From the highest and lowest measurements, compute the midline as their mean and the amplitude as half their difference.",
            "steps": [
              "From the highest and lowest measurements, compute the midline as their mean and the amplitude as half their difference.",
              "Half the range is 6 and the mean of 7 and 19 is 13."
            ],
            "id": "precalculus.5.3p0",
            "topic": [
              4,
              2
            ]
          },
          {
            "type": "order",
            "prompt": "Rebuild the worked solution in the sequence shown in your lesson. A tide is 5 m at noon and 1 m six hours later. Assume a sinusoid with the next high at midnight. Model height t hours after noon.",
            "options": [
              "Average the extremes to get midline 3 m and subtract to get amplitude 2 m.",
              "A full cycle lasts 12 hours, so the angular frequency is 2π/12 = π/6.",
              "The initial height is maximal, giving h(t) = 3 + 2 cos(πt/6). It predicts 3 m after three hours."
            ],
            "answer": [
              "Average the extremes to get midline 3 m and subtract to get amplitude 2 m.",
              "A full cycle lasts 12 hours, so the angular frequency is 2π/12 = π/6.",
              "The initial height is maximal, giving h(t) = 3 + 2 cos(πt/6). It predicts 3 m after three hours."
            ],
            "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
            "steps": [
              "Average the extremes to get midline 3 m and subtract to get amplitude 2 m.",
              "A full cycle lasts 12 hours, so the angular frequency is 2π/12 = π/6.",
              "The initial height is maximal, giving h(t) = 3 + 2 cos(πt/6). It predicts 3 m after three hours."
            ],
            "id": "precalculus.5.3p1",
            "topic": [
              4,
              2
            ]
          },
          {
            "type": "choice",
            "prompt": "What is arctan(1)?",
            "options": [
              "5π/4",
              "π",
              "π/2",
              "π/4"
            ],
            "answer": "π/4",
            "hint": "From the highest and lowest measurements, compute the midline as their mean and the amplitude as half their difference.",
            "steps": [
              "From the highest and lowest measurements, compute the midline as their mean and the amplitude as half their difference.",
              "The principal angle with tangent 1 is π/4."
            ],
            "id": "precalculus.5.3p4",
            "topic": [
              4,
              2
            ]
          },
          {
            "type": "choice",
            "prompt": "Evaluate arcsin(−√3/2).",
            "options": [
              "4π/3",
              "−π/3",
              "−2π/3",
              "5π/3"
            ],
            "answer": "−π/3",
            "hint": "Inverse sine returns an angle in [−π/2, π/2].",
            "steps": [
              "Inverse sine returns an angle in [−π/2, π/2].",
              "The angle −π/3 lies in the principal range and has sine −√3/2."
            ],
            "id": "precalculus.5.4p0",
            "topic": [
              4,
              3
            ]
          },
          {
            "type": "order",
            "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Evaluate arccos(cos(5π/3)).",
            "options": [
              "The original angle 5π/3 is outside the output range of arccos.",
              "Its cosine is 1/2. The angle in [0, π] with cosine 1/2 is π/3.",
              "Therefore arccos(cos(5π/3)) = π/3."
            ],
            "answer": [
              "The original angle 5π/3 is outside the output range of arccos.",
              "Its cosine is 1/2. The angle in [0, π] with cosine 1/2 is π/3.",
              "Therefore arccos(cos(5π/3)) = π/3."
            ],
            "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
            "steps": [
              "The original angle 5π/3 is outside the output range of arccos.",
              "Its cosine is 1/2. The angle in [0, π] with cosine 1/2 is π/3.",
              "Therefore arccos(cos(5π/3)) = π/3."
            ],
            "id": "precalculus.5.4p1",
            "topic": [
              4,
              3
            ]
          },
          {
            "type": "numeric",
            "prompt": "A periodic quantity is modeled by y = −3 cos(2x) + 5. Find the largest value of y.",
            "answer": 8,
            "hint": "Cosine ranges from −1 through 1. The negative sign reflects the wave about its midline.",
            "steps": [
              "Cosine ranges from −1 through 1. The negative sign reflects the wave about its midline.",
              "Cosine at −1 makes the variable term +3."
            ],
            "id": "precalculus.4.pextra0.0.0",
            "topic": [
              4,
              0
            ]
          },
          {
            "type": "numeric",
            "prompt": "A periodic quantity is modeled by y = −3 cos(2x) + 5. Find y at x = 0.",
            "answer": 2,
            "hint": "Cosine ranges from −1 through 1. The negative sign reflects the wave about its midline.",
            "steps": [
              "Cosine ranges from −1 through 1. The negative sign reflects the wave about its midline.",
              "Cosine at zero is 1, so y = 5 − 3 = 2."
            ],
            "id": "precalculus.4.pextra0.0.1",
            "topic": [
              4,
              0
            ]
          },
          {
            "type": "numeric",
            "prompt": "A periodic quantity is modeled by y = −3 cos(2x) + 5. Find the smallest value of y.",
            "answer": 2,
            "hint": "Cosine ranges from −1 through 1. The negative sign reflects the wave about its midline.",
            "steps": [
              "Cosine ranges from −1 through 1. The negative sign reflects the wave about its midline.",
              "Cosine at 1 gives the lowest possible value, 5 − 3."
            ],
            "id": "precalculus.4.pextra0.0.2",
            "topic": [
              4,
              0
            ]
          },
          {
            "type": "numeric",
            "prompt": "A periodic quantity is modeled by y = −5 cos(2x) + 7. Find the largest value of y.",
            "answer": 12,
            "hint": "Cosine ranges from −1 through 1. The negative sign reflects the wave about its midline.",
            "steps": [
              "Cosine ranges from −1 through 1. The negative sign reflects the wave about its midline.",
              "Cosine at −1 makes the variable term +5."
            ],
            "id": "precalculus.4.pextra0.1.0",
            "topic": [
              4,
              0
            ]
          },
          {
            "type": "numeric",
            "prompt": "A periodic quantity is modeled by y = −5 cos(2x) + 7. Find y at x = 0.",
            "answer": 2,
            "hint": "Cosine ranges from −1 through 1. The negative sign reflects the wave about its midline.",
            "steps": [
              "Cosine ranges from −1 through 1. The negative sign reflects the wave about its midline.",
              "Cosine at zero is 1, so y = 7 − 5 = 2."
            ],
            "id": "precalculus.4.pextra0.1.1",
            "topic": [
              4,
              0
            ]
          },
          {
            "type": "numeric",
            "prompt": "A periodic quantity is modeled by y = −5 cos(2x) + 7. Find the smallest value of y.",
            "answer": 2,
            "hint": "Cosine ranges from −1 through 1. The negative sign reflects the wave about its midline.",
            "steps": [
              "Cosine ranges from −1 through 1. The negative sign reflects the wave about its midline.",
              "Cosine at 1 gives the lowest possible value, 7 − 5."
            ],
            "id": "precalculus.4.pextra0.1.2",
            "topic": [
              4,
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
            "prompt": "What is the period of y = −4 cos(3x) + 2?",
            "options": [
              "6π",
              "3π",
              "2π/3",
              "π/3"
            ],
            "answer": "2π/3",
            "hint": "For y = A sin(B(x − C)) + D with B > 0, the midline is y = D, amplitude is |A|, period is 2π/B, and the horizontal shift is C.",
            "steps": [
              "For y = A sin(B(x − C)) + D with B > 0, the midline is y = D, amplitude is |A|, period is 2π/B, and the horizontal shift is C.",
              "The factor 3 inside cosine makes the period 2π/3."
            ],
            "id": "precalculus.5.1e0",
            "topic": [
              4,
              0
            ]
          },
          {
            "type": "order",
            "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Sketch one cycle of y = 3 sin(2(x − π/4)) − 1.",
            "options": [
              "The midline is −1 and the period is π. The quarter-period is π/4.",
              "Start at (π/4, −1). Add quarter-periods to reach (π/2, 2), (3π/4, −1), and (π, −4).",
              "Return to the midline at (5π/4, −1) and connect the points with a smooth periodic curve."
            ],
            "answer": [
              "The midline is −1 and the period is π. The quarter-period is π/4.",
              "Start at (π/4, −1). Add quarter-periods to reach (π/2, 2), (3π/4, −1), and (π, −4).",
              "Return to the midline at (5π/4, −1) and connect the points with a smooth periodic curve."
            ],
            "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
            "steps": [
              "The midline is −1 and the period is π. The quarter-period is π/4.",
              "Start at (π/4, −1). Add quarter-periods to reach (π/2, 2), (3π/4, −1), and (π, −4).",
              "Return to the midline at (5π/4, −1) and connect the points with a smooth periodic curve."
            ],
            "id": "precalculus.5.1e1",
            "topic": [
              4,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "What is the midline of y = −5 sin(4x) + 6?",
            "options": [
              "y = 4",
              "y = −5",
              "y = 6",
              "y = 1"
            ],
            "answer": "y = 6",
            "hint": "For y = A sin(B(x − C)) + D with B > 0, the midline is y = D, amplitude is |A|, period is 2π/B, and the horizontal shift is C.",
            "steps": [
              "For y = A sin(B(x − C)) + D with B > 0, the midline is y = D, amplitude is |A|, period is 2π/B, and the horizontal shift is C.",
              "The constant outside the sine shifts its center to 6."
            ],
            "id": "precalculus.5.1e2",
            "topic": [
              4,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "A sinusoid has period 8. Which positive B belongs in sin(Bx)?",
            "options": [
              "π/8",
              "π/4",
              "4π",
              "8π"
            ],
            "answer": "π/4",
            "hint": "For y = A sin(B(x − C)) + D with B > 0, the midline is y = D, amplitude is |A|, period is 2π/B, and the horizontal shift is C.",
            "steps": [
              "For y = A sin(B(x − C)) + D with B > 0, the midline is y = D, amplitude is |A|, period is 2π/B, and the horizontal shift is C.",
              "B = 2π/8 = π/4."
            ],
            "id": "precalculus.5.1e3",
            "topic": [
              4,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "What is the period of y = tan(x/3)?",
            "options": [
              "π/3",
              "6π",
              "3π",
              "2π/3"
            ],
            "answer": "3π",
            "hint": "For y = A sin(B(x − C)) + D with B > 0, the midline is y = D, amplitude is |A|, period is 2π/B, and the horizontal shift is C.",
            "steps": [
              "For y = A sin(B(x − C)) + D with B > 0, the midline is y = D, amplitude is |A|, period is 2π/B, and the horizontal shift is C.",
              "Tangent's period scales to π/(1/3) = 3π."
            ],
            "id": "precalculus.5.1e4",
            "topic": [
              4,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "Which values can y = sec x take?",
            "options": [
              "Only values from −1 to 1",
              "Every real value",
              "Only positive values",
              "Values ≤ −1 or ≥ 1"
            ],
            "answer": "Values ≤ −1 or ≥ 1",
            "hint": "Tangent has period π and vertical asymptotes where cosine vanishes.",
            "steps": [
              "Tangent has period π and vertical asymptotes where cosine vanishes.",
              "Reciprocals of nonzero cosine values have absolute value at least 1."
            ],
            "id": "precalculus.5.2e0",
            "topic": [
              4,
              1
            ]
          },
          {
            "type": "order",
            "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Find the two asymptotes around x = 0 for y = tan(2x).",
            "options": [
              "The cosine denominator vanishes when 2x = π/2 + kπ for an integer k.",
              "Divide by 2 to get x = π/4 + kπ/2.",
              "The nearest such values are x = −π/4 and x = π/4. The center of the branch is (0, 0)."
            ],
            "answer": [
              "The cosine denominator vanishes when 2x = π/2 + kπ for an integer k.",
              "Divide by 2 to get x = π/4 + kπ/2.",
              "The nearest such values are x = −π/4 and x = π/4. The center of the branch is (0, 0)."
            ],
            "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
            "steps": [
              "The cosine denominator vanishes when 2x = π/2 + kπ for an integer k.",
              "Divide by 2 to get x = π/4 + kπ/2.",
              "The nearest such values are x = −π/4 and x = π/4. The center of the branch is (0, 0)."
            ],
            "id": "precalculus.5.2e1",
            "topic": [
              4,
              1
            ]
          },
          {
            "type": "choice",
            "prompt": "A Ferris wheel has a center height of 18 m and a radius of 12 m. What is the lowest seat height?",
            "options": [
              "6 m",
              "12 m",
              "18 m",
              "30 m"
            ],
            "answer": "6 m",
            "hint": "Tangent has period π and vertical asymptotes where cosine vanishes.",
            "steps": [
              "Tangent has period π and vertical asymptotes where cosine vanishes.",
              "At the bottom a seat lies one radius below the center, at 18 − 12 = 6."
            ],
            "id": "precalculus.5.2e4",
            "topic": [
              4,
              1
            ]
          },
          {
            "type": "choice",
            "prompt": "A sinusoid ranges from 7 to 19. What are its amplitude and midline?",
            "options": [
              "12 and 13",
              "6 and 13",
              "6 and 12",
              "13 and 6"
            ],
            "answer": "6 and 13",
            "hint": "From the highest and lowest measurements, compute the midline as their mean and the amplitude as half their difference.",
            "steps": [
              "From the highest and lowest measurements, compute the midline as their mean and the amplitude as half their difference.",
              "Half the range is 6 and the mean of 7 and 19 is 13."
            ],
            "id": "precalculus.5.3e0",
            "topic": [
              4,
              2
            ]
          },
          {
            "type": "order",
            "prompt": "Rebuild the worked solution in the sequence shown in your lesson. A tide is 5 m at noon and 1 m six hours later. Assume a sinusoid with the next high at midnight. Model height t hours after noon.",
            "options": [
              "Average the extremes to get midline 3 m and subtract to get amplitude 2 m.",
              "A full cycle lasts 12 hours, so the angular frequency is 2π/12 = π/6.",
              "The initial height is maximal, giving h(t) = 3 + 2 cos(πt/6). It predicts 3 m after three hours."
            ],
            "answer": [
              "Average the extremes to get midline 3 m and subtract to get amplitude 2 m.",
              "A full cycle lasts 12 hours, so the angular frequency is 2π/12 = π/6.",
              "The initial height is maximal, giving h(t) = 3 + 2 cos(πt/6). It predicts 3 m after three hours."
            ],
            "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
            "steps": [
              "Average the extremes to get midline 3 m and subtract to get amplitude 2 m.",
              "A full cycle lasts 12 hours, so the angular frequency is 2π/12 = π/6.",
              "The initial height is maximal, giving h(t) = 3 + 2 cos(πt/6). It predicts 3 m after three hours."
            ],
            "id": "precalculus.5.3e1",
            "topic": [
              4,
              2
            ]
          },
          {
            "type": "choice",
            "prompt": "What is arctan(1)?",
            "options": [
              "5π/4",
              "π",
              "π/2",
              "π/4"
            ],
            "answer": "π/4",
            "hint": "From the highest and lowest measurements, compute the midline as their mean and the amplitude as half their difference.",
            "steps": [
              "From the highest and lowest measurements, compute the midline as their mean and the amplitude as half their difference.",
              "The principal angle with tangent 1 is π/4."
            ],
            "id": "precalculus.5.3e4",
            "topic": [
              4,
              2
            ]
          },
          {
            "type": "choice",
            "prompt": "Evaluate arcsin(−√3/2).",
            "options": [
              "4π/3",
              "−π/3",
              "−2π/3",
              "5π/3"
            ],
            "answer": "−π/3",
            "hint": "Inverse sine returns an angle in [−π/2, π/2].",
            "steps": [
              "Inverse sine returns an angle in [−π/2, π/2].",
              "The angle −π/3 lies in the principal range and has sine −√3/2."
            ],
            "id": "precalculus.5.4e0",
            "topic": [
              4,
              3
            ]
          },
          {
            "type": "order",
            "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Evaluate arccos(cos(5π/3)).",
            "options": [
              "The original angle 5π/3 is outside the output range of arccos.",
              "Its cosine is 1/2. The angle in [0, π] with cosine 1/2 is π/3.",
              "Therefore arccos(cos(5π/3)) = π/3."
            ],
            "answer": [
              "The original angle 5π/3 is outside the output range of arccos.",
              "Its cosine is 1/2. The angle in [0, π] with cosine 1/2 is π/3.",
              "Therefore arccos(cos(5π/3)) = π/3."
            ],
            "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
            "steps": [
              "The original angle 5π/3 is outside the output range of arccos.",
              "Its cosine is 1/2. The angle in [0, π] with cosine 1/2 is π/3.",
              "Therefore arccos(cos(5π/3)) = π/3."
            ],
            "id": "precalculus.5.4e1",
            "topic": [
              4,
              3
            ]
          },
          {
            "type": "choice",
            "prompt": "What is the period of y = −4 cos(3x) + 2?",
            "options": [
              "6π",
              "3π",
              "2π/3",
              "π/3"
            ],
            "answer": "2π/3",
            "hint": "For y = A sin(B(x − C)) + D with B > 0, the midline is y = D, amplitude is |A|, period is 2π/B, and the horizontal shift is C.",
            "steps": [
              "For y = A sin(B(x − C)) + D with B > 0, the midline is y = D, amplitude is |A|, period is 2π/B, and the horizontal shift is C.",
              "The factor 3 inside cosine makes the period 2π/3."
            ],
            "id": "precalculus.4.er0.0",
            "topic": [
              4,
              0
            ]
          },
          {
            "type": "order",
            "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Sketch one cycle of y = 3 sin(2(x − π/4)) − 1.",
            "options": [
              "The midline is −1 and the period is π. The quarter-period is π/4.",
              "Start at (π/4, −1). Add quarter-periods to reach (π/2, 2), (3π/4, −1), and (π, −4).",
              "Return to the midline at (5π/4, −1) and connect the points with a smooth periodic curve."
            ],
            "answer": [
              "The midline is −1 and the period is π. The quarter-period is π/4.",
              "Start at (π/4, −1). Add quarter-periods to reach (π/2, 2), (3π/4, −1), and (π, −4).",
              "Return to the midline at (5π/4, −1) and connect the points with a smooth periodic curve."
            ],
            "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
            "steps": [
              "The midline is −1 and the period is π. The quarter-period is π/4.",
              "Start at (π/4, −1). Add quarter-periods to reach (π/2, 2), (3π/4, −1), and (π, −4).",
              "Return to the midline at (5π/4, −1) and connect the points with a smooth periodic curve."
            ],
            "id": "precalculus.4.er0.1",
            "topic": [
              4,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "What is the midline of y = −5 sin(4x) + 6?",
            "options": [
              "y = 4",
              "y = −5",
              "y = 6",
              "y = 1"
            ],
            "answer": "y = 6",
            "hint": "For y = A sin(B(x − C)) + D with B > 0, the midline is y = D, amplitude is |A|, period is 2π/B, and the horizontal shift is C.",
            "steps": [
              "For y = A sin(B(x − C)) + D with B > 0, the midline is y = D, amplitude is |A|, period is 2π/B, and the horizontal shift is C.",
              "The constant outside the sine shifts its center to 6."
            ],
            "id": "precalculus.4.er0.2",
            "topic": [
              4,
              0
            ]
          },
          {
            "type": "numeric",
            "prompt": "A periodic quantity is modeled by y = −7 cos(2x) + 9. Find the largest value of y.",
            "answer": 16,
            "hint": "Cosine ranges from −1 through 1. The negative sign reflects the wave about its midline.",
            "steps": [
              "Cosine ranges from −1 through 1. The negative sign reflects the wave about its midline.",
              "Cosine at −1 makes the variable term +7."
            ],
            "id": "precalculus.4.eextra0.0.0",
            "topic": [
              4,
              0
            ]
          },
          {
            "type": "numeric",
            "prompt": "A periodic quantity is modeled by y = −7 cos(2x) + 9. Find y at x = 0.",
            "answer": 2,
            "hint": "Cosine ranges from −1 through 1. The negative sign reflects the wave about its midline.",
            "steps": [
              "Cosine ranges from −1 through 1. The negative sign reflects the wave about its midline.",
              "Cosine at zero is 1, so y = 9 − 7 = 2."
            ],
            "id": "precalculus.4.eextra0.0.1",
            "topic": [
              4,
              0
            ]
          },
          {
            "type": "numeric",
            "prompt": "A periodic quantity is modeled by y = −7 cos(2x) + 9. Find the smallest value of y.",
            "answer": 2,
            "hint": "Cosine ranges from −1 through 1. The negative sign reflects the wave about its midline.",
            "steps": [
              "Cosine ranges from −1 through 1. The negative sign reflects the wave about its midline.",
              "Cosine at 1 gives the lowest possible value, 9 − 7."
            ],
            "id": "precalculus.4.eextra0.0.2",
            "topic": [
              4,
              0
            ]
          },
          {
            "type": "numeric",
            "prompt": "A periodic quantity is modeled by y = −9 cos(2x) + 11. Find the largest value of y.",
            "answer": 20,
            "hint": "Cosine ranges from −1 through 1. The negative sign reflects the wave about its midline.",
            "steps": [
              "Cosine ranges from −1 through 1. The negative sign reflects the wave about its midline.",
              "Cosine at −1 makes the variable term +9."
            ],
            "id": "precalculus.4.eextra0.1.0",
            "topic": [
              4,
              0
            ]
          },
          {
            "type": "numeric",
            "prompt": "A periodic quantity is modeled by y = −9 cos(2x) + 11. Find y at x = 0.",
            "answer": 2,
            "hint": "Cosine ranges from −1 through 1. The negative sign reflects the wave about its midline.",
            "steps": [
              "Cosine ranges from −1 through 1. The negative sign reflects the wave about its midline.",
              "Cosine at zero is 1, so y = 11 − 9 = 2."
            ],
            "id": "precalculus.4.eextra0.1.1",
            "topic": [
              4,
              0
            ]
          },
          {
            "type": "numeric",
            "prompt": "A periodic quantity is modeled by y = −9 cos(2x) + 11. Find the smallest value of y.",
            "answer": 2,
            "hint": "Cosine ranges from −1 through 1. The negative sign reflects the wave about its midline.",
            "steps": [
              "Cosine ranges from −1 through 1. The negative sign reflects the wave about its midline.",
              "Cosine at 1 gives the lowest possible value, 11 − 9."
            ],
            "id": "precalculus.4.eextra0.1.2",
            "topic": [
              4,
              0
            ]
          }
        ]
      }
    },
    {
      "title": "Trigonometric identities and equations",
      "summary": "Verify identities, derive exact values, and solve periodic equations over specified intervals.",
      "lessons": [
        {
          "title": "Verify identities on their domains",
          "body": "An identity holds for every input where both sides exist. Work from one side using known identities, factoring, or a common denominator. Track original restrictions when canceling a factor. Checking a numerical example can reveal an error, but a chain of algebraic equalities proves the identity.",
          "example": "Show that (1 − cos²θ)/sin θ = sin θ on its domain.",
          "steps": [
            "The original denominator requires sin θ ≠ 0.",
            "Replace 1 − cos²θ with sin²θ from the Pythagorean identity.",
            "Divide sin²θ by sin θ to obtain sin θ for each allowed θ."
          ],
          "activity": {
            "kind": "match",
            "title": "Match the results",
            "prompt": "Match each prompt with its correct result.",
            "pairs": [
              {
                "label": "Which expression equals sec²x − 1 wherever it is defined?",
                "answer": "tan²x"
              },
              {
                "label": "Simplify sin x · csc x wherever defined.",
                "answer": "1"
              },
              {
                "label": "Which expression equals cos(a − b)?",
                "answer": "cos a cos b + sin a sin b"
              }
            ],
            "hint": "An identity holds for every input where both sides exist.",
            "solution": "Read the worked example again to check the method."
          },
          "questions": [
            {
              "type": "choice",
              "prompt": "Which expression equals sec²x − 1 wherever it is defined?",
              "options": [
                "sin²x",
                "cos²x",
                "tan²x",
                "cot²x"
              ],
              "answer": "tan²x",
              "hint": "An identity holds for every input where both sides exist.",
              "steps": [
                "An identity holds for every input where both sides exist.",
                "Divide sin²x + cos²x = 1 by cos²x to get tan²x + 1 = sec²x."
              ],
              "id": "precalculus.6.1q0",
              "topic": [
                5,
                0
              ]
            },
            {
              "type": "order",
              "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Show that (1 − cos²θ)/sin θ = sin θ on its domain.",
              "options": [
                "The original denominator requires sin θ ≠ 0.",
                "Replace 1 − cos²θ with sin²θ from the Pythagorean identity.",
                "Divide sin²θ by sin θ to obtain sin θ for each allowed θ."
              ],
              "answer": [
                "The original denominator requires sin θ ≠ 0.",
                "Replace 1 − cos²θ with sin²θ from the Pythagorean identity.",
                "Divide sin²θ by sin θ to obtain sin θ for each allowed θ."
              ],
              "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
              "steps": [
                "The original denominator requires sin θ ≠ 0.",
                "Replace 1 − cos²θ with sin²θ from the Pythagorean identity.",
                "Divide sin²θ by sin θ to obtain sin θ for each allowed θ."
              ],
              "id": "precalculus.6.1q1",
              "topic": [
                5,
                0
              ]
            },
            {
              "type": "choice",
              "prompt": "Simplify sin x · csc x wherever defined.",
              "options": [
                "0",
                "1",
                "tan x",
                "sin²x"
              ],
              "answer": "1",
              "hint": "An identity holds for every input where both sides exist.",
              "steps": [
                "An identity holds for every input where both sides exist.",
                "Cosecant is 1/sin x."
              ],
              "id": "precalculus.6.1q2",
              "topic": [
                5,
                0
              ]
            },
            {
              "type": "choice",
              "prompt": "Which expression equals cos(a − b)?",
              "options": [
                "cos a cos b + sin a sin b",
                "cos a cos b − sin a sin b",
                "sin a cos b − cos a sin b",
                "cos a − cos b"
              ],
              "answer": "cos a cos b + sin a sin b",
              "hint": "An identity holds for every input where both sides exist.",
              "steps": [
                "An identity holds for every input where both sides exist.",
                "Cosine of a difference takes a plus sign between the products."
              ],
              "id": "precalculus.6.1q3",
              "topic": [
                5,
                0
              ]
            },
            {
              "type": "choice",
              "prompt": "If cos θ = 1/3, find cos(2θ).",
              "options": [
                "1/9",
                "7/9",
                "−7/9",
                "2/3"
              ],
              "answer": "−7/9",
              "hint": "An identity holds for every input where both sides exist.",
              "steps": [
                "An identity holds for every input where both sides exist.",
                "Use 2cos²θ − 1 = 2/9 − 1 = −7/9."
              ],
              "id": "precalculus.6.1q4",
              "topic": [
                5,
                0
              ]
            }
          ],
          "mathWise": {
            "id": "dfv7sqrPRx4",
            "title": "Pythagorean and reciprocal identities"
          }
        },
        {
          "title": "Combine or halve angles",
          "body": "The addition identities include sin(u + v) = sin u cos v + cos u sin v and cos(u + v) = cos u cos v − sin u sin v. Setting u = v gives double-angle identities. From cos(2u) = 1 − 2sin²u, derive sin²u = (1 − cos(2u))/2. A half-angle square root needs the sign of the desired function.",
          "example": "Find sin(75°) exactly.",
          "steps": [
            "Write 75° = 45° + 30°. Substitute into the sine addition identity.",
            "Compute (√2/2)(√3/2) + (√2/2)(1/2).",
            "Combine to obtain (√6 + √2)/4."
          ],
          "activity": {
            "kind": "match",
            "title": "Match the results",
            "prompt": "Match each prompt with its correct result.",
            "pairs": [
              {
                "label": "If sin u = 3/5 and cos u = 4/5, what is sin(2u)?",
                "answer": "24/25"
              },
              {
                "label": "Simplify sin x · csc x wherever defined.",
                "answer": "1"
              },
              {
                "label": "Which expression equals cos(a − b)?",
                "answer": "cos a cos b + sin a sin b"
              }
            ],
            "hint": "The addition identities include sin(u + v) = sin u cos v + cos u sin v and cos(u + v) = cos u cos v − sin u sin v.",
            "solution": "Read the worked example again to check the method."
          },
          "questions": [
            {
              "type": "choice",
              "prompt": "If sin u = 3/5 and cos u = 4/5, what is sin(2u)?",
              "options": [
                "7/25",
                "12/25",
                "24/25",
                "1"
              ],
              "answer": "24/25",
              "hint": "The addition identities include sin(u + v) = sin u cos v + cos u sin v and cos(u + v) = cos u cos v − sin u sin v.",
              "steps": [
                "The addition identities include sin(u + v) = sin u cos v + cos u sin v and cos(u + v) = cos u cos v − sin u sin v.",
                "sin(2u) = 2 sin u cos u = 24/25."
              ],
              "id": "precalculus.6.2q0",
              "topic": [
                5,
                1
              ]
            },
            {
              "type": "order",
              "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Find sin(75°) exactly.",
              "options": [
                "Write 75° = 45° + 30°. Substitute into the sine addition identity.",
                "Compute (√2/2)(√3/2) + (√2/2)(1/2).",
                "Combine to obtain (√6 + √2)/4."
              ],
              "answer": [
                "Write 75° = 45° + 30°. Substitute into the sine addition identity.",
                "Compute (√2/2)(√3/2) + (√2/2)(1/2).",
                "Combine to obtain (√6 + √2)/4."
              ],
              "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
              "steps": [
                "Write 75° = 45° + 30°. Substitute into the sine addition identity.",
                "Compute (√2/2)(√3/2) + (√2/2)(1/2).",
                "Combine to obtain (√6 + √2)/4."
              ],
              "id": "precalculus.6.2q1",
              "topic": [
                5,
                1
              ]
            },
            {
              "type": "choice",
              "prompt": "Which expression equals cos(a − b)?",
              "options": [
                "cos a cos b + sin a sin b",
                "cos a cos b − sin a sin b",
                "sin a cos b − cos a sin b",
                "cos a − cos b"
              ],
              "answer": "cos a cos b + sin a sin b",
              "hint": "The addition identities include sin(u + v) = sin u cos v + cos u sin v and cos(u + v) = cos u cos v − sin u sin v.",
              "steps": [
                "The addition identities include sin(u + v) = sin u cos v + cos u sin v and cos(u + v) = cos u cos v − sin u sin v.",
                "Cosine of a difference takes a plus sign between the products."
              ],
              "id": "precalculus.6.2q2",
              "topic": [
                5,
                1
              ]
            },
            {
              "type": "choice",
              "prompt": "If cos θ = 1/3, find cos(2θ).",
              "options": [
                "1/9",
                "7/9",
                "−7/9",
                "2/3"
              ],
              "answer": "−7/9",
              "hint": "The addition identities include sin(u + v) = sin u cos v + cos u sin v and cos(u + v) = cos u cos v − sin u sin v.",
              "steps": [
                "The addition identities include sin(u + v) = sin u cos v + cos u sin v and cos(u + v) = cos u cos v − sin u sin v.",
                "Use 2cos²θ − 1 = 2/9 − 1 = −7/9."
              ],
              "id": "precalculus.6.2q3",
              "topic": [
                5,
                1
              ]
            },
            {
              "type": "choice",
              "prompt": "For integer k, which family gives all solutions of tan x = −1?",
              "options": [
                "x = −π/4 + 2kπ",
                "x = 3π/4 + 2kπ",
                "x = π/4 + kπ",
                "x = −π/4 + kπ"
              ],
              "answer": "x = −π/4 + kπ",
              "hint": "The addition identities include sin(u + v) = sin u cos v + cos u sin v and cos(u + v) = cos u cos v − sin u sin v.",
              "steps": [
                "The addition identities include sin(u + v) = sin u cos v + cos u sin v and cos(u + v) = cos u cos v − sin u sin v.",
                "The angle −π/4 works and tangent repeats every π."
              ],
              "id": "precalculus.6.2q4",
              "topic": [
                5,
                1
              ]
            }
          ],
          "mathWise": {
            "id": "jOKTlHHBpew",
            "title": "Sum, difference and double-angle identities"
          }
        },
        {
          "title": "Solve equations for every angle",
          "body": "Treat familiar trig expressions as algebraic variables and factor where possible. For each resulting value locate all corresponding angles in the requested interval. If a substitution involves a multiple of the angle, transform the interval too. For unrestricted solutions, use the function's period.",
          "example": "Solve 2 sin²x − sin x − 1 = 0 for 0 ≤ x < 2π.",
          "steps": [
            "Factor to obtain (2 sin x + 1)(sin x − 1) = 0.",
            "For sin x = 1, x = π/2. For sin x = −1/2 the reference angle is π/6.",
            "The full set is π/2, 7π/6, and 11π/6."
          ],
          "activity": {
            "kind": "match",
            "title": "Match the results",
            "prompt": "Match each prompt with its correct result.",
            "pairs": [
              {
                "label": "How many solutions does cos(2x) = 0 have on 0 ≤ x < 2π?",
                "answer": "4"
              },
              {
                "label": "Simplify sin x · csc x wherever defined.",
                "answer": "1"
              },
              {
                "label": "Which expression equals cos(a − b)?",
                "answer": "cos a cos b + sin a sin b"
              }
            ],
            "hint": "Treat familiar trig expressions as algebraic variables and factor where possible.",
            "solution": "Read the worked example again to check the method."
          },
          "questions": [
            {
              "type": "choice",
              "prompt": "How many solutions does cos(2x) = 0 have on 0 ≤ x < 2π?",
              "options": [
                "1",
                "2",
                "3",
                "4"
              ],
              "answer": "4",
              "hint": "Treat familiar trig expressions as algebraic variables and factor where possible.",
              "steps": [
                "Treat familiar trig expressions as algebraic variables and factor where possible.",
                "2x sweeps from 0 to 4π, containing four odd multiples of π/2."
              ],
              "id": "precalculus.6.3q0",
              "topic": [
                5,
                2
              ]
            },
            {
              "type": "order",
              "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Solve 2 sin²x − sin x − 1 = 0 for 0 ≤ x < 2π.",
              "options": [
                "Factor to obtain (2 sin x + 1)(sin x − 1) = 0.",
                "For sin x = 1, x = π/2. For sin x = −1/2 the reference angle is π/6.",
                "The full set is π/2, 7π/6, and 11π/6."
              ],
              "answer": [
                "Factor to obtain (2 sin x + 1)(sin x − 1) = 0.",
                "For sin x = 1, x = π/2. For sin x = −1/2 the reference angle is π/6.",
                "The full set is π/2, 7π/6, and 11π/6."
              ],
              "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
              "steps": [
                "Factor to obtain (2 sin x + 1)(sin x − 1) = 0.",
                "For sin x = 1, x = π/2. For sin x = −1/2 the reference angle is π/6.",
                "The full set is π/2, 7π/6, and 11π/6."
              ],
              "id": "precalculus.6.3q1",
              "topic": [
                5,
                2
              ]
            },
            {
              "type": "choice",
              "prompt": "If cos θ = 1/3, find cos(2θ).",
              "options": [
                "1/9",
                "7/9",
                "−7/9",
                "2/3"
              ],
              "answer": "−7/9",
              "hint": "Treat familiar trig expressions as algebraic variables and factor where possible.",
              "steps": [
                "Treat familiar trig expressions as algebraic variables and factor where possible.",
                "Use 2cos²θ − 1 = 2/9 − 1 = −7/9."
              ],
              "id": "precalculus.6.3q2",
              "topic": [
                5,
                2
              ]
            },
            {
              "type": "choice",
              "prompt": "For integer k, which family gives all solutions of tan x = −1?",
              "options": [
                "x = −π/4 + 2kπ",
                "x = 3π/4 + 2kπ",
                "x = π/4 + kπ",
                "x = −π/4 + kπ"
              ],
              "answer": "x = −π/4 + kπ",
              "hint": "Treat familiar trig expressions as algebraic variables and factor where possible.",
              "steps": [
                "Treat familiar trig expressions as algebraic variables and factor where possible.",
                "The angle −π/4 works and tangent repeats every π."
              ],
              "id": "precalculus.6.3q3",
              "topic": [
                5,
                2
              ]
            },
            {
              "type": "choice",
              "prompt": "What is sin(π/8), using a half-angle identity?",
              "options": [
                "√((1 + √2/2)/2)",
                "√((1 − √2/2)/2)",
                "−√((1 − √2/2)/2)",
                "1 − √2/2"
              ],
              "answer": "√((1 − √2/2)/2)",
              "hint": "Treat familiar trig expressions as algebraic variables and factor where possible.",
              "steps": [
                "Treat familiar trig expressions as algebraic variables and factor where possible.",
                "Use the positive root of (1 − cos(π/4))/2 in quadrant I."
              ],
              "id": "precalculus.6.3q4",
              "topic": [
                5,
                2
              ]
            }
          ],
          "mathWise": {
            "id": "-z4EheGyyT0",
            "title": "Solving trigonometric equations on intervals"
          }
        }
      ],
      "practiceTest": {
        "count": 12,
        "questions": [
          {
            "type": "choice",
            "prompt": "Which expression equals sec²x − 1 wherever it is defined?",
            "options": [
              "sin²x",
              "cos²x",
              "tan²x",
              "cot²x"
            ],
            "answer": "tan²x",
            "hint": "An identity holds for every input where both sides exist.",
            "steps": [
              "An identity holds for every input where both sides exist.",
              "Divide sin²x + cos²x = 1 by cos²x to get tan²x + 1 = sec²x."
            ],
            "id": "precalculus.6.1p0",
            "topic": [
              5,
              0
            ]
          },
          {
            "type": "order",
            "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Show that (1 − cos²θ)/sin θ = sin θ on its domain.",
            "options": [
              "The original denominator requires sin θ ≠ 0.",
              "Replace 1 − cos²θ with sin²θ from the Pythagorean identity.",
              "Divide sin²θ by sin θ to obtain sin θ for each allowed θ."
            ],
            "answer": [
              "The original denominator requires sin θ ≠ 0.",
              "Replace 1 − cos²θ with sin²θ from the Pythagorean identity.",
              "Divide sin²θ by sin θ to obtain sin θ for each allowed θ."
            ],
            "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
            "steps": [
              "The original denominator requires sin θ ≠ 0.",
              "Replace 1 − cos²θ with sin²θ from the Pythagorean identity.",
              "Divide sin²θ by sin θ to obtain sin θ for each allowed θ."
            ],
            "id": "precalculus.6.1p1",
            "topic": [
              5,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "Simplify sin x · csc x wherever defined.",
            "options": [
              "0",
              "1",
              "tan x",
              "sin²x"
            ],
            "answer": "1",
            "hint": "An identity holds for every input where both sides exist.",
            "steps": [
              "An identity holds for every input where both sides exist.",
              "Cosecant is 1/sin x."
            ],
            "id": "precalculus.6.1p2",
            "topic": [
              5,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "Which expression equals cos(a − b)?",
            "options": [
              "cos a cos b + sin a sin b",
              "cos a cos b − sin a sin b",
              "sin a cos b − cos a sin b",
              "cos a − cos b"
            ],
            "answer": "cos a cos b + sin a sin b",
            "hint": "An identity holds for every input where both sides exist.",
            "steps": [
              "An identity holds for every input where both sides exist.",
              "Cosine of a difference takes a plus sign between the products."
            ],
            "id": "precalculus.6.1p3",
            "topic": [
              5,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "If cos θ = 1/3, find cos(2θ).",
            "options": [
              "1/9",
              "7/9",
              "−7/9",
              "2/3"
            ],
            "answer": "−7/9",
            "hint": "An identity holds for every input where both sides exist.",
            "steps": [
              "An identity holds for every input where both sides exist.",
              "Use 2cos²θ − 1 = 2/9 − 1 = −7/9."
            ],
            "id": "precalculus.6.1p4",
            "topic": [
              5,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "If sin u = 3/5 and cos u = 4/5, what is sin(2u)?",
            "options": [
              "7/25",
              "12/25",
              "24/25",
              "1"
            ],
            "answer": "24/25",
            "hint": "The addition identities include sin(u + v) = sin u cos v + cos u sin v and cos(u + v) = cos u cos v − sin u sin v.",
            "steps": [
              "The addition identities include sin(u + v) = sin u cos v + cos u sin v and cos(u + v) = cos u cos v − sin u sin v.",
              "sin(2u) = 2 sin u cos u = 24/25."
            ],
            "id": "precalculus.6.2p0",
            "topic": [
              5,
              1
            ]
          },
          {
            "type": "order",
            "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Find sin(75°) exactly.",
            "options": [
              "Write 75° = 45° + 30°. Substitute into the sine addition identity.",
              "Compute (√2/2)(√3/2) + (√2/2)(1/2).",
              "Combine to obtain (√6 + √2)/4."
            ],
            "answer": [
              "Write 75° = 45° + 30°. Substitute into the sine addition identity.",
              "Compute (√2/2)(√3/2) + (√2/2)(1/2).",
              "Combine to obtain (√6 + √2)/4."
            ],
            "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
            "steps": [
              "Write 75° = 45° + 30°. Substitute into the sine addition identity.",
              "Compute (√2/2)(√3/2) + (√2/2)(1/2).",
              "Combine to obtain (√6 + √2)/4."
            ],
            "id": "precalculus.6.2p1",
            "topic": [
              5,
              1
            ]
          },
          {
            "type": "choice",
            "prompt": "For integer k, which family gives all solutions of tan x = −1?",
            "options": [
              "x = −π/4 + 2kπ",
              "x = 3π/4 + 2kπ",
              "x = π/4 + kπ",
              "x = −π/4 + kπ"
            ],
            "answer": "x = −π/4 + kπ",
            "hint": "The addition identities include sin(u + v) = sin u cos v + cos u sin v and cos(u + v) = cos u cos v − sin u sin v.",
            "steps": [
              "The addition identities include sin(u + v) = sin u cos v + cos u sin v and cos(u + v) = cos u cos v − sin u sin v.",
              "The angle −π/4 works and tangent repeats every π."
            ],
            "id": "precalculus.6.2p4",
            "topic": [
              5,
              1
            ]
          },
          {
            "type": "choice",
            "prompt": "How many solutions does cos(2x) = 0 have on 0 ≤ x < 2π?",
            "options": [
              "1",
              "2",
              "3",
              "4"
            ],
            "answer": "4",
            "hint": "Treat familiar trig expressions as algebraic variables and factor where possible.",
            "steps": [
              "Treat familiar trig expressions as algebraic variables and factor where possible.",
              "2x sweeps from 0 to 4π, containing four odd multiples of π/2."
            ],
            "id": "precalculus.6.3p0",
            "topic": [
              5,
              2
            ]
          },
          {
            "type": "order",
            "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Solve 2 sin²x − sin x − 1 = 0 for 0 ≤ x < 2π.",
            "options": [
              "Factor to obtain (2 sin x + 1)(sin x − 1) = 0.",
              "For sin x = 1, x = π/2. For sin x = −1/2 the reference angle is π/6.",
              "The full set is π/2, 7π/6, and 11π/6."
            ],
            "answer": [
              "Factor to obtain (2 sin x + 1)(sin x − 1) = 0.",
              "For sin x = 1, x = π/2. For sin x = −1/2 the reference angle is π/6.",
              "The full set is π/2, 7π/6, and 11π/6."
            ],
            "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
            "steps": [
              "Factor to obtain (2 sin x + 1)(sin x − 1) = 0.",
              "For sin x = 1, x = π/2. For sin x = −1/2 the reference angle is π/6.",
              "The full set is π/2, 7π/6, and 11π/6."
            ],
            "id": "precalculus.6.3p1",
            "topic": [
              5,
              2
            ]
          },
          {
            "type": "choice",
            "prompt": "What is sin(π/8), using a half-angle identity?",
            "options": [
              "√((1 + √2/2)/2)",
              "√((1 − √2/2)/2)",
              "−√((1 − √2/2)/2)",
              "1 − √2/2"
            ],
            "answer": "√((1 − √2/2)/2)",
            "hint": "Treat familiar trig expressions as algebraic variables and factor where possible.",
            "steps": [
              "Treat familiar trig expressions as algebraic variables and factor where possible.",
              "Use the positive root of (1 − cos(π/4))/2 in quadrant I."
            ],
            "id": "precalculus.6.3p4",
            "topic": [
              5,
              2
            ]
          },
          {
            "type": "choice",
            "prompt": "Which expression equals sec²x − 1 wherever it is defined?",
            "options": [
              "sin²x",
              "cos²x",
              "tan²x",
              "cot²x"
            ],
            "answer": "tan²x",
            "hint": "An identity holds for every input where both sides exist.",
            "steps": [
              "An identity holds for every input where both sides exist.",
              "Divide sin²x + cos²x = 1 by cos²x to get tan²x + 1 = sec²x."
            ],
            "id": "precalculus.5.pr0.0",
            "topic": [
              5,
              0
            ]
          },
          {
            "type": "numeric",
            "prompt": "For an acute angle u, take sin u = 9/15 and cos u = 12/15. Find sin(2u).",
            "answer": 0.96,
            "hint": "Apply the double-angle formulas after reducing the two ratios to 3/5 and 4/5.",
            "steps": [
              "Apply the double-angle formulas after reducing the two ratios to 3/5 and 4/5.",
              "Twice the product (3/5)(4/5) is 24/25."
            ],
            "id": "precalculus.5.pextra0.0.0",
            "topic": [
              5,
              1
            ]
          },
          {
            "type": "numeric",
            "prompt": "For an acute angle u, take sin u = 9/15 and cos u = 12/15. Find cos(2u).",
            "answer": 0.28,
            "hint": "Apply the double-angle formulas after reducing the two ratios to 3/5 and 4/5.",
            "steps": [
              "Apply the double-angle formulas after reducing the two ratios to 3/5 and 4/5.",
              "The difference (4/5)² − (3/5)² is 7/25."
            ],
            "id": "precalculus.5.pextra0.0.1",
            "topic": [
              5,
              1
            ]
          },
          {
            "type": "numeric",
            "prompt": "For an acute angle u, take sin u = 9/15 and cos u = 12/15. Find tan(2u). Give an exact fraction or a decimal rounded to 4 places.",
            "answer": 3.4285714286,
            "tolerance": 0.000014583333333211806,
            "decimalPlaces": 4,
            "answerDisplay": "24/7 (about 3.4286)",
            "hint": "Apply the double-angle formulas after reducing the two ratios to 3/5 and 4/5.",
            "steps": [
              "Apply the double-angle formulas after reducing the two ratios to 3/5 and 4/5.",
              "Divide sin(2u) by cos(2u), which gives 24/7. As a decimal, 24/7 is about 3.4286."
            ],
            "id": "precalculus.5.pextra0.0.2",
            "topic": [
              5,
              1
            ]
          },
          {
            "type": "numeric",
            "prompt": "For an acute angle u, take sin u = 15/25 and cos u = 20/25. Find sin(2u).",
            "answer": 0.96,
            "hint": "Apply the double-angle formulas after reducing the two ratios to 3/5 and 4/5.",
            "steps": [
              "Apply the double-angle formulas after reducing the two ratios to 3/5 and 4/5.",
              "Twice the product (3/5)(4/5) is 24/25."
            ],
            "id": "precalculus.5.pextra0.1.0",
            "topic": [
              5,
              1
            ]
          },
          {
            "type": "numeric",
            "prompt": "For an acute angle u, take sin u = 15/25 and cos u = 20/25. Find cos(2u).",
            "answer": 0.28,
            "hint": "Apply the double-angle formulas after reducing the two ratios to 3/5 and 4/5.",
            "steps": [
              "Apply the double-angle formulas after reducing the two ratios to 3/5 and 4/5.",
              "The difference (4/5)² − (3/5)² is 7/25."
            ],
            "id": "precalculus.5.pextra0.1.1",
            "topic": [
              5,
              1
            ]
          },
          {
            "type": "numeric",
            "prompt": "For an acute angle u, take sin u = 15/25 and cos u = 20/25. Find tan(2u). Give an exact fraction or a decimal rounded to 4 places.",
            "answer": 3.4285714286,
            "tolerance": 0.000014583333333211806,
            "decimalPlaces": 4,
            "answerDisplay": "24/7 (about 3.4286)",
            "hint": "Apply the double-angle formulas after reducing the two ratios to 3/5 and 4/5.",
            "steps": [
              "Apply the double-angle formulas after reducing the two ratios to 3/5 and 4/5.",
              "Divide sin(2u) by cos(2u), which gives 24/7. As a decimal, 24/7 is about 3.4286."
            ],
            "id": "precalculus.5.pextra0.1.2",
            "topic": [
              5,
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
            "prompt": "Which expression equals sec²x − 1 wherever it is defined?",
            "options": [
              "sin²x",
              "cos²x",
              "tan²x",
              "cot²x"
            ],
            "answer": "tan²x",
            "hint": "An identity holds for every input where both sides exist.",
            "steps": [
              "An identity holds for every input where both sides exist.",
              "Divide sin²x + cos²x = 1 by cos²x to get tan²x + 1 = sec²x."
            ],
            "id": "precalculus.6.1e0",
            "topic": [
              5,
              0
            ]
          },
          {
            "type": "order",
            "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Show that (1 − cos²θ)/sin θ = sin θ on its domain.",
            "options": [
              "The original denominator requires sin θ ≠ 0.",
              "Replace 1 − cos²θ with sin²θ from the Pythagorean identity.",
              "Divide sin²θ by sin θ to obtain sin θ for each allowed θ."
            ],
            "answer": [
              "The original denominator requires sin θ ≠ 0.",
              "Replace 1 − cos²θ with sin²θ from the Pythagorean identity.",
              "Divide sin²θ by sin θ to obtain sin θ for each allowed θ."
            ],
            "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
            "steps": [
              "The original denominator requires sin θ ≠ 0.",
              "Replace 1 − cos²θ with sin²θ from the Pythagorean identity.",
              "Divide sin²θ by sin θ to obtain sin θ for each allowed θ."
            ],
            "id": "precalculus.6.1e1",
            "topic": [
              5,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "Simplify sin x · csc x wherever defined.",
            "options": [
              "0",
              "1",
              "tan x",
              "sin²x"
            ],
            "answer": "1",
            "hint": "An identity holds for every input where both sides exist.",
            "steps": [
              "An identity holds for every input where both sides exist.",
              "Cosecant is 1/sin x."
            ],
            "id": "precalculus.6.1e2",
            "topic": [
              5,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "Which expression equals cos(a − b)?",
            "options": [
              "cos a cos b + sin a sin b",
              "cos a cos b − sin a sin b",
              "sin a cos b − cos a sin b",
              "cos a − cos b"
            ],
            "answer": "cos a cos b + sin a sin b",
            "hint": "An identity holds for every input where both sides exist.",
            "steps": [
              "An identity holds for every input where both sides exist.",
              "Cosine of a difference takes a plus sign between the products."
            ],
            "id": "precalculus.6.1e3",
            "topic": [
              5,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "If cos θ = 1/3, find cos(2θ).",
            "options": [
              "1/9",
              "7/9",
              "−7/9",
              "2/3"
            ],
            "answer": "−7/9",
            "hint": "An identity holds for every input where both sides exist.",
            "steps": [
              "An identity holds for every input where both sides exist.",
              "Use 2cos²θ − 1 = 2/9 − 1 = −7/9."
            ],
            "id": "precalculus.6.1e4",
            "topic": [
              5,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "If sin u = 3/5 and cos u = 4/5, what is sin(2u)?",
            "options": [
              "7/25",
              "12/25",
              "24/25",
              "1"
            ],
            "answer": "24/25",
            "hint": "The addition identities include sin(u + v) = sin u cos v + cos u sin v and cos(u + v) = cos u cos v − sin u sin v.",
            "steps": [
              "The addition identities include sin(u + v) = sin u cos v + cos u sin v and cos(u + v) = cos u cos v − sin u sin v.",
              "sin(2u) = 2 sin u cos u = 24/25."
            ],
            "id": "precalculus.6.2e0",
            "topic": [
              5,
              1
            ]
          },
          {
            "type": "order",
            "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Find sin(75°) exactly.",
            "options": [
              "Write 75° = 45° + 30°. Substitute into the sine addition identity.",
              "Compute (√2/2)(√3/2) + (√2/2)(1/2).",
              "Combine to obtain (√6 + √2)/4."
            ],
            "answer": [
              "Write 75° = 45° + 30°. Substitute into the sine addition identity.",
              "Compute (√2/2)(√3/2) + (√2/2)(1/2).",
              "Combine to obtain (√6 + √2)/4."
            ],
            "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
            "steps": [
              "Write 75° = 45° + 30°. Substitute into the sine addition identity.",
              "Compute (√2/2)(√3/2) + (√2/2)(1/2).",
              "Combine to obtain (√6 + √2)/4."
            ],
            "id": "precalculus.6.2e1",
            "topic": [
              5,
              1
            ]
          },
          {
            "type": "choice",
            "prompt": "For integer k, which family gives all solutions of tan x = −1?",
            "options": [
              "x = −π/4 + 2kπ",
              "x = 3π/4 + 2kπ",
              "x = π/4 + kπ",
              "x = −π/4 + kπ"
            ],
            "answer": "x = −π/4 + kπ",
            "hint": "The addition identities include sin(u + v) = sin u cos v + cos u sin v and cos(u + v) = cos u cos v − sin u sin v.",
            "steps": [
              "The addition identities include sin(u + v) = sin u cos v + cos u sin v and cos(u + v) = cos u cos v − sin u sin v.",
              "The angle −π/4 works and tangent repeats every π."
            ],
            "id": "precalculus.6.2e4",
            "topic": [
              5,
              1
            ]
          },
          {
            "type": "choice",
            "prompt": "How many solutions does cos(2x) = 0 have on 0 ≤ x < 2π?",
            "options": [
              "1",
              "2",
              "3",
              "4"
            ],
            "answer": "4",
            "hint": "Treat familiar trig expressions as algebraic variables and factor where possible.",
            "steps": [
              "Treat familiar trig expressions as algebraic variables and factor where possible.",
              "2x sweeps from 0 to 4π, containing four odd multiples of π/2."
            ],
            "id": "precalculus.6.3e0",
            "topic": [
              5,
              2
            ]
          },
          {
            "type": "order",
            "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Solve 2 sin²x − sin x − 1 = 0 for 0 ≤ x < 2π.",
            "options": [
              "Factor to obtain (2 sin x + 1)(sin x − 1) = 0.",
              "For sin x = 1, x = π/2. For sin x = −1/2 the reference angle is π/6.",
              "The full set is π/2, 7π/6, and 11π/6."
            ],
            "answer": [
              "Factor to obtain (2 sin x + 1)(sin x − 1) = 0.",
              "For sin x = 1, x = π/2. For sin x = −1/2 the reference angle is π/6.",
              "The full set is π/2, 7π/6, and 11π/6."
            ],
            "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
            "steps": [
              "Factor to obtain (2 sin x + 1)(sin x − 1) = 0.",
              "For sin x = 1, x = π/2. For sin x = −1/2 the reference angle is π/6.",
              "The full set is π/2, 7π/6, and 11π/6."
            ],
            "id": "precalculus.6.3e1",
            "topic": [
              5,
              2
            ]
          },
          {
            "type": "choice",
            "prompt": "What is sin(π/8), using a half-angle identity?",
            "options": [
              "√((1 + √2/2)/2)",
              "√((1 − √2/2)/2)",
              "−√((1 − √2/2)/2)",
              "1 − √2/2"
            ],
            "answer": "√((1 − √2/2)/2)",
            "hint": "Treat familiar trig expressions as algebraic variables and factor where possible.",
            "steps": [
              "Treat familiar trig expressions as algebraic variables and factor where possible.",
              "Use the positive root of (1 − cos(π/4))/2 in quadrant I."
            ],
            "id": "precalculus.6.3e4",
            "topic": [
              5,
              2
            ]
          },
          {
            "type": "choice",
            "prompt": "Which expression equals sec²x − 1 wherever it is defined?",
            "options": [
              "sin²x",
              "cos²x",
              "tan²x",
              "cot²x"
            ],
            "answer": "tan²x",
            "hint": "An identity holds for every input where both sides exist.",
            "steps": [
              "An identity holds for every input where both sides exist.",
              "Divide sin²x + cos²x = 1 by cos²x to get tan²x + 1 = sec²x."
            ],
            "id": "precalculus.5.er0.0",
            "topic": [
              5,
              0
            ]
          },
          {
            "type": "order",
            "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Show that (1 − cos²θ)/sin θ = sin θ on its domain.",
            "options": [
              "The original denominator requires sin θ ≠ 0.",
              "Replace 1 − cos²θ with sin²θ from the Pythagorean identity.",
              "Divide sin²θ by sin θ to obtain sin θ for each allowed θ."
            ],
            "answer": [
              "The original denominator requires sin θ ≠ 0.",
              "Replace 1 − cos²θ with sin²θ from the Pythagorean identity.",
              "Divide sin²θ by sin θ to obtain sin θ for each allowed θ."
            ],
            "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
            "steps": [
              "The original denominator requires sin θ ≠ 0.",
              "Replace 1 − cos²θ with sin²θ from the Pythagorean identity.",
              "Divide sin²θ by sin θ to obtain sin θ for each allowed θ."
            ],
            "id": "precalculus.5.er0.1",
            "topic": [
              5,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "Simplify sin x · csc x wherever defined.",
            "options": [
              "0",
              "1",
              "tan x",
              "sin²x"
            ],
            "answer": "1",
            "hint": "An identity holds for every input where both sides exist.",
            "steps": [
              "An identity holds for every input where both sides exist.",
              "Cosecant is 1/sin x."
            ],
            "id": "precalculus.5.er0.2",
            "topic": [
              5,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "Which expression equals cos(a − b)?",
            "options": [
              "cos a cos b + sin a sin b",
              "cos a cos b − sin a sin b",
              "sin a cos b − cos a sin b",
              "cos a − cos b"
            ],
            "answer": "cos a cos b + sin a sin b",
            "hint": "An identity holds for every input where both sides exist.",
            "steps": [
              "An identity holds for every input where both sides exist.",
              "Cosine of a difference takes a plus sign between the products."
            ],
            "id": "precalculus.5.er0.3",
            "topic": [
              5,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "If cos θ = 1/3, find cos(2θ).",
            "options": [
              "1/9",
              "7/9",
              "−7/9",
              "2/3"
            ],
            "answer": "−7/9",
            "hint": "An identity holds for every input where both sides exist.",
            "steps": [
              "An identity holds for every input where both sides exist.",
              "Use 2cos²θ − 1 = 2/9 − 1 = −7/9."
            ],
            "id": "precalculus.5.er0.4",
            "topic": [
              5,
              0
            ]
          },
          {
            "type": "numeric",
            "prompt": "For an acute angle u, take sin u = 21/35 and cos u = 28/35. Find sin(2u).",
            "answer": 0.96,
            "hint": "Apply the double-angle formulas after reducing the two ratios to 3/5 and 4/5.",
            "steps": [
              "Apply the double-angle formulas after reducing the two ratios to 3/5 and 4/5.",
              "Twice the product (3/5)(4/5) is 24/25."
            ],
            "id": "precalculus.5.eextra0.0.0",
            "topic": [
              5,
              1
            ]
          },
          {
            "type": "numeric",
            "prompt": "For an acute angle u, take sin u = 21/35 and cos u = 28/35. Find cos(2u).",
            "answer": 0.28,
            "hint": "Apply the double-angle formulas after reducing the two ratios to 3/5 and 4/5.",
            "steps": [
              "Apply the double-angle formulas after reducing the two ratios to 3/5 and 4/5.",
              "The difference (4/5)² − (3/5)² is 7/25."
            ],
            "id": "precalculus.5.eextra0.0.1",
            "topic": [
              5,
              1
            ]
          },
          {
            "type": "numeric",
            "prompt": "For an acute angle u, take sin u = 21/35 and cos u = 28/35. Find tan(2u). Give an exact fraction or a decimal rounded to 4 places.",
            "answer": 3.4285714286,
            "tolerance": 0.000014583333333211806,
            "decimalPlaces": 4,
            "answerDisplay": "24/7 (about 3.4286)",
            "hint": "Apply the double-angle formulas after reducing the two ratios to 3/5 and 4/5.",
            "steps": [
              "Apply the double-angle formulas after reducing the two ratios to 3/5 and 4/5.",
              "Divide sin(2u) by cos(2u), which gives 24/7. As a decimal, 24/7 is about 3.4286."
            ],
            "id": "precalculus.5.eextra0.0.2",
            "topic": [
              5,
              1
            ]
          },
          {
            "type": "numeric",
            "prompt": "For an acute angle u, take sin u = 27/45 and cos u = 36/45. Find sin(2u).",
            "answer": 0.96,
            "hint": "Apply the double-angle formulas after reducing the two ratios to 3/5 and 4/5.",
            "steps": [
              "Apply the double-angle formulas after reducing the two ratios to 3/5 and 4/5.",
              "Twice the product (3/5)(4/5) is 24/25."
            ],
            "id": "precalculus.5.eextra0.1.0",
            "topic": [
              5,
              1
            ]
          },
          {
            "type": "numeric",
            "prompt": "For an acute angle u, take sin u = 27/45 and cos u = 36/45. Find cos(2u).",
            "answer": 0.28,
            "hint": "Apply the double-angle formulas after reducing the two ratios to 3/5 and 4/5.",
            "steps": [
              "Apply the double-angle formulas after reducing the two ratios to 3/5 and 4/5.",
              "The difference (4/5)² − (3/5)² is 7/25."
            ],
            "id": "precalculus.5.eextra0.1.1",
            "topic": [
              5,
              1
            ]
          },
          {
            "type": "numeric",
            "prompt": "For an acute angle u, take sin u = 27/45 and cos u = 36/45. Find tan(2u). Give an exact fraction or a decimal rounded to 4 places.",
            "answer": 3.4285714286,
            "tolerance": 0.000014583333333211806,
            "decimalPlaces": 4,
            "answerDisplay": "24/7 (about 3.4286)",
            "hint": "Apply the double-angle formulas after reducing the two ratios to 3/5 and 4/5.",
            "steps": [
              "Apply the double-angle formulas after reducing the two ratios to 3/5 and 4/5.",
              "Divide sin(2u) by cos(2u), which gives 24/7. As a decimal, 24/7 is about 3.4286."
            ],
            "id": "precalculus.5.eextra0.1.2",
            "topic": [
              5,
              1
            ]
          }
        ]
      }
    },
    {
      "title": "Triangles and vectors",
      "summary": "Solve oblique triangles, resolve vectors into components, and interpret the dot product.",
      "lessons": [
        {
          "title": "Solve oblique triangles",
          "body": "The law of sines relates opposite side-angle pairs by a/sin A = b/sin B = c/sin C. For a side-angle-side setup or three known sides, use the law of cosines, c² = a² + b² − 2ab cos C. In a side-side-angle setup, test both candidates for an inverse-sine angle against the triangle's angle sum.",
          "example": "Find the side opposite 60° when its adjacent sides have lengths 5 and 8.",
          "steps": [
            "The known angle lies between the two given sides, so apply the law of cosines.",
            "Compute c² = 25 + 64 − 2(5)(8)(1/2) = 49.",
            "A side length is positive, giving c = 7."
          ],
          "activity": {
            "kind": "match",
            "title": "Match the results",
            "prompt": "Match each prompt with its correct result.",
            "pairs": [
              {
                "label": "A triangle has A = 30°, a = 5 and B = 60°. Find b.",
                "answer": "5√3"
              },
              {
                "label": "Two sides of lengths 6 and 10 include a 30° angle. What is the area?",
                "answer": "15"
              },
              {
                "label": "Which vector goes from (3, −2) to (−1, 4)?",
                "answer": "⟨−4, 6⟩"
              }
            ],
            "hint": "The law of sines relates opposite side-angle pairs by a/sin A = b/sin B = c/sin C.",
            "solution": "Read the worked example again to check the method."
          },
          "questions": [
            {
              "type": "choice",
              "prompt": "A triangle has A = 30°, a = 5 and B = 60°. Find b.",
              "options": [
                "5/√3",
                "10",
                "5√3",
                "5/2"
              ],
              "answer": "5√3",
              "hint": "The law of sines relates opposite side-angle pairs by a/sin A = b/sin B = c/sin C.",
              "steps": [
                "The law of sines relates opposite side-angle pairs by a/sin A = b/sin B = c/sin C.",
                "b = 5 sin(60°)/sin(30°) = 5√3."
              ],
              "id": "precalculus.7.1q0",
              "topic": [
                6,
                0
              ]
            },
            {
              "type": "order",
              "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Find the side opposite 60° when its adjacent sides have lengths 5 and 8.",
              "options": [
                "The known angle lies between the two given sides, so apply the law of cosines.",
                "Compute c² = 25 + 64 − 2(5)(8)(1/2) = 49.",
                "A side length is positive, giving c = 7."
              ],
              "answer": [
                "The known angle lies between the two given sides, so apply the law of cosines.",
                "Compute c² = 25 + 64 − 2(5)(8)(1/2) = 49.",
                "A side length is positive, giving c = 7."
              ],
              "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
              "steps": [
                "The known angle lies between the two given sides, so apply the law of cosines.",
                "Compute c² = 25 + 64 − 2(5)(8)(1/2) = 49.",
                "A side length is positive, giving c = 7."
              ],
              "id": "precalculus.7.1q1",
              "topic": [
                6,
                0
              ]
            },
            {
              "type": "choice",
              "prompt": "Two sides of lengths 6 and 10 include a 30° angle. What is the area?",
              "options": [
                "30",
                "60",
                "15",
                "15√3"
              ],
              "answer": "15",
              "hint": "The law of sines relates opposite side-angle pairs by a/sin A = b/sin B = c/sin C.",
              "steps": [
                "The law of sines relates opposite side-angle pairs by a/sin A = b/sin B = c/sin C.",
                "Area = (1/2)ab sin C = (1/2)(6)(10)(1/2) = 15."
              ],
              "id": "precalculus.7.1q2",
              "topic": [
                6,
                0
              ]
            },
            {
              "type": "choice",
              "prompt": "Which vector goes from (3, −2) to (−1, 4)?",
              "options": [
                "⟨4, −6⟩",
                "⟨−4, 6⟩",
                "⟨2, 2⟩",
                "⟨−2, 2⟩"
              ],
              "answer": "⟨−4, 6⟩",
              "hint": "The law of sines relates opposite side-angle pairs by a/sin A = b/sin B = c/sin C.",
              "steps": [
                "The law of sines relates opposite side-angle pairs by a/sin A = b/sin B = c/sin C.",
                "Subtract initial coordinates from terminal coordinates."
              ],
              "id": "precalculus.7.1q3",
              "topic": [
                6,
                0
              ]
            },
            {
              "type": "choice",
              "prompt": "What is the magnitude of ⟨5, −12⟩?",
              "options": [
                "7",
                "17",
                "13",
                "169"
              ],
              "answer": "13",
              "hint": "The law of sines relates opposite side-angle pairs by a/sin A = b/sin B = c/sin C.",
              "steps": [
                "The law of sines relates opposite side-angle pairs by a/sin A = b/sin B = c/sin C.",
                "The magnitude is √(25 + 144) = 13."
              ],
              "id": "precalculus.7.1q4",
              "topic": [
                6,
                0
              ]
            }
          ],
          "mathWise": {
            "id": "WcLiwCBvWoM",
            "title": "Law of sines and ambiguous triangles"
          }
        },
        {
          "title": "Represent motion with vectors",
          "body": "A vector has magnitude and direction. Subtract the initial point's coordinates from those of the terminal point to get its components. For magnitude r at angle θ counterclockwise from the positive x-axis, use ⟨r cos θ, r sin θ⟩. Add vectors component by component to obtain net displacement or velocity.",
          "example": "A hiker travels 6 km east, then 8 km north. Find the displacement and direction.",
          "steps": [
            "Add ⟨6, 0⟩ and ⟨0, 8⟩ to get ⟨6, 8⟩.",
            "The magnitude is √(36 + 64) = 10 km.",
            "The direction is arctan(8/6) ≈ 53.1° north of east."
          ],
          "activity": {
            "kind": "match",
            "title": "Match the results",
            "prompt": "Match each prompt with its correct result.",
            "pairs": [
              {
                "label": "Which is the unit vector in the direction of ⟨−3, 4⟩?",
                "answer": "⟨−3/5, 4/5⟩"
              },
              {
                "label": "Two sides of lengths 6 and 10 include a 30° angle. What is the area?",
                "answer": "15"
              },
              {
                "label": "Which vector goes from (3, −2) to (−1, 4)?",
                "answer": "⟨−4, 6⟩"
              }
            ],
            "hint": "A vector has magnitude and direction.",
            "solution": "Read the worked example again to check the method."
          },
          "questions": [
            {
              "type": "choice",
              "prompt": "Which is the unit vector in the direction of ⟨−3, 4⟩?",
              "options": [
                "⟨−3/5, 4/5⟩",
                "⟨−3/7, 4/7⟩",
                "⟨3/5, 4/5⟩",
                "⟨−4/5, 3/5⟩"
              ],
              "answer": "⟨−3/5, 4/5⟩",
              "hint": "A vector has magnitude and direction.",
              "steps": [
                "A vector has magnitude and direction.",
                "Divide each component by the vector's magnitude, 5."
              ],
              "id": "precalculus.7.2q0",
              "topic": [
                6,
                1
              ]
            },
            {
              "type": "order",
              "prompt": "Rebuild the worked solution in the sequence shown in your lesson. A hiker travels 6 km east, then 8 km north. Find the displacement and direction.",
              "options": [
                "Add ⟨6, 0⟩ and ⟨0, 8⟩ to get ⟨6, 8⟩.",
                "The magnitude is √(36 + 64) = 10 km.",
                "The direction is arctan(8/6) ≈ 53.1° north of east."
              ],
              "answer": [
                "Add ⟨6, 0⟩ and ⟨0, 8⟩ to get ⟨6, 8⟩.",
                "The magnitude is √(36 + 64) = 10 km.",
                "The direction is arctan(8/6) ≈ 53.1° north of east."
              ],
              "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
              "steps": [
                "Add ⟨6, 0⟩ and ⟨0, 8⟩ to get ⟨6, 8⟩.",
                "The magnitude is √(36 + 64) = 10 km.",
                "The direction is arctan(8/6) ≈ 53.1° north of east."
              ],
              "id": "precalculus.7.2q1",
              "topic": [
                6,
                1
              ]
            },
            {
              "type": "choice",
              "prompt": "Which vector goes from (3, −2) to (−1, 4)?",
              "options": [
                "⟨4, −6⟩",
                "⟨−4, 6⟩",
                "⟨2, 2⟩",
                "⟨−2, 2⟩"
              ],
              "answer": "⟨−4, 6⟩",
              "hint": "A vector has magnitude and direction.",
              "steps": [
                "A vector has magnitude and direction.",
                "Subtract initial coordinates from terminal coordinates."
              ],
              "id": "precalculus.7.2q2",
              "topic": [
                6,
                1
              ]
            },
            {
              "type": "choice",
              "prompt": "What is the magnitude of ⟨5, −12⟩?",
              "options": [
                "7",
                "17",
                "13",
                "169"
              ],
              "answer": "13",
              "hint": "A vector has magnitude and direction.",
              "steps": [
                "A vector has magnitude and direction.",
                "The magnitude is √(25 + 144) = 13."
              ],
              "id": "precalculus.7.2q3",
              "topic": [
                6,
                1
              ]
            },
            {
              "type": "choice",
              "prompt": "Which vector is perpendicular to ⟨2, 3⟩?",
              "options": [
                "⟨−3, 2⟩",
                "⟨3, 2⟩",
                "⟨4, 6⟩",
                "⟨−2, −3⟩"
              ],
              "answer": "⟨−3, 2⟩",
              "hint": "A vector has magnitude and direction.",
              "steps": [
                "A vector has magnitude and direction.",
                "The dot product is 2(−3) + 3(2) = 0."
              ],
              "id": "precalculus.7.2q4",
              "topic": [
                6,
                1
              ]
            }
          ],
          "mathWise": {
            "id": "dNnFR2KJVRE",
            "title": "Vectors and component operations"
          }
        },
        {
          "title": "Compare directions with the dot product",
          "body": "For u = ⟨a, b⟩ and v = ⟨c, d⟩, the dot product is ac + bd. It also equals |u||v| cos θ, so two nonzero vectors are perpendicular when their dot product vanishes. The scalar projection of u on v is (u · v)/|v|, the signed component in v's direction.",
          "example": "Find the angle between u = ⟨1, 1⟩ and v = ⟨0, 3⟩.",
          "steps": [
            "Compute u · v = 0 + 3 = 3.",
            "The magnitudes are √2 and 3, so cos θ = 3/(3√2) = √2/2.",
            "The angle between the vectors is π/4, or 45°."
          ],
          "activity": {
            "kind": "match",
            "title": "Match the results",
            "prompt": "Match each prompt with its correct result.",
            "pairs": [
              {
                "label": "What is the scalar projection of ⟨3, 4⟩ on ⟨2, 0⟩?",
                "answer": "3"
              },
              {
                "label": "Two sides of lengths 6 and 10 include a 30° angle. What is the area?",
                "answer": "15"
              },
              {
                "label": "Which vector goes from (3, −2) to (−1, 4)?",
                "answer": "⟨−4, 6⟩"
              }
            ],
            "hint": "For u = ⟨a, b⟩ and v = ⟨c, d⟩, the dot product is ac + bd.",
            "solution": "Read the worked example again to check the method."
          },
          "questions": [
            {
              "type": "choice",
              "prompt": "What is the scalar projection of ⟨3, 4⟩ on ⟨2, 0⟩?",
              "options": [
                "2",
                "3",
                "4",
                "6"
              ],
              "answer": "3",
              "hint": "For u = ⟨a, b⟩ and v = ⟨c, d⟩, the dot product is ac + bd.",
              "steps": [
                "For u = ⟨a, b⟩ and v = ⟨c, d⟩, the dot product is ac + bd.",
                "Divide the dot product 6 by the second vector's magnitude 2."
              ],
              "id": "precalculus.7.3q0",
              "topic": [
                6,
                2
              ]
            },
            {
              "type": "order",
              "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Find the angle between u = ⟨1, 1⟩ and v = ⟨0, 3⟩.",
              "options": [
                "Compute u · v = 0 + 3 = 3.",
                "The magnitudes are √2 and 3, so cos θ = 3/(3√2) = √2/2.",
                "The angle between the vectors is π/4, or 45°."
              ],
              "answer": [
                "Compute u · v = 0 + 3 = 3.",
                "The magnitudes are √2 and 3, so cos θ = 3/(3√2) = √2/2.",
                "The angle between the vectors is π/4, or 45°."
              ],
              "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
              "steps": [
                "Compute u · v = 0 + 3 = 3.",
                "The magnitudes are √2 and 3, so cos θ = 3/(3√2) = √2/2.",
                "The angle between the vectors is π/4, or 45°."
              ],
              "id": "precalculus.7.3q1",
              "topic": [
                6,
                2
              ]
            },
            {
              "type": "choice",
              "prompt": "What is the magnitude of ⟨5, −12⟩?",
              "options": [
                "7",
                "17",
                "13",
                "169"
              ],
              "answer": "13",
              "hint": "For u = ⟨a, b⟩ and v = ⟨c, d⟩, the dot product is ac + bd.",
              "steps": [
                "For u = ⟨a, b⟩ and v = ⟨c, d⟩, the dot product is ac + bd.",
                "The magnitude is √(25 + 144) = 13."
              ],
              "id": "precalculus.7.3q2",
              "topic": [
                6,
                2
              ]
            },
            {
              "type": "choice",
              "prompt": "Which vector is perpendicular to ⟨2, 3⟩?",
              "options": [
                "⟨−3, 2⟩",
                "⟨3, 2⟩",
                "⟨4, 6⟩",
                "⟨−2, −3⟩"
              ],
              "answer": "⟨−3, 2⟩",
              "hint": "For u = ⟨a, b⟩ and v = ⟨c, d⟩, the dot product is ac + bd.",
              "steps": [
                "For u = ⟨a, b⟩ and v = ⟨c, d⟩, the dot product is ac + bd.",
                "The dot product is 2(−3) + 3(2) = 0."
              ],
              "id": "precalculus.7.3q3",
              "topic": [
                6,
                2
              ]
            },
            {
              "type": "choice",
              "prompt": "A boat moves east at 8 km/h relative to water flowing north at 6 km/h. What is its speed relative to land?",
              "options": [
                "2 km/h",
                "14 km/h",
                "48 km/h",
                "10 km/h"
              ],
              "answer": "10 km/h",
              "hint": "For u = ⟨a, b⟩ and v = ⟨c, d⟩, the dot product is ac + bd.",
              "steps": [
                "For u = ⟨a, b⟩ and v = ⟨c, d⟩, the dot product is ac + bd.",
                "Add perpendicular velocity components and take the magnitude √(8² + 6²)."
              ],
              "id": "precalculus.7.3q4",
              "topic": [
                6,
                2
              ]
            }
          ],
          "mathWise": {
            "id": "VzX8KJKFhlM",
            "title": "Dot product and orthogonality"
          }
        },
        {
          "title": "Solve the ambiguous triangle case",
          "body": "Given two sides and an angle opposite one of them, the law of sines can produce two different triangles. If the computed sine is greater than one there is no triangle. For a sine strictly between zero and one, check both the acute angle and its supplement. Reject any candidate that leaves no positive third angle.",
          "example": "Given A = 30°, a = 7 and b = 10, how many triangles fit?",
          "steps": [
            "The law of sines gives sin B = 10(1/2)/7 = 5/7.",
            "The possible B values are about 45.6° and 134.4°.",
            "Adding 30° gives angle sums below 180° in both cases. Both triangles work."
          ],
          "activity": {
            "kind": "match",
            "title": "Match the results",
            "prompt": "Match each prompt with its correct result.",
            "pairs": [
              {
                "label": "Given A = 30°, a = 4 and b = 10, how many triangles are possible?",
                "answer": "0"
              },
              {
                "label": "Two sides of lengths 6 and 10 include a 30° angle. What is the area?",
                "answer": "15"
              },
              {
                "label": "Which vector goes from (3, −2) to (−1, 4)?",
                "answer": "⟨−4, 6⟩"
              }
            ],
            "hint": "Given two sides and an angle opposite one of them, the law of sines can produce two different triangles.",
            "solution": "Read the worked example again to check the method."
          },
          "questions": [
            {
              "type": "choice",
              "prompt": "Given A = 30°, a = 4 and b = 10, how many triangles are possible?",
              "options": [
                "0",
                "1",
                "2",
                "Infinitely many"
              ],
              "answer": "0",
              "hint": "Given two sides and an angle opposite one of them, the law of sines can produce two different triangles.",
              "steps": [
                "Given two sides and an angle opposite one of them, the law of sines can produce two different triangles.",
                "The required sin B is 10(0.5)/4 = 1.25, which exceeds 1."
              ],
              "id": "precalculus.7.4q0",
              "topic": [
                6,
                3
              ]
            },
            {
              "type": "order",
              "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Given A = 30°, a = 7 and b = 10, how many triangles fit?",
              "options": [
                "The law of sines gives sin B = 10(1/2)/7 = 5/7.",
                "The possible B values are about 45.6° and 134.4°.",
                "Adding 30° gives angle sums below 180° in both cases. Both triangles work."
              ],
              "answer": [
                "The law of sines gives sin B = 10(1/2)/7 = 5/7.",
                "The possible B values are about 45.6° and 134.4°.",
                "Adding 30° gives angle sums below 180° in both cases. Both triangles work."
              ],
              "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
              "steps": [
                "The law of sines gives sin B = 10(1/2)/7 = 5/7.",
                "The possible B values are about 45.6° and 134.4°.",
                "Adding 30° gives angle sums below 180° in both cases. Both triangles work."
              ],
              "id": "precalculus.7.4q1",
              "topic": [
                6,
                3
              ]
            },
            {
              "type": "choice",
              "prompt": "Which vector is perpendicular to ⟨2, 3⟩?",
              "options": [
                "⟨−3, 2⟩",
                "⟨3, 2⟩",
                "⟨4, 6⟩",
                "⟨−2, −3⟩"
              ],
              "answer": "⟨−3, 2⟩",
              "hint": "Given two sides and an angle opposite one of them, the law of sines can produce two different triangles.",
              "steps": [
                "Given two sides and an angle opposite one of them, the law of sines can produce two different triangles.",
                "The dot product is 2(−3) + 3(2) = 0."
              ],
              "id": "precalculus.7.4q2",
              "topic": [
                6,
                3
              ]
            },
            {
              "type": "choice",
              "prompt": "A boat moves east at 8 km/h relative to water flowing north at 6 km/h. What is its speed relative to land?",
              "options": [
                "2 km/h",
                "14 km/h",
                "48 km/h",
                "10 km/h"
              ],
              "answer": "10 km/h",
              "hint": "Given two sides and an angle opposite one of them, the law of sines can produce two different triangles.",
              "steps": [
                "Given two sides and an angle opposite one of them, the law of sines can produce two different triangles.",
                "Add perpendicular velocity components and take the magnitude √(8² + 6²)."
              ],
              "id": "precalculus.7.4q3",
              "topic": [
                6,
                3
              ]
            },
            {
              "type": "choice",
              "prompt": "Two sides of lengths 6 and 10 include a 30° angle. What is the area?",
              "options": [
                "30",
                "60",
                "15",
                "15√3"
              ],
              "answer": "15",
              "hint": "Given two sides and an angle opposite one of them, the law of sines can produce two different triangles.",
              "steps": [
                "Given two sides and an angle opposite one of them, the law of sines can produce two different triangles.",
                "Area = (1/2)ab sin C = (1/2)(6)(10)(1/2) = 15."
              ],
              "id": "precalculus.7.4q4",
              "topic": [
                6,
                3
              ]
            }
          ],
          "mathWise": {
            "id": "WcLiwCBvWoM",
            "title": "Law of sines and ambiguous triangles"
          }
        }
      ],
      "practiceTest": {
        "count": 12,
        "questions": [
          {
            "type": "choice",
            "prompt": "A triangle has A = 30°, a = 5 and B = 60°. Find b.",
            "options": [
              "5/√3",
              "10",
              "5√3",
              "5/2"
            ],
            "answer": "5√3",
            "hint": "The law of sines relates opposite side-angle pairs by a/sin A = b/sin B = c/sin C.",
            "steps": [
              "The law of sines relates opposite side-angle pairs by a/sin A = b/sin B = c/sin C.",
              "b = 5 sin(60°)/sin(30°) = 5√3."
            ],
            "id": "precalculus.7.1p0",
            "topic": [
              6,
              0
            ]
          },
          {
            "type": "order",
            "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Find the side opposite 60° when its adjacent sides have lengths 5 and 8.",
            "options": [
              "The known angle lies between the two given sides, so apply the law of cosines.",
              "Compute c² = 25 + 64 − 2(5)(8)(1/2) = 49.",
              "A side length is positive, giving c = 7."
            ],
            "answer": [
              "The known angle lies between the two given sides, so apply the law of cosines.",
              "Compute c² = 25 + 64 − 2(5)(8)(1/2) = 49.",
              "A side length is positive, giving c = 7."
            ],
            "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
            "steps": [
              "The known angle lies between the two given sides, so apply the law of cosines.",
              "Compute c² = 25 + 64 − 2(5)(8)(1/2) = 49.",
              "A side length is positive, giving c = 7."
            ],
            "id": "precalculus.7.1p1",
            "topic": [
              6,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "Two sides of lengths 6 and 10 include a 30° angle. What is the area?",
            "options": [
              "30",
              "60",
              "15",
              "15√3"
            ],
            "answer": "15",
            "hint": "The law of sines relates opposite side-angle pairs by a/sin A = b/sin B = c/sin C.",
            "steps": [
              "The law of sines relates opposite side-angle pairs by a/sin A = b/sin B = c/sin C.",
              "Area = (1/2)ab sin C = (1/2)(6)(10)(1/2) = 15."
            ],
            "id": "precalculus.7.1p2",
            "topic": [
              6,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "Which vector goes from (3, −2) to (−1, 4)?",
            "options": [
              "⟨4, −6⟩",
              "⟨−4, 6⟩",
              "⟨2, 2⟩",
              "⟨−2, 2⟩"
            ],
            "answer": "⟨−4, 6⟩",
            "hint": "The law of sines relates opposite side-angle pairs by a/sin A = b/sin B = c/sin C.",
            "steps": [
              "The law of sines relates opposite side-angle pairs by a/sin A = b/sin B = c/sin C.",
              "Subtract initial coordinates from terminal coordinates."
            ],
            "id": "precalculus.7.1p3",
            "topic": [
              6,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "What is the magnitude of ⟨5, −12⟩?",
            "options": [
              "7",
              "17",
              "13",
              "169"
            ],
            "answer": "13",
            "hint": "The law of sines relates opposite side-angle pairs by a/sin A = b/sin B = c/sin C.",
            "steps": [
              "The law of sines relates opposite side-angle pairs by a/sin A = b/sin B = c/sin C.",
              "The magnitude is √(25 + 144) = 13."
            ],
            "id": "precalculus.7.1p4",
            "topic": [
              6,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "Which is the unit vector in the direction of ⟨−3, 4⟩?",
            "options": [
              "⟨−3/5, 4/5⟩",
              "⟨−3/7, 4/7⟩",
              "⟨3/5, 4/5⟩",
              "⟨−4/5, 3/5⟩"
            ],
            "answer": "⟨−3/5, 4/5⟩",
            "hint": "A vector has magnitude and direction.",
            "steps": [
              "A vector has magnitude and direction.",
              "Divide each component by the vector's magnitude, 5."
            ],
            "id": "precalculus.7.2p0",
            "topic": [
              6,
              1
            ]
          },
          {
            "type": "order",
            "prompt": "Rebuild the worked solution in the sequence shown in your lesson. A hiker travels 6 km east, then 8 km north. Find the displacement and direction.",
            "options": [
              "Add ⟨6, 0⟩ and ⟨0, 8⟩ to get ⟨6, 8⟩.",
              "The magnitude is √(36 + 64) = 10 km.",
              "The direction is arctan(8/6) ≈ 53.1° north of east."
            ],
            "answer": [
              "Add ⟨6, 0⟩ and ⟨0, 8⟩ to get ⟨6, 8⟩.",
              "The magnitude is √(36 + 64) = 10 km.",
              "The direction is arctan(8/6) ≈ 53.1° north of east."
            ],
            "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
            "steps": [
              "Add ⟨6, 0⟩ and ⟨0, 8⟩ to get ⟨6, 8⟩.",
              "The magnitude is √(36 + 64) = 10 km.",
              "The direction is arctan(8/6) ≈ 53.1° north of east."
            ],
            "id": "precalculus.7.2p1",
            "topic": [
              6,
              1
            ]
          },
          {
            "type": "choice",
            "prompt": "Which vector is perpendicular to ⟨2, 3⟩?",
            "options": [
              "⟨−3, 2⟩",
              "⟨3, 2⟩",
              "⟨4, 6⟩",
              "⟨−2, −3⟩"
            ],
            "answer": "⟨−3, 2⟩",
            "hint": "A vector has magnitude and direction.",
            "steps": [
              "A vector has magnitude and direction.",
              "The dot product is 2(−3) + 3(2) = 0."
            ],
            "id": "precalculus.7.2p4",
            "topic": [
              6,
              1
            ]
          },
          {
            "type": "choice",
            "prompt": "What is the scalar projection of ⟨3, 4⟩ on ⟨2, 0⟩?",
            "options": [
              "2",
              "3",
              "4",
              "6"
            ],
            "answer": "3",
            "hint": "For u = ⟨a, b⟩ and v = ⟨c, d⟩, the dot product is ac + bd.",
            "steps": [
              "For u = ⟨a, b⟩ and v = ⟨c, d⟩, the dot product is ac + bd.",
              "Divide the dot product 6 by the second vector's magnitude 2."
            ],
            "id": "precalculus.7.3p0",
            "topic": [
              6,
              2
            ]
          },
          {
            "type": "order",
            "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Find the angle between u = ⟨1, 1⟩ and v = ⟨0, 3⟩.",
            "options": [
              "Compute u · v = 0 + 3 = 3.",
              "The magnitudes are √2 and 3, so cos θ = 3/(3√2) = √2/2.",
              "The angle between the vectors is π/4, or 45°."
            ],
            "answer": [
              "Compute u · v = 0 + 3 = 3.",
              "The magnitudes are √2 and 3, so cos θ = 3/(3√2) = √2/2.",
              "The angle between the vectors is π/4, or 45°."
            ],
            "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
            "steps": [
              "Compute u · v = 0 + 3 = 3.",
              "The magnitudes are √2 and 3, so cos θ = 3/(3√2) = √2/2.",
              "The angle between the vectors is π/4, or 45°."
            ],
            "id": "precalculus.7.3p1",
            "topic": [
              6,
              2
            ]
          },
          {
            "type": "choice",
            "prompt": "A boat moves east at 8 km/h relative to water flowing north at 6 km/h. What is its speed relative to land?",
            "options": [
              "2 km/h",
              "14 km/h",
              "48 km/h",
              "10 km/h"
            ],
            "answer": "10 km/h",
            "hint": "For u = ⟨a, b⟩ and v = ⟨c, d⟩, the dot product is ac + bd.",
            "steps": [
              "For u = ⟨a, b⟩ and v = ⟨c, d⟩, the dot product is ac + bd.",
              "Add perpendicular velocity components and take the magnitude √(8² + 6²)."
            ],
            "id": "precalculus.7.3p4",
            "topic": [
              6,
              2
            ]
          },
          {
            "type": "choice",
            "prompt": "Given A = 30°, a = 4 and b = 10, how many triangles are possible?",
            "options": [
              "0",
              "1",
              "2",
              "Infinitely many"
            ],
            "answer": "0",
            "hint": "Given two sides and an angle opposite one of them, the law of sines can produce two different triangles.",
            "steps": [
              "Given two sides and an angle opposite one of them, the law of sines can produce two different triangles.",
              "The required sin B is 10(0.5)/4 = 1.25, which exceeds 1."
            ],
            "id": "precalculus.7.4p0",
            "topic": [
              6,
              3
            ]
          },
          {
            "type": "order",
            "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Given A = 30°, a = 7 and b = 10, how many triangles fit?",
            "options": [
              "The law of sines gives sin B = 10(1/2)/7 = 5/7.",
              "The possible B values are about 45.6° and 134.4°.",
              "Adding 30° gives angle sums below 180° in both cases. Both triangles work."
            ],
            "answer": [
              "The law of sines gives sin B = 10(1/2)/7 = 5/7.",
              "The possible B values are about 45.6° and 134.4°.",
              "Adding 30° gives angle sums below 180° in both cases. Both triangles work."
            ],
            "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
            "steps": [
              "The law of sines gives sin B = 10(1/2)/7 = 5/7.",
              "The possible B values are about 45.6° and 134.4°.",
              "Adding 30° gives angle sums below 180° in both cases. Both triangles work."
            ],
            "id": "precalculus.7.4p1",
            "topic": [
              6,
              3
            ]
          },
          {
            "type": "numeric",
            "prompt": "Vectors are u = ⟨3, 5⟩ and v = ⟨2, 0⟩. Find u · v.",
            "answer": 6,
            "hint": "Take the dot product by multiplying corresponding components and adding. Scalar projection onto v divides by the length of v.",
            "steps": [
              "Take the dot product by multiplying corresponding components and adding. Scalar projection onto v divides by the length of v.",
              "The contributions are 3 × 2 and 5 × 0."
            ],
            "id": "precalculus.6.pextra0.0.0",
            "topic": [
              6,
              2
            ]
          },
          {
            "type": "numeric",
            "prompt": "Vectors are u = ⟨3, 5⟩ and v = ⟨2, 0⟩. Find the scalar projection of u onto v.",
            "answer": 3,
            "hint": "Take the dot product by multiplying corresponding components and adding. Scalar projection onto v divides by the length of v.",
            "steps": [
              "Take the dot product by multiplying corresponding components and adding. Scalar projection onto v divides by the length of v.",
              "Divide the dot product 6 by the length 2."
            ],
            "id": "precalculus.6.pextra0.0.1",
            "topic": [
              6,
              2
            ]
          },
          {
            "type": "numeric",
            "prompt": "Vectors are u = ⟨3, 5⟩ and v = ⟨2, 0⟩. Find the dot product of u with ⟨−2, 0⟩.",
            "answer": -6,
            "hint": "Take the dot product by multiplying corresponding components and adding. Scalar projection onto v divides by the length of v.",
            "steps": [
              "Take the dot product by multiplying corresponding components and adding. Scalar projection onto v divides by the length of v.",
              "Reversing the second vector reverses the sign of the dot product."
            ],
            "id": "precalculus.6.pextra0.0.2",
            "topic": [
              6,
              2
            ]
          },
          {
            "type": "numeric",
            "prompt": "Vectors are u = ⟨5, 7⟩ and v = ⟨2, 0⟩. Find u · v.",
            "answer": 10,
            "hint": "Take the dot product by multiplying corresponding components and adding. Scalar projection onto v divides by the length of v.",
            "steps": [
              "Take the dot product by multiplying corresponding components and adding. Scalar projection onto v divides by the length of v.",
              "The contributions are 5 × 2 and 7 × 0."
            ],
            "id": "precalculus.6.pextra0.1.0",
            "topic": [
              6,
              2
            ]
          },
          {
            "type": "numeric",
            "prompt": "Vectors are u = ⟨5, 7⟩ and v = ⟨2, 0⟩. Find the scalar projection of u onto v.",
            "answer": 5,
            "hint": "Take the dot product by multiplying corresponding components and adding. Scalar projection onto v divides by the length of v.",
            "steps": [
              "Take the dot product by multiplying corresponding components and adding. Scalar projection onto v divides by the length of v.",
              "Divide the dot product 10 by the length 2."
            ],
            "id": "precalculus.6.pextra0.1.1",
            "topic": [
              6,
              2
            ]
          },
          {
            "type": "numeric",
            "prompt": "Vectors are u = ⟨5, 7⟩ and v = ⟨2, 0⟩. Find the dot product of u with ⟨−2, 0⟩.",
            "answer": -10,
            "hint": "Take the dot product by multiplying corresponding components and adding. Scalar projection onto v divides by the length of v.",
            "steps": [
              "Take the dot product by multiplying corresponding components and adding. Scalar projection onto v divides by the length of v.",
              "Reversing the second vector reverses the sign of the dot product."
            ],
            "id": "precalculus.6.pextra0.1.2",
            "topic": [
              6,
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
            "prompt": "A triangle has A = 30°, a = 5 and B = 60°. Find b.",
            "options": [
              "5/√3",
              "10",
              "5√3",
              "5/2"
            ],
            "answer": "5√3",
            "hint": "The law of sines relates opposite side-angle pairs by a/sin A = b/sin B = c/sin C.",
            "steps": [
              "The law of sines relates opposite side-angle pairs by a/sin A = b/sin B = c/sin C.",
              "b = 5 sin(60°)/sin(30°) = 5√3."
            ],
            "id": "precalculus.7.1e0",
            "topic": [
              6,
              0
            ]
          },
          {
            "type": "order",
            "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Find the side opposite 60° when its adjacent sides have lengths 5 and 8.",
            "options": [
              "The known angle lies between the two given sides, so apply the law of cosines.",
              "Compute c² = 25 + 64 − 2(5)(8)(1/2) = 49.",
              "A side length is positive, giving c = 7."
            ],
            "answer": [
              "The known angle lies between the two given sides, so apply the law of cosines.",
              "Compute c² = 25 + 64 − 2(5)(8)(1/2) = 49.",
              "A side length is positive, giving c = 7."
            ],
            "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
            "steps": [
              "The known angle lies between the two given sides, so apply the law of cosines.",
              "Compute c² = 25 + 64 − 2(5)(8)(1/2) = 49.",
              "A side length is positive, giving c = 7."
            ],
            "id": "precalculus.7.1e1",
            "topic": [
              6,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "Two sides of lengths 6 and 10 include a 30° angle. What is the area?",
            "options": [
              "30",
              "60",
              "15",
              "15√3"
            ],
            "answer": "15",
            "hint": "The law of sines relates opposite side-angle pairs by a/sin A = b/sin B = c/sin C.",
            "steps": [
              "The law of sines relates opposite side-angle pairs by a/sin A = b/sin B = c/sin C.",
              "Area = (1/2)ab sin C = (1/2)(6)(10)(1/2) = 15."
            ],
            "id": "precalculus.7.1e2",
            "topic": [
              6,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "Which vector goes from (3, −2) to (−1, 4)?",
            "options": [
              "⟨4, −6⟩",
              "⟨−4, 6⟩",
              "⟨2, 2⟩",
              "⟨−2, 2⟩"
            ],
            "answer": "⟨−4, 6⟩",
            "hint": "The law of sines relates opposite side-angle pairs by a/sin A = b/sin B = c/sin C.",
            "steps": [
              "The law of sines relates opposite side-angle pairs by a/sin A = b/sin B = c/sin C.",
              "Subtract initial coordinates from terminal coordinates."
            ],
            "id": "precalculus.7.1e3",
            "topic": [
              6,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "What is the magnitude of ⟨5, −12⟩?",
            "options": [
              "7",
              "17",
              "13",
              "169"
            ],
            "answer": "13",
            "hint": "The law of sines relates opposite side-angle pairs by a/sin A = b/sin B = c/sin C.",
            "steps": [
              "The law of sines relates opposite side-angle pairs by a/sin A = b/sin B = c/sin C.",
              "The magnitude is √(25 + 144) = 13."
            ],
            "id": "precalculus.7.1e4",
            "topic": [
              6,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "Which is the unit vector in the direction of ⟨−3, 4⟩?",
            "options": [
              "⟨−3/5, 4/5⟩",
              "⟨−3/7, 4/7⟩",
              "⟨3/5, 4/5⟩",
              "⟨−4/5, 3/5⟩"
            ],
            "answer": "⟨−3/5, 4/5⟩",
            "hint": "A vector has magnitude and direction.",
            "steps": [
              "A vector has magnitude and direction.",
              "Divide each component by the vector's magnitude, 5."
            ],
            "id": "precalculus.7.2e0",
            "topic": [
              6,
              1
            ]
          },
          {
            "type": "order",
            "prompt": "Rebuild the worked solution in the sequence shown in your lesson. A hiker travels 6 km east, then 8 km north. Find the displacement and direction.",
            "options": [
              "Add ⟨6, 0⟩ and ⟨0, 8⟩ to get ⟨6, 8⟩.",
              "The magnitude is √(36 + 64) = 10 km.",
              "The direction is arctan(8/6) ≈ 53.1° north of east."
            ],
            "answer": [
              "Add ⟨6, 0⟩ and ⟨0, 8⟩ to get ⟨6, 8⟩.",
              "The magnitude is √(36 + 64) = 10 km.",
              "The direction is arctan(8/6) ≈ 53.1° north of east."
            ],
            "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
            "steps": [
              "Add ⟨6, 0⟩ and ⟨0, 8⟩ to get ⟨6, 8⟩.",
              "The magnitude is √(36 + 64) = 10 km.",
              "The direction is arctan(8/6) ≈ 53.1° north of east."
            ],
            "id": "precalculus.7.2e1",
            "topic": [
              6,
              1
            ]
          },
          {
            "type": "choice",
            "prompt": "Which vector is perpendicular to ⟨2, 3⟩?",
            "options": [
              "⟨−3, 2⟩",
              "⟨3, 2⟩",
              "⟨4, 6⟩",
              "⟨−2, −3⟩"
            ],
            "answer": "⟨−3, 2⟩",
            "hint": "A vector has magnitude and direction.",
            "steps": [
              "A vector has magnitude and direction.",
              "The dot product is 2(−3) + 3(2) = 0."
            ],
            "id": "precalculus.7.2e4",
            "topic": [
              6,
              1
            ]
          },
          {
            "type": "choice",
            "prompt": "What is the scalar projection of ⟨3, 4⟩ on ⟨2, 0⟩?",
            "options": [
              "2",
              "3",
              "4",
              "6"
            ],
            "answer": "3",
            "hint": "For u = ⟨a, b⟩ and v = ⟨c, d⟩, the dot product is ac + bd.",
            "steps": [
              "For u = ⟨a, b⟩ and v = ⟨c, d⟩, the dot product is ac + bd.",
              "Divide the dot product 6 by the second vector's magnitude 2."
            ],
            "id": "precalculus.7.3e0",
            "topic": [
              6,
              2
            ]
          },
          {
            "type": "order",
            "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Find the angle between u = ⟨1, 1⟩ and v = ⟨0, 3⟩.",
            "options": [
              "Compute u · v = 0 + 3 = 3.",
              "The magnitudes are √2 and 3, so cos θ = 3/(3√2) = √2/2.",
              "The angle between the vectors is π/4, or 45°."
            ],
            "answer": [
              "Compute u · v = 0 + 3 = 3.",
              "The magnitudes are √2 and 3, so cos θ = 3/(3√2) = √2/2.",
              "The angle between the vectors is π/4, or 45°."
            ],
            "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
            "steps": [
              "Compute u · v = 0 + 3 = 3.",
              "The magnitudes are √2 and 3, so cos θ = 3/(3√2) = √2/2.",
              "The angle between the vectors is π/4, or 45°."
            ],
            "id": "precalculus.7.3e1",
            "topic": [
              6,
              2
            ]
          },
          {
            "type": "choice",
            "prompt": "A boat moves east at 8 km/h relative to water flowing north at 6 km/h. What is its speed relative to land?",
            "options": [
              "2 km/h",
              "14 km/h",
              "48 km/h",
              "10 km/h"
            ],
            "answer": "10 km/h",
            "hint": "For u = ⟨a, b⟩ and v = ⟨c, d⟩, the dot product is ac + bd.",
            "steps": [
              "For u = ⟨a, b⟩ and v = ⟨c, d⟩, the dot product is ac + bd.",
              "Add perpendicular velocity components and take the magnitude √(8² + 6²)."
            ],
            "id": "precalculus.7.3e4",
            "topic": [
              6,
              2
            ]
          },
          {
            "type": "choice",
            "prompt": "Given A = 30°, a = 4 and b = 10, how many triangles are possible?",
            "options": [
              "0",
              "1",
              "2",
              "Infinitely many"
            ],
            "answer": "0",
            "hint": "Given two sides and an angle opposite one of them, the law of sines can produce two different triangles.",
            "steps": [
              "Given two sides and an angle opposite one of them, the law of sines can produce two different triangles.",
              "The required sin B is 10(0.5)/4 = 1.25, which exceeds 1."
            ],
            "id": "precalculus.7.4e0",
            "topic": [
              6,
              3
            ]
          },
          {
            "type": "order",
            "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Given A = 30°, a = 7 and b = 10, how many triangles fit?",
            "options": [
              "The law of sines gives sin B = 10(1/2)/7 = 5/7.",
              "The possible B values are about 45.6° and 134.4°.",
              "Adding 30° gives angle sums below 180° in both cases. Both triangles work."
            ],
            "answer": [
              "The law of sines gives sin B = 10(1/2)/7 = 5/7.",
              "The possible B values are about 45.6° and 134.4°.",
              "Adding 30° gives angle sums below 180° in both cases. Both triangles work."
            ],
            "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
            "steps": [
              "The law of sines gives sin B = 10(1/2)/7 = 5/7.",
              "The possible B values are about 45.6° and 134.4°.",
              "Adding 30° gives angle sums below 180° in both cases. Both triangles work."
            ],
            "id": "precalculus.7.4e1",
            "topic": [
              6,
              3
            ]
          },
          {
            "type": "choice",
            "prompt": "A triangle has A = 30°, a = 5 and B = 60°. Find b.",
            "options": [
              "5/√3",
              "10",
              "5√3",
              "5/2"
            ],
            "answer": "5√3",
            "hint": "The law of sines relates opposite side-angle pairs by a/sin A = b/sin B = c/sin C.",
            "steps": [
              "The law of sines relates opposite side-angle pairs by a/sin A = b/sin B = c/sin C.",
              "b = 5 sin(60°)/sin(30°) = 5√3."
            ],
            "id": "precalculus.6.er0.0",
            "topic": [
              6,
              0
            ]
          },
          {
            "type": "order",
            "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Find the side opposite 60° when its adjacent sides have lengths 5 and 8.",
            "options": [
              "The known angle lies between the two given sides, so apply the law of cosines.",
              "Compute c² = 25 + 64 − 2(5)(8)(1/2) = 49.",
              "A side length is positive, giving c = 7."
            ],
            "answer": [
              "The known angle lies between the two given sides, so apply the law of cosines.",
              "Compute c² = 25 + 64 − 2(5)(8)(1/2) = 49.",
              "A side length is positive, giving c = 7."
            ],
            "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
            "steps": [
              "The known angle lies between the two given sides, so apply the law of cosines.",
              "Compute c² = 25 + 64 − 2(5)(8)(1/2) = 49.",
              "A side length is positive, giving c = 7."
            ],
            "id": "precalculus.6.er0.1",
            "topic": [
              6,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "Two sides of lengths 6 and 10 include a 30° angle. What is the area?",
            "options": [
              "30",
              "60",
              "15",
              "15√3"
            ],
            "answer": "15",
            "hint": "The law of sines relates opposite side-angle pairs by a/sin A = b/sin B = c/sin C.",
            "steps": [
              "The law of sines relates opposite side-angle pairs by a/sin A = b/sin B = c/sin C.",
              "Area = (1/2)ab sin C = (1/2)(6)(10)(1/2) = 15."
            ],
            "id": "precalculus.6.er0.2",
            "topic": [
              6,
              0
            ]
          },
          {
            "type": "numeric",
            "prompt": "Vectors are u = ⟨7, 9⟩ and v = ⟨2, 0⟩. Find u · v.",
            "answer": 14,
            "hint": "Take the dot product by multiplying corresponding components and adding. Scalar projection onto v divides by the length of v.",
            "steps": [
              "Take the dot product by multiplying corresponding components and adding. Scalar projection onto v divides by the length of v.",
              "The contributions are 7 × 2 and 9 × 0."
            ],
            "id": "precalculus.6.eextra0.0.0",
            "topic": [
              6,
              2
            ]
          },
          {
            "type": "numeric",
            "prompt": "Vectors are u = ⟨7, 9⟩ and v = ⟨2, 0⟩. Find the scalar projection of u onto v.",
            "answer": 7,
            "hint": "Take the dot product by multiplying corresponding components and adding. Scalar projection onto v divides by the length of v.",
            "steps": [
              "Take the dot product by multiplying corresponding components and adding. Scalar projection onto v divides by the length of v.",
              "Divide the dot product 14 by the length 2."
            ],
            "id": "precalculus.6.eextra0.0.1",
            "topic": [
              6,
              2
            ]
          },
          {
            "type": "numeric",
            "prompt": "Vectors are u = ⟨7, 9⟩ and v = ⟨2, 0⟩. Find the dot product of u with ⟨−2, 0⟩.",
            "answer": -14,
            "hint": "Take the dot product by multiplying corresponding components and adding. Scalar projection onto v divides by the length of v.",
            "steps": [
              "Take the dot product by multiplying corresponding components and adding. Scalar projection onto v divides by the length of v.",
              "Reversing the second vector reverses the sign of the dot product."
            ],
            "id": "precalculus.6.eextra0.0.2",
            "topic": [
              6,
              2
            ]
          },
          {
            "type": "numeric",
            "prompt": "Vectors are u = ⟨9, 11⟩ and v = ⟨2, 0⟩. Find u · v.",
            "answer": 18,
            "hint": "Take the dot product by multiplying corresponding components and adding. Scalar projection onto v divides by the length of v.",
            "steps": [
              "Take the dot product by multiplying corresponding components and adding. Scalar projection onto v divides by the length of v.",
              "The contributions are 9 × 2 and 11 × 0."
            ],
            "id": "precalculus.6.eextra0.1.0",
            "topic": [
              6,
              2
            ]
          },
          {
            "type": "numeric",
            "prompt": "Vectors are u = ⟨9, 11⟩ and v = ⟨2, 0⟩. Find the scalar projection of u onto v.",
            "answer": 9,
            "hint": "Take the dot product by multiplying corresponding components and adding. Scalar projection onto v divides by the length of v.",
            "steps": [
              "Take the dot product by multiplying corresponding components and adding. Scalar projection onto v divides by the length of v.",
              "Divide the dot product 18 by the length 2."
            ],
            "id": "precalculus.6.eextra0.1.1",
            "topic": [
              6,
              2
            ]
          },
          {
            "type": "numeric",
            "prompt": "Vectors are u = ⟨9, 11⟩ and v = ⟨2, 0⟩. Find the dot product of u with ⟨−2, 0⟩.",
            "answer": -18,
            "hint": "Take the dot product by multiplying corresponding components and adding. Scalar projection onto v divides by the length of v.",
            "steps": [
              "Take the dot product by multiplying corresponding components and adding. Scalar projection onto v divides by the length of v.",
              "Reversing the second vector reverses the sign of the dot product."
            ],
            "id": "precalculus.6.eextra0.1.2",
            "topic": [
              6,
              2
            ]
          }
        ]
      }
    },
    {
      "title": "Conic sections",
      "summary": "Identify the geometry hidden in quadratic equations and convert between standard and expanded forms.",
      "lessons": [
        {
          "title": "Use the focus and directrix of a parabola",
          "body": "A parabola is the set of points equidistant from a fixed focus and a directrix line. In (x − h)² = 4p(y − k), the vertex is (h, k), the focus is (h, k + p), and the directrix is y = k − p. A negative p makes the parabola open downward. Interchange the roles of x and y for a horizontal axis.",
          "example": "Find the focus and directrix of (x + 2)² = −12(y − 1).",
          "steps": [
            "Read the vertex as (−2, 1) and match 4p = −12, giving p = −3.",
            "Move vertically by p from the vertex to get the focus (−2, −2).",
            "The directrix lies the same distance on the other side, at y = 4."
          ],
          "activity": {
            "kind": "match",
            "title": "Match the results",
            "prompt": "Match each prompt with its correct result.",
            "pairs": [
              {
                "label": "What is the focus of y² = 8x?",
                "answer": "(2, 0)"
              },
              {
                "label": "What is the vertex of (y − 2)² = 16(x + 3)?",
                "answer": "(−3, 2)"
              },
              {
                "label": "For x²/25 + y²/16 = 1, what is the eccentricity c/a?",
                "answer": "3/5"
              }
            ],
            "hint": "A parabola is the set of points equidistant from a fixed focus and a directrix line.",
            "solution": "Read the worked example again to check the method."
          },
          "questions": [
            {
              "type": "choice",
              "prompt": "What is the focus of y² = 8x?",
              "options": [
                "(0, 2)",
                "(8, 0)",
                "(2, 0)",
                "(0, 8)"
              ],
              "answer": "(2, 0)",
              "hint": "A parabola is the set of points equidistant from a fixed focus and a directrix line.",
              "steps": [
                "A parabola is the set of points equidistant from a fixed focus and a directrix line.",
                "Compare with y² = 4px, obtaining p = 2 along the positive x-axis."
              ],
              "id": "precalculus.8.1q0",
              "topic": [
                7,
                0
              ]
            },
            {
              "type": "order",
              "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Find the focus and directrix of (x + 2)² = −12(y − 1).",
              "options": [
                "Read the vertex as (−2, 1) and match 4p = −12, giving p = −3.",
                "Move vertically by p from the vertex to get the focus (−2, −2).",
                "The directrix lies the same distance on the other side, at y = 4."
              ],
              "answer": [
                "Read the vertex as (−2, 1) and match 4p = −12, giving p = −3.",
                "Move vertically by p from the vertex to get the focus (−2, −2).",
                "The directrix lies the same distance on the other side, at y = 4."
              ],
              "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
              "steps": [
                "Read the vertex as (−2, 1) and match 4p = −12, giving p = −3.",
                "Move vertically by p from the vertex to get the focus (−2, −2).",
                "The directrix lies the same distance on the other side, at y = 4."
              ],
              "id": "precalculus.8.1q1",
              "topic": [
                7,
                0
              ]
            },
            {
              "type": "choice",
              "prompt": "What is the vertex of (y − 2)² = 16(x + 3)?",
              "options": [
                "(3, 2)",
                "(−3, 2)",
                "(2, −3)",
                "(−3, −2)"
              ],
              "answer": "(−3, 2)",
              "hint": "A parabola is the set of points equidistant from a fixed focus and a directrix line.",
              "steps": [
                "A parabola is the set of points equidistant from a fixed focus and a directrix line.",
                "Read the translated origin from x + 3 and y − 2."
              ],
              "id": "precalculus.8.1q2",
              "topic": [
                7,
                0
              ]
            },
            {
              "type": "choice",
              "prompt": "For x²/25 + y²/16 = 1, what is the eccentricity c/a?",
              "options": [
                "3/5",
                "4/5",
                "5/3",
                "9/25"
              ],
              "answer": "3/5",
              "hint": "A parabola is the set of points equidistant from a fixed focus and a directrix line.",
              "steps": [
                "A parabola is the set of points equidistant from a fixed focus and a directrix line.",
                "c = √(25 − 16) = 3 and a = 5."
              ],
              "id": "precalculus.8.1q3",
              "topic": [
                7,
                0
              ]
            },
            {
              "type": "choice",
              "prompt": "What are the asymptotes of x²/9 − y²/25 = 1?",
              "options": [
                "y = ±3x/5",
                "x = ±3",
                "y = ±5x/3",
                "y = ±15x"
              ],
              "answer": "y = ±5x/3",
              "hint": "A parabola is the set of points equidistant from a fixed focus and a directrix line.",
              "steps": [
                "A parabola is the set of points equidistant from a fixed focus and a directrix line.",
                "The slope magnitudes are b/a = 5/3."
              ],
              "id": "precalculus.8.1q4",
              "topic": [
                7,
                0
              ]
            }
          ],
          "mathWise": {
            "id": "Q8BbZxkZSSA",
            "title": "Circles and parabolas"
          }
        },
        {
          "title": "Locate an ellipse's foci",
          "body": "An ellipse has a constant sum of distances to two foci. In standard form, the larger denominator is a² and the smaller is b². Its foci lie along the major axis, c units from the center, where c² = a² − b². When the denominators match, the curve is a circle.",
          "example": "Find the foci of (x − 1)²/9 + (y + 2)²/25 = 1.",
          "steps": [
            "The center is (1, −2). The larger denominator belongs to y, so the major axis is vertical.",
            "Compute c = √(25 − 9) = 4.",
            "The foci are (1, −6) and (1, 2)."
          ],
          "activity": {
            "kind": "match",
            "title": "Match the results",
            "prompt": "Match each prompt with its correct result.",
            "pairs": [
              {
                "label": "What is the major-axis length of x²/49 + y²/16 = 1?",
                "answer": "14"
              },
              {
                "label": "What is the vertex of (y − 2)² = 16(x + 3)?",
                "answer": "(−3, 2)"
              },
              {
                "label": "For x²/25 + y²/16 = 1, what is the eccentricity c/a?",
                "answer": "3/5"
              }
            ],
            "hint": "An ellipse has a constant sum of distances to two foci.",
            "solution": "Read the worked example again to check the method."
          },
          "questions": [
            {
              "type": "choice",
              "prompt": "What is the major-axis length of x²/49 + y²/16 = 1?",
              "options": [
                "7",
                "14",
                "16",
                "49"
              ],
              "answer": "14",
              "hint": "An ellipse has a constant sum of distances to two foci.",
              "steps": [
                "An ellipse has a constant sum of distances to two foci.",
                "The semi-major axis is √49 = 7. Double it to get 14."
              ],
              "id": "precalculus.8.2q0",
              "topic": [
                7,
                1
              ]
            },
            {
              "type": "order",
              "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Find the foci of (x − 1)²/9 + (y + 2)²/25 = 1.",
              "options": [
                "The center is (1, −2). The larger denominator belongs to y, so the major axis is vertical.",
                "Compute c = √(25 − 9) = 4.",
                "The foci are (1, −6) and (1, 2)."
              ],
              "answer": [
                "The center is (1, −2). The larger denominator belongs to y, so the major axis is vertical.",
                "Compute c = √(25 − 9) = 4.",
                "The foci are (1, −6) and (1, 2)."
              ],
              "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
              "steps": [
                "The center is (1, −2). The larger denominator belongs to y, so the major axis is vertical.",
                "Compute c = √(25 − 9) = 4.",
                "The foci are (1, −6) and (1, 2)."
              ],
              "id": "precalculus.8.2q1",
              "topic": [
                7,
                1
              ]
            },
            {
              "type": "choice",
              "prompt": "For x²/25 + y²/16 = 1, what is the eccentricity c/a?",
              "options": [
                "3/5",
                "4/5",
                "5/3",
                "9/25"
              ],
              "answer": "3/5",
              "hint": "An ellipse has a constant sum of distances to two foci.",
              "steps": [
                "An ellipse has a constant sum of distances to two foci.",
                "c = √(25 − 16) = 3 and a = 5."
              ],
              "id": "precalculus.8.2q2",
              "topic": [
                7,
                1
              ]
            },
            {
              "type": "choice",
              "prompt": "What are the asymptotes of x²/9 − y²/25 = 1?",
              "options": [
                "y = ±3x/5",
                "x = ±3",
                "y = ±5x/3",
                "y = ±15x"
              ],
              "answer": "y = ±5x/3",
              "hint": "An ellipse has a constant sum of distances to two foci.",
              "steps": [
                "An ellipse has a constant sum of distances to two foci.",
                "The slope magnitudes are b/a = 5/3."
              ],
              "id": "precalculus.8.2q3",
              "topic": [
                7,
                1
              ]
            },
            {
              "type": "choice",
              "prompt": "What is the directrix of x² = 12y?",
              "options": [
                "x = −3",
                "y = 3",
                "y = −12",
                "y = −3"
              ],
              "answer": "y = −3",
              "hint": "An ellipse has a constant sum of distances to two foci.",
              "steps": [
                "An ellipse has a constant sum of distances to two foci.",
                "p = 12/4 = 3. The directrix is 3 units below the vertex."
              ],
              "id": "precalculus.8.2q4",
              "topic": [
                7,
                1
              ]
            }
          ],
          "mathWise": {
            "id": "Q8BbZxkZSSA",
            "title": "Ellipses and focal distance"
          }
        },
        {
          "title": "Sketch a hyperbola",
          "body": "A hyperbola has a constant absolute difference of distances to its foci. For (x − h)²/a² − (y − k)²/b² = 1, the branches open horizontally. The vertices are a units left and right of the center, c² = a² + b² gives the focal distance, and the asymptote slopes are ±b/a. A positive y term gives a vertical transverse axis.",
          "example": "Sketch the main features of x²/16 − y²/9 = 1.",
          "steps": [
            "The center is (0, 0), a = 4 and b = 3. Vertices are (±4, 0).",
            "From c² = 16 + 9, the foci are at (±5, 0).",
            "Draw the lines y = ±3x/4. Each branch starts at a vertex and approaches the lines."
          ],
          "activity": {
            "kind": "match",
            "title": "Match the results",
            "prompt": "Match each prompt with its correct result.",
            "pairs": [
              {
                "label": "Which conic has equation y²/4 − x²/9 = 1?",
                "answer": "Vertical hyperbola"
              },
              {
                "label": "What is the vertex of (y − 2)² = 16(x + 3)?",
                "answer": "(−3, 2)"
              },
              {
                "label": "For x²/25 + y²/16 = 1, what is the eccentricity c/a?",
                "answer": "3/5"
              }
            ],
            "hint": "A hyperbola has a constant absolute difference of distances to its foci.",
            "solution": "Read the worked example again to check the method."
          },
          "questions": [
            {
              "type": "choice",
              "prompt": "Which conic has equation y²/4 − x²/9 = 1?",
              "options": [
                "Horizontal ellipse",
                "Horizontal hyperbola",
                "Vertical hyperbola",
                "Parabola"
              ],
              "answer": "Vertical hyperbola",
              "hint": "A hyperbola has a constant absolute difference of distances to its foci.",
              "steps": [
                "A hyperbola has a constant absolute difference of distances to its foci.",
                "The squared terms have opposite signs and the positive term is y²."
              ],
              "id": "precalculus.8.3q0",
              "topic": [
                7,
                2
              ]
            },
            {
              "type": "order",
              "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Sketch the main features of x²/16 − y²/9 = 1.",
              "options": [
                "The center is (0, 0), a = 4 and b = 3. Vertices are (±4, 0).",
                "From c² = 16 + 9, the foci are at (±5, 0).",
                "Draw the lines y = ±3x/4. Each branch starts at a vertex and approaches the lines."
              ],
              "answer": [
                "The center is (0, 0), a = 4 and b = 3. Vertices are (±4, 0).",
                "From c² = 16 + 9, the foci are at (±5, 0).",
                "Draw the lines y = ±3x/4. Each branch starts at a vertex and approaches the lines."
              ],
              "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
              "steps": [
                "The center is (0, 0), a = 4 and b = 3. Vertices are (±4, 0).",
                "From c² = 16 + 9, the foci are at (±5, 0).",
                "Draw the lines y = ±3x/4. Each branch starts at a vertex and approaches the lines."
              ],
              "id": "precalculus.8.3q1",
              "topic": [
                7,
                2
              ]
            },
            {
              "type": "choice",
              "prompt": "What are the asymptotes of x²/9 − y²/25 = 1?",
              "options": [
                "y = ±3x/5",
                "x = ±3",
                "y = ±5x/3",
                "y = ±15x"
              ],
              "answer": "y = ±5x/3",
              "hint": "A hyperbola has a constant absolute difference of distances to its foci.",
              "steps": [
                "A hyperbola has a constant absolute difference of distances to its foci.",
                "The slope magnitudes are b/a = 5/3."
              ],
              "id": "precalculus.8.3q2",
              "topic": [
                7,
                2
              ]
            },
            {
              "type": "choice",
              "prompt": "What is the directrix of x² = 12y?",
              "options": [
                "x = −3",
                "y = 3",
                "y = −12",
                "y = −3"
              ],
              "answer": "y = −3",
              "hint": "A hyperbola has a constant absolute difference of distances to its foci.",
              "steps": [
                "A hyperbola has a constant absolute difference of distances to its foci.",
                "p = 12/4 = 3. The directrix is 3 units below the vertex."
              ],
              "id": "precalculus.8.3q3",
              "topic": [
                7,
                2
              ]
            },
            {
              "type": "choice",
              "prompt": "Find the center of x² + 4y² + 4x − 24y + 24 = 0.",
              "options": [
                "(2, −3)",
                "(−2, 3)",
                "(−4, 6)",
                "(−2, 6)"
              ],
              "answer": "(−2, 3)",
              "hint": "A hyperbola has a constant absolute difference of distances to its foci.",
              "steps": [
                "A hyperbola has a constant absolute difference of distances to its foci.",
                "Completing the squares produces terms (x + 2)² and 4(y − 3)²."
              ],
              "id": "precalculus.8.3q4",
              "topic": [
                7,
                2
              ]
            }
          ],
          "mathWise": {
            "id": "Q8BbZxkZSSA",
            "title": "Hyperbolas and asymptotes"
          }
        },
        {
          "title": "Recover standard form",
          "body": "Complete the square in each variable to identify the center and scale of a conic. First group like variables and factor the squared-term coefficient from each group. Adding a number inside a scaled group changes the entire side by that number times the coefficient.",
          "example": "Convert x² + 4y² − 6x + 8y − 3 = 0 to standard form.",
          "steps": [
            "Group to get (x² − 6x) + 4(y² + 2y) = 3.",
            "Complete both squares by adding 9 + 4(1) to both sides. This gives (x − 3)² + 4(y + 1)² = 16.",
            "Divide by 16 to obtain (x − 3)²/16 + (y + 1)²/4 = 1."
          ],
          "activity": {
            "kind": "match",
            "title": "Match the results",
            "prompt": "Match each prompt with its correct result.",
            "pairs": [
              {
                "label": "Find the radius of x² + y² − 8x + 2y + 8 = 0.",
                "answer": "3"
              },
              {
                "label": "What is the vertex of (y − 2)² = 16(x + 3)?",
                "answer": "(−3, 2)"
              },
              {
                "label": "For x²/25 + y²/16 = 1, what is the eccentricity c/a?",
                "answer": "3/5"
              }
            ],
            "hint": "Complete the square in each variable to identify the center and scale of a conic.",
            "solution": "Read the worked example again to check the method."
          },
          "questions": [
            {
              "type": "choice",
              "prompt": "Find the radius of x² + y² − 8x + 2y + 8 = 0.",
              "options": [
                "9",
                "4",
                "3",
                "√17"
              ],
              "answer": "3",
              "hint": "Complete the square in each variable to identify the center and scale of a conic.",
              "steps": [
                "Complete the square in each variable to identify the center and scale of a conic.",
                "Completing squares gives (x − 4)² + (y + 1)² = 9."
              ],
              "id": "precalculus.8.4q0",
              "topic": [
                7,
                3
              ]
            },
            {
              "type": "order",
              "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Convert x² + 4y² − 6x + 8y − 3 = 0 to standard form.",
              "options": [
                "Group to get (x² − 6x) + 4(y² + 2y) = 3.",
                "Complete both squares by adding 9 + 4(1) to both sides. This gives (x − 3)² + 4(y + 1)² = 16.",
                "Divide by 16 to obtain (x − 3)²/16 + (y + 1)²/4 = 1."
              ],
              "answer": [
                "Group to get (x² − 6x) + 4(y² + 2y) = 3.",
                "Complete both squares by adding 9 + 4(1) to both sides. This gives (x − 3)² + 4(y + 1)² = 16.",
                "Divide by 16 to obtain (x − 3)²/16 + (y + 1)²/4 = 1."
              ],
              "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
              "steps": [
                "Group to get (x² − 6x) + 4(y² + 2y) = 3.",
                "Complete both squares by adding 9 + 4(1) to both sides. This gives (x − 3)² + 4(y + 1)² = 16.",
                "Divide by 16 to obtain (x − 3)²/16 + (y + 1)²/4 = 1."
              ],
              "id": "precalculus.8.4q1",
              "topic": [
                7,
                3
              ]
            },
            {
              "type": "choice",
              "prompt": "What is the directrix of x² = 12y?",
              "options": [
                "x = −3",
                "y = 3",
                "y = −12",
                "y = −3"
              ],
              "answer": "y = −3",
              "hint": "Complete the square in each variable to identify the center and scale of a conic.",
              "steps": [
                "Complete the square in each variable to identify the center and scale of a conic.",
                "p = 12/4 = 3. The directrix is 3 units below the vertex."
              ],
              "id": "precalculus.8.4q2",
              "topic": [
                7,
                3
              ]
            },
            {
              "type": "choice",
              "prompt": "Find the center of x² + 4y² + 4x − 24y + 24 = 0.",
              "options": [
                "(2, −3)",
                "(−2, 3)",
                "(−4, 6)",
                "(−2, 6)"
              ],
              "answer": "(−2, 3)",
              "hint": "Complete the square in each variable to identify the center and scale of a conic.",
              "steps": [
                "Complete the square in each variable to identify the center and scale of a conic.",
                "Completing the squares produces terms (x + 2)² and 4(y − 3)²."
              ],
              "id": "precalculus.8.4q3",
              "topic": [
                7,
                3
              ]
            },
            {
              "type": "choice",
              "prompt": "What is the vertex of (y − 2)² = 16(x + 3)?",
              "options": [
                "(3, 2)",
                "(−3, 2)",
                "(2, −3)",
                "(−3, −2)"
              ],
              "answer": "(−3, 2)",
              "hint": "Complete the square in each variable to identify the center and scale of a conic.",
              "steps": [
                "Complete the square in each variable to identify the center and scale of a conic.",
                "Read the translated origin from x + 3 and y − 2."
              ],
              "id": "precalculus.8.4q4",
              "topic": [
                7,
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
            "prompt": "What is the focus of y² = 8x?",
            "options": [
              "(0, 2)",
              "(8, 0)",
              "(2, 0)",
              "(0, 8)"
            ],
            "answer": "(2, 0)",
            "hint": "A parabola is the set of points equidistant from a fixed focus and a directrix line.",
            "steps": [
              "A parabola is the set of points equidistant from a fixed focus and a directrix line.",
              "Compare with y² = 4px, obtaining p = 2 along the positive x-axis."
            ],
            "id": "precalculus.8.1p0",
            "topic": [
              7,
              0
            ]
          },
          {
            "type": "order",
            "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Find the focus and directrix of (x + 2)² = −12(y − 1).",
            "options": [
              "Read the vertex as (−2, 1) and match 4p = −12, giving p = −3.",
              "Move vertically by p from the vertex to get the focus (−2, −2).",
              "The directrix lies the same distance on the other side, at y = 4."
            ],
            "answer": [
              "Read the vertex as (−2, 1) and match 4p = −12, giving p = −3.",
              "Move vertically by p from the vertex to get the focus (−2, −2).",
              "The directrix lies the same distance on the other side, at y = 4."
            ],
            "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
            "steps": [
              "Read the vertex as (−2, 1) and match 4p = −12, giving p = −3.",
              "Move vertically by p from the vertex to get the focus (−2, −2).",
              "The directrix lies the same distance on the other side, at y = 4."
            ],
            "id": "precalculus.8.1p1",
            "topic": [
              7,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "What is the vertex of (y − 2)² = 16(x + 3)?",
            "options": [
              "(3, 2)",
              "(−3, 2)",
              "(2, −3)",
              "(−3, −2)"
            ],
            "answer": "(−3, 2)",
            "hint": "A parabola is the set of points equidistant from a fixed focus and a directrix line.",
            "steps": [
              "A parabola is the set of points equidistant from a fixed focus and a directrix line.",
              "Read the translated origin from x + 3 and y − 2."
            ],
            "id": "precalculus.8.1p2",
            "topic": [
              7,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "For x²/25 + y²/16 = 1, what is the eccentricity c/a?",
            "options": [
              "3/5",
              "4/5",
              "5/3",
              "9/25"
            ],
            "answer": "3/5",
            "hint": "A parabola is the set of points equidistant from a fixed focus and a directrix line.",
            "steps": [
              "A parabola is the set of points equidistant from a fixed focus and a directrix line.",
              "c = √(25 − 16) = 3 and a = 5."
            ],
            "id": "precalculus.8.1p3",
            "topic": [
              7,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "What are the asymptotes of x²/9 − y²/25 = 1?",
            "options": [
              "y = ±3x/5",
              "x = ±3",
              "y = ±5x/3",
              "y = ±15x"
            ],
            "answer": "y = ±5x/3",
            "hint": "A parabola is the set of points equidistant from a fixed focus and a directrix line.",
            "steps": [
              "A parabola is the set of points equidistant from a fixed focus and a directrix line.",
              "The slope magnitudes are b/a = 5/3."
            ],
            "id": "precalculus.8.1p4",
            "topic": [
              7,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "What is the major-axis length of x²/49 + y²/16 = 1?",
            "options": [
              "7",
              "14",
              "16",
              "49"
            ],
            "answer": "14",
            "hint": "An ellipse has a constant sum of distances to two foci.",
            "steps": [
              "An ellipse has a constant sum of distances to two foci.",
              "The semi-major axis is √49 = 7. Double it to get 14."
            ],
            "id": "precalculus.8.2p0",
            "topic": [
              7,
              1
            ]
          },
          {
            "type": "order",
            "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Find the foci of (x − 1)²/9 + (y + 2)²/25 = 1.",
            "options": [
              "The center is (1, −2). The larger denominator belongs to y, so the major axis is vertical.",
              "Compute c = √(25 − 9) = 4.",
              "The foci are (1, −6) and (1, 2)."
            ],
            "answer": [
              "The center is (1, −2). The larger denominator belongs to y, so the major axis is vertical.",
              "Compute c = √(25 − 9) = 4.",
              "The foci are (1, −6) and (1, 2)."
            ],
            "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
            "steps": [
              "The center is (1, −2). The larger denominator belongs to y, so the major axis is vertical.",
              "Compute c = √(25 − 9) = 4.",
              "The foci are (1, −6) and (1, 2)."
            ],
            "id": "precalculus.8.2p1",
            "topic": [
              7,
              1
            ]
          },
          {
            "type": "choice",
            "prompt": "What is the directrix of x² = 12y?",
            "options": [
              "x = −3",
              "y = 3",
              "y = −12",
              "y = −3"
            ],
            "answer": "y = −3",
            "hint": "An ellipse has a constant sum of distances to two foci.",
            "steps": [
              "An ellipse has a constant sum of distances to two foci.",
              "p = 12/4 = 3. The directrix is 3 units below the vertex."
            ],
            "id": "precalculus.8.2p4",
            "topic": [
              7,
              1
            ]
          },
          {
            "type": "choice",
            "prompt": "Which conic has equation y²/4 − x²/9 = 1?",
            "options": [
              "Horizontal ellipse",
              "Horizontal hyperbola",
              "Vertical hyperbola",
              "Parabola"
            ],
            "answer": "Vertical hyperbola",
            "hint": "A hyperbola has a constant absolute difference of distances to its foci.",
            "steps": [
              "A hyperbola has a constant absolute difference of distances to its foci.",
              "The squared terms have opposite signs and the positive term is y²."
            ],
            "id": "precalculus.8.3p0",
            "topic": [
              7,
              2
            ]
          },
          {
            "type": "order",
            "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Sketch the main features of x²/16 − y²/9 = 1.",
            "options": [
              "The center is (0, 0), a = 4 and b = 3. Vertices are (±4, 0).",
              "From c² = 16 + 9, the foci are at (±5, 0).",
              "Draw the lines y = ±3x/4. Each branch starts at a vertex and approaches the lines."
            ],
            "answer": [
              "The center is (0, 0), a = 4 and b = 3. Vertices are (±4, 0).",
              "From c² = 16 + 9, the foci are at (±5, 0).",
              "Draw the lines y = ±3x/4. Each branch starts at a vertex and approaches the lines."
            ],
            "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
            "steps": [
              "The center is (0, 0), a = 4 and b = 3. Vertices are (±4, 0).",
              "From c² = 16 + 9, the foci are at (±5, 0).",
              "Draw the lines y = ±3x/4. Each branch starts at a vertex and approaches the lines."
            ],
            "id": "precalculus.8.3p1",
            "topic": [
              7,
              2
            ]
          },
          {
            "type": "choice",
            "prompt": "Find the center of x² + 4y² + 4x − 24y + 24 = 0.",
            "options": [
              "(2, −3)",
              "(−2, 3)",
              "(−4, 6)",
              "(−2, 6)"
            ],
            "answer": "(−2, 3)",
            "hint": "A hyperbola has a constant absolute difference of distances to its foci.",
            "steps": [
              "A hyperbola has a constant absolute difference of distances to its foci.",
              "Completing the squares produces terms (x + 2)² and 4(y − 3)²."
            ],
            "id": "precalculus.8.3p4",
            "topic": [
              7,
              2
            ]
          },
          {
            "type": "choice",
            "prompt": "Find the radius of x² + y² − 8x + 2y + 8 = 0.",
            "options": [
              "9",
              "4",
              "3",
              "√17"
            ],
            "answer": "3",
            "hint": "Complete the square in each variable to identify the center and scale of a conic.",
            "steps": [
              "Complete the square in each variable to identify the center and scale of a conic.",
              "Completing squares gives (x − 4)² + (y + 1)² = 9."
            ],
            "id": "precalculus.8.4p0",
            "topic": [
              7,
              3
            ]
          },
          {
            "type": "order",
            "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Convert x² + 4y² − 6x + 8y − 3 = 0 to standard form.",
            "options": [
              "Group to get (x² − 6x) + 4(y² + 2y) = 3.",
              "Complete both squares by adding 9 + 4(1) to both sides. This gives (x − 3)² + 4(y + 1)² = 16.",
              "Divide by 16 to obtain (x − 3)²/16 + (y + 1)²/4 = 1."
            ],
            "answer": [
              "Group to get (x² − 6x) + 4(y² + 2y) = 3.",
              "Complete both squares by adding 9 + 4(1) to both sides. This gives (x − 3)² + 4(y + 1)² = 16.",
              "Divide by 16 to obtain (x − 3)²/16 + (y + 1)²/4 = 1."
            ],
            "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
            "steps": [
              "Group to get (x² − 6x) + 4(y² + 2y) = 3.",
              "Complete both squares by adding 9 + 4(1) to both sides. This gives (x − 3)² + 4(y + 1)² = 16.",
              "Divide by 16 to obtain (x − 3)²/16 + (y + 1)²/4 = 1."
            ],
            "id": "precalculus.8.4p1",
            "topic": [
              7,
              3
            ]
          },
          {
            "type": "numeric",
            "prompt": "A conic is given by (y − 3)² = 20(x − 2). What is p?",
            "answer": 5,
            "hint": "Compare with (y − k)² = 4p(x − h). The focus is (h + p, k) and the directrix is x = h − p.",
            "steps": [
              "Compare with (y − k)² = 4p(x − h). The focus is (h + p, k) and the directrix is x = h − p.",
              "Divide the coefficient 20 by 4."
            ],
            "id": "precalculus.7.pextra0.0.0",
            "topic": [
              7,
              0
            ]
          },
          {
            "type": "numeric",
            "prompt": "A conic is given by (y − 3)² = 20(x − 2). What is the focus’s x-coordinate?",
            "answer": 7,
            "hint": "Compare with (y − k)² = 4p(x − h). The focus is (h + p, k) and the directrix is x = h − p.",
            "steps": [
              "Compare with (y − k)² = 4p(x − h). The focus is (h + p, k) and the directrix is x = h − p.",
              "Move 5 units right from the vertex at x = 2."
            ],
            "id": "precalculus.7.pextra0.0.1",
            "topic": [
              7,
              0
            ]
          },
          {
            "type": "numeric",
            "prompt": "A conic is given by (y − 3)² = 20(x − 2). What constant appears in the directrix x = c?",
            "answer": -3,
            "hint": "Compare with (y − k)² = 4p(x − h). The focus is (h + p, k) and the directrix is x = h − p.",
            "steps": [
              "Compare with (y − k)² = 4p(x − h). The focus is (h + p, k) and the directrix is x = h − p.",
              "Move 5 units left from the vertex."
            ],
            "id": "precalculus.7.pextra0.0.2",
            "topic": [
              7,
              0
            ]
          },
          {
            "type": "numeric",
            "prompt": "A conic is given by (y − 5)² = 28(x − 2). What is p?",
            "answer": 7,
            "hint": "Compare with (y − k)² = 4p(x − h). The focus is (h + p, k) and the directrix is x = h − p.",
            "steps": [
              "Compare with (y − k)² = 4p(x − h). The focus is (h + p, k) and the directrix is x = h − p.",
              "Divide the coefficient 28 by 4."
            ],
            "id": "precalculus.7.pextra0.1.0",
            "topic": [
              7,
              0
            ]
          },
          {
            "type": "numeric",
            "prompt": "A conic is given by (y − 5)² = 28(x − 2). What is the focus’s x-coordinate?",
            "answer": 9,
            "hint": "Compare with (y − k)² = 4p(x − h). The focus is (h + p, k) and the directrix is x = h − p.",
            "steps": [
              "Compare with (y − k)² = 4p(x − h). The focus is (h + p, k) and the directrix is x = h − p.",
              "Move 7 units right from the vertex at x = 2."
            ],
            "id": "precalculus.7.pextra0.1.1",
            "topic": [
              7,
              0
            ]
          },
          {
            "type": "numeric",
            "prompt": "A conic is given by (y − 5)² = 28(x − 2). What constant appears in the directrix x = c?",
            "answer": -5,
            "hint": "Compare with (y − k)² = 4p(x − h). The focus is (h + p, k) and the directrix is x = h − p.",
            "steps": [
              "Compare with (y − k)² = 4p(x − h). The focus is (h + p, k) and the directrix is x = h − p.",
              "Move 7 units left from the vertex."
            ],
            "id": "precalculus.7.pextra0.1.2",
            "topic": [
              7,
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
            "prompt": "What is the focus of y² = 8x?",
            "options": [
              "(0, 2)",
              "(8, 0)",
              "(2, 0)",
              "(0, 8)"
            ],
            "answer": "(2, 0)",
            "hint": "A parabola is the set of points equidistant from a fixed focus and a directrix line.",
            "steps": [
              "A parabola is the set of points equidistant from a fixed focus and a directrix line.",
              "Compare with y² = 4px, obtaining p = 2 along the positive x-axis."
            ],
            "id": "precalculus.8.1e0",
            "topic": [
              7,
              0
            ]
          },
          {
            "type": "order",
            "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Find the focus and directrix of (x + 2)² = −12(y − 1).",
            "options": [
              "Read the vertex as (−2, 1) and match 4p = −12, giving p = −3.",
              "Move vertically by p from the vertex to get the focus (−2, −2).",
              "The directrix lies the same distance on the other side, at y = 4."
            ],
            "answer": [
              "Read the vertex as (−2, 1) and match 4p = −12, giving p = −3.",
              "Move vertically by p from the vertex to get the focus (−2, −2).",
              "The directrix lies the same distance on the other side, at y = 4."
            ],
            "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
            "steps": [
              "Read the vertex as (−2, 1) and match 4p = −12, giving p = −3.",
              "Move vertically by p from the vertex to get the focus (−2, −2).",
              "The directrix lies the same distance on the other side, at y = 4."
            ],
            "id": "precalculus.8.1e1",
            "topic": [
              7,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "What is the vertex of (y − 2)² = 16(x + 3)?",
            "options": [
              "(3, 2)",
              "(−3, 2)",
              "(2, −3)",
              "(−3, −2)"
            ],
            "answer": "(−3, 2)",
            "hint": "A parabola is the set of points equidistant from a fixed focus and a directrix line.",
            "steps": [
              "A parabola is the set of points equidistant from a fixed focus and a directrix line.",
              "Read the translated origin from x + 3 and y − 2."
            ],
            "id": "precalculus.8.1e2",
            "topic": [
              7,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "For x²/25 + y²/16 = 1, what is the eccentricity c/a?",
            "options": [
              "3/5",
              "4/5",
              "5/3",
              "9/25"
            ],
            "answer": "3/5",
            "hint": "A parabola is the set of points equidistant from a fixed focus and a directrix line.",
            "steps": [
              "A parabola is the set of points equidistant from a fixed focus and a directrix line.",
              "c = √(25 − 16) = 3 and a = 5."
            ],
            "id": "precalculus.8.1e3",
            "topic": [
              7,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "What are the asymptotes of x²/9 − y²/25 = 1?",
            "options": [
              "y = ±3x/5",
              "x = ±3",
              "y = ±5x/3",
              "y = ±15x"
            ],
            "answer": "y = ±5x/3",
            "hint": "A parabola is the set of points equidistant from a fixed focus and a directrix line.",
            "steps": [
              "A parabola is the set of points equidistant from a fixed focus and a directrix line.",
              "The slope magnitudes are b/a = 5/3."
            ],
            "id": "precalculus.8.1e4",
            "topic": [
              7,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "What is the major-axis length of x²/49 + y²/16 = 1?",
            "options": [
              "7",
              "14",
              "16",
              "49"
            ],
            "answer": "14",
            "hint": "An ellipse has a constant sum of distances to two foci.",
            "steps": [
              "An ellipse has a constant sum of distances to two foci.",
              "The semi-major axis is √49 = 7. Double it to get 14."
            ],
            "id": "precalculus.8.2e0",
            "topic": [
              7,
              1
            ]
          },
          {
            "type": "order",
            "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Find the foci of (x − 1)²/9 + (y + 2)²/25 = 1.",
            "options": [
              "The center is (1, −2). The larger denominator belongs to y, so the major axis is vertical.",
              "Compute c = √(25 − 9) = 4.",
              "The foci are (1, −6) and (1, 2)."
            ],
            "answer": [
              "The center is (1, −2). The larger denominator belongs to y, so the major axis is vertical.",
              "Compute c = √(25 − 9) = 4.",
              "The foci are (1, −6) and (1, 2)."
            ],
            "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
            "steps": [
              "The center is (1, −2). The larger denominator belongs to y, so the major axis is vertical.",
              "Compute c = √(25 − 9) = 4.",
              "The foci are (1, −6) and (1, 2)."
            ],
            "id": "precalculus.8.2e1",
            "topic": [
              7,
              1
            ]
          },
          {
            "type": "choice",
            "prompt": "What is the directrix of x² = 12y?",
            "options": [
              "x = −3",
              "y = 3",
              "y = −12",
              "y = −3"
            ],
            "answer": "y = −3",
            "hint": "An ellipse has a constant sum of distances to two foci.",
            "steps": [
              "An ellipse has a constant sum of distances to two foci.",
              "p = 12/4 = 3. The directrix is 3 units below the vertex."
            ],
            "id": "precalculus.8.2e4",
            "topic": [
              7,
              1
            ]
          },
          {
            "type": "choice",
            "prompt": "Which conic has equation y²/4 − x²/9 = 1?",
            "options": [
              "Horizontal ellipse",
              "Horizontal hyperbola",
              "Vertical hyperbola",
              "Parabola"
            ],
            "answer": "Vertical hyperbola",
            "hint": "A hyperbola has a constant absolute difference of distances to its foci.",
            "steps": [
              "A hyperbola has a constant absolute difference of distances to its foci.",
              "The squared terms have opposite signs and the positive term is y²."
            ],
            "id": "precalculus.8.3e0",
            "topic": [
              7,
              2
            ]
          },
          {
            "type": "order",
            "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Sketch the main features of x²/16 − y²/9 = 1.",
            "options": [
              "The center is (0, 0), a = 4 and b = 3. Vertices are (±4, 0).",
              "From c² = 16 + 9, the foci are at (±5, 0).",
              "Draw the lines y = ±3x/4. Each branch starts at a vertex and approaches the lines."
            ],
            "answer": [
              "The center is (0, 0), a = 4 and b = 3. Vertices are (±4, 0).",
              "From c² = 16 + 9, the foci are at (±5, 0).",
              "Draw the lines y = ±3x/4. Each branch starts at a vertex and approaches the lines."
            ],
            "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
            "steps": [
              "The center is (0, 0), a = 4 and b = 3. Vertices are (±4, 0).",
              "From c² = 16 + 9, the foci are at (±5, 0).",
              "Draw the lines y = ±3x/4. Each branch starts at a vertex and approaches the lines."
            ],
            "id": "precalculus.8.3e1",
            "topic": [
              7,
              2
            ]
          },
          {
            "type": "choice",
            "prompt": "Find the center of x² + 4y² + 4x − 24y + 24 = 0.",
            "options": [
              "(2, −3)",
              "(−2, 3)",
              "(−4, 6)",
              "(−2, 6)"
            ],
            "answer": "(−2, 3)",
            "hint": "A hyperbola has a constant absolute difference of distances to its foci.",
            "steps": [
              "A hyperbola has a constant absolute difference of distances to its foci.",
              "Completing the squares produces terms (x + 2)² and 4(y − 3)²."
            ],
            "id": "precalculus.8.3e4",
            "topic": [
              7,
              2
            ]
          },
          {
            "type": "choice",
            "prompt": "Find the radius of x² + y² − 8x + 2y + 8 = 0.",
            "options": [
              "9",
              "4",
              "3",
              "√17"
            ],
            "answer": "3",
            "hint": "Complete the square in each variable to identify the center and scale of a conic.",
            "steps": [
              "Complete the square in each variable to identify the center and scale of a conic.",
              "Completing squares gives (x − 4)² + (y + 1)² = 9."
            ],
            "id": "precalculus.8.4e0",
            "topic": [
              7,
              3
            ]
          },
          {
            "type": "order",
            "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Convert x² + 4y² − 6x + 8y − 3 = 0 to standard form.",
            "options": [
              "Group to get (x² − 6x) + 4(y² + 2y) = 3.",
              "Complete both squares by adding 9 + 4(1) to both sides. This gives (x − 3)² + 4(y + 1)² = 16.",
              "Divide by 16 to obtain (x − 3)²/16 + (y + 1)²/4 = 1."
            ],
            "answer": [
              "Group to get (x² − 6x) + 4(y² + 2y) = 3.",
              "Complete both squares by adding 9 + 4(1) to both sides. This gives (x − 3)² + 4(y + 1)² = 16.",
              "Divide by 16 to obtain (x − 3)²/16 + (y + 1)²/4 = 1."
            ],
            "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
            "steps": [
              "Group to get (x² − 6x) + 4(y² + 2y) = 3.",
              "Complete both squares by adding 9 + 4(1) to both sides. This gives (x − 3)² + 4(y + 1)² = 16.",
              "Divide by 16 to obtain (x − 3)²/16 + (y + 1)²/4 = 1."
            ],
            "id": "precalculus.8.4e1",
            "topic": [
              7,
              3
            ]
          },
          {
            "type": "choice",
            "prompt": "What is the focus of y² = 8x?",
            "options": [
              "(0, 2)",
              "(8, 0)",
              "(2, 0)",
              "(0, 8)"
            ],
            "answer": "(2, 0)",
            "hint": "A parabola is the set of points equidistant from a fixed focus and a directrix line.",
            "steps": [
              "A parabola is the set of points equidistant from a fixed focus and a directrix line.",
              "Compare with y² = 4px, obtaining p = 2 along the positive x-axis."
            ],
            "id": "precalculus.7.er0.0",
            "topic": [
              7,
              0
            ]
          },
          {
            "type": "order",
            "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Find the focus and directrix of (x + 2)² = −12(y − 1).",
            "options": [
              "Read the vertex as (−2, 1) and match 4p = −12, giving p = −3.",
              "Move vertically by p from the vertex to get the focus (−2, −2).",
              "The directrix lies the same distance on the other side, at y = 4."
            ],
            "answer": [
              "Read the vertex as (−2, 1) and match 4p = −12, giving p = −3.",
              "Move vertically by p from the vertex to get the focus (−2, −2).",
              "The directrix lies the same distance on the other side, at y = 4."
            ],
            "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
            "steps": [
              "Read the vertex as (−2, 1) and match 4p = −12, giving p = −3.",
              "Move vertically by p from the vertex to get the focus (−2, −2).",
              "The directrix lies the same distance on the other side, at y = 4."
            ],
            "id": "precalculus.7.er0.1",
            "topic": [
              7,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "What is the vertex of (y − 2)² = 16(x + 3)?",
            "options": [
              "(3, 2)",
              "(−3, 2)",
              "(2, −3)",
              "(−3, −2)"
            ],
            "answer": "(−3, 2)",
            "hint": "A parabola is the set of points equidistant from a fixed focus and a directrix line.",
            "steps": [
              "A parabola is the set of points equidistant from a fixed focus and a directrix line.",
              "Read the translated origin from x + 3 and y − 2."
            ],
            "id": "precalculus.7.er0.2",
            "topic": [
              7,
              0
            ]
          },
          {
            "type": "numeric",
            "prompt": "A conic is given by (y − 7)² = 36(x − 2). What is p?",
            "answer": 9,
            "hint": "Compare with (y − k)² = 4p(x − h). The focus is (h + p, k) and the directrix is x = h − p.",
            "steps": [
              "Compare with (y − k)² = 4p(x − h). The focus is (h + p, k) and the directrix is x = h − p.",
              "Divide the coefficient 36 by 4."
            ],
            "id": "precalculus.7.eextra0.0.0",
            "topic": [
              7,
              0
            ]
          },
          {
            "type": "numeric",
            "prompt": "A conic is given by (y − 7)² = 36(x − 2). What is the focus’s x-coordinate?",
            "answer": 11,
            "hint": "Compare with (y − k)² = 4p(x − h). The focus is (h + p, k) and the directrix is x = h − p.",
            "steps": [
              "Compare with (y − k)² = 4p(x − h). The focus is (h + p, k) and the directrix is x = h − p.",
              "Move 9 units right from the vertex at x = 2."
            ],
            "id": "precalculus.7.eextra0.0.1",
            "topic": [
              7,
              0
            ]
          },
          {
            "type": "numeric",
            "prompt": "A conic is given by (y − 7)² = 36(x − 2). What constant appears in the directrix x = c?",
            "answer": -7,
            "hint": "Compare with (y − k)² = 4p(x − h). The focus is (h + p, k) and the directrix is x = h − p.",
            "steps": [
              "Compare with (y − k)² = 4p(x − h). The focus is (h + p, k) and the directrix is x = h − p.",
              "Move 9 units left from the vertex."
            ],
            "id": "precalculus.7.eextra0.0.2",
            "topic": [
              7,
              0
            ]
          },
          {
            "type": "numeric",
            "prompt": "A conic is given by (y − 9)² = 44(x − 2). What is p?",
            "answer": 11,
            "hint": "Compare with (y − k)² = 4p(x − h). The focus is (h + p, k) and the directrix is x = h − p.",
            "steps": [
              "Compare with (y − k)² = 4p(x − h). The focus is (h + p, k) and the directrix is x = h − p.",
              "Divide the coefficient 44 by 4."
            ],
            "id": "precalculus.7.eextra0.1.0",
            "topic": [
              7,
              0
            ]
          },
          {
            "type": "numeric",
            "prompt": "A conic is given by (y − 9)² = 44(x − 2). What is the focus’s x-coordinate?",
            "answer": 13,
            "hint": "Compare with (y − k)² = 4p(x − h). The focus is (h + p, k) and the directrix is x = h − p.",
            "steps": [
              "Compare with (y − k)² = 4p(x − h). The focus is (h + p, k) and the directrix is x = h − p.",
              "Move 11 units right from the vertex at x = 2."
            ],
            "id": "precalculus.7.eextra0.1.1",
            "topic": [
              7,
              0
            ]
          },
          {
            "type": "numeric",
            "prompt": "A conic is given by (y − 9)² = 44(x − 2). What constant appears in the directrix x = c?",
            "answer": -9,
            "hint": "Compare with (y − k)² = 4p(x − h). The focus is (h + p, k) and the directrix is x = h − p.",
            "steps": [
              "Compare with (y − k)² = 4p(x − h). The focus is (h + p, k) and the directrix is x = h − p.",
              "Move 11 units left from the vertex."
            ],
            "id": "precalculus.7.eextra0.1.2",
            "topic": [
              7,
              0
            ]
          }
        ]
      }
    },
    {
      "title": "Polar, parametric, and complex forms",
      "summary": "Describe the same point or curve with alternative coordinate systems and track direction of motion.",
      "lessons": [
        {
          "title": "Convert between polar and rectangular coordinates",
          "body": "A polar point (r, θ) gives a directed distance along the ray at angle θ. Its rectangular coordinates are x = r cos θ and y = r sin θ. To convert back, choose a positive radius r = √(x² + y²) and an angle in the correct quadrant. A negative radius places the point on the opposite ray.",
          "example": "Write (−√3, 1) in polar coordinates using 0 ≤ θ < 2π and r > 0.",
          "steps": [
            "The radius is √(3 + 1) = 2.",
            "The point is in quadrant II. Its reference angle is π/6 because the sine magnitude is 1/2.",
            "The polar coordinates are (2, 5π/6)."
          ],
          "activity": {
            "kind": "match",
            "title": "Match the results",
            "prompt": "Match each prompt with its correct result.",
            "pairs": [
              {
                "label": "Which rectangular point corresponds to (−2, π/2) in polar coordinates?",
                "answer": "(0, −2)"
              },
              {
                "label": "What is the radius of the polar form of (−5, −12) when r > 0?",
                "answer": "13"
              },
              {
                "label": "Which pair represents the same polar point as (3, π/6)?",
                "answer": "(−3, 7π/6)"
              }
            ],
            "hint": "A polar point (r, θ) gives a directed distance along the ray at angle θ.",
            "solution": "Read the worked example again to check the method."
          },
          "questions": [
            {
              "type": "choice",
              "prompt": "Which rectangular point corresponds to (−2, π/2) in polar coordinates?",
              "options": [
                "(0, 2)",
                "(−2, 0)",
                "(2, 0)",
                "(0, −2)"
              ],
              "answer": "(0, −2)",
              "hint": "A polar point (r, θ) gives a directed distance along the ray at angle θ.",
              "steps": [
                "A polar point (r, θ) gives a directed distance along the ray at angle θ.",
                "The negative radius reverses the direction of the vertical ray."
              ],
              "id": "precalculus.9.1q0",
              "topic": [
                8,
                0
              ]
            },
            {
              "type": "order",
              "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Write (−√3, 1) in polar coordinates using 0 ≤ θ < 2π and r > 0.",
              "options": [
                "The radius is √(3 + 1) = 2.",
                "The point is in quadrant II. Its reference angle is π/6 because the sine magnitude is 1/2.",
                "The polar coordinates are (2, 5π/6)."
              ],
              "answer": [
                "The radius is √(3 + 1) = 2.",
                "The point is in quadrant II. Its reference angle is π/6 because the sine magnitude is 1/2.",
                "The polar coordinates are (2, 5π/6)."
              ],
              "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
              "steps": [
                "The radius is √(3 + 1) = 2.",
                "The point is in quadrant II. Its reference angle is π/6 because the sine magnitude is 1/2.",
                "The polar coordinates are (2, 5π/6)."
              ],
              "id": "precalculus.9.1q1",
              "topic": [
                8,
                0
              ]
            },
            {
              "type": "choice",
              "prompt": "What is the radius of the polar form of (−5, −12) when r > 0?",
              "options": [
                "−13",
                "7",
                "13",
                "17"
              ],
              "answer": "13",
              "hint": "A polar point (r, θ) gives a directed distance along the ray at angle θ.",
              "steps": [
                "A polar point (r, θ) gives a directed distance along the ray at angle θ.",
                "r = √(25 + 144) = 13."
              ],
              "id": "precalculus.9.1q2",
              "topic": [
                8,
                0
              ]
            },
            {
              "type": "choice",
              "prompt": "Which pair represents the same polar point as (3, π/6)?",
              "options": [
                "(−3, 7π/6)",
                "(3, 7π/6)",
                "(−3, π/6)",
                "(3, 5π/6)"
              ],
              "answer": "(−3, 7π/6)",
              "hint": "A polar point (r, θ) gives a directed distance along the ray at angle θ.",
              "steps": [
                "A polar point (r, θ) gives a directed distance along the ray at angle θ.",
                "Changing the sign of the radius and adding π to the angle preserves the point."
              ],
              "id": "precalculus.9.1q3",
              "topic": [
                8,
                0
              ]
            },
            {
              "type": "choice",
              "prompt": "Eliminate t from x = 2t and y = 3t − 1.",
              "options": [
                "y = 6x − 1",
                "y = 3x/2 − 1",
                "y = 2x/3 − 1",
                "y = 3x/2 + 1"
              ],
              "answer": "y = 3x/2 − 1",
              "hint": "A polar point (r, θ) gives a directed distance along the ray at angle θ.",
              "steps": [
                "A polar point (r, θ) gives a directed distance along the ray at angle θ.",
                "Substitute t = x/2 into the second equation."
              ],
              "id": "precalculus.9.1q4",
              "topic": [
                8,
                0
              ]
            }
          ],
          "mathWise": {
            "id": "aSdaT62ndYE",
            "title": "Polar and rectangular coordinates"
          }
        },
        {
          "title": "Interpret polar curves",
          "body": "A polar equation specifies a radius for each angle. Make a short table of angles and radii, checking the direction when r is negative. To recognize simple circles or lines, use r² = x² + y², r cos θ = x, and r sin θ = y. Symmetries and angle intervals help trace a whole curve.",
          "example": "Identify r = 4 cos θ in rectangular form.",
          "steps": [
            "Multiply by r to obtain r² = 4r cos θ, then substitute x² + y² = 4x.",
            "Complete the square to get (x − 2)² + y² = 4.",
            "The curve is a circle centered at (2, 0) with radius 2. It includes the origin."
          ],
          "activity": {
            "kind": "match",
            "title": "Match the results",
            "prompt": "Match each prompt with its correct result.",
            "pairs": [
              {
                "label": "Which rectangular equation represents r = 6 sin θ?",
                "answer": "x² + y² = 6y"
              },
              {
                "label": "What is the radius of the polar form of (−5, −12) when r > 0?",
                "answer": "13"
              },
              {
                "label": "Which pair represents the same polar point as (3, π/6)?",
                "answer": "(−3, 7π/6)"
              }
            ],
            "hint": "A polar equation specifies a radius for each angle.",
            "solution": "Read the worked example again to check the method."
          },
          "questions": [
            {
              "type": "choice",
              "prompt": "Which rectangular equation represents r = 6 sin θ?",
              "options": [
                "x² + y² = 6x",
                "x² + y² = 6y",
                "x + y = 6",
                "x² + y² = 36"
              ],
              "answer": "x² + y² = 6y",
              "hint": "A polar equation specifies a radius for each angle.",
              "steps": [
                "A polar equation specifies a radius for each angle.",
                "Multiply by r and use r² = x² + y² and r sin θ = y."
              ],
              "id": "precalculus.9.2q0",
              "topic": [
                8,
                1
              ]
            },
            {
              "type": "order",
              "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Identify r = 4 cos θ in rectangular form.",
              "options": [
                "Multiply by r to obtain r² = 4r cos θ, then substitute x² + y² = 4x.",
                "Complete the square to get (x − 2)² + y² = 4.",
                "The curve is a circle centered at (2, 0) with radius 2. It includes the origin."
              ],
              "answer": [
                "Multiply by r to obtain r² = 4r cos θ, then substitute x² + y² = 4x.",
                "Complete the square to get (x − 2)² + y² = 4.",
                "The curve is a circle centered at (2, 0) with radius 2. It includes the origin."
              ],
              "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
              "steps": [
                "Multiply by r to obtain r² = 4r cos θ, then substitute x² + y² = 4x.",
                "Complete the square to get (x − 2)² + y² = 4.",
                "The curve is a circle centered at (2, 0) with radius 2. It includes the origin."
              ],
              "id": "precalculus.9.2q1",
              "topic": [
                8,
                1
              ]
            },
            {
              "type": "choice",
              "prompt": "Which pair represents the same polar point as (3, π/6)?",
              "options": [
                "(−3, 7π/6)",
                "(3, 7π/6)",
                "(−3, π/6)",
                "(3, 5π/6)"
              ],
              "answer": "(−3, 7π/6)",
              "hint": "A polar equation specifies a radius for each angle.",
              "steps": [
                "A polar equation specifies a radius for each angle.",
                "Changing the sign of the radius and adding π to the angle preserves the point."
              ],
              "id": "precalculus.9.2q2",
              "topic": [
                8,
                1
              ]
            },
            {
              "type": "choice",
              "prompt": "Eliminate t from x = 2t and y = 3t − 1.",
              "options": [
                "y = 6x − 1",
                "y = 3x/2 − 1",
                "y = 2x/3 − 1",
                "y = 3x/2 + 1"
              ],
              "answer": "y = 3x/2 − 1",
              "hint": "A polar equation specifies a radius for each angle.",
              "steps": [
                "A polar equation specifies a radius for each angle.",
                "Substitute t = x/2 into the second equation."
              ],
              "id": "precalculus.9.2q3",
              "topic": [
                8,
                1
              ]
            },
            {
              "type": "choice",
              "prompt": "What is [2(cos(π/4) + i sin(π/4))]²?",
              "options": [
                "2i",
                "4",
                "4i",
                "−4i"
              ],
              "answer": "4i",
              "hint": "A polar equation specifies a radius for each angle.",
              "steps": [
                "A polar equation specifies a radius for each angle.",
                "The new modulus is 4 and the argument is π/2."
              ],
              "id": "precalculus.9.2q4",
              "topic": [
                8,
                1
              ]
            }
          ]
        },
        {
          "title": "Track parametric motion",
          "body": "Parametric equations give x and y separately in terms of a parameter such as time. Elimination produces a rectangular equation, but the allowed interval and direction still matter. Plug in parameter values in increasing order to determine how the curve is traced.",
          "example": "Describe x = 2 cos t, y = 3 sin t for 0 ≤ t ≤ π.",
          "steps": [
            "Divide by 2 and 3, square, and add. This gives x²/4 + y²/9 = 1.",
            "The point starts at (2, 0), reaches (0, 3) at π/2, and ends at (−2, 0).",
            "Only the upper half of the ellipse is traced, counterclockwise."
          ],
          "activity": {
            "kind": "match",
            "title": "Match the results",
            "prompt": "Match each prompt with its correct result.",
            "pairs": [
              {
                "label": "For x = t + 1 and y = t² with t ≥ 0, which description is correct?",
                "answer": "y = (x − 1)², x ≥ 1"
              },
              {
                "label": "What is the radius of the polar form of (−5, −12) when r > 0?",
                "answer": "13"
              },
              {
                "label": "Which pair represents the same polar point as (3, π/6)?",
                "answer": "(−3, 7π/6)"
              }
            ],
            "hint": "Parametric equations give x and y separately in terms of a parameter such as time.",
            "solution": "Read the worked example again to check the method."
          },
          "questions": [
            {
              "type": "choice",
              "prompt": "For x = t + 1 and y = t² with t ≥ 0, which description is correct?",
              "options": [
                "y = (x + 1)², x ≥ 0",
                "y = x² + 1, x ≥ 1",
                "y = (x − 1)², x ≥ 1",
                "y = (x − 1)², all real x"
              ],
              "answer": "y = (x − 1)², x ≥ 1",
              "hint": "Parametric equations give x and y separately in terms of a parameter such as time.",
              "steps": [
                "Parametric equations give x and y separately in terms of a parameter such as time.",
                "Substitute t = x − 1 and keep the restriction t ≥ 0."
              ],
              "id": "precalculus.9.3q0",
              "topic": [
                8,
                2
              ]
            },
            {
              "type": "order",
              "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Describe x = 2 cos t, y = 3 sin t for 0 ≤ t ≤ π.",
              "options": [
                "Divide by 2 and 3, square, and add. This gives x²/4 + y²/9 = 1.",
                "The point starts at (2, 0), reaches (0, 3) at π/2, and ends at (−2, 0).",
                "Only the upper half of the ellipse is traced, counterclockwise."
              ],
              "answer": [
                "Divide by 2 and 3, square, and add. This gives x²/4 + y²/9 = 1.",
                "The point starts at (2, 0), reaches (0, 3) at π/2, and ends at (−2, 0).",
                "Only the upper half of the ellipse is traced, counterclockwise."
              ],
              "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
              "steps": [
                "Divide by 2 and 3, square, and add. This gives x²/4 + y²/9 = 1.",
                "The point starts at (2, 0), reaches (0, 3) at π/2, and ends at (−2, 0).",
                "Only the upper half of the ellipse is traced, counterclockwise."
              ],
              "id": "precalculus.9.3q1",
              "topic": [
                8,
                2
              ]
            },
            {
              "type": "choice",
              "prompt": "Eliminate t from x = 2t and y = 3t − 1.",
              "options": [
                "y = 6x − 1",
                "y = 3x/2 − 1",
                "y = 2x/3 − 1",
                "y = 3x/2 + 1"
              ],
              "answer": "y = 3x/2 − 1",
              "hint": "Parametric equations give x and y separately in terms of a parameter such as time.",
              "steps": [
                "Parametric equations give x and y separately in terms of a parameter such as time.",
                "Substitute t = x/2 into the second equation."
              ],
              "id": "precalculus.9.3q2",
              "topic": [
                8,
                2
              ]
            },
            {
              "type": "choice",
              "prompt": "What is [2(cos(π/4) + i sin(π/4))]²?",
              "options": [
                "2i",
                "4",
                "4i",
                "−4i"
              ],
              "answer": "4i",
              "hint": "Parametric equations give x and y separately in terms of a parameter such as time.",
              "steps": [
                "Parametric equations give x and y separately in terms of a parameter such as time.",
                "The new modulus is 4 and the argument is π/2."
              ],
              "id": "precalculus.9.3q3",
              "topic": [
                8,
                2
              ]
            },
            {
              "type": "choice",
              "prompt": "The fourth roots of a nonzero complex number are spaced by what angle?",
              "options": [
                "π/4",
                "π",
                "2π",
                "π/2"
              ],
              "answer": "π/2",
              "hint": "Parametric equations give x and y separately in terms of a parameter such as time.",
              "steps": [
                "Parametric equations give x and y separately in terms of a parameter such as time.",
                "Four equally spaced points divide a full rotation of 2π by 4."
              ],
              "id": "precalculus.9.3q4",
              "topic": [
                8,
                2
              ]
            }
          ]
        },
        {
          "title": "Multiply and take roots in polar form",
          "body": "Write a nonzero complex number as r(cos θ + i sin θ). Multiplication multiplies the magnitudes and adds the angles. De Moivre's theorem raises the magnitude to the power and multiplies the angle by the exponent. For an nth root, use magnitude r^(1/n) and angles (θ + 2πk)/n for k from 0 to n − 1.",
          "example": "Find all cube roots of 8(cos π + i sin π).",
          "steps": [
            "Take the cube root of the magnitude to get 2.",
            "The angles are (π + 2πk)/3 for k = 0, 1, 2. These give π/3, π and 5π/3.",
            "Convert to rectangular form to get 1 + i√3, −2 and 1 − i√3."
          ],
          "activity": {
            "kind": "match",
            "title": "Match the results",
            "prompt": "Match each prompt with its correct result.",
            "pairs": [
              {
                "label": "What is the argument of the product of numbers with arguments π/6 and π/3, modulo 2π?",
                "answer": "π/2"
              },
              {
                "label": "What is the radius of the polar form of (−5, −12) when r > 0?",
                "answer": "13"
              },
              {
                "label": "Which pair represents the same polar point as (3, π/6)?",
                "answer": "(−3, 7π/6)"
              }
            ],
            "hint": "Write a nonzero complex number as r(cos θ + i sin θ).",
            "solution": "Read the worked example again to check the method."
          },
          "questions": [
            {
              "type": "choice",
              "prompt": "What is the argument of the product of numbers with arguments π/6 and π/3, modulo 2π?",
              "options": [
                "π/18",
                "π/2",
                "π/6",
                "2π/3"
              ],
              "answer": "π/2",
              "hint": "Write a nonzero complex number as r(cos θ + i sin θ).",
              "steps": [
                "Write a nonzero complex number as r(cos θ + i sin θ).",
                "Arguments add when nonzero complex numbers are multiplied."
              ],
              "id": "precalculus.9.4q0",
              "topic": [
                8,
                3
              ]
            },
            {
              "type": "order",
              "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Find all cube roots of 8(cos π + i sin π).",
              "options": [
                "Take the cube root of the magnitude to get 2.",
                "The angles are (π + 2πk)/3 for k = 0, 1, 2. These give π/3, π and 5π/3.",
                "Convert to rectangular form to get 1 + i√3, −2 and 1 − i√3."
              ],
              "answer": [
                "Take the cube root of the magnitude to get 2.",
                "The angles are (π + 2πk)/3 for k = 0, 1, 2. These give π/3, π and 5π/3.",
                "Convert to rectangular form to get 1 + i√3, −2 and 1 − i√3."
              ],
              "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
              "steps": [
                "Take the cube root of the magnitude to get 2.",
                "The angles are (π + 2πk)/3 for k = 0, 1, 2. These give π/3, π and 5π/3.",
                "Convert to rectangular form to get 1 + i√3, −2 and 1 − i√3."
              ],
              "id": "precalculus.9.4q1",
              "topic": [
                8,
                3
              ]
            },
            {
              "type": "choice",
              "prompt": "What is [2(cos(π/4) + i sin(π/4))]²?",
              "options": [
                "2i",
                "4",
                "4i",
                "−4i"
              ],
              "answer": "4i",
              "hint": "Write a nonzero complex number as r(cos θ + i sin θ).",
              "steps": [
                "Write a nonzero complex number as r(cos θ + i sin θ).",
                "The new modulus is 4 and the argument is π/2."
              ],
              "id": "precalculus.9.4q2",
              "topic": [
                8,
                3
              ]
            },
            {
              "type": "choice",
              "prompt": "The fourth roots of a nonzero complex number are spaced by what angle?",
              "options": [
                "π/4",
                "π",
                "2π",
                "π/2"
              ],
              "answer": "π/2",
              "hint": "Write a nonzero complex number as r(cos θ + i sin θ).",
              "steps": [
                "Write a nonzero complex number as r(cos θ + i sin θ).",
                "Four equally spaced points divide a full rotation of 2π by 4."
              ],
              "id": "precalculus.9.4q3",
              "topic": [
                8,
                3
              ]
            },
            {
              "type": "choice",
              "prompt": "What is the radius of the polar form of (−5, −12) when r > 0?",
              "options": [
                "−13",
                "7",
                "13",
                "17"
              ],
              "answer": "13",
              "hint": "Write a nonzero complex number as r(cos θ + i sin θ).",
              "steps": [
                "Write a nonzero complex number as r(cos θ + i sin θ).",
                "r = √(25 + 144) = 13."
              ],
              "id": "precalculus.9.4q4",
              "topic": [
                8,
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
            "prompt": "Which rectangular point corresponds to (−2, π/2) in polar coordinates?",
            "options": [
              "(0, 2)",
              "(−2, 0)",
              "(2, 0)",
              "(0, −2)"
            ],
            "answer": "(0, −2)",
            "hint": "A polar point (r, θ) gives a directed distance along the ray at angle θ.",
            "steps": [
              "A polar point (r, θ) gives a directed distance along the ray at angle θ.",
              "The negative radius reverses the direction of the vertical ray."
            ],
            "id": "precalculus.9.1p0",
            "topic": [
              8,
              0
            ]
          },
          {
            "type": "order",
            "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Write (−√3, 1) in polar coordinates using 0 ≤ θ < 2π and r > 0.",
            "options": [
              "The radius is √(3 + 1) = 2.",
              "The point is in quadrant II. Its reference angle is π/6 because the sine magnitude is 1/2.",
              "The polar coordinates are (2, 5π/6)."
            ],
            "answer": [
              "The radius is √(3 + 1) = 2.",
              "The point is in quadrant II. Its reference angle is π/6 because the sine magnitude is 1/2.",
              "The polar coordinates are (2, 5π/6)."
            ],
            "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
            "steps": [
              "The radius is √(3 + 1) = 2.",
              "The point is in quadrant II. Its reference angle is π/6 because the sine magnitude is 1/2.",
              "The polar coordinates are (2, 5π/6)."
            ],
            "id": "precalculus.9.1p1",
            "topic": [
              8,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "What is the radius of the polar form of (−5, −12) when r > 0?",
            "options": [
              "−13",
              "7",
              "13",
              "17"
            ],
            "answer": "13",
            "hint": "A polar point (r, θ) gives a directed distance along the ray at angle θ.",
            "steps": [
              "A polar point (r, θ) gives a directed distance along the ray at angle θ.",
              "r = √(25 + 144) = 13."
            ],
            "id": "precalculus.9.1p2",
            "topic": [
              8,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "Which pair represents the same polar point as (3, π/6)?",
            "options": [
              "(−3, 7π/6)",
              "(3, 7π/6)",
              "(−3, π/6)",
              "(3, 5π/6)"
            ],
            "answer": "(−3, 7π/6)",
            "hint": "A polar point (r, θ) gives a directed distance along the ray at angle θ.",
            "steps": [
              "A polar point (r, θ) gives a directed distance along the ray at angle θ.",
              "Changing the sign of the radius and adding π to the angle preserves the point."
            ],
            "id": "precalculus.9.1p3",
            "topic": [
              8,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "Eliminate t from x = 2t and y = 3t − 1.",
            "options": [
              "y = 6x − 1",
              "y = 3x/2 − 1",
              "y = 2x/3 − 1",
              "y = 3x/2 + 1"
            ],
            "answer": "y = 3x/2 − 1",
            "hint": "A polar point (r, θ) gives a directed distance along the ray at angle θ.",
            "steps": [
              "A polar point (r, θ) gives a directed distance along the ray at angle θ.",
              "Substitute t = x/2 into the second equation."
            ],
            "id": "precalculus.9.1p4",
            "topic": [
              8,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "Which rectangular equation represents r = 6 sin θ?",
            "options": [
              "x² + y² = 6x",
              "x² + y² = 6y",
              "x + y = 6",
              "x² + y² = 36"
            ],
            "answer": "x² + y² = 6y",
            "hint": "A polar equation specifies a radius for each angle.",
            "steps": [
              "A polar equation specifies a radius for each angle.",
              "Multiply by r and use r² = x² + y² and r sin θ = y."
            ],
            "id": "precalculus.9.2p0",
            "topic": [
              8,
              1
            ]
          },
          {
            "type": "order",
            "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Identify r = 4 cos θ in rectangular form.",
            "options": [
              "Multiply by r to obtain r² = 4r cos θ, then substitute x² + y² = 4x.",
              "Complete the square to get (x − 2)² + y² = 4.",
              "The curve is a circle centered at (2, 0) with radius 2. It includes the origin."
            ],
            "answer": [
              "Multiply by r to obtain r² = 4r cos θ, then substitute x² + y² = 4x.",
              "Complete the square to get (x − 2)² + y² = 4.",
              "The curve is a circle centered at (2, 0) with radius 2. It includes the origin."
            ],
            "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
            "steps": [
              "Multiply by r to obtain r² = 4r cos θ, then substitute x² + y² = 4x.",
              "Complete the square to get (x − 2)² + y² = 4.",
              "The curve is a circle centered at (2, 0) with radius 2. It includes the origin."
            ],
            "id": "precalculus.9.2p1",
            "topic": [
              8,
              1
            ]
          },
          {
            "type": "choice",
            "prompt": "What is [2(cos(π/4) + i sin(π/4))]²?",
            "options": [
              "2i",
              "4",
              "4i",
              "−4i"
            ],
            "answer": "4i",
            "hint": "A polar equation specifies a radius for each angle.",
            "steps": [
              "A polar equation specifies a radius for each angle.",
              "The new modulus is 4 and the argument is π/2."
            ],
            "id": "precalculus.9.2p4",
            "topic": [
              8,
              1
            ]
          },
          {
            "type": "choice",
            "prompt": "For x = t + 1 and y = t² with t ≥ 0, which description is correct?",
            "options": [
              "y = (x + 1)², x ≥ 0",
              "y = x² + 1, x ≥ 1",
              "y = (x − 1)², x ≥ 1",
              "y = (x − 1)², all real x"
            ],
            "answer": "y = (x − 1)², x ≥ 1",
            "hint": "Parametric equations give x and y separately in terms of a parameter such as time.",
            "steps": [
              "Parametric equations give x and y separately in terms of a parameter such as time.",
              "Substitute t = x − 1 and keep the restriction t ≥ 0."
            ],
            "id": "precalculus.9.3p0",
            "topic": [
              8,
              2
            ]
          },
          {
            "type": "order",
            "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Describe x = 2 cos t, y = 3 sin t for 0 ≤ t ≤ π.",
            "options": [
              "Divide by 2 and 3, square, and add. This gives x²/4 + y²/9 = 1.",
              "The point starts at (2, 0), reaches (0, 3) at π/2, and ends at (−2, 0).",
              "Only the upper half of the ellipse is traced, counterclockwise."
            ],
            "answer": [
              "Divide by 2 and 3, square, and add. This gives x²/4 + y²/9 = 1.",
              "The point starts at (2, 0), reaches (0, 3) at π/2, and ends at (−2, 0).",
              "Only the upper half of the ellipse is traced, counterclockwise."
            ],
            "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
            "steps": [
              "Divide by 2 and 3, square, and add. This gives x²/4 + y²/9 = 1.",
              "The point starts at (2, 0), reaches (0, 3) at π/2, and ends at (−2, 0).",
              "Only the upper half of the ellipse is traced, counterclockwise."
            ],
            "id": "precalculus.9.3p1",
            "topic": [
              8,
              2
            ]
          },
          {
            "type": "choice",
            "prompt": "The fourth roots of a nonzero complex number are spaced by what angle?",
            "options": [
              "π/4",
              "π",
              "2π",
              "π/2"
            ],
            "answer": "π/2",
            "hint": "Parametric equations give x and y separately in terms of a parameter such as time.",
            "steps": [
              "Parametric equations give x and y separately in terms of a parameter such as time.",
              "Four equally spaced points divide a full rotation of 2π by 4."
            ],
            "id": "precalculus.9.3p4",
            "topic": [
              8,
              2
            ]
          },
          {
            "type": "choice",
            "prompt": "What is the argument of the product of numbers with arguments π/6 and π/3, modulo 2π?",
            "options": [
              "π/18",
              "π/2",
              "π/6",
              "2π/3"
            ],
            "answer": "π/2",
            "hint": "Write a nonzero complex number as r(cos θ + i sin θ).",
            "steps": [
              "Write a nonzero complex number as r(cos θ + i sin θ).",
              "Arguments add when nonzero complex numbers are multiplied."
            ],
            "id": "precalculus.9.4p0",
            "topic": [
              8,
              3
            ]
          },
          {
            "type": "order",
            "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Find all cube roots of 8(cos π + i sin π).",
            "options": [
              "Take the cube root of the magnitude to get 2.",
              "The angles are (π + 2πk)/3 for k = 0, 1, 2. These give π/3, π and 5π/3.",
              "Convert to rectangular form to get 1 + i√3, −2 and 1 − i√3."
            ],
            "answer": [
              "Take the cube root of the magnitude to get 2.",
              "The angles are (π + 2πk)/3 for k = 0, 1, 2. These give π/3, π and 5π/3.",
              "Convert to rectangular form to get 1 + i√3, −2 and 1 − i√3."
            ],
            "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
            "steps": [
              "Take the cube root of the magnitude to get 2.",
              "The angles are (π + 2πk)/3 for k = 0, 1, 2. These give π/3, π and 5π/3.",
              "Convert to rectangular form to get 1 + i√3, −2 and 1 − i√3."
            ],
            "id": "precalculus.9.4p1",
            "topic": [
              8,
              3
            ]
          },
          {
            "type": "numeric",
            "prompt": "A point moves according to x = t + 3, y = 2t − 5, with t ≥ 0. What is the initial x-coordinate?",
            "answer": 3,
            "hint": "Substitute times to find coordinates. Eliminate t by isolating it in the first equation.",
            "steps": [
              "Substitute times to find coordinates. Eliminate t by isolating it in the first equation.",
              "At t = 0 the first equation gives x = 3."
            ],
            "id": "precalculus.8.pextra0.0.0",
            "topic": [
              8,
              2
            ]
          },
          {
            "type": "numeric",
            "prompt": "A point moves according to x = t + 3, y = 2t − 5, with t ≥ 0. Find y at t = 3.",
            "answer": 1,
            "hint": "Substitute times to find coordinates. Eliminate t by isolating it in the first equation.",
            "steps": [
              "Substitute times to find coordinates. Eliminate t by isolating it in the first equation.",
              "Substitute into the vertical coordinate rule."
            ],
            "id": "precalculus.8.pextra0.0.1",
            "topic": [
              8,
              2
            ]
          },
          {
            "type": "numeric",
            "prompt": "A point moves according to x = t + 3, y = 2t − 5, with t ≥ 0. After eliminating t, what is the slope in the resulting y-versus-x rule?",
            "answer": 2,
            "hint": "Substitute times to find coordinates. Eliminate t by isolating it in the first equation.",
            "steps": [
              "Substitute times to find coordinates. Eliminate t by isolating it in the first equation.",
              "Substitute t = x − 3 into y = 2t − 5. The coefficient of x is 2."
            ],
            "id": "precalculus.8.pextra0.0.2",
            "topic": [
              8,
              2
            ]
          },
          {
            "type": "numeric",
            "prompt": "A point moves according to x = t + 5, y = 2t − 7, with t ≥ 0. What is the initial x-coordinate?",
            "answer": 5,
            "hint": "Substitute times to find coordinates. Eliminate t by isolating it in the first equation.",
            "steps": [
              "Substitute times to find coordinates. Eliminate t by isolating it in the first equation.",
              "At t = 0 the first equation gives x = 5."
            ],
            "id": "precalculus.8.pextra0.1.0",
            "topic": [
              8,
              2
            ]
          },
          {
            "type": "numeric",
            "prompt": "A point moves according to x = t + 5, y = 2t − 7, with t ≥ 0. Find y at t = 5.",
            "answer": 3,
            "hint": "Substitute times to find coordinates. Eliminate t by isolating it in the first equation.",
            "steps": [
              "Substitute times to find coordinates. Eliminate t by isolating it in the first equation.",
              "Substitute into the vertical coordinate rule."
            ],
            "id": "precalculus.8.pextra0.1.1",
            "topic": [
              8,
              2
            ]
          },
          {
            "type": "numeric",
            "prompt": "A point moves according to x = t + 5, y = 2t − 7, with t ≥ 0. After eliminating t, what is the slope in the resulting y-versus-x rule?",
            "answer": 2,
            "hint": "Substitute times to find coordinates. Eliminate t by isolating it in the first equation.",
            "steps": [
              "Substitute times to find coordinates. Eliminate t by isolating it in the first equation.",
              "Substitute t = x − 5 into y = 2t − 7. The coefficient of x is 2."
            ],
            "id": "precalculus.8.pextra0.1.2",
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
            "prompt": "Which rectangular point corresponds to (−2, π/2) in polar coordinates?",
            "options": [
              "(0, 2)",
              "(−2, 0)",
              "(2, 0)",
              "(0, −2)"
            ],
            "answer": "(0, −2)",
            "hint": "A polar point (r, θ) gives a directed distance along the ray at angle θ.",
            "steps": [
              "A polar point (r, θ) gives a directed distance along the ray at angle θ.",
              "The negative radius reverses the direction of the vertical ray."
            ],
            "id": "precalculus.9.1e0",
            "topic": [
              8,
              0
            ]
          },
          {
            "type": "order",
            "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Write (−√3, 1) in polar coordinates using 0 ≤ θ < 2π and r > 0.",
            "options": [
              "The radius is √(3 + 1) = 2.",
              "The point is in quadrant II. Its reference angle is π/6 because the sine magnitude is 1/2.",
              "The polar coordinates are (2, 5π/6)."
            ],
            "answer": [
              "The radius is √(3 + 1) = 2.",
              "The point is in quadrant II. Its reference angle is π/6 because the sine magnitude is 1/2.",
              "The polar coordinates are (2, 5π/6)."
            ],
            "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
            "steps": [
              "The radius is √(3 + 1) = 2.",
              "The point is in quadrant II. Its reference angle is π/6 because the sine magnitude is 1/2.",
              "The polar coordinates are (2, 5π/6)."
            ],
            "id": "precalculus.9.1e1",
            "topic": [
              8,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "What is the radius of the polar form of (−5, −12) when r > 0?",
            "options": [
              "−13",
              "7",
              "13",
              "17"
            ],
            "answer": "13",
            "hint": "A polar point (r, θ) gives a directed distance along the ray at angle θ.",
            "steps": [
              "A polar point (r, θ) gives a directed distance along the ray at angle θ.",
              "r = √(25 + 144) = 13."
            ],
            "id": "precalculus.9.1e2",
            "topic": [
              8,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "Which pair represents the same polar point as (3, π/6)?",
            "options": [
              "(−3, 7π/6)",
              "(3, 7π/6)",
              "(−3, π/6)",
              "(3, 5π/6)"
            ],
            "answer": "(−3, 7π/6)",
            "hint": "A polar point (r, θ) gives a directed distance along the ray at angle θ.",
            "steps": [
              "A polar point (r, θ) gives a directed distance along the ray at angle θ.",
              "Changing the sign of the radius and adding π to the angle preserves the point."
            ],
            "id": "precalculus.9.1e3",
            "topic": [
              8,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "Eliminate t from x = 2t and y = 3t − 1.",
            "options": [
              "y = 6x − 1",
              "y = 3x/2 − 1",
              "y = 2x/3 − 1",
              "y = 3x/2 + 1"
            ],
            "answer": "y = 3x/2 − 1",
            "hint": "A polar point (r, θ) gives a directed distance along the ray at angle θ.",
            "steps": [
              "A polar point (r, θ) gives a directed distance along the ray at angle θ.",
              "Substitute t = x/2 into the second equation."
            ],
            "id": "precalculus.9.1e4",
            "topic": [
              8,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "Which rectangular equation represents r = 6 sin θ?",
            "options": [
              "x² + y² = 6x",
              "x² + y² = 6y",
              "x + y = 6",
              "x² + y² = 36"
            ],
            "answer": "x² + y² = 6y",
            "hint": "A polar equation specifies a radius for each angle.",
            "steps": [
              "A polar equation specifies a radius for each angle.",
              "Multiply by r and use r² = x² + y² and r sin θ = y."
            ],
            "id": "precalculus.9.2e0",
            "topic": [
              8,
              1
            ]
          },
          {
            "type": "order",
            "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Identify r = 4 cos θ in rectangular form.",
            "options": [
              "Multiply by r to obtain r² = 4r cos θ, then substitute x² + y² = 4x.",
              "Complete the square to get (x − 2)² + y² = 4.",
              "The curve is a circle centered at (2, 0) with radius 2. It includes the origin."
            ],
            "answer": [
              "Multiply by r to obtain r² = 4r cos θ, then substitute x² + y² = 4x.",
              "Complete the square to get (x − 2)² + y² = 4.",
              "The curve is a circle centered at (2, 0) with radius 2. It includes the origin."
            ],
            "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
            "steps": [
              "Multiply by r to obtain r² = 4r cos θ, then substitute x² + y² = 4x.",
              "Complete the square to get (x − 2)² + y² = 4.",
              "The curve is a circle centered at (2, 0) with radius 2. It includes the origin."
            ],
            "id": "precalculus.9.2e1",
            "topic": [
              8,
              1
            ]
          },
          {
            "type": "choice",
            "prompt": "What is [2(cos(π/4) + i sin(π/4))]²?",
            "options": [
              "2i",
              "4",
              "4i",
              "−4i"
            ],
            "answer": "4i",
            "hint": "A polar equation specifies a radius for each angle.",
            "steps": [
              "A polar equation specifies a radius for each angle.",
              "The new modulus is 4 and the argument is π/2."
            ],
            "id": "precalculus.9.2e4",
            "topic": [
              8,
              1
            ]
          },
          {
            "type": "choice",
            "prompt": "For x = t + 1 and y = t² with t ≥ 0, which description is correct?",
            "options": [
              "y = (x + 1)², x ≥ 0",
              "y = x² + 1, x ≥ 1",
              "y = (x − 1)², x ≥ 1",
              "y = (x − 1)², all real x"
            ],
            "answer": "y = (x − 1)², x ≥ 1",
            "hint": "Parametric equations give x and y separately in terms of a parameter such as time.",
            "steps": [
              "Parametric equations give x and y separately in terms of a parameter such as time.",
              "Substitute t = x − 1 and keep the restriction t ≥ 0."
            ],
            "id": "precalculus.9.3e0",
            "topic": [
              8,
              2
            ]
          },
          {
            "type": "order",
            "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Describe x = 2 cos t, y = 3 sin t for 0 ≤ t ≤ π.",
            "options": [
              "Divide by 2 and 3, square, and add. This gives x²/4 + y²/9 = 1.",
              "The point starts at (2, 0), reaches (0, 3) at π/2, and ends at (−2, 0).",
              "Only the upper half of the ellipse is traced, counterclockwise."
            ],
            "answer": [
              "Divide by 2 and 3, square, and add. This gives x²/4 + y²/9 = 1.",
              "The point starts at (2, 0), reaches (0, 3) at π/2, and ends at (−2, 0).",
              "Only the upper half of the ellipse is traced, counterclockwise."
            ],
            "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
            "steps": [
              "Divide by 2 and 3, square, and add. This gives x²/4 + y²/9 = 1.",
              "The point starts at (2, 0), reaches (0, 3) at π/2, and ends at (−2, 0).",
              "Only the upper half of the ellipse is traced, counterclockwise."
            ],
            "id": "precalculus.9.3e1",
            "topic": [
              8,
              2
            ]
          },
          {
            "type": "choice",
            "prompt": "The fourth roots of a nonzero complex number are spaced by what angle?",
            "options": [
              "π/4",
              "π",
              "2π",
              "π/2"
            ],
            "answer": "π/2",
            "hint": "Parametric equations give x and y separately in terms of a parameter such as time.",
            "steps": [
              "Parametric equations give x and y separately in terms of a parameter such as time.",
              "Four equally spaced points divide a full rotation of 2π by 4."
            ],
            "id": "precalculus.9.3e4",
            "topic": [
              8,
              2
            ]
          },
          {
            "type": "choice",
            "prompt": "What is the argument of the product of numbers with arguments π/6 and π/3, modulo 2π?",
            "options": [
              "π/18",
              "π/2",
              "π/6",
              "2π/3"
            ],
            "answer": "π/2",
            "hint": "Write a nonzero complex number as r(cos θ + i sin θ).",
            "steps": [
              "Write a nonzero complex number as r(cos θ + i sin θ).",
              "Arguments add when nonzero complex numbers are multiplied."
            ],
            "id": "precalculus.9.4e0",
            "topic": [
              8,
              3
            ]
          },
          {
            "type": "order",
            "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Find all cube roots of 8(cos π + i sin π).",
            "options": [
              "Take the cube root of the magnitude to get 2.",
              "The angles are (π + 2πk)/3 for k = 0, 1, 2. These give π/3, π and 5π/3.",
              "Convert to rectangular form to get 1 + i√3, −2 and 1 − i√3."
            ],
            "answer": [
              "Take the cube root of the magnitude to get 2.",
              "The angles are (π + 2πk)/3 for k = 0, 1, 2. These give π/3, π and 5π/3.",
              "Convert to rectangular form to get 1 + i√3, −2 and 1 − i√3."
            ],
            "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
            "steps": [
              "Take the cube root of the magnitude to get 2.",
              "The angles are (π + 2πk)/3 for k = 0, 1, 2. These give π/3, π and 5π/3.",
              "Convert to rectangular form to get 1 + i√3, −2 and 1 − i√3."
            ],
            "id": "precalculus.9.4e1",
            "topic": [
              8,
              3
            ]
          },
          {
            "type": "choice",
            "prompt": "Which rectangular point corresponds to (−2, π/2) in polar coordinates?",
            "options": [
              "(0, 2)",
              "(−2, 0)",
              "(2, 0)",
              "(0, −2)"
            ],
            "answer": "(0, −2)",
            "hint": "A polar point (r, θ) gives a directed distance along the ray at angle θ.",
            "steps": [
              "A polar point (r, θ) gives a directed distance along the ray at angle θ.",
              "The negative radius reverses the direction of the vertical ray."
            ],
            "id": "precalculus.8.er0.0",
            "topic": [
              8,
              0
            ]
          },
          {
            "type": "order",
            "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Write (−√3, 1) in polar coordinates using 0 ≤ θ < 2π and r > 0.",
            "options": [
              "The radius is √(3 + 1) = 2.",
              "The point is in quadrant II. Its reference angle is π/6 because the sine magnitude is 1/2.",
              "The polar coordinates are (2, 5π/6)."
            ],
            "answer": [
              "The radius is √(3 + 1) = 2.",
              "The point is in quadrant II. Its reference angle is π/6 because the sine magnitude is 1/2.",
              "The polar coordinates are (2, 5π/6)."
            ],
            "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
            "steps": [
              "The radius is √(3 + 1) = 2.",
              "The point is in quadrant II. Its reference angle is π/6 because the sine magnitude is 1/2.",
              "The polar coordinates are (2, 5π/6)."
            ],
            "id": "precalculus.8.er0.1",
            "topic": [
              8,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "What is the radius of the polar form of (−5, −12) when r > 0?",
            "options": [
              "−13",
              "7",
              "13",
              "17"
            ],
            "answer": "13",
            "hint": "A polar point (r, θ) gives a directed distance along the ray at angle θ.",
            "steps": [
              "A polar point (r, θ) gives a directed distance along the ray at angle θ.",
              "r = √(25 + 144) = 13."
            ],
            "id": "precalculus.8.er0.2",
            "topic": [
              8,
              0
            ]
          },
          {
            "type": "numeric",
            "prompt": "A point moves according to x = t + 7, y = 2t − 9, with t ≥ 0. What is the initial x-coordinate?",
            "answer": 7,
            "hint": "Substitute times to find coordinates. Eliminate t by isolating it in the first equation.",
            "steps": [
              "Substitute times to find coordinates. Eliminate t by isolating it in the first equation.",
              "At t = 0 the first equation gives x = 7."
            ],
            "id": "precalculus.8.eextra0.0.0",
            "topic": [
              8,
              2
            ]
          },
          {
            "type": "numeric",
            "prompt": "A point moves according to x = t + 7, y = 2t − 9, with t ≥ 0. Find y at t = 7.",
            "answer": 5,
            "hint": "Substitute times to find coordinates. Eliminate t by isolating it in the first equation.",
            "steps": [
              "Substitute times to find coordinates. Eliminate t by isolating it in the first equation.",
              "Substitute into the vertical coordinate rule."
            ],
            "id": "precalculus.8.eextra0.0.1",
            "topic": [
              8,
              2
            ]
          },
          {
            "type": "numeric",
            "prompt": "A point moves according to x = t + 7, y = 2t − 9, with t ≥ 0. After eliminating t, what is the slope in the resulting y-versus-x rule?",
            "answer": 2,
            "hint": "Substitute times to find coordinates. Eliminate t by isolating it in the first equation.",
            "steps": [
              "Substitute times to find coordinates. Eliminate t by isolating it in the first equation.",
              "Substitute t = x − 7 into y = 2t − 9. The coefficient of x is 2."
            ],
            "id": "precalculus.8.eextra0.0.2",
            "topic": [
              8,
              2
            ]
          },
          {
            "type": "numeric",
            "prompt": "A point moves according to x = t + 9, y = 2t − 11, with t ≥ 0. What is the initial x-coordinate?",
            "answer": 9,
            "hint": "Substitute times to find coordinates. Eliminate t by isolating it in the first equation.",
            "steps": [
              "Substitute times to find coordinates. Eliminate t by isolating it in the first equation.",
              "At t = 0 the first equation gives x = 9."
            ],
            "id": "precalculus.8.eextra0.1.0",
            "topic": [
              8,
              2
            ]
          },
          {
            "type": "numeric",
            "prompt": "A point moves according to x = t + 9, y = 2t − 11, with t ≥ 0. Find y at t = 9.",
            "answer": 7,
            "hint": "Substitute times to find coordinates. Eliminate t by isolating it in the first equation.",
            "steps": [
              "Substitute times to find coordinates. Eliminate t by isolating it in the first equation.",
              "Substitute into the vertical coordinate rule."
            ],
            "id": "precalculus.8.eextra0.1.1",
            "topic": [
              8,
              2
            ]
          },
          {
            "type": "numeric",
            "prompt": "A point moves according to x = t + 9, y = 2t − 11, with t ≥ 0. After eliminating t, what is the slope in the resulting y-versus-x rule?",
            "answer": 2,
            "hint": "Substitute times to find coordinates. Eliminate t by isolating it in the first equation.",
            "steps": [
              "Substitute times to find coordinates. Eliminate t by isolating it in the first equation.",
              "Substitute t = x − 9 into y = 2t − 11. The coefficient of x is 2."
            ],
            "id": "precalculus.8.eextra0.1.2",
            "topic": [
              8,
              2
            ]
          }
        ]
      }
    },
    {
      "title": "Systems, matrices, and decomposition",
      "summary": "Solve simultaneous equations, interpret matrix products, and decompose rational expressions.",
      "lessons": [
        {
          "title": "Reduce a linear system",
          "body": "An augmented matrix stores coefficients and constants for a linear system. Swapping rows, scaling one row by a nonzero number, and adding a multiple of one row to another preserve the solutions. A row of all zero coefficients with a nonzero constant signals inconsistency. A consistent system with a free variable has infinitely many solutions.",
          "example": "Solve x + y + z = 6, x − y + z = 2, and x + y − z = 0.",
          "steps": [
            "Subtract the second equation from the first to get 2y = 4, so y = 2.",
            "Subtract the third equation from the first to get 2z = 6, so z = 3.",
            "Substitute into the first equation to find x = 1. All three equations hold at (1, 2, 3)."
          ],
          "activity": {
            "kind": "match",
            "title": "Match the results",
            "prompt": "Match each prompt with its correct result.",
            "pairs": [
              {
                "label": "What does the augmented row [0, 0, 0 | 5] imply?",
                "answer": "No solution"
              },
              {
                "label": "What is the determinant of [[4,3],[2,5]]?",
                "answer": "14"
              },
              {
                "label": "What are the dimensions of a 2-by-3 matrix times a 3-by-4 matrix?",
                "answer": "2 by 4"
              }
            ],
            "hint": "An augmented matrix stores coefficients and constants for a linear system.",
            "solution": "Read the worked example again to check the method."
          },
          "questions": [
            {
              "type": "choice",
              "prompt": "What does the augmented row [0, 0, 0 | 5] imply?",
              "options": [
                "Three free variables",
                "A unique solution",
                "No solution",
                "Exactly five solutions"
              ],
              "answer": "No solution",
              "hint": "An augmented matrix stores coefficients and constants for a linear system.",
              "steps": [
                "An augmented matrix stores coefficients and constants for a linear system.",
                "The row represents the impossible equality 0 = 5."
              ],
              "id": "precalculus.10.1q0",
              "topic": [
                9,
                0
              ]
            },
            {
              "type": "order",
              "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Solve x + y + z = 6, x − y + z = 2, and x + y − z = 0.",
              "options": [
                "Subtract the second equation from the first to get 2y = 4, so y = 2.",
                "Subtract the third equation from the first to get 2z = 6, so z = 3.",
                "Substitute into the first equation to find x = 1. All three equations hold at (1, 2, 3)."
              ],
              "answer": [
                "Subtract the second equation from the first to get 2y = 4, so y = 2.",
                "Subtract the third equation from the first to get 2z = 6, so z = 3.",
                "Substitute into the first equation to find x = 1. All three equations hold at (1, 2, 3)."
              ],
              "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
              "steps": [
                "Subtract the second equation from the first to get 2y = 4, so y = 2.",
                "Subtract the third equation from the first to get 2z = 6, so z = 3.",
                "Substitute into the first equation to find x = 1. All three equations hold at (1, 2, 3)."
              ],
              "id": "precalculus.10.1q1",
              "topic": [
                9,
                0
              ]
            },
            {
              "type": "choice",
              "prompt": "What is the determinant of [[4,3],[2,5]]?",
              "options": [
                "26",
                "20",
                "14",
                "10"
              ],
              "answer": "14",
              "hint": "An augmented matrix stores coefficients and constants for a linear system.",
              "steps": [
                "An augmented matrix stores coefficients and constants for a linear system.",
                "Compute 4(5) − 3(2) = 14."
              ],
              "id": "precalculus.10.1q2",
              "topic": [
                9,
                0
              ]
            },
            {
              "type": "choice",
              "prompt": "What are the dimensions of a 2-by-3 matrix times a 3-by-4 matrix?",
              "options": [
                "2 by 4",
                "3 by 3",
                "4 by 2",
                "6 by 12"
              ],
              "answer": "2 by 4",
              "hint": "An augmented matrix stores coefficients and constants for a linear system.",
              "steps": [
                "An augmented matrix stores coefficients and constants for a linear system.",
                "The inner dimensions match. The outside dimensions describe the product."
              ],
              "id": "precalculus.10.1q3",
              "topic": [
                9,
                0
              ]
            },
            {
              "type": "choice",
              "prompt": "How many solutions satisfy both x + 2y = 5 and 2x + 4y = 10?",
              "options": [
                "0",
                "1",
                "2",
                "Infinitely many"
              ],
              "answer": "Infinitely many",
              "hint": "An augmented matrix stores coefficients and constants for a linear system.",
              "steps": [
                "An augmented matrix stores coefficients and constants for a linear system.",
                "The second equation duplicates twice the first. Any point on the line solves both."
              ],
              "id": "precalculus.10.1q4",
              "topic": [
                9,
                0
              ]
            }
          ]
        },
        {
          "title": "Interpret matrix products and inverses",
          "body": "Each entry of AB is the dot product of a row of A and a column of B. For the product to exist, the number of columns of A must match the number of rows of B. A square matrix with nonzero determinant is invertible. For a matrix [[a,b],[c,d]], the determinant is ad − bc.",
          "example": "Find the image of ⟨2, 3⟩ under the matrix with rows [0, −1] and [1, 0].",
          "steps": [
            "The first coordinate is 0(2) − 1(3) = −3.",
            "The second coordinate is 1(2) + 0(3) = 2.",
            "The image is ⟨−3, 2⟩. This linear transformation rotates each vector 90° counterclockwise."
          ],
          "activity": {
            "kind": "match",
            "title": "Match the results",
            "prompt": "Match each prompt with its correct result.",
            "pairs": [
              {
                "label": "Which matrix has an inverse?",
                "answer": "[[3,0],[0,2]]"
              },
              {
                "label": "What is the determinant of [[4,3],[2,5]]?",
                "answer": "14"
              },
              {
                "label": "What are the dimensions of a 2-by-3 matrix times a 3-by-4 matrix?",
                "answer": "2 by 4"
              }
            ],
            "hint": "Each entry of AB is the dot product of a row of A and a column of B.",
            "solution": "Read the worked example again to check the method."
          },
          "questions": [
            {
              "type": "choice",
              "prompt": "Which matrix has an inverse?",
              "options": [
                "[[1,2],[2,4]]",
                "[[3,0],[0,2]]",
                "[[0,1],[0,5]]",
                "[[1,1],[2,2]]"
              ],
              "answer": "[[3,0],[0,2]]",
              "hint": "Each entry of AB is the dot product of a row of A and a column of B.",
              "steps": [
                "Each entry of AB is the dot product of a row of A and a column of B.",
                "The diagonal matrix has determinant 6. The other determinants all vanish."
              ],
              "id": "precalculus.10.2q0",
              "topic": [
                9,
                1
              ]
            },
            {
              "type": "order",
              "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Find the image of ⟨2, 3⟩ under the matrix with rows [0, −1] and [1, 0].",
              "options": [
                "The first coordinate is 0(2) − 1(3) = −3.",
                "The second coordinate is 1(2) + 0(3) = 2.",
                "The image is ⟨−3, 2⟩. This linear transformation rotates each vector 90° counterclockwise."
              ],
              "answer": [
                "The first coordinate is 0(2) − 1(3) = −3.",
                "The second coordinate is 1(2) + 0(3) = 2.",
                "The image is ⟨−3, 2⟩. This linear transformation rotates each vector 90° counterclockwise."
              ],
              "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
              "steps": [
                "The first coordinate is 0(2) − 1(3) = −3.",
                "The second coordinate is 1(2) + 0(3) = 2.",
                "The image is ⟨−3, 2⟩. This linear transformation rotates each vector 90° counterclockwise."
              ],
              "id": "precalculus.10.2q1",
              "topic": [
                9,
                1
              ]
            },
            {
              "type": "choice",
              "prompt": "What are the dimensions of a 2-by-3 matrix times a 3-by-4 matrix?",
              "options": [
                "2 by 4",
                "3 by 3",
                "4 by 2",
                "6 by 12"
              ],
              "answer": "2 by 4",
              "hint": "Each entry of AB is the dot product of a row of A and a column of B.",
              "steps": [
                "Each entry of AB is the dot product of a row of A and a column of B.",
                "The inner dimensions match. The outside dimensions describe the product."
              ],
              "id": "precalculus.10.2q2",
              "topic": [
                9,
                1
              ]
            },
            {
              "type": "choice",
              "prompt": "How many solutions satisfy both x + 2y = 5 and 2x + 4y = 10?",
              "options": [
                "0",
                "1",
                "2",
                "Infinitely many"
              ],
              "answer": "Infinitely many",
              "hint": "Each entry of AB is the dot product of a row of A and a column of B.",
              "steps": [
                "Each entry of AB is the dot product of a row of A and a column of B.",
                "The second equation duplicates twice the first. Any point on the line solves both."
              ],
              "id": "precalculus.10.2q3",
              "topic": [
                9,
                1
              ]
            },
            {
              "type": "choice",
              "prompt": "Which terms are needed for a proper fraction with denominator x²(x − 1)?",
              "options": [
                "A/x² + B/(x − 1)",
                "A/x + B/x² + C/(x − 1)",
                "A/x + B/(x − 1)²",
                "A/x³ + B/(x − 1)"
              ],
              "answer": "A/x + B/x² + C/(x − 1)",
              "hint": "Each entry of AB is the dot product of a row of A and a column of B.",
              "steps": [
                "Each entry of AB is the dot product of a row of A and a column of B.",
                "The repeated factor x contributes terms for both x and x²."
              ],
              "id": "precalculus.10.2q4",
              "topic": [
                9,
                1
              ]
            }
          ],
          "mathWise": {
            "id": "3ROzG6n4yMc",
            "title": "Matrix products and determinants"
          }
        },
        {
          "title": "Decompose rational expressions",
          "body": "Partial fraction decomposition rewrites a proper rational expression as a sum with simpler denominators. For distinct linear factors, use one constant numerator per factor. For a repeated factor, include a term for each power. Divide first if the numerator degree is at least the denominator degree.",
          "example": "Decompose (3x + 1)/[(x − 1)(x + 1)].",
          "steps": [
            "Write A/(x − 1) + B/(x + 1) and clear denominators to get 3x + 1 = A(x + 1) + B(x − 1).",
            "Set x = 1 to obtain A = 2 and x = −1 to obtain B = 1 in the polynomial identity.",
            "Thus the expression is 2/(x − 1) + 1/(x + 1) for x ≠ ±1."
          ],
          "activity": {
            "kind": "match",
            "title": "Match the results",
            "prompt": "Match each prompt with its correct result.",
            "pairs": [
              {
                "label": "In 5/[x(x + 5)] = A/x + B/(x + 5), what is A?",
                "answer": "1"
              },
              {
                "label": "What is the determinant of [[4,3],[2,5]]?",
                "answer": "14"
              },
              {
                "label": "What are the dimensions of a 2-by-3 matrix times a 3-by-4 matrix?",
                "answer": "2 by 4"
              }
            ],
            "hint": "Partial fraction decomposition rewrites a proper rational expression as a sum with simpler denominators.",
            "solution": "Read the worked example again to check the method."
          },
          "questions": [
            {
              "type": "choice",
              "prompt": "In 5/[x(x + 5)] = A/x + B/(x + 5), what is A?",
              "options": [
                "−1",
                "1",
                "5",
                "0"
              ],
              "answer": "1",
              "hint": "Partial fraction decomposition rewrites a proper rational expression as a sum with simpler denominators.",
              "steps": [
                "Partial fraction decomposition rewrites a proper rational expression as a sum with simpler denominators.",
                "Clear denominators to get 5 = A(x + 5) + Bx. Set x = 0."
              ],
              "id": "precalculus.10.3q0",
              "topic": [
                9,
                2
              ]
            },
            {
              "type": "order",
              "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Decompose (3x + 1)/[(x − 1)(x + 1)].",
              "options": [
                "Write A/(x − 1) + B/(x + 1) and clear denominators to get 3x + 1 = A(x + 1) + B(x − 1).",
                "Set x = 1 to obtain A = 2 and x = −1 to obtain B = 1 in the polynomial identity.",
                "Thus the expression is 2/(x − 1) + 1/(x + 1) for x ≠ ±1."
              ],
              "answer": [
                "Write A/(x − 1) + B/(x + 1) and clear denominators to get 3x + 1 = A(x + 1) + B(x − 1).",
                "Set x = 1 to obtain A = 2 and x = −1 to obtain B = 1 in the polynomial identity.",
                "Thus the expression is 2/(x − 1) + 1/(x + 1) for x ≠ ±1."
              ],
              "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
              "steps": [
                "Write A/(x − 1) + B/(x + 1) and clear denominators to get 3x + 1 = A(x + 1) + B(x − 1).",
                "Set x = 1 to obtain A = 2 and x = −1 to obtain B = 1 in the polynomial identity.",
                "Thus the expression is 2/(x − 1) + 1/(x + 1) for x ≠ ±1."
              ],
              "id": "precalculus.10.3q1",
              "topic": [
                9,
                2
              ]
            },
            {
              "type": "choice",
              "prompt": "How many solutions satisfy both x + 2y = 5 and 2x + 4y = 10?",
              "options": [
                "0",
                "1",
                "2",
                "Infinitely many"
              ],
              "answer": "Infinitely many",
              "hint": "Partial fraction decomposition rewrites a proper rational expression as a sum with simpler denominators.",
              "steps": [
                "Partial fraction decomposition rewrites a proper rational expression as a sum with simpler denominators.",
                "The second equation duplicates twice the first. Any point on the line solves both."
              ],
              "id": "precalculus.10.3q2",
              "topic": [
                9,
                2
              ]
            },
            {
              "type": "choice",
              "prompt": "Which terms are needed for a proper fraction with denominator x²(x − 1)?",
              "options": [
                "A/x² + B/(x − 1)",
                "A/x + B/x² + C/(x − 1)",
                "A/x + B/(x − 1)²",
                "A/x³ + B/(x − 1)"
              ],
              "answer": "A/x + B/x² + C/(x − 1)",
              "hint": "Partial fraction decomposition rewrites a proper rational expression as a sum with simpler denominators.",
              "steps": [
                "Partial fraction decomposition rewrites a proper rational expression as a sum with simpler denominators.",
                "The repeated factor x contributes terms for both x and x²."
              ],
              "id": "precalculus.10.3q3",
              "topic": [
                9,
                2
              ]
            },
            {
              "type": "choice",
              "prompt": "Solve x + y = 7 and 2x − y = 2.",
              "options": [
                "(4, 3)",
                "(2, 5)",
                "(3, 4)",
                "(5, 2)"
              ],
              "answer": "(3, 4)",
              "hint": "Partial fraction decomposition rewrites a proper rational expression as a sum with simpler denominators.",
              "steps": [
                "Partial fraction decomposition rewrites a proper rational expression as a sum with simpler denominators.",
                "Adding yields 3x = 9, and substituting x = 3 gives y = 4."
              ],
              "id": "precalculus.10.3q4",
              "topic": [
                9,
                2
              ]
            }
          ],
          "mathWise": {
            "id": "v_Acw1rRx0c",
            "title": "Partial fraction decomposition"
          }
        }
      ],
      "practiceTest": {
        "count": 12,
        "questions": [
          {
            "type": "choice",
            "prompt": "What does the augmented row [0, 0, 0 | 5] imply?",
            "options": [
              "Three free variables",
              "A unique solution",
              "No solution",
              "Exactly five solutions"
            ],
            "answer": "No solution",
            "hint": "An augmented matrix stores coefficients and constants for a linear system.",
            "steps": [
              "An augmented matrix stores coefficients and constants for a linear system.",
              "The row represents the impossible equality 0 = 5."
            ],
            "id": "precalculus.10.1p0",
            "topic": [
              9,
              0
            ]
          },
          {
            "type": "order",
            "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Solve x + y + z = 6, x − y + z = 2, and x + y − z = 0.",
            "options": [
              "Subtract the second equation from the first to get 2y = 4, so y = 2.",
              "Subtract the third equation from the first to get 2z = 6, so z = 3.",
              "Substitute into the first equation to find x = 1. All three equations hold at (1, 2, 3)."
            ],
            "answer": [
              "Subtract the second equation from the first to get 2y = 4, so y = 2.",
              "Subtract the third equation from the first to get 2z = 6, so z = 3.",
              "Substitute into the first equation to find x = 1. All three equations hold at (1, 2, 3)."
            ],
            "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
            "steps": [
              "Subtract the second equation from the first to get 2y = 4, so y = 2.",
              "Subtract the third equation from the first to get 2z = 6, so z = 3.",
              "Substitute into the first equation to find x = 1. All three equations hold at (1, 2, 3)."
            ],
            "id": "precalculus.10.1p1",
            "topic": [
              9,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "What is the determinant of [[4,3],[2,5]]?",
            "options": [
              "26",
              "20",
              "14",
              "10"
            ],
            "answer": "14",
            "hint": "An augmented matrix stores coefficients and constants for a linear system.",
            "steps": [
              "An augmented matrix stores coefficients and constants for a linear system.",
              "Compute 4(5) − 3(2) = 14."
            ],
            "id": "precalculus.10.1p2",
            "topic": [
              9,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "What are the dimensions of a 2-by-3 matrix times a 3-by-4 matrix?",
            "options": [
              "2 by 4",
              "3 by 3",
              "4 by 2",
              "6 by 12"
            ],
            "answer": "2 by 4",
            "hint": "An augmented matrix stores coefficients and constants for a linear system.",
            "steps": [
              "An augmented matrix stores coefficients and constants for a linear system.",
              "The inner dimensions match. The outside dimensions describe the product."
            ],
            "id": "precalculus.10.1p3",
            "topic": [
              9,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "How many solutions satisfy both x + 2y = 5 and 2x + 4y = 10?",
            "options": [
              "0",
              "1",
              "2",
              "Infinitely many"
            ],
            "answer": "Infinitely many",
            "hint": "An augmented matrix stores coefficients and constants for a linear system.",
            "steps": [
              "An augmented matrix stores coefficients and constants for a linear system.",
              "The second equation duplicates twice the first. Any point on the line solves both."
            ],
            "id": "precalculus.10.1p4",
            "topic": [
              9,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "Which matrix has an inverse?",
            "options": [
              "[[1,2],[2,4]]",
              "[[3,0],[0,2]]",
              "[[0,1],[0,5]]",
              "[[1,1],[2,2]]"
            ],
            "answer": "[[3,0],[0,2]]",
            "hint": "Each entry of AB is the dot product of a row of A and a column of B.",
            "steps": [
              "Each entry of AB is the dot product of a row of A and a column of B.",
              "The diagonal matrix has determinant 6. The other determinants all vanish."
            ],
            "id": "precalculus.10.2p0",
            "topic": [
              9,
              1
            ]
          },
          {
            "type": "order",
            "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Find the image of ⟨2, 3⟩ under the matrix with rows [0, −1] and [1, 0].",
            "options": [
              "The first coordinate is 0(2) − 1(3) = −3.",
              "The second coordinate is 1(2) + 0(3) = 2.",
              "The image is ⟨−3, 2⟩. This linear transformation rotates each vector 90° counterclockwise."
            ],
            "answer": [
              "The first coordinate is 0(2) − 1(3) = −3.",
              "The second coordinate is 1(2) + 0(3) = 2.",
              "The image is ⟨−3, 2⟩. This linear transformation rotates each vector 90° counterclockwise."
            ],
            "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
            "steps": [
              "The first coordinate is 0(2) − 1(3) = −3.",
              "The second coordinate is 1(2) + 0(3) = 2.",
              "The image is ⟨−3, 2⟩. This linear transformation rotates each vector 90° counterclockwise."
            ],
            "id": "precalculus.10.2p1",
            "topic": [
              9,
              1
            ]
          },
          {
            "type": "choice",
            "prompt": "Which terms are needed for a proper fraction with denominator x²(x − 1)?",
            "options": [
              "A/x² + B/(x − 1)",
              "A/x + B/x² + C/(x − 1)",
              "A/x + B/(x − 1)²",
              "A/x³ + B/(x − 1)"
            ],
            "answer": "A/x + B/x² + C/(x − 1)",
            "hint": "Each entry of AB is the dot product of a row of A and a column of B.",
            "steps": [
              "Each entry of AB is the dot product of a row of A and a column of B.",
              "The repeated factor x contributes terms for both x and x²."
            ],
            "id": "precalculus.10.2p4",
            "topic": [
              9,
              1
            ]
          },
          {
            "type": "choice",
            "prompt": "In 5/[x(x + 5)] = A/x + B/(x + 5), what is A?",
            "options": [
              "−1",
              "1",
              "5",
              "0"
            ],
            "answer": "1",
            "hint": "Partial fraction decomposition rewrites a proper rational expression as a sum with simpler denominators.",
            "steps": [
              "Partial fraction decomposition rewrites a proper rational expression as a sum with simpler denominators.",
              "Clear denominators to get 5 = A(x + 5) + Bx. Set x = 0."
            ],
            "id": "precalculus.10.3p0",
            "topic": [
              9,
              2
            ]
          },
          {
            "type": "order",
            "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Decompose (3x + 1)/[(x − 1)(x + 1)].",
            "options": [
              "Write A/(x − 1) + B/(x + 1) and clear denominators to get 3x + 1 = A(x + 1) + B(x − 1).",
              "Set x = 1 to obtain A = 2 and x = −1 to obtain B = 1 in the polynomial identity.",
              "Thus the expression is 2/(x − 1) + 1/(x + 1) for x ≠ ±1."
            ],
            "answer": [
              "Write A/(x − 1) + B/(x + 1) and clear denominators to get 3x + 1 = A(x + 1) + B(x − 1).",
              "Set x = 1 to obtain A = 2 and x = −1 to obtain B = 1 in the polynomial identity.",
              "Thus the expression is 2/(x − 1) + 1/(x + 1) for x ≠ ±1."
            ],
            "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
            "steps": [
              "Write A/(x − 1) + B/(x + 1) and clear denominators to get 3x + 1 = A(x + 1) + B(x − 1).",
              "Set x = 1 to obtain A = 2 and x = −1 to obtain B = 1 in the polynomial identity.",
              "Thus the expression is 2/(x − 1) + 1/(x + 1) for x ≠ ±1."
            ],
            "id": "precalculus.10.3p1",
            "topic": [
              9,
              2
            ]
          },
          {
            "type": "choice",
            "prompt": "Solve x + y = 7 and 2x − y = 2.",
            "options": [
              "(4, 3)",
              "(2, 5)",
              "(3, 4)",
              "(5, 2)"
            ],
            "answer": "(3, 4)",
            "hint": "Partial fraction decomposition rewrites a proper rational expression as a sum with simpler denominators.",
            "steps": [
              "Partial fraction decomposition rewrites a proper rational expression as a sum with simpler denominators.",
              "Adding yields 3x = 9, and substituting x = 3 gives y = 4."
            ],
            "id": "precalculus.10.3p4",
            "topic": [
              9,
              2
            ]
          },
          {
            "type": "choice",
            "prompt": "What does the augmented row [0, 0, 0 | 5] imply?",
            "options": [
              "Three free variables",
              "A unique solution",
              "No solution",
              "Exactly five solutions"
            ],
            "answer": "No solution",
            "hint": "An augmented matrix stores coefficients and constants for a linear system.",
            "steps": [
              "An augmented matrix stores coefficients and constants for a linear system.",
              "The row represents the impossible equality 0 = 5."
            ],
            "id": "precalculus.9.pr0.0",
            "topic": [
              9,
              0
            ]
          },
          {
            "type": "numeric",
            "prompt": "Write 15/[x(x + 5)] as A/x + B/(x + 5). Find A.",
            "answer": 3,
            "hint": "Multiply by the common denominator to get 15 = A(x + 5) + Bx. The polynomial identity can be evaluated at convenient x-values.",
            "steps": [
              "Multiply by the common denominator to get 15 = A(x + 5) + Bx. The polynomial identity can be evaluated at convenient x-values.",
              "At x = 0 the identity gives 15 = 5A."
            ],
            "id": "precalculus.9.pextra0.0.0",
            "topic": [
              9,
              2
            ]
          },
          {
            "type": "numeric",
            "prompt": "Write 15/[x(x + 5)] as A/x + B/(x + 5). Find B.",
            "answer": -3,
            "hint": "Multiply by the common denominator to get 15 = A(x + 5) + Bx. The polynomial identity can be evaluated at convenient x-values.",
            "steps": [
              "Multiply by the common denominator to get 15 = A(x + 5) + Bx. The polynomial identity can be evaluated at convenient x-values.",
              "The x-coefficient on the constant left side is zero, so B = −A."
            ],
            "id": "precalculus.9.pextra0.0.1",
            "topic": [
              9,
              2
            ]
          },
          {
            "type": "numeric",
            "prompt": "Write 15/[x(x + 5)] as A/x + B/(x + 5). At what x-value besides zero is the original fraction undefined?",
            "answer": -5,
            "hint": "Multiply by the common denominator to get 15 = A(x + 5) + Bx. The polynomial identity can be evaluated at convenient x-values.",
            "steps": [
              "Multiply by the common denominator to get 15 = A(x + 5) + Bx. The polynomial identity can be evaluated at convenient x-values.",
              "The second denominator factor x + 5 vanishes at −5."
            ],
            "id": "precalculus.9.pextra0.0.2",
            "topic": [
              9,
              2
            ]
          },
          {
            "type": "numeric",
            "prompt": "Write 35/[x(x + 7)] as A/x + B/(x + 7). Find A.",
            "answer": 5,
            "hint": "Multiply by the common denominator to get 35 = A(x + 7) + Bx. The polynomial identity can be evaluated at convenient x-values.",
            "steps": [
              "Multiply by the common denominator to get 35 = A(x + 7) + Bx. The polynomial identity can be evaluated at convenient x-values.",
              "At x = 0 the identity gives 35 = 7A."
            ],
            "id": "precalculus.9.pextra0.1.0",
            "topic": [
              9,
              2
            ]
          },
          {
            "type": "numeric",
            "prompt": "Write 35/[x(x + 7)] as A/x + B/(x + 7). Find B.",
            "answer": -5,
            "hint": "Multiply by the common denominator to get 35 = A(x + 7) + Bx. The polynomial identity can be evaluated at convenient x-values.",
            "steps": [
              "Multiply by the common denominator to get 35 = A(x + 7) + Bx. The polynomial identity can be evaluated at convenient x-values.",
              "The x-coefficient on the constant left side is zero, so B = −A."
            ],
            "id": "precalculus.9.pextra0.1.1",
            "topic": [
              9,
              2
            ]
          },
          {
            "type": "numeric",
            "prompt": "Write 35/[x(x + 7)] as A/x + B/(x + 7). At what x-value besides zero is the original fraction undefined?",
            "answer": -7,
            "hint": "Multiply by the common denominator to get 35 = A(x + 7) + Bx. The polynomial identity can be evaluated at convenient x-values.",
            "steps": [
              "Multiply by the common denominator to get 35 = A(x + 7) + Bx. The polynomial identity can be evaluated at convenient x-values.",
              "The second denominator factor x + 7 vanishes at −7."
            ],
            "id": "precalculus.9.pextra0.1.2",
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
            "prompt": "What does the augmented row [0, 0, 0 | 5] imply?",
            "options": [
              "Three free variables",
              "A unique solution",
              "No solution",
              "Exactly five solutions"
            ],
            "answer": "No solution",
            "hint": "An augmented matrix stores coefficients and constants for a linear system.",
            "steps": [
              "An augmented matrix stores coefficients and constants for a linear system.",
              "The row represents the impossible equality 0 = 5."
            ],
            "id": "precalculus.10.1e0",
            "topic": [
              9,
              0
            ]
          },
          {
            "type": "order",
            "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Solve x + y + z = 6, x − y + z = 2, and x + y − z = 0.",
            "options": [
              "Subtract the second equation from the first to get 2y = 4, so y = 2.",
              "Subtract the third equation from the first to get 2z = 6, so z = 3.",
              "Substitute into the first equation to find x = 1. All three equations hold at (1, 2, 3)."
            ],
            "answer": [
              "Subtract the second equation from the first to get 2y = 4, so y = 2.",
              "Subtract the third equation from the first to get 2z = 6, so z = 3.",
              "Substitute into the first equation to find x = 1. All three equations hold at (1, 2, 3)."
            ],
            "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
            "steps": [
              "Subtract the second equation from the first to get 2y = 4, so y = 2.",
              "Subtract the third equation from the first to get 2z = 6, so z = 3.",
              "Substitute into the first equation to find x = 1. All three equations hold at (1, 2, 3)."
            ],
            "id": "precalculus.10.1e1",
            "topic": [
              9,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "What is the determinant of [[4,3],[2,5]]?",
            "options": [
              "26",
              "20",
              "14",
              "10"
            ],
            "answer": "14",
            "hint": "An augmented matrix stores coefficients and constants for a linear system.",
            "steps": [
              "An augmented matrix stores coefficients and constants for a linear system.",
              "Compute 4(5) − 3(2) = 14."
            ],
            "id": "precalculus.10.1e2",
            "topic": [
              9,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "What are the dimensions of a 2-by-3 matrix times a 3-by-4 matrix?",
            "options": [
              "2 by 4",
              "3 by 3",
              "4 by 2",
              "6 by 12"
            ],
            "answer": "2 by 4",
            "hint": "An augmented matrix stores coefficients and constants for a linear system.",
            "steps": [
              "An augmented matrix stores coefficients and constants for a linear system.",
              "The inner dimensions match. The outside dimensions describe the product."
            ],
            "id": "precalculus.10.1e3",
            "topic": [
              9,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "How many solutions satisfy both x + 2y = 5 and 2x + 4y = 10?",
            "options": [
              "0",
              "1",
              "2",
              "Infinitely many"
            ],
            "answer": "Infinitely many",
            "hint": "An augmented matrix stores coefficients and constants for a linear system.",
            "steps": [
              "An augmented matrix stores coefficients and constants for a linear system.",
              "The second equation duplicates twice the first. Any point on the line solves both."
            ],
            "id": "precalculus.10.1e4",
            "topic": [
              9,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "Which matrix has an inverse?",
            "options": [
              "[[1,2],[2,4]]",
              "[[3,0],[0,2]]",
              "[[0,1],[0,5]]",
              "[[1,1],[2,2]]"
            ],
            "answer": "[[3,0],[0,2]]",
            "hint": "Each entry of AB is the dot product of a row of A and a column of B.",
            "steps": [
              "Each entry of AB is the dot product of a row of A and a column of B.",
              "The diagonal matrix has determinant 6. The other determinants all vanish."
            ],
            "id": "precalculus.10.2e0",
            "topic": [
              9,
              1
            ]
          },
          {
            "type": "order",
            "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Find the image of ⟨2, 3⟩ under the matrix with rows [0, −1] and [1, 0].",
            "options": [
              "The first coordinate is 0(2) − 1(3) = −3.",
              "The second coordinate is 1(2) + 0(3) = 2.",
              "The image is ⟨−3, 2⟩. This linear transformation rotates each vector 90° counterclockwise."
            ],
            "answer": [
              "The first coordinate is 0(2) − 1(3) = −3.",
              "The second coordinate is 1(2) + 0(3) = 2.",
              "The image is ⟨−3, 2⟩. This linear transformation rotates each vector 90° counterclockwise."
            ],
            "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
            "steps": [
              "The first coordinate is 0(2) − 1(3) = −3.",
              "The second coordinate is 1(2) + 0(3) = 2.",
              "The image is ⟨−3, 2⟩. This linear transformation rotates each vector 90° counterclockwise."
            ],
            "id": "precalculus.10.2e1",
            "topic": [
              9,
              1
            ]
          },
          {
            "type": "choice",
            "prompt": "Which terms are needed for a proper fraction with denominator x²(x − 1)?",
            "options": [
              "A/x² + B/(x − 1)",
              "A/x + B/x² + C/(x − 1)",
              "A/x + B/(x − 1)²",
              "A/x³ + B/(x − 1)"
            ],
            "answer": "A/x + B/x² + C/(x − 1)",
            "hint": "Each entry of AB is the dot product of a row of A and a column of B.",
            "steps": [
              "Each entry of AB is the dot product of a row of A and a column of B.",
              "The repeated factor x contributes terms for both x and x²."
            ],
            "id": "precalculus.10.2e4",
            "topic": [
              9,
              1
            ]
          },
          {
            "type": "choice",
            "prompt": "In 5/[x(x + 5)] = A/x + B/(x + 5), what is A?",
            "options": [
              "−1",
              "1",
              "5",
              "0"
            ],
            "answer": "1",
            "hint": "Partial fraction decomposition rewrites a proper rational expression as a sum with simpler denominators.",
            "steps": [
              "Partial fraction decomposition rewrites a proper rational expression as a sum with simpler denominators.",
              "Clear denominators to get 5 = A(x + 5) + Bx. Set x = 0."
            ],
            "id": "precalculus.10.3e0",
            "topic": [
              9,
              2
            ]
          },
          {
            "type": "order",
            "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Decompose (3x + 1)/[(x − 1)(x + 1)].",
            "options": [
              "Write A/(x − 1) + B/(x + 1) and clear denominators to get 3x + 1 = A(x + 1) + B(x − 1).",
              "Set x = 1 to obtain A = 2 and x = −1 to obtain B = 1 in the polynomial identity.",
              "Thus the expression is 2/(x − 1) + 1/(x + 1) for x ≠ ±1."
            ],
            "answer": [
              "Write A/(x − 1) + B/(x + 1) and clear denominators to get 3x + 1 = A(x + 1) + B(x − 1).",
              "Set x = 1 to obtain A = 2 and x = −1 to obtain B = 1 in the polynomial identity.",
              "Thus the expression is 2/(x − 1) + 1/(x + 1) for x ≠ ±1."
            ],
            "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
            "steps": [
              "Write A/(x − 1) + B/(x + 1) and clear denominators to get 3x + 1 = A(x + 1) + B(x − 1).",
              "Set x = 1 to obtain A = 2 and x = −1 to obtain B = 1 in the polynomial identity.",
              "Thus the expression is 2/(x − 1) + 1/(x + 1) for x ≠ ±1."
            ],
            "id": "precalculus.10.3e1",
            "topic": [
              9,
              2
            ]
          },
          {
            "type": "choice",
            "prompt": "Solve x + y = 7 and 2x − y = 2.",
            "options": [
              "(4, 3)",
              "(2, 5)",
              "(3, 4)",
              "(5, 2)"
            ],
            "answer": "(3, 4)",
            "hint": "Partial fraction decomposition rewrites a proper rational expression as a sum with simpler denominators.",
            "steps": [
              "Partial fraction decomposition rewrites a proper rational expression as a sum with simpler denominators.",
              "Adding yields 3x = 9, and substituting x = 3 gives y = 4."
            ],
            "id": "precalculus.10.3e4",
            "topic": [
              9,
              2
            ]
          },
          {
            "type": "choice",
            "prompt": "What does the augmented row [0, 0, 0 | 5] imply?",
            "options": [
              "Three free variables",
              "A unique solution",
              "No solution",
              "Exactly five solutions"
            ],
            "answer": "No solution",
            "hint": "An augmented matrix stores coefficients and constants for a linear system.",
            "steps": [
              "An augmented matrix stores coefficients and constants for a linear system.",
              "The row represents the impossible equality 0 = 5."
            ],
            "id": "precalculus.9.er0.0",
            "topic": [
              9,
              0
            ]
          },
          {
            "type": "order",
            "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Solve x + y + z = 6, x − y + z = 2, and x + y − z = 0.",
            "options": [
              "Subtract the second equation from the first to get 2y = 4, so y = 2.",
              "Subtract the third equation from the first to get 2z = 6, so z = 3.",
              "Substitute into the first equation to find x = 1. All three equations hold at (1, 2, 3)."
            ],
            "answer": [
              "Subtract the second equation from the first to get 2y = 4, so y = 2.",
              "Subtract the third equation from the first to get 2z = 6, so z = 3.",
              "Substitute into the first equation to find x = 1. All three equations hold at (1, 2, 3)."
            ],
            "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
            "steps": [
              "Subtract the second equation from the first to get 2y = 4, so y = 2.",
              "Subtract the third equation from the first to get 2z = 6, so z = 3.",
              "Substitute into the first equation to find x = 1. All three equations hold at (1, 2, 3)."
            ],
            "id": "precalculus.9.er0.1",
            "topic": [
              9,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "What is the determinant of [[4,3],[2,5]]?",
            "options": [
              "26",
              "20",
              "14",
              "10"
            ],
            "answer": "14",
            "hint": "An augmented matrix stores coefficients and constants for a linear system.",
            "steps": [
              "An augmented matrix stores coefficients and constants for a linear system.",
              "Compute 4(5) − 3(2) = 14."
            ],
            "id": "precalculus.9.er0.2",
            "topic": [
              9,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "What are the dimensions of a 2-by-3 matrix times a 3-by-4 matrix?",
            "options": [
              "2 by 4",
              "3 by 3",
              "4 by 2",
              "6 by 12"
            ],
            "answer": "2 by 4",
            "hint": "An augmented matrix stores coefficients and constants for a linear system.",
            "steps": [
              "An augmented matrix stores coefficients and constants for a linear system.",
              "The inner dimensions match. The outside dimensions describe the product."
            ],
            "id": "precalculus.9.er0.3",
            "topic": [
              9,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "How many solutions satisfy both x + 2y = 5 and 2x + 4y = 10?",
            "options": [
              "0",
              "1",
              "2",
              "Infinitely many"
            ],
            "answer": "Infinitely many",
            "hint": "An augmented matrix stores coefficients and constants for a linear system.",
            "steps": [
              "An augmented matrix stores coefficients and constants for a linear system.",
              "The second equation duplicates twice the first. Any point on the line solves both."
            ],
            "id": "precalculus.9.er0.4",
            "topic": [
              9,
              0
            ]
          },
          {
            "type": "numeric",
            "prompt": "Write 63/[x(x + 9)] as A/x + B/(x + 9). Find A.",
            "answer": 7,
            "hint": "Multiply by the common denominator to get 63 = A(x + 9) + Bx. The polynomial identity can be evaluated at convenient x-values.",
            "steps": [
              "Multiply by the common denominator to get 63 = A(x + 9) + Bx. The polynomial identity can be evaluated at convenient x-values.",
              "At x = 0 the identity gives 63 = 9A."
            ],
            "id": "precalculus.9.eextra0.0.0",
            "topic": [
              9,
              2
            ]
          },
          {
            "type": "numeric",
            "prompt": "Write 63/[x(x + 9)] as A/x + B/(x + 9). Find B.",
            "answer": -7,
            "hint": "Multiply by the common denominator to get 63 = A(x + 9) + Bx. The polynomial identity can be evaluated at convenient x-values.",
            "steps": [
              "Multiply by the common denominator to get 63 = A(x + 9) + Bx. The polynomial identity can be evaluated at convenient x-values.",
              "The x-coefficient on the constant left side is zero, so B = −A."
            ],
            "id": "precalculus.9.eextra0.0.1",
            "topic": [
              9,
              2
            ]
          },
          {
            "type": "numeric",
            "prompt": "Write 63/[x(x + 9)] as A/x + B/(x + 9). At what x-value besides zero is the original fraction undefined?",
            "answer": -9,
            "hint": "Multiply by the common denominator to get 63 = A(x + 9) + Bx. The polynomial identity can be evaluated at convenient x-values.",
            "steps": [
              "Multiply by the common denominator to get 63 = A(x + 9) + Bx. The polynomial identity can be evaluated at convenient x-values.",
              "The second denominator factor x + 9 vanishes at −9."
            ],
            "id": "precalculus.9.eextra0.0.2",
            "topic": [
              9,
              2
            ]
          },
          {
            "type": "numeric",
            "prompt": "Write 99/[x(x + 11)] as A/x + B/(x + 11). Find A.",
            "answer": 9,
            "hint": "Multiply by the common denominator to get 99 = A(x + 11) + Bx. The polynomial identity can be evaluated at convenient x-values.",
            "steps": [
              "Multiply by the common denominator to get 99 = A(x + 11) + Bx. The polynomial identity can be evaluated at convenient x-values.",
              "At x = 0 the identity gives 99 = 11A."
            ],
            "id": "precalculus.9.eextra0.1.0",
            "topic": [
              9,
              2
            ]
          },
          {
            "type": "numeric",
            "prompt": "Write 99/[x(x + 11)] as A/x + B/(x + 11). Find B.",
            "answer": -9,
            "hint": "Multiply by the common denominator to get 99 = A(x + 11) + Bx. The polynomial identity can be evaluated at convenient x-values.",
            "steps": [
              "Multiply by the common denominator to get 99 = A(x + 11) + Bx. The polynomial identity can be evaluated at convenient x-values.",
              "The x-coefficient on the constant left side is zero, so B = −A."
            ],
            "id": "precalculus.9.eextra0.1.1",
            "topic": [
              9,
              2
            ]
          },
          {
            "type": "numeric",
            "prompt": "Write 99/[x(x + 11)] as A/x + B/(x + 11). At what x-value besides zero is the original fraction undefined?",
            "answer": -11,
            "hint": "Multiply by the common denominator to get 99 = A(x + 11) + Bx. The polynomial identity can be evaluated at convenient x-values.",
            "steps": [
              "Multiply by the common denominator to get 99 = A(x + 11) + Bx. The polynomial identity can be evaluated at convenient x-values.",
              "The second denominator factor x + 11 vanishes at −11."
            ],
            "id": "precalculus.9.eextra0.1.2",
            "topic": [
              9,
              2
            ]
          }
        ]
      }
    },
    {
      "title": "Sequences, series, and counting",
      "summary": "Represent discrete patterns, sum series, and use combinations to expand powers.",
      "lessons": [
        {
          "title": "Move between explicit and recursive rules",
          "body": "A sequence assigns a value to each positive integer index. An arithmetic sequence adds a common difference d, giving aₙ = a₁ + (n − 1)d. A geometric sequence multiplies by a common ratio r, giving aₙ = a₁r^(n−1). A recursion needs an initial value as well as a rule.",
          "example": "A theater's first row has 18 seats and each new row adds 3. Find row 14 and the total seats in rows 1 through 14.",
          "steps": [
            "Use a₁₄ = 18 + 13(3) = 57.",
            "Pair the first and last rows, then the second and next-to-last. Each pair has 18 + 57 = 75 seats.",
            "There are 7 pairs, so the total is 525. This is the formula Sₙ = n(a₁ + aₙ)/2."
          ],
          "activity": {
            "kind": "match",
            "title": "Match the results",
            "prompt": "Match each prompt with its correct result.",
            "pairs": [
              {
                "label": "A sequence starts with 5 and doubles each term. What is term 6?",
                "answer": "160"
              },
              {
                "label": "For a₁ = 10 and aₙ = aₙ₋₁ − 4, what is a₄?",
                "answer": "−2"
              },
              {
                "label": "What is 1 + 2 + ⋯ + 20?",
                "answer": "210"
              }
            ],
            "hint": "A sequence assigns a value to each positive integer index.",
            "solution": "Read the worked example again to check the method."
          },
          "questions": [
            {
              "type": "choice",
              "prompt": "A sequence starts with 5 and doubles each term. What is term 6?",
              "options": [
                "320",
                "80",
                "160",
                "30"
              ],
              "answer": "160",
              "hint": "A sequence assigns a value to each positive integer index.",
              "steps": [
                "A sequence assigns a value to each positive integer index.",
                "There are five multiplications by 2, so 5 × 2⁵ = 160."
              ],
              "id": "precalculus.11.1q0",
              "topic": [
                10,
                0
              ]
            },
            {
              "type": "order",
              "prompt": "Rebuild the worked solution in the sequence shown in your lesson. A theater's first row has 18 seats and each new row adds 3. Find row 14 and the total seats in rows 1 through 14.",
              "options": [
                "Use a₁₄ = 18 + 13(3) = 57.",
                "Pair the first and last rows, then the second and next-to-last. Each pair has 18 + 57 = 75 seats.",
                "There are 7 pairs, so the total is 525. This is the formula Sₙ = n(a₁ + aₙ)/2."
              ],
              "answer": [
                "Use a₁₄ = 18 + 13(3) = 57.",
                "Pair the first and last rows, then the second and next-to-last. Each pair has 18 + 57 = 75 seats.",
                "There are 7 pairs, so the total is 525. This is the formula Sₙ = n(a₁ + aₙ)/2."
              ],
              "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
              "steps": [
                "Use a₁₄ = 18 + 13(3) = 57.",
                "Pair the first and last rows, then the second and next-to-last. Each pair has 18 + 57 = 75 seats.",
                "There are 7 pairs, so the total is 525. This is the formula Sₙ = n(a₁ + aₙ)/2."
              ],
              "id": "precalculus.11.1q1",
              "topic": [
                10,
                0
              ]
            },
            {
              "type": "choice",
              "prompt": "For a₁ = 10 and aₙ = aₙ₋₁ − 4, what is a₄?",
              "options": [
                "−6",
                "−2",
                "2",
                "6"
              ],
              "answer": "−2",
              "hint": "A sequence assigns a value to each positive integer index.",
              "steps": [
                "A sequence assigns a value to each positive integer index.",
                "Subtract 4 three times to obtain 10, 6, 2, −2."
              ],
              "id": "precalculus.11.1q2",
              "topic": [
                10,
                0
              ]
            },
            {
              "type": "choice",
              "prompt": "What is 1 + 2 + ⋯ + 20?",
              "options": [
                "200",
                "210",
                "220",
                "190"
              ],
              "answer": "210",
              "hint": "A sequence assigns a value to each positive integer index.",
              "steps": [
                "A sequence assigns a value to each positive integer index.",
                "Pair the ends into ten sums of 21."
              ],
              "id": "precalculus.11.1q3",
              "topic": [
                10,
                0
              ]
            },
            {
              "type": "choice",
              "prompt": "Which infinite geometric series converges?",
              "options": [
                "3 + 6 + 12 + ⋯",
                "1 − 1 + 1 − ⋯",
                "8 − 4 + 2 − 1 + ⋯",
                "2 + 2 + 2 + ⋯"
              ],
              "answer": "8 − 4 + 2 − 1 + ⋯",
              "hint": "A sequence assigns a value to each positive integer index.",
              "steps": [
                "A sequence assigns a value to each positive integer index.",
                "Only the third series has a ratio with absolute value below one."
              ],
              "id": "precalculus.11.1q4",
              "topic": [
                10,
                0
              ]
            }
          ],
          "mathWise": {
            "id": "pXo0bG4iAyg",
            "title": "Geometric sequences"
          }
        },
        {
          "title": "Sum a geometric series",
          "body": "For Sₙ = a + ar + ⋯ + ar^(n−1), subtract rSₙ from Sₙ to cancel the inner terms. This gives Sₙ = a(1 − rⁿ)/(1 − r) when r ≠ 1. An infinite geometric series with nonzero first term converges precisely when |r| < 1, in which case its sum is a/(1 − r).",
          "example": "Find the infinite sum 12 − 4 + 4/3 − 4/9 + ⋯.",
          "steps": [
            "The ratio is −1/3, whose absolute value is below 1.",
            "Use S = 12/[1 − (−1/3)] = 12/(4/3).",
            "The sum is 9. The alternating partial sums approach it from opposite sides."
          ],
          "activity": {
            "kind": "match",
            "title": "Match the results",
            "prompt": "Match each prompt with its correct result.",
            "pairs": [
              {
                "label": "Find the sum 3 + 6 + 12 + 24 + 48.",
                "answer": "93"
              },
              {
                "label": "For a₁ = 10 and aₙ = aₙ₋₁ − 4, what is a₄?",
                "answer": "−2"
              },
              {
                "label": "What is 1 + 2 + ⋯ + 20?",
                "answer": "210"
              }
            ],
            "hint": "For Sₙ = a + ar + ⋯ + ar^(n−1), subtract rSₙ from Sₙ to cancel the inner terms.",
            "solution": "Read the worked example again to check the method."
          },
          "questions": [
            {
              "type": "choice",
              "prompt": "Find the sum 3 + 6 + 12 + 24 + 48.",
              "options": [
                "90",
                "93",
                "96",
                "99"
              ],
              "answer": "93",
              "hint": "For Sₙ = a + ar + ⋯ + ar^(n−1), subtract rSₙ from Sₙ to cancel the inner terms.",
              "steps": [
                "For Sₙ = a + ar + ⋯ + ar^(n−1), subtract rSₙ from Sₙ to cancel the inner terms.",
                "For five terms, S = 3(2⁵ − 1)/(2 − 1) = 93."
              ],
              "id": "precalculus.11.2q0",
              "topic": [
                10,
                1
              ]
            },
            {
              "type": "order",
              "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Find the infinite sum 12 − 4 + 4/3 − 4/9 + ⋯.",
              "options": [
                "The ratio is −1/3, whose absolute value is below 1.",
                "Use S = 12/[1 − (−1/3)] = 12/(4/3).",
                "The sum is 9. The alternating partial sums approach it from opposite sides."
              ],
              "answer": [
                "The ratio is −1/3, whose absolute value is below 1.",
                "Use S = 12/[1 − (−1/3)] = 12/(4/3).",
                "The sum is 9. The alternating partial sums approach it from opposite sides."
              ],
              "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
              "steps": [
                "The ratio is −1/3, whose absolute value is below 1.",
                "Use S = 12/[1 − (−1/3)] = 12/(4/3).",
                "The sum is 9. The alternating partial sums approach it from opposite sides."
              ],
              "id": "precalculus.11.2q1",
              "topic": [
                10,
                1
              ]
            },
            {
              "type": "choice",
              "prompt": "What is 1 + 2 + ⋯ + 20?",
              "options": [
                "200",
                "210",
                "220",
                "190"
              ],
              "answer": "210",
              "hint": "For Sₙ = a + ar + ⋯ + ar^(n−1), subtract rSₙ from Sₙ to cancel the inner terms.",
              "steps": [
                "For Sₙ = a + ar + ⋯ + ar^(n−1), subtract rSₙ from Sₙ to cancel the inner terms.",
                "Pair the ends into ten sums of 21."
              ],
              "id": "precalculus.11.2q2",
              "topic": [
                10,
                1
              ]
            },
            {
              "type": "choice",
              "prompt": "Which infinite geometric series converges?",
              "options": [
                "3 + 6 + 12 + ⋯",
                "1 − 1 + 1 − ⋯",
                "8 − 4 + 2 − 1 + ⋯",
                "2 + 2 + 2 + ⋯"
              ],
              "answer": "8 − 4 + 2 − 1 + ⋯",
              "hint": "For Sₙ = a + ar + ⋯ + ar^(n−1), subtract rSₙ from Sₙ to cancel the inner terms.",
              "steps": [
                "For Sₙ = a + ar + ⋯ + ar^(n−1), subtract rSₙ from Sₙ to cancel the inner terms.",
                "Only the third series has a ratio with absolute value below one."
              ],
              "id": "precalculus.11.2q3",
              "topic": [
                10,
                1
              ]
            },
            {
              "type": "choice",
              "prompt": "How many ways can gold, silver and bronze be awarded among 6 finalists, with no ties?",
              "options": [
                "20",
                "18",
                "216",
                "120"
              ],
              "answer": "120",
              "hint": "For Sₙ = a + ar + ⋯ + ar^(n−1), subtract rSₙ from Sₙ to cancel the inner terms.",
              "steps": [
                "For Sₙ = a + ar + ⋯ + ar^(n−1), subtract rSₙ from Sₙ to cancel the inner terms.",
                "The awards are distinct. Multiply 6 × 5 × 4 = 120."
              ],
              "id": "precalculus.11.2q4",
              "topic": [
                10,
                1
              ]
            }
          ],
          "mathWise": {
            "id": "CecgFWTg9pQ",
            "title": "Geometric series and convergence"
          }
        },
        {
          "title": "Count selections and expand binomials",
          "body": "A permutation counts ordered selections. A combination counts selections where order is irrelevant, giving C(n,k) = n!/[k!(n − k)!]. In (a + b)ⁿ, the term with b to power k is C(n,k)a^(n−k)bᵏ because you choose k of the n factors to contribute a b.",
          "example": "Find the coefficient of x³ in (2 + x)⁵.",
          "steps": [
            "To get x³, choose x from exactly 3 of the 5 factors. The number of choices is C(5,3) = 10.",
            "The remaining two factors each contribute a 2.",
            "Multiply 10 by 2² to obtain coefficient 40."
          ],
          "activity": {
            "kind": "match",
            "title": "Match the results",
            "prompt": "Match each prompt with its correct result.",
            "pairs": [
              {
                "label": "How many distinct committees of 3 can be chosen from 8 people?",
                "answer": "56"
              },
              {
                "label": "For a₁ = 10 and aₙ = aₙ₋₁ − 4, what is a₄?",
                "answer": "−2"
              },
              {
                "label": "What is 1 + 2 + ⋯ + 20?",
                "answer": "210"
              }
            ],
            "hint": "A permutation counts ordered selections.",
            "solution": "Read the worked example again to check the method."
          },
          "questions": [
            {
              "type": "choice",
              "prompt": "How many distinct committees of 3 can be chosen from 8 people?",
              "options": [
                "336",
                "24",
                "56",
                "512"
              ],
              "answer": "56",
              "hint": "A permutation counts ordered selections.",
              "steps": [
                "A permutation counts ordered selections.",
                "Order does not matter, so use C(8,3) = (8 × 7 × 6)/(3 × 2 × 1) = 56."
              ],
              "id": "precalculus.11.3q0",
              "topic": [
                10,
                2
              ]
            },
            {
              "type": "order",
              "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Find the coefficient of x³ in (2 + x)⁵.",
              "options": [
                "To get x³, choose x from exactly 3 of the 5 factors. The number of choices is C(5,3) = 10.",
                "The remaining two factors each contribute a 2.",
                "Multiply 10 by 2² to obtain coefficient 40."
              ],
              "answer": [
                "To get x³, choose x from exactly 3 of the 5 factors. The number of choices is C(5,3) = 10.",
                "The remaining two factors each contribute a 2.",
                "Multiply 10 by 2² to obtain coefficient 40."
              ],
              "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
              "steps": [
                "To get x³, choose x from exactly 3 of the 5 factors. The number of choices is C(5,3) = 10.",
                "The remaining two factors each contribute a 2.",
                "Multiply 10 by 2² to obtain coefficient 40."
              ],
              "id": "precalculus.11.3q1",
              "topic": [
                10,
                2
              ]
            },
            {
              "type": "choice",
              "prompt": "Which infinite geometric series converges?",
              "options": [
                "3 + 6 + 12 + ⋯",
                "1 − 1 + 1 − ⋯",
                "8 − 4 + 2 − 1 + ⋯",
                "2 + 2 + 2 + ⋯"
              ],
              "answer": "8 − 4 + 2 − 1 + ⋯",
              "hint": "A permutation counts ordered selections.",
              "steps": [
                "A permutation counts ordered selections.",
                "Only the third series has a ratio with absolute value below one."
              ],
              "id": "precalculus.11.3q2",
              "topic": [
                10,
                2
              ]
            },
            {
              "type": "choice",
              "prompt": "How many ways can gold, silver and bronze be awarded among 6 finalists, with no ties?",
              "options": [
                "20",
                "18",
                "216",
                "120"
              ],
              "answer": "120",
              "hint": "A permutation counts ordered selections.",
              "steps": [
                "A permutation counts ordered selections.",
                "The awards are distinct. Multiply 6 × 5 × 4 = 120."
              ],
              "id": "precalculus.11.3q3",
              "topic": [
                10,
                2
              ]
            },
            {
              "type": "choice",
              "prompt": "What is the coefficient of x² in (1 + x)⁶?",
              "options": [
                "15",
                "12",
                "30",
                "6"
              ],
              "answer": "15",
              "hint": "A permutation counts ordered selections.",
              "steps": [
                "A permutation counts ordered selections.",
                "Choose the two factors that contribute x, giving C(6,2) = 15."
              ],
              "id": "precalculus.11.3q4",
              "topic": [
                10,
                2
              ]
            }
          ],
          "mathWise": {
            "id": "nBY_vpjT67E",
            "title": "Binomial theorem and combinations"
          }
        },
        {
          "title": "Prove a pattern by induction",
          "body": "Induction establishes a statement for every integer from a starting point onward. Verify the base case. Then assume the statement for an arbitrary k and prove it for k + 1 using that assumption. Both steps are necessary to extend the argument to the entire sequence.",
          "example": "Prove 1 + 3 + ⋯ + (2n − 1) = n² for n ≥ 1.",
          "steps": [
            "For n = 1, the sum is 1 = 1².",
            "Assume the sum of the first k odd numbers is k². The next odd number is 2k + 1.",
            "The new sum is k² + 2k + 1 = (k + 1)². Induction proves the formula."
          ],
          "activity": {
            "kind": "match",
            "title": "Match the results",
            "prompt": "Match each prompt with its correct result.",
            "pairs": [
              {
                "label": "To extend the formula 1 + 2 + ⋯ + k = k(k + 1)/2 to k + 1, what term do you add to both sides?",
                "answer": "k + 1"
              },
              {
                "label": "For a₁ = 10 and aₙ = aₙ₋₁ − 4, what is a₄?",
                "answer": "−2"
              },
              {
                "label": "What is 1 + 2 + ⋯ + 20?",
                "answer": "210"
              }
            ],
            "hint": "Induction establishes a statement for every integer from a starting point onward.",
            "solution": "Read the worked example again to check the method."
          },
          "questions": [
            {
              "type": "choice",
              "prompt": "To extend the formula 1 + 2 + ⋯ + k = k(k + 1)/2 to k + 1, what term do you add to both sides?",
              "options": [
                "k",
                "2k + 1",
                "(k + 1)²",
                "k + 1"
              ],
              "answer": "k + 1",
              "hint": "Induction establishes a statement for every integer from a starting point onward.",
              "steps": [
                "Induction establishes a statement for every integer from a starting point onward.",
                "The next term in the sequence of positive integers is k + 1."
              ],
              "id": "precalculus.11.4q0",
              "topic": [
                10,
                3
              ]
            },
            {
              "type": "order",
              "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Prove 1 + 3 + ⋯ + (2n − 1) = n² for n ≥ 1.",
              "options": [
                "For n = 1, the sum is 1 = 1².",
                "Assume the sum of the first k odd numbers is k². The next odd number is 2k + 1.",
                "The new sum is k² + 2k + 1 = (k + 1)². Induction proves the formula."
              ],
              "answer": [
                "For n = 1, the sum is 1 = 1².",
                "Assume the sum of the first k odd numbers is k². The next odd number is 2k + 1.",
                "The new sum is k² + 2k + 1 = (k + 1)². Induction proves the formula."
              ],
              "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
              "steps": [
                "For n = 1, the sum is 1 = 1².",
                "Assume the sum of the first k odd numbers is k². The next odd number is 2k + 1.",
                "The new sum is k² + 2k + 1 = (k + 1)². Induction proves the formula."
              ],
              "id": "precalculus.11.4q1",
              "topic": [
                10,
                3
              ]
            },
            {
              "type": "choice",
              "prompt": "How many ways can gold, silver and bronze be awarded among 6 finalists, with no ties?",
              "options": [
                "20",
                "18",
                "216",
                "120"
              ],
              "answer": "120",
              "hint": "Induction establishes a statement for every integer from a starting point onward.",
              "steps": [
                "Induction establishes a statement for every integer from a starting point onward.",
                "The awards are distinct. Multiply 6 × 5 × 4 = 120."
              ],
              "id": "precalculus.11.4q2",
              "topic": [
                10,
                3
              ]
            },
            {
              "type": "choice",
              "prompt": "What is the coefficient of x² in (1 + x)⁶?",
              "options": [
                "15",
                "12",
                "30",
                "6"
              ],
              "answer": "15",
              "hint": "Induction establishes a statement for every integer from a starting point onward.",
              "steps": [
                "Induction establishes a statement for every integer from a starting point onward.",
                "Choose the two factors that contribute x, giving C(6,2) = 15."
              ],
              "id": "precalculus.11.4q3",
              "topic": [
                10,
                3
              ]
            },
            {
              "type": "choice",
              "prompt": "For a₁ = 10 and aₙ = aₙ₋₁ − 4, what is a₄?",
              "options": [
                "−6",
                "−2",
                "2",
                "6"
              ],
              "answer": "−2",
              "hint": "Induction establishes a statement for every integer from a starting point onward.",
              "steps": [
                "Induction establishes a statement for every integer from a starting point onward.",
                "Subtract 4 three times to obtain 10, 6, 2, −2."
              ],
              "id": "precalculus.11.4q4",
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
            "prompt": "A sequence starts with 5 and doubles each term. What is term 6?",
            "options": [
              "320",
              "80",
              "160",
              "30"
            ],
            "answer": "160",
            "hint": "A sequence assigns a value to each positive integer index.",
            "steps": [
              "A sequence assigns a value to each positive integer index.",
              "There are five multiplications by 2, so 5 × 2⁵ = 160."
            ],
            "id": "precalculus.11.1p0",
            "topic": [
              10,
              0
            ]
          },
          {
            "type": "order",
            "prompt": "Rebuild the worked solution in the sequence shown in your lesson. A theater's first row has 18 seats and each new row adds 3. Find row 14 and the total seats in rows 1 through 14.",
            "options": [
              "Use a₁₄ = 18 + 13(3) = 57.",
              "Pair the first and last rows, then the second and next-to-last. Each pair has 18 + 57 = 75 seats.",
              "There are 7 pairs, so the total is 525. This is the formula Sₙ = n(a₁ + aₙ)/2."
            ],
            "answer": [
              "Use a₁₄ = 18 + 13(3) = 57.",
              "Pair the first and last rows, then the second and next-to-last. Each pair has 18 + 57 = 75 seats.",
              "There are 7 pairs, so the total is 525. This is the formula Sₙ = n(a₁ + aₙ)/2."
            ],
            "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
            "steps": [
              "Use a₁₄ = 18 + 13(3) = 57.",
              "Pair the first and last rows, then the second and next-to-last. Each pair has 18 + 57 = 75 seats.",
              "There are 7 pairs, so the total is 525. This is the formula Sₙ = n(a₁ + aₙ)/2."
            ],
            "id": "precalculus.11.1p1",
            "topic": [
              10,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "For a₁ = 10 and aₙ = aₙ₋₁ − 4, what is a₄?",
            "options": [
              "−6",
              "−2",
              "2",
              "6"
            ],
            "answer": "−2",
            "hint": "A sequence assigns a value to each positive integer index.",
            "steps": [
              "A sequence assigns a value to each positive integer index.",
              "Subtract 4 three times to obtain 10, 6, 2, −2."
            ],
            "id": "precalculus.11.1p2",
            "topic": [
              10,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "What is 1 + 2 + ⋯ + 20?",
            "options": [
              "200",
              "210",
              "220",
              "190"
            ],
            "answer": "210",
            "hint": "A sequence assigns a value to each positive integer index.",
            "steps": [
              "A sequence assigns a value to each positive integer index.",
              "Pair the ends into ten sums of 21."
            ],
            "id": "precalculus.11.1p3",
            "topic": [
              10,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "Which infinite geometric series converges?",
            "options": [
              "3 + 6 + 12 + ⋯",
              "1 − 1 + 1 − ⋯",
              "8 − 4 + 2 − 1 + ⋯",
              "2 + 2 + 2 + ⋯"
            ],
            "answer": "8 − 4 + 2 − 1 + ⋯",
            "hint": "A sequence assigns a value to each positive integer index.",
            "steps": [
              "A sequence assigns a value to each positive integer index.",
              "Only the third series has a ratio with absolute value below one."
            ],
            "id": "precalculus.11.1p4",
            "topic": [
              10,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "Find the sum 3 + 6 + 12 + 24 + 48.",
            "options": [
              "90",
              "93",
              "96",
              "99"
            ],
            "answer": "93",
            "hint": "For Sₙ = a + ar + ⋯ + ar^(n−1), subtract rSₙ from Sₙ to cancel the inner terms.",
            "steps": [
              "For Sₙ = a + ar + ⋯ + ar^(n−1), subtract rSₙ from Sₙ to cancel the inner terms.",
              "For five terms, S = 3(2⁵ − 1)/(2 − 1) = 93."
            ],
            "id": "precalculus.11.2p0",
            "topic": [
              10,
              1
            ]
          },
          {
            "type": "order",
            "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Find the infinite sum 12 − 4 + 4/3 − 4/9 + ⋯.",
            "options": [
              "The ratio is −1/3, whose absolute value is below 1.",
              "Use S = 12/[1 − (−1/3)] = 12/(4/3).",
              "The sum is 9. The alternating partial sums approach it from opposite sides."
            ],
            "answer": [
              "The ratio is −1/3, whose absolute value is below 1.",
              "Use S = 12/[1 − (−1/3)] = 12/(4/3).",
              "The sum is 9. The alternating partial sums approach it from opposite sides."
            ],
            "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
            "steps": [
              "The ratio is −1/3, whose absolute value is below 1.",
              "Use S = 12/[1 − (−1/3)] = 12/(4/3).",
              "The sum is 9. The alternating partial sums approach it from opposite sides."
            ],
            "id": "precalculus.11.2p1",
            "topic": [
              10,
              1
            ]
          },
          {
            "type": "choice",
            "prompt": "How many ways can gold, silver and bronze be awarded among 6 finalists, with no ties?",
            "options": [
              "20",
              "18",
              "216",
              "120"
            ],
            "answer": "120",
            "hint": "For Sₙ = a + ar + ⋯ + ar^(n−1), subtract rSₙ from Sₙ to cancel the inner terms.",
            "steps": [
              "For Sₙ = a + ar + ⋯ + ar^(n−1), subtract rSₙ from Sₙ to cancel the inner terms.",
              "The awards are distinct. Multiply 6 × 5 × 4 = 120."
            ],
            "id": "precalculus.11.2p4",
            "topic": [
              10,
              1
            ]
          },
          {
            "type": "choice",
            "prompt": "How many distinct committees of 3 can be chosen from 8 people?",
            "options": [
              "336",
              "24",
              "56",
              "512"
            ],
            "answer": "56",
            "hint": "A permutation counts ordered selections.",
            "steps": [
              "A permutation counts ordered selections.",
              "Order does not matter, so use C(8,3) = (8 × 7 × 6)/(3 × 2 × 1) = 56."
            ],
            "id": "precalculus.11.3p0",
            "topic": [
              10,
              2
            ]
          },
          {
            "type": "order",
            "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Find the coefficient of x³ in (2 + x)⁵.",
            "options": [
              "To get x³, choose x from exactly 3 of the 5 factors. The number of choices is C(5,3) = 10.",
              "The remaining two factors each contribute a 2.",
              "Multiply 10 by 2² to obtain coefficient 40."
            ],
            "answer": [
              "To get x³, choose x from exactly 3 of the 5 factors. The number of choices is C(5,3) = 10.",
              "The remaining two factors each contribute a 2.",
              "Multiply 10 by 2² to obtain coefficient 40."
            ],
            "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
            "steps": [
              "To get x³, choose x from exactly 3 of the 5 factors. The number of choices is C(5,3) = 10.",
              "The remaining two factors each contribute a 2.",
              "Multiply 10 by 2² to obtain coefficient 40."
            ],
            "id": "precalculus.11.3p1",
            "topic": [
              10,
              2
            ]
          },
          {
            "type": "choice",
            "prompt": "What is the coefficient of x² in (1 + x)⁶?",
            "options": [
              "15",
              "12",
              "30",
              "6"
            ],
            "answer": "15",
            "hint": "A permutation counts ordered selections.",
            "steps": [
              "A permutation counts ordered selections.",
              "Choose the two factors that contribute x, giving C(6,2) = 15."
            ],
            "id": "precalculus.11.3p4",
            "topic": [
              10,
              2
            ]
          },
          {
            "type": "choice",
            "prompt": "To extend the formula 1 + 2 + ⋯ + k = k(k + 1)/2 to k + 1, what term do you add to both sides?",
            "options": [
              "k",
              "2k + 1",
              "(k + 1)²",
              "k + 1"
            ],
            "answer": "k + 1",
            "hint": "Induction establishes a statement for every integer from a starting point onward.",
            "steps": [
              "Induction establishes a statement for every integer from a starting point onward.",
              "The next term in the sequence of positive integers is k + 1."
            ],
            "id": "precalculus.11.4p0",
            "topic": [
              10,
              3
            ]
          },
          {
            "type": "order",
            "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Prove 1 + 3 + ⋯ + (2n − 1) = n² for n ≥ 1.",
            "options": [
              "For n = 1, the sum is 1 = 1².",
              "Assume the sum of the first k odd numbers is k². The next odd number is 2k + 1.",
              "The new sum is k² + 2k + 1 = (k + 1)². Induction proves the formula."
            ],
            "answer": [
              "For n = 1, the sum is 1 = 1².",
              "Assume the sum of the first k odd numbers is k². The next odd number is 2k + 1.",
              "The new sum is k² + 2k + 1 = (k + 1)². Induction proves the formula."
            ],
            "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
            "steps": [
              "For n = 1, the sum is 1 = 1².",
              "Assume the sum of the first k odd numbers is k². The next odd number is 2k + 1.",
              "The new sum is k² + 2k + 1 = (k + 1)². Induction proves the formula."
            ],
            "id": "precalculus.11.4p1",
            "topic": [
              10,
              3
            ]
          },
          {
            "type": "numeric",
            "prompt": "From 7 distinct club members, choose a three-person committee. How many unordered committees are possible?",
            "answer": 35,
            "hint": "An unordered selection counts each subset once. An ordered selection counts its six possible permutations separately.",
            "steps": [
              "An unordered selection counts each subset once. An ordered selection counts its six possible permutations separately.",
              "Compute the binomial coefficient by dividing the ordered count by 6."
            ],
            "id": "precalculus.10.pextra0.0.0",
            "topic": [
              10,
              2
            ]
          },
          {
            "type": "numeric",
            "prompt": "From 7 distinct club members, choose a three-person committee. How many ordered selections are possible?",
            "answer": 210,
            "hint": "An unordered selection counts each subset once. An ordered selection counts its six possible permutations separately.",
            "steps": [
              "An unordered selection counts each subset once. An ordered selection counts its six possible permutations separately.",
              "Choose the first, second, and third people successively without replacing anyone."
            ],
            "id": "precalculus.10.pextra0.0.1",
            "topic": [
              10,
              2
            ]
          },
          {
            "type": "numeric",
            "prompt": "From 7 distinct club members, choose a three-person committee. How many committees include a specified member?",
            "answer": 15,
            "hint": "An unordered selection counts each subset once. An ordered selection counts its six possible permutations separately.",
            "steps": [
              "An unordered selection counts each subset once. An ordered selection counts its six possible permutations separately.",
              "With the specified member included, choose two from the remaining 6."
            ],
            "id": "precalculus.10.pextra0.0.2",
            "topic": [
              10,
              2
            ]
          },
          {
            "type": "numeric",
            "prompt": "From 9 distinct club members, choose a three-person committee. How many unordered committees are possible?",
            "answer": 84,
            "hint": "An unordered selection counts each subset once. An ordered selection counts its six possible permutations separately.",
            "steps": [
              "An unordered selection counts each subset once. An ordered selection counts its six possible permutations separately.",
              "Compute the binomial coefficient by dividing the ordered count by 6."
            ],
            "id": "precalculus.10.pextra0.1.0",
            "topic": [
              10,
              2
            ]
          },
          {
            "type": "numeric",
            "prompt": "From 9 distinct club members, choose a three-person committee. How many ordered selections are possible?",
            "answer": 504,
            "hint": "An unordered selection counts each subset once. An ordered selection counts its six possible permutations separately.",
            "steps": [
              "An unordered selection counts each subset once. An ordered selection counts its six possible permutations separately.",
              "Choose the first, second, and third people successively without replacing anyone."
            ],
            "id": "precalculus.10.pextra0.1.1",
            "topic": [
              10,
              2
            ]
          },
          {
            "type": "numeric",
            "prompt": "From 9 distinct club members, choose a three-person committee. How many committees include a specified member?",
            "answer": 28,
            "hint": "An unordered selection counts each subset once. An ordered selection counts its six possible permutations separately.",
            "steps": [
              "An unordered selection counts each subset once. An ordered selection counts its six possible permutations separately.",
              "With the specified member included, choose two from the remaining 8."
            ],
            "id": "precalculus.10.pextra0.1.2",
            "topic": [
              10,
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
            "prompt": "A sequence starts with 5 and doubles each term. What is term 6?",
            "options": [
              "320",
              "80",
              "160",
              "30"
            ],
            "answer": "160",
            "hint": "A sequence assigns a value to each positive integer index.",
            "steps": [
              "A sequence assigns a value to each positive integer index.",
              "There are five multiplications by 2, so 5 × 2⁵ = 160."
            ],
            "id": "precalculus.11.1e0",
            "topic": [
              10,
              0
            ]
          },
          {
            "type": "order",
            "prompt": "Rebuild the worked solution in the sequence shown in your lesson. A theater's first row has 18 seats and each new row adds 3. Find row 14 and the total seats in rows 1 through 14.",
            "options": [
              "Use a₁₄ = 18 + 13(3) = 57.",
              "Pair the first and last rows, then the second and next-to-last. Each pair has 18 + 57 = 75 seats.",
              "There are 7 pairs, so the total is 525. This is the formula Sₙ = n(a₁ + aₙ)/2."
            ],
            "answer": [
              "Use a₁₄ = 18 + 13(3) = 57.",
              "Pair the first and last rows, then the second and next-to-last. Each pair has 18 + 57 = 75 seats.",
              "There are 7 pairs, so the total is 525. This is the formula Sₙ = n(a₁ + aₙ)/2."
            ],
            "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
            "steps": [
              "Use a₁₄ = 18 + 13(3) = 57.",
              "Pair the first and last rows, then the second and next-to-last. Each pair has 18 + 57 = 75 seats.",
              "There are 7 pairs, so the total is 525. This is the formula Sₙ = n(a₁ + aₙ)/2."
            ],
            "id": "precalculus.11.1e1",
            "topic": [
              10,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "For a₁ = 10 and aₙ = aₙ₋₁ − 4, what is a₄?",
            "options": [
              "−6",
              "−2",
              "2",
              "6"
            ],
            "answer": "−2",
            "hint": "A sequence assigns a value to each positive integer index.",
            "steps": [
              "A sequence assigns a value to each positive integer index.",
              "Subtract 4 three times to obtain 10, 6, 2, −2."
            ],
            "id": "precalculus.11.1e2",
            "topic": [
              10,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "What is 1 + 2 + ⋯ + 20?",
            "options": [
              "200",
              "210",
              "220",
              "190"
            ],
            "answer": "210",
            "hint": "A sequence assigns a value to each positive integer index.",
            "steps": [
              "A sequence assigns a value to each positive integer index.",
              "Pair the ends into ten sums of 21."
            ],
            "id": "precalculus.11.1e3",
            "topic": [
              10,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "Which infinite geometric series converges?",
            "options": [
              "3 + 6 + 12 + ⋯",
              "1 − 1 + 1 − ⋯",
              "8 − 4 + 2 − 1 + ⋯",
              "2 + 2 + 2 + ⋯"
            ],
            "answer": "8 − 4 + 2 − 1 + ⋯",
            "hint": "A sequence assigns a value to each positive integer index.",
            "steps": [
              "A sequence assigns a value to each positive integer index.",
              "Only the third series has a ratio with absolute value below one."
            ],
            "id": "precalculus.11.1e4",
            "topic": [
              10,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "Find the sum 3 + 6 + 12 + 24 + 48.",
            "options": [
              "90",
              "93",
              "96",
              "99"
            ],
            "answer": "93",
            "hint": "For Sₙ = a + ar + ⋯ + ar^(n−1), subtract rSₙ from Sₙ to cancel the inner terms.",
            "steps": [
              "For Sₙ = a + ar + ⋯ + ar^(n−1), subtract rSₙ from Sₙ to cancel the inner terms.",
              "For five terms, S = 3(2⁵ − 1)/(2 − 1) = 93."
            ],
            "id": "precalculus.11.2e0",
            "topic": [
              10,
              1
            ]
          },
          {
            "type": "order",
            "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Find the infinite sum 12 − 4 + 4/3 − 4/9 + ⋯.",
            "options": [
              "The ratio is −1/3, whose absolute value is below 1.",
              "Use S = 12/[1 − (−1/3)] = 12/(4/3).",
              "The sum is 9. The alternating partial sums approach it from opposite sides."
            ],
            "answer": [
              "The ratio is −1/3, whose absolute value is below 1.",
              "Use S = 12/[1 − (−1/3)] = 12/(4/3).",
              "The sum is 9. The alternating partial sums approach it from opposite sides."
            ],
            "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
            "steps": [
              "The ratio is −1/3, whose absolute value is below 1.",
              "Use S = 12/[1 − (−1/3)] = 12/(4/3).",
              "The sum is 9. The alternating partial sums approach it from opposite sides."
            ],
            "id": "precalculus.11.2e1",
            "topic": [
              10,
              1
            ]
          },
          {
            "type": "choice",
            "prompt": "How many ways can gold, silver and bronze be awarded among 6 finalists, with no ties?",
            "options": [
              "20",
              "18",
              "216",
              "120"
            ],
            "answer": "120",
            "hint": "For Sₙ = a + ar + ⋯ + ar^(n−1), subtract rSₙ from Sₙ to cancel the inner terms.",
            "steps": [
              "For Sₙ = a + ar + ⋯ + ar^(n−1), subtract rSₙ from Sₙ to cancel the inner terms.",
              "The awards are distinct. Multiply 6 × 5 × 4 = 120."
            ],
            "id": "precalculus.11.2e4",
            "topic": [
              10,
              1
            ]
          },
          {
            "type": "choice",
            "prompt": "How many distinct committees of 3 can be chosen from 8 people?",
            "options": [
              "336",
              "24",
              "56",
              "512"
            ],
            "answer": "56",
            "hint": "A permutation counts ordered selections.",
            "steps": [
              "A permutation counts ordered selections.",
              "Order does not matter, so use C(8,3) = (8 × 7 × 6)/(3 × 2 × 1) = 56."
            ],
            "id": "precalculus.11.3e0",
            "topic": [
              10,
              2
            ]
          },
          {
            "type": "order",
            "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Find the coefficient of x³ in (2 + x)⁵.",
            "options": [
              "To get x³, choose x from exactly 3 of the 5 factors. The number of choices is C(5,3) = 10.",
              "The remaining two factors each contribute a 2.",
              "Multiply 10 by 2² to obtain coefficient 40."
            ],
            "answer": [
              "To get x³, choose x from exactly 3 of the 5 factors. The number of choices is C(5,3) = 10.",
              "The remaining two factors each contribute a 2.",
              "Multiply 10 by 2² to obtain coefficient 40."
            ],
            "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
            "steps": [
              "To get x³, choose x from exactly 3 of the 5 factors. The number of choices is C(5,3) = 10.",
              "The remaining two factors each contribute a 2.",
              "Multiply 10 by 2² to obtain coefficient 40."
            ],
            "id": "precalculus.11.3e1",
            "topic": [
              10,
              2
            ]
          },
          {
            "type": "choice",
            "prompt": "What is the coefficient of x² in (1 + x)⁶?",
            "options": [
              "15",
              "12",
              "30",
              "6"
            ],
            "answer": "15",
            "hint": "A permutation counts ordered selections.",
            "steps": [
              "A permutation counts ordered selections.",
              "Choose the two factors that contribute x, giving C(6,2) = 15."
            ],
            "id": "precalculus.11.3e4",
            "topic": [
              10,
              2
            ]
          },
          {
            "type": "choice",
            "prompt": "To extend the formula 1 + 2 + ⋯ + k = k(k + 1)/2 to k + 1, what term do you add to both sides?",
            "options": [
              "k",
              "2k + 1",
              "(k + 1)²",
              "k + 1"
            ],
            "answer": "k + 1",
            "hint": "Induction establishes a statement for every integer from a starting point onward.",
            "steps": [
              "Induction establishes a statement for every integer from a starting point onward.",
              "The next term in the sequence of positive integers is k + 1."
            ],
            "id": "precalculus.11.4e0",
            "topic": [
              10,
              3
            ]
          },
          {
            "type": "order",
            "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Prove 1 + 3 + ⋯ + (2n − 1) = n² for n ≥ 1.",
            "options": [
              "For n = 1, the sum is 1 = 1².",
              "Assume the sum of the first k odd numbers is k². The next odd number is 2k + 1.",
              "The new sum is k² + 2k + 1 = (k + 1)². Induction proves the formula."
            ],
            "answer": [
              "For n = 1, the sum is 1 = 1².",
              "Assume the sum of the first k odd numbers is k². The next odd number is 2k + 1.",
              "The new sum is k² + 2k + 1 = (k + 1)². Induction proves the formula."
            ],
            "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
            "steps": [
              "For n = 1, the sum is 1 = 1².",
              "Assume the sum of the first k odd numbers is k². The next odd number is 2k + 1.",
              "The new sum is k² + 2k + 1 = (k + 1)². Induction proves the formula."
            ],
            "id": "precalculus.11.4e1",
            "topic": [
              10,
              3
            ]
          },
          {
            "type": "choice",
            "prompt": "A sequence starts with 5 and doubles each term. What is term 6?",
            "options": [
              "320",
              "80",
              "160",
              "30"
            ],
            "answer": "160",
            "hint": "A sequence assigns a value to each positive integer index.",
            "steps": [
              "A sequence assigns a value to each positive integer index.",
              "There are five multiplications by 2, so 5 × 2⁵ = 160."
            ],
            "id": "precalculus.10.er0.0",
            "topic": [
              10,
              0
            ]
          },
          {
            "type": "order",
            "prompt": "Rebuild the worked solution in the sequence shown in your lesson. A theater's first row has 18 seats and each new row adds 3. Find row 14 and the total seats in rows 1 through 14.",
            "options": [
              "Use a₁₄ = 18 + 13(3) = 57.",
              "Pair the first and last rows, then the second and next-to-last. Each pair has 18 + 57 = 75 seats.",
              "There are 7 pairs, so the total is 525. This is the formula Sₙ = n(a₁ + aₙ)/2."
            ],
            "answer": [
              "Use a₁₄ = 18 + 13(3) = 57.",
              "Pair the first and last rows, then the second and next-to-last. Each pair has 18 + 57 = 75 seats.",
              "There are 7 pairs, so the total is 525. This is the formula Sₙ = n(a₁ + aₙ)/2."
            ],
            "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
            "steps": [
              "Use a₁₄ = 18 + 13(3) = 57.",
              "Pair the first and last rows, then the second and next-to-last. Each pair has 18 + 57 = 75 seats.",
              "There are 7 pairs, so the total is 525. This is the formula Sₙ = n(a₁ + aₙ)/2."
            ],
            "id": "precalculus.10.er0.1",
            "topic": [
              10,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "For a₁ = 10 and aₙ = aₙ₋₁ − 4, what is a₄?",
            "options": [
              "−6",
              "−2",
              "2",
              "6"
            ],
            "answer": "−2",
            "hint": "A sequence assigns a value to each positive integer index.",
            "steps": [
              "A sequence assigns a value to each positive integer index.",
              "Subtract 4 three times to obtain 10, 6, 2, −2."
            ],
            "id": "precalculus.10.er0.2",
            "topic": [
              10,
              0
            ]
          },
          {
            "type": "numeric",
            "prompt": "From 11 distinct club members, choose a three-person committee. How many unordered committees are possible?",
            "answer": 165,
            "hint": "An unordered selection counts each subset once. An ordered selection counts its six possible permutations separately.",
            "steps": [
              "An unordered selection counts each subset once. An ordered selection counts its six possible permutations separately.",
              "Compute the binomial coefficient by dividing the ordered count by 6."
            ],
            "id": "precalculus.10.eextra0.0.0",
            "topic": [
              10,
              2
            ]
          },
          {
            "type": "numeric",
            "prompt": "From 11 distinct club members, choose a three-person committee. How many ordered selections are possible?",
            "answer": 990,
            "hint": "An unordered selection counts each subset once. An ordered selection counts its six possible permutations separately.",
            "steps": [
              "An unordered selection counts each subset once. An ordered selection counts its six possible permutations separately.",
              "Choose the first, second, and third people successively without replacing anyone."
            ],
            "id": "precalculus.10.eextra0.0.1",
            "topic": [
              10,
              2
            ]
          },
          {
            "type": "numeric",
            "prompt": "From 11 distinct club members, choose a three-person committee. How many committees include a specified member?",
            "answer": 45,
            "hint": "An unordered selection counts each subset once. An ordered selection counts its six possible permutations separately.",
            "steps": [
              "An unordered selection counts each subset once. An ordered selection counts its six possible permutations separately.",
              "With the specified member included, choose two from the remaining 10."
            ],
            "id": "precalculus.10.eextra0.0.2",
            "topic": [
              10,
              2
            ]
          },
          {
            "type": "numeric",
            "prompt": "From 13 distinct club members, choose a three-person committee. How many unordered committees are possible?",
            "answer": 286,
            "hint": "An unordered selection counts each subset once. An ordered selection counts its six possible permutations separately.",
            "steps": [
              "An unordered selection counts each subset once. An ordered selection counts its six possible permutations separately.",
              "Compute the binomial coefficient by dividing the ordered count by 6."
            ],
            "id": "precalculus.10.eextra0.1.0",
            "topic": [
              10,
              2
            ]
          },
          {
            "type": "numeric",
            "prompt": "From 13 distinct club members, choose a three-person committee. How many ordered selections are possible?",
            "answer": 1716,
            "hint": "An unordered selection counts each subset once. An ordered selection counts its six possible permutations separately.",
            "steps": [
              "An unordered selection counts each subset once. An ordered selection counts its six possible permutations separately.",
              "Choose the first, second, and third people successively without replacing anyone."
            ],
            "id": "precalculus.10.eextra0.1.1",
            "topic": [
              10,
              2
            ]
          },
          {
            "type": "numeric",
            "prompt": "From 13 distinct club members, choose a three-person committee. How many committees include a specified member?",
            "answer": 66,
            "hint": "An unordered selection counts each subset once. An ordered selection counts its six possible permutations separately.",
            "steps": [
              "An unordered selection counts each subset once. An ordered selection counts its six possible permutations separately.",
              "With the specified member included, choose two from the remaining 12."
            ],
            "id": "precalculus.10.eextra0.1.2",
            "topic": [
              10,
              2
            ]
          }
        ]
      }
    },
    {
      "title": "Limits and the transition to calculus",
      "summary": "Reason about approaching values, continuity, average rates of change, and tangent slopes.",
      "lessons": [
        {
          "title": "Read one-sided and two-sided limits",
          "body": "A limit describes the value approached by a function when the input approaches a point through nearby values. The function's value at that point can differ or even be undefined. A finite two-sided limit exists when the limits from the left and the right exist and agree.",
          "example": "Suppose f(x) = x + 1 for x < 2 and f(x) = 5 − x for x > 2, with f(2) = 10. Find the limit at 2.",
          "steps": [
            "From the left, x + 1 approaches 3.",
            "From the right, 5 − x also approaches 3.",
            "The two-sided limit is 3 even though the isolated value f(2) is 10."
          ],
          "activity": {
            "kind": "match",
            "title": "Match the results",
            "prompt": "Match each prompt with its correct result.",
            "pairs": [
              {
                "label": "A graph approaches 4 from the left of x = 1 and 7 from the right. What is the two-sided limit?",
                "answer": "It does not exist"
              },
              {
                "label": "As x approaches 2, what is the limit of x³ − x?",
                "answer": "6"
              },
              {
                "label": "As x increases without bound, what is the limit of (4x² − 1)/(2x² + 3)?",
                "answer": "2"
              }
            ],
            "hint": "A limit describes the value approached by a function when the input approaches a point through nearby values.",
            "solution": "Read the worked example again to check the method."
          },
          "questions": [
            {
              "type": "choice",
              "prompt": "A graph approaches 4 from the left of x = 1 and 7 from the right. What is the two-sided limit?",
              "options": [
                "4",
                "7",
                "5.5",
                "It does not exist"
              ],
              "answer": "It does not exist",
              "hint": "A limit describes the value approached by a function when the input approaches a point through nearby values.",
              "steps": [
                "A limit describes the value approached by a function when the input approaches a point through nearby values.",
                "A single limit value cannot match two different one-sided limits."
              ],
              "id": "precalculus.12.1q0",
              "topic": [
                11,
                0
              ]
            },
            {
              "type": "order",
              "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Suppose f(x) = x + 1 for x < 2 and f(x) = 5 − x for x > 2, with f(2) = 10. Find the limit at 2.",
              "options": [
                "From the left, x + 1 approaches 3.",
                "From the right, 5 − x also approaches 3.",
                "The two-sided limit is 3 even though the isolated value f(2) is 10."
              ],
              "answer": [
                "From the left, x + 1 approaches 3.",
                "From the right, 5 − x also approaches 3.",
                "The two-sided limit is 3 even though the isolated value f(2) is 10."
              ],
              "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
              "steps": [
                "From the left, x + 1 approaches 3.",
                "From the right, 5 − x also approaches 3.",
                "The two-sided limit is 3 even though the isolated value f(2) is 10."
              ],
              "id": "precalculus.12.1q1",
              "topic": [
                11,
                0
              ]
            },
            {
              "type": "choice",
              "prompt": "As x approaches 2, what is the limit of x³ − x?",
              "options": [
                "8",
                "4",
                "6",
                "0"
              ],
              "answer": "6",
              "hint": "A limit describes the value approached by a function when the input approaches a point through nearby values.",
              "steps": [
                "A limit describes the value approached by a function when the input approaches a point through nearby values.",
                "Polynomials are continuous, so substitute 2 to obtain 8 − 2 = 6."
              ],
              "id": "precalculus.12.1q2",
              "topic": [
                11,
                0
              ]
            },
            {
              "type": "choice",
              "prompt": "As x increases without bound, what is the limit of (4x² − 1)/(2x² + 3)?",
              "options": [
                "0",
                "2",
                "4",
                "∞"
              ],
              "answer": "2",
              "hint": "A limit describes the value approached by a function when the input approaches a point through nearby values.",
              "steps": [
                "A limit describes the value approached by a function when the input approaches a point through nearby values.",
                "Divide both numerator and denominator by x². The lower-order terms approach zero."
              ],
              "id": "precalculus.12.1q3",
              "topic": [
                11,
                0
              ]
            },
            {
              "type": "choice",
              "prompt": "As x approaches 0 through negative values, what happens to 1/x?",
              "options": [
                "It approaches 0",
                "It grows without bound positively",
                "It approaches −1",
                "It decreases without bound"
              ],
              "answer": "It decreases without bound",
              "hint": "A limit describes the value approached by a function when the input approaches a point through nearby values.",
              "steps": [
                "A limit describes the value approached by a function when the input approaches a point through nearby values.",
                "A negative number of very small magnitude has a negative reciprocal of very large magnitude."
              ],
              "id": "precalculus.12.1q4",
              "topic": [
                11,
                0
              ]
            }
          ],
          "mathWise": {
            "id": "riXcZT2ICjA",
            "title": "Limits and direct substitution"
          }
        },
        {
          "title": "Evaluate limits algebraically",
          "body": "Try direct substitution when the expression is continuous at the target. If substitution produces 0/0, it leaves the limiting value undetermined. Factor and cancel a common factor or multiply by a conjugate, preserving equality at all nearby inputs in the original domain.",
          "example": "Find the limit of (√(x + 5) − 3)/(x − 4) as x approaches 4.",
          "steps": [
            "Substitution produces 0/0. Multiply numerator and denominator by √(x + 5) + 3.",
            "The numerator becomes x − 4. For x ≠ 4, the quotient equals 1/(√(x + 5) + 3).",
            "Now substitution gives the limit 1/6."
          ],
          "activity": {
            "kind": "match",
            "title": "Match the results",
            "prompt": "Match each prompt with its correct result.",
            "pairs": [
              {
                "label": "Find the limit of (x² − 9)/(x − 3) as x approaches 3.",
                "answer": "6"
              },
              {
                "label": "As x approaches 2, what is the limit of x³ − x?",
                "answer": "6"
              },
              {
                "label": "As x increases without bound, what is the limit of (4x² − 1)/(2x² + 3)?",
                "answer": "2"
              }
            ],
            "hint": "Try direct substitution when the expression is continuous at the target.",
            "solution": "Read the worked example again to check the method."
          },
          "questions": [
            {
              "type": "choice",
              "prompt": "Find the limit of (x² − 9)/(x − 3) as x approaches 3.",
              "options": [
                "0",
                "3",
                "6",
                "9"
              ],
              "answer": "6",
              "hint": "Try direct substitution when the expression is continuous at the target.",
              "steps": [
                "Try direct substitution when the expression is continuous at the target.",
                "Factor and cancel x − 3 at nearby points. The expression x + 3 approaches 6."
              ],
              "id": "precalculus.12.2q0",
              "topic": [
                11,
                1
              ]
            },
            {
              "type": "order",
              "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Find the limit of (√(x + 5) − 3)/(x − 4) as x approaches 4.",
              "options": [
                "Substitution produces 0/0. Multiply numerator and denominator by √(x + 5) + 3.",
                "The numerator becomes x − 4. For x ≠ 4, the quotient equals 1/(√(x + 5) + 3).",
                "Now substitution gives the limit 1/6."
              ],
              "answer": [
                "Substitution produces 0/0. Multiply numerator and denominator by √(x + 5) + 3.",
                "The numerator becomes x − 4. For x ≠ 4, the quotient equals 1/(√(x + 5) + 3).",
                "Now substitution gives the limit 1/6."
              ],
              "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
              "steps": [
                "Substitution produces 0/0. Multiply numerator and denominator by √(x + 5) + 3.",
                "The numerator becomes x − 4. For x ≠ 4, the quotient equals 1/(√(x + 5) + 3).",
                "Now substitution gives the limit 1/6."
              ],
              "id": "precalculus.12.2q1",
              "topic": [
                11,
                1
              ]
            },
            {
              "type": "choice",
              "prompt": "As x increases without bound, what is the limit of (4x² − 1)/(2x² + 3)?",
              "options": [
                "0",
                "2",
                "4",
                "∞"
              ],
              "answer": "2",
              "hint": "Try direct substitution when the expression is continuous at the target.",
              "steps": [
                "Try direct substitution when the expression is continuous at the target.",
                "Divide both numerator and denominator by x². The lower-order terms approach zero."
              ],
              "id": "precalculus.12.2q2",
              "topic": [
                11,
                1
              ]
            },
            {
              "type": "choice",
              "prompt": "As x approaches 0 through negative values, what happens to 1/x?",
              "options": [
                "It approaches 0",
                "It grows without bound positively",
                "It approaches −1",
                "It decreases without bound"
              ],
              "answer": "It decreases without bound",
              "hint": "Try direct substitution when the expression is continuous at the target.",
              "steps": [
                "Try direct substitution when the expression is continuous at the target.",
                "A negative number of very small magnitude has a negative reciprocal of very large magnitude."
              ],
              "id": "precalculus.12.2q3",
              "topic": [
                11,
                1
              ]
            },
            {
              "type": "choice",
              "prompt": "What is the average rate of change of f(x) = x² on [2, 5]?",
              "options": [
                "7",
                "3",
                "21",
                "10"
              ],
              "answer": "7",
              "hint": "Try direct substitution when the expression is continuous at the target.",
              "steps": [
                "Try direct substitution when the expression is continuous at the target.",
                "Divide the output change 25 − 4 = 21 by the input change 5 − 2 = 3."
              ],
              "id": "precalculus.12.2q4",
              "topic": [
                11,
                1
              ]
            }
          ],
          "mathWise": {
            "id": "klQ7xZ0PU5U",
            "title": "Indeterminate forms and algebraic limits"
          }
        },
        {
          "title": "Connect limits and continuity",
          "body": "Continuity at an interior point a requires a defined value f(a), an existing limit as x approaches a, and equality between the two. A removable discontinuity can be repaired by choosing the missing or mismatched point value. A continuous function on a closed interval takes every value between its endpoint outputs.",
          "example": "Choose k so that f(x) = (x² − 4)/(x − 2) for x ≠ 2 and f(2) = k is continuous.",
          "steps": [
            "Factor the numerator and cancel x − 2 to get x + 2 when x ≠ 2.",
            "The limit at 2 is 4.",
            "Set k = 4 so the point value matches the limit."
          ],
          "activity": {
            "kind": "match",
            "title": "Match the results",
            "prompt": "Match each prompt with its correct result.",
            "pairs": [
              {
                "label": "A continuous function has f(1) = −2 and f(4) = 3. Which conclusion must hold?",
                "answer": "It equals zero somewhere between 1 and 4"
              },
              {
                "label": "As x approaches 2, what is the limit of x³ − x?",
                "answer": "6"
              },
              {
                "label": "As x increases without bound, what is the limit of (4x² − 1)/(2x² + 3)?",
                "answer": "2"
              }
            ],
            "hint": "Continuity at an interior point a requires a defined value f(a), an existing limit as x approaches a, and equality between the two.",
            "solution": "Read the worked example again to check the method."
          },
          "questions": [
            {
              "type": "choice",
              "prompt": "A continuous function has f(1) = −2 and f(4) = 3. Which conclusion must hold?",
              "options": [
                "It is increasing everywhere",
                "It has exactly one zero",
                "It equals zero somewhere between 1 and 4",
                "Its slope is constant"
              ],
              "answer": "It equals zero somewhere between 1 and 4",
              "hint": "Continuity at an interior point a requires a defined value f(a), an existing limit as x approaches a, and equality between the two.",
              "steps": [
                "Continuity at an interior point a requires a defined value f(a), an existing limit as x approaches a, and equality between the two.",
                "The intermediate value theorem guarantees at least one input where the output is zero."
              ],
              "id": "precalculus.12.3q0",
              "topic": [
                11,
                2
              ]
            },
            {
              "type": "order",
              "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Choose k so that f(x) = (x² − 4)/(x − 2) for x ≠ 2 and f(2) = k is continuous.",
              "options": [
                "Factor the numerator and cancel x − 2 to get x + 2 when x ≠ 2.",
                "The limit at 2 is 4.",
                "Set k = 4 so the point value matches the limit."
              ],
              "answer": [
                "Factor the numerator and cancel x − 2 to get x + 2 when x ≠ 2.",
                "The limit at 2 is 4.",
                "Set k = 4 so the point value matches the limit."
              ],
              "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
              "steps": [
                "Factor the numerator and cancel x − 2 to get x + 2 when x ≠ 2.",
                "The limit at 2 is 4.",
                "Set k = 4 so the point value matches the limit."
              ],
              "id": "precalculus.12.3q1",
              "topic": [
                11,
                2
              ]
            },
            {
              "type": "choice",
              "prompt": "As x approaches 0 through negative values, what happens to 1/x?",
              "options": [
                "It approaches 0",
                "It grows without bound positively",
                "It approaches −1",
                "It decreases without bound"
              ],
              "answer": "It decreases without bound",
              "hint": "Continuity at an interior point a requires a defined value f(a), an existing limit as x approaches a, and equality between the two.",
              "steps": [
                "Continuity at an interior point a requires a defined value f(a), an existing limit as x approaches a, and equality between the two.",
                "A negative number of very small magnitude has a negative reciprocal of very large magnitude."
              ],
              "id": "precalculus.12.3q2",
              "topic": [
                11,
                2
              ]
            },
            {
              "type": "choice",
              "prompt": "What is the average rate of change of f(x) = x² on [2, 5]?",
              "options": [
                "7",
                "3",
                "21",
                "10"
              ],
              "answer": "7",
              "hint": "Continuity at an interior point a requires a defined value f(a), an existing limit as x approaches a, and equality between the two.",
              "steps": [
                "Continuity at an interior point a requires a defined value f(a), an existing limit as x approaches a, and equality between the two.",
                "Divide the output change 25 − 4 = 21 by the input change 5 − 2 = 3."
              ],
              "id": "precalculus.12.3q3",
              "topic": [
                11,
                2
              ]
            },
            {
              "type": "choice",
              "prompt": "For f(x) = 4x + 1, what is [f(a + h) − f(a)]/h for h ≠ 0?",
              "options": [
                "4a",
                "4 + h",
                "4",
                "1/h"
              ],
              "answer": "4",
              "hint": "Continuity at an interior point a requires a defined value f(a), an existing limit as x approaches a, and equality between the two.",
              "steps": [
                "Continuity at an interior point a requires a defined value f(a), an existing limit as x approaches a, and equality between the two.",
                "Subtracting cancels 4a + 1, leaving 4h in the numerator."
              ],
              "id": "precalculus.12.3q4",
              "topic": [
                11,
                2
              ]
            }
          ],
          "mathWise": {
            "id": "WT7oxiiFYt8",
            "title": "Continuity and piecewise limits"
          }
        },
        {
          "title": "Approach a tangent slope",
          "body": "The average rate of change on [a, a + h] is [f(a + h) − f(a)]/h for h ≠ 0. Geometrically it is the secant slope. If the quotient approaches a finite limit as h approaches zero, that limit is the derivative at a and gives the tangent slope and instantaneous rate of change.",
          "example": "Find the tangent slope to f(x) = x² + x at x = 2.",
          "steps": [
            "Compute f(2 + h) = 6 + 5h + h² and f(2) = 6.",
            "The difference quotient simplifies to (5h + h²)/h = 5 + h for h ≠ 0.",
            "As h approaches zero, the quotient approaches 5. The tangent line is y − 6 = 5(x − 2)."
          ],
          "activity": {
            "kind": "match",
            "title": "Match the results",
            "prompt": "Match each prompt with its correct result.",
            "pairs": [
              {
                "label": "For s(t) = t² meters, what is the instantaneous velocity at t = 3 seconds?",
                "answer": "6 m/s"
              },
              {
                "label": "As x approaches 2, what is the limit of x³ − x?",
                "answer": "6"
              },
              {
                "label": "As x increases without bound, what is the limit of (4x² − 1)/(2x² + 3)?",
                "answer": "2"
              }
            ],
            "hint": "The average rate of change on [a, a + h] is [f(a + h) − f(a)]/h for h ≠ 0.",
            "solution": "Read the worked example again to check the method."
          },
          "questions": [
            {
              "type": "choice",
              "prompt": "For s(t) = t² meters, what is the instantaneous velocity at t = 3 seconds?",
              "options": [
                "3 m/s",
                "6 m/s",
                "9 m/s",
                "12 m/s"
              ],
              "answer": "6 m/s",
              "hint": "The average rate of change on [a, a + h] is [f(a + h) − f(a)]/h for h ≠ 0.",
              "steps": [
                "The average rate of change on [a, a + h] is [f(a + h) − f(a)]/h for h ≠ 0.",
                "The quotient [(3 + h)² − 9]/h simplifies to 6 + h, which approaches 6."
              ],
              "id": "precalculus.12.4q0",
              "topic": [
                11,
                3
              ]
            },
            {
              "type": "order",
              "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Find the tangent slope to f(x) = x² + x at x = 2.",
              "options": [
                "Compute f(2 + h) = 6 + 5h + h² and f(2) = 6.",
                "The difference quotient simplifies to (5h + h²)/h = 5 + h for h ≠ 0.",
                "As h approaches zero, the quotient approaches 5. The tangent line is y − 6 = 5(x − 2)."
              ],
              "answer": [
                "Compute f(2 + h) = 6 + 5h + h² and f(2) = 6.",
                "The difference quotient simplifies to (5h + h²)/h = 5 + h for h ≠ 0.",
                "As h approaches zero, the quotient approaches 5. The tangent line is y − 6 = 5(x − 2)."
              ],
              "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
              "steps": [
                "Compute f(2 + h) = 6 + 5h + h² and f(2) = 6.",
                "The difference quotient simplifies to (5h + h²)/h = 5 + h for h ≠ 0.",
                "As h approaches zero, the quotient approaches 5. The tangent line is y − 6 = 5(x − 2)."
              ],
              "id": "precalculus.12.4q1",
              "topic": [
                11,
                3
              ]
            },
            {
              "type": "choice",
              "prompt": "What is the average rate of change of f(x) = x² on [2, 5]?",
              "options": [
                "7",
                "3",
                "21",
                "10"
              ],
              "answer": "7",
              "hint": "The average rate of change on [a, a + h] is [f(a + h) − f(a)]/h for h ≠ 0.",
              "steps": [
                "The average rate of change on [a, a + h] is [f(a + h) − f(a)]/h for h ≠ 0.",
                "Divide the output change 25 − 4 = 21 by the input change 5 − 2 = 3."
              ],
              "id": "precalculus.12.4q2",
              "topic": [
                11,
                3
              ]
            },
            {
              "type": "choice",
              "prompt": "For f(x) = 4x + 1, what is [f(a + h) − f(a)]/h for h ≠ 0?",
              "options": [
                "4a",
                "4 + h",
                "4",
                "1/h"
              ],
              "answer": "4",
              "hint": "The average rate of change on [a, a + h] is [f(a + h) − f(a)]/h for h ≠ 0.",
              "steps": [
                "The average rate of change on [a, a + h] is [f(a + h) − f(a)]/h for h ≠ 0.",
                "Subtracting cancels 4a + 1, leaving 4h in the numerator."
              ],
              "id": "precalculus.12.4q3",
              "topic": [
                11,
                3
              ]
            },
            {
              "type": "choice",
              "prompt": "As x approaches 2, what is the limit of x³ − x?",
              "options": [
                "8",
                "4",
                "6",
                "0"
              ],
              "answer": "6",
              "hint": "The average rate of change on [a, a + h] is [f(a + h) − f(a)]/h for h ≠ 0.",
              "steps": [
                "The average rate of change on [a, a + h] is [f(a + h) − f(a)]/h for h ≠ 0.",
                "Polynomials are continuous, so substitute 2 to obtain 8 − 2 = 6."
              ],
              "id": "precalculus.12.4q4",
              "topic": [
                11,
                3
              ]
            }
          ],
          "mathWise": {
            "id": "4Up5gsDeluw",
            "title": "Introduction to derivatives"
          }
        }
      ],
      "practiceTest": {
        "count": 12,
        "questions": [
          {
            "type": "choice",
            "prompt": "A graph approaches 4 from the left of x = 1 and 7 from the right. What is the two-sided limit?",
            "options": [
              "4",
              "7",
              "5.5",
              "It does not exist"
            ],
            "answer": "It does not exist",
            "hint": "A limit describes the value approached by a function when the input approaches a point through nearby values.",
            "steps": [
              "A limit describes the value approached by a function when the input approaches a point through nearby values.",
              "A single limit value cannot match two different one-sided limits."
            ],
            "id": "precalculus.12.1p0",
            "topic": [
              11,
              0
            ]
          },
          {
            "type": "order",
            "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Suppose f(x) = x + 1 for x < 2 and f(x) = 5 − x for x > 2, with f(2) = 10. Find the limit at 2.",
            "options": [
              "From the left, x + 1 approaches 3.",
              "From the right, 5 − x also approaches 3.",
              "The two-sided limit is 3 even though the isolated value f(2) is 10."
            ],
            "answer": [
              "From the left, x + 1 approaches 3.",
              "From the right, 5 − x also approaches 3.",
              "The two-sided limit is 3 even though the isolated value f(2) is 10."
            ],
            "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
            "steps": [
              "From the left, x + 1 approaches 3.",
              "From the right, 5 − x also approaches 3.",
              "The two-sided limit is 3 even though the isolated value f(2) is 10."
            ],
            "id": "precalculus.12.1p1",
            "topic": [
              11,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "As x approaches 2, what is the limit of x³ − x?",
            "options": [
              "8",
              "4",
              "6",
              "0"
            ],
            "answer": "6",
            "hint": "A limit describes the value approached by a function when the input approaches a point through nearby values.",
            "steps": [
              "A limit describes the value approached by a function when the input approaches a point through nearby values.",
              "Polynomials are continuous, so substitute 2 to obtain 8 − 2 = 6."
            ],
            "id": "precalculus.12.1p2",
            "topic": [
              11,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "As x increases without bound, what is the limit of (4x² − 1)/(2x² + 3)?",
            "options": [
              "0",
              "2",
              "4",
              "∞"
            ],
            "answer": "2",
            "hint": "A limit describes the value approached by a function when the input approaches a point through nearby values.",
            "steps": [
              "A limit describes the value approached by a function when the input approaches a point through nearby values.",
              "Divide both numerator and denominator by x². The lower-order terms approach zero."
            ],
            "id": "precalculus.12.1p3",
            "topic": [
              11,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "As x approaches 0 through negative values, what happens to 1/x?",
            "options": [
              "It approaches 0",
              "It grows without bound positively",
              "It approaches −1",
              "It decreases without bound"
            ],
            "answer": "It decreases without bound",
            "hint": "A limit describes the value approached by a function when the input approaches a point through nearby values.",
            "steps": [
              "A limit describes the value approached by a function when the input approaches a point through nearby values.",
              "A negative number of very small magnitude has a negative reciprocal of very large magnitude."
            ],
            "id": "precalculus.12.1p4",
            "topic": [
              11,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "Find the limit of (x² − 9)/(x − 3) as x approaches 3.",
            "options": [
              "0",
              "3",
              "6",
              "9"
            ],
            "answer": "6",
            "hint": "Try direct substitution when the expression is continuous at the target.",
            "steps": [
              "Try direct substitution when the expression is continuous at the target.",
              "Factor and cancel x − 3 at nearby points. The expression x + 3 approaches 6."
            ],
            "id": "precalculus.12.2p0",
            "topic": [
              11,
              1
            ]
          },
          {
            "type": "order",
            "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Find the limit of (√(x + 5) − 3)/(x − 4) as x approaches 4.",
            "options": [
              "Substitution produces 0/0. Multiply numerator and denominator by √(x + 5) + 3.",
              "The numerator becomes x − 4. For x ≠ 4, the quotient equals 1/(√(x + 5) + 3).",
              "Now substitution gives the limit 1/6."
            ],
            "answer": [
              "Substitution produces 0/0. Multiply numerator and denominator by √(x + 5) + 3.",
              "The numerator becomes x − 4. For x ≠ 4, the quotient equals 1/(√(x + 5) + 3).",
              "Now substitution gives the limit 1/6."
            ],
            "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
            "steps": [
              "Substitution produces 0/0. Multiply numerator and denominator by √(x + 5) + 3.",
              "The numerator becomes x − 4. For x ≠ 4, the quotient equals 1/(√(x + 5) + 3).",
              "Now substitution gives the limit 1/6."
            ],
            "id": "precalculus.12.2p1",
            "topic": [
              11,
              1
            ]
          },
          {
            "type": "choice",
            "prompt": "What is the average rate of change of f(x) = x² on [2, 5]?",
            "options": [
              "7",
              "3",
              "21",
              "10"
            ],
            "answer": "7",
            "hint": "Try direct substitution when the expression is continuous at the target.",
            "steps": [
              "Try direct substitution when the expression is continuous at the target.",
              "Divide the output change 25 − 4 = 21 by the input change 5 − 2 = 3."
            ],
            "id": "precalculus.12.2p4",
            "topic": [
              11,
              1
            ]
          },
          {
            "type": "choice",
            "prompt": "A continuous function has f(1) = −2 and f(4) = 3. Which conclusion must hold?",
            "options": [
              "It is increasing everywhere",
              "It has exactly one zero",
              "It equals zero somewhere between 1 and 4",
              "Its slope is constant"
            ],
            "answer": "It equals zero somewhere between 1 and 4",
            "hint": "Continuity at an interior point a requires a defined value f(a), an existing limit as x approaches a, and equality between the two.",
            "steps": [
              "Continuity at an interior point a requires a defined value f(a), an existing limit as x approaches a, and equality between the two.",
              "The intermediate value theorem guarantees at least one input where the output is zero."
            ],
            "id": "precalculus.12.3p0",
            "topic": [
              11,
              2
            ]
          },
          {
            "type": "order",
            "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Choose k so that f(x) = (x² − 4)/(x − 2) for x ≠ 2 and f(2) = k is continuous.",
            "options": [
              "Factor the numerator and cancel x − 2 to get x + 2 when x ≠ 2.",
              "The limit at 2 is 4.",
              "Set k = 4 so the point value matches the limit."
            ],
            "answer": [
              "Factor the numerator and cancel x − 2 to get x + 2 when x ≠ 2.",
              "The limit at 2 is 4.",
              "Set k = 4 so the point value matches the limit."
            ],
            "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
            "steps": [
              "Factor the numerator and cancel x − 2 to get x + 2 when x ≠ 2.",
              "The limit at 2 is 4.",
              "Set k = 4 so the point value matches the limit."
            ],
            "id": "precalculus.12.3p1",
            "topic": [
              11,
              2
            ]
          },
          {
            "type": "choice",
            "prompt": "For f(x) = 4x + 1, what is [f(a + h) − f(a)]/h for h ≠ 0?",
            "options": [
              "4a",
              "4 + h",
              "4",
              "1/h"
            ],
            "answer": "4",
            "hint": "Continuity at an interior point a requires a defined value f(a), an existing limit as x approaches a, and equality between the two.",
            "steps": [
              "Continuity at an interior point a requires a defined value f(a), an existing limit as x approaches a, and equality between the two.",
              "Subtracting cancels 4a + 1, leaving 4h in the numerator."
            ],
            "id": "precalculus.12.3p4",
            "topic": [
              11,
              2
            ]
          },
          {
            "type": "choice",
            "prompt": "For s(t) = t² meters, what is the instantaneous velocity at t = 3 seconds?",
            "options": [
              "3 m/s",
              "6 m/s",
              "9 m/s",
              "12 m/s"
            ],
            "answer": "6 m/s",
            "hint": "The average rate of change on [a, a + h] is [f(a + h) − f(a)]/h for h ≠ 0.",
            "steps": [
              "The average rate of change on [a, a + h] is [f(a + h) − f(a)]/h for h ≠ 0.",
              "The quotient [(3 + h)² − 9]/h simplifies to 6 + h, which approaches 6."
            ],
            "id": "precalculus.12.4p0",
            "topic": [
              11,
              3
            ]
          },
          {
            "type": "order",
            "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Find the tangent slope to f(x) = x² + x at x = 2.",
            "options": [
              "Compute f(2 + h) = 6 + 5h + h² and f(2) = 6.",
              "The difference quotient simplifies to (5h + h²)/h = 5 + h for h ≠ 0.",
              "As h approaches zero, the quotient approaches 5. The tangent line is y − 6 = 5(x − 2)."
            ],
            "answer": [
              "Compute f(2 + h) = 6 + 5h + h² and f(2) = 6.",
              "The difference quotient simplifies to (5h + h²)/h = 5 + h for h ≠ 0.",
              "As h approaches zero, the quotient approaches 5. The tangent line is y − 6 = 5(x − 2)."
            ],
            "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
            "steps": [
              "Compute f(2 + h) = 6 + 5h + h² and f(2) = 6.",
              "The difference quotient simplifies to (5h + h²)/h = 5 + h for h ≠ 0.",
              "As h approaches zero, the quotient approaches 5. The tangent line is y − 6 = 5(x − 2)."
            ],
            "id": "precalculus.12.4p1",
            "topic": [
              11,
              3
            ]
          },
          {
            "type": "numeric",
            "prompt": "Consider f(x) = (x² − 9)/(x − 3) for x ≠ 3. After canceling, what is f(4)?",
            "answer": 7,
            "hint": "Factor the difference of squares. Cancel a common nonzero factor when evaluating the limit.",
            "steps": [
              "Factor the difference of squares. Cancel a common nonzero factor when evaluating the limit.",
              "The simplified expression is x + 3."
            ],
            "id": "precalculus.11.pextra0.0.0",
            "topic": [
              11,
              1
            ]
          },
          {
            "type": "numeric",
            "prompt": "Consider f(x) = (x² − 9)/(x − 3) for x ≠ 3. What is the limit of f as x approaches 3?",
            "answer": 6,
            "hint": "Factor the difference of squares. Cancel a common nonzero factor when evaluating the limit.",
            "steps": [
              "Factor the difference of squares. Cancel a common nonzero factor when evaluating the limit.",
              "The uncanceled point is excluded but x + 3 approaches 6."
            ],
            "id": "precalculus.11.pextra0.0.1",
            "topic": [
              11,
              1
            ]
          },
          {
            "type": "numeric",
            "prompt": "Consider f(x) = (x² − 9)/(x − 3) for x ≠ 3. What y-value fills the hole to make a continuous extension?",
            "answer": 6,
            "hint": "Factor the difference of squares. Cancel a common nonzero factor when evaluating the limit.",
            "steps": [
              "Factor the difference of squares. Cancel a common nonzero factor when evaluating the limit.",
              "Use the value of the finite limit at the missing input."
            ],
            "id": "precalculus.11.pextra0.0.2",
            "topic": [
              11,
              1
            ]
          },
          {
            "type": "numeric",
            "prompt": "Consider f(x) = (x² − 25)/(x − 5) for x ≠ 5. After canceling, what is f(6)?",
            "answer": 11,
            "hint": "Factor the difference of squares. Cancel a common nonzero factor when evaluating the limit.",
            "steps": [
              "Factor the difference of squares. Cancel a common nonzero factor when evaluating the limit.",
              "The simplified expression is x + 5."
            ],
            "id": "precalculus.11.pextra0.1.0",
            "topic": [
              11,
              1
            ]
          },
          {
            "type": "numeric",
            "prompt": "Consider f(x) = (x² − 25)/(x − 5) for x ≠ 5. What is the limit of f as x approaches 5?",
            "answer": 10,
            "hint": "Factor the difference of squares. Cancel a common nonzero factor when evaluating the limit.",
            "steps": [
              "Factor the difference of squares. Cancel a common nonzero factor when evaluating the limit.",
              "The uncanceled point is excluded but x + 5 approaches 10."
            ],
            "id": "precalculus.11.pextra0.1.1",
            "topic": [
              11,
              1
            ]
          },
          {
            "type": "numeric",
            "prompt": "Consider f(x) = (x² − 25)/(x − 5) for x ≠ 5. What y-value fills the hole to make a continuous extension?",
            "answer": 10,
            "hint": "Factor the difference of squares. Cancel a common nonzero factor when evaluating the limit.",
            "steps": [
              "Factor the difference of squares. Cancel a common nonzero factor when evaluating the limit.",
              "Use the value of the finite limit at the missing input."
            ],
            "id": "precalculus.11.pextra0.1.2",
            "topic": [
              11,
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
            "prompt": "A graph approaches 4 from the left of x = 1 and 7 from the right. What is the two-sided limit?",
            "options": [
              "4",
              "7",
              "5.5",
              "It does not exist"
            ],
            "answer": "It does not exist",
            "hint": "A limit describes the value approached by a function when the input approaches a point through nearby values.",
            "steps": [
              "A limit describes the value approached by a function when the input approaches a point through nearby values.",
              "A single limit value cannot match two different one-sided limits."
            ],
            "id": "precalculus.12.1e0",
            "topic": [
              11,
              0
            ]
          },
          {
            "type": "order",
            "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Suppose f(x) = x + 1 for x < 2 and f(x) = 5 − x for x > 2, with f(2) = 10. Find the limit at 2.",
            "options": [
              "From the left, x + 1 approaches 3.",
              "From the right, 5 − x also approaches 3.",
              "The two-sided limit is 3 even though the isolated value f(2) is 10."
            ],
            "answer": [
              "From the left, x + 1 approaches 3.",
              "From the right, 5 − x also approaches 3.",
              "The two-sided limit is 3 even though the isolated value f(2) is 10."
            ],
            "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
            "steps": [
              "From the left, x + 1 approaches 3.",
              "From the right, 5 − x also approaches 3.",
              "The two-sided limit is 3 even though the isolated value f(2) is 10."
            ],
            "id": "precalculus.12.1e1",
            "topic": [
              11,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "As x approaches 2, what is the limit of x³ − x?",
            "options": [
              "8",
              "4",
              "6",
              "0"
            ],
            "answer": "6",
            "hint": "A limit describes the value approached by a function when the input approaches a point through nearby values.",
            "steps": [
              "A limit describes the value approached by a function when the input approaches a point through nearby values.",
              "Polynomials are continuous, so substitute 2 to obtain 8 − 2 = 6."
            ],
            "id": "precalculus.12.1e2",
            "topic": [
              11,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "As x increases without bound, what is the limit of (4x² − 1)/(2x² + 3)?",
            "options": [
              "0",
              "2",
              "4",
              "∞"
            ],
            "answer": "2",
            "hint": "A limit describes the value approached by a function when the input approaches a point through nearby values.",
            "steps": [
              "A limit describes the value approached by a function when the input approaches a point through nearby values.",
              "Divide both numerator and denominator by x². The lower-order terms approach zero."
            ],
            "id": "precalculus.12.1e3",
            "topic": [
              11,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "As x approaches 0 through negative values, what happens to 1/x?",
            "options": [
              "It approaches 0",
              "It grows without bound positively",
              "It approaches −1",
              "It decreases without bound"
            ],
            "answer": "It decreases without bound",
            "hint": "A limit describes the value approached by a function when the input approaches a point through nearby values.",
            "steps": [
              "A limit describes the value approached by a function when the input approaches a point through nearby values.",
              "A negative number of very small magnitude has a negative reciprocal of very large magnitude."
            ],
            "id": "precalculus.12.1e4",
            "topic": [
              11,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "Find the limit of (x² − 9)/(x − 3) as x approaches 3.",
            "options": [
              "0",
              "3",
              "6",
              "9"
            ],
            "answer": "6",
            "hint": "Try direct substitution when the expression is continuous at the target.",
            "steps": [
              "Try direct substitution when the expression is continuous at the target.",
              "Factor and cancel x − 3 at nearby points. The expression x + 3 approaches 6."
            ],
            "id": "precalculus.12.2e0",
            "topic": [
              11,
              1
            ]
          },
          {
            "type": "order",
            "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Find the limit of (√(x + 5) − 3)/(x − 4) as x approaches 4.",
            "options": [
              "Substitution produces 0/0. Multiply numerator and denominator by √(x + 5) + 3.",
              "The numerator becomes x − 4. For x ≠ 4, the quotient equals 1/(√(x + 5) + 3).",
              "Now substitution gives the limit 1/6."
            ],
            "answer": [
              "Substitution produces 0/0. Multiply numerator and denominator by √(x + 5) + 3.",
              "The numerator becomes x − 4. For x ≠ 4, the quotient equals 1/(√(x + 5) + 3).",
              "Now substitution gives the limit 1/6."
            ],
            "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
            "steps": [
              "Substitution produces 0/0. Multiply numerator and denominator by √(x + 5) + 3.",
              "The numerator becomes x − 4. For x ≠ 4, the quotient equals 1/(√(x + 5) + 3).",
              "Now substitution gives the limit 1/6."
            ],
            "id": "precalculus.12.2e1",
            "topic": [
              11,
              1
            ]
          },
          {
            "type": "choice",
            "prompt": "What is the average rate of change of f(x) = x² on [2, 5]?",
            "options": [
              "7",
              "3",
              "21",
              "10"
            ],
            "answer": "7",
            "hint": "Try direct substitution when the expression is continuous at the target.",
            "steps": [
              "Try direct substitution when the expression is continuous at the target.",
              "Divide the output change 25 − 4 = 21 by the input change 5 − 2 = 3."
            ],
            "id": "precalculus.12.2e4",
            "topic": [
              11,
              1
            ]
          },
          {
            "type": "choice",
            "prompt": "A continuous function has f(1) = −2 and f(4) = 3. Which conclusion must hold?",
            "options": [
              "It is increasing everywhere",
              "It has exactly one zero",
              "It equals zero somewhere between 1 and 4",
              "Its slope is constant"
            ],
            "answer": "It equals zero somewhere between 1 and 4",
            "hint": "Continuity at an interior point a requires a defined value f(a), an existing limit as x approaches a, and equality between the two.",
            "steps": [
              "Continuity at an interior point a requires a defined value f(a), an existing limit as x approaches a, and equality between the two.",
              "The intermediate value theorem guarantees at least one input where the output is zero."
            ],
            "id": "precalculus.12.3e0",
            "topic": [
              11,
              2
            ]
          },
          {
            "type": "order",
            "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Choose k so that f(x) = (x² − 4)/(x − 2) for x ≠ 2 and f(2) = k is continuous.",
            "options": [
              "Factor the numerator and cancel x − 2 to get x + 2 when x ≠ 2.",
              "The limit at 2 is 4.",
              "Set k = 4 so the point value matches the limit."
            ],
            "answer": [
              "Factor the numerator and cancel x − 2 to get x + 2 when x ≠ 2.",
              "The limit at 2 is 4.",
              "Set k = 4 so the point value matches the limit."
            ],
            "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
            "steps": [
              "Factor the numerator and cancel x − 2 to get x + 2 when x ≠ 2.",
              "The limit at 2 is 4.",
              "Set k = 4 so the point value matches the limit."
            ],
            "id": "precalculus.12.3e1",
            "topic": [
              11,
              2
            ]
          },
          {
            "type": "choice",
            "prompt": "For f(x) = 4x + 1, what is [f(a + h) − f(a)]/h for h ≠ 0?",
            "options": [
              "4a",
              "4 + h",
              "4",
              "1/h"
            ],
            "answer": "4",
            "hint": "Continuity at an interior point a requires a defined value f(a), an existing limit as x approaches a, and equality between the two.",
            "steps": [
              "Continuity at an interior point a requires a defined value f(a), an existing limit as x approaches a, and equality between the two.",
              "Subtracting cancels 4a + 1, leaving 4h in the numerator."
            ],
            "id": "precalculus.12.3e4",
            "topic": [
              11,
              2
            ]
          },
          {
            "type": "choice",
            "prompt": "For s(t) = t² meters, what is the instantaneous velocity at t = 3 seconds?",
            "options": [
              "3 m/s",
              "6 m/s",
              "9 m/s",
              "12 m/s"
            ],
            "answer": "6 m/s",
            "hint": "The average rate of change on [a, a + h] is [f(a + h) − f(a)]/h for h ≠ 0.",
            "steps": [
              "The average rate of change on [a, a + h] is [f(a + h) − f(a)]/h for h ≠ 0.",
              "The quotient [(3 + h)² − 9]/h simplifies to 6 + h, which approaches 6."
            ],
            "id": "precalculus.12.4e0",
            "topic": [
              11,
              3
            ]
          },
          {
            "type": "order",
            "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Find the tangent slope to f(x) = x² + x at x = 2.",
            "options": [
              "Compute f(2 + h) = 6 + 5h + h² and f(2) = 6.",
              "The difference quotient simplifies to (5h + h²)/h = 5 + h for h ≠ 0.",
              "As h approaches zero, the quotient approaches 5. The tangent line is y − 6 = 5(x − 2)."
            ],
            "answer": [
              "Compute f(2 + h) = 6 + 5h + h² and f(2) = 6.",
              "The difference quotient simplifies to (5h + h²)/h = 5 + h for h ≠ 0.",
              "As h approaches zero, the quotient approaches 5. The tangent line is y − 6 = 5(x − 2)."
            ],
            "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
            "steps": [
              "Compute f(2 + h) = 6 + 5h + h² and f(2) = 6.",
              "The difference quotient simplifies to (5h + h²)/h = 5 + h for h ≠ 0.",
              "As h approaches zero, the quotient approaches 5. The tangent line is y − 6 = 5(x − 2)."
            ],
            "id": "precalculus.12.4e1",
            "topic": [
              11,
              3
            ]
          },
          {
            "type": "choice",
            "prompt": "A graph approaches 4 from the left of x = 1 and 7 from the right. What is the two-sided limit?",
            "options": [
              "4",
              "7",
              "5.5",
              "It does not exist"
            ],
            "answer": "It does not exist",
            "hint": "A limit describes the value approached by a function when the input approaches a point through nearby values.",
            "steps": [
              "A limit describes the value approached by a function when the input approaches a point through nearby values.",
              "A single limit value cannot match two different one-sided limits."
            ],
            "id": "precalculus.11.er0.0",
            "topic": [
              11,
              0
            ]
          },
          {
            "type": "order",
            "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Suppose f(x) = x + 1 for x < 2 and f(x) = 5 − x for x > 2, with f(2) = 10. Find the limit at 2.",
            "options": [
              "From the left, x + 1 approaches 3.",
              "From the right, 5 − x also approaches 3.",
              "The two-sided limit is 3 even though the isolated value f(2) is 10."
            ],
            "answer": [
              "From the left, x + 1 approaches 3.",
              "From the right, 5 − x also approaches 3.",
              "The two-sided limit is 3 even though the isolated value f(2) is 10."
            ],
            "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
            "steps": [
              "From the left, x + 1 approaches 3.",
              "From the right, 5 − x also approaches 3.",
              "The two-sided limit is 3 even though the isolated value f(2) is 10."
            ],
            "id": "precalculus.11.er0.1",
            "topic": [
              11,
              0
            ]
          },
          {
            "type": "choice",
            "prompt": "As x approaches 2, what is the limit of x³ − x?",
            "options": [
              "8",
              "4",
              "6",
              "0"
            ],
            "answer": "6",
            "hint": "A limit describes the value approached by a function when the input approaches a point through nearby values.",
            "steps": [
              "A limit describes the value approached by a function when the input approaches a point through nearby values.",
              "Polynomials are continuous, so substitute 2 to obtain 8 − 2 = 6."
            ],
            "id": "precalculus.11.er0.2",
            "topic": [
              11,
              0
            ]
          },
          {
            "type": "numeric",
            "prompt": "Consider f(x) = (x² − 49)/(x − 7) for x ≠ 7. After canceling, what is f(8)?",
            "answer": 15,
            "hint": "Factor the difference of squares. Cancel a common nonzero factor when evaluating the limit.",
            "steps": [
              "Factor the difference of squares. Cancel a common nonzero factor when evaluating the limit.",
              "The simplified expression is x + 7."
            ],
            "id": "precalculus.11.eextra0.0.0",
            "topic": [
              11,
              1
            ]
          },
          {
            "type": "numeric",
            "prompt": "Consider f(x) = (x² − 49)/(x − 7) for x ≠ 7. What is the limit of f as x approaches 7?",
            "answer": 14,
            "hint": "Factor the difference of squares. Cancel a common nonzero factor when evaluating the limit.",
            "steps": [
              "Factor the difference of squares. Cancel a common nonzero factor when evaluating the limit.",
              "The uncanceled point is excluded but x + 7 approaches 14."
            ],
            "id": "precalculus.11.eextra0.0.1",
            "topic": [
              11,
              1
            ]
          },
          {
            "type": "numeric",
            "prompt": "Consider f(x) = (x² − 49)/(x − 7) for x ≠ 7. What y-value fills the hole to make a continuous extension?",
            "answer": 14,
            "hint": "Factor the difference of squares. Cancel a common nonzero factor when evaluating the limit.",
            "steps": [
              "Factor the difference of squares. Cancel a common nonzero factor when evaluating the limit.",
              "Use the value of the finite limit at the missing input."
            ],
            "id": "precalculus.11.eextra0.0.2",
            "topic": [
              11,
              1
            ]
          },
          {
            "type": "numeric",
            "prompt": "Consider f(x) = (x² − 81)/(x − 9) for x ≠ 9. After canceling, what is f(10)?",
            "answer": 19,
            "hint": "Factor the difference of squares. Cancel a common nonzero factor when evaluating the limit.",
            "steps": [
              "Factor the difference of squares. Cancel a common nonzero factor when evaluating the limit.",
              "The simplified expression is x + 9."
            ],
            "id": "precalculus.11.eextra0.1.0",
            "topic": [
              11,
              1
            ]
          },
          {
            "type": "numeric",
            "prompt": "Consider f(x) = (x² − 81)/(x − 9) for x ≠ 9. What is the limit of f as x approaches 9?",
            "answer": 18,
            "hint": "Factor the difference of squares. Cancel a common nonzero factor when evaluating the limit.",
            "steps": [
              "Factor the difference of squares. Cancel a common nonzero factor when evaluating the limit.",
              "The uncanceled point is excluded but x + 9 approaches 18."
            ],
            "id": "precalculus.11.eextra0.1.1",
            "topic": [
              11,
              1
            ]
          },
          {
            "type": "numeric",
            "prompt": "Consider f(x) = (x² − 81)/(x − 9) for x ≠ 9. What y-value fills the hole to make a continuous extension?",
            "answer": 18,
            "hint": "Factor the difference of squares. Cancel a common nonzero factor when evaluating the limit.",
            "steps": [
              "Factor the difference of squares. Cancel a common nonzero factor when evaluating the limit.",
              "Use the value of the finite limit at the missing input."
            ],
            "id": "precalculus.11.eextra0.1.2",
            "topic": [
              11,
              1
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
        "prompt": "What is the domain of √(7 − x)?",
        "options": [
          "[7, ∞)",
          "(−∞, 7]",
          "(−∞, 7)",
          "All real numbers"
        ],
        "answer": "(−∞, 7]",
        "hint": "A function assigns one output to each input in its domain.",
        "steps": [
          "A function assigns one output to each input in its domain.",
          "A real square root requires 7 − x ≥ 0, or x ≤ 7."
        ],
        "id": "precalculus.1.1f0",
        "topic": [
          0,
          0
        ]
      },
      {
        "type": "order",
        "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Find the domain of f(x) = √(x − 1)/(x − 4).",
        "options": [
          "The square root requires x − 1 ≥ 0, so x ≥ 1.",
          "The denominator excludes x = 4.",
          "Combine the conditions to obtain [1, 4) ∪ (4, ∞)."
        ],
        "answer": [
          "The square root requires x − 1 ≥ 0, so x ≥ 1.",
          "The denominator excludes x = 4.",
          "Combine the conditions to obtain [1, 4) ∪ (4, ∞)."
        ],
        "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
        "steps": [
          "The square root requires x − 1 ≥ 0, so x ≥ 1.",
          "The denominator excludes x = 4.",
          "Combine the conditions to obtain [1, 4) ∪ (4, ∞)."
        ],
        "id": "precalculus.1.1f1",
        "topic": [
          0,
          0
        ]
      },
      {
        "type": "choice",
        "prompt": "Which input is excluded from the domain of (x + 2)/(x² − 9)?",
        "options": [
          "2",
          "0",
          "−3",
          "9"
        ],
        "answer": "−3",
        "hint": "A function assigns one output to each input in its domain.",
        "steps": [
          "A function assigns one output to each input in its domain.",
          "Both 3 and −3 make the denominator zero. Only −3 appears among the choices."
        ],
        "id": "precalculus.1.1f2",
        "topic": [
          0,
          0
        ]
      },
      {
        "type": "choice",
        "prompt": "For f(x) = |x|, where is the vertex of y = −f(x + 4) + 2?",
        "options": [
          "(4, 2)",
          "(−4, 2)",
          "(−4, −2)",
          "(2, −4)"
        ],
        "answer": "(−4, 2)",
        "hint": "A function assigns one output to each input in its domain.",
        "steps": [
          "A function assigns one output to each input in its domain.",
          "The inside absolute value is zero at x = −4. The vertical shift moves the vertex to y = 2."
        ],
        "id": "precalculus.1.1f3",
        "topic": [
          0,
          0
        ]
      },
      {
        "type": "choice",
        "prompt": "If f(x) = 3x − 1 and g(x) = x², what is (g ∘ f)(2)?",
        "options": [
          "11",
          "5",
          "25",
          "35"
        ],
        "answer": "25",
        "hint": "A function assigns one output to each input in its domain.",
        "steps": [
          "A function assigns one output to each input in its domain.",
          "f(2) = 5 and g(5) = 25."
        ],
        "id": "precalculus.1.1f4",
        "topic": [
          0,
          0
        ]
      },
      {
        "type": "multi",
        "prompt": "Select the inputs in the real domain of f(x) = √(9 − x²).",
        "options": [
          "−3",
          "0",
          "2",
          "4",
          "−5"
        ],
        "answer": [
          "−3",
          "0",
          "2"
        ],
        "hint": "Require 9 − x² ≥ 0 before evaluating the square root.",
        "steps": [
          "Require 9 − x² ≥ 0 before evaluating the square root.",
          "The solution is −3 ≤ x ≤ 3. Both endpoints are permitted."
        ],
        "id": "precalculus.1.1fco2",
        "topic": [
          0,
          0
        ]
      },
      {
        "type": "choice",
        "prompt": "If (4, 3) lies on f, which point lies on y = f(x/2) + 1?",
        "options": [
          "(2, 4)",
          "(8, 3)",
          "(8, 4)",
          "(2, 3)"
        ],
        "answer": "(8, 4)",
        "hint": "In y = a f(b(x − h)) + k, a point (u, v) from the original graph moves to (h + u/b, k + av), provided b ≠ 0.",
        "steps": [
          "In y = a f(b(x − h)) + k, a point (u, v) from the original graph moves to (h + u/b, k + av), provided b ≠ 0.",
          "Set x/2 = 4 to get x = 8, then add 1 to the original output."
        ],
        "id": "precalculus.1.2f0",
        "topic": [
          0,
          1
        ]
      },
      {
        "type": "order",
        "prompt": "Rebuild the worked solution in the sequence shown in your lesson. The graph of f contains (6, 5). Locate its image on y = −2f(3(x − 1)) + 4.",
        "options": [
          "Match the inside input to 6 by solving 3(x − 1) = 6.",
          "This gives x = 3. Change the original output to −2(5) + 4 = −6.",
          "The transformed graph contains (3, −6)."
        ],
        "answer": [
          "Match the inside input to 6 by solving 3(x − 1) = 6.",
          "This gives x = 3. Change the original output to −2(5) + 4 = −6.",
          "The transformed graph contains (3, −6)."
        ],
        "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
        "steps": [
          "Match the inside input to 6 by solving 3(x − 1) = 6.",
          "This gives x = 3. Change the original output to −2(5) + 4 = −6.",
          "The transformed graph contains (3, −6)."
        ],
        "id": "precalculus.1.2f1",
        "topic": [
          0,
          1
        ]
      },
      {
        "type": "choice",
        "prompt": "What is the range of y = −(x − 5)² + 8?",
        "options": [
          "[8, ∞)",
          "(−∞, 8]",
          "[5, ∞)",
          "All real numbers"
        ],
        "answer": "(−∞, 8]",
        "hint": "In y = a f(b(x − h)) + k, a point (u, v) from the original graph moves to (h + u/b, k + av), provided b ≠ 0.",
        "steps": [
          "In y = a f(b(x − h)) + k, a point (u, v) from the original graph moves to (h + u/b, k + av), provided b ≠ 0.",
          "A squared quantity is nonnegative. Subtracting it from 8 produces any value at most 8."
        ],
        "id": "precalculus.1.2f4",
        "topic": [
          0,
          1
        ]
      },
      {
        "type": "choice",
        "prompt": "For f(x) = x² + 1 and g(x) = 2x, what is g(f(3))?",
        "options": [
          "37",
          "19",
          "20",
          "10"
        ],
        "answer": "20",
        "hint": "The composition (f ∘ g)(x) applies g first, then f.",
        "steps": [
          "The composition (f ∘ g)(x) applies g first, then f.",
          "First f(3) = 10. Applying g to that output gives 20."
        ],
        "id": "precalculus.1.3f0",
        "topic": [
          0,
          2
        ]
      },
      {
        "type": "order",
        "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Let f(t) = 1/(t − 3) and g(x) = √x. Find f(g(x)) and its domain.",
        "options": [
          "Substitute √x for t to obtain 1/(√x − 3).",
          "The inner square root needs x ≥ 0. The outer denominator needs √x ≠ 3.",
          "The domain is [0, 9) ∪ (9, ∞)."
        ],
        "answer": [
          "Substitute √x for t to obtain 1/(√x − 3).",
          "The inner square root needs x ≥ 0. The outer denominator needs √x ≠ 3.",
          "The domain is [0, 9) ∪ (9, ∞)."
        ],
        "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
        "steps": [
          "Substitute √x for t to obtain 1/(√x − 3).",
          "The inner square root needs x ≥ 0. The outer denominator needs √x ≠ 3.",
          "The domain is [0, 9) ∪ (9, ∞)."
        ],
        "id": "precalculus.1.3f1",
        "topic": [
          0,
          2
        ]
      },
      {
        "type": "choice",
        "prompt": "Which restriction makes f(x) = x² one-to-one?",
        "options": [
          "All real x",
          "−2 ≤ x ≤ 2",
          "x ≠ 0",
          "x ≥ 0"
        ],
        "answer": "x ≥ 0",
        "hint": "The composition (f ∘ g)(x) applies g first, then f.",
        "steps": [
          "The composition (f ∘ g)(x) applies g first, then f.",
          "On the nonnegative half-line x² increases, so each output has exactly one preimage."
        ],
        "id": "precalculus.1.3f4",
        "topic": [
          0,
          2
        ]
      },
      {
        "type": "choice",
        "prompt": "What is the inverse of f(x) = (x + 1)³ − 2?",
        "options": [
          "∛(x + 2) − 1",
          "∛(x − 2) + 1",
          "(x + 2)³ − 1",
          "∛(x + 1) − 2"
        ],
        "answer": "∛(x + 2) − 1",
        "hint": "An inverse function undoes a one-to-one function.",
        "steps": [
          "An inverse function undoes a one-to-one function.",
          "Undo the subtraction, take the cube root, then undo the addition."
        ],
        "id": "precalculus.1.4f0",
        "topic": [
          0,
          3
        ]
      },
      {
        "type": "order",
        "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Invert f(x) = (x − 2)² + 3 on x ≥ 2.",
        "options": [
          "Write y = (x − 2)² + 3. Since x − 2 ≥ 0, take the positive square root.",
          "Solving gives x = 2 + √(y − 3).",
          "Thus f⁻¹(x) = 2 + √(x − 3), defined for x ≥ 3."
        ],
        "answer": [
          "Write y = (x − 2)² + 3. Since x − 2 ≥ 0, take the positive square root.",
          "Solving gives x = 2 + √(y − 3).",
          "Thus f⁻¹(x) = 2 + √(x − 3), defined for x ≥ 3."
        ],
        "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
        "steps": [
          "Write y = (x − 2)² + 3. Since x − 2 ≥ 0, take the positive square root.",
          "Solving gives x = 2 + √(y − 3).",
          "Thus f⁻¹(x) = 2 + √(x − 3), defined for x ≥ 3."
        ],
        "id": "precalculus.1.4f1",
        "topic": [
          0,
          3
        ]
      },
      {
        "type": "numeric",
        "prompt": "On all real inputs let f(x) = 4x + 6. Find f⁻¹(6).",
        "answer": 0,
        "hint": "A nonzero slope makes this function one-to-one. The inverse undoes the addition before it undoes multiplication.",
        "steps": [
          "A nonzero slope makes this function one-to-one. The inverse undoes the addition before it undoes multiplication.",
          "Zero is the input whose output is 6."
        ],
        "id": "precalculus.0.fextra0.0.0",
        "topic": [
          0,
          3
        ]
      },
      {
        "type": "numeric",
        "prompt": "On all real inputs let f(x) = 4x + 6. Find f⁻¹(14).",
        "answer": 2,
        "hint": "A nonzero slope makes this function one-to-one. The inverse undoes the addition before it undoes multiplication.",
        "steps": [
          "A nonzero slope makes this function one-to-one. The inverse undoes the addition before it undoes multiplication.",
          "Subtract 6 and divide the result 8 by 4."
        ],
        "id": "precalculus.0.fextra0.0.1",
        "topic": [
          0,
          3
        ]
      },
      {
        "type": "numeric",
        "prompt": "On all real inputs let f(x) = 4x + 6. Find the value of f⁻¹(f(5)).",
        "answer": 5,
        "hint": "A nonzero slope makes this function one-to-one. The inverse undoes the addition before it undoes multiplication.",
        "steps": [
          "A nonzero slope makes this function one-to-one. The inverse undoes the addition before it undoes multiplication.",
          "The inverse returns the original input."
        ],
        "id": "precalculus.0.fextra0.0.2",
        "topic": [
          0,
          3
        ]
      },
      {
        "type": "numeric",
        "prompt": "On all real inputs let f(x) = 6x + 8. Find f⁻¹(8).",
        "answer": 0,
        "hint": "A nonzero slope makes this function one-to-one. The inverse undoes the addition before it undoes multiplication.",
        "steps": [
          "A nonzero slope makes this function one-to-one. The inverse undoes the addition before it undoes multiplication.",
          "Zero is the input whose output is 8."
        ],
        "id": "precalculus.0.fextra0.1.0",
        "topic": [
          0,
          3
        ]
      },
      {
        "type": "numeric",
        "prompt": "On all real inputs let f(x) = 6x + 8. Find f⁻¹(20).",
        "answer": 2,
        "hint": "A nonzero slope makes this function one-to-one. The inverse undoes the addition before it undoes multiplication.",
        "steps": [
          "A nonzero slope makes this function one-to-one. The inverse undoes the addition before it undoes multiplication.",
          "Subtract 8 and divide the result 12 by 6."
        ],
        "id": "precalculus.0.fextra0.1.1",
        "topic": [
          0,
          3
        ]
      },
      {
        "type": "numeric",
        "prompt": "On all real inputs let f(x) = 6x + 8. Find the value of f⁻¹(f(7)).",
        "answer": 7,
        "hint": "A nonzero slope makes this function one-to-one. The inverse undoes the addition before it undoes multiplication.",
        "steps": [
          "A nonzero slope makes this function one-to-one. The inverse undoes the addition before it undoes multiplication.",
          "The inverse returns the original input."
        ],
        "id": "precalculus.0.fextra0.1.2",
        "topic": [
          0,
          3
        ]
      },
      {
        "type": "choice",
        "prompt": "For (x − 3)³(x + 1)², where does the graph cross the x-axis?",
        "options": [
          "−1 only",
          "3 only",
          "Both −1 and 3",
          "Neither zero"
        ],
        "answer": "3 only",
        "hint": "For a polynomial, the leading term controls both ends of the graph.",
        "steps": [
          "For a polynomial, the leading term controls both ends of the graph.",
          "Only the zero at 3 has odd multiplicity."
        ],
        "id": "precalculus.2.1f0",
        "topic": [
          1,
          0
        ]
      },
      {
        "type": "order",
        "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Describe P(x) = −(x + 2)²(x − 1).",
        "options": [
          "Its leading term is −x³. The left end rises and the right end falls.",
          "At −2 the even multiplicity makes the graph touch the axis and turn back.",
          "At 1 the multiplicity is one, so the graph crosses the axis."
        ],
        "answer": [
          "Its leading term is −x³. The left end rises and the right end falls.",
          "At −2 the even multiplicity makes the graph touch the axis and turn back.",
          "At 1 the multiplicity is one, so the graph crosses the axis."
        ],
        "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
        "steps": [
          "Its leading term is −x³. The left end rises and the right end falls.",
          "At −2 the even multiplicity makes the graph touch the axis and turn back.",
          "At 1 the multiplicity is one, so the graph crosses the axis."
        ],
        "id": "precalculus.2.1f1",
        "topic": [
          1,
          0
        ]
      },
      {
        "type": "choice",
        "prompt": "What is the right-end behavior of −3x⁴ + x?",
        "options": [
          "Rises without bound",
          "Approaches zero",
          "Falls without bound",
          "Approaches −3"
        ],
        "answer": "Falls without bound",
        "hint": "For a polynomial, the leading term controls both ends of the graph.",
        "steps": [
          "For a polynomial, the leading term controls both ends of the graph.",
          "For large positive x the highest-degree term is large and negative."
        ],
        "id": "precalculus.2.1f2",
        "topic": [
          1,
          0
        ]
      },
      {
        "type": "choice",
        "prompt": "If dividing P(x) by x − 5 leaves remainder 7, what is P(5)?",
        "options": [
          "5",
          "7",
          "0",
          "35"
        ],
        "answer": "7",
        "hint": "For a polynomial, the leading term controls both ends of the graph.",
        "steps": [
          "For a polynomial, the leading term controls both ends of the graph.",
          "The remainder theorem gives P(5) = 7."
        ],
        "id": "precalculus.2.1f3",
        "topic": [
          1,
          0
        ]
      },
      {
        "type": "choice",
        "prompt": "Which monic quadratic has zeros 3 ± 2i?",
        "options": [
          "x² − 6x + 13",
          "x² − 6x + 5",
          "x² + 6x + 13",
          "x² − 3x + 4"
        ],
        "answer": "x² − 6x + 13",
        "hint": "For a polynomial, the leading term controls both ends of the graph.",
        "steps": [
          "For a polynomial, the leading term controls both ends of the graph.",
          "The product is (x − 3)² + 4 = x² − 6x + 13."
        ],
        "id": "precalculus.2.1f4",
        "topic": [
          1,
          0
        ]
      },
      {
        "type": "choice",
        "prompt": "What is the remainder when x³ + 2x − 1 is divided by x + 2?",
        "options": [
          "−13",
          "−5",
          "3",
          "11"
        ],
        "answer": "−13",
        "hint": "Dividing P(x) by x − r produces a remainder of P(r).",
        "steps": [
          "Dividing P(x) by x − r produces a remainder of P(r).",
          "Evaluate at −2 to get −8 − 4 − 1 = −13."
        ],
        "id": "precalculus.2.2f0",
        "topic": [
          1,
          1
        ]
      },
      {
        "type": "order",
        "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Factor x³ − 4x² + x + 6.",
        "options": [
          "P(2) = 8 − 16 + 2 + 6 = 0, so x − 2 is a factor.",
          "Dividing by x − 2 gives x² − 2x − 3.",
          "Factor the quotient to obtain (x − 2)(x − 3)(x + 1)."
        ],
        "answer": [
          "P(2) = 8 − 16 + 2 + 6 = 0, so x − 2 is a factor.",
          "Dividing by x − 2 gives x² − 2x − 3.",
          "Factor the quotient to obtain (x − 2)(x − 3)(x + 1)."
        ],
        "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
        "steps": [
          "P(2) = 8 − 16 + 2 + 6 = 0, so x − 2 is a factor.",
          "Dividing by x − 2 gives x² − 2x − 3.",
          "Factor the quotient to obtain (x − 2)(x − 3)(x + 1)."
        ],
        "id": "precalculus.2.2f1",
        "topic": [
          1,
          1
        ]
      },
      {
        "type": "choice",
        "prompt": "Where is the hole of (x² − 4)/(x − 2)?",
        "options": [
          "(−2, 0)",
          "(2, 0)",
          "(4, 2)",
          "(2, 4)"
        ],
        "answer": "(2, 4)",
        "hint": "Dividing P(x) by x − r produces a remainder of P(r).",
        "steps": [
          "Dividing P(x) by x − r produces a remainder of P(r).",
          "The simplified function is x + 2, with x = 2 excluded."
        ],
        "id": "precalculus.2.2f4",
        "topic": [
          1,
          1
        ]
      },
      {
        "type": "choice",
        "prompt": "A real-coefficient quartic has zeros 2, −3, and 1 + 4i. What is the fourth?",
        "options": [
          "−1 + 4i",
          "1 − 4i",
          "−1 − 4i",
          "4 + i"
        ],
        "answer": "1 − 4i",
        "hint": "A degree-n polynomial has n complex zeros counted with multiplicity.",
        "steps": [
          "A degree-n polynomial has n complex zeros counted with multiplicity.",
          "The conjugate of 1 + 4i is 1 − 4i."
        ],
        "id": "precalculus.2.3f0",
        "topic": [
          1,
          2
        ]
      },
      {
        "type": "order",
        "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Build a monic cubic with zeros −1, 2 + i and 2 − i.",
        "options": [
          "Multiply the conjugate factors to get (x − 2)² + 1 = x² − 4x + 5.",
          "The zero −1 adds the factor x + 1.",
          "The cubic is (x + 1)(x² − 4x + 5) = x³ − 3x² + x + 5."
        ],
        "answer": [
          "Multiply the conjugate factors to get (x − 2)² + 1 = x² − 4x + 5.",
          "The zero −1 adds the factor x + 1.",
          "The cubic is (x + 1)(x² − 4x + 5) = x³ − 3x² + x + 5."
        ],
        "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
        "steps": [
          "Multiply the conjugate factors to get (x − 2)² + 1 = x² − 4x + 5.",
          "The zero −1 adds the factor x + 1.",
          "The cubic is (x + 1)(x² − 4x + 5) = x³ − 3x² + x + 5."
        ],
        "id": "precalculus.2.3f1",
        "topic": [
          1,
          2
        ]
      },
      {
        "type": "choice",
        "prompt": "What is the horizontal asymptote of (6x² + 1)/(2x² − x + 1)?",
        "options": [
          "y = 0",
          "y = 2",
          "y = 3",
          "x = 3"
        ],
        "answer": "y = 3",
        "hint": "A degree-n polynomial has n complex zeros counted with multiplicity.",
        "steps": [
          "A degree-n polynomial has n complex zeros counted with multiplicity.",
          "Equal degrees give the ratio of leading coefficients, 6/2 = 3."
        ],
        "id": "precalculus.2.3f4",
        "topic": [
          1,
          2
        ]
      },
      {
        "type": "choice",
        "prompt": "What is the slant asymptote of (x² + x + 2)/x?",
        "options": [
          "y = x − 1",
          "y = 2x",
          "y = x + 1",
          "y = x + 2"
        ],
        "answer": "y = x + 1",
        "hint": "Factor the numerator and denominator first.",
        "steps": [
          "Factor the numerator and denominator first.",
          "Divide to obtain x + 1 + 2/x. The final term approaches zero at both ends."
        ],
        "id": "precalculus.2.4f0",
        "topic": [
          1,
          3
        ]
      },
      {
        "type": "order",
        "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Analyze R(x) = (x² − 1)/(x² − 3x + 2).",
        "options": [
          "Factor to get (x − 1)(x + 1)/[(x − 1)(x − 2)]. Keep x ≠ 1, 2.",
          "The simplified expression at x = 1 equals −2, so the hole is (1, −2). The surviving factor gives x = 2 as a vertical asymptote.",
          "Both degrees are two and the leading coefficients agree, so the horizontal asymptote is y = 1."
        ],
        "answer": [
          "Factor to get (x − 1)(x + 1)/[(x − 1)(x − 2)]. Keep x ≠ 1, 2.",
          "The simplified expression at x = 1 equals −2, so the hole is (1, −2). The surviving factor gives x = 2 as a vertical asymptote.",
          "Both degrees are two and the leading coefficients agree, so the horizontal asymptote is y = 1."
        ],
        "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
        "steps": [
          "Factor to get (x − 1)(x + 1)/[(x − 1)(x − 2)]. Keep x ≠ 1, 2.",
          "The simplified expression at x = 1 equals −2, so the hole is (1, −2). The surviving factor gives x = 2 as a vertical asymptote.",
          "Both degrees are two and the leading coefficients agree, so the horizontal asymptote is y = 1."
        ],
        "id": "precalculus.2.4f1",
        "topic": [
          1,
          3
        ]
      },
      {
        "type": "numeric",
        "prompt": "Let P(x) = (x − 4)²(x + 6)³. What is the degree?",
        "answer": 5,
        "hint": "An even-multiplicity root touches the axis locally. An odd-multiplicity root crosses it. The degree adds the exponents of the factors.",
        "steps": [
          "An even-multiplicity root touches the axis locally. An odd-multiplicity root crosses it. The degree adds the exponents of the factors.",
          "Add the multiplicities, 2 and 3."
        ],
        "id": "precalculus.1.fextra0.0.0",
        "topic": [
          1,
          0
        ]
      },
      {
        "type": "numeric",
        "prompt": "Let P(x) = (x − 4)²(x + 6)³. At what x-value does the graph cross the axis?",
        "answer": -6,
        "hint": "An even-multiplicity root touches the axis locally. An odd-multiplicity root crosses it. The degree adds the exponents of the factors.",
        "steps": [
          "An even-multiplicity root touches the axis locally. An odd-multiplicity root crosses it. The degree adds the exponents of the factors.",
          "The root −6 has odd multiplicity 3."
        ],
        "id": "precalculus.1.fextra0.0.1",
        "topic": [
          1,
          0
        ]
      },
      {
        "type": "numeric",
        "prompt": "Let P(x) = (x − 4)²(x + 6)³. At what x-value does the graph touch without crossing?",
        "answer": 4,
        "hint": "An even-multiplicity root touches the axis locally. An odd-multiplicity root crosses it. The degree adds the exponents of the factors.",
        "steps": [
          "An even-multiplicity root touches the axis locally. An odd-multiplicity root crosses it. The degree adds the exponents of the factors.",
          "The root 4 has even multiplicity 2."
        ],
        "id": "precalculus.1.fextra0.0.2",
        "topic": [
          1,
          0
        ]
      },
      {
        "type": "numeric",
        "prompt": "Let P(x) = (x − 6)²(x + 8)³. What is the degree?",
        "answer": 5,
        "hint": "An even-multiplicity root touches the axis locally. An odd-multiplicity root crosses it. The degree adds the exponents of the factors.",
        "steps": [
          "An even-multiplicity root touches the axis locally. An odd-multiplicity root crosses it. The degree adds the exponents of the factors.",
          "Add the multiplicities, 2 and 3."
        ],
        "id": "precalculus.1.fextra0.1.0",
        "topic": [
          1,
          0
        ]
      },
      {
        "type": "numeric",
        "prompt": "Let P(x) = (x − 6)²(x + 8)³. At what x-value does the graph cross the axis?",
        "answer": -8,
        "hint": "An even-multiplicity root touches the axis locally. An odd-multiplicity root crosses it. The degree adds the exponents of the factors.",
        "steps": [
          "An even-multiplicity root touches the axis locally. An odd-multiplicity root crosses it. The degree adds the exponents of the factors.",
          "The root −8 has odd multiplicity 3."
        ],
        "id": "precalculus.1.fextra0.1.1",
        "topic": [
          1,
          0
        ]
      },
      {
        "type": "numeric",
        "prompt": "Let P(x) = (x − 6)²(x + 8)³. At what x-value does the graph touch without crossing?",
        "answer": 6,
        "hint": "An even-multiplicity root touches the axis locally. An odd-multiplicity root crosses it. The degree adds the exponents of the factors.",
        "steps": [
          "An even-multiplicity root touches the axis locally. An odd-multiplicity root crosses it. The degree adds the exponents of the factors.",
          "The root 6 has even multiplicity 2."
        ],
        "id": "precalculus.1.fextra0.1.2",
        "topic": [
          1,
          0
        ]
      },
      {
        "type": "choice",
        "prompt": "A quantity drops 12% each day. What is its daily factor?",
        "options": [
          "0.12",
          "1.12",
          "0.88",
          "0.98"
        ],
        "answer": "0.88",
        "hint": "In A(t) = A₀bᵗ, b is the factor for one time unit.",
        "steps": [
          "In A(t) = A₀bᵗ, b is the factor for one time unit.",
          "The remaining fraction is 1 − 0.12 = 0.88."
        ],
        "id": "precalculus.3.1f0",
        "topic": [
          2,
          0
        ]
      },
      {
        "type": "order",
        "prompt": "Rebuild the worked solution in the sequence shown in your lesson. A culture grows from 300 to 675 cells in two hours. Find the hourly factor.",
        "options": [
          "Write 675 = 300b² and divide to obtain b² = 2.25.",
          "Use the positive root b = 1.5. The hourly growth rate is 50%.",
          "At three hours the model predicts 300(1.5)³ = 1012.5, or about 1,013 cells."
        ],
        "answer": [
          "Write 675 = 300b² and divide to obtain b² = 2.25.",
          "Use the positive root b = 1.5. The hourly growth rate is 50%.",
          "At three hours the model predicts 300(1.5)³ = 1012.5, or about 1,013 cells."
        ],
        "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
        "steps": [
          "Write 675 = 300b² and divide to obtain b² = 2.25.",
          "Use the positive root b = 1.5. The hourly growth rate is 50%.",
          "At three hours the model predicts 300(1.5)³ = 1012.5, or about 1,013 cells."
        ],
        "id": "precalculus.3.1f1",
        "topic": [
          2,
          0
        ]
      },
      {
        "type": "choice",
        "prompt": "Which data show exact exponential growth over equal time steps?",
        "options": [
          "3, 6, 9, 12",
          "2, 4, 9, 16",
          "4, 6, 9, 13.5",
          "1, 4, 9, 16"
        ],
        "answer": "4, 6, 9, 13.5",
        "hint": "In A(t) = A₀bᵗ, b is the factor for one time unit.",
        "steps": [
          "In A(t) = A₀bᵗ, b is the factor for one time unit.",
          "The successive ratios are all 1.5."
        ],
        "id": "precalculus.3.1f2",
        "topic": [
          2,
          0
        ]
      },
      {
        "type": "choice",
        "prompt": "What is log₃(1/27)?",
        "options": [
          "−3",
          "−1/3",
          "3",
          "1/3"
        ],
        "answer": "−3",
        "hint": "In A(t) = A₀bᵗ, b is the factor for one time unit.",
        "steps": [
          "In A(t) = A₀bᵗ, b is the factor for one time unit.",
          "A logarithm asks for an exponent. Since 3⁻³ = 1/27, that exponent is −3."
        ],
        "id": "precalculus.3.1f3",
        "topic": [
          2,
          0
        ]
      },
      {
        "type": "choice",
        "prompt": "Solve ln(x + 1) = ln(7 − x).",
        "options": [
          "4",
          "3",
          "6",
          "−3"
        ],
        "answer": "3",
        "hint": "In A(t) = A₀bᵗ, b is the factor for one time unit.",
        "steps": [
          "In A(t) = A₀bᵗ, b is the factor for one time unit.",
          "Set the positive arguments equal. x + 1 = 7 − x gives x = 3, with both arguments equal to 4."
        ],
        "id": "precalculus.3.1f4",
        "topic": [
          2,
          0
        ]
      },
      {
        "type": "choice",
        "prompt": "For x > 0 and y > 0, which expression equals ln(x³/y)?",
        "options": [
          "ln(3x) − ln y",
          "3 ln x − ln y",
          "3 ln x / ln y",
          "ln x − 3 ln y"
        ],
        "answer": "3 ln x − ln y",
        "hint": "For b > 0 and b ≠ 1, logᵦ(x) is the exponent that makes b raised to that exponent equal x.",
        "steps": [
          "For b > 0 and b ≠ 1, logᵦ(x) is the exponent that makes b raised to that exponent equal x.",
          "Apply the quotient rule, then the power rule."
        ],
        "id": "precalculus.3.2f0",
        "topic": [
          2,
          1
        ]
      },
      {
        "type": "order",
        "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Solve log₂(x − 1) + log₂(x − 3) = 3.",
        "options": [
          "The domain requires x > 3. Combine the logs to get log₂[(x − 1)(x − 3)] = 3.",
          "Convert to (x − 1)(x − 3) = 8, or x² − 4x − 5 = 0.",
          "The candidates are 5 and −1. Only 5 satisfies the domain."
        ],
        "answer": [
          "The domain requires x > 3. Combine the logs to get log₂[(x − 1)(x − 3)] = 3.",
          "Convert to (x − 1)(x − 3) = 8, or x² − 4x − 5 = 0.",
          "The candidates are 5 and −1. Only 5 satisfies the domain."
        ],
        "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
        "steps": [
          "The domain requires x > 3. Combine the logs to get log₂[(x − 1)(x − 3)] = 3.",
          "Convert to (x − 1)(x − 3) = 8, or x² − 4x − 5 = 0.",
          "The candidates are 5 and −1. Only 5 satisfies the domain."
        ],
        "id": "precalculus.3.2f1",
        "topic": [
          2,
          1
        ]
      },
      {
        "type": "choice",
        "prompt": "After three half-lives, what fraction remains?",
        "options": [
          "1/3",
          "3/8",
          "1/6",
          "1/8"
        ],
        "answer": "1/8",
        "hint": "For b > 0 and b ≠ 1, logᵦ(x) is the exponent that makes b raised to that exponent equal x.",
        "steps": [
          "For b > 0 and b ≠ 1, logᵦ(x) is the exponent that makes b raised to that exponent equal x.",
          "Each half-life multiplies by 1/2, giving (1/2)³."
        ],
        "id": "precalculus.3.2f4",
        "topic": [
          2,
          1
        ]
      },
      {
        "type": "choice",
        "prompt": "A population follows P(t) = 120e^(0.04t). What is its doubling time?",
        "options": [
          "ln(2)/0.04",
          "0.04/ln(2)",
          "120/0.04",
          "ln(120)/2"
        ],
        "answer": "ln(2)/0.04",
        "hint": "Use a logarithm to isolate an exponent.",
        "steps": [
          "Use a logarithm to isolate an exponent.",
          "Set 2 = e^(0.04t), take natural logs, and divide by 0.04."
        ],
        "id": "precalculus.3.3f0",
        "topic": [
          2,
          2
        ]
      },
      {
        "type": "order",
        "prompt": "Rebuild the worked solution in the sequence shown in your lesson. A material has a half-life of 8 years. When will 30% remain?",
        "options": [
          "Write 0.30 = (1/2)^(t/8). The initial amount cancels.",
          "Take logs and solve t = 8 ln(0.30)/ln(0.5).",
          "The result is about 13.9 years, between one and two half-lives."
        ],
        "answer": [
          "Write 0.30 = (1/2)^(t/8). The initial amount cancels.",
          "Take logs and solve t = 8 ln(0.30)/ln(0.5).",
          "The result is about 13.9 years, between one and two half-lives."
        ],
        "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
        "steps": [
          "Write 0.30 = (1/2)^(t/8). The initial amount cancels.",
          "Take logs and solve t = 8 ln(0.30)/ln(0.5).",
          "The result is about 13.9 years, between one and two half-lives."
        ],
        "id": "precalculus.3.3f1",
        "topic": [
          2,
          2
        ]
      },
      {
        "type": "choice",
        "prompt": "A balance of $500 earns 4% annually compounded quarterly. Which expression gives the balance after 2 years?",
        "options": [
          "500(1.04)⁸",
          "500(1.01)⁸",
          "500(1.01)²",
          "500(1.16)²"
        ],
        "answer": "500(1.01)⁸",
        "hint": "Use a logarithm to isolate an exponent.",
        "steps": [
          "Use a logarithm to isolate an exponent.",
          "The quarterly rate is 0.04/4 and there are 4 × 2 compounding periods."
        ],
        "id": "precalculus.3.3f4",
        "topic": [
          2,
          2
        ]
      },
      {
        "type": "numeric",
        "prompt": "Suppose log₂ x = 4 and log₂ y = 6, with x,y > 0. Evaluate log₂(xy).",
        "answer": 10,
        "hint": "Products add logarithms, quotients subtract, and exponents multiply the logarithm.",
        "steps": [
          "Products add logarithms, quotients subtract, and exponents multiply the logarithm.",
          "Add the two given logarithms."
        ],
        "id": "precalculus.2.fextra0.0.0",
        "topic": [
          2,
          1
        ]
      },
      {
        "type": "numeric",
        "prompt": "Suppose log₂ x = 4 and log₂ y = 6, with x,y > 0. Evaluate log₂(x/y).",
        "answer": -2,
        "hint": "Products add logarithms, quotients subtract, and exponents multiply the logarithm.",
        "steps": [
          "Products add logarithms, quotients subtract, and exponents multiply the logarithm.",
          "The difference is 4 − 6 = −2."
        ],
        "id": "precalculus.2.fextra0.0.1",
        "topic": [
          2,
          1
        ]
      },
      {
        "type": "numeric",
        "prompt": "Suppose log₂ x = 4 and log₂ y = 6, with x,y > 0. Evaluate log₂(x²y).",
        "answer": 14,
        "hint": "Products add logarithms, quotients subtract, and exponents multiply the logarithm.",
        "steps": [
          "Products add logarithms, quotients subtract, and exponents multiply the logarithm.",
          "Use 2 log₂ x + log₂ y."
        ],
        "id": "precalculus.2.fextra0.0.2",
        "topic": [
          2,
          1
        ]
      },
      {
        "type": "numeric",
        "prompt": "Suppose log₂ x = 6 and log₂ y = 8, with x,y > 0. Evaluate log₂(xy).",
        "answer": 14,
        "hint": "Products add logarithms, quotients subtract, and exponents multiply the logarithm.",
        "steps": [
          "Products add logarithms, quotients subtract, and exponents multiply the logarithm.",
          "Add the two given logarithms."
        ],
        "id": "precalculus.2.fextra0.1.0",
        "topic": [
          2,
          1
        ]
      },
      {
        "type": "numeric",
        "prompt": "Suppose log₂ x = 6 and log₂ y = 8, with x,y > 0. Evaluate log₂(x/y).",
        "answer": -2,
        "hint": "Products add logarithms, quotients subtract, and exponents multiply the logarithm.",
        "steps": [
          "Products add logarithms, quotients subtract, and exponents multiply the logarithm.",
          "The difference is 6 − 8 = −2."
        ],
        "id": "precalculus.2.fextra0.1.1",
        "topic": [
          2,
          1
        ]
      },
      {
        "type": "numeric",
        "prompt": "Suppose log₂ x = 6 and log₂ y = 8, with x,y > 0. Evaluate log₂(x²y).",
        "answer": 20,
        "hint": "Products add logarithms, quotients subtract, and exponents multiply the logarithm.",
        "steps": [
          "Products add logarithms, quotients subtract, and exponents multiply the logarithm.",
          "Use 2 log₂ x + log₂ y."
        ],
        "id": "precalculus.2.fextra0.1.2",
        "topic": [
          2,
          1
        ]
      },
      {
        "type": "choice",
        "prompt": "A sector has radius 6 and central angle π/3. What is its area?",
        "options": [
          "2π",
          "6π",
          "12π",
          "18π"
        ],
        "answer": "6π",
        "hint": "An angle of one radian cuts off an arc as long as the radius.",
        "steps": [
          "An angle of one radian cuts off an arc as long as the radius.",
          "A = (1/2)(6²)(π/3) = 6π."
        ],
        "id": "precalculus.4.1f0",
        "topic": [
          3,
          0
        ]
      },
      {
        "type": "order",
        "prompt": "Rebuild the worked solution in the sequence shown in your lesson. A wheel of radius 12 cm turns through 150°. Find the arc length.",
        "options": [
          "Convert the angle to radians by multiplying 150 by π/180, giving 5π/6.",
          "Use s = rθ to compute 12(5π/6).",
          "The rim travels 10π cm, about 31.4 cm."
        ],
        "answer": [
          "Convert the angle to radians by multiplying 150 by π/180, giving 5π/6.",
          "Use s = rθ to compute 12(5π/6).",
          "The rim travels 10π cm, about 31.4 cm."
        ],
        "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
        "steps": [
          "Convert the angle to radians by multiplying 150 by π/180, giving 5π/6.",
          "Use s = rθ to compute 12(5π/6).",
          "The rim travels 10π cm, about 31.4 cm."
        ],
        "id": "precalculus.4.1f1",
        "topic": [
          3,
          0
        ]
      },
      {
        "type": "choice",
        "prompt": "Convert 225° to radians.",
        "options": [
          "3π/4",
          "5π/4",
          "7π/6",
          "5π/6"
        ],
        "answer": "5π/4",
        "hint": "An angle of one radian cuts off an arc as long as the radius.",
        "steps": [
          "An angle of one radian cuts off an arc as long as the radius.",
          "Multiply 225 by π/180 and reduce."
        ],
        "id": "precalculus.4.1f2",
        "topic": [
          3,
          0
        ]
      },
      {
        "type": "choice",
        "prompt": "A radius of 4 subtends an arc of length 10. What is the angle in radians?",
        "options": [
          "40",
          "0.4",
          "2.5",
          "5"
        ],
        "answer": "2.5",
        "hint": "An angle of one radian cuts off an arc as long as the radius.",
        "steps": [
          "An angle of one radian cuts off an arc as long as the radius.",
          "θ = s/r = 10/4 = 2.5."
        ],
        "id": "precalculus.4.1f3",
        "topic": [
          3,
          0
        ]
      },
      {
        "type": "choice",
        "prompt": "Which point corresponds to θ = 4π/3?",
        "options": [
          "(−1/2, −√3/2)",
          "(−√3/2, −1/2)",
          "(1/2, −√3/2)",
          "(−1/2, √3/2)"
        ],
        "answer": "(−1/2, −√3/2)",
        "hint": "An angle of one radian cuts off an arc as long as the radius.",
        "steps": [
          "An angle of one radian cuts off an arc as long as the radius.",
          "The reference angle is π/3 in quadrant III, where both coordinates are negative."
        ],
        "id": "precalculus.4.1f4",
        "topic": [
          3,
          0
        ]
      },
      {
        "type": "choice",
        "prompt": "What is sin(7π/4)?",
        "options": [
          "√2/2",
          "−1/2",
          "−√2/2",
          "√3/2"
        ],
        "answer": "−√2/2",
        "hint": "At an angle θ, the terminal point of the unit circle is (cos θ, sin θ).",
        "steps": [
          "At an angle θ, the terminal point of the unit circle is (cos θ, sin θ).",
          "The reference angle is π/4 in quadrant IV, where the y-coordinate is negative."
        ],
        "id": "precalculus.4.2f0",
        "topic": [
          3,
          1
        ]
      },
      {
        "type": "order",
        "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Evaluate cos(5π/6) and sin(5π/6).",
        "options": [
          "The angle lies in quadrant II. Its reference angle is π − 5π/6 = π/6.",
          "For π/6, the magnitudes are √3/2 horizontally and 1/2 vertically.",
          "The x-coordinate is negative and y is positive, so the values are −√3/2 and 1/2."
        ],
        "answer": [
          "The angle lies in quadrant II. Its reference angle is π − 5π/6 = π/6.",
          "For π/6, the magnitudes are √3/2 horizontally and 1/2 vertically.",
          "The x-coordinate is negative and y is positive, so the values are −√3/2 and 1/2."
        ],
        "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
        "steps": [
          "The angle lies in quadrant II. Its reference angle is π − 5π/6 = π/6.",
          "For π/6, the magnitudes are √3/2 horizontally and 1/2 vertically.",
          "The x-coordinate is negative and y is positive, so the values are −√3/2 and 1/2."
        ],
        "id": "precalculus.4.2f1",
        "topic": [
          3,
          1
        ]
      },
      {
        "type": "choice",
        "prompt": "What is csc(π/6)?",
        "options": [
          "1/2",
          "√3",
          "2/√3",
          "2"
        ],
        "answer": "2",
        "hint": "At an angle θ, the terminal point of the unit circle is (cos θ, sin θ).",
        "steps": [
          "At an angle θ, the terminal point of the unit circle is (cos θ, sin θ).",
          "Cosecant is the reciprocal of sine, and sin(π/6) = 1/2."
        ],
        "id": "precalculus.4.2f4",
        "topic": [
          3,
          1
        ]
      },
      {
        "type": "choice",
        "prompt": "At which angle is tan θ undefined?",
        "options": [
          "π/4",
          "π",
          "3π/2",
          "2π"
        ],
        "answer": "3π/2",
        "hint": "Tangent is sin θ/cos θ, while cotangent is its reciprocal where both exist.",
        "steps": [
          "Tangent is sin θ/cos θ, while cotangent is its reciprocal where both exist.",
          "Cosine equals zero at 3π/2, so sin θ/cos θ is undefined."
        ],
        "id": "precalculus.4.3f0",
        "topic": [
          3,
          2
        ]
      },
      {
        "type": "order",
        "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Suppose sin θ = 3/5 and θ is in quadrant II. Find sec θ and tan θ.",
        "options": [
          "Use cos²θ = 1 − 9/25 = 16/25. The quadrant gives cos θ = −4/5.",
          "Take the reciprocal to get sec θ = −5/4.",
          "Divide to obtain tan θ = (3/5)/(−4/5) = −3/4."
        ],
        "answer": [
          "Use cos²θ = 1 − 9/25 = 16/25. The quadrant gives cos θ = −4/5.",
          "Take the reciprocal to get sec θ = −5/4.",
          "Divide to obtain tan θ = (3/5)/(−4/5) = −3/4."
        ],
        "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
        "steps": [
          "Use cos²θ = 1 − 9/25 = 16/25. The quadrant gives cos θ = −4/5.",
          "Take the reciprocal to get sec θ = −5/4.",
          "Divide to obtain tan θ = (3/5)/(−4/5) = −3/4."
        ],
        "id": "precalculus.4.3f1",
        "topic": [
          3,
          2
        ]
      },
      {
        "type": "choice",
        "prompt": "Which angle is coterminal with −π/3?",
        "options": [
          "π/3",
          "5π/3",
          "2π/3",
          "4π/3"
        ],
        "answer": "5π/3",
        "hint": "Tangent is sin θ/cos θ, while cotangent is its reciprocal where both exist.",
        "steps": [
          "Tangent is sin θ/cos θ, while cotangent is its reciprocal where both exist.",
          "Adding one full turn gives −π/3 + 2π = 5π/3."
        ],
        "id": "precalculus.4.3f4",
        "topic": [
          3,
          2
        ]
      },
      {
        "type": "numeric",
        "prompt": "A sector of radius 4 has arc length 8. Find θ in radians.",
        "answer": 2,
        "hint": "Use arc length s = rθ and sector area A = r²θ/2 with θ in radians.",
        "steps": [
          "Use arc length s = rθ and sector area A = r²θ/2 with θ in radians.",
          "Divide arc length by radius."
        ],
        "id": "precalculus.3.fextra0.0.0",
        "topic": [
          3,
          0
        ]
      },
      {
        "type": "numeric",
        "prompt": "A sector of radius 4 has arc length 8. Find the sector area.",
        "answer": 16,
        "hint": "Use arc length s = rθ and sector area A = r²θ/2 with θ in radians.",
        "steps": [
          "Use arc length s = rθ and sector area A = r²θ/2 with θ in radians.",
          "The area is half of 4² times 2."
        ],
        "id": "precalculus.3.fextra0.0.1",
        "topic": [
          3,
          0
        ]
      },
      {
        "type": "numeric",
        "prompt": "A sector of radius 4 has arc length 8. Find the perimeter of the sector, including the two radii.",
        "answer": 16,
        "hint": "Use arc length s = rθ and sector area A = r²θ/2 with θ in radians.",
        "steps": [
          "Use arc length s = rθ and sector area A = r²θ/2 with θ in radians.",
          "Add the arc length 8 to two radii of length 4."
        ],
        "id": "precalculus.3.fextra0.0.2",
        "topic": [
          3,
          0
        ]
      },
      {
        "type": "numeric",
        "prompt": "A sector of radius 6 has arc length 12. Find θ in radians.",
        "answer": 2,
        "hint": "Use arc length s = rθ and sector area A = r²θ/2 with θ in radians.",
        "steps": [
          "Use arc length s = rθ and sector area A = r²θ/2 with θ in radians.",
          "Divide arc length by radius."
        ],
        "id": "precalculus.3.fextra0.1.0",
        "topic": [
          3,
          0
        ]
      },
      {
        "type": "numeric",
        "prompt": "A sector of radius 6 has arc length 12. Find the sector area.",
        "answer": 36,
        "hint": "Use arc length s = rθ and sector area A = r²θ/2 with θ in radians.",
        "steps": [
          "Use arc length s = rθ and sector area A = r²θ/2 with θ in radians.",
          "The area is half of 6² times 2."
        ],
        "id": "precalculus.3.fextra0.1.1",
        "topic": [
          3,
          0
        ]
      },
      {
        "type": "numeric",
        "prompt": "A sector of radius 6 has arc length 12. Find the perimeter of the sector, including the two radii.",
        "answer": 24,
        "hint": "Use arc length s = rθ and sector area A = r²θ/2 with θ in radians.",
        "steps": [
          "Use arc length s = rθ and sector area A = r²θ/2 with θ in radians.",
          "Add the arc length 12 to two radii of length 6."
        ],
        "id": "precalculus.3.fextra0.1.2",
        "topic": [
          3,
          0
        ]
      },
      {
        "type": "choice",
        "prompt": "What is the period of y = −4 cos(3x) + 2?",
        "options": [
          "6π",
          "3π",
          "2π/3",
          "π/3"
        ],
        "answer": "2π/3",
        "hint": "For y = A sin(B(x − C)) + D with B > 0, the midline is y = D, amplitude is |A|, period is 2π/B, and the horizontal shift is C.",
        "steps": [
          "For y = A sin(B(x − C)) + D with B > 0, the midline is y = D, amplitude is |A|, period is 2π/B, and the horizontal shift is C.",
          "The factor 3 inside cosine makes the period 2π/3."
        ],
        "id": "precalculus.5.1f0",
        "topic": [
          4,
          0
        ]
      },
      {
        "type": "order",
        "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Sketch one cycle of y = 3 sin(2(x − π/4)) − 1.",
        "options": [
          "The midline is −1 and the period is π. The quarter-period is π/4.",
          "Start at (π/4, −1). Add quarter-periods to reach (π/2, 2), (3π/4, −1), and (π, −4).",
          "Return to the midline at (5π/4, −1) and connect the points with a smooth periodic curve."
        ],
        "answer": [
          "The midline is −1 and the period is π. The quarter-period is π/4.",
          "Start at (π/4, −1). Add quarter-periods to reach (π/2, 2), (3π/4, −1), and (π, −4).",
          "Return to the midline at (5π/4, −1) and connect the points with a smooth periodic curve."
        ],
        "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
        "steps": [
          "The midline is −1 and the period is π. The quarter-period is π/4.",
          "Start at (π/4, −1). Add quarter-periods to reach (π/2, 2), (3π/4, −1), and (π, −4).",
          "Return to the midline at (5π/4, −1) and connect the points with a smooth periodic curve."
        ],
        "id": "precalculus.5.1f1",
        "topic": [
          4,
          0
        ]
      },
      {
        "type": "choice",
        "prompt": "What is the midline of y = −5 sin(4x) + 6?",
        "options": [
          "y = 4",
          "y = −5",
          "y = 6",
          "y = 1"
        ],
        "answer": "y = 6",
        "hint": "For y = A sin(B(x − C)) + D with B > 0, the midline is y = D, amplitude is |A|, period is 2π/B, and the horizontal shift is C.",
        "steps": [
          "For y = A sin(B(x − C)) + D with B > 0, the midline is y = D, amplitude is |A|, period is 2π/B, and the horizontal shift is C.",
          "The constant outside the sine shifts its center to 6."
        ],
        "id": "precalculus.5.1f2",
        "topic": [
          4,
          0
        ]
      },
      {
        "type": "choice",
        "prompt": "A sinusoid has period 8. Which positive B belongs in sin(Bx)?",
        "options": [
          "π/8",
          "π/4",
          "4π",
          "8π"
        ],
        "answer": "π/4",
        "hint": "For y = A sin(B(x − C)) + D with B > 0, the midline is y = D, amplitude is |A|, period is 2π/B, and the horizontal shift is C.",
        "steps": [
          "For y = A sin(B(x − C)) + D with B > 0, the midline is y = D, amplitude is |A|, period is 2π/B, and the horizontal shift is C.",
          "B = 2π/8 = π/4."
        ],
        "id": "precalculus.5.1f3",
        "topic": [
          4,
          0
        ]
      },
      {
        "type": "choice",
        "prompt": "What is the period of y = tan(x/3)?",
        "options": [
          "π/3",
          "6π",
          "3π",
          "2π/3"
        ],
        "answer": "3π",
        "hint": "For y = A sin(B(x − C)) + D with B > 0, the midline is y = D, amplitude is |A|, period is 2π/B, and the horizontal shift is C.",
        "steps": [
          "For y = A sin(B(x − C)) + D with B > 0, the midline is y = D, amplitude is |A|, period is 2π/B, and the horizontal shift is C.",
          "Tangent's period scales to π/(1/3) = 3π."
        ],
        "id": "precalculus.5.1f4",
        "topic": [
          4,
          0
        ]
      },
      {
        "type": "choice",
        "prompt": "Which values can y = sec x take?",
        "options": [
          "Only values from −1 to 1",
          "Every real value",
          "Only positive values",
          "Values ≤ −1 or ≥ 1"
        ],
        "answer": "Values ≤ −1 or ≥ 1",
        "hint": "Tangent has period π and vertical asymptotes where cosine vanishes.",
        "steps": [
          "Tangent has period π and vertical asymptotes where cosine vanishes.",
          "Reciprocals of nonzero cosine values have absolute value at least 1."
        ],
        "id": "precalculus.5.2f0",
        "topic": [
          4,
          1
        ]
      },
      {
        "type": "order",
        "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Find the two asymptotes around x = 0 for y = tan(2x).",
        "options": [
          "The cosine denominator vanishes when 2x = π/2 + kπ for an integer k.",
          "Divide by 2 to get x = π/4 + kπ/2.",
          "The nearest such values are x = −π/4 and x = π/4. The center of the branch is (0, 0)."
        ],
        "answer": [
          "The cosine denominator vanishes when 2x = π/2 + kπ for an integer k.",
          "Divide by 2 to get x = π/4 + kπ/2.",
          "The nearest such values are x = −π/4 and x = π/4. The center of the branch is (0, 0)."
        ],
        "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
        "steps": [
          "The cosine denominator vanishes when 2x = π/2 + kπ for an integer k.",
          "Divide by 2 to get x = π/4 + kπ/2.",
          "The nearest such values are x = −π/4 and x = π/4. The center of the branch is (0, 0)."
        ],
        "id": "precalculus.5.2f1",
        "topic": [
          4,
          1
        ]
      },
      {
        "type": "choice",
        "prompt": "A Ferris wheel has a center height of 18 m and a radius of 12 m. What is the lowest seat height?",
        "options": [
          "6 m",
          "12 m",
          "18 m",
          "30 m"
        ],
        "answer": "6 m",
        "hint": "Tangent has period π and vertical asymptotes where cosine vanishes.",
        "steps": [
          "Tangent has period π and vertical asymptotes where cosine vanishes.",
          "At the bottom a seat lies one radius below the center, at 18 − 12 = 6."
        ],
        "id": "precalculus.5.2f4",
        "topic": [
          4,
          1
        ]
      },
      {
        "type": "choice",
        "prompt": "A sinusoid ranges from 7 to 19. What are its amplitude and midline?",
        "options": [
          "12 and 13",
          "6 and 13",
          "6 and 12",
          "13 and 6"
        ],
        "answer": "6 and 13",
        "hint": "From the highest and lowest measurements, compute the midline as their mean and the amplitude as half their difference.",
        "steps": [
          "From the highest and lowest measurements, compute the midline as their mean and the amplitude as half their difference.",
          "Half the range is 6 and the mean of 7 and 19 is 13."
        ],
        "id": "precalculus.5.3f0",
        "topic": [
          4,
          2
        ]
      },
      {
        "type": "order",
        "prompt": "Rebuild the worked solution in the sequence shown in your lesson. A tide is 5 m at noon and 1 m six hours later. Assume a sinusoid with the next high at midnight. Model height t hours after noon.",
        "options": [
          "Average the extremes to get midline 3 m and subtract to get amplitude 2 m.",
          "A full cycle lasts 12 hours, so the angular frequency is 2π/12 = π/6.",
          "The initial height is maximal, giving h(t) = 3 + 2 cos(πt/6). It predicts 3 m after three hours."
        ],
        "answer": [
          "Average the extremes to get midline 3 m and subtract to get amplitude 2 m.",
          "A full cycle lasts 12 hours, so the angular frequency is 2π/12 = π/6.",
          "The initial height is maximal, giving h(t) = 3 + 2 cos(πt/6). It predicts 3 m after three hours."
        ],
        "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
        "steps": [
          "Average the extremes to get midline 3 m and subtract to get amplitude 2 m.",
          "A full cycle lasts 12 hours, so the angular frequency is 2π/12 = π/6.",
          "The initial height is maximal, giving h(t) = 3 + 2 cos(πt/6). It predicts 3 m after three hours."
        ],
        "id": "precalculus.5.3f1",
        "topic": [
          4,
          2
        ]
      },
      {
        "type": "choice",
        "prompt": "What is arctan(1)?",
        "options": [
          "5π/4",
          "π",
          "π/2",
          "π/4"
        ],
        "answer": "π/4",
        "hint": "From the highest and lowest measurements, compute the midline as their mean and the amplitude as half their difference.",
        "steps": [
          "From the highest and lowest measurements, compute the midline as their mean and the amplitude as half their difference.",
          "The principal angle with tangent 1 is π/4."
        ],
        "id": "precalculus.5.3f4",
        "topic": [
          4,
          2
        ]
      },
      {
        "type": "choice",
        "prompt": "Evaluate arcsin(−√3/2).",
        "options": [
          "4π/3",
          "−π/3",
          "−2π/3",
          "5π/3"
        ],
        "answer": "−π/3",
        "hint": "Inverse sine returns an angle in [−π/2, π/2].",
        "steps": [
          "Inverse sine returns an angle in [−π/2, π/2].",
          "The angle −π/3 lies in the principal range and has sine −√3/2."
        ],
        "id": "precalculus.5.4f0",
        "topic": [
          4,
          3
        ]
      },
      {
        "type": "order",
        "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Evaluate arccos(cos(5π/3)).",
        "options": [
          "The original angle 5π/3 is outside the output range of arccos.",
          "Its cosine is 1/2. The angle in [0, π] with cosine 1/2 is π/3.",
          "Therefore arccos(cos(5π/3)) = π/3."
        ],
        "answer": [
          "The original angle 5π/3 is outside the output range of arccos.",
          "Its cosine is 1/2. The angle in [0, π] with cosine 1/2 is π/3.",
          "Therefore arccos(cos(5π/3)) = π/3."
        ],
        "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
        "steps": [
          "The original angle 5π/3 is outside the output range of arccos.",
          "Its cosine is 1/2. The angle in [0, π] with cosine 1/2 is π/3.",
          "Therefore arccos(cos(5π/3)) = π/3."
        ],
        "id": "precalculus.5.4f1",
        "topic": [
          4,
          3
        ]
      },
      {
        "type": "numeric",
        "prompt": "A periodic quantity is modeled by y = −4 cos(2x) + 6. Find the largest value of y.",
        "answer": 10,
        "hint": "Cosine ranges from −1 through 1. The negative sign reflects the wave about its midline.",
        "steps": [
          "Cosine ranges from −1 through 1. The negative sign reflects the wave about its midline.",
          "Cosine at −1 makes the variable term +4."
        ],
        "id": "precalculus.4.fextra0.0.0",
        "topic": [
          4,
          0
        ]
      },
      {
        "type": "numeric",
        "prompt": "A periodic quantity is modeled by y = −4 cos(2x) + 6. Find y at x = 0.",
        "answer": 2,
        "hint": "Cosine ranges from −1 through 1. The negative sign reflects the wave about its midline.",
        "steps": [
          "Cosine ranges from −1 through 1. The negative sign reflects the wave about its midline.",
          "Cosine at zero is 1, so y = 6 − 4 = 2."
        ],
        "id": "precalculus.4.fextra0.0.1",
        "topic": [
          4,
          0
        ]
      },
      {
        "type": "numeric",
        "prompt": "A periodic quantity is modeled by y = −4 cos(2x) + 6. Find the smallest value of y.",
        "answer": 2,
        "hint": "Cosine ranges from −1 through 1. The negative sign reflects the wave about its midline.",
        "steps": [
          "Cosine ranges from −1 through 1. The negative sign reflects the wave about its midline.",
          "Cosine at 1 gives the lowest possible value, 6 − 4."
        ],
        "id": "precalculus.4.fextra0.0.2",
        "topic": [
          4,
          0
        ]
      },
      {
        "type": "numeric",
        "prompt": "A periodic quantity is modeled by y = −6 cos(2x) + 8. Find the largest value of y.",
        "answer": 14,
        "hint": "Cosine ranges from −1 through 1. The negative sign reflects the wave about its midline.",
        "steps": [
          "Cosine ranges from −1 through 1. The negative sign reflects the wave about its midline.",
          "Cosine at −1 makes the variable term +6."
        ],
        "id": "precalculus.4.fextra0.1.0",
        "topic": [
          4,
          0
        ]
      },
      {
        "type": "numeric",
        "prompt": "A periodic quantity is modeled by y = −6 cos(2x) + 8. Find y at x = 0.",
        "answer": 2,
        "hint": "Cosine ranges from −1 through 1. The negative sign reflects the wave about its midline.",
        "steps": [
          "Cosine ranges from −1 through 1. The negative sign reflects the wave about its midline.",
          "Cosine at zero is 1, so y = 8 − 6 = 2."
        ],
        "id": "precalculus.4.fextra0.1.1",
        "topic": [
          4,
          0
        ]
      },
      {
        "type": "numeric",
        "prompt": "A periodic quantity is modeled by y = −6 cos(2x) + 8. Find the smallest value of y.",
        "answer": 2,
        "hint": "Cosine ranges from −1 through 1. The negative sign reflects the wave about its midline.",
        "steps": [
          "Cosine ranges from −1 through 1. The negative sign reflects the wave about its midline.",
          "Cosine at 1 gives the lowest possible value, 8 − 6."
        ],
        "id": "precalculus.4.fextra0.1.2",
        "topic": [
          4,
          0
        ]
      },
      {
        "type": "choice",
        "prompt": "Which expression equals sec²x − 1 wherever it is defined?",
        "options": [
          "sin²x",
          "cos²x",
          "tan²x",
          "cot²x"
        ],
        "answer": "tan²x",
        "hint": "An identity holds for every input where both sides exist.",
        "steps": [
          "An identity holds for every input where both sides exist.",
          "Divide sin²x + cos²x = 1 by cos²x to get tan²x + 1 = sec²x."
        ],
        "id": "precalculus.6.1f0",
        "topic": [
          5,
          0
        ]
      },
      {
        "type": "order",
        "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Show that (1 − cos²θ)/sin θ = sin θ on its domain.",
        "options": [
          "The original denominator requires sin θ ≠ 0.",
          "Replace 1 − cos²θ with sin²θ from the Pythagorean identity.",
          "Divide sin²θ by sin θ to obtain sin θ for each allowed θ."
        ],
        "answer": [
          "The original denominator requires sin θ ≠ 0.",
          "Replace 1 − cos²θ with sin²θ from the Pythagorean identity.",
          "Divide sin²θ by sin θ to obtain sin θ for each allowed θ."
        ],
        "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
        "steps": [
          "The original denominator requires sin θ ≠ 0.",
          "Replace 1 − cos²θ with sin²θ from the Pythagorean identity.",
          "Divide sin²θ by sin θ to obtain sin θ for each allowed θ."
        ],
        "id": "precalculus.6.1f1",
        "topic": [
          5,
          0
        ]
      },
      {
        "type": "choice",
        "prompt": "Simplify sin x · csc x wherever defined.",
        "options": [
          "0",
          "1",
          "tan x",
          "sin²x"
        ],
        "answer": "1",
        "hint": "An identity holds for every input where both sides exist.",
        "steps": [
          "An identity holds for every input where both sides exist.",
          "Cosecant is 1/sin x."
        ],
        "id": "precalculus.6.1f2",
        "topic": [
          5,
          0
        ]
      },
      {
        "type": "choice",
        "prompt": "Which expression equals cos(a − b)?",
        "options": [
          "cos a cos b + sin a sin b",
          "cos a cos b − sin a sin b",
          "sin a cos b − cos a sin b",
          "cos a − cos b"
        ],
        "answer": "cos a cos b + sin a sin b",
        "hint": "An identity holds for every input where both sides exist.",
        "steps": [
          "An identity holds for every input where both sides exist.",
          "Cosine of a difference takes a plus sign between the products."
        ],
        "id": "precalculus.6.1f3",
        "topic": [
          5,
          0
        ]
      },
      {
        "type": "choice",
        "prompt": "If cos θ = 1/3, find cos(2θ).",
        "options": [
          "1/9",
          "7/9",
          "−7/9",
          "2/3"
        ],
        "answer": "−7/9",
        "hint": "An identity holds for every input where both sides exist.",
        "steps": [
          "An identity holds for every input where both sides exist.",
          "Use 2cos²θ − 1 = 2/9 − 1 = −7/9."
        ],
        "id": "precalculus.6.1f4",
        "topic": [
          5,
          0
        ]
      },
      {
        "type": "choice",
        "prompt": "If sin u = 3/5 and cos u = 4/5, what is sin(2u)?",
        "options": [
          "7/25",
          "12/25",
          "24/25",
          "1"
        ],
        "answer": "24/25",
        "hint": "The addition identities include sin(u + v) = sin u cos v + cos u sin v and cos(u + v) = cos u cos v − sin u sin v.",
        "steps": [
          "The addition identities include sin(u + v) = sin u cos v + cos u sin v and cos(u + v) = cos u cos v − sin u sin v.",
          "sin(2u) = 2 sin u cos u = 24/25."
        ],
        "id": "precalculus.6.2f0",
        "topic": [
          5,
          1
        ]
      },
      {
        "type": "order",
        "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Find sin(75°) exactly.",
        "options": [
          "Write 75° = 45° + 30°. Substitute into the sine addition identity.",
          "Compute (√2/2)(√3/2) + (√2/2)(1/2).",
          "Combine to obtain (√6 + √2)/4."
        ],
        "answer": [
          "Write 75° = 45° + 30°. Substitute into the sine addition identity.",
          "Compute (√2/2)(√3/2) + (√2/2)(1/2).",
          "Combine to obtain (√6 + √2)/4."
        ],
        "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
        "steps": [
          "Write 75° = 45° + 30°. Substitute into the sine addition identity.",
          "Compute (√2/2)(√3/2) + (√2/2)(1/2).",
          "Combine to obtain (√6 + √2)/4."
        ],
        "id": "precalculus.6.2f1",
        "topic": [
          5,
          1
        ]
      },
      {
        "type": "choice",
        "prompt": "For integer k, which family gives all solutions of tan x = −1?",
        "options": [
          "x = −π/4 + 2kπ",
          "x = 3π/4 + 2kπ",
          "x = π/4 + kπ",
          "x = −π/4 + kπ"
        ],
        "answer": "x = −π/4 + kπ",
        "hint": "The addition identities include sin(u + v) = sin u cos v + cos u sin v and cos(u + v) = cos u cos v − sin u sin v.",
        "steps": [
          "The addition identities include sin(u + v) = sin u cos v + cos u sin v and cos(u + v) = cos u cos v − sin u sin v.",
          "The angle −π/4 works and tangent repeats every π."
        ],
        "id": "precalculus.6.2f4",
        "topic": [
          5,
          1
        ]
      },
      {
        "type": "choice",
        "prompt": "How many solutions does cos(2x) = 0 have on 0 ≤ x < 2π?",
        "options": [
          "1",
          "2",
          "3",
          "4"
        ],
        "answer": "4",
        "hint": "Treat familiar trig expressions as algebraic variables and factor where possible.",
        "steps": [
          "Treat familiar trig expressions as algebraic variables and factor where possible.",
          "2x sweeps from 0 to 4π, containing four odd multiples of π/2."
        ],
        "id": "precalculus.6.3f0",
        "topic": [
          5,
          2
        ]
      },
      {
        "type": "order",
        "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Solve 2 sin²x − sin x − 1 = 0 for 0 ≤ x < 2π.",
        "options": [
          "Factor to obtain (2 sin x + 1)(sin x − 1) = 0.",
          "For sin x = 1, x = π/2. For sin x = −1/2 the reference angle is π/6.",
          "The full set is π/2, 7π/6, and 11π/6."
        ],
        "answer": [
          "Factor to obtain (2 sin x + 1)(sin x − 1) = 0.",
          "For sin x = 1, x = π/2. For sin x = −1/2 the reference angle is π/6.",
          "The full set is π/2, 7π/6, and 11π/6."
        ],
        "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
        "steps": [
          "Factor to obtain (2 sin x + 1)(sin x − 1) = 0.",
          "For sin x = 1, x = π/2. For sin x = −1/2 the reference angle is π/6.",
          "The full set is π/2, 7π/6, and 11π/6."
        ],
        "id": "precalculus.6.3f1",
        "topic": [
          5,
          2
        ]
      },
      {
        "type": "choice",
        "prompt": "What is sin(π/8), using a half-angle identity?",
        "options": [
          "√((1 + √2/2)/2)",
          "√((1 − √2/2)/2)",
          "−√((1 − √2/2)/2)",
          "1 − √2/2"
        ],
        "answer": "√((1 − √2/2)/2)",
        "hint": "Treat familiar trig expressions as algebraic variables and factor where possible.",
        "steps": [
          "Treat familiar trig expressions as algebraic variables and factor where possible.",
          "Use the positive root of (1 − cos(π/4))/2 in quadrant I."
        ],
        "id": "precalculus.6.3f4",
        "topic": [
          5,
          2
        ]
      },
      {
        "type": "numeric",
        "prompt": "For an acute angle u, take sin u = 12/20 and cos u = 16/20. Find sin(2u).",
        "answer": 0.96,
        "hint": "Apply the double-angle formulas after reducing the two ratios to 3/5 and 4/5.",
        "steps": [
          "Apply the double-angle formulas after reducing the two ratios to 3/5 and 4/5.",
          "Twice the product (3/5)(4/5) is 24/25."
        ],
        "id": "precalculus.5.fextra0.0.0",
        "topic": [
          5,
          1
        ]
      },
      {
        "type": "numeric",
        "prompt": "For an acute angle u, take sin u = 12/20 and cos u = 16/20. Find cos(2u).",
        "answer": 0.28,
        "hint": "Apply the double-angle formulas after reducing the two ratios to 3/5 and 4/5.",
        "steps": [
          "Apply the double-angle formulas after reducing the two ratios to 3/5 and 4/5.",
          "The difference (4/5)² − (3/5)² is 7/25."
        ],
        "id": "precalculus.5.fextra0.0.1",
        "topic": [
          5,
          1
        ]
      },
      {
        "type": "numeric",
        "prompt": "For an acute angle u, take sin u = 12/20 and cos u = 16/20. Find tan(2u). Give an exact fraction or a decimal rounded to 4 places.",
        "answer": 3.4285714286,
        "tolerance": 0.000014583333333211806,
        "decimalPlaces": 4,
        "answerDisplay": "24/7 (about 3.4286)",
        "hint": "Apply the double-angle formulas after reducing the two ratios to 3/5 and 4/5.",
        "steps": [
          "Apply the double-angle formulas after reducing the two ratios to 3/5 and 4/5.",
          "Divide sin(2u) by cos(2u), which gives 24/7. As a decimal, 24/7 is about 3.4286."
        ],
        "id": "precalculus.5.fextra0.0.2",
        "topic": [
          5,
          1
        ]
      },
      {
        "type": "numeric",
        "prompt": "For an acute angle u, take sin u = 18/30 and cos u = 24/30. Find sin(2u).",
        "answer": 0.96,
        "hint": "Apply the double-angle formulas after reducing the two ratios to 3/5 and 4/5.",
        "steps": [
          "Apply the double-angle formulas after reducing the two ratios to 3/5 and 4/5.",
          "Twice the product (3/5)(4/5) is 24/25."
        ],
        "id": "precalculus.5.fextra0.1.0",
        "topic": [
          5,
          1
        ]
      },
      {
        "type": "numeric",
        "prompt": "For an acute angle u, take sin u = 18/30 and cos u = 24/30. Find cos(2u).",
        "answer": 0.28,
        "hint": "Apply the double-angle formulas after reducing the two ratios to 3/5 and 4/5.",
        "steps": [
          "Apply the double-angle formulas after reducing the two ratios to 3/5 and 4/5.",
          "The difference (4/5)² − (3/5)² is 7/25."
        ],
        "id": "precalculus.5.fextra0.1.1",
        "topic": [
          5,
          1
        ]
      },
      {
        "type": "numeric",
        "prompt": "For an acute angle u, take sin u = 18/30 and cos u = 24/30. Find tan(2u). Give an exact fraction or a decimal rounded to 4 places.",
        "answer": 3.4285714286,
        "tolerance": 0.000014583333333211806,
        "decimalPlaces": 4,
        "answerDisplay": "24/7 (about 3.4286)",
        "hint": "Apply the double-angle formulas after reducing the two ratios to 3/5 and 4/5.",
        "steps": [
          "Apply the double-angle formulas after reducing the two ratios to 3/5 and 4/5.",
          "Divide sin(2u) by cos(2u), which gives 24/7. As a decimal, 24/7 is about 3.4286."
        ],
        "id": "precalculus.5.fextra0.1.2",
        "topic": [
          5,
          1
        ]
      },
      {
        "type": "choice",
        "prompt": "A triangle has A = 30°, a = 5 and B = 60°. Find b.",
        "options": [
          "5/√3",
          "10",
          "5√3",
          "5/2"
        ],
        "answer": "5√3",
        "hint": "The law of sines relates opposite side-angle pairs by a/sin A = b/sin B = c/sin C.",
        "steps": [
          "The law of sines relates opposite side-angle pairs by a/sin A = b/sin B = c/sin C.",
          "b = 5 sin(60°)/sin(30°) = 5√3."
        ],
        "id": "precalculus.7.1f0",
        "topic": [
          6,
          0
        ]
      },
      {
        "type": "order",
        "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Find the side opposite 60° when its adjacent sides have lengths 5 and 8.",
        "options": [
          "The known angle lies between the two given sides, so apply the law of cosines.",
          "Compute c² = 25 + 64 − 2(5)(8)(1/2) = 49.",
          "A side length is positive, giving c = 7."
        ],
        "answer": [
          "The known angle lies between the two given sides, so apply the law of cosines.",
          "Compute c² = 25 + 64 − 2(5)(8)(1/2) = 49.",
          "A side length is positive, giving c = 7."
        ],
        "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
        "steps": [
          "The known angle lies between the two given sides, so apply the law of cosines.",
          "Compute c² = 25 + 64 − 2(5)(8)(1/2) = 49.",
          "A side length is positive, giving c = 7."
        ],
        "id": "precalculus.7.1f1",
        "topic": [
          6,
          0
        ]
      },
      {
        "type": "choice",
        "prompt": "Two sides of lengths 6 and 10 include a 30° angle. What is the area?",
        "options": [
          "30",
          "60",
          "15",
          "15√3"
        ],
        "answer": "15",
        "hint": "The law of sines relates opposite side-angle pairs by a/sin A = b/sin B = c/sin C.",
        "steps": [
          "The law of sines relates opposite side-angle pairs by a/sin A = b/sin B = c/sin C.",
          "Area = (1/2)ab sin C = (1/2)(6)(10)(1/2) = 15."
        ],
        "id": "precalculus.7.1f2",
        "topic": [
          6,
          0
        ]
      },
      {
        "type": "choice",
        "prompt": "Which vector goes from (3, −2) to (−1, 4)?",
        "options": [
          "⟨4, −6⟩",
          "⟨−4, 6⟩",
          "⟨2, 2⟩",
          "⟨−2, 2⟩"
        ],
        "answer": "⟨−4, 6⟩",
        "hint": "The law of sines relates opposite side-angle pairs by a/sin A = b/sin B = c/sin C.",
        "steps": [
          "The law of sines relates opposite side-angle pairs by a/sin A = b/sin B = c/sin C.",
          "Subtract initial coordinates from terminal coordinates."
        ],
        "id": "precalculus.7.1f3",
        "topic": [
          6,
          0
        ]
      },
      {
        "type": "choice",
        "prompt": "What is the magnitude of ⟨5, −12⟩?",
        "options": [
          "7",
          "17",
          "13",
          "169"
        ],
        "answer": "13",
        "hint": "The law of sines relates opposite side-angle pairs by a/sin A = b/sin B = c/sin C.",
        "steps": [
          "The law of sines relates opposite side-angle pairs by a/sin A = b/sin B = c/sin C.",
          "The magnitude is √(25 + 144) = 13."
        ],
        "id": "precalculus.7.1f4",
        "topic": [
          6,
          0
        ]
      },
      {
        "type": "choice",
        "prompt": "Which is the unit vector in the direction of ⟨−3, 4⟩?",
        "options": [
          "⟨−3/5, 4/5⟩",
          "⟨−3/7, 4/7⟩",
          "⟨3/5, 4/5⟩",
          "⟨−4/5, 3/5⟩"
        ],
        "answer": "⟨−3/5, 4/5⟩",
        "hint": "A vector has magnitude and direction.",
        "steps": [
          "A vector has magnitude and direction.",
          "Divide each component by the vector's magnitude, 5."
        ],
        "id": "precalculus.7.2f0",
        "topic": [
          6,
          1
        ]
      },
      {
        "type": "order",
        "prompt": "Rebuild the worked solution in the sequence shown in your lesson. A hiker travels 6 km east, then 8 km north. Find the displacement and direction.",
        "options": [
          "Add ⟨6, 0⟩ and ⟨0, 8⟩ to get ⟨6, 8⟩.",
          "The magnitude is √(36 + 64) = 10 km.",
          "The direction is arctan(8/6) ≈ 53.1° north of east."
        ],
        "answer": [
          "Add ⟨6, 0⟩ and ⟨0, 8⟩ to get ⟨6, 8⟩.",
          "The magnitude is √(36 + 64) = 10 km.",
          "The direction is arctan(8/6) ≈ 53.1° north of east."
        ],
        "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
        "steps": [
          "Add ⟨6, 0⟩ and ⟨0, 8⟩ to get ⟨6, 8⟩.",
          "The magnitude is √(36 + 64) = 10 km.",
          "The direction is arctan(8/6) ≈ 53.1° north of east."
        ],
        "id": "precalculus.7.2f1",
        "topic": [
          6,
          1
        ]
      },
      {
        "type": "choice",
        "prompt": "Which vector is perpendicular to ⟨2, 3⟩?",
        "options": [
          "⟨−3, 2⟩",
          "⟨3, 2⟩",
          "⟨4, 6⟩",
          "⟨−2, −3⟩"
        ],
        "answer": "⟨−3, 2⟩",
        "hint": "A vector has magnitude and direction.",
        "steps": [
          "A vector has magnitude and direction.",
          "The dot product is 2(−3) + 3(2) = 0."
        ],
        "id": "precalculus.7.2f4",
        "topic": [
          6,
          1
        ]
      },
      {
        "type": "choice",
        "prompt": "What is the scalar projection of ⟨3, 4⟩ on ⟨2, 0⟩?",
        "options": [
          "2",
          "3",
          "4",
          "6"
        ],
        "answer": "3",
        "hint": "For u = ⟨a, b⟩ and v = ⟨c, d⟩, the dot product is ac + bd.",
        "steps": [
          "For u = ⟨a, b⟩ and v = ⟨c, d⟩, the dot product is ac + bd.",
          "Divide the dot product 6 by the second vector's magnitude 2."
        ],
        "id": "precalculus.7.3f0",
        "topic": [
          6,
          2
        ]
      },
      {
        "type": "order",
        "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Find the angle between u = ⟨1, 1⟩ and v = ⟨0, 3⟩.",
        "options": [
          "Compute u · v = 0 + 3 = 3.",
          "The magnitudes are √2 and 3, so cos θ = 3/(3√2) = √2/2.",
          "The angle between the vectors is π/4, or 45°."
        ],
        "answer": [
          "Compute u · v = 0 + 3 = 3.",
          "The magnitudes are √2 and 3, so cos θ = 3/(3√2) = √2/2.",
          "The angle between the vectors is π/4, or 45°."
        ],
        "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
        "steps": [
          "Compute u · v = 0 + 3 = 3.",
          "The magnitudes are √2 and 3, so cos θ = 3/(3√2) = √2/2.",
          "The angle between the vectors is π/4, or 45°."
        ],
        "id": "precalculus.7.3f1",
        "topic": [
          6,
          2
        ]
      },
      {
        "type": "choice",
        "prompt": "A boat moves east at 8 km/h relative to water flowing north at 6 km/h. What is its speed relative to land?",
        "options": [
          "2 km/h",
          "14 km/h",
          "48 km/h",
          "10 km/h"
        ],
        "answer": "10 km/h",
        "hint": "For u = ⟨a, b⟩ and v = ⟨c, d⟩, the dot product is ac + bd.",
        "steps": [
          "For u = ⟨a, b⟩ and v = ⟨c, d⟩, the dot product is ac + bd.",
          "Add perpendicular velocity components and take the magnitude √(8² + 6²)."
        ],
        "id": "precalculus.7.3f4",
        "topic": [
          6,
          2
        ]
      },
      {
        "type": "choice",
        "prompt": "Given A = 30°, a = 4 and b = 10, how many triangles are possible?",
        "options": [
          "0",
          "1",
          "2",
          "Infinitely many"
        ],
        "answer": "0",
        "hint": "Given two sides and an angle opposite one of them, the law of sines can produce two different triangles.",
        "steps": [
          "Given two sides and an angle opposite one of them, the law of sines can produce two different triangles.",
          "The required sin B is 10(0.5)/4 = 1.25, which exceeds 1."
        ],
        "id": "precalculus.7.4f0",
        "topic": [
          6,
          3
        ]
      },
      {
        "type": "order",
        "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Given A = 30°, a = 7 and b = 10, how many triangles fit?",
        "options": [
          "The law of sines gives sin B = 10(1/2)/7 = 5/7.",
          "The possible B values are about 45.6° and 134.4°.",
          "Adding 30° gives angle sums below 180° in both cases. Both triangles work."
        ],
        "answer": [
          "The law of sines gives sin B = 10(1/2)/7 = 5/7.",
          "The possible B values are about 45.6° and 134.4°.",
          "Adding 30° gives angle sums below 180° in both cases. Both triangles work."
        ],
        "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
        "steps": [
          "The law of sines gives sin B = 10(1/2)/7 = 5/7.",
          "The possible B values are about 45.6° and 134.4°.",
          "Adding 30° gives angle sums below 180° in both cases. Both triangles work."
        ],
        "id": "precalculus.7.4f1",
        "topic": [
          6,
          3
        ]
      },
      {
        "type": "numeric",
        "prompt": "Vectors are u = ⟨4, 6⟩ and v = ⟨2, 0⟩. Find u · v.",
        "answer": 8,
        "hint": "Take the dot product by multiplying corresponding components and adding. Scalar projection onto v divides by the length of v.",
        "steps": [
          "Take the dot product by multiplying corresponding components and adding. Scalar projection onto v divides by the length of v.",
          "The contributions are 4 × 2 and 6 × 0."
        ],
        "id": "precalculus.6.fextra0.0.0",
        "topic": [
          6,
          2
        ]
      },
      {
        "type": "numeric",
        "prompt": "Vectors are u = ⟨4, 6⟩ and v = ⟨2, 0⟩. Find the scalar projection of u onto v.",
        "answer": 4,
        "hint": "Take the dot product by multiplying corresponding components and adding. Scalar projection onto v divides by the length of v.",
        "steps": [
          "Take the dot product by multiplying corresponding components and adding. Scalar projection onto v divides by the length of v.",
          "Divide the dot product 8 by the length 2."
        ],
        "id": "precalculus.6.fextra0.0.1",
        "topic": [
          6,
          2
        ]
      },
      {
        "type": "numeric",
        "prompt": "Vectors are u = ⟨4, 6⟩ and v = ⟨2, 0⟩. Find the dot product of u with ⟨−2, 0⟩.",
        "answer": -8,
        "hint": "Take the dot product by multiplying corresponding components and adding. Scalar projection onto v divides by the length of v.",
        "steps": [
          "Take the dot product by multiplying corresponding components and adding. Scalar projection onto v divides by the length of v.",
          "Reversing the second vector reverses the sign of the dot product."
        ],
        "id": "precalculus.6.fextra0.0.2",
        "topic": [
          6,
          2
        ]
      },
      {
        "type": "numeric",
        "prompt": "Vectors are u = ⟨6, 8⟩ and v = ⟨2, 0⟩. Find u · v.",
        "answer": 12,
        "hint": "Take the dot product by multiplying corresponding components and adding. Scalar projection onto v divides by the length of v.",
        "steps": [
          "Take the dot product by multiplying corresponding components and adding. Scalar projection onto v divides by the length of v.",
          "The contributions are 6 × 2 and 8 × 0."
        ],
        "id": "precalculus.6.fextra0.1.0",
        "topic": [
          6,
          2
        ]
      },
      {
        "type": "numeric",
        "prompt": "Vectors are u = ⟨6, 8⟩ and v = ⟨2, 0⟩. Find the scalar projection of u onto v.",
        "answer": 6,
        "hint": "Take the dot product by multiplying corresponding components and adding. Scalar projection onto v divides by the length of v.",
        "steps": [
          "Take the dot product by multiplying corresponding components and adding. Scalar projection onto v divides by the length of v.",
          "Divide the dot product 12 by the length 2."
        ],
        "id": "precalculus.6.fextra0.1.1",
        "topic": [
          6,
          2
        ]
      },
      {
        "type": "numeric",
        "prompt": "Vectors are u = ⟨6, 8⟩ and v = ⟨2, 0⟩. Find the dot product of u with ⟨−2, 0⟩.",
        "answer": -12,
        "hint": "Take the dot product by multiplying corresponding components and adding. Scalar projection onto v divides by the length of v.",
        "steps": [
          "Take the dot product by multiplying corresponding components and adding. Scalar projection onto v divides by the length of v.",
          "Reversing the second vector reverses the sign of the dot product."
        ],
        "id": "precalculus.6.fextra0.1.2",
        "topic": [
          6,
          2
        ]
      },
      {
        "type": "choice",
        "prompt": "What is the focus of y² = 8x?",
        "options": [
          "(0, 2)",
          "(8, 0)",
          "(2, 0)",
          "(0, 8)"
        ],
        "answer": "(2, 0)",
        "hint": "A parabola is the set of points equidistant from a fixed focus and a directrix line.",
        "steps": [
          "A parabola is the set of points equidistant from a fixed focus and a directrix line.",
          "Compare with y² = 4px, obtaining p = 2 along the positive x-axis."
        ],
        "id": "precalculus.8.1f0",
        "topic": [
          7,
          0
        ]
      },
      {
        "type": "order",
        "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Find the focus and directrix of (x + 2)² = −12(y − 1).",
        "options": [
          "Read the vertex as (−2, 1) and match 4p = −12, giving p = −3.",
          "Move vertically by p from the vertex to get the focus (−2, −2).",
          "The directrix lies the same distance on the other side, at y = 4."
        ],
        "answer": [
          "Read the vertex as (−2, 1) and match 4p = −12, giving p = −3.",
          "Move vertically by p from the vertex to get the focus (−2, −2).",
          "The directrix lies the same distance on the other side, at y = 4."
        ],
        "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
        "steps": [
          "Read the vertex as (−2, 1) and match 4p = −12, giving p = −3.",
          "Move vertically by p from the vertex to get the focus (−2, −2).",
          "The directrix lies the same distance on the other side, at y = 4."
        ],
        "id": "precalculus.8.1f1",
        "topic": [
          7,
          0
        ]
      },
      {
        "type": "choice",
        "prompt": "What is the vertex of (y − 2)² = 16(x + 3)?",
        "options": [
          "(3, 2)",
          "(−3, 2)",
          "(2, −3)",
          "(−3, −2)"
        ],
        "answer": "(−3, 2)",
        "hint": "A parabola is the set of points equidistant from a fixed focus and a directrix line.",
        "steps": [
          "A parabola is the set of points equidistant from a fixed focus and a directrix line.",
          "Read the translated origin from x + 3 and y − 2."
        ],
        "id": "precalculus.8.1f2",
        "topic": [
          7,
          0
        ]
      },
      {
        "type": "choice",
        "prompt": "For x²/25 + y²/16 = 1, what is the eccentricity c/a?",
        "options": [
          "3/5",
          "4/5",
          "5/3",
          "9/25"
        ],
        "answer": "3/5",
        "hint": "A parabola is the set of points equidistant from a fixed focus and a directrix line.",
        "steps": [
          "A parabola is the set of points equidistant from a fixed focus and a directrix line.",
          "c = √(25 − 16) = 3 and a = 5."
        ],
        "id": "precalculus.8.1f3",
        "topic": [
          7,
          0
        ]
      },
      {
        "type": "choice",
        "prompt": "What are the asymptotes of x²/9 − y²/25 = 1?",
        "options": [
          "y = ±3x/5",
          "x = ±3",
          "y = ±5x/3",
          "y = ±15x"
        ],
        "answer": "y = ±5x/3",
        "hint": "A parabola is the set of points equidistant from a fixed focus and a directrix line.",
        "steps": [
          "A parabola is the set of points equidistant from a fixed focus and a directrix line.",
          "The slope magnitudes are b/a = 5/3."
        ],
        "id": "precalculus.8.1f4",
        "topic": [
          7,
          0
        ]
      },
      {
        "type": "choice",
        "prompt": "What is the major-axis length of x²/49 + y²/16 = 1?",
        "options": [
          "7",
          "14",
          "16",
          "49"
        ],
        "answer": "14",
        "hint": "An ellipse has a constant sum of distances to two foci.",
        "steps": [
          "An ellipse has a constant sum of distances to two foci.",
          "The semi-major axis is √49 = 7. Double it to get 14."
        ],
        "id": "precalculus.8.2f0",
        "topic": [
          7,
          1
        ]
      },
      {
        "type": "order",
        "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Find the foci of (x − 1)²/9 + (y + 2)²/25 = 1.",
        "options": [
          "The center is (1, −2). The larger denominator belongs to y, so the major axis is vertical.",
          "Compute c = √(25 − 9) = 4.",
          "The foci are (1, −6) and (1, 2)."
        ],
        "answer": [
          "The center is (1, −2). The larger denominator belongs to y, so the major axis is vertical.",
          "Compute c = √(25 − 9) = 4.",
          "The foci are (1, −6) and (1, 2)."
        ],
        "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
        "steps": [
          "The center is (1, −2). The larger denominator belongs to y, so the major axis is vertical.",
          "Compute c = √(25 − 9) = 4.",
          "The foci are (1, −6) and (1, 2)."
        ],
        "id": "precalculus.8.2f1",
        "topic": [
          7,
          1
        ]
      },
      {
        "type": "choice",
        "prompt": "What is the directrix of x² = 12y?",
        "options": [
          "x = −3",
          "y = 3",
          "y = −12",
          "y = −3"
        ],
        "answer": "y = −3",
        "hint": "An ellipse has a constant sum of distances to two foci.",
        "steps": [
          "An ellipse has a constant sum of distances to two foci.",
          "p = 12/4 = 3. The directrix is 3 units below the vertex."
        ],
        "id": "precalculus.8.2f4",
        "topic": [
          7,
          1
        ]
      },
      {
        "type": "choice",
        "prompt": "Which conic has equation y²/4 − x²/9 = 1?",
        "options": [
          "Horizontal ellipse",
          "Horizontal hyperbola",
          "Vertical hyperbola",
          "Parabola"
        ],
        "answer": "Vertical hyperbola",
        "hint": "A hyperbola has a constant absolute difference of distances to its foci.",
        "steps": [
          "A hyperbola has a constant absolute difference of distances to its foci.",
          "The squared terms have opposite signs and the positive term is y²."
        ],
        "id": "precalculus.8.3f0",
        "topic": [
          7,
          2
        ]
      },
      {
        "type": "order",
        "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Sketch the main features of x²/16 − y²/9 = 1.",
        "options": [
          "The center is (0, 0), a = 4 and b = 3. Vertices are (±4, 0).",
          "From c² = 16 + 9, the foci are at (±5, 0).",
          "Draw the lines y = ±3x/4. Each branch starts at a vertex and approaches the lines."
        ],
        "answer": [
          "The center is (0, 0), a = 4 and b = 3. Vertices are (±4, 0).",
          "From c² = 16 + 9, the foci are at (±5, 0).",
          "Draw the lines y = ±3x/4. Each branch starts at a vertex and approaches the lines."
        ],
        "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
        "steps": [
          "The center is (0, 0), a = 4 and b = 3. Vertices are (±4, 0).",
          "From c² = 16 + 9, the foci are at (±5, 0).",
          "Draw the lines y = ±3x/4. Each branch starts at a vertex and approaches the lines."
        ],
        "id": "precalculus.8.3f1",
        "topic": [
          7,
          2
        ]
      },
      {
        "type": "choice",
        "prompt": "Find the center of x² + 4y² + 4x − 24y + 24 = 0.",
        "options": [
          "(2, −3)",
          "(−2, 3)",
          "(−4, 6)",
          "(−2, 6)"
        ],
        "answer": "(−2, 3)",
        "hint": "A hyperbola has a constant absolute difference of distances to its foci.",
        "steps": [
          "A hyperbola has a constant absolute difference of distances to its foci.",
          "Completing the squares produces terms (x + 2)² and 4(y − 3)²."
        ],
        "id": "precalculus.8.3f4",
        "topic": [
          7,
          2
        ]
      },
      {
        "type": "choice",
        "prompt": "Find the radius of x² + y² − 8x + 2y + 8 = 0.",
        "options": [
          "9",
          "4",
          "3",
          "√17"
        ],
        "answer": "3",
        "hint": "Complete the square in each variable to identify the center and scale of a conic.",
        "steps": [
          "Complete the square in each variable to identify the center and scale of a conic.",
          "Completing squares gives (x − 4)² + (y + 1)² = 9."
        ],
        "id": "precalculus.8.4f0",
        "topic": [
          7,
          3
        ]
      },
      {
        "type": "order",
        "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Convert x² + 4y² − 6x + 8y − 3 = 0 to standard form.",
        "options": [
          "Group to get (x² − 6x) + 4(y² + 2y) = 3.",
          "Complete both squares by adding 9 + 4(1) to both sides. This gives (x − 3)² + 4(y + 1)² = 16.",
          "Divide by 16 to obtain (x − 3)²/16 + (y + 1)²/4 = 1."
        ],
        "answer": [
          "Group to get (x² − 6x) + 4(y² + 2y) = 3.",
          "Complete both squares by adding 9 + 4(1) to both sides. This gives (x − 3)² + 4(y + 1)² = 16.",
          "Divide by 16 to obtain (x − 3)²/16 + (y + 1)²/4 = 1."
        ],
        "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
        "steps": [
          "Group to get (x² − 6x) + 4(y² + 2y) = 3.",
          "Complete both squares by adding 9 + 4(1) to both sides. This gives (x − 3)² + 4(y + 1)² = 16.",
          "Divide by 16 to obtain (x − 3)²/16 + (y + 1)²/4 = 1."
        ],
        "id": "precalculus.8.4f1",
        "topic": [
          7,
          3
        ]
      },
      {
        "type": "numeric",
        "prompt": "A conic is given by (y − 4)² = 24(x − 2). What is p?",
        "answer": 6,
        "hint": "Compare with (y − k)² = 4p(x − h). The focus is (h + p, k) and the directrix is x = h − p.",
        "steps": [
          "Compare with (y − k)² = 4p(x − h). The focus is (h + p, k) and the directrix is x = h − p.",
          "Divide the coefficient 24 by 4."
        ],
        "id": "precalculus.7.fextra0.0.0",
        "topic": [
          7,
          0
        ]
      },
      {
        "type": "numeric",
        "prompt": "A conic is given by (y − 4)² = 24(x − 2). What is the focus’s x-coordinate?",
        "answer": 8,
        "hint": "Compare with (y − k)² = 4p(x − h). The focus is (h + p, k) and the directrix is x = h − p.",
        "steps": [
          "Compare with (y − k)² = 4p(x − h). The focus is (h + p, k) and the directrix is x = h − p.",
          "Move 6 units right from the vertex at x = 2."
        ],
        "id": "precalculus.7.fextra0.0.1",
        "topic": [
          7,
          0
        ]
      },
      {
        "type": "numeric",
        "prompt": "A conic is given by (y − 4)² = 24(x − 2). What constant appears in the directrix x = c?",
        "answer": -4,
        "hint": "Compare with (y − k)² = 4p(x − h). The focus is (h + p, k) and the directrix is x = h − p.",
        "steps": [
          "Compare with (y − k)² = 4p(x − h). The focus is (h + p, k) and the directrix is x = h − p.",
          "Move 6 units left from the vertex."
        ],
        "id": "precalculus.7.fextra0.0.2",
        "topic": [
          7,
          0
        ]
      },
      {
        "type": "numeric",
        "prompt": "A conic is given by (y − 6)² = 32(x − 2). What is p?",
        "answer": 8,
        "hint": "Compare with (y − k)² = 4p(x − h). The focus is (h + p, k) and the directrix is x = h − p.",
        "steps": [
          "Compare with (y − k)² = 4p(x − h). The focus is (h + p, k) and the directrix is x = h − p.",
          "Divide the coefficient 32 by 4."
        ],
        "id": "precalculus.7.fextra0.1.0",
        "topic": [
          7,
          0
        ]
      },
      {
        "type": "numeric",
        "prompt": "A conic is given by (y − 6)² = 32(x − 2). What is the focus’s x-coordinate?",
        "answer": 10,
        "hint": "Compare with (y − k)² = 4p(x − h). The focus is (h + p, k) and the directrix is x = h − p.",
        "steps": [
          "Compare with (y − k)² = 4p(x − h). The focus is (h + p, k) and the directrix is x = h − p.",
          "Move 8 units right from the vertex at x = 2."
        ],
        "id": "precalculus.7.fextra0.1.1",
        "topic": [
          7,
          0
        ]
      },
      {
        "type": "numeric",
        "prompt": "A conic is given by (y − 6)² = 32(x − 2). What constant appears in the directrix x = c?",
        "answer": -6,
        "hint": "Compare with (y − k)² = 4p(x − h). The focus is (h + p, k) and the directrix is x = h − p.",
        "steps": [
          "Compare with (y − k)² = 4p(x − h). The focus is (h + p, k) and the directrix is x = h − p.",
          "Move 8 units left from the vertex."
        ],
        "id": "precalculus.7.fextra0.1.2",
        "topic": [
          7,
          0
        ]
      },
      {
        "type": "choice",
        "prompt": "Which rectangular point corresponds to (−2, π/2) in polar coordinates?",
        "options": [
          "(0, 2)",
          "(−2, 0)",
          "(2, 0)",
          "(0, −2)"
        ],
        "answer": "(0, −2)",
        "hint": "A polar point (r, θ) gives a directed distance along the ray at angle θ.",
        "steps": [
          "A polar point (r, θ) gives a directed distance along the ray at angle θ.",
          "The negative radius reverses the direction of the vertical ray."
        ],
        "id": "precalculus.9.1f0",
        "topic": [
          8,
          0
        ]
      },
      {
        "type": "order",
        "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Write (−√3, 1) in polar coordinates using 0 ≤ θ < 2π and r > 0.",
        "options": [
          "The radius is √(3 + 1) = 2.",
          "The point is in quadrant II. Its reference angle is π/6 because the sine magnitude is 1/2.",
          "The polar coordinates are (2, 5π/6)."
        ],
        "answer": [
          "The radius is √(3 + 1) = 2.",
          "The point is in quadrant II. Its reference angle is π/6 because the sine magnitude is 1/2.",
          "The polar coordinates are (2, 5π/6)."
        ],
        "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
        "steps": [
          "The radius is √(3 + 1) = 2.",
          "The point is in quadrant II. Its reference angle is π/6 because the sine magnitude is 1/2.",
          "The polar coordinates are (2, 5π/6)."
        ],
        "id": "precalculus.9.1f1",
        "topic": [
          8,
          0
        ]
      },
      {
        "type": "choice",
        "prompt": "What is the radius of the polar form of (−5, −12) when r > 0?",
        "options": [
          "−13",
          "7",
          "13",
          "17"
        ],
        "answer": "13",
        "hint": "A polar point (r, θ) gives a directed distance along the ray at angle θ.",
        "steps": [
          "A polar point (r, θ) gives a directed distance along the ray at angle θ.",
          "r = √(25 + 144) = 13."
        ],
        "id": "precalculus.9.1f2",
        "topic": [
          8,
          0
        ]
      },
      {
        "type": "choice",
        "prompt": "Which pair represents the same polar point as (3, π/6)?",
        "options": [
          "(−3, 7π/6)",
          "(3, 7π/6)",
          "(−3, π/6)",
          "(3, 5π/6)"
        ],
        "answer": "(−3, 7π/6)",
        "hint": "A polar point (r, θ) gives a directed distance along the ray at angle θ.",
        "steps": [
          "A polar point (r, θ) gives a directed distance along the ray at angle θ.",
          "Changing the sign of the radius and adding π to the angle preserves the point."
        ],
        "id": "precalculus.9.1f3",
        "topic": [
          8,
          0
        ]
      },
      {
        "type": "choice",
        "prompt": "Eliminate t from x = 2t and y = 3t − 1.",
        "options": [
          "y = 6x − 1",
          "y = 3x/2 − 1",
          "y = 2x/3 − 1",
          "y = 3x/2 + 1"
        ],
        "answer": "y = 3x/2 − 1",
        "hint": "A polar point (r, θ) gives a directed distance along the ray at angle θ.",
        "steps": [
          "A polar point (r, θ) gives a directed distance along the ray at angle θ.",
          "Substitute t = x/2 into the second equation."
        ],
        "id": "precalculus.9.1f4",
        "topic": [
          8,
          0
        ]
      },
      {
        "type": "choice",
        "prompt": "Which rectangular equation represents r = 6 sin θ?",
        "options": [
          "x² + y² = 6x",
          "x² + y² = 6y",
          "x + y = 6",
          "x² + y² = 36"
        ],
        "answer": "x² + y² = 6y",
        "hint": "A polar equation specifies a radius for each angle.",
        "steps": [
          "A polar equation specifies a radius for each angle.",
          "Multiply by r and use r² = x² + y² and r sin θ = y."
        ],
        "id": "precalculus.9.2f0",
        "topic": [
          8,
          1
        ]
      },
      {
        "type": "order",
        "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Identify r = 4 cos θ in rectangular form.",
        "options": [
          "Multiply by r to obtain r² = 4r cos θ, then substitute x² + y² = 4x.",
          "Complete the square to get (x − 2)² + y² = 4.",
          "The curve is a circle centered at (2, 0) with radius 2. It includes the origin."
        ],
        "answer": [
          "Multiply by r to obtain r² = 4r cos θ, then substitute x² + y² = 4x.",
          "Complete the square to get (x − 2)² + y² = 4.",
          "The curve is a circle centered at (2, 0) with radius 2. It includes the origin."
        ],
        "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
        "steps": [
          "Multiply by r to obtain r² = 4r cos θ, then substitute x² + y² = 4x.",
          "Complete the square to get (x − 2)² + y² = 4.",
          "The curve is a circle centered at (2, 0) with radius 2. It includes the origin."
        ],
        "id": "precalculus.9.2f1",
        "topic": [
          8,
          1
        ]
      },
      {
        "type": "choice",
        "prompt": "What is [2(cos(π/4) + i sin(π/4))]²?",
        "options": [
          "2i",
          "4",
          "4i",
          "−4i"
        ],
        "answer": "4i",
        "hint": "A polar equation specifies a radius for each angle.",
        "steps": [
          "A polar equation specifies a radius for each angle.",
          "The new modulus is 4 and the argument is π/2."
        ],
        "id": "precalculus.9.2f4",
        "topic": [
          8,
          1
        ]
      },
      {
        "type": "choice",
        "prompt": "For x = t + 1 and y = t² with t ≥ 0, which description is correct?",
        "options": [
          "y = (x + 1)², x ≥ 0",
          "y = x² + 1, x ≥ 1",
          "y = (x − 1)², x ≥ 1",
          "y = (x − 1)², all real x"
        ],
        "answer": "y = (x − 1)², x ≥ 1",
        "hint": "Parametric equations give x and y separately in terms of a parameter such as time.",
        "steps": [
          "Parametric equations give x and y separately in terms of a parameter such as time.",
          "Substitute t = x − 1 and keep the restriction t ≥ 0."
        ],
        "id": "precalculus.9.3f0",
        "topic": [
          8,
          2
        ]
      },
      {
        "type": "order",
        "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Describe x = 2 cos t, y = 3 sin t for 0 ≤ t ≤ π.",
        "options": [
          "Divide by 2 and 3, square, and add. This gives x²/4 + y²/9 = 1.",
          "The point starts at (2, 0), reaches (0, 3) at π/2, and ends at (−2, 0).",
          "Only the upper half of the ellipse is traced, counterclockwise."
        ],
        "answer": [
          "Divide by 2 and 3, square, and add. This gives x²/4 + y²/9 = 1.",
          "The point starts at (2, 0), reaches (0, 3) at π/2, and ends at (−2, 0).",
          "Only the upper half of the ellipse is traced, counterclockwise."
        ],
        "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
        "steps": [
          "Divide by 2 and 3, square, and add. This gives x²/4 + y²/9 = 1.",
          "The point starts at (2, 0), reaches (0, 3) at π/2, and ends at (−2, 0).",
          "Only the upper half of the ellipse is traced, counterclockwise."
        ],
        "id": "precalculus.9.3f1",
        "topic": [
          8,
          2
        ]
      },
      {
        "type": "choice",
        "prompt": "The fourth roots of a nonzero complex number are spaced by what angle?",
        "options": [
          "π/4",
          "π",
          "2π",
          "π/2"
        ],
        "answer": "π/2",
        "hint": "Parametric equations give x and y separately in terms of a parameter such as time.",
        "steps": [
          "Parametric equations give x and y separately in terms of a parameter such as time.",
          "Four equally spaced points divide a full rotation of 2π by 4."
        ],
        "id": "precalculus.9.3f4",
        "topic": [
          8,
          2
        ]
      },
      {
        "type": "choice",
        "prompt": "What is the argument of the product of numbers with arguments π/6 and π/3, modulo 2π?",
        "options": [
          "π/18",
          "π/2",
          "π/6",
          "2π/3"
        ],
        "answer": "π/2",
        "hint": "Write a nonzero complex number as r(cos θ + i sin θ).",
        "steps": [
          "Write a nonzero complex number as r(cos θ + i sin θ).",
          "Arguments add when nonzero complex numbers are multiplied."
        ],
        "id": "precalculus.9.4f0",
        "topic": [
          8,
          3
        ]
      },
      {
        "type": "order",
        "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Find all cube roots of 8(cos π + i sin π).",
        "options": [
          "Take the cube root of the magnitude to get 2.",
          "The angles are (π + 2πk)/3 for k = 0, 1, 2. These give π/3, π and 5π/3.",
          "Convert to rectangular form to get 1 + i√3, −2 and 1 − i√3."
        ],
        "answer": [
          "Take the cube root of the magnitude to get 2.",
          "The angles are (π + 2πk)/3 for k = 0, 1, 2. These give π/3, π and 5π/3.",
          "Convert to rectangular form to get 1 + i√3, −2 and 1 − i√3."
        ],
        "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
        "steps": [
          "Take the cube root of the magnitude to get 2.",
          "The angles are (π + 2πk)/3 for k = 0, 1, 2. These give π/3, π and 5π/3.",
          "Convert to rectangular form to get 1 + i√3, −2 and 1 − i√3."
        ],
        "id": "precalculus.9.4f1",
        "topic": [
          8,
          3
        ]
      },
      {
        "type": "numeric",
        "prompt": "A point moves according to x = t + 4, y = 2t − 6, with t ≥ 0. What is the initial x-coordinate?",
        "answer": 4,
        "hint": "Substitute times to find coordinates. Eliminate t by isolating it in the first equation.",
        "steps": [
          "Substitute times to find coordinates. Eliminate t by isolating it in the first equation.",
          "At t = 0 the first equation gives x = 4."
        ],
        "id": "precalculus.8.fextra0.0.0",
        "topic": [
          8,
          2
        ]
      },
      {
        "type": "numeric",
        "prompt": "A point moves according to x = t + 4, y = 2t − 6, with t ≥ 0. Find y at t = 4.",
        "answer": 2,
        "hint": "Substitute times to find coordinates. Eliminate t by isolating it in the first equation.",
        "steps": [
          "Substitute times to find coordinates. Eliminate t by isolating it in the first equation.",
          "Substitute into the vertical coordinate rule."
        ],
        "id": "precalculus.8.fextra0.0.1",
        "topic": [
          8,
          2
        ]
      },
      {
        "type": "numeric",
        "prompt": "A point moves according to x = t + 4, y = 2t − 6, with t ≥ 0. After eliminating t, what is the slope in the resulting y-versus-x rule?",
        "answer": 2,
        "hint": "Substitute times to find coordinates. Eliminate t by isolating it in the first equation.",
        "steps": [
          "Substitute times to find coordinates. Eliminate t by isolating it in the first equation.",
          "Substitute t = x − 4 into y = 2t − 6. The coefficient of x is 2."
        ],
        "id": "precalculus.8.fextra0.0.2",
        "topic": [
          8,
          2
        ]
      },
      {
        "type": "numeric",
        "prompt": "A point moves according to x = t + 6, y = 2t − 8, with t ≥ 0. What is the initial x-coordinate?",
        "answer": 6,
        "hint": "Substitute times to find coordinates. Eliminate t by isolating it in the first equation.",
        "steps": [
          "Substitute times to find coordinates. Eliminate t by isolating it in the first equation.",
          "At t = 0 the first equation gives x = 6."
        ],
        "id": "precalculus.8.fextra0.1.0",
        "topic": [
          8,
          2
        ]
      },
      {
        "type": "numeric",
        "prompt": "A point moves according to x = t + 6, y = 2t − 8, with t ≥ 0. Find y at t = 6.",
        "answer": 4,
        "hint": "Substitute times to find coordinates. Eliminate t by isolating it in the first equation.",
        "steps": [
          "Substitute times to find coordinates. Eliminate t by isolating it in the first equation.",
          "Substitute into the vertical coordinate rule."
        ],
        "id": "precalculus.8.fextra0.1.1",
        "topic": [
          8,
          2
        ]
      },
      {
        "type": "numeric",
        "prompt": "A point moves according to x = t + 6, y = 2t − 8, with t ≥ 0. After eliminating t, what is the slope in the resulting y-versus-x rule?",
        "answer": 2,
        "hint": "Substitute times to find coordinates. Eliminate t by isolating it in the first equation.",
        "steps": [
          "Substitute times to find coordinates. Eliminate t by isolating it in the first equation.",
          "Substitute t = x − 6 into y = 2t − 8. The coefficient of x is 2."
        ],
        "id": "precalculus.8.fextra0.1.2",
        "topic": [
          8,
          2
        ]
      },
      {
        "type": "choice",
        "prompt": "What does the augmented row [0, 0, 0 | 5] imply?",
        "options": [
          "Three free variables",
          "A unique solution",
          "No solution",
          "Exactly five solutions"
        ],
        "answer": "No solution",
        "hint": "An augmented matrix stores coefficients and constants for a linear system.",
        "steps": [
          "An augmented matrix stores coefficients and constants for a linear system.",
          "The row represents the impossible equality 0 = 5."
        ],
        "id": "precalculus.10.1f0",
        "topic": [
          9,
          0
        ]
      },
      {
        "type": "order",
        "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Solve x + y + z = 6, x − y + z = 2, and x + y − z = 0.",
        "options": [
          "Subtract the second equation from the first to get 2y = 4, so y = 2.",
          "Subtract the third equation from the first to get 2z = 6, so z = 3.",
          "Substitute into the first equation to find x = 1. All three equations hold at (1, 2, 3)."
        ],
        "answer": [
          "Subtract the second equation from the first to get 2y = 4, so y = 2.",
          "Subtract the third equation from the first to get 2z = 6, so z = 3.",
          "Substitute into the first equation to find x = 1. All three equations hold at (1, 2, 3)."
        ],
        "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
        "steps": [
          "Subtract the second equation from the first to get 2y = 4, so y = 2.",
          "Subtract the third equation from the first to get 2z = 6, so z = 3.",
          "Substitute into the first equation to find x = 1. All three equations hold at (1, 2, 3)."
        ],
        "id": "precalculus.10.1f1",
        "topic": [
          9,
          0
        ]
      },
      {
        "type": "choice",
        "prompt": "What is the determinant of [[4,3],[2,5]]?",
        "options": [
          "26",
          "20",
          "14",
          "10"
        ],
        "answer": "14",
        "hint": "An augmented matrix stores coefficients and constants for a linear system.",
        "steps": [
          "An augmented matrix stores coefficients and constants for a linear system.",
          "Compute 4(5) − 3(2) = 14."
        ],
        "id": "precalculus.10.1f2",
        "topic": [
          9,
          0
        ]
      },
      {
        "type": "choice",
        "prompt": "What are the dimensions of a 2-by-3 matrix times a 3-by-4 matrix?",
        "options": [
          "2 by 4",
          "3 by 3",
          "4 by 2",
          "6 by 12"
        ],
        "answer": "2 by 4",
        "hint": "An augmented matrix stores coefficients and constants for a linear system.",
        "steps": [
          "An augmented matrix stores coefficients and constants for a linear system.",
          "The inner dimensions match. The outside dimensions describe the product."
        ],
        "id": "precalculus.10.1f3",
        "topic": [
          9,
          0
        ]
      },
      {
        "type": "choice",
        "prompt": "How many solutions satisfy both x + 2y = 5 and 2x + 4y = 10?",
        "options": [
          "0",
          "1",
          "2",
          "Infinitely many"
        ],
        "answer": "Infinitely many",
        "hint": "An augmented matrix stores coefficients and constants for a linear system.",
        "steps": [
          "An augmented matrix stores coefficients and constants for a linear system.",
          "The second equation duplicates twice the first. Any point on the line solves both."
        ],
        "id": "precalculus.10.1f4",
        "topic": [
          9,
          0
        ]
      },
      {
        "type": "choice",
        "prompt": "Which matrix has an inverse?",
        "options": [
          "[[1,2],[2,4]]",
          "[[3,0],[0,2]]",
          "[[0,1],[0,5]]",
          "[[1,1],[2,2]]"
        ],
        "answer": "[[3,0],[0,2]]",
        "hint": "Each entry of AB is the dot product of a row of A and a column of B.",
        "steps": [
          "Each entry of AB is the dot product of a row of A and a column of B.",
          "The diagonal matrix has determinant 6. The other determinants all vanish."
        ],
        "id": "precalculus.10.2f0",
        "topic": [
          9,
          1
        ]
      },
      {
        "type": "order",
        "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Find the image of ⟨2, 3⟩ under the matrix with rows [0, −1] and [1, 0].",
        "options": [
          "The first coordinate is 0(2) − 1(3) = −3.",
          "The second coordinate is 1(2) + 0(3) = 2.",
          "The image is ⟨−3, 2⟩. This linear transformation rotates each vector 90° counterclockwise."
        ],
        "answer": [
          "The first coordinate is 0(2) − 1(3) = −3.",
          "The second coordinate is 1(2) + 0(3) = 2.",
          "The image is ⟨−3, 2⟩. This linear transformation rotates each vector 90° counterclockwise."
        ],
        "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
        "steps": [
          "The first coordinate is 0(2) − 1(3) = −3.",
          "The second coordinate is 1(2) + 0(3) = 2.",
          "The image is ⟨−3, 2⟩. This linear transformation rotates each vector 90° counterclockwise."
        ],
        "id": "precalculus.10.2f1",
        "topic": [
          9,
          1
        ]
      },
      {
        "type": "choice",
        "prompt": "Which terms are needed for a proper fraction with denominator x²(x − 1)?",
        "options": [
          "A/x² + B/(x − 1)",
          "A/x + B/x² + C/(x − 1)",
          "A/x + B/(x − 1)²",
          "A/x³ + B/(x − 1)"
        ],
        "answer": "A/x + B/x² + C/(x − 1)",
        "hint": "Each entry of AB is the dot product of a row of A and a column of B.",
        "steps": [
          "Each entry of AB is the dot product of a row of A and a column of B.",
          "The repeated factor x contributes terms for both x and x²."
        ],
        "id": "precalculus.10.2f4",
        "topic": [
          9,
          1
        ]
      },
      {
        "type": "choice",
        "prompt": "In 5/[x(x + 5)] = A/x + B/(x + 5), what is A?",
        "options": [
          "−1",
          "1",
          "5",
          "0"
        ],
        "answer": "1",
        "hint": "Partial fraction decomposition rewrites a proper rational expression as a sum with simpler denominators.",
        "steps": [
          "Partial fraction decomposition rewrites a proper rational expression as a sum with simpler denominators.",
          "Clear denominators to get 5 = A(x + 5) + Bx. Set x = 0."
        ],
        "id": "precalculus.10.3f0",
        "topic": [
          9,
          2
        ]
      },
      {
        "type": "order",
        "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Decompose (3x + 1)/[(x − 1)(x + 1)].",
        "options": [
          "Write A/(x − 1) + B/(x + 1) and clear denominators to get 3x + 1 = A(x + 1) + B(x − 1).",
          "Set x = 1 to obtain A = 2 and x = −1 to obtain B = 1 in the polynomial identity.",
          "Thus the expression is 2/(x − 1) + 1/(x + 1) for x ≠ ±1."
        ],
        "answer": [
          "Write A/(x − 1) + B/(x + 1) and clear denominators to get 3x + 1 = A(x + 1) + B(x − 1).",
          "Set x = 1 to obtain A = 2 and x = −1 to obtain B = 1 in the polynomial identity.",
          "Thus the expression is 2/(x − 1) + 1/(x + 1) for x ≠ ±1."
        ],
        "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
        "steps": [
          "Write A/(x − 1) + B/(x + 1) and clear denominators to get 3x + 1 = A(x + 1) + B(x − 1).",
          "Set x = 1 to obtain A = 2 and x = −1 to obtain B = 1 in the polynomial identity.",
          "Thus the expression is 2/(x − 1) + 1/(x + 1) for x ≠ ±1."
        ],
        "id": "precalculus.10.3f1",
        "topic": [
          9,
          2
        ]
      },
      {
        "type": "choice",
        "prompt": "Solve x + y = 7 and 2x − y = 2.",
        "options": [
          "(4, 3)",
          "(2, 5)",
          "(3, 4)",
          "(5, 2)"
        ],
        "answer": "(3, 4)",
        "hint": "Partial fraction decomposition rewrites a proper rational expression as a sum with simpler denominators.",
        "steps": [
          "Partial fraction decomposition rewrites a proper rational expression as a sum with simpler denominators.",
          "Adding yields 3x = 9, and substituting x = 3 gives y = 4."
        ],
        "id": "precalculus.10.3f4",
        "topic": [
          9,
          2
        ]
      },
      {
        "type": "numeric",
        "prompt": "Write 24/[x(x + 6)] as A/x + B/(x + 6). Find A.",
        "answer": 4,
        "hint": "Multiply by the common denominator to get 24 = A(x + 6) + Bx. The polynomial identity can be evaluated at convenient x-values.",
        "steps": [
          "Multiply by the common denominator to get 24 = A(x + 6) + Bx. The polynomial identity can be evaluated at convenient x-values.",
          "At x = 0 the identity gives 24 = 6A."
        ],
        "id": "precalculus.9.fextra0.0.0",
        "topic": [
          9,
          2
        ]
      },
      {
        "type": "numeric",
        "prompt": "Write 24/[x(x + 6)] as A/x + B/(x + 6). Find B.",
        "answer": -4,
        "hint": "Multiply by the common denominator to get 24 = A(x + 6) + Bx. The polynomial identity can be evaluated at convenient x-values.",
        "steps": [
          "Multiply by the common denominator to get 24 = A(x + 6) + Bx. The polynomial identity can be evaluated at convenient x-values.",
          "The x-coefficient on the constant left side is zero, so B = −A."
        ],
        "id": "precalculus.9.fextra0.0.1",
        "topic": [
          9,
          2
        ]
      },
      {
        "type": "numeric",
        "prompt": "Write 24/[x(x + 6)] as A/x + B/(x + 6). At what x-value besides zero is the original fraction undefined?",
        "answer": -6,
        "hint": "Multiply by the common denominator to get 24 = A(x + 6) + Bx. The polynomial identity can be evaluated at convenient x-values.",
        "steps": [
          "Multiply by the common denominator to get 24 = A(x + 6) + Bx. The polynomial identity can be evaluated at convenient x-values.",
          "The second denominator factor x + 6 vanishes at −6."
        ],
        "id": "precalculus.9.fextra0.0.2",
        "topic": [
          9,
          2
        ]
      },
      {
        "type": "numeric",
        "prompt": "Write 48/[x(x + 8)] as A/x + B/(x + 8). Find A.",
        "answer": 6,
        "hint": "Multiply by the common denominator to get 48 = A(x + 8) + Bx. The polynomial identity can be evaluated at convenient x-values.",
        "steps": [
          "Multiply by the common denominator to get 48 = A(x + 8) + Bx. The polynomial identity can be evaluated at convenient x-values.",
          "At x = 0 the identity gives 48 = 8A."
        ],
        "id": "precalculus.9.fextra0.1.0",
        "topic": [
          9,
          2
        ]
      },
      {
        "type": "numeric",
        "prompt": "Write 48/[x(x + 8)] as A/x + B/(x + 8). Find B.",
        "answer": -6,
        "hint": "Multiply by the common denominator to get 48 = A(x + 8) + Bx. The polynomial identity can be evaluated at convenient x-values.",
        "steps": [
          "Multiply by the common denominator to get 48 = A(x + 8) + Bx. The polynomial identity can be evaluated at convenient x-values.",
          "The x-coefficient on the constant left side is zero, so B = −A."
        ],
        "id": "precalculus.9.fextra0.1.1",
        "topic": [
          9,
          2
        ]
      },
      {
        "type": "numeric",
        "prompt": "Write 48/[x(x + 8)] as A/x + B/(x + 8). At what x-value besides zero is the original fraction undefined?",
        "answer": -8,
        "hint": "Multiply by the common denominator to get 48 = A(x + 8) + Bx. The polynomial identity can be evaluated at convenient x-values.",
        "steps": [
          "Multiply by the common denominator to get 48 = A(x + 8) + Bx. The polynomial identity can be evaluated at convenient x-values.",
          "The second denominator factor x + 8 vanishes at −8."
        ],
        "id": "precalculus.9.fextra0.1.2",
        "topic": [
          9,
          2
        ]
      },
      {
        "type": "choice",
        "prompt": "A sequence starts with 5 and doubles each term. What is term 6?",
        "options": [
          "320",
          "80",
          "160",
          "30"
        ],
        "answer": "160",
        "hint": "A sequence assigns a value to each positive integer index.",
        "steps": [
          "A sequence assigns a value to each positive integer index.",
          "There are five multiplications by 2, so 5 × 2⁵ = 160."
        ],
        "id": "precalculus.11.1f0",
        "topic": [
          10,
          0
        ]
      },
      {
        "type": "order",
        "prompt": "Rebuild the worked solution in the sequence shown in your lesson. A theater's first row has 18 seats and each new row adds 3. Find row 14 and the total seats in rows 1 through 14.",
        "options": [
          "Use a₁₄ = 18 + 13(3) = 57.",
          "Pair the first and last rows, then the second and next-to-last. Each pair has 18 + 57 = 75 seats.",
          "There are 7 pairs, so the total is 525. This is the formula Sₙ = n(a₁ + aₙ)/2."
        ],
        "answer": [
          "Use a₁₄ = 18 + 13(3) = 57.",
          "Pair the first and last rows, then the second and next-to-last. Each pair has 18 + 57 = 75 seats.",
          "There are 7 pairs, so the total is 525. This is the formula Sₙ = n(a₁ + aₙ)/2."
        ],
        "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
        "steps": [
          "Use a₁₄ = 18 + 13(3) = 57.",
          "Pair the first and last rows, then the second and next-to-last. Each pair has 18 + 57 = 75 seats.",
          "There are 7 pairs, so the total is 525. This is the formula Sₙ = n(a₁ + aₙ)/2."
        ],
        "id": "precalculus.11.1f1",
        "topic": [
          10,
          0
        ]
      },
      {
        "type": "choice",
        "prompt": "For a₁ = 10 and aₙ = aₙ₋₁ − 4, what is a₄?",
        "options": [
          "−6",
          "−2",
          "2",
          "6"
        ],
        "answer": "−2",
        "hint": "A sequence assigns a value to each positive integer index.",
        "steps": [
          "A sequence assigns a value to each positive integer index.",
          "Subtract 4 three times to obtain 10, 6, 2, −2."
        ],
        "id": "precalculus.11.1f2",
        "topic": [
          10,
          0
        ]
      },
      {
        "type": "choice",
        "prompt": "What is 1 + 2 + ⋯ + 20?",
        "options": [
          "200",
          "210",
          "220",
          "190"
        ],
        "answer": "210",
        "hint": "A sequence assigns a value to each positive integer index.",
        "steps": [
          "A sequence assigns a value to each positive integer index.",
          "Pair the ends into ten sums of 21."
        ],
        "id": "precalculus.11.1f3",
        "topic": [
          10,
          0
        ]
      },
      {
        "type": "choice",
        "prompt": "Which infinite geometric series converges?",
        "options": [
          "3 + 6 + 12 + ⋯",
          "1 − 1 + 1 − ⋯",
          "8 − 4 + 2 − 1 + ⋯",
          "2 + 2 + 2 + ⋯"
        ],
        "answer": "8 − 4 + 2 − 1 + ⋯",
        "hint": "A sequence assigns a value to each positive integer index.",
        "steps": [
          "A sequence assigns a value to each positive integer index.",
          "Only the third series has a ratio with absolute value below one."
        ],
        "id": "precalculus.11.1f4",
        "topic": [
          10,
          0
        ]
      },
      {
        "type": "choice",
        "prompt": "Find the sum 3 + 6 + 12 + 24 + 48.",
        "options": [
          "90",
          "93",
          "96",
          "99"
        ],
        "answer": "93",
        "hint": "For Sₙ = a + ar + ⋯ + ar^(n−1), subtract rSₙ from Sₙ to cancel the inner terms.",
        "steps": [
          "For Sₙ = a + ar + ⋯ + ar^(n−1), subtract rSₙ from Sₙ to cancel the inner terms.",
          "For five terms, S = 3(2⁵ − 1)/(2 − 1) = 93."
        ],
        "id": "precalculus.11.2f0",
        "topic": [
          10,
          1
        ]
      },
      {
        "type": "order",
        "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Find the infinite sum 12 − 4 + 4/3 − 4/9 + ⋯.",
        "options": [
          "The ratio is −1/3, whose absolute value is below 1.",
          "Use S = 12/[1 − (−1/3)] = 12/(4/3).",
          "The sum is 9. The alternating partial sums approach it from opposite sides."
        ],
        "answer": [
          "The ratio is −1/3, whose absolute value is below 1.",
          "Use S = 12/[1 − (−1/3)] = 12/(4/3).",
          "The sum is 9. The alternating partial sums approach it from opposite sides."
        ],
        "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
        "steps": [
          "The ratio is −1/3, whose absolute value is below 1.",
          "Use S = 12/[1 − (−1/3)] = 12/(4/3).",
          "The sum is 9. The alternating partial sums approach it from opposite sides."
        ],
        "id": "precalculus.11.2f1",
        "topic": [
          10,
          1
        ]
      },
      {
        "type": "choice",
        "prompt": "How many ways can gold, silver and bronze be awarded among 6 finalists, with no ties?",
        "options": [
          "20",
          "18",
          "216",
          "120"
        ],
        "answer": "120",
        "hint": "For Sₙ = a + ar + ⋯ + ar^(n−1), subtract rSₙ from Sₙ to cancel the inner terms.",
        "steps": [
          "For Sₙ = a + ar + ⋯ + ar^(n−1), subtract rSₙ from Sₙ to cancel the inner terms.",
          "The awards are distinct. Multiply 6 × 5 × 4 = 120."
        ],
        "id": "precalculus.11.2f4",
        "topic": [
          10,
          1
        ]
      },
      {
        "type": "choice",
        "prompt": "How many distinct committees of 3 can be chosen from 8 people?",
        "options": [
          "336",
          "24",
          "56",
          "512"
        ],
        "answer": "56",
        "hint": "A permutation counts ordered selections.",
        "steps": [
          "A permutation counts ordered selections.",
          "Order does not matter, so use C(8,3) = (8 × 7 × 6)/(3 × 2 × 1) = 56."
        ],
        "id": "precalculus.11.3f0",
        "topic": [
          10,
          2
        ]
      },
      {
        "type": "order",
        "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Find the coefficient of x³ in (2 + x)⁵.",
        "options": [
          "To get x³, choose x from exactly 3 of the 5 factors. The number of choices is C(5,3) = 10.",
          "The remaining two factors each contribute a 2.",
          "Multiply 10 by 2² to obtain coefficient 40."
        ],
        "answer": [
          "To get x³, choose x from exactly 3 of the 5 factors. The number of choices is C(5,3) = 10.",
          "The remaining two factors each contribute a 2.",
          "Multiply 10 by 2² to obtain coefficient 40."
        ],
        "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
        "steps": [
          "To get x³, choose x from exactly 3 of the 5 factors. The number of choices is C(5,3) = 10.",
          "The remaining two factors each contribute a 2.",
          "Multiply 10 by 2² to obtain coefficient 40."
        ],
        "id": "precalculus.11.3f1",
        "topic": [
          10,
          2
        ]
      },
      {
        "type": "choice",
        "prompt": "What is the coefficient of x² in (1 + x)⁶?",
        "options": [
          "15",
          "12",
          "30",
          "6"
        ],
        "answer": "15",
        "hint": "A permutation counts ordered selections.",
        "steps": [
          "A permutation counts ordered selections.",
          "Choose the two factors that contribute x, giving C(6,2) = 15."
        ],
        "id": "precalculus.11.3f4",
        "topic": [
          10,
          2
        ]
      },
      {
        "type": "choice",
        "prompt": "To extend the formula 1 + 2 + ⋯ + k = k(k + 1)/2 to k + 1, what term do you add to both sides?",
        "options": [
          "k",
          "2k + 1",
          "(k + 1)²",
          "k + 1"
        ],
        "answer": "k + 1",
        "hint": "Induction establishes a statement for every integer from a starting point onward.",
        "steps": [
          "Induction establishes a statement for every integer from a starting point onward.",
          "The next term in the sequence of positive integers is k + 1."
        ],
        "id": "precalculus.11.4f0",
        "topic": [
          10,
          3
        ]
      },
      {
        "type": "order",
        "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Prove 1 + 3 + ⋯ + (2n − 1) = n² for n ≥ 1.",
        "options": [
          "For n = 1, the sum is 1 = 1².",
          "Assume the sum of the first k odd numbers is k². The next odd number is 2k + 1.",
          "The new sum is k² + 2k + 1 = (k + 1)². Induction proves the formula."
        ],
        "answer": [
          "For n = 1, the sum is 1 = 1².",
          "Assume the sum of the first k odd numbers is k². The next odd number is 2k + 1.",
          "The new sum is k² + 2k + 1 = (k + 1)². Induction proves the formula."
        ],
        "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
        "steps": [
          "For n = 1, the sum is 1 = 1².",
          "Assume the sum of the first k odd numbers is k². The next odd number is 2k + 1.",
          "The new sum is k² + 2k + 1 = (k + 1)². Induction proves the formula."
        ],
        "id": "precalculus.11.4f1",
        "topic": [
          10,
          3
        ]
      },
      {
        "type": "numeric",
        "prompt": "From 8 distinct club members, choose a three-person committee. How many unordered committees are possible?",
        "answer": 56,
        "hint": "An unordered selection counts each subset once. An ordered selection counts its six possible permutations separately.",
        "steps": [
          "An unordered selection counts each subset once. An ordered selection counts its six possible permutations separately.",
          "Compute the binomial coefficient by dividing the ordered count by 6."
        ],
        "id": "precalculus.10.fextra0.0.0",
        "topic": [
          10,
          2
        ]
      },
      {
        "type": "numeric",
        "prompt": "From 8 distinct club members, choose a three-person committee. How many ordered selections are possible?",
        "answer": 336,
        "hint": "An unordered selection counts each subset once. An ordered selection counts its six possible permutations separately.",
        "steps": [
          "An unordered selection counts each subset once. An ordered selection counts its six possible permutations separately.",
          "Choose the first, second, and third people successively without replacing anyone."
        ],
        "id": "precalculus.10.fextra0.0.1",
        "topic": [
          10,
          2
        ]
      },
      {
        "type": "numeric",
        "prompt": "From 8 distinct club members, choose a three-person committee. How many committees include a specified member?",
        "answer": 21,
        "hint": "An unordered selection counts each subset once. An ordered selection counts its six possible permutations separately.",
        "steps": [
          "An unordered selection counts each subset once. An ordered selection counts its six possible permutations separately.",
          "With the specified member included, choose two from the remaining 7."
        ],
        "id": "precalculus.10.fextra0.0.2",
        "topic": [
          10,
          2
        ]
      },
      {
        "type": "numeric",
        "prompt": "From 10 distinct club members, choose a three-person committee. How many unordered committees are possible?",
        "answer": 120,
        "hint": "An unordered selection counts each subset once. An ordered selection counts its six possible permutations separately.",
        "steps": [
          "An unordered selection counts each subset once. An ordered selection counts its six possible permutations separately.",
          "Compute the binomial coefficient by dividing the ordered count by 6."
        ],
        "id": "precalculus.10.fextra0.1.0",
        "topic": [
          10,
          2
        ]
      },
      {
        "type": "numeric",
        "prompt": "From 10 distinct club members, choose a three-person committee. How many ordered selections are possible?",
        "answer": 720,
        "hint": "An unordered selection counts each subset once. An ordered selection counts its six possible permutations separately.",
        "steps": [
          "An unordered selection counts each subset once. An ordered selection counts its six possible permutations separately.",
          "Choose the first, second, and third people successively without replacing anyone."
        ],
        "id": "precalculus.10.fextra0.1.1",
        "topic": [
          10,
          2
        ]
      },
      {
        "type": "numeric",
        "prompt": "From 10 distinct club members, choose a three-person committee. How many committees include a specified member?",
        "answer": 36,
        "hint": "An unordered selection counts each subset once. An ordered selection counts its six possible permutations separately.",
        "steps": [
          "An unordered selection counts each subset once. An ordered selection counts its six possible permutations separately.",
          "With the specified member included, choose two from the remaining 9."
        ],
        "id": "precalculus.10.fextra0.1.2",
        "topic": [
          10,
          2
        ]
      },
      {
        "type": "choice",
        "prompt": "A graph approaches 4 from the left of x = 1 and 7 from the right. What is the two-sided limit?",
        "options": [
          "4",
          "7",
          "5.5",
          "It does not exist"
        ],
        "answer": "It does not exist",
        "hint": "A limit describes the value approached by a function when the input approaches a point through nearby values.",
        "steps": [
          "A limit describes the value approached by a function when the input approaches a point through nearby values.",
          "A single limit value cannot match two different one-sided limits."
        ],
        "id": "precalculus.12.1f0",
        "topic": [
          11,
          0
        ]
      },
      {
        "type": "order",
        "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Suppose f(x) = x + 1 for x < 2 and f(x) = 5 − x for x > 2, with f(2) = 10. Find the limit at 2.",
        "options": [
          "From the left, x + 1 approaches 3.",
          "From the right, 5 − x also approaches 3.",
          "The two-sided limit is 3 even though the isolated value f(2) is 10."
        ],
        "answer": [
          "From the left, x + 1 approaches 3.",
          "From the right, 5 − x also approaches 3.",
          "The two-sided limit is 3 even though the isolated value f(2) is 10."
        ],
        "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
        "steps": [
          "From the left, x + 1 approaches 3.",
          "From the right, 5 − x also approaches 3.",
          "The two-sided limit is 3 even though the isolated value f(2) is 10."
        ],
        "id": "precalculus.12.1f1",
        "topic": [
          11,
          0
        ]
      },
      {
        "type": "choice",
        "prompt": "As x approaches 2, what is the limit of x³ − x?",
        "options": [
          "8",
          "4",
          "6",
          "0"
        ],
        "answer": "6",
        "hint": "A limit describes the value approached by a function when the input approaches a point through nearby values.",
        "steps": [
          "A limit describes the value approached by a function when the input approaches a point through nearby values.",
          "Polynomials are continuous, so substitute 2 to obtain 8 − 2 = 6."
        ],
        "id": "precalculus.12.1f2",
        "topic": [
          11,
          0
        ]
      },
      {
        "type": "choice",
        "prompt": "As x increases without bound, what is the limit of (4x² − 1)/(2x² + 3)?",
        "options": [
          "0",
          "2",
          "4",
          "∞"
        ],
        "answer": "2",
        "hint": "A limit describes the value approached by a function when the input approaches a point through nearby values.",
        "steps": [
          "A limit describes the value approached by a function when the input approaches a point through nearby values.",
          "Divide both numerator and denominator by x². The lower-order terms approach zero."
        ],
        "id": "precalculus.12.1f3",
        "topic": [
          11,
          0
        ]
      },
      {
        "type": "choice",
        "prompt": "As x approaches 0 through negative values, what happens to 1/x?",
        "options": [
          "It approaches 0",
          "It grows without bound positively",
          "It approaches −1",
          "It decreases without bound"
        ],
        "answer": "It decreases without bound",
        "hint": "A limit describes the value approached by a function when the input approaches a point through nearby values.",
        "steps": [
          "A limit describes the value approached by a function when the input approaches a point through nearby values.",
          "A negative number of very small magnitude has a negative reciprocal of very large magnitude."
        ],
        "id": "precalculus.12.1f4",
        "topic": [
          11,
          0
        ]
      },
      {
        "type": "choice",
        "prompt": "Find the limit of (x² − 9)/(x − 3) as x approaches 3.",
        "options": [
          "0",
          "3",
          "6",
          "9"
        ],
        "answer": "6",
        "hint": "Try direct substitution when the expression is continuous at the target.",
        "steps": [
          "Try direct substitution when the expression is continuous at the target.",
          "Factor and cancel x − 3 at nearby points. The expression x + 3 approaches 6."
        ],
        "id": "precalculus.12.2f0",
        "topic": [
          11,
          1
        ]
      },
      {
        "type": "order",
        "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Find the limit of (√(x + 5) − 3)/(x − 4) as x approaches 4.",
        "options": [
          "Substitution produces 0/0. Multiply numerator and denominator by √(x + 5) + 3.",
          "The numerator becomes x − 4. For x ≠ 4, the quotient equals 1/(√(x + 5) + 3).",
          "Now substitution gives the limit 1/6."
        ],
        "answer": [
          "Substitution produces 0/0. Multiply numerator and denominator by √(x + 5) + 3.",
          "The numerator becomes x − 4. For x ≠ 4, the quotient equals 1/(√(x + 5) + 3).",
          "Now substitution gives the limit 1/6."
        ],
        "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
        "steps": [
          "Substitution produces 0/0. Multiply numerator and denominator by √(x + 5) + 3.",
          "The numerator becomes x − 4. For x ≠ 4, the quotient equals 1/(√(x + 5) + 3).",
          "Now substitution gives the limit 1/6."
        ],
        "id": "precalculus.12.2f1",
        "topic": [
          11,
          1
        ]
      },
      {
        "type": "choice",
        "prompt": "What is the average rate of change of f(x) = x² on [2, 5]?",
        "options": [
          "7",
          "3",
          "21",
          "10"
        ],
        "answer": "7",
        "hint": "Try direct substitution when the expression is continuous at the target.",
        "steps": [
          "Try direct substitution when the expression is continuous at the target.",
          "Divide the output change 25 − 4 = 21 by the input change 5 − 2 = 3."
        ],
        "id": "precalculus.12.2f4",
        "topic": [
          11,
          1
        ]
      },
      {
        "type": "choice",
        "prompt": "A continuous function has f(1) = −2 and f(4) = 3. Which conclusion must hold?",
        "options": [
          "It is increasing everywhere",
          "It has exactly one zero",
          "It equals zero somewhere between 1 and 4",
          "Its slope is constant"
        ],
        "answer": "It equals zero somewhere between 1 and 4",
        "hint": "Continuity at an interior point a requires a defined value f(a), an existing limit as x approaches a, and equality between the two.",
        "steps": [
          "Continuity at an interior point a requires a defined value f(a), an existing limit as x approaches a, and equality between the two.",
          "The intermediate value theorem guarantees at least one input where the output is zero."
        ],
        "id": "precalculus.12.3f0",
        "topic": [
          11,
          2
        ]
      },
      {
        "type": "order",
        "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Choose k so that f(x) = (x² − 4)/(x − 2) for x ≠ 2 and f(2) = k is continuous.",
        "options": [
          "Factor the numerator and cancel x − 2 to get x + 2 when x ≠ 2.",
          "The limit at 2 is 4.",
          "Set k = 4 so the point value matches the limit."
        ],
        "answer": [
          "Factor the numerator and cancel x − 2 to get x + 2 when x ≠ 2.",
          "The limit at 2 is 4.",
          "Set k = 4 so the point value matches the limit."
        ],
        "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
        "steps": [
          "Factor the numerator and cancel x − 2 to get x + 2 when x ≠ 2.",
          "The limit at 2 is 4.",
          "Set k = 4 so the point value matches the limit."
        ],
        "id": "precalculus.12.3f1",
        "topic": [
          11,
          2
        ]
      },
      {
        "type": "choice",
        "prompt": "For f(x) = 4x + 1, what is [f(a + h) − f(a)]/h for h ≠ 0?",
        "options": [
          "4a",
          "4 + h",
          "4",
          "1/h"
        ],
        "answer": "4",
        "hint": "Continuity at an interior point a requires a defined value f(a), an existing limit as x approaches a, and equality between the two.",
        "steps": [
          "Continuity at an interior point a requires a defined value f(a), an existing limit as x approaches a, and equality between the two.",
          "Subtracting cancels 4a + 1, leaving 4h in the numerator."
        ],
        "id": "precalculus.12.3f4",
        "topic": [
          11,
          2
        ]
      },
      {
        "type": "choice",
        "prompt": "For s(t) = t² meters, what is the instantaneous velocity at t = 3 seconds?",
        "options": [
          "3 m/s",
          "6 m/s",
          "9 m/s",
          "12 m/s"
        ],
        "answer": "6 m/s",
        "hint": "The average rate of change on [a, a + h] is [f(a + h) − f(a)]/h for h ≠ 0.",
        "steps": [
          "The average rate of change on [a, a + h] is [f(a + h) − f(a)]/h for h ≠ 0.",
          "The quotient [(3 + h)² − 9]/h simplifies to 6 + h, which approaches 6."
        ],
        "id": "precalculus.12.4f0",
        "topic": [
          11,
          3
        ]
      },
      {
        "type": "order",
        "prompt": "Rebuild the worked solution in the sequence shown in your lesson. Find the tangent slope to f(x) = x² + x at x = 2.",
        "options": [
          "Compute f(2 + h) = 6 + 5h + h² and f(2) = 6.",
          "The difference quotient simplifies to (5h + h²)/h = 5 + h for h ≠ 0.",
          "As h approaches zero, the quotient approaches 5. The tangent line is y − 6 = 5(x − 2)."
        ],
        "answer": [
          "Compute f(2 + h) = 6 + 5h + h² and f(2) = 6.",
          "The difference quotient simplifies to (5h + h²)/h = 5 + h for h ≠ 0.",
          "As h approaches zero, the quotient approaches 5. The tangent line is y − 6 = 5(x − 2)."
        ],
        "hint": "Start with the first mathematical operation or observation. The concluding step should state or interpret the result.",
        "steps": [
          "Compute f(2 + h) = 6 + 5h + h² and f(2) = 6.",
          "The difference quotient simplifies to (5h + h²)/h = 5 + h for h ≠ 0.",
          "As h approaches zero, the quotient approaches 5. The tangent line is y − 6 = 5(x − 2)."
        ],
        "id": "precalculus.12.4f1",
        "topic": [
          11,
          3
        ]
      },
      {
        "type": "numeric",
        "prompt": "Consider f(x) = (x² − 16)/(x − 4) for x ≠ 4. After canceling, what is f(5)?",
        "answer": 9,
        "hint": "Factor the difference of squares. Cancel a common nonzero factor when evaluating the limit.",
        "steps": [
          "Factor the difference of squares. Cancel a common nonzero factor when evaluating the limit.",
          "The simplified expression is x + 4."
        ],
        "id": "precalculus.11.fextra0.0.0",
        "topic": [
          11,
          1
        ]
      },
      {
        "type": "numeric",
        "prompt": "Consider f(x) = (x² − 16)/(x − 4) for x ≠ 4. What is the limit of f as x approaches 4?",
        "answer": 8,
        "hint": "Factor the difference of squares. Cancel a common nonzero factor when evaluating the limit.",
        "steps": [
          "Factor the difference of squares. Cancel a common nonzero factor when evaluating the limit.",
          "The uncanceled point is excluded but x + 4 approaches 8."
        ],
        "id": "precalculus.11.fextra0.0.1",
        "topic": [
          11,
          1
        ]
      },
      {
        "type": "numeric",
        "prompt": "Consider f(x) = (x² − 16)/(x − 4) for x ≠ 4. What y-value fills the hole to make a continuous extension?",
        "answer": 8,
        "hint": "Factor the difference of squares. Cancel a common nonzero factor when evaluating the limit.",
        "steps": [
          "Factor the difference of squares. Cancel a common nonzero factor when evaluating the limit.",
          "Use the value of the finite limit at the missing input."
        ],
        "id": "precalculus.11.fextra0.0.2",
        "topic": [
          11,
          1
        ]
      },
      {
        "type": "numeric",
        "prompt": "Consider f(x) = (x² − 36)/(x − 6) for x ≠ 6. After canceling, what is f(7)?",
        "answer": 13,
        "hint": "Factor the difference of squares. Cancel a common nonzero factor when evaluating the limit.",
        "steps": [
          "Factor the difference of squares. Cancel a common nonzero factor when evaluating the limit.",
          "The simplified expression is x + 6."
        ],
        "id": "precalculus.11.fextra0.1.0",
        "topic": [
          11,
          1
        ]
      },
      {
        "type": "numeric",
        "prompt": "Consider f(x) = (x² − 36)/(x − 6) for x ≠ 6. What is the limit of f as x approaches 6?",
        "answer": 12,
        "hint": "Factor the difference of squares. Cancel a common nonzero factor when evaluating the limit.",
        "steps": [
          "Factor the difference of squares. Cancel a common nonzero factor when evaluating the limit.",
          "The uncanceled point is excluded but x + 6 approaches 12."
        ],
        "id": "precalculus.11.fextra0.1.1",
        "topic": [
          11,
          1
        ]
      },
      {
        "type": "numeric",
        "prompt": "Consider f(x) = (x² − 36)/(x − 6) for x ≠ 6. What y-value fills the hole to make a continuous extension?",
        "answer": 12,
        "hint": "Factor the difference of squares. Cancel a common nonzero factor when evaluating the limit.",
        "steps": [
          "Factor the difference of squares. Cancel a common nonzero factor when evaluating the limit.",
          "Use the value of the finite limit at the missing input."
        ],
        "id": "precalculus.11.fextra0.1.2",
        "topic": [
          11,
          1
        ]
      }
    ]
  }
};
