const book = [
    {
      id: 0,
      image: 'BookCover/alibaba.png',
      title: 'Alibaba',
      genre:'Comics',
      language: 'English',
      pdf: 'Books/ali-baba-tales.pdf',
      description: '\"Alibaba and the Forty Thieves\" is a visually exciting graphic novel that brings the classic tale to life with vibrant illustrations and action-packed panels. Follow Alibaba\'s clever adventures, filled with humor and daring escapes. This all-ages graphic novel offers a fresh twist on the timeless story of wit and cunning.',
    },
    {
      id: 1,
      image: 'BookCover/ChineseShortStoryPart1.png',
      title: 'Chinese Story Part I',
      genre:'Story',
      language: 'Myanmar',
      pdf: 'Books/ရသစုံလင်တရုတ်ပုံပြင်များ_၁.pdf',
      description: 'This is a favorite Tang story , distinguished by sharp characterization and dialogue. It was probably written by Tu Kwang-t’ing, a highly distinguished Taoist himself and an author of many works. Legendary tales had grown up around the figure Li Tsing, who is also the hero in “A Lodging for the Night”. part I.',
    },
    {
      id: 2,
      image: 'BookCover/ChineseShortStoryPart2.png',
      title: 'Chinese Story Part II',
      genre:'Story',
      language: 'Myanmar',
      pdf: 'Books/ရသစုံလင်တရုတ်ပုံပြင်များ၂.pdf',
      description: 'This is a favorite Tang story , distinguished by sharp characterization and dialogue. It was probably written by Tu Kwang-t’ing, a highly distinguished Taoist himself and an author of many works. Legendary tales had grown up around the figure Li Tsing, who is also the hero in “A Lodging for the Night”. part II.',
    },
    {
      id: 3,
      image: 'BookCover/Curry.png',
      title: 'Nutritious dishes',
      genre:'Cooking',
      language: 'Myanmar',
      pdf: 'Books/ဖွယ်ဖွယ်ရာရာ_အာဟာရဟင်းလျာများ.pdf',
      description: 'Nowadays, In today\'s life, how will people live healthy? . While searching around the world to answer the question correctly. Then the food sector is the most important part; The most important part is coming. As long as man lives, he cannot live without food. The right food choices, Nutritional recipes have come to the fore.',
    },
    {
      id: 4,
      image: 'BookCover/DailyCurry.png',
      title: 'Daily Curry',
      genre:'Cooking',
      language: 'Myanmar',
      pdf: 'Books/မိသားစုနေစဉ်သုံးဟင်းချက်နည်းအမျိုးမျိုး.pdf',
      description: 'Nowadays, In today\'s life, how will people live healthy? . While searching around the world to answer the question correctly. Then the food sector is the most important part; The most important part is coming. As long as man lives, he cannot live without food. The right food choices, Nutritional recipes have come to the fore.',
    },
    {
      id: 5,
      image: 'BookCover/DontWorry.png',
      title: 'Don\'t Worry',
      genre:'Educational',
      language: 'Myanmar',
      pdf: 'Books/လူချို၊_ဘာဖြစ်ဖြစ်စိတ်မညစ်နဲ့.pdf',
      description: '"Don\'t Worry" is a book offering reassurance and resilience in the face of life\'s uncertainties. Through anecdotes and practical strategies, the author guides readers in embracing unpredictability with grace and courage, covering areas like career transitions and personal relationships. The book emphasizes the inner strength to thrive amid life\'s changes, encouraging readers to let go of worry and embrace the beauty of life\'s unpredictability.',
    },
    {
      id: 6,
      image: 'BookCover/HarryPotter.png',
      title: 'Harry Potter',
      genre:'Fantasy',
      language: 'English',
      pdf: 'Books/harry-potter-book-collection-1-4.pdf',
      description: 'Harry Potter is a fictional character created by J.K. Rowling. He\'s a young wizard who discovers his magical abilities on his eleventh birthday and attends Hogwarts School of Witchcraft and Wizardry. Known for his distinctive lightning-shaped scar on his forehead, Harry, along with his friends Hermione Granger and Ron Weasley, faces various magical challenges, including the dark wizard Lord Voldemort. The series follows his journey from a novice wizard to a key figure in the fight against dark forces in the wizarding world.',
    },
    {
      id: 7,
      image: 'BookCover/LuNge.png',
      title: 'Youth Success',
      genre:'Educational',
      language: 'Myanmar',
      pdf: 'Books/yas_myan_0.pdf',
      description: 'Portal Education aims to promote social justice through the production of educational support materials and services tailored to the national context for the adult education sector. Educators to build peaceful and just communities. In the efforts of teachers, the gateway is teacher training, Support through course writing.',
    },
    {
      id: 8,
      image: 'BookCover/AtwyYaNa.png',
      title: 'ဦးဘုန်း(ဓာတု)',
      genre:'Educational',
      language: 'Myanmar',
      pdf: 'Books/ဦးဘုန်း၊_ငှက်တစ်ကောင်၏အတွေးရနံ့.pdf',
      description: 'I want to visit Myanmar\'s neighboring countries. So I travel every school holiday. Traveling is reading. Traveling is a kind of opportunity to look at the environment with your eyes, decide, think, and read. It is also good to read the books. But I think traveling can give you a more complete understanding.',
    },
    {
      id: 9,
      image: 'BookCover/Shwe-U-Dg.png',
      title: 'စုံထောက်မောင်စံရှားဒုတွဲ',
      genre:'Fantasy',
      language: 'Myanmar',
      pdf: 'Books/ရွှေဥဒေါင်း၊_စုံထောက်မောင်စံရှားဒုတွဲ.pdf',
      description: 'These Detective Maung Sanshya short stories are all novels collected and searched by writer Tin Swe Moe and the editorial team of Mandalay Bookstore today. It has never been published as a single book. This book is the second book.',
    },
    {
      id: 10,
      image: 'BookCover/Shwe-U-Dg2.png',
      title: 'စုံထောက်မောင်စံရှားပတွဲ',
      genre:'Fantasy',
      language: 'Myanmar',
      pdf: 'Books/ရွှေဥဒေါင်း၊_စုံထောက်မောင်စံရှားပတွဲ.pdf',
      description: 'These Detective Maung Sanshya short stories are all novels collected and searched by writer Tin Swe Moe and the editorial team of Mandalay Bookstore today. It has never been published as a single book. This book is the first book.',
    },
    {
      id: 11,
      image: 'BookCover/Zero.png',
      title: 'သုည',
      genre:'Educational',
      language: 'Myanmar',
      pdf: 'Books/ဦးဘုန်း၊_သုညအတွေးရသစုံ.pdf',
      description: 'It\'s a simple thought and simply written "thoughtful essay". I observe the events that I see every day. It doesn\'t seem strange because we see it every day, but if we think about it from a different angle, it gives us warnings. Giving lessons.',
    },
    {
      id: 12,
      image: 'BookCover/Pann.png',
      title: 'အဏ္ဏပါစိုးမိုး',
      genre:'Story',
      language: 'Myanmar',
      pdf: 'Books/အဏ္ဏဝါစိုးမိုး၊_ပန်းပန်မှ_နန်းဆန်တော့သည်.pdf',
      description: 'Ever since I was fond of reading in my childhood, I have been reading a lot of different novels and novels made up of a variety of topics. There have been enough to be unrecognizable in age and number.',
    },
    {
      id: 13,
      image: 'BookCover/MohLoteNee.png',
      title: 'မုန့်လုပ်နည်းမျိုးစုံ',
      genre:'Cooking',
      language: 'Myanmar',
      pdf: 'Books/လင်းလင်းထက်၊_မုန့်လုပ်နည်းအမျိုးမျိုး.pdf',
      description: 'Boil the fish with the sauce. Boil the chickpeas separately, and when they are soft, grind them through a sieve. Cook the chili powder (varnish) with a little garlic and chili oil. Grind the groundnut rice until smooth.',
    },
    {
      id: 14,
      image: 'BookCover/MinNannThu.png',
      title: 'မင်းသိင်္ခ',
      genre:'Horror',
      language: 'Myanmar',
      pdf: 'Books/မင်းသိင်္ခ၊_မင်းနန်သူနှင့်_ဝတ္ထုတိုများ.pdf',
      description: 'I once worked as a freelance school teacher in a large village on the banks of the Nga Moe Yew Creek. (7th grade) without attending public school (10th grade) is mostly taught to children who want to enter. A farmer who doesn\'t take the exam but wants to learn English The rivermen also went to my school. Among those who went up there was U Sein Ru, the ruler of that village.',
    },
    {
      id: 15,
      image: 'BookCover/SeinBayDar.png',
      title: 'ပြည်သူချစ်သောအနုပညာသည်များ',
      genre:'Story',
      language: 'Myanmar',
      pdf: 'Books/စိန္__ေဗဒါ.pdf',
      description: 'It has been more than 30 years since the death of Sein Beda, the chief of Saengsa village in Mandalay, in 1942. However, after the absence of Teacher U Beda, there has not yet been a substitute teacher like him.',
    },
    {
      id: 16,
      image: 'BookCover/TineYinnSay.png',
      title: 'တိုင်းရင်းမြန်မာဆေးနည်းကျော်များ',
      genre:'Health',
      language: 'Myanmar',
      pdf: 'Books/ဆရာဦးသိန်းလွင်၊_တိုင်းရင်းမြန်မာဆေးနည်းကျော်များ.pdf',
      description: '1953 In August, free medical centers were opened in each province. This is the first time in Myanmar\'s history that the government has encouraged and praised Myanmar medicine.',
    },
    {
      id: 17,
      image: 'BookCover/PoneNyaKhin-LowhWatTateSateTaw.png',
      title: 'လျှို့ဝှက်တိတ်ဆိတ်သော',
      genre:'Educational',
      language: 'Myanmar',
      pdf: 'Books/၀၈။_ပုညခင်_လျှို့ဝှက်တိတ်ဆိတ်သော_1.pdf',
      description: 'Dr. Soe Pai + Dr. Nunu Swe (Amara: Medicine 1) who helped to write this novel. I would like to express my gratitude to Dr. Sin Naing and all the teachers from Care Myanmar who patiently answered all my questions and discussed them.',
    },
    {
      id: 18,
      image: 'BookCover/LingarYeeKyaw.png',
      title: 'တစ်ပွင့်ကျန်',
      genre:'Romance',
      language: 'Myanmar',
      pdf: 'Books/လင်္ကာရည်ကျော်၊_တစ်ပွင့်ကျန်.pdf',
      description: 'Just seeing the title, I thought it was going to be a romantic novel. The name is nostalgic. The flower of Saya Lankar Kyaw is one of the small flowers floating in the spring water that was left behind because the rescuer didn\'t see it.',
    },
    {
      id: 19,
      image: 'BookCover/TheGiver.png',
      title: 'The Giver',
      genre:'Story',
      language: 'English',
      pdf: 'Books/The Giver (Full Book).pdf',
      description: 'The Giver, written by Lois Lowry, is a story about a society with citizens who have no memories of its past, except for the individual known as the Receiver of Memory. Citizens are not given freedom or choice. Without choice, the elders of society believe they can prevent negative elements, such as war and poverty.',
    },
    {
      id: 20,
      image: 'BookCover/ChitMinThu_LoverGhost.png',
      title: 'Lover Ghost',
      genre:'Horror',
      language: 'Myanmar',
      pdf: 'Books/ChitMinThu_LoverGhost.pdf',
      description: 'While our troupe was dancing in the Sanking village on the other side of Dhanupyu city, the guests came. At that time, our leading theater group was the successful and famous Yangon Theater Company. Headline actor Shwe Mann Kyaw Soe, Princess Ma Hlaing - Ma Than Than Myint and (20th century) Maung Jae Aung myself took part. Because the whole cast is united, it can be said that the top drama group is successful.',
    },
    {
      id: 21,
      image: 'BookCover/Jue-KanKyaMarKoMaYoneKyiKyaThuMyar.png',
      title: 'Jue',
      genre:'Story',
      language: 'Myanmar',
      pdf: 'Books/Jue-KanKyaMarKoMaYoneKyiKyaThuMyar.pdf',
      description: 'Although the ceiling of the massive apartment building was as high and wide as three times the height of a human, Mya Yeongnyo\'s mind was troubled. A fan blowing slowly from the ceiling could not escape the suffocation of the group of black emerald leaves.',
    },
    {
      id: 22,
      image: 'BookCover/ManyWriters-TaeHtateYinPho.png',
      title: 'သဲထိတ်ရင်ဖို',
      genre:'Horror',
      language: 'Myanmar',
      pdf: 'Books/ManyWriters-TaeHtateYinPho.pdf',
      description: 'Since 5:30 p.m., it has been raining heavily, and I can\'t get over it. offices workshops, The bank buildings have been closed for a long time, and the streets along Panso Street and Merchant Road are gradually becoming less crowded.',
    },
    {
      id: 23,
      image: 'BookCover/MgThitSinn_Worry.png',
      title: 'ကြောက်စိတ်',
      genre:'Story',
      language: 'Myanmar',
      pdf: 'Books/MgThitSinn_Worry.pdf',
      description: 'Thanks to Mr. Mya Than Tint, I noticed a strange thing when I read the "Shalo Home" novels.',
    },
    {
      id: 24,
      image: 'BookCover/TaDoeNwe_KnoeledgeRecord.png',
      title: 'Knowledge Record',
      genre:'Educational',
      language: 'Myanmar',
      pdf: 'Books/TaDoeNwe_KnoeledgeRecord.pdf',
      description: 'His hand was still a little wrinkly when Thato Ooji encouraged him to write the order in his book. Actually, writing an order is not easy or difficult for him.',
    },
    {
      id: 25,
      image: 'BookCover/TarTay_EvilEyePartOne.png',
      title: 'တစ္ဆေမျက်လုံး',
      genre:'Horror',
      language: 'Myanmar',
      pdf: 'Books/TarTay_EvilEyePartOne.pdf',
      description: 'After defeating a Kawai Kyuu who was on the Shan side, Master U Min Aung, on our way back, we went to a small village and had lunch. In that village, there was a disciple of Master Nofa.',
    },
    {
      id: 26,
      image: 'BookCover/TinSein_Thinking.png',
      title: 'တွေးမိတွေးရာ',
      genre:'Educational',
      language: 'Myanmar',
      pdf: 'Books/TinSein_Thinking.pdf',
      description: 'The easiest thing to do first. Investigate what the people around you need. . . If you find out, meet their needs. That\'s business.',
    },
    {
      id: 27,
      image: 'BookCover/YiYiHtay_TearOfGiant.png',
      title: 'Tear Of Giant',
      genre:'Romance',
      language: 'Myanmar',
      pdf: 'Books/YiYiHtay_TearOfGiant.pdf',
      description: 'The monster\'s tears? Can flowers of kindness bloom in the heart of a cruel monster? Is it a legend that the rain of tears fell on the wormhole as a witness of their grief?',
    },
    {
      id: 28,
      image: 'BookCover/ဂျူး_အမှတ်တရ.png',
      title: 'အမှတ်တရ',
      genre:'Romance',
      language: 'Myanmar',
      pdf: 'Books/ဂျူး_အမှတ်တရ.pdf',
      description: 'The third time I experienced the plight of a train passenger with no one to give me a warm and happy welcome, my misery was no longer as intense as the first time.',
    },
    {
      id: 29,
      image: 'BookCover/Healing_Depression_the_Mind_Body_Way_Creating_Happiness_with_Meditation.png',
      title: 'Healing Depression',
      genre:'Health',
      language: 'English',
      pdf: 'Books/Healing_Depression_the_Mind_Body_Way_Creating_Happiness_with_Meditation.pdf',
      description: 'If you believe that depression is not just in your head, this book is for you. If you have been in therapy and have popped pills and supplements but still feel like you\'re not quite right, read on.',
    },
    {
      id: 30,
      image: 'BookCover/Tar_Tay.png',
      title: 'မဖဲဝါကိုဖမ်းမဲ့ကဝေ',
      genre:'Horror',
      language: 'Myanmar',
      pdf: 'Books/61_TarTay_MaPhaeeWahKoPhamMaeKawai.pdf',
      description: 'There is a pillar on each side of the boat. In the ledges on the door frame, the door frame is attached to the door frame. If you\'re good at rowing, you\'ll go to the shade of the shade.',
    },
    {
      id: 31,
      image: 'BookCover/health1.png',
      title: 'ကျန်းမာရေးပြဿနာ',
      genre:'Health',
      language: 'Myanmar',
      pdf: 'Books/health1.pdf',
      description: 'It is an inflammation of the inside of the ankle joint and is common in middle-aged women. It occurs in both legs and does not cause problems.',
    },
    {
      id: 32,
      image: 'BookCover/Health2.png',
      title: 'အာဟာရနှင့် ကျန်းမာရေး',
      genre:'Health',
      language: 'Myanmar',
      pdf: 'Books/health2.pdf',
      description: 'Pumpkin is very rich in vitamin A, which is a complete nutrient to make the eyes clear and the body healthy.',
    },
    {
      id: 33,
      image: 'BookCover/AngryGhost.png',
      title: 'အငြိုးမပြေတဲ့တစ္ဆေ',
      genre:'Horror',
      language: 'Myanmar',
      pdf: 'Books/42_AKanmin_AngryGhost.pdf',
      description: 'Htay Aung and Thein Aung farm work in their native village. fishing job They have been doing various jobs and eating until they are over 30 years',
    },
];
  
