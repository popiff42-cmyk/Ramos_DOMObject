var myDiv = document.getElementById("myDiv");

var h1 = document.createElement("h1");
h1.innerText = "Welcome to DOM homework";
h1.className = "highlight";
h1.style.backgroundColor = "yellow";
myDiv.appendChild(h1);

var p = document.createElement("p");
p.textContent = "This is your first DOM homework assignment";
myDiv.appendChild(p);

var theList = document.createElement("ul");

var li1 = document.createElement("li");
li1.textContent = "Fern";
theList.appendChild(li1);

var li2 = document.createElement("li");
li2.textContent = "Joe Bartolozzi";
theList.appendChild(li2);

var li3 = document.createElement("li");
li3.textContent = "The Boys";
theList.appendChild(li3);

myDiv.appendChild(theList);

var btn = document.getElementById("btn");
var count = 1;

btn.addEventListener("click", function() {
    var newLi = document.createElement("li");
    newLi.textContent = "New List Item " + count;
    count++;

    newLi.style.color = "#" + Math.floor(Math.random() * 999999);

    theList.appendChild(newLi);
});

myDiv.onclick = function() {
    myDiv.style.backgroundColor = "#" + Math.floor(Math.random() * 999999);
};
