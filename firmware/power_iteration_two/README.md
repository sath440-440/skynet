# Power B.1 battery-current conversion

Build power_current.c with the MSPM0G3507 application and include power_current.h. Feed it the 12-bit ADC result from the current channel, the calibrated zero-current code and the actual ADC reference in volts. Read the output only when the function returns true. Positive current means battery discharge. Rail codes are valid numerical inputs and can indicate clipping. Check for saturation separately in the application.

This module applies to INA240A2DR with 1.2 mΩ. The B.0 configuration uses 0.040 V/A. Using this module with B.0 understates current by one third. Bind the population to the firmware build or board profile before loading a controller. The repository contains no application entry point at this baseline.

For the host test, compile power_current.c as a freestanding WebAssembly module exporting skynet_power_current_a and linear memory. Run node test_current.cjs MODULE.wasm. The test executes the C implementation for all 4096 codes at two reference/zero pairs and checks rejected inputs. The embedded compile uses TI Arm Clang 4.0.4 with -mcpu=cortex-m0plus -mthumb -std=c11 -Wall -Wextra -Werror. Physical ADC behavior, calibration and ECR acceptance are covered by the hardware bench plan.
