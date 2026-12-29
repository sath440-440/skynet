SKYNET Power A1 | KiCad 10 | Engineering review only
The source is the five-sheet A4 Power schematic. Original net assignments are retained.
The schematic MPN field may hold a description or a value. Do not order from this list.

J1 XT60 pin 2 positive, pin 1 negative. Pins 3 and 4 are mechanical tabs.
F1 feeds Q1, then R15, Q2 and VBAT_LOAD. J11 pin 1 feeds the external normally
open DC contactor. J12 pin 1 is its switched return. Both terminal pin 2 positions
are unused. J5-J9 receive separately fused actuator power. J10, J2 and J3 are
upstream of the contactor. The hardware stop loop is external.
The master fuse element must be selected separately.

Release holds
* Check physical pin 1, retention holes and mating against drawings. F1 uses a
  Keystone 3568 footprint in place of 178.6764.0001. J11/J12 use Wuerth 7.62 mm
  patterns instead of the listed MAX terminals. J5-J9 assume a single locating peg
  (5569-02A2). J2/J3 are provisional PH patterns. Verify rail current and harness
  ratings, especially for these two connectors. Review polarity at both cable ends.
* Review DGX19, RDH30 and Q5B custom lands and paste against the TI package
  drawings. Q5B uses segmented drain lands and RDH30 uses simplified corners.
  The 0.20 mm drills under U1/U2 require a filled, planar capped via process.
  Confirm fabricator stack, stencil, etch and annular ring limits before quoting.
* Outer power pours, two internal GND planes. Signal width 0.16 mm, default
  clearance 0.16 mm. Actual copper weights and via plating are unqualified.
  Analyze and test 20 A drop and heating including fuse, terminals, shunt,
  source land constrictions, returns and via arrays. Check Kelvin error at R15.
  Check startup, output stability, fault interruption, fuse coordination,
  battery range, reverse polarity, TVS energy and motor regeneration.
  No claim of 20 A capability or emergency-stop certification.
* Use CAM_review for inspection only. Models are approximate. Test mounting
  against the chassis and screw heads with the actual harness installed.

Package references
https://www.ti.com/lit/ds/symlink/tpsm63603.pdf
https://www.ti.com/lit/ds/symlink/tps4811-q1.pdf
https://www.ti.com/lit/ds/symlink/csd18540q5b.pdf
