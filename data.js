/* Edit this file to update the site.
   PUBS   t: J journal, C conference · tg: viv, wake, flex, bio, recon, btms, other
   NEWS   newest first */
const PUBS = [
  {"t": "J", "y": 2026, "au": "Kumar, D., Sourav, K., and Shah, C. L.", "ti": "Damping-controlled lock-in and smooth lock-out in vortex-induced vibrations of tandem diamond cylinders", "ve": "Ocean Engineering 363, 126761", "tg": "viv", "doi": "10.1016/j.oceaneng.2026.126761"},
  {"t": "J", "y": 2026, "au": "Venu, I., Sourav, K., and Praveena Devi, N.", "ti": "Flow redistribution and convective heat transfer enhancement in confined air flows induced by triangular vortex generators", "ve": "Physics of Fluids 38, 073611", "tg": "btms", "doi": "10.1063/5.0338907"},
  {"t": "J", "y": 2026, "au": "Venu, I., Sourav, K., and Praveena Devi, N.", "ti": "Enhancing air-cooled Li-ion battery pack performance via transverse cell spacing", "ve": "Thermal Science and Engineering Progress 76, 104803", "tg": "btms", "doi": "10.1016/j.tsep.2026.104803"},
  {"t": "J", "y": 2024, "au": "Sourav, K., Majumdar, D., and Sarkar, S.", "ti": "Cross-flow vortex-induced vibrations of a circular cylinder under stochastic inflow at low Reynolds number", "ve": "Ocean Engineering 293, 116724", "tg": "viv", "doi": "10.1016/j.oceaneng.2024.116724"},
  {"t": "J", "y": 2024, "au": "Rodwell, C., Sourav, K., and Tallapragada, P.", "ti": "Feel the Force: From Local Surface Pressure Measurement to Flow Reconstruction in Fluid-Structure Interaction", "ve": "Physics of Fluids 36, 013606", "tg": "recon", "doi": "10.1063/5.0178311"},
  {"t": "J", "y": 2024, "au": "Sourav, K., and Tallapragada, P.", "ti": "Vortex-shedding and bistability in cylinder-flexible plate assembly in a channel", "ve": "International Journal of Mechanical Sciences 278, 109411", "tg": "flex", "doi": "10.1016/j.ijmecsci.2024.109411"},
  {"t": "J", "y": 2024, "au": "Kumar, D., Sourav, K.*, and Sen, S.", "ti": "Exploring Kinematic Stability of Vortex Structures: A Topological Approach to Fluid Flow Around Staggered Square Cylinders", "ve": "Physics of Fluids 36, 073605", "tg": "wake", "doi": "10.1063/5.0212844"},
  {"t": "J", "y": 2024, "au": "Shah, C.L., Sourav, K., and Sarkar, S.", "ti": "Dynamic coupling of wing mechanics and aerodynamics in Dipteran-inspired flapping wing systems", "ve": "Physics of Fluids 36, 097164", "tg": "bio", "doi": "10.1063/5.0224091"},
  {"t": "J", "y": 2023, "au": "Sourav, K., and Tallapragada, P.", "ti": "Deciphering the Influence of Shape on Vortex-Induced Vibrations: Insights from Diamond and Equilateral Triangle Cylinder Simulations", "ve": "Physics of Fluids 35, 103608", "tg": "viv", "doi": "10.1063/5.0169013"},
  {"t": "J", "y": 2023, "au": "Kumar, D., and Sourav, K.*", "ti": "Vortex-induced vibrations of tandem diamond cylinders: A novel lock-in behavior", "ve": "International Journal of Mechanical Sciences 255, 108463", "tg": "viv", "doi": "10.1016/j.ijmecsci.2023.108463"},
  {"t": "J", "y": 2022, "au": "Sourav, K., Yadav, P. K., Tallapragada, P., and Kumar, D.", "ti": "Simultaneous streamwise and cross-stream oscillations of a diamond oscillator at low Reynolds numbers", "ve": "Physics of Fluids 34, 063601", "tg": "viv", "doi": "10.1063/5.0096416"},
  {"t": "J", "y": 2021, "au": "Yadav, P. K., Sourav, K., Kumar, D. and Sen, S.", "ti": "Flow around a diamond-section cylinder at low Reynolds numbers", "ve": "Physics of Fluids 33, 053611", "tg": "wake", "doi": "10.1063/5.0049811"},
  {"t": "J", "y": 2020, "au": "Sourav, K., Kumar, D. and Sen, S.", "ti": "Undamped transverse-only VIV of a diamond cylinder at low Reynolds numbers", "ve": "Ocean Engineering 197, 106867", "tg": "viv", "doi": "10.1016/j.oceaneng.2019.106867"},
  {"t": "J", "y": 2020, "au": "Sourav, K., Kumar, D. and Sen, S.", "ti": "Vortex-induced vibrations of an elliptic cylinder of low mass ratio: Identification of new response branches", "ve": "Physics of Fluids 32, 023605", "tg": "viv", "doi": "10.1063/1.5141030"},
  {"t": "J", "y": 2020, "au": "Sourav, K. and Sen, S.", "ti": "Determination of the transition mass ratio for onset of galloping of a square cylinder at the least permissible Reynolds number of 150", "ve": "Physics of Fluids 32, 063601", "tg": "viv", "doi": "10.1063/5.0007520"},
  {"t": "J", "y": 2019, "au": "Kumar, D., Sourav, K., Yadav, P. K. and Sen, S.", "ti": "Understanding the secondary separation from an inclined square cylinder with sharp and rounded trailing edges", "ve": "Physics of Fluids 31, 073607", "tg": "wake", "doi": "10.1063/1.5097595"},
  {"t": "J", "y": 2019, "au": "Kumar, D., Sourav, K. and Sen, S.", "ti": "Steady separated flow around a pair of identical square cylinders in tandem array at low Reynolds numbers", "ve": "Computers & Fluids 191, 104244", "tg": "wake", "doi": "10.1016/j.compfluid.2019.104244"},
  {"t": "J", "y": 2019, "au": "Sourav, K. and Sen, S.", "ti": "Transition of VIV-only motion of a square cylinder to combined VIV and galloping at low Reynolds numbers", "ve": "Ocean Engineering 187, 106208", "tg": "viv", "doi": "10.1016/j.oceaneng.2019.106208"},
  {"t": "J", "y": 2018, "au": "Kumar, D., Sourav, K., Sen, S. and Yadav, P. K.", "ti": "Steady separation of flow from an inclined square cylinder with sharp and rounded base", "ve": "Computers & Fluids 171, 29–40", "tg": "wake", "doi": "10.1016/j.compfluid.2018.05.020"},
  {"t": "J", "y": 2017, "au": "Sourav, K. and Sen, S.", "ti": "On the response of a freely vibrating thick elliptic cylinder of low mass ratio", "ve": "Journal of Applied Fluid Mechanics 10(3), 899–913", "tg": "viv", "doi": "10.18869/acadpub.jafm.73.240.26946"},
  {"t": "C", "y": 2025, "au": "Shah, A. K., Sourav, K., and Shah, C. L.", "ti": "Vortex Dynamics and Associated Dynamical Transitions of the Numerical Swimmers in Quiescent Flow Condition", "ve": "26th Annual AeSI CFD Symposium", "tg": "bio"},
  {"t": "C", "y": 2023, "au": "Sourav, K. and Kumar, D.", "ti": "Unraveling Vortex Interactions in Vibrating Tandem Diamond Cylinders", "ve": "27th National & 5th International ISHMT–ASTFE Heat and Mass Transfer Conference, IIT Patna, December 14–17, 2023", "tg": "viv"},
  {"t": "C", "y": 2023, "au": "Sourav, K., and Tallapragada, P.", "ti": "Investigating Asymmetry and Beating Phenomena in Vortex-Induced Vibrations of Triangular Prisms", "ve": "76th Annual Meeting of the APS Division of Fluid Dynamics, Washington DC, USA, November 19–21, 2023", "tg": "viv"},
  {"t": "C", "y": 2023, "au": "Rodwell, C., Sourav, K., and Tallapragada, P.", "ti": "Global Flow Reconstruction from Local Pressure Data using Dynamic Mode Decomposition", "ve": "76th Annual Meeting of the APS Division of Fluid Dynamics, Washington DC, USA, November 19–21, 2023", "tg": "recon"},
  {"t": "C", "y": 2022, "au": "Sourav, K., Kumar, P., Jagtap, R. K., Mashalkar, A. and Kumar, D.", "ti": "Energy harvesting potential of a diamond-shaped oscillator in FIV environment", "ve": "International Conference on Contemporary Innovations in Mechanical Engineering, Nandyal, India, May 2022", "tg": "viv"},
  {"t": "C", "y": 2022, "au": "Sourav, K., Rodwell, C. and Tallapragada, P.", "ti": "DMD analysis of lock-in and lock-out zones of a transversely vibrating circular cylinder in the wake of a stationary square cylinder", "ve": "75th Annual Meeting of the APS Division of Fluid Dynamics, Indianapolis, USA, November 20–22, 2022", "tg": "recon"},
  {"t": "C", "y": 2022, "au": "Rodwell, C., Sourav, K. and Tallapragada, P.", "ti": "A Koopman operator-based approach to position sensing and estimation in unsteady flow", "ve": "75th Annual Meeting of the APS Division of Fluid Dynamics, Indianapolis, USA, November 20–22, 2022", "tg": "recon"},
  {"t": "C", "y": 2021, "au": "Sourav, K. and Sarkar, S.", "ti": "Wake of an oscillating cylinder in noisy flow", "ve": "74th Annual Meeting of the APS Division of Fluid Dynamics, Phoenix, USA, November 21–23, 2021", "tg": "viv"},
  {"t": "C", "y": 2021, "au": "Sourav, K. and Kumar, D.", "ti": "New Response Branch for Undamped 2-DOF VIV of a Diamond Oscillator", "ve": "ICTACEM 2021, IIT Kharagpur, India, December 20–22, 2021", "tg": "viv"},
  {"t": "C", "y": 2018, "au": "Sen, S., Sourav, K. and Kumar, D.", "ti": "Identification of a New Wake Mode for Transverse Vortex-Induced Vibrations of a Square Cylinder at Low Reynolds number", "ve": "7th International & 45th National Conference on Fluid Mechanics and Fluid Power (FMFP), IIT Bombay, December 10–12, 2018", "tg": "viv"},
  {"t": "C", "y": 2018, "au": "Sourav, K. and Sen, S.", "ti": "On the transition from VIV to combined VIV and galloping at low Reynolds numbers", "ve": "7th International & 45th National FMFP Conference, IIT Bombay, December 10–12, 2018", "tg": "viv"},
  {"t": "C", "y": 2018, "au": "Mishra, S. K., Kumar, D., Sourav, K., Yadav, P. K., and Sen, S.", "ti": "Highly confined flow past a stationary square cylinder", "ve": "1st International Conference on Future Learning Aspects of Mechanical Engineering, Amity University, Noida, December 2018", "tg": "wake"},
  {"t": "C", "y": 2017, "au": "Adak, R., Sourav, K., Kumar, D. and Sen, S.", "ti": "Transverse Vibration of Thin Elliptic Cylinder in Laminar Flow", "ve": "44th National Conference on Fluid Mechanics and Fluid Power, Amrita University, Kerala, December 14–16, 2017", "tg": "viv"},
  {"t": "C", "y": 2017, "au": "Sourav, K., Kumar, D. and Sen, S.", "ti": "Free vibrations of an inclined square cylinder of unity mass ratio", "ve": "44th National Conference on Fluid Mechanics and Fluid Power, Amrita University, Kerala, December 14–16, 2017", "tg": "viv"},
  {"t": "C", "y": 2017, "au": "Kumar, D., Sourav, K. and Sen, S.", "ti": "Steady flow past two square cylinders in tandem", "ve": "ICTACEM 2017, IIT Kharagpur, December 2017", "tg": "wake"},
  {"t": "C", "y": 2017, "au": "Kumar, S., Kumar, D., Sourav, K. and Sen, S.", "ti": "Wake-Induced-Vibrations of Circular Cylinders in Tandem Arrangement", "ve": "International Conference on Advances in Thermal Systems, Materials and Design Engineering, VJTI Mumbai, December 21–22, 2017", "tg": "viv"},
  {"t": "C", "y": 2017, "au": "Goswami, S., Kumar, D., Sourav, K. and Sen, S.", "ti": "Wake-Induced Oscillations of Two Cylinders in Tandem at Low Mass Ratio", "ve": "International Conference on Advances in Thermal Systems, Materials and Design Engineering, VJTI Mumbai, December 21–22, 2017", "tg": "viv"},
  {"t": "C", "y": 2017, "au": "Kumar, P., Sourav, K., Kumar, D. and Sen, S.", "ti": "Wake-Induced Vibrations of Tandem Circular Cylinders of Different Diameters", "ve": "International Conference on Advances in Thermal Systems, Materials and Design Engineering, VJTI Mumbai, December 21–22, 2017", "tg": "viv"},
  {"t": "C", "y": 2017, "au": "Sinha, J., Sourav, K., Kumar, D. and Sen, S.", "ti": "Study on Wake-Induced-Vibrations of Tandem Circular Cylinders at Low Reynolds Numbers", "ve": "International Conference on Advances in Thermal Systems, Materials and Design Engineering, VJTI Mumbai, December 21–22, 2017", "tg": "viv"},
  {"t": "C", "y": 2017, "au": "Sourav, K., Kumar, D. and Sen, S.", "ti": "On drag of an inclined square cylinder with variable base point", "ve": "24th National & 2nd International ISHMT–ASTFE Heat and Mass Transfer Conference, BITS Pilani Hyderabad, December 27–30, 2017", "tg": "wake"},
  {"t": "C", "y": 2016, "au": "Sourav, K. and Sen, S.", "ti": "Free vibrations of an inclined square cylinder", "ve": "6th International & 43rd National FMFP Conference, MNNIT Allahabad, December 15–17, 2016", "tg": "viv"},
  {"t": "C", "y": 2016, "au": "Sharma, S., Sourav, K., Biswakarma, R. K. and Sen, S.", "ti": "Effect of damping on vortex-induced vibrations of a square cylinder at low Reynolds numbers", "ve": "International Conference on Advances in Dynamics, Vibration and Control, NIT Durgapur, February 25–27, 2016", "tg": "viv"},
  {"t": "C", "y": 2015, "au": "Yadav, P. K., Sourav, K. and Sen, S.", "ti": "Flow past a square cylinder at 45° incidence", "ve": "60th Congress of ISTAM, MNIT Jaipur, December 16–19, 2015", "tg": "wake"},
  {"t": "C", "y": 2015, "au": "Sultana, N., Sourav, K. and Saxena, V. K.", "ti": "Studies on Briquetting of noncaking coal fines", "ve": "International Conference of Mineral Processing Technology, Andhra University and IIME, Visakhapatnam, March 12–14, 2015", "tg": "other"}
];

