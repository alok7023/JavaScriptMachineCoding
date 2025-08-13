const team = [
  {
    id: "anna",
    fullName: "Anna Kendrick",
    jobTitle: "Front-end Ninja",
    bio: "Bibliophile, loves to dive into fictional worlds, ships JS code like brownies",
    avatar:
      "https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?cs=srgb&dl=pexels-simon-robben-55958-614810.jpg&fm=jpg",
  },
  {
    id: "harry",
    fullName: "Harry Fawn",
    jobTitle: "Illustrator",
    bio: "Creates new illustrations each week, will kill for coffee, and loves beaches",
    avatar:
      "https://images.pexels.com/photos/733872/pexels-photo-733872.jpeg?cs=srgb&dl=pexels-olly-733872.jpg&fm=jpg",
  },
  {
    id: "sofia",
    fullName: "Sofia Sultan",
    jobTitle: "Backend Engineer",
    bio: "Donuts over waffles. Martinis over whiskeys. Typescript over anything.",
    avatar:
      "https://static.vecteezy.com/system/resources/previews/007/209/020/non_2x/close-up-shot-of-happy-dark-skinned-afro-american-woman-laughs-positively-being-in-good-mood-dressed-in-black-casual-clothes-isolated-on-grey-background-human-emotions-and-feeligs-concept-photo.jpg",
  },
];

const teamContainer = document.querySelector("#content");

// const cardArray = team.map((member) => {
//   const card = document.createElement("div");
//   card.classList.add("card");
//   card.id = member.id;

//   const avatar = document.createElement("img");
//   avatar.src = member.avatar;
//   avatar.alt = `${member.fullName}'s avatar`;
//   card.append(avatar);

//   const name = document.createElement("h2");
//   name.textContent = member.fullName;
//   card.append(name);

//   const jobTitle = document.createElement("p");
//   jobTitle.textContent = member.jobTitle;
//   card.append(jobTitle);

//   const bio = document.createElement("p");
//   bio.textContent = member.bio;
//   card.append(bio);

//   return card;
// });


const cardArray = team.map((member) => {
    const card = document.createElement("div");
    card.classList.add("card");
    card.id = member.id;

    const avatar = document.createElement("img");
    avatar.src = member.avatar;
    avatar.alt = `${member.fullName}'s avatar`;
    card.append(avatar);

    const name = document.createElement("h2");
    name.textContent = member.fullName;
    card.append(name);

    const jobTitle = document.createElement("p");
    jobTitle.textContent = member.jobTitle;
    card.append(jobTitle);

    const bio = document.createElement("p");
    bio.textContent = member.bio;
    card.append(bio);
   
    return card;
})

for (const card of cardArray) {
  teamContainer.append(card);
}
