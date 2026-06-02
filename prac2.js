console.log("create logic")

function longestSubstring(str) {
    let left = 0;
    let right = 0;
    let maxLen = 0;

    const set = new Set();

    while (right < str.length) {
        if (!set.has(str[right])) {
            set.add(str[right]);
            maxLen = Math.max(maxLen, right - left + 1);
            right++;
        } else {
            set.delete(str[left]);
            left++;
        }
    }

    console.log(maxLen);
}

longestSubstring("abcabcbb");