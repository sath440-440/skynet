SKYNET Main MCU A1 | KiCad 10 | Engineering review only
88 x 72 mm, 2 mm corner radius. Four M2 holes on an 80 x 64 mm pattern.
Top signal / GND / 3.3 V / bottom signal. 0.16 mm traces, 0.20 mm clearance,
0.60 mm through vias with 0.30 mm drill. Confirm fabrication stack and rules.

Do not order from the review CAM or original BOM. The source schematic had no
footprints assigned. This layout preserves the logical pin numbering and adds
provisional land patterns. Use BOM_review.csv and Harness.csv together.
J3-J10, J12-J14 and J16-J20 use 1 mm JST SH horizontal footprints. Many
source connectors use 1.25 mm pitch. Select matching plugs at this end or
revise and reroute those footprints. J15 uses horizontal GH. J11 uses vertical
GH. J1 uses vertical PH instead of the listed PA. Check polarity before power.
J2 is a generic 1.27 mm SWD header. Confirm orientation, retention features and
keying with the probe. Check SW1 and all device packages before procurement.
Models in models/ are simplified visual representations, not fit references.

Check cable bend room, M2 head clearance and bracket against chassis CAD.
Confirm the 3.3 V loads, supply entry width and via capacity including remote
sensors. Verify off-state isolation, E-stop feedback polarity, SWD programming
and signal quality on actual harnesses. ERC/DRC only check configured rules.