const NEWS = [
  ["Dec 2026", "Invited talk at IIT (ISM) Dhanbad: “How Flexible Bodies Interact with Vortices”, hosted by Prof. Subhankar Sen on 11 December."],
  ["Dec 2026", "Virtual Labs for Mechanical Engineering is online: 238 free browser experiments across 17 subjects.", "https://krsourav678.github.io/virtual-labs-me/", "Open the labs"],
  ["2026", "New paper on damping-controlled lock-in of tandem diamond cylinders in Ocean Engineering.", "https://doi.org/10.1016/j.oceaneng.2026.126761", "Read the paper"],
  ["2026", "New paper on triangular vortex generators and heat transfer in confined air flows in Physics of Fluids.", "https://doi.org/10.1063/5.0338907", "Read the paper"],
  ["2026", "New paper on transverse cell spacing in air-cooled battery packs in Thermal Science and Engineering Progress.", "https://doi.org/10.1016/j.tsep.2026.104803", "Read the paper"]
];

// Google Scholar figures, read on the date shown
const SCHOLAR = { date: "25 Dec 2026", all: [460, 12, 15], since: [420, 12, 15], years: [[2017, 2], [2018, 3], [2019, 5], [2020, 29], [2021, 32], [2022, 55], [2023, 77], [2024, 96], [2025, 74], [2026, 82]] };

