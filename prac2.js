console.log("create logic")

function isIsomorphic (s, t) {
    if(s.length !== t.length)
        return false

    let m = new Map()
    for(let i in s) {
        if(!m.get(s[i])) {
            m.set(s[i], t[i])
        }else {
            if(m.get(s[i]) !== t[i] ){
                return false
            }
        }
    }
    return true
}

let res = isIsomorphic ("paperr", "titlef")
console.log(res, "=-=-=- res =-=-=-")