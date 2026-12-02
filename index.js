// Nomor 1
const we = {
  are: {
    the: {
      best: "Koda"
    }
  }
}

console.log(we.are.the.best)

// Nomor 2
const hello = {
  world: "Hello World"
}

console.log(hello.world)

// Nomor 3
const obj = {
  str: [null, null, null, [
    null, [
      null, null, {
        man: [{
          tech: {
            academy: "Tech Academy"
          }
        }]
      }
    ]
  ]]
}

console.log(obj.str[3][1][2].man[0].tech.academy);

// Nomor 4
const my = [
  {
    favourite: [null, null, null, {
      fruit: {
        is: "Apple"
      }
    }]
  }
]

console.log(my[0].favourite[3].fruit.is);

// Nomor 5
const num = {
  first: [ null, 30],
  second: [ null, null, 2]
}

console.log(num.first[1] + num.second[2]);
