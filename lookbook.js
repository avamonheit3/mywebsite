let clients = [

  {
    name: "Willa & Pixie",
    photos: [
      "Assets/WillaPixieHair.jpg"
    ],
    quote: `"888 Harvard is THRILLED to have layers back in their lives. The most opposite hair types of the house gathered at the Monheit abode to become beautiful again."`
  },

  {
    name: "Misha",
    photos: [
      "Assets/MishaHair.jpg",
      "Assets/MishaHair2.jpg"
    ],
    quote: `Misha's all smiles after this haircut.`
  },

  {
    name: "Jacob",
    photos: [
      "Assets/JacobHair.jpg",
      "Assets/JacobHair2.jpg"
    ],
    quote: `"Rat tails only household."`
  },

  {
    name: "Rylan",
    photos: [
      "Assets/RylanHair.jpg",
      "Assets/RylanHair2.jpg",
      "Assets/RylanHair3.jpg"
    ],
    quote: `"I woke up at 3pm with a terrible ringing in my ear. 6 missed calls from a friend I thought was dead, and in the other room my suite mates were practicing their barbershop quartet routine. At 4 I dragged myself to a haircut, and there I found the only meaningful respite from the day’s monotonies. Ava cut my hair beautifully, and I was nearly brought to tears. At 5 I consumed a bowl of lima beans and the horrors of the day resumed."`
  },

  {
    name: "Nova",
    photos: [
      "Assets/NovaHair.jpg"
    ],
    quote: `Mullet touch up mug shot.`
  },

  {
    name: "Caiden",
    photos: [
      "Assets/CaidenHair.jpg",
      "Assets/CaidenHair2.jpg"
    ],
    quote: `"My name is Caiden and I approve this haircut."`
  },

  {
    name: "Eli",
    photos: [
      "Assets/EliHair.jpg",
      "Assets/EliHair2.jpg"
    ],
    quote: `"I asked for a mod..."`
  },

  {
    name: "Zoe",
    photos: [
      "Assets/ZoeHair.jpg",
      "Assets/ZoeHair2.jpg",
      "Assets/ZoeHair3.jpg"
    ],
    quote: `"Who knew, like humans, fish once had hair. Bob Marley approves of this message."`
  },

  {
    name: "Sid",
    photos: [
      "Assets/SidHair.jpg",
      "Assets/SidHair2.jpg",
      "Assets/SidHair3.jpg"
    ],
    quote: `"Haircuts are better with a twin."`
  },

  {
    name: "Rylan",
    photos: [
      "Assets/RylanHair4.jpg",
      "Assets/RylanHair5.jpg"
    ],
    quote: `"After delaying to submit a quote for over a week, I have finally decided something must be said, I must detail my true thoughts regarding this haircut! But that turns out to be precisely the issue— how does one even begin to encapsulate the necessarily subjective and ephemeral experience of a haircut? Sure, I could tell you I think it looks incredible. Of course, I might delineate a sweet little vignette recounting the uptick in lustful gaping gazes directed my way post-clip. I could even regale you with a story of that blustery afternoon underneath the cold Franciscan sun, when Monheit herself took metal blade to my unruly locks and tamed them into this Picasso, this golden crown atop my head. I don’t know, it’s all very overwhelming to be asked for such a comment, and I fear you might get the wrong impression, or misunderstand the experience entirely."`
  },

  {
    name: "Aiden",
    photos: [
      "Assets/AidenHair.jpg",
      "Assets/AidenHair2.jpg"
    ],
    quote: `"Faded fades cured my hangover."`
  },

  {
    name: "Ava PM",
    photos: [
      "Assets/AvaHair.jpg",
      "Assets/AvaHair2.jpg",
      "Assets/AvaHair3.jpg",
      "Assets/AvaHair4.jpg"
    ],
    quote: `"Walked out & immediately got offered sex, was a husk of my true self before this haircut."`
  },

  {
    name: "Anders",
    photos: [
      "Assets/AndersHair.jpg",
      "Assets/AndersHair2.jpg"
    ],
    quote: `"Ava made me feel human again."`
  },

  {
    name: "Ava PM's Parents",
    photos: [
      "Assets/AvaDadHair.jpg",
      "Assets/AvaDadHair2.jpg",
      "Assets/AvaMomHair.jpg",
      "Assets/AvaMomHair2.jpg",
      "Assets/AvaMomHair3.jpg"
    ],
    quote: `Move in weekend means haircuts have begun!! And who deserves a haircut more than the parents who do the heavy lifting?`
  },

  {
    name: "Ellie",
    photos: [
      "Assets/EllieHair2.jpg",
      "Assets/EllieHair.jpg"
    ],
    quote: `Shag galore!`
  }

];


let currentClient = 0;
let currentPhoto = 0;


// update client
function updateClient() {

  document.getElementById("client-name").textContent =
    clients[currentClient].name;

  document.getElementById("featured-photo").src =
    clients[currentClient].photos[currentPhoto];

  document.getElementById("client-quote").textContent =
    clients[currentClient].quote;

  document.getElementById("photo-counter").textContent =
    (currentPhoto + 1) + " / " + clients[currentClient].photos.length;

}


// select client
function selectClient(i) {

  currentClient = i;
  currentPhoto = 0;

  updateClient();

}


// next photo
function nextPhoto() {

  currentPhoto++;

  if (currentPhoto >= clients[currentClient].photos.length) {
    currentPhoto = 0;
  }

  updateClient();

}


// previous photo
function previousPhoto() {

  currentPhoto--;

  if (currentPhoto < 0) {
    currentPhoto = clients[currentClient].photos.length - 1;
  }

  updateClient();

}


// thumbnails
let thumbnails = document.getElementById("client-thumbnails");

for (let i = 0; i < clients.length; i++) {

  let button = document.createElement("button");

  let photo = document.createElement("img");
  photo.src = clients[i].photos[0];
  photo.alt = clients[i].name;

  let name = document.createElement("p");
  name.textContent = clients[i].name;

  button.appendChild(photo);
  button.appendChild(name);

  button.onclick = function() {
    selectClient(i);
  };

  thumbnails.appendChild(button);

}


// show first haircut
updateClient();