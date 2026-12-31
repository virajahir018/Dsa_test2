function countNumbers(arr) {

    let p = 0;
    let n = 0;

    for (let i = 0; i < arr.length; i++) {

        if (arr[i] > 0) {
            p++;
        }
        else if (arr[i] < 0) {
            n++;
        }

    }

    console.log("positive : ", p);
    console.log("negatice : ", n);
}
countNumbers([5, -2, 32, -8, 0, 1, -3])