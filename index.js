// Phone Number Formatter
// Given a string of eleven digits, return the string as a phone number in this format: "+D (DDD) DDD-DDDD".

function formatNumber(number) {
  return `+${number[0]} (${number[1]}${number[2]}${number[3]}) ${number[4]}${number[5]}${number[6]}-${number[7]}${number[8]}${number[9]}${number[10]}`;
}
