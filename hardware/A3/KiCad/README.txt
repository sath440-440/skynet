SKYNET | Preliminary schematic review | Revision A.3
Open the .kicad_pro in each folder with KiCad 9 and open the schematic editor.
Keep each project's files together. Power and Main_MCU have four sheets each.
Use the project symbol library Sky.kicad_sym and the supplied sym-lib-table.
The eight PDFs contain 14 sheets including the separate PGA460 project. CSVs cover the original seven boards. The two ambient board uploads contained the same board.

Sources and verification
The six PCB archives lacked .kicad_sch files. The six drawings were rebuilt from PCB pad nets, component data and schematic PDFs. The exported KiCad netlists matched 397 numbered pad assignments including NC and mechanical pins. This checks logical assignments only. It says nothing about routed copper.
Main_MCU uses the schematic PDF, BOM and supplied MSPM0G3507 pin table. Its 282 pin entries were checked against the reconstruction only. Review the PDF-derived TMUX1511 channels, resistor assignments, connector polarity, LED and switch pin numbering against the original editor netlist before approval. BUMPER_RAW, LED_PWR, LED_ACT and LED_FAULT are descriptive names for previously unlabeled connections.
Power CSV matched 74 reference designators and MPNs. F1 represents the holder. Fuse selection remains provisional.
Parts.csv gives the displayed value and source part identifier for each component. Test pads and mounting holes are board features.
PinMap.csv lists pad assignments by board. Blank nets mean unused. The same signal name across two projects requires a harness.

Review scope
The custom symbols use passive device pins. Supply entry pins and the regulated 3.3 V output are marked as supply sources for the rail symbols. ERC cannot check signal direction, driver conflicts or missing supply drivers with these symbols. The supplied reports are structural checks only.
Source footprint names are retained in the Source footprint field for reference. The active Footprint field is unassigned. No PCB files are included or modified. Do not update an existing PCB from these projects.
MCU J11 uses nine pins. Arm J1 uses eight. Map 1 through 8 in order and review the unused ARM_ALERT on J11.9. Check the actual mating connectors throughout before building harnesses.
Verify E-stop status polarity, powered-off interfaces and reset behavior. Review optical I2C biasing and verify the wheel sensor NC pin tied to ground in the supplied design. The ambient export uses HDC2010YPAR and OPT3004DTSR.
Power J11 and J12 require the external contactor. Validate protection, regeneration and thermal limits independently. These are schematic review files only.
