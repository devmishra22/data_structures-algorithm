"""
Longest Palindromic Substring - Two Pointer Pattern
Author: Your Name

Approach:
- For each character (and gap between characters), treat it as the center of a palindrome.
- Expand outwards using two pointers (left, right) as long as s[left] == s[right].
- Track the longest palindrome found.

Time Complexity: O(n^2)
Space Complexity: O(1)

This is a classic two-pointer problem: the pointers expand outwards from a center.
"""
def longestPalindrome(s: str) -> str:
    if len(s) < 2:
        return s

    start, end = 0, 0

    def expandAroundCenter(left, right):
        nonlocal start, end
        while left >= 0 and right < len(s) and s[left] == s[right]:
            left -= 1
            right += 1
        if right - left - 1 > end - start:
            start = left + 1
            end = right

    for i in range(len(s)):
        expandAroundCenter(i, i)     # Odd length palindrome
        expandAroundCenter(i, i + 1) # Even length palindrome

    return s[start:end]

if __name__ == "__main__":
    # Example usage
    print(longestPalindrome("babad")) # Output: "bab" or "aba"
    print(longestPalindrome("cbbd"))  # Output: "bb"
