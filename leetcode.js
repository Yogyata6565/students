// var isPalindrome = function (x) {
//     if(x < 0) return false;

//     let rev = 0;
//     let num = x;

//     while (num > 0){
//         let rem = num % 10;
//         rev = rev * 10 + rem;
//         num = Math.floor(num / 10)
//     }
//     if(x === rev){
//         console.log(true);
//     } else {
//         console.log(false);
//     } let rem = x % 10;
//     rev = rev * 10 + rem;
//     let y = Math.floor(x / 10)
// };
// isPalindrome(121);
// isPalindrome(12);


// Longest common prefix 

// var longestCommonPrefix = function(str){
//     let pref = str[0];
//     let prefLen = pref.length;

//     for(let i=1; i<str.length; i++){
//         let s = str[i];
//         while(pref != s.substring(0, prefLen)){
//             prefLen--;
//             if(prefLen === 0){
//                 return "";
//             }
//             pref = pref.substring(0, prefLen);
//         }
//     }
//     return pref;
// }

// let input = ["flower", "flow", "flight"];
// console.log(longestCommonPrefix(input));


var longestCommonPrefix = function (str){
    let pref = str[0];
    let prefLen = pref.length;

    for(let i=1; i<str.length; i++){
        let s = str[i];
        while(pref != s.substring(0, prefLen)){
            prefLen--;
            if(prefLen === 0){
                return " ";
            }
            pref = pref.substring(0, prefLen);
        }
    }
    return pref;
}

let input = ["hello", "hy", "hii"];
console.log(longestCommonPrefix(input));
