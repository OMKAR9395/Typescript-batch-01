//Array
let marks : number[] = [70,75,80];

const markList = document.getElementById("markList") as HTMLElement;

marks.forEach(m=>{
    let li = document.createElement("li");
    li.innerText = m.toString();
    markList.appendChild(li);
});



//  array       for in
// object       for of
//elements      forEach