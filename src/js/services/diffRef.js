import { ref } from "firebase/database";

var diffRef;

function setRef(topic, input){
    diffRef = `questions/${topic}/${input}`
    localStorage.setItem('questionRef', diffRef)
    localStorage.setItem('topic', topic)
    localStorage.setItem('diff', input)
    
}


export { setRef }