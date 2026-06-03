console.log("create logic")

function longestSubstring(str) {

    let left=0,right=0, maxLen = 0;
    let set = new Set()
    while(right<str.length){
        if(set.has(str[right])){
            set.delete(str[right])
            left++
        }else{
            set.add(str[right])
            maxLen = Math.max(maxLen, right-left+1)
            right++
        }
    }
      console.log(maxLen)  
}

longestSubstring("pwwkew");