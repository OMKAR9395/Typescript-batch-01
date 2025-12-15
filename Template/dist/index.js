//Array
let marks = [70, 75, 80];
const markList = document.getElementById('markList');
marks.forEach((m) => {
  let li = document.createElement('li');
  li.innerText = m.toString();
  markList.appendChild(li);
});
//  array       for in
// object       for of
//elements      forEach
