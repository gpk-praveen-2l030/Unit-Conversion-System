def unit_conversion(value, from_unit, to_unit):

    conversion = {
        "km": 1000,
        "m": 1,
        "cm": 0.01
    }

    if from_unit not in conversion or to_unit not in conversion:
        return "Invalid unit"

    meters = value * conversion[from_unit]

    result = meters / conversion[to_unit]

    return result


print("UNIT CONVERSION SYSTEM")

value = float(input("Enter value: "))

print("Available units: km, m, cm")

from_unit = input("Enter starting unit: ").lower()

to_unit = input("Enter target unit: ").lower()

answer = unit_conversion(value, from_unit, to_unit)

print("Converted Value:", answer)