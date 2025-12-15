let marks: number[] = [80, 90, 75];

const marksList = document.getElementById('marksList') as HTMLElement;

marks.forEach((m) => {
  let li = document.createElement('li');
  li.innerText = m.toString();
  marksList.appendChild(li);
});