const TOPICS = { viv: "Vortex-induced vibration", wake: "Bluff-body wakes", flex: "Flexible structures", bio: "Swimming and flight", recon: "Flow reconstruction", btms: "Battery cooling", other: "Other" };

// img: a looping picture img/<name>.webp, with img/<name>.jpg for visitors who prefer no motion
const THEMES = [
  { id: "viv", img: "theme-viv", alt: "Two spring-mounted cylinders in tandem vibrating as they shed vortices", t: "Vortex-induced vibration and galloping",
    s: "When a wake shakes the body that made it.",
    p: "Vortices shed by a cylinder push back on it, and under the right conditions the two lock together. We study lock-in, galloping and new response branches for circular, square, diamond, elliptic and triangular cylinders, alone and in tandem, along with wake modes under forced oscillation. Recent work asks how random fluctuations in the incoming flow change that response." },
  { id: "bio", img: "theme-bio", alt: "A swimming fish and a flapping foil shedding vortices", t: "Swimming and flapping flight",
    s: "How fish and insects use the vortices they shed.",
    p: "We study fish-like and undulatory propulsion at low Reynolds number, the interaction between a swimmer’s head and tail in water-tunnel experiments, and flapping wings inspired by flies. A related strand looks at the dynamics and stability of bio-inspired underwater robots." },
  { id: "flex", img: "theme-flex", alt: "A flexible plate waving behind a circular cylinder", t: "Flexible structures",
    s: "Bodies that bend with the flow.",
    p: "Flexible plates and tails behind bluff bodies can settle into more than one stable motion. We examine bistability, vortex shedding and large deformation in channels, and are moving towards fully flexible systems in two and three dimensions." },
  { id: "recon", img: "theme-recon", alt: "Pressure sensors on a cylinder, and the wake reconstructed from them", t: "Flow reconstruction from sparse data",
    s: "Seeing the whole flow from a few sensors.",
    p: "A body in a flow feels only the pressure on its own surface. Using dynamic mode decomposition and Koopman operators, we reconstruct the surrounding flow field from those local measurements, a step towards underwater robots that sense their environment the way fish do." },
  { id: "wake", img: "theme-wake", alt: "Vortex street behind an inclined square cylinder", t: "Bluff-body wakes and drag reduction",
    s: "Where the flow separates, and how to control it.",
    p: "Small changes in corner shape, incidence or spacing can reorganise a wake. We map separation and vortex formation around square, diamond and tandem bodies, and look for passive ways to control the flow and reduce drag." },
  { id: "btms", img: "theme-btms", alt: "Air streaming through a staggered battery pack and warming from blue to orange", t: "Battery thermal management",
    s: "Fluid mechanics that keeps lithium-ion packs cool.",
    p: "We apply the same tools to air-cooled and phase-change-material cooling of lithium-ion battery packs, combining CFD with optimisation to improve heat transfer through cell spacing and flow-turning elements." }
];

