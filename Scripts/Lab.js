// Menu data structure
var menuLinks = [
  { text: 'about', href: '/about' },
  { text: 'catalog', href: '/catalog' },
  { text: 'orders', href: '/orders' },
  { text: 'account', href: '/account' },
]

// Part 1
let mainEl = document.querySelector("main"); // consistent naming

mainEl.style.backgroundColor = `var(--main-bg)`;

mainEl.innerHTML = `<h1>DOM Manipulation</h1>`;
let title = document.createElement('h1');
title.textContent = `DOM Manipulation`;
mainEl.appendChild(title);

mainEl.classList.add("flex-ctr");

// Part 2
let topMenuEl = document.getElementById("top-menu"); // match HTML

topMenuEl.style.height = `100%`;

topMenuEl.style.backgroundColor = `var(--top-menu-bg)`;
topMenuEl.classList.add("flex-around");

// Part 3
for (let menu of menuLinks) {
  let anchor = document.createElement('a'); // lowercase "document"
  anchor.setAttribute("href", menu.href);   // use menu, not link
  anchor.textContent = menu.text;
  topMenuEl.appendChild(anchor);
}
