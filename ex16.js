function findMedian(nums1, nums2) {
    let res = [];
    let i = 0, j = 0, k = 0;
    while (i < nums1.length && j < nums2.length) {
        if (nums1[i] < nums2[j]) {
            res[k++] = nums1[i++];
        } else {
            res[k++] = nums2[j++];
        }
    }
    while (i < nums1.length) {
        res[k++] = nums1[i++];
    }
    while (j < nums2.length) {
        res[k++] = nums2[j++];
    }
    let n = res.length;
    let mid = n / 2;
    if (n % 2 === 0) {
        return (res[mid - 1] + res[mid]) / 2;
    }
    return res[mid - 0.5];
}
console.log(findMedian([1, 3], [2]));      
console.log(findMedian([1, 2], [3, 4]));  