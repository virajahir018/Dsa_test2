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
console.log(TopperFinder([21, 5, 8, 20, 23]))