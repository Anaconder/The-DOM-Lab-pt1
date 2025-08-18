// Menu data structure
var menuLinks = [
  { text: 'about', href: '/about' },
  { text: 'catalog', href: '/catalog' },
  { text: 'orders', href: '/orders' },
  { text: 'account', href: '/account' },
]

// Part 1
let mainEL = document.querySelector("main");

mainEl.style.backgroundColor = `var(--main-bg)`;

mainEl.innerHTML = `<h1>DOM Manipulation</h1>`;
let title = document.createElement('h1');
title.textContent = `DOM Manipulation`;
mainEL.appendChild(title);

mainEl.classList.add("flex-ctr");

// Part 2
let topMenuEl= document.getElementById("top_menu");

topMenuEl.style.height = `100%`;

topMenuEl.style.backgroundColor = `var(--top-menu-bg)`;
topMenuEl.classList.add("flex-around");

// Part 3
for (let menu of menuLinks) {
  let anchor = Document.createElement('a');
  anchor.setAttribute("href", link.href);
  anchor.textContent = link.text;
  topMenuEl.appendChild(anchor);
  return menu;
}
