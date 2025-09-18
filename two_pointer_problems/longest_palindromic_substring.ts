/**
 * Longest Palindromic Substring - Two Pointer Pattern
 * Author: Your Name
 *
 * Approach:
 * - For each character (and gap between characters), treat it as the center of a palindrome.
 * - Expand outwards using two pointers (left, right) as long as s[left] === s[right].
 * - Track the longest palindrome found.
 *
 * Time Complexity: O(n^2)
 * Space Complexity: O(1)
 *
 * This is a classic two-pointer problem: the pointers expand outwards from a center.
 */
function longestPalindrome(s: string): string {
    if (s.length < 2) return s;

    let start = 0, end = 0;

    function expandAroundCenter(left: number, right: number): void {
        while (left >= 0 && right < s.length && s[left] === s[right]) {
            left--;
            right++;
        }
        if (right - left - 1 > end - start) {
            start = left + 1;
            end = right;
        }
    }

    for (let i = 0; i < s.length; i++) {
        expandAroundCenter(i, i);     // Odd length palindrome
        expandAroundCenter(i, i + 1); // Even length palindrome
    }

    return s.substring(start, end);
}

// Example usage
console.log(longestPalindrome("babad")); // Output: "bab" or "aba"
console.log(longestPalindrome("cbbd"));  // Output: "bb"
