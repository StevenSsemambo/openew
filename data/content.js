// ============================================================
// OPEN SHELF — Content Database
// Real UCE Curriculum Content
// ============================================================

const CONTENT = {
  subjects: [
    {
      id: 'biology',
      name: 'Biology',
      icon: '🧬',
      color: '#2d9b5a',
      colorPale: '#e4f5ec',
      free: true,
      topicCount: 28,
      units: [
        {
          name: 'Cell Biology',
          topics: [
            {
              id: 'cell_structure',
              name: 'Cell Structure & Organisation',
              readTime: '8 min',
              difficulty: 'Foundation',
              content: {
                simple: `A cell is the smallest unit of life. Think of it like a tiny factory. Every living thing — plants, animals, bacteria — is made of cells. Some organisms like bacteria are made of just ONE cell. Others like humans are made of trillions of cells working together.`,
                standard: `Cells are the fundamental structural and functional units of all living organisms. There are two main types: prokaryotic cells (no membrane-bound nucleus, e.g. bacteria) and eukaryotic cells (with membrane-bound nucleus, e.g. plant and animal cells). Organisation levels go: Cell → Tissue → Organ → Organ System → Organism.`,
                deep: `Cell organisation involves increasing levels of structural complexity. Prokaryotes lack nuclear membranes and membrane-bound organelles, relying on ribosomes attached to cell membranes. Eukaryotes have compartmentalised metabolism through membrane-bound organelles. The endomembrane system (ER, Golgi, vesicles) coordinates protein synthesis, modification and secretion. Mitochondria and chloroplasts show endosymbiotic origins evidenced by their own circular DNA and double membranes.`
              },
              sections: [
                {
                  title: '🔬 Key Organelles & Functions',
                  text: `Every organelle in a cell has a specific job:\n\n• Nucleus — Control centre, contains DNA with genetic instructions\n• Cell membrane — Controls what enters and leaves the cell\n• Mitochondria — Powerhouse, produces energy through respiration\n• Chloroplasts — Found in plant cells only, used for photosynthesis\n• Ribosome — Makes proteins from amino acids\n• Vacuole — Storage; large in plant cells, small in animal cells\n• Cell wall — Found in plant cells; made of cellulose, gives shape`
                },
                {
                  title: '🌿 Plant vs Animal Cells',
                  text: `Plant cells have: Cell wall (cellulose), Large central vacuole, Chloroplasts, Regular shape\n\nAnimal cells have: No cell wall, Small or no vacuole, No chloroplasts, Irregular shape\n\nBoth have: Nucleus, Cell membrane, Mitochondria, Ribosomes, Cytoplasm`
                }
              ],
              keyFact: `The cell membrane is selectively permeable — it allows some substances to pass through but blocks others. This is critical for maintaining homeostasis.`,
              formula: null,
              example: `A red blood cell has no nucleus in its mature form — this gives it more space to carry haemoglobin (oxygen-carrying protein). This is a specialised adaptation for its function.`,
              examTip: `Common exam error: Students confuse cell wall and cell membrane. Remember — the cell WALL is only in plants (rigid, made of cellulose). The cell MEMBRANE is in BOTH plant and animal cells.`,
              questions: [
                {
                  q: 'Which organelle is responsible for producing energy in a cell?',
                  options: ['Nucleus', 'Ribosome', 'Mitochondria', 'Vacuole'],
                  answer: 2,
                  explanation: 'Mitochondria carry out aerobic respiration to produce ATP (energy). They are called the powerhouse of the cell.'
                },
                {
                  q: 'Which of the following is found in plant cells but NOT in animal cells?',
                  options: ['Nucleus', 'Mitochondria', 'Cell membrane', 'Cell wall'],
                  answer: 3,
                  explanation: 'The cell wall, made of cellulose, is a feature of plant cells. It provides structural support and a regular shape.'
                },
                {
                  q: 'What is the function of the ribosome?',
                  options: ['Controls cell division', 'Produces proteins', 'Stores genetic material', 'Controls entry of substances'],
                  answer: 1,
                  explanation: 'Ribosomes are the site of protein synthesis. They translate mRNA instructions into chains of amino acids.'
                }
              ]
            },
            {
              id: 'osmosis_diffusion',
              name: 'Osmosis, Diffusion & Active Transport',
              readTime: '10 min',
              difficulty: 'Core',
              content: {
                simple: `Imagine you drop food colouring in water. It spreads out on its own — that's diffusion. Osmosis is the same idea but specifically for water molecules moving through a membrane. Active transport is when cells USE energy to move things against their natural direction.`,
                standard: `Diffusion is the movement of molecules from a region of high concentration to low concentration down a concentration gradient. Osmosis is the movement of water molecules from a dilute solution (high water potential) to a concentrated solution (low water potential) through a partially permeable membrane. Active transport moves substances against the concentration gradient and requires ATP energy.`,
                deep: `Water potential (Ψ) = solute potential (Ψs) + pressure potential (Ψp). In osmosis, water moves from high Ψ to low Ψ. Turgor pressure develops as water enters plant cells, pushing against the cell wall. Plasmolysis occurs when plant cells lose water in hypertonic solutions. Active transport uses membrane proteins (pumps) that change shape using ATP energy to move ions against concentration gradients — critical for nerve impulse transmission and mineral uptake in roots.`
              },
              sections: [
                {
                  title: '💧 The Three Transport Mechanisms',
                  text: `1. DIFFUSION\n• Movement from HIGH to LOW concentration\n• No energy required (passive)\n• Examples: O₂ into cells, CO₂ out of cells, glucose into blood\n\n2. OSMOSIS\n• Water ONLY, through partially permeable membrane\n• From dilute (high water potential) to concentrated (low water potential)\n• No energy required\n\n3. ACTIVE TRANSPORT\n• Against concentration gradient (LOW to HIGH)\n• Requires energy (ATP)\n• Examples: Mineral ions absorbed by root hair cells, glucose reabsorption in kidney`
                }
              ],
              keyFact: `A plant cell in a dilute solution becomes turgid (firm) as water enters by osmosis. In a concentrated solution it becomes plasmolysed (shrinks). This is why wilted plants recover when watered.`,
              formula: 'Rate of Diffusion ∝ Concentration Difference × Surface Area / Thickness',
              example: `When you soak potato strips in salt water, they shrink. When you put them in pure water, they swell. This demonstrates osmosis — water moves out (shrink) or into (swell) the potato cells depending on concentration.`,
              examTip: `Always state the DIRECTION in osmosis: "Water moves FROM the solution with higher water potential (more dilute) TO the solution with lower water potential (more concentrated)." Many students get direction wrong.`,
              questions: [
                {
                  q: 'A red blood cell is placed in distilled water. What will happen?',
                  options: ['It shrinks (crenates)', 'Nothing happens', 'It swells and may burst', 'It becomes turgid'],
                  answer: 2,
                  explanation: 'Distilled water is more dilute than the cell contents. Water enters the cell by osmosis, causing it to swell and potentially burst (lyse). This is haemolysis.'
                },
                {
                  q: 'Which process requires energy (ATP)?',
                  options: ['Diffusion', 'Osmosis', 'Active transport', 'Facilitated diffusion'],
                  answer: 2,
                  explanation: 'Active transport moves substances against the concentration gradient and requires metabolic energy in the form of ATP.'
                },
                {
                  q: 'Root hair cells absorb mineral ions from soil water. The concentration of minerals in soil water is LOWER than in root cells. What process is involved?',
                  options: ['Diffusion', 'Osmosis', 'Active transport', 'Passive transport'],
                  answer: 2,
                  explanation: 'Since minerals must move from low concentration (soil) to high concentration (root cells) — against the gradient — active transport using energy is required.'
                }
              ]
            }
          ]
        },
        {
          name: 'Nutrition & Digestion',
          topics: [
            {
              id: 'photosynthesis',
              name: 'Photosynthesis',
              readTime: '12 min',
              difficulty: 'Core',
              content: {
                simple: `Photosynthesis is how green plants make their own food using sunlight. The plant takes in carbon dioxide from air and water from soil, uses sunlight energy, and produces glucose (food) and oxygen. That oxygen is what we breathe!`,
                standard: `Photosynthesis is the process by which chlorophyll-containing plants convert light energy into chemical energy stored as glucose. The overall equation: 6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂ (in presence of light and chlorophyll). It occurs in two stages: the light-dependent reactions (in thylakoids) and light-independent reactions/Calvin cycle (in stroma).`,
                deep: `Light-dependent reactions: Photolysis of water produces H⁺ ions, electrons and O₂. Photosystems I and II drive electron transport chain, generating ATP and NADPH. Light-independent reactions (Calvin cycle): CO₂ is fixed by RuBisCO onto RuBP (5C), forming unstable 6C compound that splits to 2× GP (3C). ATP and NADPH reduce GP to GALP. RuBP is regenerated. Net yield: 1 molecule glucose per 6 turns.`
              },
              sections: [
                {
                  title: '☀️ What Does a Plant Need for Photosynthesis?',
                  text: `INPUTS:\n• Carbon dioxide (CO₂) — absorbed through stomata in leaves\n• Water (H₂O) — absorbed by roots, transported up stem\n• Light energy — absorbed by chlorophyll in chloroplasts\n\nOUTPUTS:\n• Glucose (C₆H₁₂O₆) — stored as starch or used for energy\n• Oxygen (O₂) — released as a by-product through stomata\n\nLIMITING FACTORS: Low light intensity, low CO₂ concentration, and low temperature can all slow down photosynthesis rate.`
                }
              ],
              keyFact: `The word equation: Carbon dioxide + Water → Glucose + Oxygen. The balanced equation: 6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂. Chlorophyll absorbs mainly red and blue light — it reflects green, which is why plants appear green.`,
              formula: '6CO₂ + 6H₂O + Light energy → C₆H₁₂O₆ + 6O₂',
              example: `A variegated leaf (part green, part white) is used to test for photosynthesis. After destarching, exposing to light, then iodine testing — only the GREEN parts turn blue-black (starch present). White parts have no chlorophyll so cannot photosynthesize.`,
              examTip: `A classic UCE question asks to name limiting factors for photosynthesis. Remember the THREE main ones: Light intensity, CO₂ concentration, and Temperature. Even if you have abundant light, low CO₂ will still limit the rate.`,
              questions: [
                {
                  q: 'What is the role of chlorophyll in photosynthesis?',
                  options: ['Stores glucose', 'Absorbs light energy', 'Releases oxygen', 'Absorbs carbon dioxide'],
                  answer: 1,
                  explanation: 'Chlorophyll is the green pigment found in chloroplasts that absorbs light energy (mainly red and blue wavelengths) which powers photosynthesis.'
                },
                {
                  q: 'A plant is kept in darkness for 48 hours then tested with iodine. The result will be:',
                  options: ['Blue-black colour', 'Yellow-brown colour', 'Red colour', 'No colour change'],
                  answer: 1,
                  explanation: 'Without light, photosynthesis cannot occur. The plant uses up existing starch reserves. Iodine stays yellow-brown, indicating no starch is present.'
                },
                {
                  q: 'Which gas is a BY-PRODUCT of photosynthesis?',
                  options: ['Carbon dioxide', 'Nitrogen', 'Oxygen', 'Water vapour'],
                  answer: 2,
                  explanation: 'Oxygen (O₂) is released as a by-product when water is split during the light-dependent stage of photosynthesis.'
                }
              ]
            }
          ]
        }
      ]
    },
    {
      id: 'mathematics',
      name: 'Mathematics',
      icon: '📐',
      color: '#1a4a6b',
      colorPale: '#e4eef5',
      free: true,
      topicCount: 32,
      units: [
        {
          name: 'Algebra',
          topics: [
            {
              id: 'quadratic_equations',
              name: 'Quadratic Equations',
              readTime: '15 min',
              difficulty: 'Core',
              content: {
                simple: `A quadratic equation has an x² in it. The standard form looks like: ax² + bx + c = 0. To solve it you can: factorise, complete the square, or use the quadratic formula. The formula always works — even when the equation can't be factorised.`,
                standard: `A quadratic equation is any equation of the form ax² + bx + c = 0, where a ≠ 0. Solutions (roots) can be found by: (1) Factorisation — express as (px + q)(rx + s) = 0, (2) Completing the square — rewrite as (x + h)² = k, (3) Quadratic formula — x = (-b ± √(b² - 4ac)) / 2a. The discriminant (b² - 4ac) determines nature of roots.`,
                deep: `The discriminant Δ = b² - 4ac determines the nature of roots: Δ > 0 gives two distinct real roots, Δ = 0 gives one repeated real root, Δ < 0 gives no real roots (complex conjugate pair). Sum of roots = -b/a, product of roots = c/a (Vieta's formulas). Completing the square reveals vertex form f(x) = a(x-h)² + k where (h,k) is the turning point.`
              },
              sections: [
                {
                  title: '📝 Three Methods to Solve Quadratics',
                  text: `METHOD 1 — FACTORISATION\nUsed when equation factorises neatly.\nExample: x² + 5x + 6 = 0\nFactorise: (x + 2)(x + 3) = 0\nSolve: x = -2 or x = -3\n\nMETHOD 2 — QUADRATIC FORMULA\nUse for ANY quadratic.\nx = (-b ± √(b² - 4ac)) / 2a\n\nMETHOD 3 — COMPLETING THE SQUARE\nUseful when a = 1 and formula is not required.\nRewrite ax² + bx + c in form a(x + p)² + q`
                },
                {
                  title: '🎯 Step-by-Step: Using the Formula',
                  text: `Solve 2x² - 5x - 3 = 0\n\nStep 1: Identify a = 2, b = -5, c = -3\nStep 2: Calculate discriminant: b² - 4ac = 25 - 4(2)(-3) = 25 + 24 = 49\nStep 3: Apply formula: x = (5 ± √49) / 4 = (5 ± 7) / 4\nStep 4: x = (5+7)/4 = 3   or   x = (5-7)/4 = -½\nAnswer: x = 3 or x = -½`
                }
              ],
              keyFact: `The DISCRIMINANT (b² - 4ac) is your shortcut. Before even solving: if it's positive → 2 real roots. If zero → 1 repeated root. If negative → no real roots. This often appears as a standalone exam question.`,
              formula: 'x = (-b ± √(b² - 4ac)) / 2a',
              example: `A ball is thrown upward. Its height h metres at time t seconds is: h = -5t² + 20t + 1. Find when it hits the ground (h = 0). Setting up: -5t² + 20t + 1 = 0. Using formula: t ≈ 4.05 seconds. The ball hits the ground after approximately 4 seconds.`,
              examTip: `In UCE, you MUST show working clearly for quadratic questions. Write out a, b, c values first. Show substitution into formula step by step. Many marks are awarded for method, not just the final answer.`,
              questions: [
                {
                  q: 'What are the solutions to x² - 7x + 12 = 0?',
                  options: ['x = 3 and x = 4', 'x = -3 and x = -4', 'x = 6 and x = 2', 'x = -6 and x = -2'],
                  answer: 0,
                  explanation: 'Factorising: (x - 3)(x - 4) = 0, so x = 3 or x = 4. Check: 3 × 4 = 12 ✓ and 3 + 4 = 7 ✓'
                },
                {
                  q: 'For 3x² + 6x + 3 = 0, the discriminant is:',
                  options: ['36', '0', '72', '-36'],
                  answer: 1,
                  explanation: 'Discriminant = b² - 4ac = 6² - 4(3)(3) = 36 - 36 = 0. This means the equation has exactly one repeated root.'
                },
                {
                  q: 'Which quadratic equation has roots x = 2 and x = -5?',
                  options: ['x² + 3x - 10 = 0', 'x² - 3x - 10 = 0', 'x² + 3x + 10 = 0', 'x² - 7x + 10 = 0'],
                  answer: 0,
                  explanation: 'With roots 2 and -5: sum = 2 + (-5) = -3 = -b/a, product = 2 × (-5) = -10 = c/a. So: x² + 3x - 10 = 0'
                }
              ]
            },
            {
              id: 'simultaneous_equations',
              name: 'Simultaneous Equations',
              readTime: '12 min',
              difficulty: 'Foundation',
              content: {
                simple: `Simultaneous equations are two equations with two unknowns (usually x and y). You solve them together to find values of x AND y that satisfy BOTH equations at the same time. Three methods: substitution, elimination, and graphical.`,
                standard: `Simultaneous equations involve finding values of variables that satisfy all equations simultaneously. For linear simultaneous equations: use elimination (multiply equations to match a coefficient then add/subtract) or substitution (express one variable in terms of the other). For one linear + one quadratic, always substitute the linear into the quadratic.`,
                deep: `Geometrically, linear simultaneous equations represent intersecting lines — the solution is the intersection point. Parallel lines (no solution) occur when equations are inconsistent. Identical lines (infinite solutions) when dependent. For n variables, n independent equations are required for a unique solution. Matrix methods (Cramer's rule) and Gaussian elimination extend to larger systems.`
              },
              sections: [
                {
                  title: '⚡ Elimination Method — Step by Step',
                  text: `Solve: 2x + 3y = 12 and 4x - y = 5\n\nStep 1: Multiply eq 2 by 3: 12x - 3y = 15\nStep 2: Add to eq 1: (2x + 12x) + (3y - 3y) = 12 + 15\nStep 3: 14x = 27, so x = 27/14... wait, let's use better numbers\n\nSolve: 3x + 2y = 16 and x - y = 2\nFrom eq 2: x = y + 2 (substitution setup)\nSub into eq 1: 3(y+2) + 2y = 16 → 3y + 6 + 2y = 16 → 5y = 10 → y = 2\nTherefore x = 2 + 2 = 4. Check: 3(4) + 2(2) = 16 ✓`
                }
              ],
              keyFact: `Always CHECK your answer by substituting x and y back into BOTH original equations. If both equations balance, your answer is correct. This takes 30 seconds and prevents losing marks.`,
              formula: 'For ax + by = p and cx + dy = q: x = (pd - bq)/(ad - bc), y = (aq - cp)/(ad - bc)',
              example: `A school shop sells pens for 500/= and notebooks for 1,500/=. Maria buys 3 pens and 2 notebooks for 4,500/=. John buys 1 pen and 3 notebooks for 5,000/=. Find the price of each. Set up: 3p + 2n = 4500, p + 3n = 5000. Solve to get p = 500, n = 1500.`,
              examTip: `When one equation is linear and one is quadratic, ALWAYS substitute the linear equation into the quadratic — never the other way round. Rearrange the linear equation to get y = ... or x = ... first.`,
              questions: [
                {
                  q: 'Solve: x + y = 10 and x - y = 4. The value of x is:',
                  options: ['3', '5', '7', '8'],
                  answer: 2,
                  explanation: 'Adding equations: 2x = 14, so x = 7. Then 7 + y = 10, so y = 3. Check: 7 - 3 = 4 ✓'
                },
                {
                  q: 'If 2x + y = 8 and y = 3x - 2, find x.',
                  options: ['x = 1', 'x = 2', 'x = 3', 'x = 4'],
                  answer: 1,
                  explanation: 'Substitute y: 2x + (3x-2) = 8 → 5x - 2 = 8 → 5x = 10 → x = 2. Then y = 3(2) - 2 = 4.'
                }
              ]
            }
          ]
        },
        {
          name: 'Geometry & Mensuration',
          topics: [
            {
              id: 'circles',
              name: 'Circle Theorems',
              readTime: '14 min',
              difficulty: 'Advanced',
              content: {
                simple: `Circle theorems are rules about angles inside circles. There are 7 main rules. Once you know them, you can find missing angles in circle diagrams without measuring — just by applying the right rule.`,
                standard: `The main circle theorems: (1) Angle at centre = 2× angle at circumference, (2) Angles in the same segment are equal, (3) Angle in semicircle = 90°, (4) Opposite angles of a cyclic quadrilateral add to 180°, (5) Tangent-radius angle = 90°, (6) Tangents from external point are equal, (7) Alternate segment theorem.`,
                deep: `Proofs involve isoceles triangles formed by equal radii. The inscribed angle theorem (angle at circumference = half central angle) derives from the exterior angle of a triangle property. Ptolemy's theorem for cyclic quadrilaterals: AC·BD = AB·CD + AD·BC. Power of a point theorem unifies tangent-secant relationships: for point P and circle, PA·PB = PC·PD for any two chords/secants through P.`
              },
              sections: [
                {
                  title: '⭕ The 7 Circle Theorems',
                  text: `1. ANGLE AT CENTRE\nAngle at centre = TWICE angle at circumference (same arc)\n\n2. SAME SEGMENT\nAngles in the same segment are EQUAL\n\n3. SEMICIRCLE\nAngle in a SEMICIRCLE = 90° (angle in half circle is always a right angle)\n\n4. CYCLIC QUADRILATERAL\nOpposite angles ADD UP TO 180°\n\n5. TANGENT & RADIUS\nA tangent meets a radius at EXACTLY 90°\n\n6. TWO TANGENTS\nTwo tangents from the SAME external point are EQUAL in length\n\n7. ALTERNATE SEGMENT\nAngle between tangent and chord = angle in the ALTERNATE segment`
                }
              ],
              keyFact: `The angle in a semicircle theorem is the most frequently tested. If you see a diameter of a circle with a point on the circumference — the angle at that point is ALWAYS 90°. No exceptions.`,
              formula: 'Circumference = 2πr = πd | Area = πr²',
              example: `O is the centre of a circle. Angle AOB = 116° (angle at centre). Find angle ACB where C is on the circumference. Using theorem 1: Angle ACB = 116° ÷ 2 = 58°.`,
              examTip: `Always STATE which theorem you are using in your working. Write "Angle at centre theorem" or "Cyclic quadrilateral theorem." Without naming the theorem, you may lose method marks even if your answer is correct.`,
              questions: [
                {
                  q: 'The angle at the centre of a circle is 80°. What is the angle at the circumference subtended by the same arc?',
                  options: ['160°', '80°', '40°', '20°'],
                  answer: 2,
                  explanation: 'Angle at circumference = ½ × angle at centre = ½ × 80° = 40°. This is the Inscribed Angle Theorem.'
                },
                {
                  q: 'ABCD is a cyclic quadrilateral. Angle A = 75°. What is angle C?',
                  options: ['75°', '105°', '285°', '150°'],
                  answer: 1,
                  explanation: 'Opposite angles in a cyclic quadrilateral add up to 180°. Therefore angle C = 180° - 75° = 105°.'
                }
              ]
            }
          ]
        }
      ]
    },
    {
      id: 'chemistry',
      name: 'Chemistry',
      icon: '⚗️',
      color: '#6b3d1a',
      colorPale: '#f5ede4',
      free: false,
      topicCount: 25,
      units: [
        {
          name: 'Atomic Structure',
          topics: [
            {
              id: 'atomic_structure',
              name: 'Atomic Structure & Periodic Table',
              readTime: '10 min',
              difficulty: 'Foundation',
              content: {
                simple: `An atom is the smallest particle of an element. It has a tiny nucleus (centre) with protons and neutrons, and electrons moving around it in shells. The number of protons tells you WHICH element it is — that's the atomic number. The periodic table organises all elements by their atomic number.`,
                standard: `An atom consists of: Protons (+1 charge, mass 1) and Neutrons (0 charge, mass 1) in the nucleus; Electrons (-1 charge, negligible mass) in shells. Atomic number (Z) = number of protons. Mass number (A) = protons + neutrons. Isotopes are atoms of the same element with different numbers of neutrons. Electronic configuration determines chemical properties and position in the periodic table.`,
                deep: `Quantum mechanical model: electrons occupy atomic orbitals (s, p, d, f) defined by quantum numbers n, l, mₗ, ms. Aufbau principle, Hund's rule and Pauli exclusion principle govern electron filling. Ionisation energies provide evidence for shell structure. Effective nuclear charge explains periodic trends. Nuclear stability involves neutron:proton ratio; radioactive decay achieves more stable configurations.`
              },
              sections: [
                {
                  title: '⚛️ Inside the Atom',
                  text: `SUBATOMIC PARTICLES:\n• Proton: +1 charge, mass 1 unit — found in NUCLEUS\n• Neutron: 0 charge, mass 1 unit — found in NUCLEUS\n• Electron: -1 charge, negligible mass — found in SHELLS (orbits)\n\nKEY RELATIONSHIPS:\n• Atomic number = number of protons\n• In a neutral atom: protons = electrons\n• Mass number = protons + neutrons\n• Number of neutrons = mass number - atomic number\n\nELECTRON SHELLS (capacity):\n• Shell 1: max 2 electrons\n• Shell 2: max 8 electrons\n• Shell 3: max 8 electrons (at this level)\n\nExample: Sodium (Na), atomic number 11\nElectronic configuration: 2, 8, 1\n11 protons, 11 electrons, arranged 2-8-1`
                }
              ],
              keyFact: `Isotopes are atoms of the same element with the same number of protons but DIFFERENT numbers of neutrons. Example: Carbon-12 and Carbon-14 are both carbon (6 protons) but have 6 and 8 neutrons respectively. Isotopes have the same chemical properties but different physical properties.`,
              formula: 'Mass Number (A) = Protons (Z) + Neutrons (N)',
              example: `Chlorine has two isotopes: ³⁵Cl (75%) and ³⁷Cl (25%). Relative atomic mass = (35 × 75 + 37 × 25) / 100 = (2625 + 925) / 100 = 35.5. This is why chlorine's RAM on the periodic table is 35.5 — not a whole number.`,
              examTip: `ISOTOPE QUESTION TRICK: When calculating relative atomic mass from isotopes, remember to use the percentage as a decimal weight. Formula: RAM = (mass₁ × %₁ + mass₂ × %₂) / 100.`,
              questions: [
                {
                  q: 'An element has atomic number 17 and mass number 35. How many neutrons does it have?',
                  options: ['17', '18', '35', '52'],
                  answer: 1,
                  explanation: 'Neutrons = Mass number - Atomic number = 35 - 17 = 18. The element is Chlorine (Cl).'
                },
                {
                  q: 'Atoms of the same element that have different numbers of neutrons are called:',
                  options: ['Allotropes', 'Isomers', 'Isotopes', 'Ions'],
                  answer: 2,
                  explanation: 'Isotopes are atoms of the same element (same proton number) with different numbers of neutrons, giving different mass numbers.'
                },
                {
                  q: 'The electronic configuration 2, 8, 6 corresponds to which group in the periodic table?',
                  options: ['Group II', 'Group IV', 'Group VI', 'Group VIII'],
                  answer: 2,
                  explanation: 'The group number equals the number of electrons in the outer shell. Configuration 2,8,6 has 6 outer electrons → Group VI (e.g., Sulphur).'
                }
              ]
            }
          ]
        }
      ]
    },
    {
      id: 'physics',
      name: 'Physics',
      icon: '⚡',
      color: '#4b1a6b',
      colorPale: '#f0e4f5',
      free: false,
      topicCount: 24,
      units: [
        {
          name: 'Mechanics',
          topics: [
            {
              id: 'newtons_laws',
              name: "Newton's Laws of Motion",
              readTime: '11 min',
              difficulty: 'Core',
              content: {
                simple: `Newton had three laws about how things move. Law 1: Things stay still or keep moving unless a force acts on them (inertia). Law 2: Force = mass × acceleration (F = ma). Law 3: For every action there's an equal and opposite reaction.`,
                standard: `Newton's First Law: A body remains at rest or in uniform motion in a straight line unless acted upon by a resultant external force (inertia). Second Law: The rate of change of momentum is proportional to the resultant force: F = ma. Third Law: For every action there is an equal and opposite reaction (action-reaction pairs act on different bodies).`,
                deep: `Newtonian mechanics is valid for velocities much less than c. Momentum p = mv; impulse J = Ft = Δp. Newton's 2nd law in full: F = dp/dt. For variable mass systems (rockets): F = m(dv/dt) + v(dm/dt). Action-reaction pairs are equal, opposite and simultaneous — they cannot cancel as they act on different objects. Inertial frames are those where Newton's laws hold in their standard form.`
              },
              sections: [
                {
                  title: "🚀 Newton's Three Laws Explained",
                  text: `LAW 1 — The Law of Inertia\n"An object at rest stays at rest; an object in motion stays in motion at the same speed and direction — unless acted on by an unbalanced force."\nExample: Passengers jerk forward when a car brakes suddenly (body wants to keep moving)\n\nLAW 2 — F = ma\n"Force = Mass × Acceleration"\nDouble the force → double the acceleration\nDouble the mass → half the acceleration\nExample: Pushing a heavy box requires more force than a light box\n\nLAW 3 — Action and Reaction\n"For every action, there is an equal and opposite reaction — acting on different objects"\nExample: When you jump, you push DOWN on the ground → ground pushes UP on you → you go UP`
                }
              ],
              keyFact: `In Newton's Third Law, the action-reaction pair ALWAYS acts on DIFFERENT objects. A book rests on a table: Book pushes DOWN on table (action). Table pushes UP on book (reaction). These are equal in magnitude but opposite in direction.`,
              formula: 'F = ma | Weight = mg | Momentum p = mv | Impulse = Ft = Δ(mv)',
              example: `A 1200 kg car accelerates from 0 to 20 m/s in 8 seconds. Force = mass × acceleration = 1200 × (20/8) = 1200 × 2.5 = 3000 N. This is the net force required to achieve that acceleration.`,
              examTip: `Common mistake: Students confuse weight and mass. MASS is the amount of matter (kg) — it doesn't change. WEIGHT is the gravitational force (Newtons = kg × 9.8 m/s²) — changes on different planets. Always check units.`,
              questions: [
                {
                  q: 'A net force of 24 N acts on a 6 kg object. What is the acceleration?',
                  options: ['4 m/s²', '18 m/s²', '144 m/s²', '0.25 m/s²'],
                  answer: 0,
                  explanation: 'F = ma → a = F/m = 24/6 = 4 m/s². The object accelerates at 4 metres per second squared.'
                },
                {
                  q: "Which of Newton's laws explains why a rocket moves forward when it expels gas backwards?",
                  options: ['First Law', 'Second Law', 'Third Law', 'Law of Gravity'],
                  answer: 2,
                  explanation: "Newton's Third Law: The rocket pushes gas backwards (action), and the gas pushes the rocket forwards (equal and opposite reaction)."
                }
              ]
            }
          ]
        }
      ]
    },
    {
      id: 'history',
      name: 'History',
      icon: '🏛️',
      color: '#4a3a1a',
      colorPale: '#f5f0e4',
      free: false,
      topicCount: 20,
      units: []
    },
    {
      id: 'geography',
      name: 'Geography',
      icon: '🌍',
      color: '#1a4a4a',
      colorPale: '#e4f5f5',
      free: false,
      topicCount: 22,
      units: []
    }
  ],

  examRadar: [
    { topic: 'Osmosis & Diffusion (Biology)', subject: 'Biology', probability: 'Very High', level: 'high' },
    { topic: 'Quadratic Equations (Maths)', subject: 'Mathematics', probability: 'Very High', level: 'high' },
    { topic: 'Photosynthesis (Biology)', subject: 'Biology', probability: 'High', level: 'medium' },
    { topic: 'Atomic Structure (Chemistry)', subject: 'Chemistry', probability: 'High', level: 'medium' },
    { topic: "Newton's Laws (Physics)", subject: 'Physics', probability: 'Medium', level: 'low' }
  ],

  dailyChallenges: [
    {
      question: 'A plant cell is placed in a solution MORE concentrated than its cell sap. What will happen to the cell?',
      options: ['The cell becomes turgid', 'The cell undergoes plasmolysis', 'The cell bursts', 'Nothing happens'],
      answer: 1,
      explanation: 'Water leaves the cell by osmosis (moving to higher concentration outside). The vacuole shrinks and the membrane pulls away from the cell wall — this is plasmolysis.',
      subject: 'Biology'
    },
    {
      question: 'Solve: If 2x + 3 = 11, what is x?',
      options: ['x = 2', 'x = 3', 'x = 4', 'x = 7'],
      answer: 2,
      explanation: '2x + 3 = 11 → 2x = 8 → x = 4. Always subtract constants first, then divide by coefficient.',
      subject: 'Mathematics'
    },
    {
      question: 'An element with atomic number 8 is in which period of the periodic table?',
      options: ['Period 1', 'Period 2', 'Period 3', 'Period 4'],
      answer: 1,
      explanation: 'Oxygen (atomic number 8) has configuration 2,6. Shell 1 is filled at 2 electrons, shell 2 has 6 — so it\'s in Period 2.',
      subject: 'Chemistry'
    },
    {
      question: 'A 10 kg object has a weight on Earth (g = 10 m/s²) of:',
      options: ['1 N', '10 N', '100 N', '1000 N'],
      answer: 2,
      explanation: 'Weight = mass × gravitational field strength = 10 kg × 10 m/s² = 100 N. Remember: mass (kg) is constant but weight (N) varies with gravity.',
      subject: 'Physics'
    },
    {
      question: 'In photosynthesis, which gas is ABSORBED by plants?',
      options: ['Oxygen', 'Nitrogen', 'Carbon dioxide', 'Hydrogen'],
      answer: 2,
      explanation: 'Plants absorb CO₂ from the air through stomata, and release O₂ as a by-product. The equation: 6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂.',
      subject: 'Biology'
    }
  ],

  pastPapers: [
    { id: 'pp_bio_2022', subject: 'biology', name: 'UCE Biology 2022', year: 2022, type: 'pastpapers' },
    { id: 'pp_bio_2021', subject: 'biology', name: 'UCE Biology 2021', year: 2021, type: 'pastpapers' },
    { id: 'pp_bio_2020', subject: 'biology', name: 'UCE Biology 2020', year: 2020, type: 'pastpapers' },
    { id: 'pp_math_2022', subject: 'mathematics', name: 'UCE Mathematics 2022', year: 2022, type: 'pastpapers' },
    { id: 'pp_math_2021', subject: 'mathematics', name: 'UCE Mathematics 2021', year: 2021, type: 'pastpapers' },
    { id: 'pp_chem_2022', subject: 'chemistry', name: 'UCE Chemistry 2022', year: 2022, type: 'pastpapers' },
    { id: 'pp_phys_2022', subject: 'physics', name: 'UCE Physics 2022', year: 2022, type: 'pastpapers' }
  ],

  formulaSheets: [
    { id: 'fs_math', subject: 'mathematics', name: 'Mathematics Formula Sheet', type: 'formulas' },
    { id: 'fs_phys', subject: 'physics', name: 'Physics Formula Sheet', type: 'formulas' },
    { id: 'fs_chem', subject: 'chemistry', name: 'Chemistry Reference Sheet', type: 'formulas' }
  ],

  badges: [
    { id: 'first_topic', icon: '🌱', name: 'First Step', desc: 'Complete your first topic' },
    { id: 'quiz_ace', icon: '🎯', name: 'Quiz Ace', desc: 'Score 100% in a quiz' },
    { id: 'streak_7', icon: '🔥', name: 'On Fire', desc: '7-day study streak' },
    { id: 'streak_30', icon: '💎', name: 'Diamond', desc: '30-day study streak' },
    { id: 'subject_master', icon: '🏆', name: 'Subject Master', desc: 'Complete all topics in a subject' },
    { id: 'speed_demon', icon: '⚡', name: 'Speed Demon', desc: 'Finish a quiz in under 2 min' },
    { id: 'perfectionist', icon: '✨', name: 'Perfectionist', desc: '5 perfect quiz scores in a row' },
    { id: 'night_owl', icon: '🦉', name: 'Night Owl', desc: 'Study after 10pm' }
  ]
};
