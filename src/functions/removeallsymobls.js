export function removeAllSymbols(inputString) {
  try {
    inputString = String(inputString);
    const cleanedString = inputString.replace(/[^a-zA-Z0-9]/g, "");
    return cleanedString.toLowerCase();
  } catch (error) {}
}