const categories = book;
  
function displayBooks(books) {
  document.getElementById('bb').innerHTML = books
    .map((item) => {
      var { id, image, title, genre } = item;
      return (
        `<div class='box' onclick='showBookDescription(${id})'>
            <div class='box2'>
              <img class='image' src=${image}></img>
            </div>
            <div class='bottom'>
                <p class='title'>${title}</p>
            </div>
        </div>`
      );
    })
    .join('');
    
    document.getElementById('descriptionBackButton').style.display = 'none';
    document.getElementById('pdfBackButton').style.display = 'none';
    document.getElementById('pdfCircle1').style.display = 'none';
    document.getElementById('pdfCircle2').style.display = 'none';
    document.getElementById('header').style.display = 'block';
}

function showBookDescription(bookId) {
  const selectedBook = categories.find(book => book.id === bookId);
  const description = selectedBook ? 
    `<div class='circle'><div class='DesGrid'><img class='DesImage' src=${selectedBook.image}></img>
     <div class='DesText'><p id='DesTitle'>${selectedBook.title}</p>
     <p><b>Genre:</b> ${selectedBook.genre}</p>
     <p><b>Language:</b> ${selectedBook.language}</p>
     <p><b>Description:</b><br> ${selectedBook.description || 'No description available'}</p>
     <button id="readButton" onclick="readBook('${selectedBook.pdf}')">Read</button>
     </div></div></div>` 
    : 'No description available';

  document.getElementById('header').style.display = 'block';
  document.getElementById('pdfCircle1').style.display = 'none';
  document.getElementById('pdfCircle2').style.display = 'none';
  document.getElementById('bookContainer').style.display = 'none';
  document.getElementById('bb').style.display = 'none';
  document.getElementById('bookDescription').innerHTML = description;
  document.getElementById('bookDescription').style.display = 'block';
  document.getElementById('pdfViewer').style.display = 'none';
  document.getElementById('descriptionBackButton').style.display = 'block';
  document.getElementById('pdfBackButton').style.display = 'none';
  document.getElementById('notFound').innerText = '';
}

