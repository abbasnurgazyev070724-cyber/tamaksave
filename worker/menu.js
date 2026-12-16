const photos=[0,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,31,32,33,34,40,41,43,45,46,54];
function initial(){return {places:[
 {
  "id": 0,
  "name": "Додо Пицца",
  "type": "Пицца",
  "address": "пр. Манаса, 7",
  "lat": 42.8691,
  "lng": 74.5881,
  "menu": [
   {
    "id": 0,
    "name": "Пепперони",
    "price": 595,
    "g": 490,
    "img": 40,
    "qty": 4,
    "enabled": true
   },
   {
    "id": 1,
    "name": "Сырная",
    "price": 445,
    "g": 420,
    "img": 41,
    "qty": 3,
    "enabled": true
   },
   {
    "id": 2,
    "name": "Гавайская",
    "price": 565,
    "g": 480,
    "img": 46,
    "qty": 2,
    "enabled": true
   },
   {
    "id": 3,
    "name": "Пицца Песто",
    "price": 625,
    "g": 475,
    "img": 43,
    "qty": 6,
    "enabled": true
   },
   {
    "id": 4,
    "name": "Картофель из печи",
    "price": 195,
    "g": 140,
    "img": 5,
    "qty": 3,
    "enabled": true
   },
   {
    "id": 5,
    "name": "Ягодный компот",
    "price": 125,
    "g": 500,
    "img": 9,
    "qty": 5,
    "enabled": true
   },
   {
    "id": 6,
    "name": "Чизкейк Сан-Себастьян",
    "price": 225,
    "g": 120,
    "img": 12,
    "qty": 3,
    "enabled": true
   },
   {
    "id": 7,
    "name": "Наггетсы",
    "price": 225,
    "g": 150,
    "img": 7,
    "qty": 0,
    "enabled": false
   }
  ],
  "logo": "logos/0.svg"
 },
 {
  "id": 1,
  "name": "Kulikov",
  "type": "Десерты",
  "address": "пр. Чуй, 37",
  "lat": 42.8744,
  "lng": 74.6321,
  "menu": [
   {
    "id": 0,
    "name": "Медовик со сливками",
    "price": 250,
    "g": 155,
    "img": 25,
    "qty": 5,
    "enabled": true
   },
   {
    "id": 1,
    "name": "Три шоко",
    "price": 260,
    "g": 145,
    "img": 14,
    "qty": 2,
    "enabled": true
   },
   {
    "id": 2,
    "name": "Наполеон",
    "price": 235,
    "g": 150,
    "img": 15,
    "qty": 4,
    "enabled": true
   },
   {
    "id": 3,
    "name": "Заварные пирожные",
    "price": 145,
    "g": 85,
    "img": 24,
    "qty": 6,
    "enabled": true
   },
   {
    "id": 4,
    "name": "Ягодная тарталетка",
    "price": 275,
    "g": 135,
    "img": 33,
    "qty": 3,
    "enabled": true
   },
   {
    "id": 5,
    "name": "Клубничный мохито",
    "price": 145,
    "g": 300,
    "img": 32,
    "qty": 2,
    "enabled": true
   },
   {
    "id": 6,
    "name": "Брауни",
    "price": 155,
    "g": 90,
    "img": 13,
    "qty": 0,
    "enabled": false
   }
  ],
  "logo": "logos/1.webp"
 },
 {
  "id": 2,
  "name": "Capito",
  "type": "Кофейни",
  "address": "пр. Чуй, 92",
  "lat": 42.87494,
  "lng": 74.614535,
  "menu": [
   {
    "id": 0,
    "name": "Круассан классический",
    "price": 160,
    "g": 80,
    "img": 20,
    "qty": 5,
    "enabled": true
   },
   {
    "id": 1,
    "name": "Клаб-сэндвич с курицей",
    "price": 390,
    "g": 270,
    "img": 21,
    "qty": 3,
    "enabled": true
   },
   {
    "id": 2,
    "name": "Цезарь с курицей",
    "price": 420,
    "g": 260,
    "img": 6,
    "qty": 2,
    "enabled": true
   },
   {
    "id": 3,
    "name": "Багет на закваске",
    "price": 180,
    "g": 300,
    "img": 28,
    "qty": 4,
    "enabled": true
   },
   {
    "id": 4,
    "name": "Брауни",
    "price": 210,
    "g": 110,
    "img": 13,
    "qty": 3,
    "enabled": true
   },
   {
    "id": 5,
    "name": "Капучино",
    "price": 190,
    "g": 250,
    "img": 8,
    "qty": 4,
    "enabled": true
   },
   {
    "id": 6,
    "name": "Фреш",
    "price": 280,
    "g": 300,
    "img": 10,
    "qty": 2,
    "enabled": true
   },
   {
    "id": 7,
    "name": "Сан-Себастьян",
    "price": 295,
    "g": 140,
    "img": 12,
    "qty": 0,
    "enabled": false
   }
  ],
  "logo": "logos/2.png"
 },
 {
  "id": 3,
  "name": "Пловстер",
  "type": "Рестораны",
  "address": "ул. Горького, 124",
  "lat": 42.8567,
  "lng": 74.6093,
  "menu": [
   {
    "id": 0,
    "name": "Праздничный плов",
    "price": 390,
    "g": 400,
    "img": 16,
    "qty": 6,
    "enabled": true
   },
   {
    "id": 1,
    "name": "Шакарап",
    "price": 150,
    "g": 150,
    "img": 17,
    "qty": 4,
    "enabled": true
   },
   {
    "id": 2,
    "name": "Лепёшка",
    "price": 60,
    "g": 180,
    "img": 18,
    "qty": 7,
    "enabled": true
   },
   {
    "id": 3,
    "name": "Мини-самса с говядиной, 3 шт.",
    "price": 120,
    "g": 150,
    "img": 19,
    "qty": 4,
    "enabled": true
   },
   {
    "id": 4,
    "name": "Компот",
    "price": 100,
    "g": 500,
    "img": 9,
    "qty": 8,
    "enabled": true
   },
   {
    "id": 5,
    "name": "Кола",
    "price": 90,
    "g": 330,
    "img": 11,
    "qty": 0,
    "enabled": false
   }
  ],
  "logo": "logos/3.jpg"
 },
 {
  "id": 4,
  "name": "Глобус",
  "type": "Магазины",
  "address": "ул. Матросова, 1А/22",
  "lat": 42.864221,
  "lng": 74.62438,
  "menu": [
   {
    "id": 0,
    "name": "Курица Капрезе",
    "price": 495,
    "g": 300,
    "img": 31,
    "qty": 2,
    "enabled": true
   },
   {
    "id": 1,
    "name": "Фруктовая нарезка",
    "price": 185,
    "g": 300,
    "img": 54,
    "qty": 4,
    "enabled": true
   },
   {
    "id": 2,
    "name": "Блины с курицей",
    "price": 135,
    "g": 250,
    "img": 27,
    "qty": 3,
    "enabled": true
   },
   {
    "id": 3,
    "name": "Багет французский",
    "price": 75,
    "g": 250,
    "img": 28,
    "qty": 5,
    "enabled": true
   },
   {
    "id": 4,
    "name": "Шоколадный трайфл",
    "price": 95,
    "g": 200,
    "img": 26,
    "qty": 3,
    "enabled": true
   },
   {
    "id": 5,
    "name": "Фреш",
    "price": 140,
    "g": 300,
    "img": 10,
    "qty": 4,
    "enabled": true
   },
   {
    "id": 6,
    "name": "Пирожок с картофелем",
    "price": 50,
    "g": 100,
    "img": 29,
    "qty": 0,
    "enabled": false
   }
  ],
  "logo": "logos/4.png"
 },
 {
  "id": 5,
  "name": "Империя Пиццы",
  "type": "Пицца",
  "address": "пр. Чуй, 114",
  "lat": 42.875759,
  "lng": 74.604734,
  "menu": [
   {
    "id": 0,
    "name": "Пицца с курицей и грибами",
    "price": 650,
    "g": 520,
    "img": 45,
    "qty": 3,
    "enabled": true
   },
   {
    "id": 1,
    "name": "Пепперони",
    "price": 590,
    "g": 470,
    "img": 0,
    "qty": 4,
    "enabled": true
   },
   {
    "id": 2,
    "name": "Цезарь с курицей",
    "price": 350,
    "g": 240,
    "img": 6,
    "qty": 2,
    "enabled": true
   },
   {
    "id": 3,
    "name": "Куриные наггетсы",
    "price": 265,
    "g": 180,
    "img": 7,
    "qty": 6,
    "enabled": true
   },
   {
    "id": 4,
    "name": "Картофель по-деревенски",
    "price": 160,
    "g": 150,
    "img": 5,
    "qty": 3,
    "enabled": true
   },
   {
    "id": 5,
    "name": "Шоколадный чизкейк",
    "price": 240,
    "g": 130,
    "img": 12,
    "qty": 3,
    "enabled": true
   },
   {
    "id": 6,
    "name": "Кола",
    "price": 110,
    "g": 330,
    "img": 11,
    "qty": 6,
    "enabled": true
   },
   {
    "id": 7,
    "name": "Капучино",
    "price": 160,
    "g": 200,
    "img": 8,
    "qty": 0,
    "enabled": false
   }
  ],
  "logo": "logos/5.png"
 },
 {
  "id": 6,
  "name": "Пышка",
  "type": "Выпечка",
  "address": "ул. Белорусская, 139",
  "lat": 42.84803,
  "lng": 74.62561,
  "menu": [
   {
    "id": 0,
    "name": "Пирожок с курицей",
    "price": 95,
    "g": 130,
    "img": 34,
    "qty": 7,
    "enabled": true
   },
   {
    "id": 1,
    "name": "Булочка с корицей",
    "price": 110,
    "g": 120,
    "img": 22,
    "qty": 3,
    "enabled": true
   },
   {
    "id": 2,
    "name": "Пирожок с картофелем",
    "price": 50,
    "g": 90,
    "img": 29,
    "qty": 6,
    "enabled": true
   },
   {
    "id": 3,
    "name": "Круассан сливочный",
    "price": 120,
    "g": 85,
    "img": 20,
    "qty": 5,
    "enabled": true
   },
   {
    "id": 4,
    "name": "Шоколадный маффин",
    "price": 100,
    "g": 100,
    "img": 23,
    "qty": 3,
    "enabled": true
   },
   {
    "id": 5,
    "name": "Компот",
    "price": 75,
    "g": 500,
    "img": 9,
    "qty": 5,
    "enabled": true
   },
   {
    "id": 6,
    "name": "Багет",
    "price": 70,
    "g": 300,
    "img": 28,
    "qty": 0,
    "enabled": false
   }
  ],
  "logo": "logos/6.jpg"
 },
 {
  "id": 7,
  "name": "Азия",
  "type": "Магазины",
  "address": "ул. Логвиненко, 55",
  "lat": 42.88214,
  "lng": 74.599676,
  "menu": [
   {
    "id": 0,
    "name": "Блины с курицей",
    "price": 150,
    "g": 250,
    "img": 27,
    "qty": 4,
    "enabled": true
   },
   {
    "id": 1,
    "name": "Плов домашний",
    "price": 205,
    "g": 300,
    "img": 16,
    "qty": 3,
    "enabled": true
   },
   {
    "id": 2,
    "name": "Лепёшка тандырная",
    "price": 55,
    "g": 220,
    "img": 18,
    "qty": 6,
    "enabled": true
   },
   {
    "id": 3,
    "name": "Сэндвич с курицей",
    "price": 180,
    "g": 180,
    "img": 21,
    "qty": 4,
    "enabled": true
   },
   {
    "id": 4,
    "name": "Фруктовый микс",
    "price": 150,
    "g": 230,
    "img": 54,
    "qty": 3,
    "enabled": true
   },
   {
    "id": 5,
    "name": "Фреш",
    "price": 125,
    "g": 300,
    "img": 10,
    "qty": 3,
    "enabled": true
   },
   {
    "id": 6,
    "name": "Пирожок с курицей",
    "price": 80,
    "g": 130,
    "img": 34,
    "qty": 0,
    "enabled": false
   }
  ],
  "logo": "logos/7.png"
 }
],orders:[]}}
