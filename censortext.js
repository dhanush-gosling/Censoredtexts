var censoredWords=["sad","bad"];
var customwords=[];
function censorify(instr){
    for(idx in censoredWords){
        instr=instr.replace(censoredWords[idx],"*****");
    }
    for(idx in customwords){
        instr=instr.replace(customwords[idx],"*****");
    }
    return instr;
}
function addcensoredwords(word){
    customwords.push(word);
}
function getcensoredwords(){
    return censoredWords.concat(customwords);
}
exports.censor=this.censor;
exports.addcensoredwords=addcensoredwords;
exports.getcensoredwords=getcensoredwords;