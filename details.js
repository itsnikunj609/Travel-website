const destinations = [
    {
        id: 1,
        name: "Flat in Goa",
        price: "₹2,500 / night",
        rating: "4.8",
        image: "images/first.jpg",
        tag: "The Brutalist Den, UltraLuxe 3BHK, Koramangala BLR",
        tag2: "Entire rental unit in Bengaluru, India",
        info: "7.guests 3.bedrooms 3.beds 3.bathrooms"
    },
    {
        id: 2,
        name: "Farms in Goa",
        price: "₹2,500 / night",
        rating: "4.6",
        image: "images/second.jpg",
        tag: "The Brutalist Den, UltraLuxe 3BHK, Koramangala BLR",
        tag2: "Entire rental unit in Bengaluru, India",
        info: "7.guests 3.bedrooms 3.beds 3.bathrooms"
    },
    {
        id: 3,
        name: "Home in Banglore",
        price: "₹2,000 / night",
        rating: "4.7",
        image: "images/third.jpg",
        tag: "The Brutalist Den, UltraLuxe 3BHK, Koramangala BLR",
        tag2: "Entire rental unit in Bengaluru, India",
        info: "7.guests 3.bedrooms 3.beds 3.bathrooms"
    },
    {
        id: 4,
        name: "Flat in banglore",
        price: "₹2,000 / night",
        rating: "4.7",
        image: "images/fourth.jpg",
        tag: "The Brutalist Den, UltraLuxe 3BHK, Koramangala BLR",
        tag2: "Entire rental unit in Bengaluru, India",
        info: "7.guests 3.bedrooms 3.beds 3.bathrooms"
    },
    {
        id: 5,
        name: "Flat in banglore",
        price: "₹2,000 / night",
        rating: "4.7",
        image: "images/fourth.jpg",
        tag: "The Brutalist Den, UltraLuxe 3BHK, Koramangala BLR",
        tag2: "Entire rental unit in Bengaluru, India",
        info: "7.guests 3.bedrooms 3.beds 3.bathrooms"
    },
    {
        id: 6,
        name: "Flat in banglore",
        price: "₹2,000 / night",
        rating: "4.7",
        image: "images/fourth.jpg",
        tag: "The Brutalist Den, UltraLuxe 3BHK, Koramangala BLR",
        tag2: "Entire rental unit in Bengaluru, India", info: "7.guests 3.bedrooms 3.beds 3.bathrooms"
    }
];

const params = new URLSearchParams(window.location.search)
const id = params.get("id")
const place = destinations.find(p => p.id == Number(id))
const conatiner = document.querySelector(".detail-container")

if (place) {
    conatiner.innerHTML = `  <h2>${place.tag}</h2>
        <section class="img">
            <img class="image" src="${place.image}"alt="">
        </section>
        <section class="details">
            <div class="info">
                <h3>${place.tag2}
                </h3>
                <p>${place.info}</p>
            </div>

            <div class="booking">
                <h1>${place.price}</h1>
                <h3>⭐ ${place.rating}</h3>
                <div class="btn">
                    <a href=""><button class="primary">Book Now</button></a>
                    <a href="Destinations.htm"><button class="secondary">Back</button></a>
                </div>

            </div>

        </section>`
}
