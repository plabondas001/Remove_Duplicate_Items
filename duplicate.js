let name = ['plabon', 'chayan', 'samir', 'plabon', 'roni', 'shrijon', 'chayan'];

let number = [5,2,3,7,5,1,7,10];

function noDuplicate(arra){
    let du_arr = [];
    for(let arr of arra){
        if(du_arr.includes(arr) === false){
            du_arr.push(arr)
            
        }
    }
    return du_arr;
}

let arr = noDuplicate(name)
console.log(arr);