// [title, Google Drive id, image, group]
const VIDS = [
  ["Vortex shedding from a pitching airfoil", "1fjI3IvXVxKixyVmXuzZ3Dabv5u3r8VjY", "dye", "Water tunnel"],
  ["Flexible plate attached to a circular cylinder", "1w4UlUjYt2gMl9JJF0OqYBN4yzfu97BM3", "plate", "Simulation"],
  ["Forced oscillations of tandem cylinders", "1fg9jePZXJYTRIaSuQ72lWuHjZZaTu78-", "tandem", "Simulation"],
  ["Wake-induced oscillations of a circular cylinder", "1CTMsVTvNVuxGULDFSHYEzAw_d9huL5sp", "wake-induced", "Simulation"],
  ["Vortex-induced vibrations of an equilateral triangular prism", "127UcYdmQON2PRQLUd_zE4koANbpmqHVe", "prism", "Simulation"],
  ["Beating in the vibration of a triangular prism", "1p1-Qk0Q0pu4mPotUa1IZLiUogUbRGTBe", "beating", "Simulation"],
  ["Reconstructed pressure field, wake-induced vibration", "1rrySvpYZH2CfWd16uiboCDZljNif1258", "reconstruction-pressure", "Flow reconstruction"],
  ["Reconstructed velocity field, forced oscillation", "1jFgeK4WTEAB6MTDizrpkz_pqZ7QO6mJ-", "reconstruction-velocity", "Flow reconstruction"],
  ["Swimmer with a flexible tail", "1Nf3PK-3JNjzCMOwysUBFDvyxzRnyzNds", "tail-flexible", "Water tunnel"],
  ["Swimmer with a rigid tail", "1EDPDLhWcr_26smQmlo8KaXJdnlsKslO3", "tail-rigid", "Water tunnel"],
  ["Head only, no tail", "1_YNRkYfaAlLve4BSj6nQoHd6XMh8LpKn", "head-only", "Water tunnel"],
  ["Tail only, no head", "1J8RV4sKBa66e0kLIJP3XHxoxD5TYFFvf", "tail-only", "Water tunnel"]
];

