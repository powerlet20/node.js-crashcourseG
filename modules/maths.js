exports.add = (a, b )=> a + b;
exports.subtract = (a, b) => a - b;
exports.multiply = (a, b) => a * b;
exports.divide = (a, b) => a / b;
exports.square = (x) => x * x;
exports.cube = (x) => x * x * x;
exports.power = (x, y) => Math.pow(x, y);
exports.sqrt = (x) => Math.sqrt(x);

exports.factorial = (n) => {
    if (n === 0 || n === 1) return 1;
    let result = 1; 
    for (let i = 2; i <= n; i++) {
        result *= i;
    }   
    return result;
}
