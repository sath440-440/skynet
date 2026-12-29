# SKYNET hardware

**Engineering review only.** The A.3 schematic baseline and the A.4 layout projects differ electrically. Use the schematic inside each PCB project when inspecting its layout.

## TI follow-ups

| TI follow-up | Status | Documents |
| --- | --- | --- |
| 1. Detailed schematic and pinout documentation | Complete | [Annotated schematics and wiring](Documentation/SKYNET_A3_Connected.pdf) · [Pinout reference](Documentation/SKYNET_A3_Pinout.pdf) |
| 2. Revised INA240 current sensing calculations | Calculations complete | [Calculation sheet](Documentation/SKYNET_INA240_Calculations.pdf) · [ECR-001](Documentation/ECR-001.md) |

## Design files

| Folder | Contents |
| --- | --- |
| [A3/KiCad](A3/KiCad) | Eight schematic projects for the agreed A.3 electrical baseline |
| [A4/Schematics](A4/Schematics) | Fifteen projects in the expanded design, including the chassis and radio harnesses |
| [A4/PCB](A4/PCB) | Thirteen editable layouts with project files, paired schematics, local libraries and available BOMs and checks |
| [Documentation](Documentation) | Working change log, current sensing calculations and board drawings |

Open the relevant .kicad_pro file with its folder intact. The A.3 project set targets KiCad 9 and the PCB review projects use KiCad 10. The arm layout is D1. The other layouts are A1. Board revision codes are separate from schematic set revisions.

## Schematic and connector review

- [A.3 annotated schematic set and pin tables](A3/SKYNET_A3_Connected.pdf)
- [A.3 pin reference](A3/SKYNET_A3_Pinout.pdf) including the wheel harness diagram on reference page 2
- [A.3 original schematic sheets](A3/SKYNET_All_Schematics_A3.pdf)
- [A.4 schematic set](A4/SKYNET_A4_Review_Set.pdf)
- A.4 TI meeting guide in [PDF](A4/SKYNET_TI_Review.pdf) and [Word](A4/SKYNET_TI_Review.docx)
- [Mounting drawings and board reviews](Documentation/SKYNET_Board_Drawings.pdf)
- [Change log](Documentation/SKYNET_Change_Log.txt) and [current sensing proposal](Documentation/ECR-001.md)

## Before ordering

1. Reconcile Power and Main_MCU against the agreed baseline. A.4 adds a TPS48111-Q1 disconnect stage, changes the regulator design and assigns PA2 to lighting. A.3 does not contain these changes.
2. Confirm the servo supply feedback arrangement. ServoPower U2 pad 4 remains open. Check the Optical U1 land pattern against the package drawing and verify the library mismatch.
3. Main J11 pin 9 has no matching arm input. Confirm polling or revise the harness. Verify remote pin assignments, mating plugs and polarity before cable assembly.
4. Review current limits, fault interruption, thermal performance and the external stop circuit. The saved checks are design snapshots. This folder excludes manufacturing outputs.
