export function rateFieldMessage(value: number, high = 20) {
  if (value < 0) return { error: "Enter 0% or more." };
  if (value > high) {
    return { warning: "That’s unusually high. Is it right?" };
  }
  return {};
}

export function percentFieldMessage(value: number, high = 30, label = "This value") {
  if (!Number.isFinite(value)) return { error: `${label} needs a number.` };
  if (value <= -100) return { error: `${label} can’t be -100% or less.` };
  if (value > high) {
    return { warning: "That’s unusually high. Is it right?" };
  }
  return {};
}

