export const formatNumber = (num) => {
  if (num) {
    let absNum = Math.abs(num);
    const suffixes = ["", "K", "M", "B"];
    let suffixIndex = 0;
    while (absNum >= 1000 && suffixIndex < suffixes.length - 1) {
      absNum /= 1000;
      suffixIndex++;
    }
    const formattedNum =
      absNum < 0 ? absNum.toFixed(1) : absNum.toFixed(1).replace(/\.0$/, "");
    return (num < 0 ? "-" : "") + formattedNum + suffixes[suffixIndex];
  } else {
    return 0;
  }
};
