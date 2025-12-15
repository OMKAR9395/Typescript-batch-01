"use strict";
let marks = [80, 90, 75];
const marksList = document.getElementById('marksList');
marks.forEach((m) => {
    let li = document.createElement('li');
    li.innerText = m.toString();
    marksList.appendChild(li);
});
