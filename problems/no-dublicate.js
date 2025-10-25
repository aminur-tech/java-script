const friends = [l='Aminur', 'Arman', 'mehedi', 'shrin', 'badsha', 'Arman', 'mehedi']
const party =[];
function dublicate(friend){
    for(const item of friend){
        if(party.includes(item) === false ){
            party.push(item)
        }
    }
    return party;
    // console.log(friend);

}
const par = dublicate(friends);
console.log(par)