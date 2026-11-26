// function thank(name){
//     console("Dear" + name + "thamkyou");
// } 
// thank("Bukar");
// console.log()

// function area (w, h){
//     console.log(w, h);

// } 
// const total = area(4, 5) + area(2, 3);
// console.log(total);

// function addprint(a, b){ console.log(a + b); }
// function add(a, b){

// }

// function showTotal(n){console.log("Total: " + n);}
// function double(n){return n * 2}
// showTotal(double(21));


function min(a, b){ console.log(0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 20)
    return a < b ? a : b;
}

function isEven(n){
    return n % 2 === 0;
}
isEven(4);

function areaOfRectangle(width, height){
    return width * height;
}
console.log(areaOfRectangle(4, 5));

function add(a, b){
    return a + b;
}
const add2 = function(a, b){
    return a + b;
};
const add3 = (a, b) => a + b;
console.log(add (2, 5), add2(10, 5), add3("cat"));