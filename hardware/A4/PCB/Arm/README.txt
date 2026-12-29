SKYNET | ARM D1 | Prototype review | KiCad 10.0.8
Open Arm.kicad_pro with standard libraries installed and keep SkyArm.pretty and models in this directory. The board uses simplified local 3D models for visual review only. Top view and angle PNGs are included.

One board per joint. Assumed 32 mm diameter, 1.6 mm four-layer FR4, top components. Front signals / GND / 3.3 V / rear signals with GND fill. Minimum signal width 0.22 mm, via 0.60/0.30 mm. Confirm actual stack and plane clearances with assembler.
Origin at center. M2 drill centers at x +/-12.5 mm, y 0. Two 2.2 mm NPTH. Confirm support spacing, nonmagnetic hardware, magnet alignment, sensing axes, axial gap, magnet strength and clearance across full motion. Package center is a mechanical reference. Check TI die location and calibrate each joint. J1 points down, J2 points up. Each connector center is 11.55 mm from the disk center. Confirm plug, strain relief and bend clearance.

A.4 electrical map preserved. Replaced incompatible 0.50 mm footprint hint with TI DGK0008A 0.65 mm pitch. U1 is rotated 90 degrees, pin 1 at lower left. TI TMAG5170 datasheet page 3 and drawing 4214862/A, example land pattern page 59. https://www.ti.com/lit/ds/symlink/tmag5170.pdf
47 exported pin entries matched A.4. Gerber U1 land centers checked. KiCad DRC including parity and ERC passed. Passive symbols limit ERC. No physical or functional tests performed.

MSP J11 pins 1 through 8 to joint 1 J1 in order. Leave MSP J11.9 unwired. Connect J2 to the next J1 by equal pin numbers. Last J2 stays open. No power through any other cable. J1 and J2 share 1 3.3 V, 2 GND, 3 SCK, 4 MOSI, 5 MISO. J1.6 selects this board. J1.7 feeds J2.6 and J1.8 feeds J2.7. J2.8 is unused. Never reverse IN and OUT. Both hold-down tabs of each connector share an isolated copper link. Check Harness.csv before crimping. Verify selected responses, inactive MISO behavior, power sequencing and SPI waveforms at the far end under motion.
CAM contains one design for review. Verify all nine assembly rotations and MPNs. Placement.csv uses absolute KiCad coordinates with board center at (118,-88) mm. No hardware or cables on BOM.
