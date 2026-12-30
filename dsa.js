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
console.log(" 1 : ")
console.log(RemovetheTwins([1, 1, 2, 2, 3, 4, 5]));


function TopperFinder(arr) {
    let s = 0
    let l = 0;

    for (const n of arr) {
        if (n > l) {
            s = l;
            l = n;
        } else if (n < l && n > s) {
            s = n;
        }
    }
    return s;
}
console.log("2 : ")
console.log(TopperFinder([21, 5, 8, 20, 23]))



function SortSquad(arr) {
    for (let i = 0; i < arr.length; i++) {

        for (let j = 0; j < arr.length - 1; j++) {
            if (arr[j] > arr[j + 1]) {

                let temp = arr[j];
                arr[j] = arr[j + 1];
                arr[j + 1] = temp;
            }
        }
    }

    return arr
}
console.log("3 : ")
console.log(SortSquad([5, 3, 8, 2, 1]))

console.log("4 : ")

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

function MagicSorter(arr) {
    let e = [];
    let o = [];

    for (let i = 0; i < arr.length; i++) {
        if (arr[i] % 2 === 0) {
            e.push(arr[i]);
        } else {
            o.push(arr[i])
        }
    }

    for (let i = 0; i < e.length; i++) {

        for (let j = 0; j < e.length - 1; j++) {

            if (e[j] > e[j + 1]) {

                let c = e[j];
                e[j] = e[j + 1];
                e[j + 1] = c;
            }
        }

    }

    for (let i = 0; i < o.length; i++) {

        for (let j = 0; j < o.length - 1; j++) {

            if (o[j] < o[j + 1]) {

                let c = o[j];
                o[j] = o[j + 1];
                o[j + 1] = c;
            }
        }

    }

    let result = [...e, ...o];

    return result;
}
console.log("5 : ")

console.log(MagicSorter([5, 2, 8, 7, 3, 4, 1, 6]));