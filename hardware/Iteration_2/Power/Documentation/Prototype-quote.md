# SKYNET Power B.1 prototype assembly estimate

**Cuprio estimates $283.39 for five fabricated boards with two assembled.** The assembler catalog covers all 69 fitted references. Every one of the 40 purchasing lines has stock for Cuprio’s quoted purchase quantity, including overage. The price and inventory snapshot comes from 31 December 2026 at 04:31 UTC on the Power B1 prototype quote branch.

| Lot cost | USD |
| --- | ---: |
| Five bare boards | 49.84 |
| Standard assembly of two boards, including stencil, feeder setup and the quoted manual soldering | 100.41 |
| Components for two assemblies, including purchase minimums | 133.14 |
| **Total** | **283.39** |
| **Per assembled prototype, allocating the complete lot** | **141.70** |

The quote assumes a four-layer, 1.6 mm board with 2 oz outer and 1 oz inner copper, ENIG and top-side population. The purchasing quantities total 435 pieces for 138 placements. Cuprio priced each line from the assembler’s catalog. The factory sets the final price for via filling and capping, shipping, taxes and duties. Inventory can change before checkout. [Live Cuprio board](https://cuprio.dev/app/connect/0f0507cf-1033-4ae5-b9b9-243bfa704964) · [Cuprio estimate snapshot](../Verification/Cuprio-estimate.json) · [Two-board procurement BOM](../BOM/Two-board-procurement.csv)

## How the five shortages were cleared

The earlier purchasing estimate used distributor stock for R15, R19, R22 and the two Würth headers. Cuprio checked the assembler’s own inventory and continued to report shortages at those positions. The following four catalog lines cover all five positions.

| References | Stocked selection | JLC code | Fit on two | Quoted purchase | Available | Line USD |
| --- | --- | --- | ---: | ---: | ---: | ---: |
| R15 | NCT LRBM25GFER0012S | C5121032 | 2 | 6 | 3,714 | 0.31 |
| R19 | Yageo RT0805BRD072K23L | C865369 | 2 | 6 | 2,890 | 0.26 |
| R22 | Yageo RT0603BRE0739K7L | C861872 | 2 | 20 | 3,207 | 0.58 |
| J11, J12 | Phoenix Contact 1731721, GMKDS 3/ 2-7,62 | C5183940 | 4 | 4 | 91 | 2.87 |

**R15** retains the 1.2 mΩ nominal resistance and 1% tolerance in a 3 W shunt. Its large-electrode NCT land pattern calls for 3.1 × 4.0 mm lands with a 1.3 mm gap. The ideal dissipation at 20 A is 0.48 W. Board temperature and measured current-scale accuracy still require bench results. [NCT specification, section 15](https://atta.szlcsc.com/upload/public/pdf/source/20220802/2693C2EE618FE3489E564C832611E315.pdf#page=13)

**R19 and R22** retain the 2.23 kΩ and 39.7 kΩ nominal settings. R19 uses an 0805 footprint with 0.1% tolerance. R22 uses a 0603 footprint with 0.1% tolerance. ECR-001 retains the 60 mV/A nominal current scale and the 24.98 A overcurrent and 35.02 A short-circuit settings. The existing iteration-two firmware scaling applies. [R19 listing](https://jlcpcb.com/partdetail/C865369) · [R22 listing](https://jlcpcb.com/partdetail/C861872)

**J11 and J12** use fixed screw terminals with one solder pin per pole, 7.62 mm pitch and 1.30 mm finished holes. The installed height is 18 mm. The harness conductors terminate directly in the board terminals and disconnect with a screwdriver. The two-board build uses four terminal blocks. J11 pin 1 carries VBAT_LOAD. J12 pin 1 returns the switched positive actuator feed. Pin 2 of each is NC. Phoenix Contact lists 24 A nominal at its nominal 2.5 mm² conductor size. Check the intended harness termination and contact temperature rise at 20 A. [Phoenix Contact product and drawing](https://www.phoenixcontact.com/us/products/1731721)

## Other power parts

U1 and U2 use the adjustable spread-spectrum TPSM63603SRDHR, C5219328. Cuprio priced four at $62.46 with 22 available. The last sourcing check found zero stock of the original TPSM63603RDHR at the checked listings. At bring-up, verify startup, ripple, load-step response and ADC noise on both rails. Q1 and Q2 retain the CSD18540Q5B, C86513. Cuprio priced four at $11.89 with 32 available. [TI regulator device comparison](https://www.ti.com/lit/ds/symlink/tpsm63603.pdf) · [MOSFET listing](https://jlcpcb.com/partdetail/C86513)

F1 remains the Keystone 3568, C5249699. Two empty holders cost $3.34. Select the removable fuse before battery testing using the actual pack fault capability, BMS response, harness ampacity and coordination with the branch fuses. [Keystone holder specifications](https://www.keyelco.com/product.cfm/product_id/306)

## Checkout and prototype acceptance

1. Use the matching native B.1 Gerbers, separate PTH and NPTH drills, BOM and CPL from the RFQ archive. J11 moved 0.60 mm toward the board edge to clear Q2. The nominal J11 housing-to-edge margin is 0.10 mm. Check panel and enclosure clearance with the 18 mm housing and outward wire entry. Confirm the four-layer stack, Q1/Q2 and U1/U2 orientation, through-hole assembly and J11/J12 pin 1 in the vendor preview. The quote covers 55 SMD and 14 through-hole positions per board.
2. Select Epoxy-filled & Capped (POFV) at JLCPCB. Have the fabricator price or acknowledge the 16 plated vias that require resin filling, planarization and copper capping. The fabrication schedule identifies the off-center vias as well as the centered ones. Confirm clearances and annular rings at the requested copper weights before releasing the order. [Fabrication notes](../Manufacturing/Fabrication-notes.txt) · [Via schedule](../BOM/Via-in-pad.csv)
3. After assembly, measure Q2 turn-off, hot-fault behavior, threshold accuracy and steady-state 20 A heating. Cuprio flagged the Q2 gate’s missing passive bias path. ECR-001 stays open for bench acceptance. [Prototype checks](../Verification/Prototype-checks.txt) · [Bench plan](../Verification/Bench-plan.pdf)
