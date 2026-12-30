export default function budget(left, action) {
  if (action.type === "buy" && left >= 2) return left - 2;
  if (action.type === "cancel" && left < 6) return left + 2;
  if (action.type === "reset" && left < 6) return 6;
  return left;
}
