# SKYNET Power B.1 · two-board prototype estimate

**Ready for prototype fabrication review.** Cuprio estimated **$284.48** for five bare boards and assembly of two. Five fitted references have zero assembler stock. Replacing their allowances with distributor pricing gives **$288.20** for the board lot, or **$293.20** including four cable plugs. The assembler still needs to accept the external parts, soldering process and via treatment and issue a firm price.

## Cost basis

Cuprio checked prices on 31 December 2026 UTC for revision 14 of the “Power B1 prototype quote” branch. The estimate uses JLCPCB Standard, top-side population, four layers, 1.6 mm thickness, ENIG and 2 oz outer / 1 oz inner copper. The native B.1 CAM files govern fabrication. The Cuprio branch descends from the imported A.4 review board and supplies the matching parts estimate.

| Item | USD for the lot |
| --- | ---: |
| Five bare boards | 49.84 |
| Assembly of two boards, including stencil, loading and quoted hand soldering | 100.41 |
| Components at Cuprio's quoted prices | 134.23 |
| **Cuprio estimate** | **284.48** |
| Remove the allowance for five unavailable reference lines | −5.12 |
| Add externally sourced headers and resistors | 8.84 |
| **Working board budget** | **288.20** |
| Four cable plugs, separate from assembly | 5.00 |
| **Working budget including the plugs** | **293.20** |

Individual Cuprio lines round to cents. The calculation uses the returned lot total. Shipping, tax, duty, extra consignment pieces or charges, selective wave soldering and any premium for planar filled/capped vias require vendor pricing. Stock is a snapshot and has not been reserved.

## What to source

| Fitted references | Selection and order quantity for this estimate | Availability and treatment |
| --- | --- | --- |
| U1, U2 | TI TPSM63603SRDHR, JLC C5219328, four | Exact TPSM63603RDHR showed zero at the checked LCSC and DigiKey listings. The native BOM uses the adjustable spread-spectrum variant in the same RDH package. Cuprio priced four at $62.46. If authorized stock of four exact originals becomes available before release, return both references to the original part in the BOM and ECAD together. |
| Q1, Q2 | TI CSD18540Q5B, JLC C86513, four | Cuprio showed 30 available and priced four at $11.89. |
| F1 | Keystone 3568, JLC C5249699, two | $3.34 included. Fit the 30 A MINI holder empty. The native footprint has four 1.78 mm plated holes on a 9.92 × 3.40 mm grid. Each blade contact uses two holes. |
| J11, J12 | Würth 691311400102, DigiKey 732-2823-ND, four at $0.42 | $1.68 external. Native lands are the named Würth footprint, two 1.60 mm plated holes at 7.62 mm pitch. Use the manufacturer's wave process. Pin 1 of J11 carries VBAT_LOAD and pin 1 of J12 returns the switched positive actuator feed. Pin 2 of each is NC. |
| Cable side | Würth 691351400002, DigiKey 732-2811-ND, four at $1.25 | $5.00 separate. Verify keyed orientation, harness termination and temperature rise at the intended current. The header rating is 20 A, equal to the board target. |
| R15 | Vishay WSLP25121L200FEA, Mouser 71-WSLP25121L200FEA, two at $1.56 | $3.12 external. Retains the 1.2 mΩ shunt and its dedicated land pattern. |
| R19 | KOA RN73H1JTTD2231A05, DigiKey 2019-RN73H1JTTD2231A05CT-ND, two at $1.37 | $2.74 external. 2.23 kΩ, 0.05%, 0603. |
| R22 | Vishay TNPW060339K7BEEA, DigiKey 541-TNPW060339K7BEEACT-ND, five at $0.26 | $1.30 external. Two fitted, five budgeted to match the quote allowance. |

The procurement CSV covers all 69 fitted references per board, including every previously unpriced passive. The CPL contains 69 top-side placements, of which 14 are through-hole. The nine copper test pads and four mounting holes require no purchased parts. Manufacturer orientation review in the assembly preview remains necessary, especially for J1, J11/J12, Q1/Q2, U1/U2 and U5.

## Conditions for a prototype order

1. Obtain assembler acceptance of external R15/R19/R22 and J11/J12, its required extra quantity, packing and installation price. The two Würth headers need wave soldering. Cuprio's generic hand-solder allowance does not establish process acceptance.
2. Obtain fab DFM and a price for the quoted copper weights, annular rings, clearances and 16 resin-filled, planarized, copper-capped vias listed in the fabrication schedule. These include off-center sites. Native KiCad marks each for fill and cap. Standard tenting leaves the pad surface unsuitable. Cuprio's JLCPCB preset also flags 0.8 mm silkscreen; inspect the legend preview. Its PCBWay preset rejects a 0.125 mm annular ring against its 0.15 mm rule; that alternate factory requires its own review.
3. Confirm the spread-spectrum selection and the vendor placement preview before authorizing the build. Use the five-sheet native B.1 project and its matching RFQ archive. The four cable plugs are loose harness parts.

## Physical acceptance after assembly

The removable F1 element is intentionally deferred. Littelfuse 0297030.WXNV is a mechanically compatible 297-series 30 A candidate (approximately $0.22 for two, excluded). Approve the element against pack/BMS prospective short current, wire and connector protection, branch fuses and time-current coordination before battery testing. The holder can be assembled empty.

Cuprio reported 203 of 203 routed connections, a Q2 gate-bias error and a Q1 bias advisory. It also flagged two acute routing bends. Native KiCad passed ERC and DRC with schematic parity under the project rules. The 248 pin assignments and the copper geometry match the previous B.1. Gate discharge changes and thermal redesign remain pending. Use the existing bench plan for Q2 turn-off, hot faults, 20 A temperature rise and protection thresholds. Check both regulator rails for startup, load-step response, ripple and ADC noise with the fitted S parts. Confirm effective MLCC capacitance under bias and C29 timing tolerance before protection sign-off.

ECR-001 retains 60 mV/A, nominal 24.98 A overcurrent and 35.02 A short-circuit thresholds. No firmware scaling change is required for this sourcing revision.

## References

- [Keystone 3568 specifications](https://www.keyelco.com/product.cfm/product_id/306) and [mounting drawing in the Keystone catalog](https://www.keystone-europe.com/wp-content/uploads/2025/08/fuse-clips-contacts-holders.pdf#page=4).
- [Würth PCB header](https://www.we-online.com/components/products/datasheet/691311400102.pdf) and [cable plug](https://www.we-online.com/components/products/datasheet/691351400002.pdf).
- [TI regulator comparison and RDH pin functions](https://www.ti.com/lit/ds/symlink/tpsm63603.pdf), [exact regulator distributor listing](https://www.digikey.com/en/products/detail/texas-instruments/TPSM63603RDHR/15853817) and [JLC prototype variant](https://jlcpcb.com/partdetail/C5219328).
- [Cuprio board](https://cuprio.dev/app/connect/0f0507cf-1033-4ae5-b9b9-243bfa704964). See Verification/Cuprio-estimate.json for the full returned quote and BOM/Two-board-procurement.csv for the selected source of each fitted item.
