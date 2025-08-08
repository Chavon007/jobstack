// const categories = Array.from(jCategory);

// const displayItems = (items) => {
//   const rootElement = document.getElementById("root");
//   rootElement.innerHTML = "";

//   items.forEach((item) => {
//     const { image, title, rate, av } = item;
//     const jList = document.createElement("div");
//     jList.className = "jList";
//     jList.innerHTML = `
//     <img src= '${image}' alt="" />
//           <h3>${title}</h3>
//           <p>${rate}</p>
//           <span class="key">${av}</span>
//     `;

//     rootElement.appendChild(jList);
//   });
// };

// displayItems(categories);

// const categories = Array.from(jCategory);

// const displayItems = (items) => {
//   const rootElement = document.getElementById("root");
//   rootElement.innerHTML = "";

//   items.forEach((item) => {
//     const { image, title, rate, av } = item;
//     const jList = document.createElement("div");
//     jList.className = "jList";
//     jList.innerHTML = `
//     <img src= '${image}' alt="" />
//           <h3>${title}</h3>
//           <p>${rate}</p>
//           <span class="key">${av}</span>
//     `;

//     rootElement.appendChild(jList);
//   });
// };

// displayItems(categories);

const jCategory = [
  {
    index: 0,
    image: "../image/google.png",
    title: "Web Developer",
    rate: "$900-1200/m",
    av: "Full-Time",
    hours: "50h/week",
    companyName: "Google",
    location: "USA",
    vacancy: "01",
    description:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Atque, consequatur nam. Beatae nemo non quos veritatis quidem placeat dolore esse voluptate deserunt, iste reprehenderit illum voluptas ex praesentium alias distinctio aspernatur aut recusandae. Minus nostrum obcaecati qui corporis quod odio itaque voluptate sunt molestiae assumenda a, vitae aperiam tenetur cum",
    workPlace: "work from home",
    education: "Bachelor degree in any comptuer science course",
    experience: "2 to 5 years",
  },

  {
    index: 1,
    image: "../image/uber.png",
    title: "Freelancer",
    rate: "$900-1200/m",
    av: "Freelancer",
    hours: "40h/week",
    companyName: "Uber",
    location: "USA",
    vacancy: "04",
    description:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Atque, consequatur nam. Beatae nemo non quos veritatis quidem placeat dolore esse voluptate deserunt, iste reprehenderit illum voluptas ex praesentium alias distinctio aspernatur aut recusandae. Minus nostrum obcaecati qui corporis quod odio itaque voluptate sunt molestiae assumenda a, vitae aperiam tenetur cum",
    workPlace: "work from home",
    education: "Bachelor degree in any comptuer science course",
    experience: "1 to 5 years",
  },

  {
    index: 2,
    image: "../image/wordpress.png",
    title: "Web designer",
    rate: "$900-1200/m",
    av: "Part-time",
    hours: "40h/week",
    companyName: "wordpress",
    location: "USA",
    vacancy: "04",
    description:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Atque, consequatur nam. Beatae nemo non quos veritatis quidem placeat dolore esse voluptate deserunt, iste reprehenderit illum voluptas ex praesentium alias distinctio aspernatur aut recusandae. Minus nostrum obcaecati qui corporis quod odio itaque voluptate sunt molestiae assumenda a, vitae aperiam tenetur cum",
    workPlace: "work from home",
    education: "Bachelor degree in any comptuer science course",
    experience: "1 to 5 years",
  },

  {
    index: 3,
    image: "../image/instagram.png",
    title: "SEO specialist",
    rate: "$900-1200/m",
    av: "Freelancer",
    hours: "40h/week",
    companyName: "Instagram",
    location: "USA",
    vacancy: "04",
    description:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Atque, consequatur nam. Beatae nemo non quos veritatis quidem placeat dolore esse voluptate deserunt, iste reprehenderit illum voluptas ex praesentium alias distinctio aspernatur aut recusandae. Minus nostrum obcaecati qui corporis quod odio itaque voluptate sunt molestiae assumenda a, vitae aperiam tenetur cum",
    workPlace: "work from home",
    education: "Bachelor degree in any comptuer science course",
    experience: "1 to 5 years",
  },

  {
    index: 4,
    image: "../image/linkedin.png",
    title: "Digital Marketer",
    rate: "$900-1200/m",
    av: "Part-time",
    hours: "40h/week",
    companyName: "Linkedin",
    location: "USA",
    vacancy: "04",
    description:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Atque, consequatur nam. Beatae nemo non quos veritatis quidem placeat dolore esse voluptate deserunt, iste reprehenderit illum voluptas ex praesentium alias distinctio aspernatur aut recusandae. Minus nostrum obcaecati qui corporis quod odio itaque voluptate sunt molestiae assumenda a, vitae aperiam tenetur cum",
    workPlace: "work from home",
    education: "Bachelor degree in any comptuer science course",
    experience: "1 to 5 years",
  },

  {
    index: 5,
    image: "../image/yahoo.png",
    title: "Social media manager",
    rate: "$900-1200/m",
    av: "Full-time",
    hours: "40h/week",
    companyName: "Yahoo",
    location: "USA",
    vacancy: "04",
    description:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Atque, consequatur nam. Beatae nemo non quos veritatis quidem placeat dolore esse voluptate deserunt, iste reprehenderit illum voluptas ex praesentium alias distinctio aspernatur aut recusandae. Minus nostrum obcaecati qui corporis quod odio itaque voluptate sunt molestiae assumenda a, vitae aperiam tenetur cum",
    workPlace: "work from home",
    education: "Bachelor degree in any comptuer science course",
    experience: "1 to 5 years",
  },

  {
    index: 6,
    image: "../image/uber.png",
    title: "Frontend developer",
    rate: "$900-1200/m",
    av: "part-time",
    hours: "40h/week",
    companyName: "Uber",
    location: "USA",
    vacancy: "04",
    description:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Atque, consequatur nam. Beatae nemo non quos veritatis quidem placeat dolore esse voluptate deserunt, iste reprehenderit illum voluptas ex praesentium alias distinctio aspernatur aut recusandae. Minus nostrum obcaecati qui corporis quod odio itaque voluptate sunt molestiae assumenda a, vitae aperiam tenetur cum",
    workPlace: "work from home",
    education: "Bachelor degree in any comptuer science course",
    experience: "1 to 5 years",
  },

  {
    index: 7,
    image: "../image/yahoo.png",
    title: "Customer Support",
    rate: "$900-1200/m",
    av: "Full-time",
    hours: "40h/week",
    companyName: "Yahoo",
    location: "USA",
    vacancy: "04",
    description:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Atque, consequatur nam. Beatae nemo non quos veritatis quidem placeat dolore esse voluptate deserunt, iste reprehenderit illum voluptas ex praesentium alias distinctio aspernatur aut recusandae. Minus nostrum obcaecati qui corporis quod odio itaque voluptate sunt molestiae assumenda a, vitae aperiam tenetur cum",
    workPlace: "work from home",
    education: "Bachelor degree in any comptuer science course",
    experience: "1 to 5 years",
  },
];

const categories = Array.from(jCategory);

document.getElementById("searchBar").addEventListener("keyup", (e) => {
  const searchData = e.target.value.toLowerCase();
  const filterData = categories.filter((item) =>
    item.title.toLocaleLowerCase().includes(searchData)
  );
  displayItems(filterData);
});

const displayItems = (items) => {
  const rootElement = document.getElementById("root");
  rootElement.innerHTML = "";

  items.forEach((item) => {
    const { index, image, title, rate, av } = item;
    const jList = document.createElement("div");
    jList.className = "jList";
    jList.innerHTML = `
    <img src= '${image}' alt="" />
          <h3>${title}</h3>
          <p>${rate}</p>
          <span class="key">${av}</span>
    `;

    rootElement.appendChild(jList);

    jList.addEventListener("click", () => {
      window.location.href = `job-detals.html?id=${index}`;
    });
  });
};

displayItems(categories);
