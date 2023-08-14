export function currentTime(timestampInMillis) {
  const currentDate = new Date();
  const postDate = new Date(timestampInMillis);
  const timeDifferenceInSeconds = Math.floor((currentDate - postDate) / 1000);
  const timeUnits = [
    { unit: "سال", duration: 31536000 },
    { unit: "هەیڤ", duration: 2592000 },
    { unit: "روژ", duration: 86400 },
    { unit: "دەمژمێر", duration: 3600 },
    { unit: "خولەک", duration: 60 },
  ];

  for (let i = 0; i < timeUnits.length; i++) {
    const { unit, duration } = timeUnits[i];
    const difference = Math.floor(timeDifferenceInSeconds / duration);

    if (difference >= 1) {
      return `بەری ${difference}  ${difference > 1 ? unit + "ا" : unit + ""}`;
    }
  }

  return "هەر نوکە";
}
