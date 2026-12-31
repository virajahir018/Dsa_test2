function RemovetheTwins(arr) {
    let l = 0;
    let r = 1;

    let n = [];

    while (r < arr.length) {

        if (arr[l] !== arr[r]) {
            n.push(arr[l])
        }

        l++;
        r++;
    }

    n.push(arr[l]);

    return n;
}
console.log(RemovetheTwins([1, 1, 2, 2, 3, 4, 5]));