function goBack() {
  document.getElementById('pdfCircle1').style.display = 'none';
  document.getElementById('pdfCircle2').style.display = 'none';
  document.getElementById('header').style.display = 'block';
  document.getElementById('bookContainer').style.display = 'block';
  document.getElementById('bb').style.display = 'grid';
  document.getElementById('bookDescription').style.display = 'none';
  document.getElementById('pdfViewer').style.display = 'none';
  document.getElementById('descriptionBackButton').style.display = 'none';
  document.getElementById('pdfBackButton').style.display = 'none';
  document.getElementById('notFound').innerText = '';
}

function goBackToBB() {
  document.getElementById('pdfCircle1').style.display = 'none';
  document.getElementById('pdfCircle2').style.display = 'none';
  document.getElementById('header').style.display = 'block';
  document.getElementById('bookContainer').style.display = 'none';
  document.getElementById('bb').style.display = 'none';
  document.getElementById('bookDescription').style.display = 'block';
  document.getElementById('pdfViewer').style.display = 'none';
  document.getElementById('descriptionBackButton').style.display = 'block';
  document.getElementById('pdfBackButton').style.display = 'none';
  document.getElementById('notFound').innerText = '';
}

function readBook(pdfUrl) {
  document.getElementById('pdfCircle1').style.display = 'block';
  document.getElementById('pdfCircle2').style.display = 'block';
  document.getElementById('bookDescription').style.display = 'none';
  document.getElementById('logooo').style.display = 'block';
  document.getElementById('pdfViewer').innerHTML = `<iframe src="${pdfUrl}" width=1150px" height="691px" frameborder="0"></iframe>`;
  document.getElementById('pdfViewer').style.display = 'block';
  document.getElementById('header').style.display = 'none';
  document.getElementById('pdfBackButton').style.display = 'block';
  document.getElementById('descriptionBackButton').style.display = 'none';
}

