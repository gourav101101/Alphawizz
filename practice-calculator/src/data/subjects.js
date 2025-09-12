export const subjects = [
  {
    id: "algebra",
    name: "Algebra",
    topics: [
      {
        id: "expand",
        name: "Expand",
        concepts: [
          {
            id: "distributive",
            name: "Distributive property",
            subConcepts: [
              {
                id: "distributive-basic",
                name: "Basic distributive",
                examples: [{ title: "Expand 3 × (9 + 2)", description: "3 × (9 + 2) = 3 × 9 + 3 × 2" }],
                questions: [
                  { id: 1, text: "expand 3 × (9 + 2)", latex: "3 \\times (9 + 2)", hint: "Use the distributive property: a × (b + c) = a × b + a × c.", solutionLatex: ["3 \\times 9 + 3 \\times 2", "33"] },
                  { id: 2, text: "expand 4 × (2 + 5)", latex: "4 \\times (2 + 5)", hint: "Distribute the 4.", solutionLatex: ["4 \\times 2 + 4 \\times 5", "28"] },
                  { id: 3, text: "expand 2(x + 3)", latex: "2(x + 3)", hint: "Multiply 2 by each term.", solutionLatex: ["2x + 6"] },
                  { id: 4, text: "expand 5(4 + 6)", latex: "5(4 + 6)", hint: "Distribute 5 across the sum.", solutionLatex: ["5 \\times 4 + 5 \\times 6", "50"] },
                  { id: 5, text: "expand -3(2 - 5)", latex: "-3(2 - 5)", hint: "Distribute the negative multiplier.", solutionLatex: ["-3 \\times 2 + -3 \\times (-5)", "9"] }
                ],
              },
              {
                id: "distributive-advanced",
                name: "Binomial square",
                examples: [{ title: "Expand (x+2)^2", description: "(x+2)^2 = x^2 + 4x + 4" }],
                questions: [
                  { id: 6, text: "expand (x + 2)^2", latex: "(x+2)^2", hint: "Use (a+b)^2 = a^2 + 2ab + b^2.", solutionLatex: ["x^2 + 4x + 4"] },
                  { id: 7, text: "expand (x - 3)^2", latex: "(x-3)^2", hint: "Square and double cross term.", solutionLatex: ["x^2 - 6x + 9"] },
                  { id: 8, text: "expand (2x + 1)^2", latex: "(2x+1)^2", hint: "Treat 2x as 'a' and 1 as 'b'.", solutionLatex: ["4x^2 + 4x + 1"] },
                  { id: 9, text: "expand (a + b)^2", latex: "(a+b)^2", hint: "General binomial square formula.", solutionLatex: ["a^2 + 2ab + b^2"] },
                  { id: 10, text: "expand (x+5)^2", latex: "(x+5)^2", hint: "Apply formula.", solutionLatex: ["x^2 + 10x + 25"] }
                ],
              },
            ],
          },
          {
            id: "exponents",
            name: "Exponents",
            subConcepts: [
              {
                id: "exponents-multiplication",
                name: "Multiplying powers",
                examples: [{ title: "Simplify x² ⋅ x³", description: "x^2 ⋅ x^3 = x^5" }],
                questions: [
                  { id: 11, text: "simplify x² ⋅ x³", latex: "x^2 \\cdot x^3", hint: "Add exponents with same base.", solutionLatex: ["x^5"] },
                  { id: 12, text: "simplify a^4 \u22C5 a^2", latex: "a^4 a^2", hint: "Add exponents.", solutionLatex: ["a^6"] },
                  { id: 13, text: "simplify x^1 \u22C5 x^4", latex: "x^1 x^4", hint: "Add exponents.", solutionLatex: ["x^5"] },
                  { id: 14, text: "simplify 2^3 \u22C5 2^2", latex: "2^3 \\cdot 2^2", hint: "Add exponents for same base.", solutionLatex: ["2^5", "32"] },
                  { id: 15, text: "simplify m^2 \u22C5 m^3", latex: "m^2 m^3", hint: "Add exponents.", solutionLatex: ["m^5"] }
                ],
              },
            ],
          },
          {
            id: "equations",
            name: "Linear equations",
            subConcepts: [
              {
                id: "linear-basic",
                name: "Simple linear equations",
                examples: [{ title: "Solve 2x + 5 = 11", description: "2x + 5 = 11 -> x = 3" }],
                questions: [
                  { id: 16, text: "solve for x: 2x + 5 = 11", latex: "2x + 5 = 11", hint: "Isolate x.", solutionLatex: ["x=3"] },
                  { id: 17, text: "solve for x: x + 4 = 7", latex: "x + 4 = 7", hint: "Subtract 4 from both sides.", solutionLatex: ["x=3"] },
                  { id: 18, text: "solve for x: 3x - 6 = 9", latex: "3x - 6 = 9", hint: "Add 6 then divide.", solutionLatex: ["x=5"] },
                  { id: 19, text: "solve for x: 5x = 20", latex: "5x = 20", hint: "Divide both sides by 5.", solutionLatex: ["x=4"] },
                  { id: 20, text: "solve for x: -2x + 4 = 10", latex: "-2x + 4 = 10", hint: "Isolate x carefully.", solutionLatex: ["x=-3"] }
                ],
              },
            ],
          },
          {
            id: "roots",
            name: "Roots",
            subConcepts: [
              {
                id: "root-basic",
                name: "Square roots",
                examples: [{ title: "√64", description: "What number multiplied by itself equals 64?" }],
                questions: [
                  { id: 21, text: "find the root of √64", latex: "\\sqrt{64}", hint: "What number when squared is 64?", solutionLatex: ["8"] },
                  { id: 22, text: "find the root of √81", latex: "\\sqrt{81}", hint: "Square root of 81.", solutionLatex: ["9"] },
                  { id: 23, text: "find the root of √49", latex: "\\sqrt{49}", hint: "Square root of 49.", solutionLatex: ["7"] },
                  { id: 24, text: "find the root of √100", latex: "\\sqrt{100}", hint: "Square root of 100.", solutionLatex: ["10"] },
                  { id: 25, text: "find the root of √121", latex: "\\sqrt{121}", hint: "Square root of 121.", solutionLatex: ["11"] }
                ],
              },
            ],
          },
        ],
      },
      {
        id: "factor",
        name: "Factor",
        concepts: [
          {
            id: "difference-squares",
            name: "Difference of squares",
            subConcepts: [
              {
                id: "diff-sq-basic",
                name: "Basic difference of squares",
                examples: [{ title: "Factor x² - 4", description: "x^2 - 4 = (x-2)(x+2)" }],
                questions: [
                  { id: 26, text: "factor x² - 4", latex: "x^2 - 4", hint: "Use a^2 - b^2 = (a-b)(a+b).", solutionLatex: ["(x-2)(x+2)"] },
                  { id: 27, text: "factor a² - 9", latex: "a^2 - 9", hint: "Difference of squares.", solutionLatex: ["(a-3)(a+3)"] },
                  { id: 28, text: "factor 9x² - 16", latex: "9x^2 - 16", hint: "Perfect squares: 9x^2=(3x)^2, 16=4^2.", solutionLatex: ["(3x-4)(3x+4)"] },
                  { id: 29, text: "factor y² - 25", latex: "y^2 - 25", hint: "Difference of squares.", solutionLatex: ["(y-5)(y+5)"] },
                  { id: 30, text: "factor 4x² - 1", latex: "4x^2 - 1", hint: "Recognize (2x)^2 - 1^2.", solutionLatex: ["(2x-1)(2x+1)"] }
                ],
              },
            ],
          },
          {
            id: "quadratic-trinomials",
            name: "Quadratic trinomials",
            subConcepts: [
              {
                id: "quad-trin-basic",
                name: "Factoring simple trinomials",
                examples: [{ title: "Factor x² + 5x + 6", description: "x^2 + 5x + 6 = (x+2)(x+3)" }],
                questions: [
                  { id: 31, text: "factor x² + 5x + 6", latex: "x^2 + 5x + 6", hint: "Find two numbers multiply to 6 and add to 5.", solutionLatex: ["(x+2)(x+3)"] },
                  { id: 32, text: "factor x² + 7x + 10", latex: "x^2 + 7x + 10", hint: "Two numbers multiply to 10 and add to 7.", solutionLatex: ["(x+5)(x+2)"] },
                  { id: 33, text: "factor x² + 4x + 3", latex: "x^2 + 4x + 3", hint: "Find two numbers multiply to 3 and add to 4.", solutionLatex: ["(x+3)(x+1)"] },
                  { id: 34, text: "factor x² - 5x + 6", latex: "x^2 - 5x + 6", hint: "Find two numbers multiply to 6 and add to -5.", solutionLatex: ["(x-2)(x-3)"] },
                  { id: 35, text: "factor 2x² + 5x + 2", latex: "2x^2 + 5x + 2", hint: "Use grouping or split the middle term.", solutionLatex: ["(2x+1)(x+2)"] }
                ],
              },
            ],
          },
        ],
      },
    ],
  },
];
