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
console.log(MagicSorter([5, 2, 8, 7, 3, 4, 1, 6]));