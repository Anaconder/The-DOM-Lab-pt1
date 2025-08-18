// // Get element By Id example
// let title = document.getElementById("titleBanner");
// // Storing element node inside of a variable
// console.log(title);

// //  gran element by name attribute
// let listItems = document.getElementsByName("listItem");
// console.log(listItems);

// // Grab element by any selector
// let firstQuery = document.querySelector('.subTitle');
// console.log(firstQuery);
// console.log(firstQuery.parentNode);
// console.log(firstQuery.childNodes);
// console.log(firstQuery.nextElementSibling);



// let listItems = document.getElementsByTagName("li");

// for (let el of listItems) {
//   console.log(el);
// }



// function createCard(title, content){
//   // create a fragment
//   let frag = document.createDocumentFragment();
//   let div = document.createElement('div')

//   let header = document.createElement('h1');
//   header.textContent = title;

//   let contentBody = document.createElement('p');
//   contentBody.textContent = content;

//   let hr = document.createElement('hr')

//   div.classList.add('card')

//   div.appendChild(header);
//   div.appendChild(hr)
//   div.appendChild(contentBody);
//   frag.appendChild(div);
  
//   body.appendChild(frag);

// }

// createCard('dylans card', 'lorem ipsum');
// createCard('christinas card', 'lorem ipsum');
// createCard('bandits card', 'lorem ipsum');
// createCard('vincets card', 'lorem ipsum');
// createCard('thumbs card', 'lorem ipsum');
// createCard('zuke card', 'lorem ipsum');
// createCard('dylans card', 'lorem ipsum');
// createCard('dylans card', 'lorem ipsum');
// createCard('dylans card', 'lorem ipsum');

// createCard('dylans card', 'lorem ipsum');
// createCard('dylans card', 'lorem ipsum');
// createCard('dylans card', 'lorem ipsum');
// createCard('dylans card', 'lorem ipsum');
// createCard('dylans card', 'lorem ipsum');


// createCard('dylans card', 'lorem ipsum');
// createCard('christinas card', 'lorem ipsum');
// createCard('bandits card', 'lorem ipsum');
// createCard('vincets card', 'lorem ipsum');
// createCard('thumbs card', 'lorem ipsum');
// createCard('zuke card', 'lorem ipsum');
// createCard('dylans card', 'lorem ipsum');
// createCard('dylans card', 'lorem ipsum');
// createCard('dylans card', 'lorem ipsum');

// createCard('dylans card', 'lorem ipsum');
// createCard('dylans card', 'lorem ipsum');
// createCard('dylans card', 'lorem ipsum');
// createCard('dylans card', 'lorem ipsum');
// createCard('dylans card', 'lorem ipsum');


// function createCard(title, content){
//   let temp = document.getElementById('temp');
//   let clone = temp.content.cloneNode(true);
  
//   const header = clone.querySelector('h3');
//   const stuff = clone.querySelector('p');

//   header.textContent = title;
//   stuff.textContent = content;

//   body.appendChild(clone);
// }