let [a, b, c] = [5, 6, 7]

let temp = c
c = b
b = a
a = temp


// a = 7, b = 5, c = 6
console.log(a)
console.log(b)
console.log(c)