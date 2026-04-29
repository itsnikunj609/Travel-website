const destinations = [
    {
        id: 1,
        name: "Flat in Goa",
        price: "₹2,500 / night",
        rating: "4.8",
        image: "images/first.jpg"
    },
    {
        id: 2,
        name: "Farms in Goa",
        price: "₹2,500 / night",
        rating: "4.6",
        image: "images/second.jpg"
    },
    {
        id: 3,
        name: "Home in Banglore",
        price: "₹2,000 / night",
        rating: "4.7",
        image: "images/third.jpg"
    },
    {
        id: 4,
        name: "Flat in banglore",
        price: "₹2,000 / night",
        rating: "4.7",
        image: "images/fourth.jpg"
    },
    {
        id: 5,
        name: "Flat in banglore",
        price: "₹2,000 / night",
        rating: "4.7",
        image: "images/fourth.jpg"
    },
    {
        id: 6,
        name: "Flat in banglore",
        price: "₹2,000 / night",
        rating: "4.7",
        image: "images/fourth.jpg"
    }
];

const container = document.querySelector(".cardcontainer-one")
const box = document.querySelector(".cardcontainer-two");


function displaydata(data) {
    container.innerHTML = ""
    data.forEach((place) => {
        let card = document.createElement("div")
        card.classList.add("card")
        card.innerHTML = ` <img  src="${place.image}" alt="">
        <div class="card-content">
            <h3>${place.name}</h3>
            <p>${place.price}</p>
            <span>⭐ ${place.rating}</span>
        </div>`
        container.appendChild(card)
        card.addEventListener("click", () => {
            window.location.href = `details.html?id=${place.id}`


        })



    })
    box.innerHTML = ""
    data.forEach((place) => {
        let card = document.createElement("div")
        card.classList.add("card")
        card.innerHTML = `<img  src="${place.image}" alt="">
        <div class="card-content">
            <h3>${place.name}</h3>
            <p>${place.price}</p>
            <span>⭐ ${place.rating}</span>
        </div>`
        box.appendChild(card)
        card.addEventListener("click", () => {
            window.location.href = `details.html?id=${place.id}`

        })
    })



}
displaydata(destinations)

const searchinput = document.querySelector(".search-input");
searchinput.addEventListener("input", () => {
    const value = searchinput.value.toLowerCase();
    const filtered = destinations.filter((place) => {
        return place.name.toLowerCase().includes(value);

    })
    displaydata(filtered)
})