const SUBJ = [["Heat Transfer","heat-transfer"],["Fluid Mechanics","fluid-mechanics"],["Thermodynamics","thermodynamics"],["Machines & Mechanisms","machines-mechanisms"],["Mechanics for Engineers","mechanics-for-engineers"],["Strength of Materials","strength-of-materials"],["Operations Research","operations-research"],["Metrology","metrology"],["Material Science","material-science"],["Manufacturing","manufacturing"],["Control & Mechatronics","control-mechatronics"],["Renewable Energy","renewable-energy"],["Refrigeration & AC","refrigeration-ac"],["Turbomachinery","turbomachinery"],["Automobile","automobile"],["Numerical Methods & FEA","numerical-fea"],["Robotic System Design","robotic-system-design"]];

const PPL = [
  ["Prof. Subhankar Sen", "IIT (ISM) Dhanbad"],
  ["Prof. Sunetra Sarkar", "IIT Madras"],
  ["Prof. Phanindra Tallapragada", "Clemson University, USA"],
  ["Dr. Deepak Kumar", "Dr. Vishwanath Karad MIT World Peace University"],
  ["Dr. Prashant Rawat", "IIT Madras"],
  ["Dr. Dipanjan Majumdar", "Imperial College London, UK"],
  ["Dr. Chhote Lal Shah", "University of Illinois Urbana-Champaign, USA"]
];
