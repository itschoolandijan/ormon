
const translations = {
  uz: {
    home: "Bosh sahifa", explore: "Kashf etish", about: "Biz haqimizda",
    tag: "TABIATNI KASHF ETING",
    heroTitle: "Tabiat — bizning eng katta boyligimiz",
    heroText: "O‘simliklar, hayvonlar, o‘rmonlar va Yer sayyorasining ajoyib tabiati bilan tanishing.",
    discover: "Kashf etishni boshlash →", life: "Hayot manbai",
    stat1: "O‘simlik turlari", stat2: "Hayvon turlari",
    stat3: "Yer yuzidagi o‘rmonlar", stat4: "Bizning umumiy uyimiz",
    tag2: "Tabiat ensiklopediyasi", exploreTitle: "Tabiat olamini o‘rganing",
    exploreText: "O‘zingizga qiziq bo‘lgan bo‘limni tanlang.",
    search: "Qidirish...", all: "Barchasi", plants: "O‘simliklar",
    animals: "Hayvonlar", forests: "O‘rmonlar", nature: "Tabiat",
    aboutTag: "Bizning maqsadimiz",
    aboutTitle: "Tabiatni bilish — uni asrashning boshlanishi",
    aboutText: "NATURE WORLD — Yer sayyorasidagi tirik mavjudotlar, o‘simliklar va tabiiy hududlar haqida bilim beruvchi interaktiv ma’lumot platformasi.",
    learnMore: "Ko‘proq o‘rganish →", footer: "Tabiatni seving va uni asrang.",
    read: "Batafsil o‘qish →", habitat: "Yashash joyi",
    fact: "Qiziqarli ma’lumot", notFound: "Hech narsa topilmadi."
  },
  ru: {
    home: "Главная", explore: "Исследовать", about: "О нас",
    tag: "ОТКРОЙТЕ ПРИРОДУ",
    heroTitle: "Природа — наше величайшее богатство",
    heroText: "Познакомьтесь с удивительным миром растений, животных, лесов и планеты Земля.",
    discover: "Начать исследование →", life: "Источник жизни",
    stat1: "Видов растений", stat2: "Видов животных",
    stat3: "Леса на Земле", stat4: "Наш общий дом",
    tag2: "Энциклопедия природы", exploreTitle: "Исследуйте мир природы",
    exploreText: "Выберите интересующий вас раздел.",
    search: "Поиск...", all: "Все", plants: "Растения",
    animals: "Животные", forests: "Леса", nature: "Природа",
    aboutTag: "Наша цель",
    aboutTitle: "Знать природу — значит начинать её защищать",
    aboutText: "NATURE WORLD — интерактивная платформа о живых организмах, растениях и природных территориях планеты Земля.",
    learnMore: "Узнать больше →", footer: "Любите природу и берегите её.",
    read: "Подробнее →", habitat: "Место обитания",
    fact: "Интересный факт", notFound: "Ничего не найдено."
  },
  en: {
    home: "Home", explore: "Explore", about: "About",
    tag: "DISCOVER NATURE",
    heroTitle: "Nature is our greatest treasure",
    heroText: "Discover the amazing world of plants, animals, forests and planet Earth.",
    discover: "Start exploring →", life: "Source of life",
    stat1: "Plant species", stat2: "Animal species",
    stat3: "Forests on Earth", stat4: "Our shared home",
    tag2: "Nature encyclopedia", exploreTitle: "Explore the natural world",
    exploreText: "Choose the section that interests you.",
    search: "Search...", all: "All", plants: "Plants",
    animals: "Animals", forests: "Forests", nature: "Nature",
    aboutTag: "Our mission",
    aboutTitle: "Understanding nature is the beginning of protecting it",
    aboutText: "NATURE WORLD is an interactive information platform about living organisms, plants and natural areas on planet Earth.",
    learnMore: "Learn more →", footer: "Love nature and protect it.",
    read: "Read more →", habitat: "Habitat",
    fact: "Interesting fact", notFound: "Nothing found."
  }
};

