#include "power_current.h"

bool skynet_power_current_a(uint16_t code, float zero_code, float reference_v, float *amps)
{
    const float sensitivity_v_per_a = 0.060f;
    if (!amps || code >= 4096u || !(zero_code >= 0 && zero_code <= 4095)
        || !(reference_v > 0 && reference_v <= 3.6f)) {
        return false;
    }
    *amps = ((float)code - zero_code) * reference_v / (4096.0f * sensitivity_v_per_a);
    return true;
}
