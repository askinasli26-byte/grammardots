/* GrammarDots Open Learning Toolkit — MIT */
(function(root,factory){
  const api=factory();
  if(typeof module==="object"&&module.exports)module.exports=api;
  else root.GrammarDotsEngine=api;
})(typeof globalThis!=="undefined"?globalThis:this,function(){
  "use strict";
  const LEVELS=Object.freeze(["Pre-A1","A1","A2","B1","B2","C1","C2"]);
  function shuffle(items,rng=Math.random){
    const copy=items.slice();
    for(let i=copy.length-1;i>0;i--){const n=Math.floor(rng()*(i+1));[copy[i],copy[n]]=[copy[n],copy[i]];}
    return copy;
  }
  function validateBank(bank){
    const errors=[];
    if(!bank||typeof bank!=="object"||Array.isArray(bank))return ["Bank must be an object keyed by level."];
    let count=0;
    for(const [level,items] of Object.entries(bank)){
      if(!LEVELS.includes(level)){errors.push("Unknown level: "+level);continue;}
      if(!Array.isArray(items)||items.length===0){errors.push(level+" must contain at least one question.");continue;}
      items.forEach((q,i)=>{
        count++;
        if(!Array.isArray(q)||q.length!==4){errors.push(level+" #"+(i+1)+": expected [prompt, options, correctIndex, explanation].");return;}
        const [prompt,options,correct,explanation]=q;
        if(typeof prompt!=="string"||!prompt.trim())errors.push(level+" #"+(i+1)+": empty prompt.");
        if(!Array.isArray(options)||options.length<2||options.length>8||options.some(x=>typeof x!=="string"||!x.trim())||new Set(options).size!==options.length)errors.push(level+" #"+(i+1)+": options must be 2–8 unique, non-empty strings.");
        if(!Number.isInteger(correct)||!Array.isArray(options)||correct<0||correct>=options.length)errors.push(level+" #"+(i+1)+": invalid answer index.");
        if(typeof explanation!=="string"||!explanation.trim())errors.push(level+" #"+(i+1)+": explanation is required.");
      });
    }
    if(count===0)errors.push("At least one valid level and question are required.");
    if(count>2000)errors.push("Bank exceeds 2,000-question limit.");
    return errors;
  }
  function createSession(items,{randomize=false,limit=items?.length,rng=Math.random}={}){
    if(!Array.isArray(items)||!items.length)throw new TypeError("A non-empty question array is required.");
    if(!Number.isInteger(limit)||limit<1)throw new RangeError("Limit must be a positive integer.");
    const errors=validateBank({"A1":items});if(errors.length)throw new TypeError(errors.join(" "));
    const pool=items.map(q=>[q[0],q[1].slice(),q[2],q[3]]);
    let questions=(randomize?shuffle(pool,rng):pool).slice(0,limit);
    if(randomize)questions=questions.map(q=>{const correctText=q[1][q[2]],options=shuffle(q[1],rng);return [q[0],options,options.indexOf(correctText),q[3]];});
    let index=0,score=0,answer=null,finished=false;
    const wrong=[];
    function current(){
      if(finished)return null;
      const [prompt,options]=questions[index];
      return {prompt,options:options.slice(),number:index+1,total:questions.length,answered:answer!==null};
    }
    function submit(choice){
      if(finished)throw new Error("Session is finished.");
      if(answer!==null)throw new Error("Question already answered.");
      const q=questions[index];
      if(!Number.isInteger(choice)||choice<0||choice>=q[1].length)throw new RangeError("Invalid option index.");
      const correct=choice===q[2];if(correct)score++;else wrong.push(q);
      answer={correct,choice,correctIndex:q[2],explanation:q[3]};
      return {...answer};
    }
    function next(){
      if(finished)return null;
      if(answer===null)throw new Error("Answer before continuing.");
      index++;answer=null;if(index===questions.length)finished=true;
      return current();
    }
    function results(){return {total:questions.length,answered:index+(answer!==null?1:0),score,finished,wrong:wrong.map(q=>[q[0],q[1].slice(),q[2],q[3]])};}
    return Object.freeze({current,submit,next,results});
  }
  return Object.freeze({LEVELS,shuffle,validateBank,createSession});
});