const items = [
  {
    id: 1, category: "plants", emoji: "🌳",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ2yS7C-6TCmpHlPr7LCuwhdammjdo1uVZCQoUDJVCOGw&s=10",
    name: { uz: "Eman daraxti", ru: "Дуб", en: "Oak tree" },
    description: {
      uz: "Eman uzoq yashaydigan, mustahkam daraxtlardan biridir.",
      ru: "Дуб — одно из долговечных и крепких деревьев.",
      en: "The oak is a strong tree that can live for a very long time."
    },
    habitat: {
      uz: "Yevropa, Osiyo va Shimoliy Amerika.",
      ru: "Европа, Азия и Северная Америка.",
      en: "Europe, Asia and North America."
    },
    fact: {
      uz: "Eman daraxtlari yuzlab yil yashashi mumkin.",
      ru: "Дубы могут жить сотни лет.",
      en: "Oak trees can live for hundreds of years."
    }
  },
  {
    id: 2, category: "plants", emoji: "🌻",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTWmKJhzIWq-mQx6NcjcnvCbo8iv4sHa_-2JCf2v-90AQ&s=10",
    name: { uz: "Kungaboqar", ru: "Подсолнечник", en: "Sunflower" },
    description: {
      uz: "Kungaboqar quyoshni yaxshi ko‘radigan yorqin gulli o‘simlik.",
      ru: "Подсолнечник — яркое растение, которое любит солнце.",
      en: "The sunflower is a bright flowering plant that loves sunlight."
    },
    habitat: {
      uz: "Quyoshli dalalar va bog‘lar.",
      ru: "Солнечные поля и сады.",
      en: "Sunny fields and gardens."
    },
    fact: {
      uz: "Kungaboqar urug‘lari oziq-ovqat sifatida ishlatiladi.",
      ru: "Семена подсолнечника используют в пищу.",
      en: "Sunflower seeds are used as food."
    }
  },
  {
    id: 3, category: "plants", emoji: "🌵",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQLbjRlhvOinQhHoi5vIFxmoe21asFmEYA2ZktAz3HgMg&s=10",
    name: { uz: "Kaktus", ru: "Кактус", en: "Cactus" },
    description: {
      uz: "Kaktus suvni o‘zida saqlashga moslashgan cho‘l o‘simligi.",
      ru: "Кактус — пустынное растение, приспособленное запасать воду.",
      en: "A cactus is a desert plant adapted to store water."
    },
    habitat: {
      uz: "Asosan Amerika qit’asining quruq hududlari.",
      ru: "В основном засушливые районы Америки.",
      en: "Mostly dry regions of the Americas."
    },
    fact: {
      uz: "Ba’zi kaktuslar juda kam yog‘ingarchilikda ham yashay oladi.",
      ru: "Некоторые кактусы выживают при очень малом количестве осадков.",
      en: "Some cacti survive with very little rainfall."
    }
  },
  {
    id: 4, category: "animals", emoji: "🐅",
    image: "https://images.unsplash.com/photo-1546182990-dffeafbe841d?w=800",
    name: { uz: "Sher", ru: "Лев", en: "Lion" },
    description: {
      uz: "Sher mushuksimonlar oilasiga mansub yirik yirtqich hayvon.",
      ru: "Лев — крупное хищное животное семейства кошачьих.",
      en: "The lion is a large predator in the cat family."
    },
    habitat: {
      uz: "Afrikaning savanna hududlari.",
      ru: "Саванны Африки.",
      en: "African savannas."
    },
    fact: {
      uz: "Sherlar ko‘pincha guruh bo‘lib yashaydi.",
      ru: "Львы часто живут группами.",
      en: "Lions often live in groups called prides."
    }
  },
  {
    id: 5, category: "animals", emoji: "🐘",
    image: "https://images.unsplash.com/photo-1557050543-4d5f4e07ef46?w=800",
    name: { uz: "Fil", ru: "Слон", en: "Elephant" },
    description: {
      uz: "Fil — quruqlikdagi eng yirik hayvonlardan biri.",
      ru: "Слон — одно из крупнейших наземных животных.",
      en: "The elephant is one of the largest land animals."
    },
    habitat: {
      uz: "Afrika va Osiyoning ayrim hududlari.",
      ru: "Некоторые районы Африки и Азии.",
      en: "Parts of Africa and Asia."
    },
    fact: {
      uz: "Fillar uzun xotirasi va kuchli ijtimoiy aloqalari bilan tanilgan.",
      ru: "Слоны известны хорошей памятью и крепкими социальными связями.",
      en: "Elephants are known for strong social bonds and good memory."
    }
  },
  {
    id: 6, category: "animals", emoji: "",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQz1NWzF1h42seHVg1CWiUWzlahPgGOzff4-Ge7XNQ7kA&s=10",
    name: { uz: "Kapalak", ru: "Бабочка", en: "Butterfly" },
    description: {
      uz: "Kapalaklar rang-barang qanotli hasharotlardir.",
      ru: "Бабочки — насекомые с яркими крыльями.",
      en: "Butterflies are insects with colorful wings."
    },
    habitat: {
      uz: "Bog‘lar, o‘tloqlar va o‘rmonlar.",
      ru: "Сады, луга и леса.",
      en: "Gardens, meadows and forests."
    },
    fact: {
      uz: "Kapalaklar gullarni changlatishda qatnashadi.",
      ru: "Бабочки участвуют в опылении цветов.",
      en: "Butterflies help pollinate flowers."
    }
  },
  {
    id: 7, category: "forests", emoji: "🌲",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ8u9k2_zUBX9qEJsSjT9xWb0d6gw1QkFM3ofNoPBzCMQ&s=10",
    name: { uz: "Tayga o‘rmoni", ru: "Тайга", en: "Taiga forest" },
    description: {
      uz: "Tayga — ignabargli daraxtlar keng tarqalgan ulkan o‘rmon hududi.",
      ru: "Тайга — огромная лесная зона, где преобладают хвойные деревья.",
      en: "The taiga is a vast forest region dominated by coniferous trees."
    },
    habitat: {
      uz: "Rossiya, Kanada va Shimoliy Yevropa.",
      ru: "Россия, Канада и Северная Европа.",
      en: "Russia, Canada and Northern Europe."
    },
    fact: {
      uz: "Tayga Yerning eng katta quruqlik biomlaridan biridir.",
      ru: "Тайга — один из крупнейших наземных биомов Земли.",
      en: "The taiga is one of Earth's largest land biomes."
    }
  },
  {
    id: 8, category: "forests", emoji: "🌴",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS4FMUCtRyqxC5BfwYynsaQBhKkkI6T0ycyT3emTAiQ0A&s=10",
    name: { uz: "Tropik o‘rmon", ru: "Тропический лес", en: "Tropical rainforest" },
    description: {
      uz: "Tropik o‘rmonlar issiq va nam iqlimga ega, biologik xilma-xilligi juda boy hududlardir.",
      ru: "Тропические леса отличаются жарким влажным климатом и большим биоразнообразием.",
      en: "Tropical rainforests are warm, wet habitats rich in biodiversity."
    },
    habitat: {
      uz: "Amazonka, Markaziy Afrika va Janubi-Sharqiy Osiyo.",
      ru: "Амазония, Центральная Африка и Юго-Восточная Азия.",
      en: "Amazonia, Central Africa and Southeast Asia."
    },
    fact: {
      uz: "Tropik o‘rmonlarda juda ko‘p turdagi tirik organizmlar yashaydi.",
      ru: "В тропических лесах обитает огромное количество видов.",
      en: "Tropical forests are home to an enormous variety of species."
    }
  },
  {
    id: 9, category: "forests", emoji: "🍂",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQlo0UyOkG936Wug4bsWW9JzNh2o0kl4Seixt6jmwq7xw&s=10",
    name: { uz: "Mo‘tadil o‘rmon", ru: "Умеренный лес", en: "Temperate forest" },
    description: {
      uz: "Bu o‘rmonlarda yil fasllari aniq seziladi va turli daraxtlar o‘sadi.",
      ru: "В этих лесах хорошо выражены времена года и растут разные деревья.",
      en: "These forests have distinct seasons and many kinds of trees."
    },
    habitat: {
      uz: "Yevropa, Osiyo va Shimoliy Amerika.",
      ru: "Европа, Азия и Северная Америка.",
      en: "Europe, Asia and North America."
    },
    fact: {
      uz: "Kuzda ko‘plab daraxtlarning barglari rangini o‘zgartiradi.",
      ru: "Осенью листья многих деревьев меняют цвет.",
      en: "In autumn, many trees change the color of their leaves."
    }
  },
  {
    id: 10, category: "nature", emoji: "🏔️",
    image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800",
    name: { uz: "Tog‘lar", ru: "Горы", en: "Mountains" },
    description: {
      uz: "Tog‘lar Yer yuzasining baland va tik tabiiy shakllaridir.",
      ru: "Горы — высокие и крутые формы земной поверхности.",
      en: "Mountains are high and steep natural landforms."
    },
    habitat: {
      uz: "Dunyoning barcha qit’alarida uchraydi.",
      ru: "Встречаются на всех континентах.",
      en: "Found on every continent."
    },
    fact: {
      uz: "Everest dunyodagi dengiz sathidan eng baland cho‘qqidir.",
      ru: "Эверест — высочайшая вершина мира над уровнем моря.",
      en: "Mount Everest is the highest mountain above sea level."
    }
  },
  {
    id: 11, category: "nature", emoji: "🌊",
    image: "https://images.unsplash.com/photo-1518837695005-2083093ee35b?w=800",
    name: { uz: "Okeanlar", ru: "Океаны", en: "Oceans" },
    description: {
      uz: "Okeanlar Yer yuzasining katta qismini qoplagan sho‘r suv havzalaridir.",
      ru: "Океаны — солёные водоёмы, покрывающие большую часть поверхности Земли.",
      en: "Oceans are saltwater bodies covering most of Earth's surface."
    },
    habitat: {
      uz: "Yer sharining barcha okean havzalari.",
      ru: "Все океанические бассейны Земли.",
      en: "All ocean basins on Earth."
    },
    fact: {
      uz: "Okeanlar iqlim va suv aylanishida muhim rol o‘ynaydi.",
      ru: "Океаны играют важную роль в климате и круговороте воды.",
      en: "Oceans play a major role in climate and the water cycle."
    }
  },
  {
    id: 12, category: "nature", emoji: "🏜️",
    image: "https://images.unsplash.com/photo-1509316785289-025f5b846b35?w=800",
    name: { uz: "Cho‘l", ru: "Пустыня", en: "Desert" },
    description: {
      uz: "Cho‘l — yog‘ingarchilik juda kam bo‘ladigan tabiiy hudud.",
      ru: "Пустыня — природная зона с очень малым количеством осадков.",
      en: "A desert is a natural region that receives very little rainfall."
    },
    habitat: {
      uz: "Sahroi Kabir, Qizilqum, Gobi va boshqa hududlar.",
      ru: "Сахара, Кызылкум, Гоби и другие районы.",
      en: "The Sahara, Kyzylkum, Gobi and other regions."
    },
    fact: {
      uz: "Cho‘llarda ham quruq iqlimga moslashgan o‘simlik va hayvonlar yashaydi.",
      ru: "В пустынях живут растения и животные, приспособленные к засухе.",
      en: "Deserts are home to plants and animals adapted to dry conditions."
    }
  }
];

