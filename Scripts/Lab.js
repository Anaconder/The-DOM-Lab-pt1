// Menu data structure
var menuLinks = [
  { text: 'about', href: '/about' },
  { text: 'catalog', href: '/catalog' },
  { text: 'orders', href: '/orders' },
  { text: 'account', href: '/account' },
]

// Part 1
let mainEl = document.querySelector("main"); 

mainEl.style.backgroundColor = `var(--main-bg)`;

let title = document.createElement('h1');
title.textContent = `DOM Manipulation`;
mainEl.appendChild(title);

mainEl.classList.add("flex-ctr");

// Part 2
let topMenuEl = document.getElementById("top-menu"); 
topMenuEl.style.height = `100%`;

topMenuEl.style.backgroundColor = `var(--top-menu-bg)`;
topMenuEl.classList.add("flex-around");

// Part 3
for (let menu of menuLinks) {
  let anchor = document.createElement('a'); 
  anchor.setAttribute("href", menu.href);   
  anchor.textContent = menu.text;
  topMenuEl.appendChild(anchor);
}