function searchBooks() {
  const searchInput = document.getElementById('searchBox').value.toLowerCase();
  const searchedBooks = categories.filter(book => 
    book.title.toLowerCase().includes(searchInput) || 
    book.genre.toLowerCase().includes(searchInput)
  );

  if (searchedBooks.length === 0) {
    document.getElementById('header').style.display = 'block';
    document.getElementById('notFound').innerText = 'Not Found!';
    document.getElementById('pdfCircle1').style.display = 'none';
    document.getElementById('pdfCircle2').style.display = 'none';
    document.getElementById('descriptionBackButton').style.display = 'none';
    document.getElementById('pdfBackButton').style.display = 'none';
  } else {
    document.getElementById('notFound').innerText = '';
  }

  displayBooks(searchedBooks);
}

function handleKeyPress(event) {
  if (event.key === 'Enter') {
    searchBooks();
  }
}

function filterBooks() {
  const selectedGenre = document.getElementById('genreSelect').value;
  let filteredBooks;
  if (selectedGenre === 'all') {
    filteredBooks = categories;
  } else {
    filteredBooks = categories.filter(book => book.genre === selectedGenre);
  }
  displayBooks(filteredBooks);
}

// Initial display of all books
displayBooks(categories);

function profileFun(){
  document.getElementById('pfBox').style.display = 'block';
}

function forPfBox(){
  document.getElementById('pfBox').style.display = 'none';
}