let currentLanguage = "uz";
let currentCategory = "all";

const cards = document.getElementById("cards");
const search = document.getElementById("search");
const language = document.getElementById("language");
const modal = document.getElementById("modal");
const modalBody = document.getElementById("modalBody");

function renderCards() {
  const query = search.value.toLowerCase().trim();

  const filtered = items.filter(item => {
    const categoryMatch =
      currentCategory === "all" || item.category === currentCategory;

    const searchable = [
      item.name[currentLanguage],
      item.description[currentLanguage],
      item.habitat[currentLanguage]
    ].join(" ").toLowerCase();

    return categoryMatch && searchable.includes(query);
  });

  cards.innerHTML = "";

  if (!filtered.length) {
    cards.innerHTML = `<p class="empty">${translations[currentLanguage].notFound}</p>`;
    return;
  }

  filtered.forEach(item => {
    const card = document.createElement("article");
    card.className = "card";

    const categoryName = translations[currentLanguage][item.category];

    card.innerHTML = `
      <div class="card-image">
        <img src="${item.image}" alt="${item.name[currentLanguage]}" loading="lazy">
        <span class="card-category">${categoryName}</span>
      </div>
      <div class="card-info">
        <h3>${item.emoji} ${item.name[currentLanguage]}</h3>
        <p>${item.description[currentLanguage]}</p>
        <span class="read-more">${translations[currentLanguage].read}</span>
      </div>
    `;

    card.addEventListener("click", () => openModal(item));
    cards.appendChild(card);
  });
}

