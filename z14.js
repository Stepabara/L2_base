function isCircleSorted( arr ){
  // ...
  if (arr.length <= 1) {
    return true;
  }

  let falses = 0;
  for (let i = 0; i < arr.length - 1; i++) {
    if (arr[i] > arr[i + 1]) {
      falses++;
    }
  }

  if (falses === 0) {
    return true; 
  } else if (falses === 1) {
    return arr[arr.length - 1] <= arr[0];
  } else {
    return false; 
  }
}
