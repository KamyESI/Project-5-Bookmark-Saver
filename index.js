const name = document.getElementById("bookMarkName");
const url = document.getElementById("bookMarkURL");
const listURL = document.getElementById("bookmark-list");
const bookMarkForm = document.getElementById("bookmark-form");
let markList = JSON.parse(localStorage.getItem("bookmark")) || [];

displayBookmarks();

bookMarkForm.addEventListener("submit", function (e) {
  e.preventDefault();
  const newMark = {
    name: name.value,
    url: url.value,
  };
  markList.push(newMark);
  displayBookmarks();
});

function displayBookmarks() {
  let items = "";
  markList.forEach((item) => {
    items += `<li class="bookmark-item">
                    <h2>${item.name}</h2>
                    <button class="remove-btn" onclick="removeItem('${item.name}')">Remove</button>
                 </li>`;
  });

  listURL.innerHTML = items;
  localStorage.setItem("bookmark", JSON.stringify(markList));
  bookMarkForm.reset();
}

function removeItem(name) {
  let newList = markList.filter((item) => item.name !== name);
  markList = newList;
  displayBookmarks();
  localStorage.setItem("bookmark", JSON.stringify(markList));
}