function openModal(item) {
  const t = translations[currentLanguage];

  modalBody.innerHTML = `
    <img src="${item.image}" alt="${item.name[currentLanguage]}">
    <h2>${item.emoji} ${item.name[currentLanguage]}</h2>
    <p>${item.description[currentLanguage]}</p>
    <h3>${t.habitat}</h3>
    <p>${item.habitat[currentLanguage]}</p>
    <h3>${t.fact}</h3>
    <p>${item.fact[currentLanguage]}</p>
  `;

  modal.classList.add("show");
}

function updateLanguage(lang) {
  currentLanguage = lang;
  document.documentElement.lang = lang;

  document.querySelectorAll("[data-i18n]").forEach(element => {
    const key = element.dataset.i18n;
    if (translations[lang][key]) {
      element.textContent = translations[lang][key];
    }
  });

  search.placeholder = translations[lang].search;
  renderCards();
}

language.addEventListener("change", event => {
  updateLanguage(event.target.value);
});

search.addEventListener("input", renderCards);

document.querySelectorAll(".filter").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelector(".filter.active")?.classList.remove("active");
    button.classList.add("active");
    currentCategory = button.dataset.category;
    renderCards();
  });
});

document.getElementById("themeBtn").addEventListener("click", () => {
  document.body.classList.toggle("dark");
  const isDark = document.body.classList.contains("dark");
  document.getElementById("themeBtn").textContent = isDark ? "☀️" : "🌙";
  localStorage.setItem("nature-theme", isDark ? "dark" : "light");
});

if (localStorage.getItem("nature-theme") === "dark") {
  document.body.classList.add("dark");
  document.getElementById("themeBtn").textContent = "☀️";
}

document.getElementById("closeModal").addEventListener("click", () => {
  modal.classList.remove("show");
});

modal.addEventListener("click", event => {
  if (event.target === modal) {
    modal.classList.remove("show");
  }
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    modal.classList.remove("show");
  }
});

updateLanguage("uz");
