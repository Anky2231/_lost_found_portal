let items =
JSON.parse(localStorage.getItem("items"))
|| [];

const form =
document.getElementById("itemForm");

const itemList =
document.getElementById("itemList");

const searchInput =
document.getElementById("searchInput");

form.addEventListener("submit", function(e){

    e.preventDefault();

    const item = {

        name:
        document.getElementById("itemName").value,

        type:
        document.getElementById("itemType").value,

        location:
        document.getElementById("location").value,

        date:
        document.getElementById("date").value,

        description:
        document.getElementById("description").value

    };

    items.push(item);

    localStorage.setItem(
        "items",
        JSON.stringify(items)
    );

    alert("Item Added Successfully");

    form.reset();

    displayItems();
});

function displayItems(){

    itemList.innerHTML = "";

    items.forEach(item => {

        const div =
        document.createElement("div");

        div.classList.add("item");

        div.innerHTML = `
            <h3>${item.name}</h3>
            <p>Type: ${item.type}</p>
            <p>Location: ${item.location}</p>
            <p>Date: ${item.date}</p>
        `;

        itemList.appendChild(div);

    });

}

searchInput.addEventListener("keyup", function(){

    const search =
    this.value.toLowerCase();

    const filtered =
    items.filter(item =>
        item.name
        .toLowerCase()
        .includes(search)
    );

    itemList.innerHTML = "";

    filtered.forEach(item => {

        const div =
        document.createElement("div");

        div.classList.add("item");

        div.innerHTML = `
            <h3>${item.name}</h3>
            <p>Type: ${item.type}</p>
            <p>Location: ${item.location}</p>
        `;

        itemList.appendChild(div);

    });

});

displayItems();