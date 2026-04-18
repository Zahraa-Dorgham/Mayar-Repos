const navbar = document.getElementById("navbar");

window.addEventListener("scroll", () => {
  if (window.scrollY > 80) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
});


const carsData = [
  // PAGE 1 (8 cars)
  [
    { name: "Lamborghini Urus", price: "$750/day", seats: 4, bags: 2, image: "https://motorz.tn/wp-content/uploads/2024/06/lamborghini-urus-S-Prix-en-Tunisie_-1080x577.webp" },
    { name: "Audi RS7", price: "$450/day", seats: 4, bags: 2, image: "https://motorz.tn/wp-content/uploads/2025/05/Audi-RS7-Sportback-Performance-1-1080x577.webp" },
    { name: "BMW X6", price: "$400/day", seats: 4, bags: 3, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcST7ms4Ng2xGxkNf9rQ3J1fUhkTphKeCn04Og&s" },
    { name: "Mercedes G63", price: "$800/day", seats: 5, bags: 3, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQnMieMT-TcyrR8I5WoC0jCc_5K2OXN5ATdWQ&s" },
    { name: "Range Rover", price: "$600/day", seats: 5, bags: 4, image: "https://www.auto-plus.tn/assets/modules/newcars/land_rover/range-rover-sport/couverture/land_rover-range-rover-sport.jpg" },
    { name: "Porsche Cayenne", price: "$500/day", seats: 4, bags: 2, image: "https://www.auto-plus.tn/assets/modules/newcars/porsche/cayenne/couverture/porsche-cayenne.jpg" },
    { name: "Tesla Model X", price: "$550/day", seats: 5, bags: 3, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTf5O_UhnGDwt1JvSXBKUs83MNxVVEOptjnRw&s" },
    { name: "Ferrari Purosangue", price: "$1200/day", seats: 2, bags: 1, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQuhypFE0_bsMLLLi-TWvFm_AvY_3V0pyz1OQ&s" }
  ],

  // PAGE 2
  [
    { name: "Audi Q8", price: "$420/day", seats: 5, bags: 3, image: "https://www.auto-plus.tn/assets/modules/newcars/audi/q8/couverture/audi_q8.jpg" },
    { name: "BMW i8", price: "$700/day", seats: 2, bags: 1, image: "https://cdn.wheel-size.com/automobile/body/bmw-i8-2018-2020-1625465152.7680628.jpg" },
    { name: "Mustang GT", price: "$350/day", seats: 4, bags: 2, image: "https://i.gaw.to/content/photos/59/57/595722-ford-fait-grimper-la-nouvelle-mustang-gt-a-800-chevaux.jpg" },
    { name: "Chevrolet Camaro", price: "$320/day", seats: 4, bags: 2, image: "https://cdn.prod.website-files.com/63fe11299d35c575d57a5632/68f92403e179ce9ccb40ae40_Chevrolet-Camaro-SS.webp" },
    { name: "Dodge Charger", price: "$300/day", seats: 5, bags: 3, image: "https://concessionnaire-france.com/wp-content/uploads/2018/09/GO-MANGO.jpg" },
    { name: "Nissan GTR", price: "$900/day", seats: 2, bags: 1, image: "https://images.hgmsites.net/med/2024-nissan-gt-r-premium-awd-angular-front-exterior-view_100926268_m.webp" },
    { name: "Toyota Supra", price: "$500/day", seats: 2, bags: 1, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTXyZrAxIQQi2Ldz7wH0kO0zRl2w1nPGfwY4A&s" },
    { name: "Mazda RX7", price: "$450/day", seats: 2, bags: 1, image: "https://images.caradisiac.com/logos-ref/modele/modele--mazda-rx-7-3e-generation/S0-modele--mazda-rx-7-3e-generation.jpg" }
  ],

  // PAGE 3
  [
    { name: "Bugatti Chiron", price: "$3000/day", seats: 2, bags: 1, image: "https://images.squarespace-cdn.com/content/v1/6598c8e83ff0af0197ff19f9/1711128352963-Z3EXVMIXBP4FK3RY4G4L/2022-Bugatti-Chiron-Pur-Sport.jpg" },
    { name: "McLaren 720S", price: "$2000/day", seats: 2, bags: 1, image: "https://cdn.wheel-size.com/thumbs/15/3c/153cdc77be094863f1a27ddaf827c65b.jpg" },
    { name: "Rolls Royce Cullinan", price: "$2500/day", seats: 5, bags: 4, image: "https://cache1.pakwheels.com/system/car_generation_pictures/14741/original/Cover.jpg?1768566468" },
    { name: "Bentley Bentayga", price: "$1800/day", seats: 5, bags: 4, image: "https://vehicle-images.carscommerce.inc/8875-110007084/SJAAF2ZVXTC032570/thumbnails/large/3fa95a5a8b982f675b0369fd1fb748ab.jpg" },
    { name: "Lexus LX600", price: "$900/day", seats: 5, bags: 4, image: "https://images.hgmsites.net/med/2025-lexus-lx-lx-600-f-sport-4wd-angular-front-exterior-view_100967449_m.webp" },
    { name: "Infiniti QX80", price: "$700/day", seats: 5, bags: 4, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTGIYy5SyRxLIDvFSyd8jnoPpEhoh5J3TMj6w&s" },
    { name: "Jeep Wrangler", price: "$350/day", seats: 4, bags: 3, image: "https://www.auto-plus.tn/assets/modules/newcars/jeep/wrangler/couverture/jeep_wrangler.jpg" },
    { name: "Ford Raptor", price: "$600/day", seats: 5, bags: 4, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQWnqFhdoD_N4ceVJrMC_XTL7jeT3I_qN8tdQ&s" }
  ]
];

const container = document.getElementById("carsContainer");
const buttons = document.querySelectorAll(".page-btn");

function loadCars(pageIndex) {
  container.innerHTML = "";

  carsData[pageIndex].forEach(car => {
    const card = document.createElement("div");
    card.classList.add("car-card");

    card.innerHTML = `
      <img src="${car.image}">
      <div class="car-info">
        <div class="car-title">${car.name}</div>
        <div class="car-details">
          ${car.seats} Seats • Auto • ${car.bags} Bags
        </div>

        <div class="price-box">
          <button class="btn">Details</button>
          <div class="price">${car.price}</div>
        </div>
      </div>
    `;

    container.appendChild(card);
  });
}

/* BUTTON CLICK */
buttons.forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelector(".active").classList.remove("active");
    btn.classList.add("active");

    loadCars(btn.dataset.page - 1);
  });
});

/* LOAD FIRST PAGE */
loadCars(0);


document.getElementById("rentBtn").addEventListener("click", function () {
  alert("Booking submitted!");
});