// 1) closure
function counterfunc(){
  let count = 0
  return function inner(){
    count++;
    console.log(count)
  }
} 

const res = counterfunc()

res() // 1
res() // 2
res() // 3

//2) debounce
// function debounce(fn, delay) {
//   let timer; // preserved via closure

//   return function (...args) {
//     clearTimeout(timer);

//     timer = setTimeout(() => {
//       fn.apply(this, args);
//     }, delay);
//   };
// }

// function search(query) {
//   console.log("Searching:", query);
// }

// const debouncedSearch = debounce(search, 500);

// debouncedSearch("r");
// debouncedSearch("re");
// debouncedSearch("rea");
// debouncedSearch("react");



//reverse a string
function reverse(str){
    return str.split("").reverse().join("");
}
console.log(reverse("hello"))

//find duplicate in arrya
function findduplicate(arr){
  const duplicate = new Set();
  const occured = new Set();

  for (let element of arr){
    if(occured.has(element)){
      duplicate.add(element)
    }else{
      occured.add(element)
    }
  }
  return duplicate;
}

console.log(findduplicate([1,2,3,2,4,1]))


//flatten array in recursion way
function flat(arr){
  let array = []
  for(let element of arr){
    if(Array.isArray(element)){
      array = array.concat(flat(element));
    }else{
      array.push(element)
    }
  }
  return array;
}

console.log(flat([[1,[2,[3,4]],5]]))




//count characters in string
function countChar(string){
  const map = new Map();

  for(let char of string){
      map.set(char, (map.get(char) || 0) + 1);
  }

  return map;
}

console.log(countChar("hello world"))


//debounce 
function debounce(fn , delay){
  let timer;
  return function(...args){
    clearTimeout(timer)

    timer = setTimeout(() => {
      fn.apply(this, args)
    }, delay);
  }
}

function search(query){
  console.log("searching", query)
}

const debounceSearch = debounce(search, 500)

debounceSearch("r")
debounceSearch("rea")
debounceSearch("react")
