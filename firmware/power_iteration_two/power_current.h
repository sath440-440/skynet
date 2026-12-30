#ifndef SKYNET_POWER_CURRENT_ITER_TWO_H
#define SKYNET_POWER_CURRENT_ITER_TWO_H
#include <stdint.h>
#include <stdbool.h>
/* B.1 population only. Calibrate zero_code with the same ADC reference.
 * Returns signed battery amperes, positive for discharge. Invalid arguments
 * return false and leave the output unchanged. */
bool skynet_power_current_a(uint16_t code, float zero_code, float reference_v, float *amps);
#endif
