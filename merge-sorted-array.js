/**
 * @param {number[]} nums1
 * @param {number} m
 * @param {number[]} nums2
 * @param {number} n
 * @return {void} Do not return anything, modify nums1 in-place instead.
 */
var merge = function (nums1, m, nums2, n) {
  let nums1Index = m - 1;
  let nums2Index = n - 1;
  let mergedIndex = m + n - 1;

  while (nums2Index >= 0) {
    if (nums1Index >= 0 && nums1[nums1Index] > nums2[nums2Index]) {
      nums1[mergedIndex] = nums1[nums1Index];
      nums1Index--;
    } else {
      nums1[mergedIndex] = nums2[nums2Index];
      nums2Index--;
    }

    mergedIndex--;
  }
};

let nums1 = [1, 2, 3, 0, 0, 0];
let nums2 = [2, 5, 6];
merge(nums1, 3, nums2, 3);
console.log(nums1);
