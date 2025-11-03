const addToFrontOrBack = (arr, value, isFront) => {
  if (isFront === true) {
     arr.unshift(value)
  } else {
     arr.push(value)
  }
  
};

const reverseString = (str) => {
  let output = str.split("")
output = output.reverse()
output = output.join("")
console.log(str)
return output
};

const newArrayFullOf = (value, numOfValue) => {
  return new Array(numOfValue).fill(value)
};

const insertIntoMiddle = (arr, value) => {
  const middleValue = Math.floor(arr.length / 2)
  arr.splice(middleValue, 0, value)
};

const deleteFromMiddle = (arr) => {
  const middleValue = Math.floor(arr.length / 2)
  arr.splice(middleValue, 1)
};

const isRightIndex = (arr, value, index) => {
  return arr[index] === value
};

const roundAllNumsDown = (arr) => {
  return arr.map(num => Math.floor(num))
};

const getAllYCoordinates = (arr) => {
  return arr.map(coord => coord[1])
};

module.exports = {
  addToFrontOrBack,
  reverseString,
  newArrayFullOf,
  insertIntoMiddle,
  deleteFromMiddle,
  isRightIndex,
  roundAllNumsDown,
  getAllYCoordinates,
};
