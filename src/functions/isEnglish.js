export function isEnglishName(name) {
  // Regular expression to match English letters and spaces
  const englishLettersRegex = /^[A-Za-z\s]+$/;

  // Test if the name matches the English letters regex
  return englishLettersRegex.test(name);
}
